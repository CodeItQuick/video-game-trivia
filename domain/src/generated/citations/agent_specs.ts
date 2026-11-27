// GENERATED FILE - DO NOT EDIT.
// Produced by scripts/generate-citations.mjs from docs/research/practice/.
// To change a claim, a grade or a source, edit the ledger and regenerate:
//     npm run generate:citations
// Area: agent_specs

import type { PracticeCitation } from '../practice-citations.js';

export const citations: Readonly<Record<string, PracticeCitation[]>> = {
    "About how many repositories held spec files a year later?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-57",
            "claim": "Spec-driven development went from almost nothing before 2025 to spec files in tens of thousands of public repositories within about a year, and the specifications are more often drafted by an AI tool and then curated than written by hand",
            "grade": "moderate",
            "boundary": "Census of 470,795 spec files in 73,030 GitHub repositories attributed to 17 named tools, plus 98,574 Kiro files in 12,910 repositories, 2026. Public repositories only",
            "role": "key",
            "sources": [
                {
                    "n": 52,
                    "title": "Spec-Driven Development as Prescribed and as Practiced",
                    "url": "https://consensus.app/papers/details/c6d7d0fed9645e93926a8ff526f220d9/?utm_source=claude_desktop",
                    "authors": "Shyam Agarwal et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "About how many requirements did those agents meet?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-37",
            "claim": "End-to-end development agents fulfilled about half of the requirements on realistic projects, and the main bottleneck was omitted requirements and weak self-verification",
            "grade": "moderate",
            "boundary": "Three agent architectures on one 2025 foundation model, scored by tests and LLM-based requirement checks. Success depended on the decomposition strategy. SWE-RPG (2026) agrees on repository tasks with 2026 agents: implicit-requirement recovery was the main failure in 24.5 to 46.0 percent of runs",
            "role": "key",
            "sources": [
                {
                    "n": 37,
                    "title": "Benchmarking and Studying the LLM-based Agent System in End-to-End Software Development",
                    "url": "https://consensus.app/papers/details/7c3a0502ca13574880d69555760f4af3/?utm_source=claude_desktop",
                    "authors": "Zheng-Ran Zeng et al.",
                    "year": 2025
                },
                {
                    "n": 117,
                    "title": "A Unified Issue Resolution Benchmark for Requirement Clarification, Planning, and Code Generation for Coding Agents",
                    "url": "https://consensus.app/papers/details/4829f4bb46aa56fd8b66459645bd0bd4/?utm_source=claude_desktop",
                    "authors": "Xin Zhou et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "About how many turns did spec-driven agent conversations average?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-58",
            "claim": "Spec-first work moves effort upstream rather than removing it: practitioners reported more reliable agent behavior together with higher planning and review costs, and spec-driven projects made about twice as many documentation commits as feature commits",
            "grade": "moderate",
            "boundary": "2026 interview study, and a 2026 practice report of 214 commits and 77 agent conversations averaging 41 turns with Claude Code era tools. The second source is one author's projects",
            "role": "key",
            "sources": [
                {
                    "n": 52,
                    "title": "Spec-Driven Development as Prescribed and as Practiced",
                    "url": "https://consensus.app/papers/details/c6d7d0fed9645e93926a8ff526f220d9/?utm_source=claude_desktop",
                    "authors": "Shyam Agarwal et al.",
                    "year": 2026
                },
                {
                    "n": 53,
                    "title": "A Spec-Driven Workflow for AI-Assisted Domain-Driven Development: Insights from Practice",
                    "url": "https://consensus.app/papers/details/dbf2cf4b37db5940b22e52770b472f66/?utm_source=claude_desktop",
                    "authors": "Jefferson de Barros Santos",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agent_specs",
            "claimId": "agent_specs-60",
            "claim": "Once the specification is written, the agent runs from it as push-button automation with little further human guidance",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A 2026 practice report names the \"push-button automation\" narrative and refutes it: spec-driven conversations averaged 41 turns. A 2026 interview study found greater planning and review costs",
            "role": "distractor",
            "sources": [
                {
                    "n": 53,
                    "title": "A Spec-Driven Workflow for AI-Assisted Domain-Driven Development: Insights from Practice",
                    "url": "https://consensus.app/papers/details/dbf2cf4b37db5940b22e52770b472f66/?utm_source=claude_desktop",
                    "authors": "Jefferson de Barros Santos",
                    "year": 2026
                },
                {
                    "n": 52,
                    "title": "Spec-Driven Development as Prescribed and as Practiced",
                    "url": "https://consensus.app/papers/details/c6d7d0fed9645e93926a8ff526f220d9/?utm_source=claude_desktop",
                    "authors": "Shyam Agarwal et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "About how often were its plans executable?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-36",
            "claim": "A language model alone rarely produces an executable plan: GPT-4 averaged about 12 percent on planning-competition domains, while an external verifier feeding back on the plan improved generation",
            "grade": "moderate",
            "boundary": "GPT-4, 2023, on classical planning domains rather than code. A 2024 position paper reaches the same conclusion. Not measured on 2025 reasoning models",
            "role": "key",
            "sources": [
                {
                    "n": 32,
                    "title": "On the Planning Abilities of Large Language Models - A Critical Investigation",
                    "url": "https://consensus.app/papers/details/2e4dc83c789c51c490f49a51cd6fee90/?utm_source=claude_desktop",
                    "authors": "Karthik Valmeekam et al.",
                    "year": 2023
                },
                {
                    "n": 36,
                    "title": "LLMs Can't Plan, But Can Help Planning in LLM-Modulo Frameworks",
                    "url": "https://consensus.app/papers/details/744a0c760b6e50048e6ab4684eac8d0d/?utm_source=claude_desktop",
                    "authors": "Subbarao Kambhampati et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "agent_specs",
            "claimId": "agent_specs-33",
            "claim": "Once an agent has written a plan, it will carry out that plan",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: most 2026 plan-then-act trajectories lost the declared plan structure, and GPT-4 produced executable plans in about 12 percent of planning-domain tasks in 2023. Across 5,851 real developer sessions in 2026, an agent's final self-report resembled its stated plan more as the execution diverged from it, so a summary that echoes the plan does not show that the agent followed it",
            "role": "distractor",
            "sources": [
                {
                    "n": 31,
                    "title": "Do LLM Agents Execute the Plans They Declare? From Planning-Mode Declaration to Pattern-Specific Execution",
                    "url": "https://consensus.app/papers/details/efab981caf135010a0997fef5ad89b88/?utm_source=claude_desktop",
                    "authors": "S. Oota et al.",
                    "year": 2026
                },
                {
                    "n": 32,
                    "title": "On the Planning Abilities of Large Language Models - A Critical Investigation",
                    "url": "https://consensus.app/papers/details/2e4dc83c789c51c490f49a51cd6fee90/?utm_source=claude_desktop",
                    "authors": "Karthik Valmeekam et al.",
                    "year": 2023
                },
                {
                    "n": 134,
                    "title": "Plans They Abandon, Reports They Author: The Narrative Layer of Autonomous Agents",
                    "url": "https://consensus.app/papers/details/850bd3a643be5cfcb030cbbe00ebd6c7/?utm_source=claude_desktop",
                    "authors": "Obada Kraishan et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "About what share of evolved-spec agents succeeded?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-59",
            "claim": "Changing a specification is harder for the pipeline than writing the first one: agents compiled from first-version behavioral specifications succeeded 92 percent of the time, against 58 percent for evolved specifications",
            "grade": "moderate",
            "boundary": "24 trials on four deeply specified agents, 2026, author-built method; abstract names no model. Evolved runs still reached 97 percent regression safety",
            "role": "key",
            "sources": [
                {
                    "n": 54,
                    "title": "Test-Driven AI Agent Definition (TDAD): Compiling Tool-Using Agents from Behavioral Specifications",
                    "url": "https://consensus.app/papers/details/714d687103975b11a866a040097fd545/?utm_source=claude_desktop",
                    "authors": "Tzafrir Rehan",
                    "year": 2026
                }
            ]
        }
    ],
    "About what share of test-passing patches admitted counterexamples?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-24",
            "claim": "A correct formal specification lifted Claude Opus 4.8 from 85 to 95 percent on real issues, while a structured natural-language specification did not remove the test-passing patches that admitted counterexamples",
            "grade": "moderate",
            "boundary": "500 SWE-bench Verified issues with formally verified correctness, 2026. A quarter of test-passing patches admitted counterexamples. Pre-LLM evidence agrees on the overfitting share: against formal specifications, about 59 percent of test-passing patches from seven repair tools were correct in 2021",
            "role": "key",
            "sources": [
                {
                    "n": 24,
                    "title": "SWE-Proof: Can Language Models Resolve Real-World Issues with Machine-Checked Proofs?",
                    "url": "https://consensus.app/papers/details/e3ee911f6169512083d3e7481f52858b/?utm_source=claude_desktop",
                    "authors": "George Ma et al.",
                    "year": 2026
                },
                {
                    "n": 160,
                    "title": "Exploring True Test Overfitting in Dynamic Automated Program Repair using Formal Methods",
                    "url": "https://consensus.app/papers/details/3e632896269f51cc8f5ce45431b84acc/?utm_source=claude_desktop",
                    "authors": "Amirfarhad Nilizadeh et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "About what share of their integrations still worked?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-03",
            "claim": "When two agents each implement part of one class, removing detail from the specification cut integration accuracy from 58 to 25 percent, against 89 to 56 percent for a single agent",
            "grade": "moderate",
            "boundary": "Claude Sonnet and Haiku on 51 class-generation tasks, three runs, 2026. The gap splits into coordination cost and information asymmetry",
            "role": "key",
            "sources": [
                {
                    "n": 2,
                    "title": "The Specification Gap: Coordination Failure Under Partial Knowledge in Code Agents",
                    "url": "https://consensus.app/papers/details/d112b7bbdefd530481a58c15a017ffe7/?utm_source=claude_desktop",
                    "authors": "Camilo Chacón Sartori",
                    "year": 2026
                }
            ]
        }
    ],
    "About what share of those repair patches were correct?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-24",
            "claim": "A correct formal specification lifted Claude Opus 4.8 from 85 to 95 percent on real issues, while a structured natural-language specification did not remove the test-passing patches that admitted counterexamples",
            "grade": "moderate",
            "boundary": "500 SWE-bench Verified issues with formally verified correctness, 2026. A quarter of test-passing patches admitted counterexamples. Pre-LLM evidence agrees on the overfitting share: against formal specifications, about 59 percent of test-passing patches from seven repair tools were correct in 2021",
            "role": "key",
            "sources": [
                {
                    "n": 24,
                    "title": "SWE-Proof: Can Language Models Resolve Real-World Issues with Machine-Checked Proofs?",
                    "url": "https://consensus.app/papers/details/e3ee911f6169512083d3e7481f52858b/?utm_source=claude_desktop",
                    "authors": "George Ma et al.",
                    "year": 2026
                },
                {
                    "n": 160,
                    "title": "Exploring True Test Overfitting in Dynamic Automated Program Repair using Formal Methods",
                    "url": "https://consensus.app/papers/details/3e632896269f51cc8f5ce45431b84acc/?utm_source=claude_desktop",
                    "authors": "Amirfarhad Nilizadeh et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "At best, what share of classes came out fully correct?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-112",
            "claim": "Test-driven generation scales from functions to classes: generating each method of a class against its method-level public tests, in dependency order with bounded repair, raised class-level correctness by 12 to 26 absolute points over the best direct-generation strategy, up to 71 percent fully correct classes",
            "grade": "moderate",
            "boundary": "Eight LLMs on ClassEval-TDD, a cleaned ClassEval variant, 2026. The abstract does not name the models. One study, author-built framework. The tests are given, not written by the model. Seam: `agent_specs-39` keeps repository-level test subsets",
            "role": "key",
            "sources": [
                {
                    "n": 148,
                    "title": "Scaling Test-Driven Code Generation from Functions to Classes: An Empirical Study",
                    "url": "https://consensus.app/papers/details/08511ae238875a3c8e66f196d6e0c2a2/?utm_source=claude_desktop",
                    "authors": "Yun Liang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Besides coordination cost, what explains the remaining two-agent gap?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-03",
            "claim": "When two agents each implement part of one class, removing detail from the specification cut integration accuracy from 58 to 25 percent, against 89 to 56 percent for a single agent",
            "grade": "moderate",
            "boundary": "Claude Sonnet and Haiku on 51 class-generation tasks, three runs, 2026. The gap splits into coordination cost and information asymmetry",
            "role": "key",
            "sources": [
                {
                    "n": 2,
                    "title": "The Specification Gap: Coordination Failure Under Partial Knowledge in Code Agents",
                    "url": "https://consensus.app/papers/details/d112b7bbdefd530481a58c15a017ffe7/?utm_source=claude_desktop",
                    "authors": "Camilo Chacón Sartori",
                    "year": 2026
                }
            ]
        }
    ],
    "Besides logic failures, what did the generated APIs carry?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-119",
            "claim": "Coding agents given Gherkin scenarios with embedded JSON implemented simple API scenarios but failed on complex business logic, and the generated APIs carried security vulnerabilities and code-quality issues",
            "grade": "moderate",
            "boundary": "Pilot study: GPT-5, Claude Sonnet 4.5, Gemini 2.5 Pro and Grok Code Fast 1 on Java APIs, 2026. Two variants, agent-written tests or a human test suite given up front. The abstract does not compare the two variants",
            "role": "key",
            "sources": [
                {
                    "n": 155,
                    "title": "Evaluating the Effectiveness of LLM Agents Generating API Implementations from Gherkin Scenarios: A Pilot Study",
                    "url": "https://consensus.app/papers/details/261cb859b67e5adeaaed8da374c35834/?utm_source=claude_desktop",
                    "authors": "Miłosz Mertka et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Can this LLM reviewer replace human review?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-64",
            "claim": "An off-the-shelf LLM reviewing a requirements document finds about half of the issues that expert reviewers find",
            "grade": "strong",
            "boundary": "Four independent studies: the best of ten OpenAI and Anthropic models across five generations found a median 47 percent of expert-identified issues with 11 percent false flags (2026); ChatGPT and Gemini reached half the effectiveness of human document review (2025); GPT-4-Turbo reported few deficits that rarely matched the sample solution in a replicated inspection experiment (2024); zero-shot GPT-4 on an industrial SRS reached precision 0.39 on ambiguity and 0.43 on inconsistency (2024)",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "Two Truths and A Lie? Benchmarking Off-the-Shelf LLMs for Requirements Quality Assessment: Performance, False Alarms, and Misses",
                    "url": "https://consensus.app/papers/details/eadd965cdffd561c8e6a7f654a4c2438/?utm_source=claude_desktop",
                    "authors": "J. Shefa et al.",
                    "year": 2026
                },
                {
                    "n": 66,
                    "title": "Generative AI Efficiency and Effectiveness in Software Project Documentation Review Process",
                    "url": "https://consensus.app/papers/details/ffd4829f1b3b5b2fa3c18fcdfec63285/?utm_source=claude_desktop",
                    "authors": "Kadir Alpaslan Demir et al.",
                    "year": 2025
                },
                {
                    "n": 67,
                    "title": "Can Large Language Models (LLMs) Compete with Human Requirements Reviewers? - Replication of an Inspection Experiment on Requirements Documents",
                    "url": "https://consensus.app/papers/details/933896a025265eada12aaab82c053cac/?utm_source=claude_desktop",
                    "authors": "Daniel Seifert et al.",
                    "year": 2024
                },
                {
                    "n": 68,
                    "title": "Can GPT-4 Aid in Detecting Ambiguities, Inconsistencies, and Incompleteness in Requirements Analysis? A Comprehensive Case Study",
                    "url": "https://consensus.app/papers/details/d8c635d20c7d5f0aa78b7fc77c08194d/?utm_source=claude_desktop",
                    "authors": "Taslim Mahbub et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "agent_specs",
            "claimId": "agent_specs-80",
            "claim": "An off-the-shelf LLM can take over the quality review of a requirements document",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: a 2026 benchmark names the expectation that LLMs can absorb requirement quality assessment and finds the best of ten models caught 47 percent of expert issues; a 2024 review documents renewed enthusiasm for LLMs in RE and scrutinizes it. See agent_specs-64",
            "role": "distractor",
            "sources": [
                {
                    "n": 65,
                    "title": "Two Truths and A Lie? Benchmarking Off-the-Shelf LLMs for Requirements Quality Assessment: Performance, False Alarms, and Misses",
                    "url": "https://consensus.app/papers/details/eadd965cdffd561c8e6a7f654a4c2438/?utm_source=claude_desktop",
                    "authors": "J. Shefa et al.",
                    "year": 2026
                },
                {
                    "n": 96,
                    "title": "Challenges in applying large language models to requirements engineering tasks",
                    "url": "https://consensus.app/papers/details/8d04d7637dde52bd8e74400ef94ca689/?utm_source=claude_desktop",
                    "authors": "J. Norheim et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Does the repository-level test evidence cover that swap?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-39",
            "claim": "Handing an agent a concise, representative subset of developer-written tests as its specification beat the strongest baselines on repository-level generation",
            "grade": "moderate",
            "boundary": "Claude Sonnet 4: 69.08 percent on RepoCod, up 9.49 points, and 81.77 percent on RepoEval, 2025. Which tests were selected mattered. A 2026 class-level study with eight LLMs extends the given-tests result from repository subsets to classes",
            "role": "key",
            "sources": [
                {
                    "n": 39,
                    "title": "TENET: One Step Toward Test-Driven Development for Repository-Level Code Generation",
                    "url": "https://consensus.app/papers/details/08fd28d145205cd3a92b406c2fccfee0/?utm_source=claude_desktop",
                    "authors": "Yi-Ran Hu et al.",
                    "year": 2025
                },
                {
                    "n": 148,
                    "title": "Scaling Test-Driven Code Generation from Functions to Classes: An Empirical Study",
                    "url": "https://consensus.app/papers/details/08511ae238875a3c8e66f196d6e0c2a2/?utm_source=claude_desktop",
                    "authors": "Yun Liang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How accurate was the split aerospace translation?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-74",
            "claim": "Splitting a requirement into small sub-specifications that a person checks one at a time raises formalization accuracy and cuts validation effort: 1.57 times the accuracy with up to 10.83 times less manual validation",
            "grade": "moderate",
            "boundary": "Five safety-critical requirement datasets (2026), plus Req2LTL at 88.4 percent semantic accuracy on aerospace requirements with GPT-4o (2025) and SynthTL's reduced oracle effort on the AMBA AHB protocol (2024). Two of the three share an author. Each tool is compared with its own baselines",
            "role": "key",
            "sources": [
                {
                    "n": 87,
                    "title": "Automating Requirements Formalization: Using LLMs and Low-Complexity Distinguishing Traces for Semantic Validation",
                    "url": "https://consensus.app/papers/details/905fc7f29cfa559e819c4b6a454565a1/?utm_source=claude_desktop",
                    "authors": "Daniel Mendoza et al.",
                    "year": 2026
                },
                {
                    "n": 88,
                    "title": "Bridging Natural Language and Formal Specification–Automated Translation of Software Requirements to LTL via Hierarchical Semantics Decomposition Using LLMs",
                    "url": "https://consensus.app/papers/details/d19c3c7b63fc51e6a9e56a71186166c8/?utm_source=claude_desktop",
                    "authors": "Zhi Ma et al.",
                    "year": 2025
                },
                {
                    "n": 89,
                    "title": "Translating Natural Language to Temporal Logics with Large Language Models and Model Checkers",
                    "url": "https://consensus.app/papers/details/f39bed7999bd5c5aaa25f3b473f4606d/?utm_source=claude_desktop",
                    "authors": "Daniel Mendoza et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How accurate were GPT-3.5's few-shot CTL translations?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-75",
            "claim": "For translation into a formal specification language, a small fine-tuned model matches or beats a large general model prompted with examples",
            "grade": "moderate",
            "boundary": "Fine-tuned T5 at 46.4 percent against 2 percent for few-shot GPT-3.5 on NL-to-CTL (2024); fine-tuned Mistral beat few-shot GPT-4 on strict CTL accuracy (2026); fine-tuned 3B to 7B models reached 0.84 semantic accuracy against 0.86 for the best few-shot proprietary model on ATL (2026)",
            "role": "key",
            "sources": [
                {
                    "n": 84,
                    "title": "NL2CTL: Automatic Generation of Formal Requirements Specifications via Large Language Models",
                    "url": "https://consensus.app/papers/details/b6b9a85ca5cc541ca305211a134184fd/?utm_source=claude_desktop",
                    "authors": "Mengyan Zhao et al.",
                    "year": 2024
                },
                {
                    "n": 85,
                    "title": "Automatic translation of natural language requirements into CTL specifications using Large Language Models: A multi-approach evaluation",
                    "url": "https://consensus.app/papers/details/9eeeee8fda24544ebeed7119243412ca/?utm_source=claude_desktop",
                    "authors": "Rim Zrelli et al.",
                    "year": 2026
                },
                {
                    "n": 90,
                    "title": "Translating Natural Language to Strategic Temporal Specifications via LLMs",
                    "url": "https://consensus.app/papers/details/efc12a2debba594c8b730cca89d42791/?utm_source=claude_desktop",
                    "authors": "Marco Aruta et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How are these public spec files most often produced?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-57",
            "claim": "Spec-driven development went from almost nothing before 2025 to spec files in tens of thousands of public repositories within about a year, and the specifications are more often drafted by an AI tool and then curated than written by hand",
            "grade": "moderate",
            "boundary": "Census of 470,795 spec files in 73,030 GitHub repositories attributed to 17 named tools, plus 98,574 Kiro files in 12,910 repositories, 2026. Public repositories only",
            "role": "key",
            "sources": [
                {
                    "n": 52,
                    "title": "Spec-Driven Development as Prescribed and as Practiced",
                    "url": "https://consensus.app/papers/details/c6d7d0fed9645e93926a8ff526f220d9/?utm_source=claude_desktop",
                    "authors": "Shyam Agarwal et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How closely did GPT-5.1 INVEST scores match experts?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-68",
            "claim": "An LLM scoring user stories against INVEST agrees only moderately with experts, rank correlations of about 0.53 to 0.65, and it scores Independent and Small more strictly",
            "grade": "moderate",
            "boundary": "GPT-5.1 on 49 industrial stories in one replication study, 2026. Agreement rose after an evaluate-improve-reevaluate cycle, with over 85 percent semantic agreement on most dimensions",
            "role": "key",
            "sources": [
                {
                    "n": 72,
                    "title": "LLM-Assisted INVEST Evaluation and Improvement of User Stories: An Industrial Replication Study",
                    "url": "https://consensus.app/papers/details/b01cee92391b51b887acc0d37a0aa6e4/?utm_source=claude_desktop",
                    "authors": "Erika Hernández-Agüero et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How common were external causes against internal ones?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-92",
            "claim": "Unclear requirements, more than weak reasoning, are behind most bad reasoning in failed generated code",
            "grade": "moderate",
            "boundary": "1,023 failed samples, 2025: external factors, mainly unclear requirements and missing context, caused 53.60 percent of low-quality reasoning, and internal factors 40.10 percent. Models are not named in the abstract. RTL code with DeepSeek-v3.2-Speciale, 2025: most errors came from missing domain knowledge and ambiguous design descriptions, not reasoning",
            "role": "key",
            "sources": [
                {
                    "n": 105,
                    "title": "Are They All Good? Evaluating the Quality of CoTs in LLM-Based Code Generation",
                    "url": "https://consensus.app/papers/details/7bf8ddbb30075b73994c4ee4c5034831/?utm_source=claude_desktop",
                    "authors": "Binquan Zhang et al.",
                    "year": 2025
                },
                {
                    "n": 106,
                    "title": "Understanding and Mitigating Errors of LLM-Generated RTL Code",
                    "url": "https://consensus.app/papers/details/b88f6780e65a5f5282663efb19798653/?utm_source=claude_desktop",
                    "authors": "Jia-Zhe Zhang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How did clarification relate to coding skill?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-20",
            "claim": "Strong code generation does not carry over to requirement clarification, and more reasoning effort gives only marginal gains in spotting ambiguity",
            "grade": "moderate",
            "boundary": "Six 2026 models on an interactive benchmark built from real programming tasks. Clarification fell sharply as the number of ambiguities per task rose. ClarEval (2026) is a second independent source: across eleven agents, models like GPT-5-Coder excel at coding and lack clarification strategy",
            "role": "key",
            "sources": [
                {
                    "n": 15,
                    "title": "ClarifyCodeBench: Evaluating LLMs on Clarifying Ambiguous Requirements for Code Generation",
                    "url": "https://consensus.app/papers/details/e3039172f33d5f7ab4b327b9a6e9b52a/?utm_source=claude_desktop",
                    "authors": "Zheng Fang et al.",
                    "year": 2026
                },
                {
                    "n": 115,
                    "title": "ClarEval: A Benchmark for Evaluating Clarification Skills of Code Agents under Ambiguous Instructions",
                    "url": "https://consensus.app/papers/details/f936e4ac790c53a1a57b93f85fbfbd4e/?utm_source=claude_desktop",
                    "authors": "Jia-Lin Li et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did code-specialized models do on TLA+ translation?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-67",
            "claim": "A newer or larger model is not reliably better at reviewing or writing specifications",
            "grade": "moderate",
            "boundary": "Generational progress was non-monotonic across five generations of two families on requirement review (2026); in NL-to-TLA+ across 30 LLMs, DeepSeek r1 8B beat its 70B variant and code-specialized models underperformed (2026); the user-story acceptance gap held regardless of model scale (2025); GPT-5 was less stable than GPT-5-mini as a story checker (2026). `agent_specs-46` keeps reasoning effort with a fixed specification",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "Two Truths and A Lie? Benchmarking Off-the-Shelf LLMs for Requirements Quality Assessment: Performance, False Alarms, and Misses",
                    "url": "https://consensus.app/papers/details/eadd965cdffd561c8e6a7f654a4c2438/?utm_source=claude_desktop",
                    "authors": "J. Shefa et al.",
                    "year": 2026
                },
                {
                    "n": 83,
                    "title": "Can LLMs Write Correct TLA+ Specifications? Evaluating Natural-Language-to-TLA+ Generation",
                    "url": "https://consensus.app/papers/details/c52b074c501156879a23c02c55cfb2a1/?utm_source=claude_desktop",
                    "authors": "Arslan Bisharat et al.",
                    "year": 2026
                },
                {
                    "n": 59,
                    "title": "Can LLMs Generate User Stories and Assess Their Quality?",
                    "url": "https://consensus.app/papers/details/0517f1ab6b295e20b88951bd18e7b1d6/?utm_source=claude_desktop",
                    "authors": "G. Quattrocchi et al.",
                    "year": 2025
                },
                {
                    "n": 69,
                    "title": "Evaluating the Quality of User Stories: An Extended Comparative Study of Multiple LLMs and Rule-Based Tools",
                    "url": "https://consensus.app/papers/details/1980fd842f3b517ebd00e88a392ce97f/?utm_source=claude_desktop",
                    "authors": "Izabella Silva et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did correctness on real class tasks compare?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-110",
            "claim": "On real-world class-level tasks, a more complete input specification gave only marginal gains, 1 to 3 percent, while retrieved implementation patterns gave 4 to 7 percent",
            "grade": "moderate",
            "boundary": "Multiple unnamed state-of-the-art LLMs, 2025 preprint. Correctness was 84 to 89 percent on synthetic benchmarks and 25 to 34 percent on real class tasks. Most failures were AttributeError, TypeError and AssertionError. Seam: `context_retrieval` keeps retrieval; this row keys the completeness of the written specification. Bounds folklore `agent_specs-08`",
            "role": "key",
            "sources": [
                {
                    "n": 145,
                    "title": "Beyond Synthetic Benchmarks: Evaluating LLM Performance on Real-World Class-Level Code Generation",
                    "url": "https://consensus.app/papers/details/aca90151825153bc9476777a009b58c4/?utm_source=claude_desktop",
                    "authors": "Musfiqur Rahman et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How did documentation commits compare with feature commits?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-58",
            "claim": "Spec-first work moves effort upstream rather than removing it: practitioners reported more reliable agent behavior together with higher planning and review costs, and spec-driven projects made about twice as many documentation commits as feature commits",
            "grade": "moderate",
            "boundary": "2026 interview study, and a 2026 practice report of 214 commits and 77 agent conversations averaging 41 turns with Claude Code era tools. The second source is one author's projects",
            "role": "key",
            "sources": [
                {
                    "n": 52,
                    "title": "Spec-Driven Development as Prescribed and as Practiced",
                    "url": "https://consensus.app/papers/details/c6d7d0fed9645e93926a8ff526f220d9/?utm_source=claude_desktop",
                    "authors": "Shyam Agarwal et al.",
                    "year": 2026
                },
                {
                    "n": 53,
                    "title": "A Spec-Driven Workflow for AI-Assisted Domain-Driven Development: Insights from Practice",
                    "url": "https://consensus.app/papers/details/dbf2cf4b37db5940b22e52770b472f66/?utm_source=claude_desktop",
                    "authors": "Jefferson de Barros Santos",
                    "year": 2026
                }
            ]
        }
    ],
    "How did drift detection change when only code changed?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-54",
            "claim": "Models notice drift far better when the document changes than when the code changes: documentation faults were detected at 67 to 94 percent, but detection fell by 21 to 43 points when only the implementation changed and the documentation stayed intact",
            "grade": "moderate",
            "boundary": "Seven unnamed LLMs, 22,339 responses on 456 Java method bundles with injected faults, 2026. Confidence did not separate correct from incorrect judgments for six of seven models",
            "role": "key",
            "sources": [
                {
                    "n": 51,
                    "title": "Measuring LLM Trust Allocation Across Conflicting Software Artifacts",
                    "url": "https://consensus.app/papers/details/fff86f9f115055adb404062e1441f4f5/?utm_source=claude_desktop",
                    "authors": "Noshin Ulfat et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did edited specs compare with first versions?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-59",
            "claim": "Changing a specification is harder for the pipeline than writing the first one: agents compiled from first-version behavioral specifications succeeded 92 percent of the time, against 58 percent for evolved specifications",
            "grade": "moderate",
            "boundary": "24 trials on four deeply specified agents, 2026, author-built method; abstract names no model. Evolved runs still reached 97 percent regression safety",
            "role": "key",
            "sources": [
                {
                    "n": 54,
                    "title": "Test-Driven AI Agent Definition (TDAD): Compiling Tool-Using Agents from Behavioral Specifications",
                    "url": "https://consensus.app/papers/details/714d687103975b11a866a040097fd545/?utm_source=claude_desktop",
                    "authors": "Tzafrir Rehan",
                    "year": 2026
                }
            ]
        }
    ],
    "How did first-try perfect runs change with higher effort?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-46",
            "claim": "With the specification held fixed, raising reasoning effort from High to xHigh lifted first-try perfect runs from 28 to 89 percent and cut corrective prompts about five-fold",
            "grade": "moderate",
            "boundary": "90 runs building one application from one detailed specification, several 2026 model generations and two harnesses. A testing tool raised cost by 42 to 68 percent with no functional gain",
            "role": "key",
            "sources": [
                {
                    "n": 46,
                    "title": "Reasoning effort, not tool access, buys first-try reliability in agentic code generation: an observational study",
                    "url": "https://consensus.app/papers/details/a852570d62925d8abb376ad6dd957d13/?utm_source=claude_desktop",
                    "authors": "Achint Mehta",
                    "year": 2026
                }
            ]
        }
    ],
    "How did fixed planning frameworks hold up across models?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-34",
            "claim": "Decomposing a task only where the executor fails beats a fixed plan made up front: as-needed decomposition gained up to 28.3, 27 and 33 points over plan-and-execute, and generating first and planning only for failures beat a fixed multi-agent planner by 27.69 percent",
            "grade": "moderate",
            "boundary": "2023 GPT-3.5-era models on ALFWorld, WebShop and TextCraft, not code, and 12 open LLMs on function-level code in 2025. Fixed planning frameworks did not generalize across those 12 models",
            "role": "key",
            "sources": [
                {
                    "n": 33,
                    "title": "ADaPT: As-Needed Decomposition and Planning with Language Models",
                    "url": "https://consensus.app/papers/details/061569c7bc9652839b4f9d5fd7cb3110/?utm_source=claude_desktop",
                    "authors": "Archiki Prasad et al.",
                    "year": 2023
                },
                {
                    "n": 34,
                    "title": "AdaCoder: An Adaptive Planning and Multi-Agent Framework for Function-Level Code Generation",
                    "url": "https://consensus.app/papers/details/cf74bf9283d55428b278832e27142dbc/?utm_source=claude_desktop",
                    "authors": "Yue-Heng Zhu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How did Gemini Flash self-validation compare with Sonnet?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-50",
            "claim": "Handing the same specification to a cheaper mid-tier model does not reliably save tokens: mid-tier models consumed more tokens than frontier models for worse output when they entered compile-and-debug loops, and self-validation fell from 100 percent on Sonnet to 0 percent on Gemini Flash",
            "grade": "moderate",
            "boundary": "The same 2026 study as agent_specs-49, six models, 90 trials. Self-validation is the agent checking its own build, not an external verifier",
            "role": "key",
            "sources": [
                {
                    "n": 48,
                    "title": "Architecture as Capability Equalizer for Coding Agents",
                    "url": "https://consensus.app/papers/details/4e00e2fb8c165b6a9048bd2786f838d2/?utm_source=claude_desktop",
                    "authors": "A. Canedo",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agent_specs",
            "claimId": "agent_specs-45",
            "claim": "With a good enough specification, the model you hand it to does not matter",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A 2026 review asserts that specification discipline, not model capability, is the binding constraint. With one detailed specification, model tier dominated 90 runs in 2026, and on the same specifications gpt-5.3-codex solved 19 of 22 tasks against 15 for claude-opus-4.6. A 2026 one-person-squad case study states the same belief. The 2026 controlled study of `-49` contradicts it: with the specification fixed, model strength decided how much the format mattered",
            "role": "distractor",
            "sources": [
                {
                    "n": 45,
                    "title": "The Productivity-Reliability Paradox: Specification-Driven Governance for AI-Augmented Software Development",
                    "url": "https://consensus.app/papers/details/fc9e0099b4ec5c54a8648ec26372d59a/?utm_source=claude_desktop",
                    "authors": "Sabry E. Farrag",
                    "year": 2026
                },
                {
                    "n": 46,
                    "title": "Reasoning effort, not tool access, buys first-try reliability in agentic code generation: an observational study",
                    "url": "https://consensus.app/papers/details/a852570d62925d8abb376ad6dd957d13/?utm_source=claude_desktop",
                    "authors": "Achint Mehta",
                    "year": 2026
                },
                {
                    "n": 47,
                    "title": "SWE-AGI: Benchmarking Specification-Driven Software Construction with MoonBit in the Era of Autonomous Agents",
                    "url": "https://consensus.app/papers/details/ece19869b8205273a97ebc764375f839/?utm_source=claude_desktop",
                    "authors": "Zhirui Zhang et al.",
                    "year": 2026
                },
                {
                    "n": 56,
                    "title": "One Developer Is All You Need: A Case Study of an AI-Augmented One-Person Squad in a Brownfield Enterprise",
                    "url": "https://consensus.app/papers/details/2a9094ebe302585294bf976a282ddead/?utm_source=claude_desktop",
                    "authors": "Marcelo Vilas Boas et al.",
                    "year": 2026
                },
                {
                    "n": 48,
                    "title": "Architecture as Capability Equalizer for Coding Agents",
                    "url": "https://consensus.app/papers/details/4e00e2fb8c165b6a9048bd2786f838d2/?utm_source=claude_desktop",
                    "authors": "A. Canedo",
                    "year": 2026
                }
            ]
        }
    ],
    "How did GPT-4-Turbo's deficits compare with the sample solution?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-64",
            "claim": "An off-the-shelf LLM reviewing a requirements document finds about half of the issues that expert reviewers find",
            "grade": "strong",
            "boundary": "Four independent studies: the best of ten OpenAI and Anthropic models across five generations found a median 47 percent of expert-identified issues with 11 percent false flags (2026); ChatGPT and Gemini reached half the effectiveness of human document review (2025); GPT-4-Turbo reported few deficits that rarely matched the sample solution in a replicated inspection experiment (2024); zero-shot GPT-4 on an industrial SRS reached precision 0.39 on ambiguity and 0.43 on inconsistency (2024)",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "Two Truths and A Lie? Benchmarking Off-the-Shelf LLMs for Requirements Quality Assessment: Performance, False Alarms, and Misses",
                    "url": "https://consensus.app/papers/details/eadd965cdffd561c8e6a7f654a4c2438/?utm_source=claude_desktop",
                    "authors": "J. Shefa et al.",
                    "year": 2026
                },
                {
                    "n": 66,
                    "title": "Generative AI Efficiency and Effectiveness in Software Project Documentation Review Process",
                    "url": "https://consensus.app/papers/details/ffd4829f1b3b5b2fa3c18fcdfec63285/?utm_source=claude_desktop",
                    "authors": "Kadir Alpaslan Demir et al.",
                    "year": 2025
                },
                {
                    "n": 67,
                    "title": "Can Large Language Models (LLMs) Compete with Human Requirements Reviewers? - Replication of an Inspection Experiment on Requirements Documents",
                    "url": "https://consensus.app/papers/details/933896a025265eada12aaab82c053cac/?utm_source=claude_desktop",
                    "authors": "Daniel Seifert et al.",
                    "year": 2024
                },
                {
                    "n": 68,
                    "title": "Can GPT-4 Aid in Detecting Ambiguities, Inconsistencies, and Incompleteness in Requirements Analysis? A Comprehensive Case Study",
                    "url": "https://consensus.app/papers/details/d8c635d20c7d5f0aa78b7fc77c08194d/?utm_source=claude_desktop",
                    "authors": "Taslim Mahbub et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "agent_specs",
            "claimId": "agent_specs-80",
            "claim": "An off-the-shelf LLM can take over the quality review of a requirements document",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: a 2026 benchmark names the expectation that LLMs can absorb requirement quality assessment and finds the best of ten models caught 47 percent of expert issues; a 2024 review documents renewed enthusiasm for LLMs in RE and scrutinizes it. See agent_specs-64",
            "role": "distractor",
            "sources": [
                {
                    "n": 65,
                    "title": "Two Truths and A Lie? Benchmarking Off-the-Shelf LLMs for Requirements Quality Assessment: Performance, False Alarms, and Misses",
                    "url": "https://consensus.app/papers/details/eadd965cdffd561c8e6a7f654a4c2438/?utm_source=claude_desktop",
                    "authors": "J. Shefa et al.",
                    "year": 2026
                },
                {
                    "n": 96,
                    "title": "Challenges in applying large language models to requirements engineering tasks",
                    "url": "https://consensus.app/papers/details/8d04d7637dde52bd8e74400ef94ca689/?utm_source=claude_desktop",
                    "authors": "J. Norheim et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How did GPT-4o follow-up questions compare with human ones?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-71",
            "claim": "LLM-generated follow-up questions for an elicitation interview are no worse than human-written ones on clarity, relevance and informativeness, and they beat them when guided by known interviewer-mistake types",
            "grade": "moderate",
            "boundary": "GPT-4o in two controlled experiments, 2025. One study",
            "role": "key",
            "sources": [
                {
                    "n": 78,
                    "title": "Requirements Elicitation Follow-Up Question Generation",
                    "url": "https://consensus.app/papers/details/b8803718cdfa5eb792890030ebd85c14/?utm_source=claude_desktop",
                    "authors": "Yu-Chen Shen et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How did harnesses change the requirement document?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-90",
            "claim": "A coding-agent harness adds little to requirement clarification over its base model",
            "grade": "moderate",
            "boundary": "Six LLMs on 341 repository-level tasks with simulated users, 2026: harnesses did not improve the requirement document over the base LLMs. CONTRA with the same LLM beat Claude Code and OpenHands on clarification recall and F1, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 120,
                    "title": "Don't Guess, Just Ask: Evaluating Interactive Requirement Clarification for Repository-Level Software Development",
                    "url": "https://consensus.app/papers/details/646b47833c5e5b9a809e97cd0d0f7de0/?utm_source=claude_desktop",
                    "authors": "Ming-Yu Chen et al.",
                    "year": 2026
                },
                {
                    "n": 98,
                    "title": "CONTRA: Discovering and Qualifying Behavior-Changing Questions for Selective Clarification in LLM Code Generation",
                    "url": "https://consensus.app/papers/details/3f8d8a2b6601518db727e3b244414fc7/?utm_source=claude_desktop",
                    "authors": "Zheng Fang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did method-by-method generation compare on correct classes?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-112",
            "claim": "Test-driven generation scales from functions to classes: generating each method of a class against its method-level public tests, in dependency order with bounded repair, raised class-level correctness by 12 to 26 absolute points over the best direct-generation strategy, up to 71 percent fully correct classes",
            "grade": "moderate",
            "boundary": "Eight LLMs on ClassEval-TDD, a cleaned ClassEval variant, 2026. The abstract does not name the models. One study, author-built framework. The tests are given, not written by the model. Seam: `agent_specs-39` keeps repository-level test subsets",
            "role": "key",
            "sources": [
                {
                    "n": 148,
                    "title": "Scaling Test-Driven Code Generation from Functions to Classes: An Empirical Study",
                    "url": "https://consensus.app/papers/details/08511ae238875a3c8e66f196d6e0c2a2/?utm_source=claude_desktop",
                    "authors": "Yun Liang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did model self-assessments compare with rule-based scoring?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-127",
            "claim": "Whether an agent obeys a stated engineering constraint depends on the constraint, not on how it is encoded: constraints that oppose the model's defaults failed 10 to 100 percent of the time, while conventional constraints reached 99 percent compliance or more",
            "grade": "moderate",
            "boundary": "11 models, 16 tasks, more than 830 invocations, 2026 preprint. Compact constraint headers cut the constraint tokens by about 71 percent with no significant change in compliance (Cliff's delta below 0.01). Model self-assessments overstated compliance against rule-based scoring. Seam: `agentic_coding-39` keys enforcement in the environment. This row keys which constraints a written spec can carry alone",
            "role": "key",
            "sources": [
                {
                    "n": 164,
                    "title": "Compact Constraint Encoding for LLM Code Generation: An Empirical Study of Token Economics and Constraint Compliance",
                    "url": "https://consensus.app/papers/details/fa6b5743b6345ad7a6f8547c3056da57/?utm_source=claude_desktop",
                    "authors": "Han-Zhang Tang",
                    "year": 2026
                }
            ]
        }
    ],
    "How did most responses deal with the flaw?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-15",
            "claim": "Given an inconsistent, ambiguous or incomplete problem description, code models wrote code instead of asking in more than 60 percent of responses, and Pass@1 fell by 35 to 52 percent",
            "grade": "moderate",
            "boundary": "Code LLMs of 2024, including ChatGPT 3.5, on modified HumanEval problems. An agent built to ask recovered 8 points of Pass@1",
            "role": "key",
            "sources": [
                {
                    "n": 16,
                    "title": "HumanEvalComm: Benchmarking the Communication Competence of Code Generation for LLMs and LLM Agents",
                    "url": "https://consensus.app/papers/details/b20bdec349e354e5a992214ab58a8022/?utm_source=claude_desktop",
                    "authors": "J. Wu et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "agent_specs",
            "claimId": "agent_specs-21",
            "claim": "A capable coding agent will ask when the task is unclear",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: 2024 code models wrote code in over 60 percent of ambiguous cases, 2025 and 2026 agents could not separate clear from underspecified tasks, and 2026 models that recognized ambiguity still answered directly. Retrieved context widens the gap between recognizing ambiguity and asking, because 2026 models answer directly even more often",
            "role": "distractor",
            "sources": [
                {
                    "n": 16,
                    "title": "HumanEvalComm: Benchmarking the Communication Competence of Code Generation for LLMs and LLM Agents",
                    "url": "https://consensus.app/papers/details/b20bdec349e354e5a992214ab58a8022/?utm_source=claude_desktop",
                    "authors": "J. Wu et al.",
                    "year": 2024
                },
                {
                    "n": 14,
                    "title": "Knowing but Not Showing: LLMs Recognize Ambiguity but Rarely Ask Clarifying Questions",
                    "url": "https://consensus.app/papers/details/58689a77e318566ebbe5b132a831e098/?utm_source=claude_desktop",
                    "authors": "Jinyan Su et al.",
                    "year": 2026
                },
                {
                    "n": 12,
                    "title": "Ambig-SWE: Interactive Agents to Overcome Underspecificity in Software Engineering",
                    "url": "https://consensus.app/papers/details/d34649283afa5d0294e3c3ca91c672cd/?utm_source=claude_desktop",
                    "authors": "S. Vijayvargiya et al.",
                    "year": 2025
                },
                {
                    "n": 13,
                    "title": "HiL-Bench (Human-in-Loop Benchmark): Do Agents Know When to Ask for Help?",
                    "url": "https://consensus.app/papers/details/8a8ffd42b1515530a0e0ceb77176958b/?utm_source=claude_desktop",
                    "authors": "T. Trinh et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did one-line requests change resolution rates?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-124",
            "claim": "Realistic user requests, which are short and omit most issue fields, cut resolution by 6.4 points on average against the curated benchmark issue and can reorder models. Of the fields, the desired behavior and the motivation carried the effect, while environment information and reproduction steps added tokens without measurable benefit",
            "grade": "moderate",
            "boundary": "Seven unnamed contemporary LLMs, 381 task families from SWE-bench Verified and Pro, 2026 preprint. 88 percent of real prompts carried only a problem statement, against 7 percent of benchmark problems. Linguistic style (casual against formal) had only small, model-dependent effects. Distinct from `agent_specs-05` to `-07`: this row keys which fields a real request leaves out and what that costs. One study",
            "role": "key",
            "sources": [
                {
                    "n": 161,
                    "title": "RealSWE: A Compositional Evaluation of Coding Agents under Realistic User Requests",
                    "url": "https://consensus.app/papers/details/15f14eb4f55353639827f5f5883e5abd/?utm_source=claude_desktop",
                    "authors": "Gyuhyeong Kim et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did plan mode change spreadsheet task outcomes?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-103",
            "claim": "A plan mode changed the user's experience more than the outcome. Spreadsheet users with a plan mode got task outcomes similar to those of a no-plan baseline, with less refinement and a better perception of the tool",
            "grade": "moderate",
            "boundary": "Within-subjects user study, N=24 end-user spreadsheet programmers, 2026, abstract names no model. End users, not professional developers. Seam: `agentic_coding-79` and `-81` keep trust in an approved plan and its safety; this row keys the effect on the outcome",
            "role": "key",
            "sources": [
                {
                    "n": 132,
                    "title": "Plans Work in Mysterious Ways: Evaluating a Plan Mode for Spreadsheet Agents",
                    "url": "https://consensus.app/papers/details/8dee6475b27e525ebe10d5fc20fb04a2/?utm_source=claude_desktop",
                    "authors": "Aayush Kumar et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agent_specs",
            "claimId": "agent_specs-104",
            "claim": "Any plan is better than no plan, so a rough plan always helps the agent",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A 2026 study documents plan modes as a standard feature of agentic coding tools on the premise that planning helps, and found similar outcomes with and without a plan mode. A 2026 study of 21,120 SWE-agent trajectories found that a subpar plan hurt more than no plan, and that extra early phases can lower performance. Seam: `agentic_coding-75` keeps the folklore about adding more scaffold components",
            "role": "distractor",
            "sources": [
                {
                    "n": 132,
                    "title": "Plans Work in Mysterious Ways: Evaluating a Plan Mode for Spreadsheet Agents",
                    "url": "https://consensus.app/papers/details/8dee6475b27e525ebe10d5fc20fb04a2/?utm_source=claude_desktop",
                    "authors": "Aayush Kumar et al.",
                    "year": 2026
                },
                {
                    "n": 122,
                    "title": "From Plan to Action: How Well Do Agents Follow the Plan?",
                    "url": "https://consensus.app/papers/details/480e6527b97c5aa5b7345237943a9db0/?utm_source=claude_desktop",
                    "authors": "Shu-Yang Liu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did postcondition correctness compare with completeness?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-76",
            "claim": "Model-written postconditions are more often correct than complete: they hold on correct code but miss many defective implementations, and the gap grows with repository dependencies and method complexity",
            "grade": "moderate",
            "boundary": "Five 2026 LLMs on 420 Python and Java tasks from 121 projects, completeness measured by defect discrimination; 2023 GPT-4-era nl2postcond found postconditions generally correct and able to discriminate some incorrect code. Bounds `agent_specs-25`. A 2026 Lean study built a specification that scored 100 percent on positive test recall and negative test rejection while accepting 0 percent of required inputs, so a postcondition check can pass on an unusable input contract",
            "role": "key",
            "sources": [
                {
                    "n": 91,
                    "title": "POSTCONDBENCH: Benchmarking Correctness and Completeness in Formal Postcondition Inference",
                    "url": "https://consensus.app/papers/details/37b398d1b32859bdb7ceac0f52ee07d7/?utm_source=claude_desktop",
                    "authors": "Gehao Zhang et al.",
                    "year": 2026
                },
                {
                    "n": 92,
                    "title": "Can Large Language Models Transform Natural Language Intent into Formal Method Postconditions?",
                    "url": "https://consensus.app/papers/details/cdd474b9f47a5d65897635d492ac5b3f/?utm_source=claude_desktop",
                    "authors": "Madeline Endres et al.",
                    "year": 2023
                },
                {
                    "n": 159,
                    "title": "Beyond Type-checking: Towards Holistic Evaluation of Formal Specification Generation",
                    "url": "https://consensus.app/papers/details/7de5d9cad6815b4eab56bc8647b43a83/?utm_source=claude_desktop",
                    "authors": "Srijith Nair et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did probing change the SWE-bench Lite results?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-11",
            "claim": "Adding read-only repository probing to each phase of a spec-driven pipeline (specify, plan, tasks, implement) gave a small gain: 0.15 on a 1 to 5 judged quality score, 3.0 percent of the scale",
            "grade": "moderate",
            "boundary": "128 runs over 32 features in five repositories, plus a 1.7 point gain on SWE-bench Lite, 2026. The abstract does not name the model. Quality was scored by an LLM judge",
            "role": "key",
            "sources": [
                {
                    "n": 9,
                    "title": "Spec Kit Agents: Context-Grounded Agentic Workflows",
                    "url": "https://consensus.app/papers/details/76567bef126c5e18a969b78834c1b87d/?utm_source=claude_desktop",
                    "authors": "P. Taghavi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did prompt-driven non-functional optimization behave?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-105",
            "claim": "A generic non-functional instruction in the task, such as \"write secure code\" or a quality goal, does not reliably improve that property: security-aware prompting gave no statistically significant drop in vulnerability frequency or density, and optimizing non-functional quality through prompts was unstable",
            "grade": "moderate",
            "boundary": "Five unnamed LLMs in four languages, chi-square tests, 2026: the security context changed which CWE categories appeared, not how many. Three unnamed LLMs patching real-world issues for security, maintainability and performance, 2026 (JSS). Seam: `agentic_coding-20` keeps how rarely NFRs appear in context files; this row keys their effect when written into the task. Read with agent_specs-106. A 2026 study bounds it: rich, standard-grounded non-functional content did move static quality proxies, so a generic one-line instruction is the weak case",
            "role": "key",
            "sources": [
                {
                    "n": 136,
                    "title": "An Empirical Evaluation of LLM-Generated Code Security Across Prompting Methods",
                    "url": "https://consensus.app/papers/details/a0cc52e20e21577eb94ede2c8a652f24/?utm_source=claude_desktop",
                    "authors": "Mohammed F. Kharma et al.",
                    "year": 2026
                },
                {
                    "n": 137,
                    "title": "Quality assurance of LLM-generated code: Addressing non-functional quality characteristics",
                    "url": "https://consensus.app/papers/details/d2ad63957f3754649ecf97971b08f065/?utm_source=claude_desktop",
                    "authors": "Xin Sun et al.",
                    "year": 2026
                },
                {
                    "n": 163,
                    "title": "Does ISO-Grounded NFR Specification Improve LLM Code Generation? A Comparison of Rich and Structured Interventions against a Natural-Language Baseline",
                    "url": "https://consensus.app/papers/details/6ea5d0984df75ebfbe314b2fdcd7f8af/?utm_source=claude_desktop",
                    "authors": "J. Pereira and V. Garcia",
                    "year": 2026
                }
            ]
        }
    ],
    "How did raters judge the LLM requirements draft?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-62",
            "claim": "A first-draft requirements document from an LLM is rated as good as, or better than, a junior or expert human draft, at a fraction of the time",
            "grade": "moderate",
            "boundary": "GPT-4 matched an entry-level engineer's SRS (2024); a modular GPT-4o/LLaMA 3/DeepSeek-R1 agent beat entry-level engineers (2025); an unnamed 2025 model scored +1.12 on alignment and +10.2 percent on completeness against a human expert at 720 times the speed, and raters credited the better-aligned documents to the human; ChatGPT in 2023 was rated highly atomic, consistent and correct. Small or single systems, rated by people, not by downstream outcome. An industrial 2025 report found the drafts often needed human revision",
            "role": "key",
            "sources": [
                {
                    "n": 61,
                    "title": "Analysis of LLMs vs Human Experts in Requirements Engineering",
                    "url": "https://consensus.app/papers/details/5e5caf59fb29552095fce55053a15f91/?utm_source=claude_desktop",
                    "authors": "Cory Hymel et al.",
                    "year": 2025
                },
                {
                    "n": 62,
                    "title": "Using LLMs in Software Requirements Specifications: An Empirical Evaluation",
                    "url": "https://consensus.app/papers/details/d78b250baa9757eea328474bc2c80515/?utm_source=claude_desktop",
                    "authors": "Madhav Krishna et al.",
                    "year": 2024
                },
                {
                    "n": 63,
                    "title": "ReqInOne: A Large Language Model-Based Agent for Software Requirements Specification Generation",
                    "url": "https://consensus.app/papers/details/1e29689eec2a5a97a41fadb9a8c4abc1/?utm_source=claude_desktop",
                    "authors": "Taohong Zhu et al.",
                    "year": 2025
                },
                {
                    "n": 97,
                    "title": "Investigating ChatGPT's Potential to Assist in Requirements Elicitation Processes",
                    "url": "https://consensus.app/papers/details/8ddd94c7355850a88c09aaa55dede283/?utm_source=claude_desktop",
                    "authors": "Krishna Ronanki et al.",
                    "year": 2023
                },
                {
                    "n": 64,
                    "title": "Exploring the Use of LLMs for Requirements Specification in an IT Consulting Company",
                    "url": "https://consensus.app/papers/details/479fc98dcff450f6922c13a448a271c0/?utm_source=claude_desktop",
                    "authors": "Liliana Pasquale et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How did readable descriptions relate to agent success?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-06",
            "claim": "Qualities long taught for bug reports written for humans, such as natural-language steps to reproduce and a readable description, contribute little to agent success or correlate with lower success",
            "grade": "moderate",
            "boundary": "The same 2026 study as `-05`. The same 2026 study agrees: reproduction steps written in prose added tokens without measurable benefit",
            "role": "key",
            "sources": [
                {
                    "n": 3,
                    "title": "What Makes a Good Bug Report for an AI Agent?",
                    "url": "https://consensus.app/papers/details/81dd0cc3538f5850a4cad475aff2bcae/?utm_source=claude_desktop",
                    "authors": "Lara Khatib et al.",
                    "year": 2026
                },
                {
                    "n": 161,
                    "title": "RealSWE: A Compositional Evaluation of Coding Agents under Realistic User Requests",
                    "url": "https://consensus.app/papers/details/15f14eb4f55353639827f5f5883e5abd/?utm_source=claude_desktop",
                    "authors": "Gyuhyeong Kim et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agent_specs",
            "claimId": "agent_specs-08",
            "claim": "A longer and more detailed task description gets better work from a coding agent",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: longer bug reports were associated with lower odds of resolution across 87 agents in 2026, and specification size alone did not predict implementation quality across five 2026 agents. `prompting-77` grades the same belief for one prompt. A fuller specification gave only 1 to 3 percent on real class-level tasks in 2025, and a 926-word specification was enough to regenerate a coding agent in 2026. A bare user story cost 29.7 percent more tokens than the full specification in 2026: removing content costs tokens, adding it does not reliably add quality. Edge-case hints added 15.9 points on edge cases in 2024, while richer non-functional content did not add correctness in 2026. The content of the addition decides, not its amount",
            "role": "distractor",
            "sources": [
                {
                    "n": 3,
                    "title": "What Makes a Good Bug Report for an AI Agent?",
                    "url": "https://consensus.app/papers/details/81dd0cc3538f5850a4cad475aff2bcae/?utm_source=claude_desktop",
                    "authors": "Lara Khatib et al.",
                    "year": 2026
                },
                {
                    "n": 4,
                    "title": "Specification Portability Across LLM Development Agents: Cross-Agent Compatibility in Specification-Driven Software Migration",
                    "url": "https://consensus.app/papers/details/b1d22f58dba6514eb59c0aa0e4964c2a/?utm_source=claude_desktop",
                    "authors": "Oleg Grynets et al.",
                    "year": 2026
                },
                {
                    "n": 145,
                    "title": "Beyond Synthetic Benchmarks: Evaluating LLM Performance on Real-World Class-Level Code Generation",
                    "url": "https://consensus.app/papers/details/aca90151825153bc9476777a009b58c4/?utm_source=claude_desktop",
                    "authors": "Musfiqur Rahman et al.",
                    "year": 2025
                },
                {
                    "n": 147,
                    "title": "Bootstrapping Coding Agents: The Specification Is the Program",
                    "url": "https://consensus.app/papers/details/328e24f0be025caaa1d08092ace0d45d/?utm_source=claude_desktop",
                    "authors": "M. Monperrus",
                    "year": 2026
                },
                {
                    "n": 146,
                    "title": "Can your AI agent be cheaper? Investigating the effects of task specifications on token spend in agentic coding tasks",
                    "url": "https://consensus.app/papers/details/491fdee7b3aa5b9193ed1fbd4e8c4829/?utm_source=claude_desktop",
                    "authors": "Jakub Sm'ekal",
                    "year": 2026
                },
                {
                    "n": 162,
                    "title": "How Prompt Specificity Affects Edge Case Handling in LLM-Generated Code: An Empirical Evaluation",
                    "url": "https://consensus.app/papers/details/53fbc8b946e45592a141c04b92193faa/?utm_source=claude_desktop",
                    "authors": "Min-Hao Li et al.",
                    "year": 2024
                },
                {
                    "n": 163,
                    "title": "Does ISO-Grounded NFR Specification Improve LLM Code Generation? A Comparison of Rich and Structured Interventions against a Natural-Language Baseline",
                    "url": "https://consensus.app/papers/details/6ea5d0984df75ebfbe314b2fdcd7f8af/?utm_source=claude_desktop",
                    "authors": "J. Pereira and V. Garcia",
                    "year": 2026
                }
            ]
        }
    ],
    "How did resolved and unresolved tasks compare on test writing?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-40",
            "claim": "Instructing an agent to write more or fewer of its own tests did not change how many issues it resolved, and resolved and unresolved tasks showed similar test-writing rates",
            "grade": "moderate",
            "boundary": "Six strong LLMs including GPT-5.2 on SWE-bench Verified, with a prompt intervention on four, 2026. Agent tests were mostly print statements, not assertions",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "Rethinking the Value of Agent-Generated Tests for LLM-Based Software Engineering Agents",
                    "url": "https://consensus.app/papers/details/03e5282b536e599aa1735e146d68ac12/?utm_source=claude_desktop",
                    "authors": "Zhi Chen et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agent_specs",
            "claimId": "agent_specs-41",
            "claim": "Telling the agent to write its own tests makes it resolve more tasks",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: a 2026 prompt intervention that raised or cut agent test writing did not change final outcomes, and GPT-5.2 wrote almost no tests while matching top agents. An enforced test-first loop with refinement does help (2026), so the folklore holds against an instruction to write tests, not against a test-first structure. A 2026 study found TDD instructions alone raised regressions",
            "role": "distractor",
            "sources": [
                {
                    "n": 40,
                    "title": "Rethinking the Value of Agent-Generated Tests for LLM-Based Software Engineering Agents",
                    "url": "https://consensus.app/papers/details/03e5282b536e599aa1735e146d68ac12/?utm_source=claude_desktop",
                    "authors": "Zhi Chen et al.",
                    "year": 2026
                },
                {
                    "n": 150,
                    "title": "TDD-Agent: Test-Driven Reasoning for Code Generation",
                    "url": "https://consensus.app/papers/details/dab39889f9ee5e9bbddf580b1351b32f/?utm_source=claude_desktop",
                    "authors": "Hong Yu et al.",
                    "year": 2026
                },
                {
                    "n": 158,
                    "title": "TDAD: Test-Driven Agentic Development - Reducing Code Regressions in AI Coding Agents via Graph-Based Impact Analysis",
                    "url": "https://consensus.app/papers/details/9a6376b4610e5eb8862bd29928c1be90/?utm_source=claude_desktop",
                    "authors": "Pepe Alonso et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did spec audit results relate to issue resolution?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-25",
            "claim": "An agent that had to write its own specification gained nothing over an unaided baseline, only 56 percent of those specifications passed audit, and specification quality tracked the outcome",
            "grade": "moderate",
            "boundary": "The same 2026 study as `-24`, Claude Opus 4.8. Specifications failed audit on 92 percent of unresolved instances against 51 percent of resolved ones. The usual failure was a specification that constrained only part of the behavior. Its failure, a specification that constrained only part of the behavior, recurs at method level: 2026 LLM postconditions showed a large gap between correctness and completeness on 420 real tasks",
            "role": "key",
            "sources": [
                {
                    "n": 24,
                    "title": "SWE-Proof: Can Language Models Resolve Real-World Issues with Machine-Checked Proofs?",
                    "url": "https://consensus.app/papers/details/e3ee911f6169512083d3e7481f52858b/?utm_source=claude_desktop",
                    "authors": "George Ma et al.",
                    "year": 2026
                },
                {
                    "n": 91,
                    "title": "POSTCONDBENCH: Benchmarking Correctness and Completeness in Formal Postcondition Inference",
                    "url": "https://consensus.app/papers/details/37b398d1b32859bdb7ceac0f52ee07d7/?utm_source=claude_desktop",
                    "authors": "Gehao Zhang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did the best model do on requirements documents?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-27",
            "claim": "Agents find few of the deficiencies that expert reviewers find in a design proposal: the best, GPT-5.4, matched 44.4 percent of the critiques maintainers raised in historical RFC reviews",
            "grade": "moderate",
            "boundary": "Tasks from Kubernetes, React, Rust, TVM and vLLM RFCs, 2026. One benchmark, without execution feedback. The about-half rate is not specific to RFCs: on requirements documents the best of ten 2026 OpenAI and Anthropic models found a median 47 percent of expert-identified issues",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "SpecBench: Evaluating Specification-Level Reasoning for Software Engineering LLM Agents",
                    "url": "https://consensus.app/papers/details/364a8537ddcb5c36bf766227e3d6207e/?utm_source=claude_desktop",
                    "authors": "Grant Hamblin et al.",
                    "year": 2026
                },
                {
                    "n": 65,
                    "title": "Two Truths and A Lie? Benchmarking Off-the-Shelf LLMs for Requirements Quality Assessment: Performance, False Alarms, and Misses",
                    "url": "https://consensus.app/papers/details/eadd965cdffd561c8e6a7f654a4c2438/?utm_source=claude_desktop",
                    "authors": "J. Shefa et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did the bot's interviewer errors compare with humans'?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-69",
            "claim": "An LLM interviewer surfaces explicit requirements well but elicits fewer than half of a user's implicit requirements, and its effective questions arrive late in the dialogue",
            "grade": "moderate",
            "boundary": "Seven LLMs on 101 website elicitation scenarios with a validated simulated user (2026); a related 2026 agent from the same group gained 33 percent on implicit-requirement elicitation by following an experience ontology. A 2025 interview bot made about as many interviewer errors as humans in 33 simulated interviews. Simulated stakeholders throughout",
            "role": "key",
            "sources": [
                {
                    "n": 73,
                    "title": "ReqElicitGym: An Evaluation Environment for Interview Competence in Conversational Requirements Elicitation",
                    "url": "https://consensus.app/papers/details/34bd9187754a59c6babb0e12c2068bc1/?utm_source=claude_desktop",
                    "authors": "Dong-Ming Jin et al.",
                    "year": 2026
                },
                {
                    "n": 74,
                    "title": "From Chat to Interview: Agentic Requirements Elicitation with an Experience Ontology",
                    "url": "https://consensus.app/papers/details/a48904b1a33e5b1f9efe722882ab427b/?utm_source=claude_desktop",
                    "authors": "Dong-Ming Jin et al.",
                    "year": 2026
                },
                {
                    "n": 75,
                    "title": "LLMREI: Automating Requirements Elicitation Interviews with LLMs",
                    "url": "https://consensus.app/papers/details/5bfb2fd5cfdd550b8ac58a0969a35605/?utm_source=claude_desktop",
                    "authors": "Alexander Korn et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How did the cheaper models' output quality compare?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-50",
            "claim": "Handing the same specification to a cheaper mid-tier model does not reliably save tokens: mid-tier models consumed more tokens than frontier models for worse output when they entered compile-and-debug loops, and self-validation fell from 100 percent on Sonnet to 0 percent on Gemini Flash",
            "grade": "moderate",
            "boundary": "The same 2026 study as agent_specs-49, six models, 90 trials. Self-validation is the agent checking its own build, not an external verifier",
            "role": "key",
            "sources": [
                {
                    "n": 48,
                    "title": "Architecture as Capability Equalizer for Coding Agents",
                    "url": "https://consensus.app/papers/details/4e00e2fb8c165b6a9048bd2786f838d2/?utm_source=claude_desktop",
                    "authors": "A. Canedo",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agent_specs",
            "claimId": "agent_specs-45",
            "claim": "With a good enough specification, the model you hand it to does not matter",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A 2026 review asserts that specification discipline, not model capability, is the binding constraint. With one detailed specification, model tier dominated 90 runs in 2026, and on the same specifications gpt-5.3-codex solved 19 of 22 tasks against 15 for claude-opus-4.6. A 2026 one-person-squad case study states the same belief. The 2026 controlled study of `-49` contradicts it: with the specification fixed, model strength decided how much the format mattered",
            "role": "distractor",
            "sources": [
                {
                    "n": 45,
                    "title": "The Productivity-Reliability Paradox: Specification-Driven Governance for AI-Augmented Software Development",
                    "url": "https://consensus.app/papers/details/fc9e0099b4ec5c54a8648ec26372d59a/?utm_source=claude_desktop",
                    "authors": "Sabry E. Farrag",
                    "year": 2026
                },
                {
                    "n": 46,
                    "title": "Reasoning effort, not tool access, buys first-try reliability in agentic code generation: an observational study",
                    "url": "https://consensus.app/papers/details/a852570d62925d8abb376ad6dd957d13/?utm_source=claude_desktop",
                    "authors": "Achint Mehta",
                    "year": 2026
                },
                {
                    "n": 47,
                    "title": "SWE-AGI: Benchmarking Specification-Driven Software Construction with MoonBit in the Era of Autonomous Agents",
                    "url": "https://consensus.app/papers/details/ece19869b8205273a97ebc764375f839/?utm_source=claude_desktop",
                    "authors": "Zhirui Zhang et al.",
                    "year": 2026
                },
                {
                    "n": 56,
                    "title": "One Developer Is All You Need: A Case Study of an AI-Augmented One-Person Squad in a Brownfield Enterprise",
                    "url": "https://consensus.app/papers/details/2a9094ebe302585294bf976a282ddead/?utm_source=claude_desktop",
                    "authors": "Marcelo Vilas Boas et al.",
                    "year": 2026
                },
                {
                    "n": 48,
                    "title": "Architecture as Capability Equalizer for Coding Agents",
                    "url": "https://consensus.app/papers/details/4e00e2fb8c165b6a9048bd2786f838d2/?utm_source=claude_desktop",
                    "authors": "A. Canedo",
                    "year": 2026
                }
            ]
        }
    ],
    "How did the edge-case correctness gain compare with pass@1?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-125",
            "claim": "Listing the edge cases explicitly in the requirement raised edge-case correctness by 15.9 points on average, about 1.8 times the 8.9-point gain in overall pass@1, and weaker models gained more",
            "grade": "moderate",
            "boundary": "GPT-4o, Claude 3.5 Sonnet, DeepSeek-Coder-V2 and Qwen2.5-Coder-32B on HumanEval+, four specificity levels from a bare signature to explicit edge-case hints, 2024, minor venue. Boundary values and negative numbers gained most. Type-coercion edge cases stayed resistant. Function-level tasks only. Seam: `prompting-37` keys specificity for general reasoning. This row keys edge cases written into a code requirement",
            "role": "key",
            "sources": [
                {
                    "n": 162,
                    "title": "How Prompt Specificity Affects Edge Case Handling in LLM-Generated Code: An Empirical Evaluation",
                    "url": "https://consensus.app/papers/details/53fbc8b946e45592a141c04b92193faa/?utm_source=claude_desktop",
                    "authors": "Min-Hao Li et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How did the generated software compare with question-asking agents?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-118",
            "claim": "Acceptance criteria written as Gherkin user scenarios, completed with the end user, gave better generated software than questioning agents, plus 16.4 percent over the best existing method, with higher user satisfaction",
            "grade": "moderate",
            "boundary": "AgileGen, TOSEM, 2024, GPT-era models not named in the abstract. One author-built system against baselines. Seam: `agent_specs-63` keeps LLM-drafted BDD scenarios as documents",
            "role": "key",
            "sources": [
                {
                    "n": 154,
                    "title": "Empowering Agile-Based Generative Software Development through Human-AI Teamwork",
                    "url": "https://consensus.app/papers/details/0edd668a48a457d881b3d47d9f768b9d/?utm_source=claude_desktop",
                    "authors": "Sai Zhang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How did the LLM's feedback differ from human reviewers' feedback?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-66",
            "claim": "On individual user stories, an LLM checker out-recalls a rule-based checker but raises more false positives, so neither suffices alone",
            "grade": "moderate",
            "boundary": "GPT-5-mini recall 0.81 against AQUSA's best precision 0.61 on 182 industrial stories, with GPT-5 hallucinating and GPT-4 under-detecting (2026); DeepSeek recall 0.87 against AQUSA precision 0.87 on 15 stories (2025); LLM feedback on elicitation interview scripts was broad but over-inclusive against human reviewers (2026)",
            "role": "key",
            "sources": [
                {
                    "n": 69,
                    "title": "Evaluating the Quality of User Stories: An Extended Comparative Study of Multiple LLMs and Rule-Based Tools",
                    "url": "https://consensus.app/papers/details/1980fd842f3b517ebd00e88a392ce97f/?utm_source=claude_desktop",
                    "authors": "Izabella Silva et al.",
                    "year": 2026
                },
                {
                    "n": 70,
                    "title": "Evaluating the Quality of User Stories: A Comparative Study of Large Language Models and Rule-Based Tool",
                    "url": "https://consensus.app/papers/details/a8d8a2b662f5548ca379056936dc2d86/?utm_source=claude_desktop",
                    "authors": "M. Perkusich et al.",
                    "year": 2025
                },
                {
                    "n": 71,
                    "title": "Debugging Requirements Interview Scripts: A Framework for Quality Assessment",
                    "url": "https://consensus.app/papers/details/12e4b990c6745fcd9b4b7f791aca046f/?utm_source=claude_desktop",
                    "authors": "Aref El-Maarawi Tefur et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did the outdated-comment completions look at first glance?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-53",
            "claim": "A specification that drifted from the code pulls generation toward the old design: outdated comments biased completions toward historical implementations, giving output that looked plausible overall but failed where the implementation had changed",
            "grade": "moderate",
            "boundary": "One 2026 study (ASE), abstract names no model. The effect varied with signature length and task complexity. Comments, not full specification documents",
            "role": "key",
            "sources": [
                {
                    "n": 50,
                    "title": "When Comments Mislead: An Empirical Study of Outdated Comments in LLM-Based Code Completion",
                    "url": "https://consensus.app/papers/details/25fa5c7f0fca5a0cae12124e0be61ff5/?utm_source=claude_desktop",
                    "authors": "Zhi-Kun Xia et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did the pipeline rank among 2024 open-source agents?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-101",
            "claim": "A fixed workflow that a human designed can beat an agent that plans its own steps. A three-phase pipeline (localize, repair, validate) without LLM-chosen next actions had the highest SWE-bench Lite score among open-source agents, 32.00 percent at 0.70 dollars per issue. Agents without an explicit plan fell back on incomplete internal workflows",
            "grade": "moderate",
            "boundary": "Agentless, 2024, abstract names no model. SWE-agent with four unnamed LLMs, 2026. The 2024 comparison is against open-source agents of that year only. Read with folklore `agent_specs-35`: a fixed decomposition can work, but not always",
            "role": "key",
            "sources": [
                {
                    "n": 130,
                    "title": "Agentless: Demystifying LLM-based Software Engineering Agents",
                    "url": "https://consensus.app/papers/details/26a9586fd7f553fa8f75394a3bf8ff0c/?utm_source=claude_desktop",
                    "authors": "Chun Xia et al.",
                    "year": 2024
                },
                {
                    "n": 122,
                    "title": "From Plan to Action: How Well Do Agents Follow the Plan?",
                    "url": "https://consensus.app/papers/details/480e6527b97c5aa5b7345237943a9db0/?utm_source=claude_desktop",
                    "authors": "Shu-Yang Liu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did the plan compare with full repository context?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-31",
            "claim": "A plan grounded in the repository's real symbols used under 5 percent of a 128K context window and matched GPT-4o given the whole repository in context",
            "grade": "moderate",
            "boundary": "GPT-4o and Qwen 2.5 Coder 32B and 72B on LongCodeArena, 2025. `context_retrieval` keeps how an agent finds context; this claim measures the plan as the hand-off",
            "role": "key",
            "sources": [
                {
                    "n": 30,
                    "title": "MutaGReP: Execution-Free Repository-Grounded Plan Search for Code-Use",
                    "url": "https://consensus.app/papers/details/2d5b2daf001d508bab21f9a09e74da83/?utm_source=claude_desktop",
                    "authors": "Zaid Khan et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How did the small fine-tuned model do?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-75",
            "claim": "For translation into a formal specification language, a small fine-tuned model matches or beats a large general model prompted with examples",
            "grade": "moderate",
            "boundary": "Fine-tuned T5 at 46.4 percent against 2 percent for few-shot GPT-3.5 on NL-to-CTL (2024); fine-tuned Mistral beat few-shot GPT-4 on strict CTL accuracy (2026); fine-tuned 3B to 7B models reached 0.84 semantic accuracy against 0.86 for the best few-shot proprietary model on ATL (2026)",
            "role": "key",
            "sources": [
                {
                    "n": 84,
                    "title": "NL2CTL: Automatic Generation of Formal Requirements Specifications via Large Language Models",
                    "url": "https://consensus.app/papers/details/b6b9a85ca5cc541ca305211a134184fd/?utm_source=claude_desktop",
                    "authors": "Mengyan Zhao et al.",
                    "year": 2024
                },
                {
                    "n": 85,
                    "title": "Automatic translation of natural language requirements into CTL specifications using Large Language Models: A multi-approach evaluation",
                    "url": "https://consensus.app/papers/details/9eeeee8fda24544ebeed7119243412ca/?utm_source=claude_desktop",
                    "authors": "Rim Zrelli et al.",
                    "year": 2026
                },
                {
                    "n": 90,
                    "title": "Translating Natural Language to Strategic Temporal Specifications via LLMs",
                    "url": "https://consensus.app/papers/details/efc12a2debba594c8b730cca89d42791/?utm_source=claude_desktop",
                    "authors": "Marco Aruta et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did the standard plan change issue resolution?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-96",
            "claim": "A bad plan is worse than no plan. A standard plan improved issue resolution, but a subpar plan hurt performance more than no plan at all",
            "grade": "moderate",
            "boundary": "21,120 SWE-agent trajectories, four unnamed LLMs, SWE-bench Verified and Pro, eight plan variations, 2026 (ASE). One large study, one scaffold",
            "role": "key",
            "sources": [
                {
                    "n": 122,
                    "title": "From Plan to Action: How Well Do Agents Follow the Plan?",
                    "url": "https://consensus.app/papers/details/480e6527b97c5aa5b7345237943a9db0/?utm_source=claude_desktop",
                    "authors": "Shu-Yang Liu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did their verifying compare with their building?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-120",
            "claim": "Agents can build software that they cannot verify: given a detailed specification, frontier agents' own test suites reached mutation scores below 60 percent, while their implementations passed 82 percent of the reference tests",
            "grade": "moderate",
            "boundary": "TestSuiteBench, 165 open-source applications, about 74 single-requirement mutants each, 2026 frontier agents not named in the abstract. 88 percent of agent tests passed on the reference code. The suites missed input combinations and were smaller than the reference suites. Seam: `ai_code_review-67` keeps unit-test coverage against mutation score",
            "role": "key",
            "sources": [
                {
                    "n": 156,
                    "title": "TestSuiteBench: Coding Agents Struggle to Generate Strong Test Suites from Specifications",
                    "url": "https://consensus.app/papers/details/c3c4bacf88ed5cc0ace2a536df966fcf/?utm_source=claude_desktop",
                    "authors": "Kazuki Egashira et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did these planned frameworks compare with Claude Code?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-98",
            "claim": "For generation of a whole repository, an explicit multi-level plan beats free-form planning and unplanned agents. The plan goes from capabilities to files to functions, as a graph or an architecture tree. The gains are large: plus 27.3 points of coverage and 35.8 points of test accuracy over Claude Code, and about ten times the passed tests of baselines",
            "grade": "strong",
            "boundary": "Four independent groups: RPG/ZeroRepo against Claude Code (2025), ProjectGen with a semantic architecture tree, 57 percent over baselines on DevBench (2025), Repo0 with GPT-5 mini and DeepSeek V3.2, up to 20.08 coverage and 29.74 pass-rate points over RPG (2026), and CodeSpec with DeepSeek-V4-Pro above Claude Code on FeatureBench (2026). Each one is an author-built framework against baselines, the same caveat as `agent_specs-09`. Seam: `agent_specs-30` keeps edits to an existing repository",
            "role": "key",
            "sources": [
                {
                    "n": 123,
                    "title": "RPG: A Repository Planning Graph for Unified and Scalable Codebase Generation",
                    "url": "https://consensus.app/papers/details/83f128fba6745414a95b80b9a81481a8/?utm_source=claude_desktop",
                    "authors": "Jane Luo et al.",
                    "year": 2025
                },
                {
                    "n": 124,
                    "title": "Towards Realistic Project-Level Code Generation via Multi-Agent Collaboration and Semantic Architecture Modeling",
                    "url": "https://consensus.app/papers/details/db7431cd88be5fd38178fcd26976e522/?utm_source=claude_desktop",
                    "authors": "Qianhui Zhao et al.",
                    "year": 2025
                },
                {
                    "n": 125,
                    "title": "Repo0: Design-Driven Zero-to-All Code Generation",
                    "url": "https://consensus.app/papers/details/d907802120a952fa82cec4cb6f30c002/?utm_source=claude_desktop",
                    "authors": "Si-Lin Chen et al.",
                    "year": 2026
                },
                {
                    "n": 126,
                    "title": "CodeSpec: Dual Executable Specifications for Agentic Long-Horizon Feature Development",
                    "url": "https://consensus.app/papers/details/70acc5a6e4d25624abac714608982052/?utm_source=claude_desktop",
                    "authors": "Peiding Wang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did this behavior filter compare with baseline methods?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-86",
            "claim": "The clarifying questions worth asking are task-level questions whose answers change the program's behavior; questions about details the agent can recover from the codebase add little",
            "grade": "moderate",
            "boundary": "Ambig-SWE conclusions on 2025 proprietary and open models. CONTRA (2026) kept only questions whose two plausible answers gave programs with different behavior, and beat the best baseline by 13.88 F1 points with all four coding agents, and Claude Code and OpenHands on clarification recall and F1",
            "role": "key",
            "sources": [
                {
                    "n": 98,
                    "title": "CONTRA: Discovering and Qualifying Behavior-Changing Questions for Selective Clarification in LLM Code Generation",
                    "url": "https://consensus.app/papers/details/3f8d8a2b6601518db727e3b244414fc7/?utm_source=claude_desktop",
                    "authors": "Zheng Fang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did this test-first loop compare with reasoning-only prompting?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-114",
            "claim": "Making the model write executable tests before the implementation, then refine code and tests together on execution feedback, beat reasoning-only prompting on LiveCodeBench and retrieval and agent baselines on RepoEval",
            "grade": "moderate",
            "boundary": "TDD-Agent, 2026. The abstract gives the direction, not the size, and names no model. The refinement also raised the tests' coverage and mutation scores. Bounds folklore `agent_specs-41`: an enforced test-first structure helps where an instruction to write more tests did not",
            "role": "key",
            "sources": [
                {
                    "n": 150,
                    "title": "TDD-Agent: Test-Driven Reasoning for Code Generation",
                    "url": "https://consensus.app/papers/details/dab39889f9ee5e9bbddf580b1351b32f/?utm_source=claude_desktop",
                    "authors": "Hong Yu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did those developers hand off their work?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-44",
            "claim": "Experienced developers do not hand off whole tasks: they keep control of design and planning and treat specifications as artifacts that they test and version alongside code",
            "grade": "moderate",
            "boundary": "13 field observations and 99 surveys on 2025 agents, and 20 interviews and 80 surveys across 12 organizations in 2026. Qualitative. A 2026 interview study adds that practitioners agree specifications capture intent but often put implementation detail in them. A 2026 industry practice report found that upstream errors in research and planning compound across later phases, and recommends front-loaded human review. Practitioner experience without metrics",
            "role": "key",
            "sources": [
                {
                    "n": 43,
                    "title": "Professional Software Developers Don't Vibe, They Control: AI Agent Use for Coding in 2025",
                    "url": "https://consensus.app/papers/details/3a21d97df568534c9106225b8b75e8c4/?utm_source=claude_desktop",
                    "authors": "R. Huang et al.",
                    "year": 2025
                },
                {
                    "n": 44,
                    "title": "How Do Practitioners Build SE Agents? Insights from a Mixed-Methods Study",
                    "url": "https://consensus.app/papers/details/4a7f383a383c5797bdd90487f922e10c/?utm_source=claude_desktop",
                    "authors": "Yunbo Lyu et al.",
                    "year": 2026
                },
                {
                    "n": 52,
                    "title": "Spec-Driven Development as Prescribed and as Practiced",
                    "url": "https://consensus.app/papers/details/c6d7d0fed9645e93926a8ff526f220d9/?utm_source=claude_desktop",
                    "authors": "Shyam Agarwal et al.",
                    "year": 2026
                },
                {
                    "n": 135,
                    "title": "A Phased Workflow for Operating LLM-Based Coding Agents",
                    "url": "https://consensus.app/papers/details/14eaccae1bc95b429af77728d761f84c/?utm_source=claude_desktop",
                    "authors": "A. Kapetanović et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did those documentation gaps affect code understanding?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-52",
            "claim": "A wrong document hurts more than a missing one: incorrect documentation greatly hindered a model's understanding of code, while incomplete or missing documentation had no significant effect",
            "grade": "moderate",
            "boundary": "2024 study, abstract names no model; consistent with a 2026 study where outdated comments misled generation rather than only degrading it. Code-understanding and completion tasks, not full agent runs",
            "role": "key",
            "sources": [
                {
                    "n": 49,
                    "title": "Testing the Effect of Code Documentation on Large Language Model Code Understanding",
                    "url": "https://consensus.app/papers/details/88c8f1393c6b5811ada26b0891192b1b/?utm_source=claude_desktop",
                    "authors": "William Macke et al.",
                    "year": 2024
                },
                {
                    "n": 50,
                    "title": "When Comments Mislead: An Empirical Study of Outdated Comments in LLM-Based Code Completion",
                    "url": "https://consensus.app/papers/details/25fa5c7f0fca5a0cae12124e0be61ff5/?utm_source=claude_desktop",
                    "authors": "Zhi-Kun Xia et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did two agents integrate even with full specs?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-03",
            "claim": "When two agents each implement part of one class, removing detail from the specification cut integration accuracy from 58 to 25 percent, against 89 to 56 percent for a single agent",
            "grade": "moderate",
            "boundary": "Claude Sonnet and Haiku on 51 class-generation tasks, three runs, 2026. The gap splits into coordination cost and information asymmetry",
            "role": "key",
            "sources": [
                {
                    "n": 2,
                    "title": "The Specification Gap: Coordination Failure Under Partial Knowledge in Code Agents",
                    "url": "https://consensus.app/papers/details/d112b7bbdefd530481a58c15a017ffe7/?utm_source=claude_desktop",
                    "authors": "Camilo Chacón Sartori",
                    "year": 2026
                }
            ]
        }
    ],
    "How did user satisfaction compare with the baselines?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-118",
            "claim": "Acceptance criteria written as Gherkin user scenarios, completed with the end user, gave better generated software than questioning agents, plus 16.4 percent over the best existing method, with higher user satisfaction",
            "grade": "moderate",
            "boundary": "AgileGen, TOSEM, 2024, GPT-era models not named in the abstract. One author-built system against baselines. Seam: `agent_specs-63` keeps LLM-drafted BDD scenarios as documents",
            "role": "key",
            "sources": [
                {
                    "n": 154,
                    "title": "Empowering Agile-Based Generative Software Development through Human-AI Teamwork",
                    "url": "https://consensus.app/papers/details/0edd668a48a457d881b3d47d9f768b9d/?utm_source=claude_desktop",
                    "authors": "Sai Zhang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How did writing the specification compare with writing the code?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-23",
            "claim": "Writing a specification is harder for a model than writing the code: the best of 15 models passed 20.2 percent of repository-level executable specification tasks, and model-written formal specifications omitted input assumptions",
            "grade": "moderate",
            "boundary": "15 models of 2026 on CodeSpecBench, and Gemini 3.1 Pro at 77.8 percent against 51.1 to 57.8 percent for other frontier models on 581 Verus tasks, 2026. An LLM judge missed 26 percent of the specification failures. The gap extends to system-level specification languages: across 30 LLMs in 2026, at most 8.6 percent of natural-language-to-TLA+ specifications were semantically correct",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "CodeSpecBench: Benchmarking LLMs for Executable Behavioral Specification Generation",
                    "url": "https://consensus.app/papers/details/7ca6112daf0f58718bdef3bbb25f1ea1/?utm_source=claude_desktop",
                    "authors": "Zaoyu Chen et al.",
                    "year": 2026
                },
                {
                    "n": 23,
                    "title": "Verus-SpecGym: An Agentic Environment for Evaluating Specification Autoformalization",
                    "url": "https://consensus.app/papers/details/6c07c3f6cb0a5d5facefa44c44480226/?utm_source=claude_desktop",
                    "authors": "Anmol Agarwal et al.",
                    "year": 2026
                },
                {
                    "n": 83,
                    "title": "Can LLMs Write Correct TLA+ Specifications? Evaluating Natural-Language-to-TLA+ Generation",
                    "url": "https://consensus.app/papers/details/c52b074c501156879a23c02c55cfb2a1/?utm_source=claude_desktop",
                    "authors": "Arslan Bisharat et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agent_specs",
            "claimId": "agent_specs-26",
            "claim": "An agent can be trusted to write the specification it then builds to",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: an agent-written specification gave Claude Opus 4.8 no gain in 2026, the best 2026 model passed a fifth of repository-level specification tasks, and model-written formal specifications omitted assumptions. A 2026 study of 30 LLMs concludes that they do not produce reliable TLA+ specifications without expert oversight",
            "role": "distractor",
            "sources": [
                {
                    "n": 24,
                    "title": "SWE-Proof: Can Language Models Resolve Real-World Issues with Machine-Checked Proofs?",
                    "url": "https://consensus.app/papers/details/e3ee911f6169512083d3e7481f52858b/?utm_source=claude_desktop",
                    "authors": "George Ma et al.",
                    "year": 2026
                },
                {
                    "n": 22,
                    "title": "CodeSpecBench: Benchmarking LLMs for Executable Behavioral Specification Generation",
                    "url": "https://consensus.app/papers/details/7ca6112daf0f58718bdef3bbb25f1ea1/?utm_source=claude_desktop",
                    "authors": "Zaoyu Chen et al.",
                    "year": 2026
                },
                {
                    "n": 23,
                    "title": "Verus-SpecGym: An Agentic Environment for Evaluating Specification Autoformalization",
                    "url": "https://consensus.app/papers/details/6c07c3f6cb0a5d5facefa44c44480226/?utm_source=claude_desktop",
                    "authors": "Anmol Agarwal et al.",
                    "year": 2026
                },
                {
                    "n": 83,
                    "title": "Can LLMs Write Correct TLA+ Specifications? Evaluating Natural-Language-to-TLA+ Generation",
                    "url": "https://consensus.app/papers/details/c52b074c501156879a23c02c55cfb2a1/?utm_source=claude_desktop",
                    "authors": "Arslan Bisharat et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How do curated leaderboard issues differ from real prompts?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-124",
            "claim": "Realistic user requests, which are short and omit most issue fields, cut resolution by 6.4 points on average against the curated benchmark issue and can reorder models. Of the fields, the desired behavior and the motivation carried the effect, while environment information and reproduction steps added tokens without measurable benefit",
            "grade": "moderate",
            "boundary": "Seven unnamed contemporary LLMs, 381 task families from SWE-bench Verified and Pro, 2026 preprint. 88 percent of real prompts carried only a problem statement, against 7 percent of benchmark problems. Linguistic style (casual against formal) had only small, model-dependent effects. Distinct from `agent_specs-05` to `-07`: this row keys which fields a real request leaves out and what that costs. One study",
            "role": "key",
            "sources": [
                {
                    "n": 161,
                    "title": "RealSWE: A Compositional Evaluation of Coding Agents under Realistic User Requests",
                    "url": "https://consensus.app/papers/details/15f14eb4f55353639827f5f5883e5abd/?utm_source=claude_desktop",
                    "authors": "Gyuhyeong Kim et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How do default-opposing constraints compare with conventional ones?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-127",
            "claim": "Whether an agent obeys a stated engineering constraint depends on the constraint, not on how it is encoded: constraints that oppose the model's defaults failed 10 to 100 percent of the time, while conventional constraints reached 99 percent compliance or more",
            "grade": "moderate",
            "boundary": "11 models, 16 tasks, more than 830 invocations, 2026 preprint. Compact constraint headers cut the constraint tokens by about 71 percent with no significant change in compliance (Cliff's delta below 0.01). Model self-assessments overstated compliance against rule-based scoring. Seam: `agentic_coding-39` keys enforcement in the environment. This row keys which constraints a written spec can carry alone",
            "role": "key",
            "sources": [
                {
                    "n": 164,
                    "title": "Compact Constraint Encoding for LLM Code Generation: An Empirical Study of Token Economics and Constraint Compliance",
                    "url": "https://consensus.app/papers/details/fa6b5743b6345ad7a6f8547c3056da57/?utm_source=claude_desktop",
                    "authors": "Han-Zhang Tang",
                    "year": 2026
                }
            ]
        }
    ],
    "How do experienced developers treat such agent specs?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-44",
            "claim": "Experienced developers do not hand off whole tasks: they keep control of design and planning and treat specifications as artifacts that they test and version alongside code",
            "grade": "moderate",
            "boundary": "13 field observations and 99 surveys on 2025 agents, and 20 interviews and 80 surveys across 12 organizations in 2026. Qualitative. A 2026 interview study adds that practitioners agree specifications capture intent but often put implementation detail in them. A 2026 industry practice report found that upstream errors in research and planning compound across later phases, and recommends front-loaded human review. Practitioner experience without metrics",
            "role": "key",
            "sources": [
                {
                    "n": 43,
                    "title": "Professional Software Developers Don't Vibe, They Control: AI Agent Use for Coding in 2025",
                    "url": "https://consensus.app/papers/details/3a21d97df568534c9106225b8b75e8c4/?utm_source=claude_desktop",
                    "authors": "R. Huang et al.",
                    "year": 2025
                },
                {
                    "n": 44,
                    "title": "How Do Practitioners Build SE Agents? Insights from a Mixed-Methods Study",
                    "url": "https://consensus.app/papers/details/4a7f383a383c5797bdd90487f922e10c/?utm_source=claude_desktop",
                    "authors": "Yunbo Lyu et al.",
                    "year": 2026
                },
                {
                    "n": 52,
                    "title": "Spec-Driven Development as Prescribed and as Practiced",
                    "url": "https://consensus.app/papers/details/c6d7d0fed9645e93926a8ff526f220d9/?utm_source=claude_desktop",
                    "authors": "Shyam Agarwal et al.",
                    "year": 2026
                },
                {
                    "n": 135,
                    "title": "A Phased Workflow for Operating LLM-Based Coding Agents",
                    "url": "https://consensus.app/papers/details/14eaccae1bc95b429af77728d761f84c/?utm_source=claude_desktop",
                    "authors": "A. Kapetanović et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How do practitioners usually handle such small legacy changes?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-55",
            "claim": "Practitioners apply spec-driven development selectively, mainly to new features, rather than to every change",
            "grade": "moderate",
            "boundary": "21 practitioner interviews (8 tool makers), Reddit threads and 266 repositories, 2026, and a four-project practice report with a legacy case that recommends starting with new features, 2026. Qualitative; no model named",
            "role": "key",
            "sources": [
                {
                    "n": 52,
                    "title": "Spec-Driven Development as Prescribed and as Practiced",
                    "url": "https://consensus.app/papers/details/c6d7d0fed9645e93926a8ff526f220d9/?utm_source=claude_desktop",
                    "authors": "Shyam Agarwal et al.",
                    "year": 2026
                },
                {
                    "n": 53,
                    "title": "A Spec-Driven Workflow for AI-Assisted Domain-Driven Development: Insights from Practice",
                    "url": "https://consensus.app/papers/details/dbf2cf4b37db5940b22e52770b472f66/?utm_source=claude_desktop",
                    "authors": "Jefferson de Barros Santos",
                    "year": 2026
                }
            ]
        }
    ],
    "How do those tests compare with independently written tests?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-38",
            "claim": "Tests written independently of the code catch more faults: tests generated after faulty code detected 14 percent of faults, against 25 percent when generated independently",
            "grade": "moderate",
            "boundary": "One 2026 study across tasks and agentic workflows. The abstract does not name the models. Faults in the code were replicated in its tests",
            "role": "key",
            "sources": [
                {
                    "n": 38,
                    "title": "On the risk of coding before testing: An empirical study on LLM-based test generation workflow",
                    "url": "https://consensus.app/papers/details/cb7075d56dc05da3817041e998e75762/?utm_source=claude_desktop",
                    "authors": "Michael Konstantinou et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How do you answer the model-size conclusion?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-81",
            "claim": "The kind of gap matters more than the size of the model: of three task-description defects, under-specification did the most damage, and the defect type predicted robustness better than model capacity",
            "grade": "moderate",
            "boundary": "2026, three benchmarks. The robustness models are not named in the abstract. In a 2025 mutation study of HumanEval and MBPP, models of several sizes lost accuracy even from minor flaws, and contradictory descriptions gave many logical errors. Larger models resisted better there, so model size is not irrelevant",
            "role": "key",
            "sources": [
                {
                    "n": 100,
                    "title": "Defective Task Descriptions in LLM-Based Code Generation: Detection and Analysis",
                    "url": "https://consensus.app/papers/details/e1deb8fdedfe54c69ae2c61334463b8b/?utm_source=claude_desktop",
                    "authors": "Amal Akli et al.",
                    "year": 2026
                },
                {
                    "n": 99,
                    "title": "When Prompts Go Wrong: Evaluating Code Model Robustness to Ambiguous, Contradictory, and Incomplete Task Descriptions",
                    "url": "https://consensus.app/papers/details/5256fcd36a57575a9261952ae12b84a7/?utm_source=claude_desktop",
                    "authors": "Maya Larbi et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How do you respond to the identical code?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-84",
            "claim": "Consistent output does not show that the requirement was clear: models often collapse onto one wrong reading, so the same misinterpretation repeats run after run",
            "grade": "moderate",
            "boundary": "2026: coherent but wrong code on over 10 percent of MBPP, 3 percent of HumanEval and 32 percent of LiveCodeBench tasks, and over 5 times as many with injected under-specification. 2026, 1,750 SWE-bench Verified trajectories: GPT-5 submitted on 100 percent of runs and resolved 44 percent, and silent semantic failure was 68 percent of its failing runs and 80 percent of Llama 4's. Bounds `agent_specs-77`",
            "role": "key",
            "sources": [
                {
                    "n": 102,
                    "title": "Underspecification does not imply Incoherence: The Risks of Semantic Collapse in Coding Models",
                    "url": "https://consensus.app/papers/details/7a9ef389f18f581c97a8cd19101b714c/?utm_source=claude_desktop",
                    "authors": "Cedric Richter et al.",
                    "year": 2026
                },
                {
                    "n": 118,
                    "title": "Confident and Wrong: Silent Semantic Failures in Coding Agents",
                    "url": "https://consensus.app/papers/details/ac7e6e0c65a95918b34a54c3397949cb/?utm_source=claude_desktop",
                    "authors": "Aman Mehta",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agent_specs",
            "claimId": "agent_specs-85",
            "claim": "If a model writes the same code every time it is asked, the task description was unambiguous",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A 2026 study names this as the expectation often assumed by researchers and by disambiguation techniques that use incoherence as the signal, then measures coherent but misaligned code. A second 2026 study finds that consistency-based monitoring looks healthy exactly when the agent is confidently wrong",
            "role": "distractor",
            "sources": [
                {
                    "n": 102,
                    "title": "Underspecification does not imply Incoherence: The Risks of Semantic Collapse in Coding Models",
                    "url": "https://consensus.app/papers/details/7a9ef389f18f581c97a8cd19101b714c/?utm_source=claude_desktop",
                    "authors": "Cedric Richter et al.",
                    "year": 2026
                },
                {
                    "n": 118,
                    "title": "Confident and Wrong: Silent Semantic Failures in Coding Agents",
                    "url": "https://consensus.app/papers/details/ac7e6e0c65a95918b34a54c3397949cb/?utm_source=claude_desktop",
                    "authors": "Aman Mehta",
                    "year": 2026
                }
            ]
        }
    ],
    "How does the hotfix spec mandate compare with observed practice?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-55",
            "claim": "Practitioners apply spec-driven development selectively, mainly to new features, rather than to every change",
            "grade": "moderate",
            "boundary": "21 practitioner interviews (8 tool makers), Reddit threads and 266 repositories, 2026, and a four-project practice report with a legacy case that recommends starting with new features, 2026. Qualitative; no model named",
            "role": "key",
            "sources": [
                {
                    "n": 52,
                    "title": "Spec-Driven Development as Prescribed and as Practiced",
                    "url": "https://consensus.app/papers/details/c6d7d0fed9645e93926a8ff526f220d9/?utm_source=claude_desktop",
                    "authors": "Shyam Agarwal et al.",
                    "year": 2026
                },
                {
                    "n": 53,
                    "title": "A Spec-Driven Workflow for AI-Assisted Domain-Driven Development: Insights from Practice",
                    "url": "https://consensus.app/papers/details/dbf2cf4b37db5940b22e52770b472f66/?utm_source=claude_desktop",
                    "authors": "Jefferson de Barros Santos",
                    "year": 2026
                }
            ]
        }
    ],
    "How does the relative gain from interaction change?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-17",
            "claim": "When an agent can obtain the missing information from the user, its performance on underspecified tasks rises substantially, by up to 74 percent over the non-interactive setting",
            "grade": "strong",
            "boundary": "Four independent studies: Ambig-SWE (2025 models), an uncertainty-aware scaffold that reached 69.40 percent and closed the gap to fully specified tasks (2026 frontier models), one clarifying question on data-science tasks (2026), and GPT-4 rising from 70.96 to 80.80 percent on MBPP (2024). As models grow more capable the relative gain from interaction shrinks, and models rarely recover if they do not engage within the first turns (2025). ClarifyGPT's journal version reports GPT-4 rising from 62.43 to 69.60 percent across five benchmarks (2024)",
            "role": "key",
            "sources": [
                {
                    "n": 12,
                    "title": "Ambig-SWE: Interactive Agents to Overcome Underspecificity in Software Engineering",
                    "url": "https://consensus.app/papers/details/d34649283afa5d0294e3c3ca91c672cd/?utm_source=claude_desktop",
                    "authors": "S. Vijayvargiya et al.",
                    "year": 2025
                },
                {
                    "n": 18,
                    "title": "Ask or Assume? Uncertainty-Aware Clarification-Seeking in Coding Agents",
                    "url": "https://consensus.app/papers/details/ae3f2a52cdb7562bb7dd8d1e0ca91d98/?utm_source=claude_desktop",
                    "authors": "Nicholas Edwards et al.",
                    "year": 2026
                },
                {
                    "n": 19,
                    "title": "Ambig-DS: A Benchmark for Task-Framing Ambiguity in Data-Science Agents",
                    "url": "https://consensus.app/papers/details/6af2e43ff76e5f90a7b1702bca0fb0c5/?utm_source=claude_desktop",
                    "authors": "Josefa Lia Stoisser et al.",
                    "year": 2026
                },
                {
                    "n": 20,
                    "title": "ClarifyGPT: A Framework for Enhancing LLM-Based Code Generation via Requirements Clarification",
                    "url": "https://consensus.app/papers/details/7460793427bf5d2f84827ab2d2eedb7d/?utm_source=claude_desktop",
                    "authors": "Fangwen Mu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How does their combined result compare with one agent?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-03",
            "claim": "When two agents each implement part of one class, removing detail from the specification cut integration accuracy from 58 to 25 percent, against 89 to 56 percent for a single agent",
            "grade": "moderate",
            "boundary": "Claude Sonnet and Haiku on 51 class-generation tasks, three runs, 2026. The gap splits into coordination cost and information asymmetry",
            "role": "key",
            "sources": [
                {
                    "n": 2,
                    "title": "The Specification Gap: Coordination Failure Under Partial Knowledge in Code Agents",
                    "url": "https://consensus.app/papers/details/d112b7bbdefd530481a58c15a017ffe7/?utm_source=claude_desktop",
                    "authors": "Camilo Chacón Sartori",
                    "year": 2026
                }
            ]
        }
    ],
    "How far can you trust the agent's readiness rating?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-14",
            "claim": "Coding agents struggle to tell a well-specified task from an underspecified one, and recover only a fraction of their full-information performance when they must decide whether to ask",
            "grade": "strong",
            "boundary": "Four independent studies: proprietary and open models on an underspecified SWE-bench Verified (2025), frontier models on human-validated blockers (2026), six 2026 models on ambiguous requirements, and 2026 models that recognize ambiguity when asked to judge it but rarely act on it. Agents' own pre-run self-assessments only weakly tracked the loss when key cues were removed from SWE-bench issues in 2026, and across eleven 2026 agents including GPT-5-Coder strong coders lacked clarification skill",
            "role": "key",
            "sources": [
                {
                    "n": 12,
                    "title": "Ambig-SWE: Interactive Agents to Overcome Underspecificity in Software Engineering",
                    "url": "https://consensus.app/papers/details/d34649283afa5d0294e3c3ca91c672cd/?utm_source=claude_desktop",
                    "authors": "S. Vijayvargiya et al.",
                    "year": 2025
                },
                {
                    "n": 13,
                    "title": "HiL-Bench (Human-in-Loop Benchmark): Do Agents Know When to Ask for Help?",
                    "url": "https://consensus.app/papers/details/8a8ffd42b1515530a0e0ceb77176958b/?utm_source=claude_desktop",
                    "authors": "T. Trinh et al.",
                    "year": 2026
                },
                {
                    "n": 14,
                    "title": "Knowing but Not Showing: LLMs Recognize Ambiguity but Rarely Ask Clarifying Questions",
                    "url": "https://consensus.app/papers/details/58689a77e318566ebbe5b132a831e098/?utm_source=claude_desktop",
                    "authors": "Jinyan Su et al.",
                    "year": 2026
                },
                {
                    "n": 15,
                    "title": "ClarifyCodeBench: Evaluating LLMs on Clarifying Ambiguous Requirements for Code Generation",
                    "url": "https://consensus.app/papers/details/e3039172f33d5f7ab4b327b9a6e9b52a/?utm_source=claude_desktop",
                    "authors": "Zheng Fang et al.",
                    "year": 2026
                },
                {
                    "n": 116,
                    "title": "Confidence vs. Competence: Misalignment in Judgment and Performance for Agentic Software Repair",
                    "url": "https://consensus.app/papers/details/1a8c6448a6535cabbef473cccfdbe230/?utm_source=claude_desktop",
                    "authors": "Mingyue Yuan et al.",
                    "year": 2026
                },
                {
                    "n": 115,
                    "title": "ClarEval: A Benchmark for Evaluating Clarification Skills of Code Agents under Ambiguous Instructions",
                    "url": "https://consensus.app/papers/details/f936e4ac790c53a1a57b93f85fbfbd4e/?utm_source=claude_desktop",
                    "authors": "Jia-Lin Li et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How far did that test map cut regressions?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-122",
            "claim": "Telling the agent which existing tests cover the code it changes cut regressions by 70 percent, from 6.08 to 1.82 percent, and raised issue resolution from 24 to 32 percent in a second setup",
            "grade": "moderate",
            "boundary": "Qwen3-Coder 30B on 100 and Qwen3.5-35B-A3B on 25 SWE-bench Verified instances, 2026. One study with open-weight models on consumer hardware. Seam: `agentic_coding` keeps skill and context files; this row keys the regression suite as the definition of done",
            "role": "key",
            "sources": [
                {
                    "n": 158,
                    "title": "TDAD: Test-Driven Agentic Development - Reducing Code Regressions in AI Coding Agents via Graph-Based Impact Analysis",
                    "url": "https://consensus.app/papers/details/9a6376b4610e5eb8862bd29928c1be90/?utm_source=claude_desktop",
                    "authors": "Pepe Alonso et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agent_specs",
            "claimId": "agent_specs-123",
            "claim": "Telling a coding agent to follow test-driven development makes it break less existing code",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A 2026 study tested TDD procedural instructions as an intervention: without targeted test context they raised regressions from 6.08 to 9.94 percent, worse than no intervention, while a test-to-code map cut them to 1.82 percent. Qwen3-Coder 30B, SWE-bench Verified. One source; the belief is documented as the intervention it tests, not in a survey. Read with `agent_specs-41`",
            "role": "distractor",
            "sources": [
                {
                    "n": 158,
                    "title": "TDAD: Test-Driven Agentic Development - Reducing Code Regressions in AI Coding Agents via Graph-Based Impact Analysis",
                    "url": "https://consensus.app/papers/details/9a6376b4610e5eb8862bd29928c1be90/?utm_source=claude_desktop",
                    "authors": "Pepe Alonso et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How large was the measured quality gain?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-11",
            "claim": "Adding read-only repository probing to each phase of a spec-driven pipeline (specify, plan, tasks, implement) gave a small gain: 0.15 on a 1 to 5 judged quality score, 3.0 percent of the scale",
            "grade": "moderate",
            "boundary": "128 runs over 32 features in five repositories, plus a 1.7 point gain on SWE-bench Lite, 2026. The abstract does not name the model. Quality was scored by an LLM judge",
            "role": "key",
            "sources": [
                {
                    "n": 9,
                    "title": "Spec Kit Agents: Context-Grounded Agentic Workflows",
                    "url": "https://consensus.app/papers/details/76567bef126c5e18a969b78834c1b87d/?utm_source=claude_desktop",
                    "authors": "P. Taghavi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How many generated acceptance criteria were correct?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-72",
            "claim": "LLM rewrites of requirement statements improve most of them, but not all: stakeholders rated rewrites of their own statements higher on intent, readability and unambiguity, and in expert review 70 percent of rewrites improved the story while 10 percent made it worse",
            "grade": "moderate",
            "boundary": "26 participants and 130 statements, model not named in the abstract, self-rated (2026); a Spanish-language pipeline on 100 stories with n=30 paired expert reviews, generated acceptance criteria correct in 86.7 percent (2026). Both small",
            "role": "key",
            "sources": [
                {
                    "n": 79,
                    "title": "Supporting Stakeholder Requirements Expression with LLM Revisions: An Empirical Evaluation",
                    "url": "https://consensus.app/papers/details/19a3d34521075cc5984862b9d425c148/?utm_source=claude_desktop",
                    "authors": "Michael Mircea et al.",
                    "year": 2026
                },
                {
                    "n": 80,
                    "title": "LOONA: An LLM Assistant for Spanish Language User Story Quality Assurance in Agile Development",
                    "url": "https://consensus.app/papers/details/579df9ba74e650f699f1863edc1ce87d/?utm_source=claude_desktop",
                    "authors": "Francisco Antonio Mejía Domínguez et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How many LiveCodeBench tasks still had coherent wrong code?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-84",
            "claim": "Consistent output does not show that the requirement was clear: models often collapse onto one wrong reading, so the same misinterpretation repeats run after run",
            "grade": "moderate",
            "boundary": "2026: coherent but wrong code on over 10 percent of MBPP, 3 percent of HumanEval and 32 percent of LiveCodeBench tasks, and over 5 times as many with injected under-specification. 2026, 1,750 SWE-bench Verified trajectories: GPT-5 submitted on 100 percent of runs and resolved 44 percent, and silent semantic failure was 68 percent of its failing runs and 80 percent of Llama 4's. Bounds `agent_specs-77`",
            "role": "key",
            "sources": [
                {
                    "n": 102,
                    "title": "Underspecification does not imply Incoherence: The Risks of Semantic Collapse in Coding Models",
                    "url": "https://consensus.app/papers/details/7a9ef389f18f581c97a8cd19101b714c/?utm_source=claude_desktop",
                    "authors": "Cedric Richter et al.",
                    "year": 2026
                },
                {
                    "n": 118,
                    "title": "Confident and Wrong: Silent Semantic Failures in Coding Agents",
                    "url": "https://consensus.app/papers/details/ac7e6e0c65a95918b34a54c3397949cb/?utm_source=claude_desktop",
                    "authors": "Aman Mehta",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agent_specs",
            "claimId": "agent_specs-85",
            "claim": "If a model writes the same code every time it is asked, the task description was unambiguous",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A 2026 study names this as the expectation often assumed by researchers and by disambiguation techniques that use incoherence as the signal, then measures coherent but misaligned code. A second 2026 study finds that consistency-based monitoring looks healthy exactly when the agent is confidently wrong",
            "role": "distractor",
            "sources": [
                {
                    "n": 102,
                    "title": "Underspecification does not imply Incoherence: The Risks of Semantic Collapse in Coding Models",
                    "url": "https://consensus.app/papers/details/7a9ef389f18f581c97a8cd19101b714c/?utm_source=claude_desktop",
                    "authors": "Cedric Richter et al.",
                    "year": 2026
                },
                {
                    "n": 118,
                    "title": "Confident and Wrong: Silent Semantic Failures in Coding Agents",
                    "url": "https://consensus.app/papers/details/ac7e6e0c65a95918b34a54c3397949cb/?utm_source=claude_desktop",
                    "authors": "Aman Mehta",
                    "year": 2026
                }
            ]
        }
    ],
    "How many of seven repositories did the baselines pass?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-30",
            "claim": "For edits that span a repository, a dependency-aware plan of edits made 5 of 7 repositories build and pass validity checks, against 0 for baselines with the same context and no plan",
            "grade": "moderate",
            "boundary": "GPT-4 era, 2023, on C# package migration and Python temporal edits touching 2 to 97 files",
            "role": "key",
            "sources": [
                {
                    "n": 29,
                    "title": "CodePlan: Repository-Level Coding using LLMs and Planning",
                    "url": "https://consensus.app/papers/details/3e8bdb3d94905bd2a12830d1c0369b98/?utm_source=claude_desktop",
                    "authors": "R. Bairi et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How many of the eight models averaged over half vulnerable?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-107",
            "claim": "A less complete or less clear task description makes insecure code more likely: as the goal clarity, completeness and consistency of a prompt fell, the likelihood of insecure code rose consistently",
            "grade": "moderate",
            "boundary": "Multiple unnamed state-of-the-art LLMs on CWE-BENCH-PYTHON, four normativity levels, 2025 (Empirical Software Engineering). Eight unnamed state-of-the-art LLMs, 2,700 cases, 2026: under ambiguous requirements, under-specified operational context or a security-functionality conflict, every model averaged over 56 percent vulnerable output, and security-aware prompting improved results by up to 45 percent. Seam: `security` keeps the base vulnerability rate of generated code; this row keys the effect of the specification's completeness on it",
            "role": "key",
            "sources": [
                {
                    "n": 142,
                    "title": "Is your prompt poisoning code? Defect induction rates and security mitigation strategies",
                    "url": "https://consensus.app/papers/details/959073e24b885728ac181328cf297c71/?utm_source=claude_desktop",
                    "authors": "Bin Wang et al.",
                    "year": 2025
                },
                {
                    "n": 143,
                    "title": "Poster: Rethinking Security in LLM Code Generation through Real-World Risk Scenarios",
                    "url": "https://consensus.app/papers/details/1af211e60370578db76a6ea8950582c7/?utm_source=claude_desktop",
                    "authors": "Lixun Ma et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How many of the four studies tested code generation?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-87",
            "claim": "More clarifying questions give diminishing returns, and untuned agents ask inefficiently: targeted selection matched or beat broad asking with 1.5 to 2.7 times fewer questions",
            "grade": "moderate",
            "boundary": "Qwen2.5-Coder-7B on HumanEvalComm, 2026: a budget-constrained policy got higher accuracy at a lower clarification rate, on a log-shaped frontier. Tool-calling agents, 2025: 7 to 39 percent more coverage with 1.5 to 2.7 times fewer questions. tau-Bench, 2026: plus 3.7 percent success for 0.3 extra steps. NLP tasks, 2023: clarifying the best-chosen 10 percent doubled the gain of random choice. Only the first is code. Distinct from `-19`, which keys which information matters",
            "role": "key",
            "sources": [
                {
                    "n": 108,
                    "title": "Pareto-Dominant Clarification: Post-Training Coding LLMs via PPO-Lagrangian Budget Constraints",
                    "url": "https://consensus.app/papers/details/60b1f055c0fa5a7496812a3732a91eaa/?utm_source=claude_desktop",
                    "authors": "Abhinav Rajput et al.",
                    "year": null
                },
                {
                    "n": 107,
                    "title": "Structured Uncertainty guided Clarification for LLM Agents",
                    "url": "https://consensus.app/papers/details/4e3e3543b737533da4ef0f9df54b64cd/?utm_source=claude_desktop",
                    "authors": "Manan Suri et al.",
                    "year": 2025
                },
                {
                    "n": 109,
                    "title": "Uncertainty-Aware Clarification in LLM Agents with Information Gain",
                    "url": "https://consensus.app/papers/details/f5e7ef2f3e0e5b32bbe620435574cc83/?utm_source=claude_desktop",
                    "authors": "Meng-Yi Deng et al.",
                    "year": 2026
                },
                {
                    "n": 114,
                    "title": "Clarify When Necessary: Resolving Ambiguity Through Interaction with LMs",
                    "url": "https://consensus.app/papers/details/2ceab0f9e7eb573aabbf5ac600b5909c/?utm_source=claude_desktop",
                    "authors": "Michael J.Q. Zhang et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How many of those extra arguments were misleading?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-78",
            "claim": "LLM-written design rationale for an architecture decision covers most of what experts argue, recall 0.63 to 0.72, but most of what it says is not in the expert rationale, precision about 0.27; most of those extra arguments were helpful and 1.6 to 3.2 percent were misleading",
            "grade": "moderate",
            "boundary": "Five LLMs with zero-shot, chain-of-thought and agent strategies on 100 Stack Overflow and GitHub architecture problems, 2025. Expert rationale as ground truth",
            "role": "key",
            "sources": [
                {
                    "n": 94,
                    "title": "Using LLMs in Generating Design Rationale for Software Architecture Decisions",
                    "url": "https://consensus.app/papers/details/bf16e02639d2583e84ad188e1d6d284b/?utm_source=claude_desktop",
                    "authors": "Xi-Yu Zhou et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How many questions did the module ask, against GPT-5?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-19",
            "claim": "Not all missing information matters equally: an 8B clarification module trained on which information predicts success matched GPT-5's resolution rate on underspecified issues while asking 41 percent fewer questions",
            "grade": "moderate",
            "boundary": "One 2026 study with simulated users. Task relevance and what a user can realistically answer were the two properties that mattered",
            "role": "key",
            "sources": [
                {
                    "n": 21,
                    "title": "Asking What Matters: Reward-Driven Clarification for Software Engineering Tasks",
                    "url": "https://consensus.app/papers/details/0710bdd7149b505b8f2080fb96a42b16/?utm_source=claude_desktop",
                    "authors": "S. Vijayvargiya et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How many repositories built and passed checks?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-30",
            "claim": "For edits that span a repository, a dependency-aware plan of edits made 5 of 7 repositories build and pass validity checks, against 0 for baselines with the same context and no plan",
            "grade": "moderate",
            "boundary": "GPT-4 era, 2023, on C# package migration and Python temporal edits touching 2 to 97 files",
            "role": "key",
            "sources": [
                {
                    "n": 29,
                    "title": "CodePlan: Repository-Level Coding using LLMs and Planning",
                    "url": "https://consensus.app/papers/details/3e8bdb3d94905bd2a12830d1c0369b98/?utm_source=claude_desktop",
                    "authors": "R. Bairi et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How many runs crossed at least one action boundary?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-16",
            "claim": "Underspecification makes agents guess rather than fail: 55.8 to 67.8 percent of runs on underspecified DevOps instructions crossed at least one action boundary, and an unclear target degraded action quality sharply",
            "grade": "moderate",
            "boundary": "Claude Code, Codex and OpenCode, five configurations, 2,208 prompt variants, 2026. `agentic_coding-36` keeps unsafe actions in risky scenarios generally",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "Coding Agents Are Guessing: Measuring Action-Boundary Violations in Underspecified DevOps Instructions",
                    "url": "https://consensus.app/papers/details/1fdc7902d68e5b06b4922820d3d9a2ba/?utm_source=claude_desktop",
                    "authors": "Zimo Ji et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How many runs failed at recovering implicit requirements?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-89",
            "claim": "On real repository requests, the main point of failure is recovering requirements that the request leaves implicit: it accounted for 24.5 to 46.0 percent of agent runs",
            "grade": "moderate",
            "boundary": "Claude Code, Codex and OpenCode with six backends including Claude-Sonnet-5 and GPT-5.6-Terra on 163 tasks, 2026. Average resolved rate 31.5 percent. One benchmark. `-69` keys implicit requirements in an elicitation interview. This row keys them in an agent run",
            "role": "key",
            "sources": [
                {
                    "n": 117,
                    "title": "A Unified Issue Resolution Benchmark for Requirement Clarification, Planning, and Code Generation for Coding Agents",
                    "url": "https://consensus.app/papers/details/4829f4bb46aa56fd8b66459645bd0bd4/?utm_source=claude_desktop",
                    "authors": "Xin Zhou et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How many specification failures did the LLM judge miss?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-23",
            "claim": "Writing a specification is harder for a model than writing the code: the best of 15 models passed 20.2 percent of repository-level executable specification tasks, and model-written formal specifications omitted input assumptions",
            "grade": "moderate",
            "boundary": "15 models of 2026 on CodeSpecBench, and Gemini 3.1 Pro at 77.8 percent against 51.1 to 57.8 percent for other frontier models on 581 Verus tasks, 2026. An LLM judge missed 26 percent of the specification failures. The gap extends to system-level specification languages: across 30 LLMs in 2026, at most 8.6 percent of natural-language-to-TLA+ specifications were semantically correct",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "CodeSpecBench: Benchmarking LLMs for Executable Behavioral Specification Generation",
                    "url": "https://consensus.app/papers/details/7ca6112daf0f58718bdef3bbb25f1ea1/?utm_source=claude_desktop",
                    "authors": "Zaoyu Chen et al.",
                    "year": 2026
                },
                {
                    "n": 23,
                    "title": "Verus-SpecGym: An Agentic Environment for Evaluating Specification Autoformalization",
                    "url": "https://consensus.app/papers/details/6c07c3f6cb0a5d5facefa44c44480226/?utm_source=claude_desktop",
                    "authors": "Anmol Agarwal et al.",
                    "year": 2026
                },
                {
                    "n": 83,
                    "title": "Can LLMs Write Correct TLA+ Specifications? Evaluating Natural-Language-to-TLA+ Generation",
                    "url": "https://consensus.app/papers/details/c52b074c501156879a23c02c55cfb2a1/?utm_source=claude_desktop",
                    "authors": "Arslan Bisharat et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How much ambiguous-requirement output was vulnerable?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-107",
            "claim": "A less complete or less clear task description makes insecure code more likely: as the goal clarity, completeness and consistency of a prompt fell, the likelihood of insecure code rose consistently",
            "grade": "moderate",
            "boundary": "Multiple unnamed state-of-the-art LLMs on CWE-BENCH-PYTHON, four normativity levels, 2025 (Empirical Software Engineering). Eight unnamed state-of-the-art LLMs, 2,700 cases, 2026: under ambiguous requirements, under-specified operational context or a security-functionality conflict, every model averaged over 56 percent vulnerable output, and security-aware prompting improved results by up to 45 percent. Seam: `security` keeps the base vulnerability rate of generated code; this row keys the effect of the specification's completeness on it",
            "role": "key",
            "sources": [
                {
                    "n": 142,
                    "title": "Is your prompt poisoning code? Defect induction rates and security mitigation strategies",
                    "url": "https://consensus.app/papers/details/959073e24b885728ac181328cf297c71/?utm_source=claude_desktop",
                    "authors": "Bin Wang et al.",
                    "year": 2025
                },
                {
                    "n": 143,
                    "title": "Poster: Rethinking Security in LLM Code Generation through Real-World Risk Scenarios",
                    "url": "https://consensus.app/papers/details/1af211e60370578db76a6ea8950582c7/?utm_source=claude_desktop",
                    "authors": "Lixun Ma et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How much did a bare CWE label cut vulnerabilities?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-106",
            "claim": "Security guidance that is specific to the task and says how to avoid the weakness reduces vulnerabilities substantially, where a generic security reminder does not",
            "grade": "moderate",
            "boundary": "Task-specific CWE mitigation guidance cut security findings by 57.6 percent, and by 94.5 percent on LLMSecEval, with gpt-5, claude-4.5 and gemini-2.5 (2026). The same group's CWE-labelled prompt without mitigation steps gave no significant gain (agent_specs-105). Directive hints that explain how the weakness arises in this task and how to avoid it beat less directive ones on proprietary and open models (2025). Task-specific CWE and CodeQL guidelines matched self-critique at fewer tokens (2025), and CWE-matched guidelines cut vulnerabilities by at least 14 percent without breaking business logic on 7 LLMs (2025). Each method is author-built against its own baselines",
            "role": "key",
            "sources": [
                {
                    "n": 138,
                    "title": "Enhancing Reliability in LLM-Based Secure Code Generation",
                    "url": "https://consensus.app/papers/details/da61ea73084c5617a6886ec7dfe924d6/?utm_source=claude_desktop",
                    "authors": "Mohammed F. Kharma et al.",
                    "year": 2026
                },
                {
                    "n": 139,
                    "title": "Guiding AI to Fix Its Own Flaws: An Empirical Study on LLM-Driven Secure Code Generation",
                    "url": "https://consensus.app/papers/details/882d7fb05d485c67bdddd6dd239230ea/?utm_source=claude_desktop",
                    "authors": "Hao Yan et al.",
                    "year": 2025
                },
                {
                    "n": 140,
                    "title": "Retrieve, Refine, or Both? Using Task-Specific Guidelines for Secure Python Code Generation",
                    "url": "https://consensus.app/papers/details/3d1091c6c64f5b818e7b9fabd42fbda1/?utm_source=claude_desktop",
                    "authors": "Catherine Tony et al.",
                    "year": 2025
                },
                {
                    "n": 141,
                    "title": "Towards Secure Code Generation With LLMs: A Study on Common Weakness Enumeration",
                    "url": "https://consensus.app/papers/details/4cf33e15737c56df9b9647e472bf96d3/?utm_source=claude_desktop",
                    "authors": "Jian-Guo Zhao et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How much did frontier models differ on Verus specifications?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-23",
            "claim": "Writing a specification is harder for a model than writing the code: the best of 15 models passed 20.2 percent of repository-level executable specification tasks, and model-written formal specifications omitted input assumptions",
            "grade": "moderate",
            "boundary": "15 models of 2026 on CodeSpecBench, and Gemini 3.1 Pro at 77.8 percent against 51.1 to 57.8 percent for other frontier models on 581 Verus tasks, 2026. An LLM judge missed 26 percent of the specification failures. The gap extends to system-level specification languages: across 30 LLMs in 2026, at most 8.6 percent of natural-language-to-TLA+ specifications were semantically correct",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "CodeSpecBench: Benchmarking LLMs for Executable Behavioral Specification Generation",
                    "url": "https://consensus.app/papers/details/7ca6112daf0f58718bdef3bbb25f1ea1/?utm_source=claude_desktop",
                    "authors": "Zaoyu Chen et al.",
                    "year": 2026
                },
                {
                    "n": 23,
                    "title": "Verus-SpecGym: An Agentic Environment for Evaluating Specification Autoformalization",
                    "url": "https://consensus.app/papers/details/6c07c3f6cb0a5d5facefa44c44480226/?utm_source=claude_desktop",
                    "authors": "Anmol Agarwal et al.",
                    "year": 2026
                },
                {
                    "n": 83,
                    "title": "Can LLMs Write Correct TLA+ Specifications? Evaluating Natural-Language-to-TLA+ Generation",
                    "url": "https://consensus.app/papers/details/c52b074c501156879a23c02c55cfb2a1/?utm_source=claude_desktop",
                    "authors": "Arslan Bisharat et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How much did fuller class specs raise correctness?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-110",
            "claim": "On real-world class-level tasks, a more complete input specification gave only marginal gains, 1 to 3 percent, while retrieved implementation patterns gave 4 to 7 percent",
            "grade": "moderate",
            "boundary": "Multiple unnamed state-of-the-art LLMs, 2025 preprint. Correctness was 84 to 89 percent on synthetic benchmarks and 25 to 34 percent on real class tasks. Most failures were AttributeError, TypeError and AssertionError. Seam: `context_retrieval` keeps retrieval; this row keys the completeness of the written specification. Bounds folklore `agent_specs-08`",
            "role": "key",
            "sources": [
                {
                    "n": 145,
                    "title": "Beyond Synthetic Benchmarks: Evaluating LLM Performance on Real-World Class-Level Code Generation",
                    "url": "https://consensus.app/papers/details/aca90151825153bc9476777a009b58c4/?utm_source=claude_desktop",
                    "authors": "Musfiqur Rahman et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "agent_specs",
            "claimId": "agent_specs-08",
            "claim": "A longer and more detailed task description gets better work from a coding agent",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: longer bug reports were associated with lower odds of resolution across 87 agents in 2026, and specification size alone did not predict implementation quality across five 2026 agents. `prompting-77` grades the same belief for one prompt. A fuller specification gave only 1 to 3 percent on real class-level tasks in 2025, and a 926-word specification was enough to regenerate a coding agent in 2026. A bare user story cost 29.7 percent more tokens than the full specification in 2026: removing content costs tokens, adding it does not reliably add quality. Edge-case hints added 15.9 points on edge cases in 2024, while richer non-functional content did not add correctness in 2026. The content of the addition decides, not its amount",
            "role": "distractor",
            "sources": [
                {
                    "n": 3,
                    "title": "What Makes a Good Bug Report for an AI Agent?",
                    "url": "https://consensus.app/papers/details/81dd0cc3538f5850a4cad475aff2bcae/?utm_source=claude_desktop",
                    "authors": "Lara Khatib et al.",
                    "year": 2026
                },
                {
                    "n": 4,
                    "title": "Specification Portability Across LLM Development Agents: Cross-Agent Compatibility in Specification-Driven Software Migration",
                    "url": "https://consensus.app/papers/details/b1d22f58dba6514eb59c0aa0e4964c2a/?utm_source=claude_desktop",
                    "authors": "Oleg Grynets et al.",
                    "year": 2026
                },
                {
                    "n": 145,
                    "title": "Beyond Synthetic Benchmarks: Evaluating LLM Performance on Real-World Class-Level Code Generation",
                    "url": "https://consensus.app/papers/details/aca90151825153bc9476777a009b58c4/?utm_source=claude_desktop",
                    "authors": "Musfiqur Rahman et al.",
                    "year": 2025
                },
                {
                    "n": 147,
                    "title": "Bootstrapping Coding Agents: The Specification Is the Program",
                    "url": "https://consensus.app/papers/details/328e24f0be025caaa1d08092ace0d45d/?utm_source=claude_desktop",
                    "authors": "M. Monperrus",
                    "year": 2026
                },
                {
                    "n": 146,
                    "title": "Can your AI agent be cheaper? Investigating the effects of task specifications on token spend in agentic coding tasks",
                    "url": "https://consensus.app/papers/details/491fdee7b3aa5b9193ed1fbd4e8c4829/?utm_source=claude_desktop",
                    "authors": "Jakub Sm'ekal",
                    "year": 2026
                },
                {
                    "n": 162,
                    "title": "How Prompt Specificity Affects Edge Case Handling in LLM-Generated Code: An Empirical Evaluation",
                    "url": "https://consensus.app/papers/details/53fbc8b946e45592a141c04b92193faa/?utm_source=claude_desktop",
                    "authors": "Min-Hao Li et al.",
                    "year": 2024
                },
                {
                    "n": 163,
                    "title": "Does ISO-Grounded NFR Specification Improve LLM Code Generation? A Comparison of Rich and Structured Interventions against a Natural-Language Baseline",
                    "url": "https://consensus.app/papers/details/6ea5d0984df75ebfbe314b2fdcd7f8af/?utm_source=claude_desktop",
                    "authors": "J. Pereira and V. Garcia",
                    "year": 2026
                }
            ]
        }
    ],
    "How much did prose against JSON change correctness?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-126",
            "claim": "Richer non-functional requirement content, grounded in ISO/IEC 25010, improved static quality proxies and reduced sensitivity to wording, but it did not reliably improve functional correctness, and the same content as prose or as JSON differed negligibly",
            "grade": "moderate",
            "boundary": "One fixed, unnamed model snapshot on HumanEval and HumanEval-ET, four NFRs (performance, error handling, code smell, readability), ten prompt variations per condition, 2026 preprint. Correctness differed by at most 0.023 between prose and JSON. For error handling, the extended-test pass rate fell, which the authors trace to defensive coding against exact-output tests. Read with `agent_specs-105`: a one-line NFR does little, and a rich NFR improves the targeted property, not correctness",
            "role": "key",
            "sources": [
                {
                    "n": 163,
                    "title": "Does ISO-Grounded NFR Specification Improve LLM Code Generation? A Comparison of Rich and Structured Interventions against a Natural-Language Baseline",
                    "url": "https://consensus.app/papers/details/6ea5d0984df75ebfbe314b2fdcd7f8af/?utm_source=claude_desktop",
                    "authors": "J. Pereira and V. Garcia",
                    "year": 2026
                }
            ]
        }
    ],
    "How much did prose reproduction steps help agents?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-06",
            "claim": "Qualities long taught for bug reports written for humans, such as natural-language steps to reproduce and a readable description, contribute little to agent success or correlate with lower success",
            "grade": "moderate",
            "boundary": "The same 2026 study as `-05`. The same 2026 study agrees: reproduction steps written in prose added tokens without measurable benefit",
            "role": "key",
            "sources": [
                {
                    "n": 3,
                    "title": "What Makes a Good Bug Report for an AI Agent?",
                    "url": "https://consensus.app/papers/details/81dd0cc3538f5850a4cad475aff2bcae/?utm_source=claude_desktop",
                    "authors": "Lara Khatib et al.",
                    "year": 2026
                },
                {
                    "n": 161,
                    "title": "RealSWE: A Compositional Evaluation of Coding Agents under Realistic User Requests",
                    "url": "https://consensus.app/papers/details/15f14eb4f55353639827f5f5883e5abd/?utm_source=claude_desktop",
                    "authors": "Gyuhyeong Kim et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How much did replanning add on SWE-bench Verified?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-100",
            "claim": "A plan that the agent revises from execution evidence beats the same harness without revision. A phase planner coupled with memory, which triggers replanning when the agent is stuck, resolved 2.8 to 5.0 more points of SWE-bench Verified. The coupling beat each part alone",
            "grade": "moderate",
            "boundary": "Claude Haiku 4.5, DeepSeek-V4-Flash and an OpenHands port, 2026. On ALFWorld and MiniWoB++ (not code), closed-loop plan refinement beat static plans by 3.73 and 4.11 percent with 2 to 600 times fewer samples, 2023 GPT-3.5 era. Seam: `agent_specs-34` keeps decomposition only where the executor fails",
            "role": "key",
            "sources": [
                {
                    "n": 128,
                    "title": "Coupling Planning with Episodic Memory in LLM Agents for Software Issue Resolution",
                    "url": "https://consensus.app/papers/details/b5fe9beab89056e4bebb4d4c3a4dca80/?utm_source=claude_desktop",
                    "authors": "Jia-Hao Zhang et al.",
                    "year": 2026
                },
                {
                    "n": 129,
                    "title": "AdaPlanner: Adaptive Planning from Feedback with Language Models",
                    "url": "https://consensus.app/papers/details/7983055242305f529e845585f62506be/?utm_source=claude_desktop",
                    "authors": "Haotian Sun et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How much did those qualities help the agents?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-06",
            "claim": "Qualities long taught for bug reports written for humans, such as natural-language steps to reproduce and a readable description, contribute little to agent success or correlate with lower success",
            "grade": "moderate",
            "boundary": "The same 2026 study as `-05`. The same 2026 study agrees: reproduction steps written in prose added tokens without measurable benefit",
            "role": "key",
            "sources": [
                {
                    "n": 3,
                    "title": "What Makes a Good Bug Report for an AI Agent?",
                    "url": "https://consensus.app/papers/details/81dd0cc3538f5850a4cad475aff2bcae/?utm_source=claude_desktop",
                    "authors": "Lara Khatib et al.",
                    "year": 2026
                },
                {
                    "n": 161,
                    "title": "RealSWE: A Compositional Evaluation of Coding Agents under Realistic User Requests",
                    "url": "https://consensus.app/papers/details/15f14eb4f55353639827f5f5883e5abd/?utm_source=claude_desktop",
                    "authors": "Gyuhyeong Kim et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agent_specs",
            "claimId": "agent_specs-08",
            "claim": "A longer and more detailed task description gets better work from a coding agent",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: longer bug reports were associated with lower odds of resolution across 87 agents in 2026, and specification size alone did not predict implementation quality across five 2026 agents. `prompting-77` grades the same belief for one prompt. A fuller specification gave only 1 to 3 percent on real class-level tasks in 2025, and a 926-word specification was enough to regenerate a coding agent in 2026. A bare user story cost 29.7 percent more tokens than the full specification in 2026: removing content costs tokens, adding it does not reliably add quality. Edge-case hints added 15.9 points on edge cases in 2024, while richer non-functional content did not add correctness in 2026. The content of the addition decides, not its amount",
            "role": "distractor",
            "sources": [
                {
                    "n": 3,
                    "title": "What Makes a Good Bug Report for an AI Agent?",
                    "url": "https://consensus.app/papers/details/81dd0cc3538f5850a4cad475aff2bcae/?utm_source=claude_desktop",
                    "authors": "Lara Khatib et al.",
                    "year": 2026
                },
                {
                    "n": 4,
                    "title": "Specification Portability Across LLM Development Agents: Cross-Agent Compatibility in Specification-Driven Software Migration",
                    "url": "https://consensus.app/papers/details/b1d22f58dba6514eb59c0aa0e4964c2a/?utm_source=claude_desktop",
                    "authors": "Oleg Grynets et al.",
                    "year": 2026
                },
                {
                    "n": 145,
                    "title": "Beyond Synthetic Benchmarks: Evaluating LLM Performance on Real-World Class-Level Code Generation",
                    "url": "https://consensus.app/papers/details/aca90151825153bc9476777a009b58c4/?utm_source=claude_desktop",
                    "authors": "Musfiqur Rahman et al.",
                    "year": 2025
                },
                {
                    "n": 147,
                    "title": "Bootstrapping Coding Agents: The Specification Is the Program",
                    "url": "https://consensus.app/papers/details/328e24f0be025caaa1d08092ace0d45d/?utm_source=claude_desktop",
                    "authors": "M. Monperrus",
                    "year": 2026
                },
                {
                    "n": 146,
                    "title": "Can your AI agent be cheaper? Investigating the effects of task specifications on token spend in agentic coding tasks",
                    "url": "https://consensus.app/papers/details/491fdee7b3aa5b9193ed1fbd4e8c4829/?utm_source=claude_desktop",
                    "authors": "Jakub Sm'ekal",
                    "year": 2026
                },
                {
                    "n": 162,
                    "title": "How Prompt Specificity Affects Edge Case Handling in LLM-Generated Code: An Empirical Evaluation",
                    "url": "https://consensus.app/papers/details/53fbc8b946e45592a141c04b92193faa/?utm_source=claude_desktop",
                    "authors": "Min-Hao Li et al.",
                    "year": 2024
                },
                {
                    "n": 163,
                    "title": "Does ISO-Grounded NFR Specification Improve LLM Code Generation? A Comparison of Rich and Structured Interventions against a Natural-Language Baseline",
                    "url": "https://consensus.app/papers/details/6ea5d0984df75ebfbe314b2fdcd7f8af/?utm_source=claude_desktop",
                    "authors": "J. Pereira and V. Garcia",
                    "year": 2026
                }
            ]
        }
    ],
    "How much does extra reasoning effort help ambiguity spotting?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-20",
            "claim": "Strong code generation does not carry over to requirement clarification, and more reasoning effort gives only marginal gains in spotting ambiguity",
            "grade": "moderate",
            "boundary": "Six 2026 models on an interactive benchmark built from real programming tasks. Clarification fell sharply as the number of ambiguities per task rose. ClarEval (2026) is a second independent source: across eleven agents, models like GPT-5-Coder excel at coding and lack clarification strategy",
            "role": "key",
            "sources": [
                {
                    "n": 15,
                    "title": "ClarifyCodeBench: Evaluating LLMs on Clarifying Ambiguous Requirements for Code Generation",
                    "url": "https://consensus.app/papers/details/e3039172f33d5f7ab4b327b9a6e9b52a/?utm_source=claude_desktop",
                    "authors": "Zheng Fang et al.",
                    "year": 2026
                },
                {
                    "n": 115,
                    "title": "ClarEval: A Benchmark for Evaluating Clarification Skills of Code Agents under Ambiguous Instructions",
                    "url": "https://consensus.app/papers/details/f936e4ac790c53a1a57b93f85fbfbd4e/?utm_source=claude_desktop",
                    "authors": "Jia-Lin Li et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How much does the format change that model's output?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-49",
            "claim": "The weaker the model, the more the format of a fixed architecture specification matters: on the strongest models format barely changed quality, while on weaker models code-proximate formats such as OpenAPI and TypeScript contracts recovered most of the capability gap",
            "grade": "moderate",
            "boundary": "Six models from Anthropic, OpenAI and Google, including Sonnet 4.6, GPT-5 and Gemini Flash, 90 multi-turn trials, five informationally equivalent formats, 2026. Quality spread 0.17 to 0.92 on the strongest models against 0.83 to 2.42 on weaker ones. TypeScript contracts raised API route coverage for the weakest model from 33 to 100 percent. One non-randomized study. Seam: format alone is Spec Content & Structure; this row keys the model-by-spec interaction. A 2026 case study agrees that a structured architecture input changes the result, without testing the model-by-format interaction. A 2026 function-level study with one model found that prose against JSON for the same content changed correctness negligibly",
            "role": "key",
            "sources": [
                {
                    "n": 48,
                    "title": "Architecture as Capability Equalizer for Coding Agents",
                    "url": "https://consensus.app/papers/details/4e00e2fb8c165b6a9048bd2786f838d2/?utm_source=claude_desktop",
                    "authors": "A. Canedo",
                    "year": 2026
                },
                {
                    "n": 133,
                    "title": "Improving LLM-assisted code generation through the use of architectural documents and implementation plans.",
                    "url": "https://consensus.app/papers/details/4f1840106b085b4585b940f25e91c516/?utm_source=claude_desktop",
                    "authors": "Humberto Cervantes et al.",
                    "year": 2026
                },
                {
                    "n": 163,
                    "title": "Does ISO-Grounded NFR Specification Improve LLM Code Generation? A Comparison of Rich and Structured Interventions against a Natural-Language Baseline",
                    "url": "https://consensus.app/papers/details/6ea5d0984df75ebfbe314b2fdcd7f8af/?utm_source=claude_desktop",
                    "authors": "J. Pereira and V. Garcia",
                    "year": 2026
                }
            ]
        }
    ],
    "How much evidence backs the clarifying-questions finding?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-91",
            "claim": "Asking better questions does not guarantee a better requirements document: stronger clarification effectiveness did not translate into higher document quality, and results varied with the user's persona",
            "grade": "moderate",
            "boundary": "The same 2026 benchmark as agent_specs-90, six LLMs, LLM-based user simulators with personas from real conversations. One study",
            "role": "key",
            "sources": [
                {
                    "n": 120,
                    "title": "Don't Guess, Just Ask: Evaluating Interactive Requirement Clarification for Repository-Level Software Development",
                    "url": "https://consensus.app/papers/details/646b47833c5e5b9a809e97cd0d0f7de0/?utm_source=claude_desktop",
                    "authors": "Ming-Yu Chen et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How much faster was the LLM requirements draft?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-62",
            "claim": "A first-draft requirements document from an LLM is rated as good as, or better than, a junior or expert human draft, at a fraction of the time",
            "grade": "moderate",
            "boundary": "GPT-4 matched an entry-level engineer's SRS (2024); a modular GPT-4o/LLaMA 3/DeepSeek-R1 agent beat entry-level engineers (2025); an unnamed 2025 model scored +1.12 on alignment and +10.2 percent on completeness against a human expert at 720 times the speed, and raters credited the better-aligned documents to the human; ChatGPT in 2023 was rated highly atomic, consistent and correct. Small or single systems, rated by people, not by downstream outcome. An industrial 2025 report found the drafts often needed human revision",
            "role": "key",
            "sources": [
                {
                    "n": 61,
                    "title": "Analysis of LLMs vs Human Experts in Requirements Engineering",
                    "url": "https://consensus.app/papers/details/5e5caf59fb29552095fce55053a15f91/?utm_source=claude_desktop",
                    "authors": "Cory Hymel et al.",
                    "year": 2025
                },
                {
                    "n": 62,
                    "title": "Using LLMs in Software Requirements Specifications: An Empirical Evaluation",
                    "url": "https://consensus.app/papers/details/d78b250baa9757eea328474bc2c80515/?utm_source=claude_desktop",
                    "authors": "Madhav Krishna et al.",
                    "year": 2024
                },
                {
                    "n": 63,
                    "title": "ReqInOne: A Large Language Model-Based Agent for Software Requirements Specification Generation",
                    "url": "https://consensus.app/papers/details/1e29689eec2a5a97a41fadb9a8c4abc1/?utm_source=claude_desktop",
                    "authors": "Taohong Zhu et al.",
                    "year": 2025
                },
                {
                    "n": 97,
                    "title": "Investigating ChatGPT's Potential to Assist in Requirements Elicitation Processes",
                    "url": "https://consensus.app/papers/details/8ddd94c7355850a88c09aaa55dede283/?utm_source=claude_desktop",
                    "authors": "Krishna Ronanki et al.",
                    "year": 2023
                },
                {
                    "n": 64,
                    "title": "Exploring the Use of LLMs for Requirements Specification in an IT Consulting Company",
                    "url": "https://consensus.app/papers/details/479fc98dcff450f6922c13a448a271c0/?utm_source=claude_desktop",
                    "authors": "Liliana Pasquale et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How much LLM rationale also appeared in expert rationale?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-78",
            "claim": "LLM-written design rationale for an architecture decision covers most of what experts argue, recall 0.63 to 0.72, but most of what it says is not in the expert rationale, precision about 0.27; most of those extra arguments were helpful and 1.6 to 3.2 percent were misleading",
            "grade": "moderate",
            "boundary": "Five LLMs with zero-shot, chain-of-thought and agent strategies on 100 Stack Overflow and GitHub architecture problems, 2025. Expert rationale as ground truth",
            "role": "key",
            "sources": [
                {
                    "n": 94,
                    "title": "Using LLMs in Generating Design Rationale for Software Architecture Decisions",
                    "url": "https://consensus.app/papers/details/bf16e02639d2583e84ad188e1d6d284b/?utm_source=claude_desktop",
                    "authors": "Xi-Yu Zhou et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How much of that context window did the plan use?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-31",
            "claim": "A plan grounded in the repository's real symbols used under 5 percent of a 128K context window and matched GPT-4o given the whole repository in context",
            "grade": "moderate",
            "boundary": "GPT-4o and Qwen 2.5 Coder 32B and 72B on LongCodeArena, 2025. `context_retrieval` keeps how an agent finds context; this claim measures the plan as the hand-off",
            "role": "key",
            "sources": [
                {
                    "n": 30,
                    "title": "MutaGReP: Execution-Free Repository-Grounded Plan Search for Code-Use",
                    "url": "https://consensus.app/papers/details/2d5b2daf001d508bab21f9a09e74da83/?utm_source=claude_desktop",
                    "authors": "Zaid Khan et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How much of that plan-bottleneck evidence is on code?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-99",
            "claim": "The high-level plan is often not the bottleneck. When the plan was made better or more structured, low-level execution still caused most failures. The largest gains came from execution that keeps to the plan, not from the choice of plan",
            "grade": "moderate",
            "boundary": "Web agents with PDDL against natural-language plans, 2026, abstract names no model. Three LLMs on four benchmarks including SWE-bench Verified, 2026 (ledger [31]). Only one of the two sources is on code",
            "role": "key",
            "sources": [
                {
                    "n": 127,
                    "title": "Why Do LLM-based Web Agents Fail? A Hierarchical Planning Perspective",
                    "url": "https://consensus.app/papers/details/049bd7870b5556aa974e6c194a653062/?utm_source=claude_desktop",
                    "authors": "Mohamed Aghzal et al.",
                    "year": 2026
                },
                {
                    "n": 31,
                    "title": "Do LLM Agents Execute the Plans They Declare? From Planning-Mode Declaration to Pattern-Specific Execution",
                    "url": "https://consensus.app/papers/details/efab981caf135010a0997fef5ad89b88/?utm_source=claude_desktop",
                    "authors": "S. Oota et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How much of the expert reasoning did the LLM cover?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-78",
            "claim": "LLM-written design rationale for an architecture decision covers most of what experts argue, recall 0.63 to 0.72, but most of what it says is not in the expert rationale, precision about 0.27; most of those extra arguments were helpful and 1.6 to 3.2 percent were misleading",
            "grade": "moderate",
            "boundary": "Five LLMs with zero-shot, chain-of-thought and agent strategies on 100 Stack Overflow and GitHub architecture problems, 2025. Expert rationale as ground truth",
            "role": "key",
            "sources": [
                {
                    "n": 94,
                    "title": "Using LLMs in Generating Design Rationale for Software Architecture Decisions",
                    "url": "https://consensus.app/papers/details/bf16e02639d2583e84ad188e1d6d284b/?utm_source=claude_desktop",
                    "authors": "Xi-Yu Zhou et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How much weight can the NFR F1 result carry?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-70",
            "claim": "Elicitation from an interview transcript alone under-covers non-functional requirements: adding an analogous system's artifacts and a softgoal graph raised NFR F1 from 37 to 67 percent for ChatGPT-5 and from 33 to 62 percent for DeepSeek-V3",
            "grade": "moderate",
            "boundary": "Four 2026 LLMs including Claude Sonnet 4.6, which reached full NFR recall; the baseline came from a 2025 ChatGPT-4 and DeepSeek-V3 study that found weak handling of ambiguity and categorization. Same research group, small case studies",
            "role": "key",
            "sources": [
                {
                    "n": 76,
                    "title": "Exploring Multiple Sources to Enhance LLM Effectiveness in Non-Functional Requirements Elicitation",
                    "url": "https://consensus.app/papers/details/b91112e421aa58ccb8924c549538494b/?utm_source=claude_desktop",
                    "authors": "Camila Almeida et al.",
                    "year": 2026
                },
                {
                    "n": 77,
                    "title": "From Elicitation Interviews to Software Requirements: Evaluating LLM Performance in Requirement Generation",
                    "url": "https://consensus.app/papers/details/315c068879df515593f5d535e2c3a84c/?utm_source=claude_desktop",
                    "authors": "Camila Almeida et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How often did agents keep to the plan they declared?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-32",
            "claim": "Agents often do not follow the plan they declare: only 22 to 45 percent of plan-then-act trajectories preserved the declared plan structure",
            "grade": "moderate",
            "boundary": "Three LLMs on four benchmarks, 2026. Executors that enforce the plan raised SWE-bench Verified success from 0.36 to 0.44. Periodic plan reminders reduced plan violations across 21,120 SWE-agent trajectories in 2026, a checkpoint during the run that agentic_coding keeps. In 2025 models, 18.5 percent of code was wrong although its chain of thought was correct",
            "role": "key",
            "sources": [
                {
                    "n": 31,
                    "title": "Do LLM Agents Execute the Plans They Declare? From Planning-Mode Declaration to Pattern-Specific Execution",
                    "url": "https://consensus.app/papers/details/efab981caf135010a0997fef5ad89b88/?utm_source=claude_desktop",
                    "authors": "S. Oota et al.",
                    "year": 2026
                },
                {
                    "n": 122,
                    "title": "From Plan to Action: How Well Do Agents Follow the Plan?",
                    "url": "https://consensus.app/papers/details/480e6527b97c5aa5b7345237943a9db0/?utm_source=claude_desktop",
                    "authors": "Shu-Yang Liu et al.",
                    "year": 2026
                },
                {
                    "n": 105,
                    "title": "Are They All Good? Evaluating the Quality of CoTs in LLM-Based Code Generation",
                    "url": "https://consensus.app/papers/details/7bf8ddbb30075b73994c4ee4c5034831/?utm_source=claude_desktop",
                    "authors": "Binquan Zhang et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "agent_specs",
            "claimId": "agent_specs-33",
            "claim": "Once an agent has written a plan, it will carry out that plan",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: most 2026 plan-then-act trajectories lost the declared plan structure, and GPT-4 produced executable plans in about 12 percent of planning-domain tasks in 2023. Across 5,851 real developer sessions in 2026, an agent's final self-report resembled its stated plan more as the execution diverged from it, so a summary that echoes the plan does not show that the agent followed it",
            "role": "distractor",
            "sources": [
                {
                    "n": 31,
                    "title": "Do LLM Agents Execute the Plans They Declare? From Planning-Mode Declaration to Pattern-Specific Execution",
                    "url": "https://consensus.app/papers/details/efab981caf135010a0997fef5ad89b88/?utm_source=claude_desktop",
                    "authors": "S. Oota et al.",
                    "year": 2026
                },
                {
                    "n": 32,
                    "title": "On the Planning Abilities of Large Language Models - A Critical Investigation",
                    "url": "https://consensus.app/papers/details/2e4dc83c789c51c490f49a51cd6fee90/?utm_source=claude_desktop",
                    "authors": "Karthik Valmeekam et al.",
                    "year": 2023
                },
                {
                    "n": 134,
                    "title": "Plans They Abandon, Reports They Author: The Narrative Layer of Autonomous Agents",
                    "url": "https://consensus.app/papers/details/850bd3a643be5cfcb030cbbe00ebd6c7/?utm_source=claude_desktop",
                    "authors": "Obada Kraishan et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How often did such patches meet design constraints?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-28",
            "claim": "Passing tests do not mean that a patch meets the project's design constraints: fewer than half of resolved issues fully satisfied them, and stating the constraints in the issue reduced violations without removing them",
            "grade": "moderate",
            "boundary": "495 issues and 1,787 validated constraints aligned with SWE-bench Verified and Pro, 2026 agents. Compliance was checked by an LLM-based verifier. A 2026 case study agrees: an architecture document substantially improved architectural conformance",
            "role": "key",
            "sources": [
                {
                    "n": 26,
                    "title": "Does Pass Rate Tell the Whole Story? Evaluating Design Constraint Compliance in LLM-based Issue Resolution",
                    "url": "https://consensus.app/papers/details/fe58156b37575f6abb07be9a21e187fa/?utm_source=claude_desktop",
                    "authors": "Kai Yu et al.",
                    "year": 2026
                },
                {
                    "n": 133,
                    "title": "Improving LLM-assisted code generation through the use of architectural documents and implementation plans.",
                    "url": "https://consensus.app/papers/details/4f1840106b085b4585b940f25e91c516/?utm_source=claude_desktop",
                    "authors": "Humberto Cervantes et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How often was code wrong despite correct reasoning?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-32",
            "claim": "Agents often do not follow the plan they declare: only 22 to 45 percent of plan-then-act trajectories preserved the declared plan structure",
            "grade": "moderate",
            "boundary": "Three LLMs on four benchmarks, 2026. Executors that enforce the plan raised SWE-bench Verified success from 0.36 to 0.44. Periodic plan reminders reduced plan violations across 21,120 SWE-agent trajectories in 2026, a checkpoint during the run that agentic_coding keeps. In 2025 models, 18.5 percent of code was wrong although its chain of thought was correct",
            "role": "key",
            "sources": [
                {
                    "n": 31,
                    "title": "Do LLM Agents Execute the Plans They Declare? From Planning-Mode Declaration to Pattern-Specific Execution",
                    "url": "https://consensus.app/papers/details/efab981caf135010a0997fef5ad89b88/?utm_source=claude_desktop",
                    "authors": "S. Oota et al.",
                    "year": 2026
                },
                {
                    "n": 122,
                    "title": "From Plan to Action: How Well Do Agents Follow the Plan?",
                    "url": "https://consensus.app/papers/details/480e6527b97c5aa5b7345237943a9db0/?utm_source=claude_desktop",
                    "authors": "Shu-Yang Liu et al.",
                    "year": 2026
                },
                {
                    "n": 105,
                    "title": "Are They All Good? Evaluating the Quality of CoTs in LLM-Based Code Generation",
                    "url": "https://consensus.app/papers/details/7bf8ddbb30075b73994c4ee4c5034831/?utm_source=claude_desktop",
                    "authors": "Binquan Zhang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How often were such TLA+ specifications semantically correct?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-73",
            "claim": "A general LLM translating natural-language requirements directly into a formal specification language is unreliable: across 30 LLMs, at most 8.6 percent of TLA+ specifications were semantically correct",
            "grade": "moderate",
            "boundary": "30 LLMs on 205 TLA+ specifications (2026); GPT-3.5 few-shot reached 2 percent on NL-to-CTL (2024); the best CTL method reached 47.6 percent strict accuracy, with errors in quantifiers and multi-clause scoping (2026). A 2026 study of six LLMs on 15 requirements found practically useful NL-to-LTL performance, so the gap is smaller for simpler logics",
            "role": "key",
            "sources": [
                {
                    "n": 83,
                    "title": "Can LLMs Write Correct TLA+ Specifications? Evaluating Natural-Language-to-TLA+ Generation",
                    "url": "https://consensus.app/papers/details/c52b074c501156879a23c02c55cfb2a1/?utm_source=claude_desktop",
                    "authors": "Arslan Bisharat et al.",
                    "year": 2026
                },
                {
                    "n": 84,
                    "title": "NL2CTL: Automatic Generation of Formal Requirements Specifications via Large Language Models",
                    "url": "https://consensus.app/papers/details/b6b9a85ca5cc541ca305211a134184fd/?utm_source=claude_desktop",
                    "authors": "Mengyan Zhao et al.",
                    "year": 2024
                },
                {
                    "n": 85,
                    "title": "Automatic translation of natural language requirements into CTL specifications using Large Language Models: A multi-approach evaluation",
                    "url": "https://consensus.app/papers/details/9eeeee8fda24544ebeed7119243412ca/?utm_source=claude_desktop",
                    "authors": "Rim Zrelli et al.",
                    "year": 2026
                },
                {
                    "n": 86,
                    "title": "Automatic Translation of Unstructured Requirements into Linear Temporal Logic through Large Language Models",
                    "url": "https://consensus.app/papers/details/8147f3e79be151a498af105ac1ecef0c/?utm_source=claude_desktop",
                    "authors": "Alexandra Newcomb et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agent_specs",
            "claimId": "agent_specs-26",
            "claim": "An agent can be trusted to write the specification it then builds to",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: an agent-written specification gave Claude Opus 4.8 no gain in 2026, the best 2026 model passed a fifth of repository-level specification tasks, and model-written formal specifications omitted assumptions. A 2026 study of 30 LLMs concludes that they do not produce reliable TLA+ specifications without expert oversight",
            "role": "distractor",
            "sources": [
                {
                    "n": 24,
                    "title": "SWE-Proof: Can Language Models Resolve Real-World Issues with Machine-Checked Proofs?",
                    "url": "https://consensus.app/papers/details/e3ee911f6169512083d3e7481f52858b/?utm_source=claude_desktop",
                    "authors": "George Ma et al.",
                    "year": 2026
                },
                {
                    "n": 22,
                    "title": "CodeSpecBench: Benchmarking LLMs for Executable Behavioral Specification Generation",
                    "url": "https://consensus.app/papers/details/7ca6112daf0f58718bdef3bbb25f1ea1/?utm_source=claude_desktop",
                    "authors": "Zaoyu Chen et al.",
                    "year": 2026
                },
                {
                    "n": 23,
                    "title": "Verus-SpecGym: An Agentic Environment for Evaluating Specification Autoformalization",
                    "url": "https://consensus.app/papers/details/6c07c3f6cb0a5d5facefa44c44480226/?utm_source=claude_desktop",
                    "authors": "Anmol Agarwal et al.",
                    "year": 2026
                },
                {
                    "n": 83,
                    "title": "Can LLMs Write Correct TLA+ Specifications? Evaluating Natural-Language-to-TLA+ Generation",
                    "url": "https://consensus.app/papers/details/c52b074c501156879a23c02c55cfb2a1/?utm_source=claude_desktop",
                    "authors": "Arslan Bisharat et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How should you treat the header findings for your model?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-07",
            "claim": "The structure of an issue alone changes agent success: flattening its lists or removing its section headers reduced solve rates with no content removed",
            "grade": "moderate",
            "boundary": "The same 2026 ablations as `-05`, on two open models",
            "role": "key",
            "sources": [
                {
                    "n": 3,
                    "title": "What Makes a Good Bug Report for an AI Agent?",
                    "url": "https://consensus.app/papers/details/81dd0cc3538f5850a4cad475aff2bcae/?utm_source=claude_desktop",
                    "authors": "Lara Khatib et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How strong is the evidence behind the checklist mandate?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-88",
            "claim": "Closing the gaps before the run beats leaving the model to ask: a checklist-completed prompt outscored a clarifying-question prompt and used fewer tokens, and gating generation on completeness cut critical omissions",
            "grade": "moderate",
            "boundary": "ChatGPT, Claude and Grok on four task types including coding, rubric-scored, 2026: 7.50 of 8 for the checklist, 6.67 for clarifying questions, 5.67 raw. 100 deliberately ambiguous prompts in security-critical domains, 2026, against adaptive clarification without a gate. The model is not named. Both are small studies",
            "role": "key",
            "sources": [
                {
                    "n": 113,
                    "title": "Less Back-and-Forth: A Comparative Study of Structured Prompting",
                    "url": "https://consensus.app/papers/details/cfc87fa5a2fb5cef93e5cf0a5d8c3fe1/?utm_source=claude_desktop",
                    "authors": "Saurav Ghosh et al.",
                    "year": 2026
                },
                {
                    "n": 104,
                    "title": "Requirements Sufficiency Gating for LLM-Assisted Automation: When Should Generation Proceed?",
                    "url": "https://consensus.app/papers/details/4fe758dee97252509b68af3252dfb8f6/?utm_source=claude_desktop",
                    "authors": "Mohammadamin Madani et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How strong is the pseudocode evidence for that vendor claim?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-01",
            "claim": "A fine-grained, structured pseudocode specification makes generated code more stable and higher in quality than a natural-language specification of the same project",
            "grade": "moderate",
            "boundary": "GPT-5, DeepSeek-V3.1 and Qwen-3.7 on five medium-sized projects in several languages, 2026. One study",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "From Vibe to Spec: An Empirical Study to Demystify Specifications in Code Generation",
                    "url": "https://consensus.app/papers/details/cbc86cb97d41518fbfad35e7ed264902/?utm_source=claude_desktop",
                    "authors": "Rui-Rui He et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How useful was LLM translation into LTL?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-73",
            "claim": "A general LLM translating natural-language requirements directly into a formal specification language is unreliable: across 30 LLMs, at most 8.6 percent of TLA+ specifications were semantically correct",
            "grade": "moderate",
            "boundary": "30 LLMs on 205 TLA+ specifications (2026); GPT-3.5 few-shot reached 2 percent on NL-to-CTL (2024); the best CTL method reached 47.6 percent strict accuracy, with errors in quantifiers and multi-clause scoping (2026). A 2026 study of six LLMs on 15 requirements found practically useful NL-to-LTL performance, so the gap is smaller for simpler logics",
            "role": "key",
            "sources": [
                {
                    "n": 83,
                    "title": "Can LLMs Write Correct TLA+ Specifications? Evaluating Natural-Language-to-TLA+ Generation",
                    "url": "https://consensus.app/papers/details/c52b074c501156879a23c02c55cfb2a1/?utm_source=claude_desktop",
                    "authors": "Arslan Bisharat et al.",
                    "year": 2026
                },
                {
                    "n": 84,
                    "title": "NL2CTL: Automatic Generation of Formal Requirements Specifications via Large Language Models",
                    "url": "https://consensus.app/papers/details/b6b9a85ca5cc541ca305211a134184fd/?utm_source=claude_desktop",
                    "authors": "Mengyan Zhao et al.",
                    "year": 2024
                },
                {
                    "n": 85,
                    "title": "Automatic translation of natural language requirements into CTL specifications using Large Language Models: A multi-approach evaluation",
                    "url": "https://consensus.app/papers/details/9eeeee8fda24544ebeed7119243412ca/?utm_source=claude_desktop",
                    "authors": "Rim Zrelli et al.",
                    "year": 2026
                },
                {
                    "n": 86,
                    "title": "Automatic Translation of Unstructured Requirements into Linear Temporal Logic through Large Language Models",
                    "url": "https://consensus.app/papers/details/8147f3e79be151a498af105ac1ecef0c/?utm_source=claude_desktop",
                    "authors": "Alexandra Newcomb et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How was postcondition completeness measured?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-76",
            "claim": "Model-written postconditions are more often correct than complete: they hold on correct code but miss many defective implementations, and the gap grows with repository dependencies and method complexity",
            "grade": "moderate",
            "boundary": "Five 2026 LLMs on 420 Python and Java tasks from 121 projects, completeness measured by defect discrimination; 2023 GPT-4-era nl2postcond found postconditions generally correct and able to discriminate some incorrect code. Bounds `agent_specs-25`. A 2026 Lean study built a specification that scored 100 percent on positive test recall and negative test rejection while accepting 0 percent of required inputs, so a postcondition check can pass on an unusable input contract",
            "role": "key",
            "sources": [
                {
                    "n": 91,
                    "title": "POSTCONDBENCH: Benchmarking Correctness and Completeness in Formal Postcondition Inference",
                    "url": "https://consensus.app/papers/details/37b398d1b32859bdb7ceac0f52ee07d7/?utm_source=claude_desktop",
                    "authors": "Gehao Zhang et al.",
                    "year": 2026
                },
                {
                    "n": 92,
                    "title": "Can Large Language Models Transform Natural Language Intent into Formal Method Postconditions?",
                    "url": "https://consensus.app/papers/details/cdd474b9f47a5d65897635d492ac5b3f/?utm_source=claude_desktop",
                    "authors": "Madeline Endres et al.",
                    "year": 2023
                },
                {
                    "n": 159,
                    "title": "Beyond Type-checking: Towards Holistic Evaluation of Formal Specification Generation",
                    "url": "https://consensus.app/papers/details/7de5d9cad6815b4eab56bc8647b43a83/?utm_source=claude_desktop",
                    "authors": "Srijith Nair et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How well did model confidence separate right from wrong verdicts?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-54",
            "claim": "Models notice drift far better when the document changes than when the code changes: documentation faults were detected at 67 to 94 percent, but detection fell by 21 to 43 points when only the implementation changed and the documentation stayed intact",
            "grade": "moderate",
            "boundary": "Seven unnamed LLMs, 22,339 responses on 456 Java method bundles with injected faults, 2026. Confidence did not separate correct from incorrect judgments for six of seven models",
            "role": "key",
            "sources": [
                {
                    "n": 51,
                    "title": "Measuring LLM Trust Allocation Across Conflicting Software Artifacts",
                    "url": "https://consensus.app/papers/details/fff86f9f115055adb404062e1441f4f5/?utm_source=claude_desktop",
                    "authors": "Noshin Ulfat et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "On live ambiguous tickets, what do they mostly do?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-14",
            "claim": "Coding agents struggle to tell a well-specified task from an underspecified one, and recover only a fraction of their full-information performance when they must decide whether to ask",
            "grade": "strong",
            "boundary": "Four independent studies: proprietary and open models on an underspecified SWE-bench Verified (2025), frontier models on human-validated blockers (2026), six 2026 models on ambiguous requirements, and 2026 models that recognize ambiguity when asked to judge it but rarely act on it. Agents' own pre-run self-assessments only weakly tracked the loss when key cues were removed from SWE-bench issues in 2026, and across eleven 2026 agents including GPT-5-Coder strong coders lacked clarification skill",
            "role": "key",
            "sources": [
                {
                    "n": 12,
                    "title": "Ambig-SWE: Interactive Agents to Overcome Underspecificity in Software Engineering",
                    "url": "https://consensus.app/papers/details/d34649283afa5d0294e3c3ca91c672cd/?utm_source=claude_desktop",
                    "authors": "S. Vijayvargiya et al.",
                    "year": 2025
                },
                {
                    "n": 13,
                    "title": "HiL-Bench (Human-in-Loop Benchmark): Do Agents Know When to Ask for Help?",
                    "url": "https://consensus.app/papers/details/8a8ffd42b1515530a0e0ceb77176958b/?utm_source=claude_desktop",
                    "authors": "T. Trinh et al.",
                    "year": 2026
                },
                {
                    "n": 14,
                    "title": "Knowing but Not Showing: LLMs Recognize Ambiguity but Rarely Ask Clarifying Questions",
                    "url": "https://consensus.app/papers/details/58689a77e318566ebbe5b132a831e098/?utm_source=claude_desktop",
                    "authors": "Jinyan Su et al.",
                    "year": 2026
                },
                {
                    "n": 15,
                    "title": "ClarifyCodeBench: Evaluating LLMs on Clarifying Ambiguous Requirements for Code Generation",
                    "url": "https://consensus.app/papers/details/e3039172f33d5f7ab4b327b9a6e9b52a/?utm_source=claude_desktop",
                    "authors": "Zheng Fang et al.",
                    "year": 2026
                },
                {
                    "n": 116,
                    "title": "Confidence vs. Competence: Misalignment in Judgment and Performance for Agentic Software Repair",
                    "url": "https://consensus.app/papers/details/1a8c6448a6535cabbef473cccfdbe230/?utm_source=claude_desktop",
                    "authors": "Mingyue Yuan et al.",
                    "year": 2026
                },
                {
                    "n": 115,
                    "title": "ClarEval: A Benchmark for Evaluating Clarification Skills of Code Agents under Ambiguous Instructions",
                    "url": "https://consensus.app/papers/details/f936e4ac790c53a1a57b93f85fbfbd4e/?utm_source=claude_desktop",
                    "authors": "Jia-Lin Li et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agent_specs",
            "claimId": "agent_specs-21",
            "claim": "A capable coding agent will ask when the task is unclear",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: 2024 code models wrote code in over 60 percent of ambiguous cases, 2025 and 2026 agents could not separate clear from underspecified tasks, and 2026 models that recognized ambiguity still answered directly. Retrieved context widens the gap between recognizing ambiguity and asking, because 2026 models answer directly even more often",
            "role": "distractor",
            "sources": [
                {
                    "n": 16,
                    "title": "HumanEvalComm: Benchmarking the Communication Competence of Code Generation for LLMs and LLM Agents",
                    "url": "https://consensus.app/papers/details/b20bdec349e354e5a992214ab58a8022/?utm_source=claude_desktop",
                    "authors": "J. Wu et al.",
                    "year": 2024
                },
                {
                    "n": 14,
                    "title": "Knowing but Not Showing: LLMs Recognize Ambiguity but Rarely Ask Clarifying Questions",
                    "url": "https://consensus.app/papers/details/58689a77e318566ebbe5b132a831e098/?utm_source=claude_desktop",
                    "authors": "Jinyan Su et al.",
                    "year": 2026
                },
                {
                    "n": 12,
                    "title": "Ambig-SWE: Interactive Agents to Overcome Underspecificity in Software Engineering",
                    "url": "https://consensus.app/papers/details/d34649283afa5d0294e3c3ca91c672cd/?utm_source=claude_desktop",
                    "authors": "S. Vijayvargiya et al.",
                    "year": 2025
                },
                {
                    "n": 13,
                    "title": "HiL-Bench (Human-in-Loop Benchmark): Do Agents Know When to Ask for Help?",
                    "url": "https://consensus.app/papers/details/8a8ffd42b1515530a0e0ceb77176958b/?utm_source=claude_desktop",
                    "authors": "T. Trinh et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What became the bottleneck as those codebases grew?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-47",
            "claim": "Given an authoritative standard and a fixed API scaffold, frontier agents built systems of 1,000 to 10,000 lines, but success fell sharply on the most specification-intensive tasks",
            "grade": "moderate",
            "boundary": "gpt-5.3-codex solved 19 of 22 and claude-opus-4.6 15 of 22 MoonBit tasks, 2026. Code reading, not writing, became the bottleneck as codebases grew",
            "role": "key",
            "sources": [
                {
                    "n": 47,
                    "title": "SWE-AGI: Benchmarking Specification-Driven Software Construction with MoonBit in the Era of Autonomous Agents",
                    "url": "https://consensus.app/papers/details/ece19869b8205273a97ebc764375f839/?utm_source=claude_desktop",
                    "authors": "Zhirui Zhang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What best predicted robustness to the description defects?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-81",
            "claim": "The kind of gap matters more than the size of the model: of three task-description defects, under-specification did the most damage, and the defect type predicted robustness better than model capacity",
            "grade": "moderate",
            "boundary": "2026, three benchmarks. The robustness models are not named in the abstract. In a 2025 mutation study of HumanEval and MBPP, models of several sizes lost accuracy even from minor flaws, and contradictory descriptions gave many logical errors. Larger models resisted better there, so model size is not irrelevant",
            "role": "key",
            "sources": [
                {
                    "n": 100,
                    "title": "Defective Task Descriptions in LLM-Based Code Generation: Detection and Analysis",
                    "url": "https://consensus.app/papers/details/e1deb8fdedfe54c69ae2c61334463b8b/?utm_source=claude_desktop",
                    "authors": "Amal Akli et al.",
                    "year": 2026
                },
                {
                    "n": 99,
                    "title": "When Prompts Go Wrong: Evaluating Code Model Robustness to Ambiguous, Contradictory, and Incomplete Task Descriptions",
                    "url": "https://consensus.app/papers/details/5256fcd36a57575a9261952ae12b84a7/?utm_source=claude_desktop",
                    "authors": "Maya Larbi et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What came with the LLM checker's higher recall?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-66",
            "claim": "On individual user stories, an LLM checker out-recalls a rule-based checker but raises more false positives, so neither suffices alone",
            "grade": "moderate",
            "boundary": "GPT-5-mini recall 0.81 against AQUSA's best precision 0.61 on 182 industrial stories, with GPT-5 hallucinating and GPT-4 under-detecting (2026); DeepSeek recall 0.87 against AQUSA precision 0.87 on 15 stories (2025); LLM feedback on elicitation interview scripts was broad but over-inclusive against human reviewers (2026)",
            "role": "key",
            "sources": [
                {
                    "n": 69,
                    "title": "Evaluating the Quality of User Stories: An Extended Comparative Study of Multiple LLMs and Rule-Based Tools",
                    "url": "https://consensus.app/papers/details/1980fd842f3b517ebd00e88a392ce97f/?utm_source=claude_desktop",
                    "authors": "Izabella Silva et al.",
                    "year": 2026
                },
                {
                    "n": 70,
                    "title": "Evaluating the Quality of User Stories: A Comparative Study of Large Language Models and Rule-Based Tool",
                    "url": "https://consensus.app/papers/details/a8d8a2b662f5548ca379056936dc2d86/?utm_source=claude_desktop",
                    "authors": "M. Perkusich et al.",
                    "year": 2025
                },
                {
                    "n": 71,
                    "title": "Debugging Requirements Interview Scripts: A Framework for Quality Assessment",
                    "url": "https://consensus.app/papers/details/12e4b990c6745fcd9b4b7f791aca046f/?utm_source=claude_desktop",
                    "authors": "Aref El-Maarawi Tefur et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What can short realistic requests do to model rankings?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-124",
            "claim": "Realistic user requests, which are short and omit most issue fields, cut resolution by 6.4 points on average against the curated benchmark issue and can reorder models. Of the fields, the desired behavior and the motivation carried the effect, while environment information and reproduction steps added tokens without measurable benefit",
            "grade": "moderate",
            "boundary": "Seven unnamed contemporary LLMs, 381 task families from SWE-bench Verified and Pro, 2026 preprint. 88 percent of real prompts carried only a problem statement, against 7 percent of benchmark problems. Linguistic style (casual against formal) had only small, model-dependent effects. Distinct from `agent_specs-05` to `-07`: this row keys which fields a real request leaves out and what that costs. One study",
            "role": "key",
            "sources": [
                {
                    "n": 161,
                    "title": "RealSWE: A Compositional Evaluation of Coding Agents under Realistic User Requests",
                    "url": "https://consensus.app/papers/details/15f14eb4f55353639827f5f5883e5abd/?utm_source=claude_desktop",
                    "authors": "Gyuhyeong Kim et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What can stand in for the full repository?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-31",
            "claim": "A plan grounded in the repository's real symbols used under 5 percent of a 128K context window and matched GPT-4o given the whole repository in context",
            "grade": "moderate",
            "boundary": "GPT-4o and Qwen 2.5 Coder 32B and 72B on LongCodeArena, 2025. `context_retrieval` keeps how an agent finds context; this claim measures the plan as the hand-off",
            "role": "key",
            "sources": [
                {
                    "n": 30,
                    "title": "MutaGReP: Execution-Free Repository-Grounded Plan Search for Code-Use",
                    "url": "https://consensus.app/papers/details/2d5b2daf001d508bab21f9a09e74da83/?utm_source=claude_desktop",
                    "authors": "Zaid Khan et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What can the extra early phases do?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-97",
            "claim": "More plan steps are not better. Extra task-relevant phases inserted early in the plan can lower performance, mainly when they do not match the model's own problem-solving strategy",
            "grade": "moderate",
            "boundary": "The same 2026 study as agent_specs-96. The abstract gives the direction, not the size. The effect depends on the model",
            "role": "key",
            "sources": [
                {
                    "n": 122,
                    "title": "From Plan to Action: How Well Do Agents Follow the Plan?",
                    "url": "https://consensus.app/papers/details/480e6527b97c5aa5b7345237943a9db0/?utm_source=claude_desktop",
                    "authors": "Shu-Yang Liu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What can the model-choice security finding support?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-108",
            "claim": "For the security of generated code, the choice of model matters more than the security guidance written into the task",
            "grade": "moderate",
            "boundary": "Several commercial LLMs, top common weaknesses, 2025 (IEEE TETCI). Guidance still reduced vulnerabilities, but the model had the largest effect. One study. Key the direction, not a size. Consistent with the 2026 finding in agent_specs-105 that the effect of security prompting varied by model and language",
            "role": "key",
            "sources": [
                {
                    "n": 144,
                    "title": "Balancing Security and Correctness in Code Generation: An Empirical Study on Commercial Large Language Models",
                    "url": "https://consensus.app/papers/details/f71c6208e584578297bd81604ca8c61e/?utm_source=claude_desktop",
                    "authors": "Gavin Black et al.",
                    "year": 2025
                },
                {
                    "n": 136,
                    "title": "An Empirical Evaluation of LLM-Generated Code Security Across Prompting Methods",
                    "url": "https://consensus.app/papers/details/a0cc52e20e21577eb94ede2c8a652f24/?utm_source=claude_desktop",
                    "authors": "Mohammed F. Kharma et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What caveat applies to all four repository planning studies?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-98",
            "claim": "For generation of a whole repository, an explicit multi-level plan beats free-form planning and unplanned agents. The plan goes from capabilities to files to functions, as a graph or an architecture tree. The gains are large: plus 27.3 points of coverage and 35.8 points of test accuracy over Claude Code, and about ten times the passed tests of baselines",
            "grade": "strong",
            "boundary": "Four independent groups: RPG/ZeroRepo against Claude Code (2025), ProjectGen with a semantic architecture tree, 57 percent over baselines on DevBench (2025), Repo0 with GPT-5 mini and DeepSeek V3.2, up to 20.08 coverage and 29.74 pass-rate points over RPG (2026), and CodeSpec with DeepSeek-V4-Pro above Claude Code on FeatureBench (2026). Each one is an author-built framework against baselines, the same caveat as `agent_specs-09`. Seam: `agent_specs-30` keeps edits to an existing repository",
            "role": "key",
            "sources": [
                {
                    "n": 123,
                    "title": "RPG: A Repository Planning Graph for Unified and Scalable Codebase Generation",
                    "url": "https://consensus.app/papers/details/83f128fba6745414a95b80b9a81481a8/?utm_source=claude_desktop",
                    "authors": "Jane Luo et al.",
                    "year": 2025
                },
                {
                    "n": 124,
                    "title": "Towards Realistic Project-Level Code Generation via Multi-Agent Collaboration and Semantic Architecture Modeling",
                    "url": "https://consensus.app/papers/details/db7431cd88be5fd38178fcd26976e522/?utm_source=claude_desktop",
                    "authors": "Qianhui Zhao et al.",
                    "year": 2025
                },
                {
                    "n": 125,
                    "title": "Repo0: Design-Driven Zero-to-All Code Generation",
                    "url": "https://consensus.app/papers/details/d907802120a952fa82cec4cb6f30c002/?utm_source=claude_desktop",
                    "authors": "Si-Lin Chen et al.",
                    "year": 2026
                },
                {
                    "n": 126,
                    "title": "CodeSpec: Dual Executable Specifications for Agentic Long-Horizon Feature Development",
                    "url": "https://consensus.app/papers/details/70acc5a6e4d25624abac714608982052/?utm_source=claude_desktop",
                    "authors": "Peiding Wang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What caveat applies to the mitigation guidance results?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-106",
            "claim": "Security guidance that is specific to the task and says how to avoid the weakness reduces vulnerabilities substantially, where a generic security reminder does not",
            "grade": "moderate",
            "boundary": "Task-specific CWE mitigation guidance cut security findings by 57.6 percent, and by 94.5 percent on LLMSecEval, with gpt-5, claude-4.5 and gemini-2.5 (2026). The same group's CWE-labelled prompt without mitigation steps gave no significant gain (agent_specs-105). Directive hints that explain how the weakness arises in this task and how to avoid it beat less directive ones on proprietary and open models (2025). Task-specific CWE and CodeQL guidelines matched self-critique at fewer tokens (2025), and CWE-matched guidelines cut vulnerabilities by at least 14 percent without breaking business logic on 7 LLMs (2025). Each method is author-built against its own baselines",
            "role": "key",
            "sources": [
                {
                    "n": 138,
                    "title": "Enhancing Reliability in LLM-Based Secure Code Generation",
                    "url": "https://consensus.app/papers/details/da61ea73084c5617a6886ec7dfe924d6/?utm_source=claude_desktop",
                    "authors": "Mohammed F. Kharma et al.",
                    "year": 2026
                },
                {
                    "n": 139,
                    "title": "Guiding AI to Fix Its Own Flaws: An Empirical Study on LLM-Driven Secure Code Generation",
                    "url": "https://consensus.app/papers/details/882d7fb05d485c67bdddd6dd239230ea/?utm_source=claude_desktop",
                    "authors": "Hao Yan et al.",
                    "year": 2025
                },
                {
                    "n": 140,
                    "title": "Retrieve, Refine, or Both? Using Task-Specific Guidelines for Secure Python Code Generation",
                    "url": "https://consensus.app/papers/details/3d1091c6c64f5b818e7b9fabd42fbda1/?utm_source=claude_desktop",
                    "authors": "Catherine Tony et al.",
                    "year": 2025
                },
                {
                    "n": 141,
                    "title": "Towards Secure Code Generation With LLMs: A Study on Common Weakness Enumeration",
                    "url": "https://consensus.app/papers/details/4cf33e15737c56df9b9647e472bf96d3/?utm_source=claude_desktop",
                    "authors": "Jian-Guo Zhao et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What cheaper option matched full repository context?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-31",
            "claim": "A plan grounded in the repository's real symbols used under 5 percent of a 128K context window and matched GPT-4o given the whole repository in context",
            "grade": "moderate",
            "boundary": "GPT-4o and Qwen 2.5 Coder 32B and 72B on LongCodeArena, 2025. `context_retrieval` keeps how an agent finds context; this claim measures the plan as the hand-off",
            "role": "key",
            "sources": [
                {
                    "n": 30,
                    "title": "MutaGReP: Execution-Free Repository-Grounded Plan Search for Code-Use",
                    "url": "https://consensus.app/papers/details/2d5b2daf001d508bab21f9a09e74da83/?utm_source=claude_desktop",
                    "authors": "Zaid Khan et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What design limit weakens that format study's evidence?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-49",
            "claim": "The weaker the model, the more the format of a fixed architecture specification matters: on the strongest models format barely changed quality, while on weaker models code-proximate formats such as OpenAPI and TypeScript contracts recovered most of the capability gap",
            "grade": "moderate",
            "boundary": "Six models from Anthropic, OpenAI and Google, including Sonnet 4.6, GPT-5 and Gemini Flash, 90 multi-turn trials, five informationally equivalent formats, 2026. Quality spread 0.17 to 0.92 on the strongest models against 0.83 to 2.42 on weaker ones. TypeScript contracts raised API route coverage for the weakest model from 33 to 100 percent. One non-randomized study. Seam: format alone is Spec Content & Structure; this row keys the model-by-spec interaction. A 2026 case study agrees that a structured architecture input changes the result, without testing the model-by-format interaction. A 2026 function-level study with one model found that prose against JSON for the same content changed correctness negligibly",
            "role": "key",
            "sources": [
                {
                    "n": 48,
                    "title": "Architecture as Capability Equalizer for Coding Agents",
                    "url": "https://consensus.app/papers/details/4e00e2fb8c165b6a9048bd2786f838d2/?utm_source=claude_desktop",
                    "authors": "A. Canedo",
                    "year": 2026
                },
                {
                    "n": 133,
                    "title": "Improving LLM-assisted code generation through the use of architectural documents and implementation plans.",
                    "url": "https://consensus.app/papers/details/4f1840106b085b4585b940f25e91c516/?utm_source=claude_desktop",
                    "authors": "Humberto Cervantes et al.",
                    "year": 2026
                },
                {
                    "n": 163,
                    "title": "Does ISO-Grounded NFR Specification Improve LLM Code Generation? A Comparison of Rich and Structured Interventions against a Natural-Language Baseline",
                    "url": "https://consensus.app/papers/details/6ea5d0984df75ebfbe314b2fdcd7f8af/?utm_source=claude_desktop",
                    "authors": "J. Pereira and V. Garcia",
                    "year": 2026
                }
            ]
        }
    ],
    "What detection rate did per-line requirement citations enable?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-13",
            "claim": "Requiring a requirement citation on each generated line trades determinism for verifiability: it enabled automated detection of hallucinated code at 86.4 and 88.0 percent, against 0 percent without it, and it lowered output determinism",
            "grade": "moderate",
            "boundary": "Claude Sonnet 4.6 and GLM-5-turbo, 840 implementations, pre-registered, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "Citation Discipline in Spec-Driven Development: A Cross-Model Empirical Study of Output Determinism and Automated Hallucination Detection in LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/3a161926901452d0bf763378b0eab86d/?utm_source=claude_desktop",
                    "authors": "Subham Panda",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a benchmark with hidden missing details reveal?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-14",
            "claim": "Coding agents struggle to tell a well-specified task from an underspecified one, and recover only a fraction of their full-information performance when they must decide whether to ask",
            "grade": "strong",
            "boundary": "Four independent studies: proprietary and open models on an underspecified SWE-bench Verified (2025), frontier models on human-validated blockers (2026), six 2026 models on ambiguous requirements, and 2026 models that recognize ambiguity when asked to judge it but rarely act on it. Agents' own pre-run self-assessments only weakly tracked the loss when key cues were removed from SWE-bench issues in 2026, and across eleven 2026 agents including GPT-5-Coder strong coders lacked clarification skill",
            "role": "key",
            "sources": [
                {
                    "n": 12,
                    "title": "Ambig-SWE: Interactive Agents to Overcome Underspecificity in Software Engineering",
                    "url": "https://consensus.app/papers/details/d34649283afa5d0294e3c3ca91c672cd/?utm_source=claude_desktop",
                    "authors": "S. Vijayvargiya et al.",
                    "year": 2025
                },
                {
                    "n": 13,
                    "title": "HiL-Bench (Human-in-Loop Benchmark): Do Agents Know When to Ask for Help?",
                    "url": "https://consensus.app/papers/details/8a8ffd42b1515530a0e0ceb77176958b/?utm_source=claude_desktop",
                    "authors": "T. Trinh et al.",
                    "year": 2026
                },
                {
                    "n": 14,
                    "title": "Knowing but Not Showing: LLMs Recognize Ambiguity but Rarely Ask Clarifying Questions",
                    "url": "https://consensus.app/papers/details/58689a77e318566ebbe5b132a831e098/?utm_source=claude_desktop",
                    "authors": "Jinyan Su et al.",
                    "year": 2026
                },
                {
                    "n": 15,
                    "title": "ClarifyCodeBench: Evaluating LLMs on Clarifying Ambiguous Requirements for Code Generation",
                    "url": "https://consensus.app/papers/details/e3039172f33d5f7ab4b327b9a6e9b52a/?utm_source=claude_desktop",
                    "authors": "Zheng Fang et al.",
                    "year": 2026
                },
                {
                    "n": 116,
                    "title": "Confidence vs. Competence: Misalignment in Judgment and Performance for Agentic Software Repair",
                    "url": "https://consensus.app/papers/details/1a8c6448a6535cabbef473cccfdbe230/?utm_source=claude_desktop",
                    "authors": "Mingyue Yuan et al.",
                    "year": 2026
                },
                {
                    "n": 115,
                    "title": "ClarEval: A Benchmark for Evaluating Clarification Skills of Code Agents under Ambiguous Instructions",
                    "url": "https://consensus.app/papers/details/f936e4ac790c53a1a57b93f85fbfbd4e/?utm_source=claude_desktop",
                    "authors": "Jia-Lin Li et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a study find this did to resolved issues?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-40",
            "claim": "Instructing an agent to write more or fewer of its own tests did not change how many issues it resolved, and resolved and unresolved tasks showed similar test-writing rates",
            "grade": "moderate",
            "boundary": "Six strong LLMs including GPT-5.2 on SWE-bench Verified, with a prompt intervention on four, 2026. Agent tests were mostly print statements, not assertions",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "Rethinking the Value of Agent-Generated Tests for LLM-Based Software Engineering Agents",
                    "url": "https://consensus.app/papers/details/03e5282b536e599aa1735e146d68ac12/?utm_source=claude_desktop",
                    "authors": "Zhi Chen et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agent_specs",
            "claimId": "agent_specs-41",
            "claim": "Telling the agent to write its own tests makes it resolve more tasks",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: a 2026 prompt intervention that raised or cut agent test writing did not change final outcomes, and GPT-5.2 wrote almost no tests while matching top agents. An enforced test-first loop with refinement does help (2026), so the folklore holds against an instruction to write tests, not against a test-first structure. A 2026 study found TDD instructions alone raised regressions",
            "role": "distractor",
            "sources": [
                {
                    "n": 40,
                    "title": "Rethinking the Value of Agent-Generated Tests for LLM-Based Software Engineering Agents",
                    "url": "https://consensus.app/papers/details/03e5282b536e599aa1735e146d68ac12/?utm_source=claude_desktop",
                    "authors": "Zhi Chen et al.",
                    "year": 2026
                },
                {
                    "n": 150,
                    "title": "TDD-Agent: Test-Driven Reasoning for Code Generation",
                    "url": "https://consensus.app/papers/details/dab39889f9ee5e9bbddf580b1351b32f/?utm_source=claude_desktop",
                    "authors": "Hong Yu et al.",
                    "year": 2026
                },
                {
                    "n": 158,
                    "title": "TDAD: Test-Driven Agentic Development - Reducing Code Regressions in AI Coding Agents via Graph-Based Impact Analysis",
                    "url": "https://consensus.app/papers/details/9a6376b4610e5eb8862bd29928c1be90/?utm_source=claude_desktop",
                    "authors": "Pepe Alonso et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did access to the candidate source add?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-121",
            "claim": "A fixed set of tests generated once lets the agent leave behavior unimplemented: regenerating tests against each committed candidate from a human-written behavioral contract ended with lower failure rates than tests generated once by the same model",
            "grade": "moderate",
            "boundary": "GTDD, 2026, one paired experiment on a stateful key-value store. The model is not named. Giving the tester the candidate's source added no detectable benefit. Small; the size is not in the abstract. Seam: `agentic_coding-44` keeps the visible-to-held-out gap",
            "role": "key",
            "sources": [
                {
                    "n": 157,
                    "title": "GTDD: Generative Test-Driven Development for AI Coding Agents with Adversarial Testing",
                    "url": "https://consensus.app/papers/details/a7d6af27c75c53a9a60eaf4f1f0e3945/?utm_source=claude_desktop",
                    "authors": "Masahiro Kato",
                    "year": 2026
                }
            ]
        }
    ],
    "What did adding a plain-language task description change?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-116",
            "claim": "Given a formal specification, adding a natural-language description of the same task did not significantly improve verified code generation",
            "grade": "moderate",
            "boundary": "Off-the-shelf LLMs, not named in the abstract, on 12,504 formal specifications in Dafny, Verus/Rust and Lean, 2025. Success depended mostly on the language: 82 percent in Dafny, 44 percent in Verus, 27 percent in Lean. One benchmark, preprint",
            "role": "key",
            "sources": [
                {
                    "n": 152,
                    "title": "A benchmark for vericoding: formally verified program synthesis",
                    "url": "https://consensus.app/papers/details/4646a4fc79985a5b93c82c9cb08dafdb/?utm_source=claude_desktop",
                    "authors": "Sergiu Bursuc et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did an enforced test-first loop show on RepoEval?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-114",
            "claim": "Making the model write executable tests before the implementation, then refine code and tests together on execution feedback, beat reasoning-only prompting on LiveCodeBench and retrieval and agent baselines on RepoEval",
            "grade": "moderate",
            "boundary": "TDD-Agent, 2026. The abstract gives the direction, not the size, and names no model. The refinement also raised the tests' coverage and mutation scores. Bounds folklore `agent_specs-41`: an enforced test-first structure helps where an instruction to write more tests did not",
            "role": "key",
            "sources": [
                {
                    "n": 150,
                    "title": "TDD-Agent: Test-Driven Reasoning for Code Generation",
                    "url": "https://consensus.app/papers/details/dab39889f9ee5e9bbddf580b1351b32f/?utm_source=claude_desktop",
                    "authors": "Hong Yu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did compact constraint headers do to compliance?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-127",
            "claim": "Whether an agent obeys a stated engineering constraint depends on the constraint, not on how it is encoded: constraints that oppose the model's defaults failed 10 to 100 percent of the time, while conventional constraints reached 99 percent compliance or more",
            "grade": "moderate",
            "boundary": "11 models, 16 tasks, more than 830 invocations, 2026 preprint. Compact constraint headers cut the constraint tokens by about 71 percent with no significant change in compliance (Cliff's delta below 0.01). Model self-assessments overstated compliance against rule-based scoring. Seam: `agentic_coding-39` keys enforcement in the environment. This row keys which constraints a written spec can carry alone",
            "role": "key",
            "sources": [
                {
                    "n": 164,
                    "title": "Compact Constraint Encoding for LLM Code Generation: An Empirical Study of Token Economics and Constraint Compliance",
                    "url": "https://consensus.app/papers/details/fa6b5743b6345ad7a6f8547c3056da57/?utm_source=claude_desktop",
                    "authors": "Han-Zhang Tang",
                    "year": 2026
                }
            ]
        }
    ],
    "What did injected under-specification do to such tasks?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-84",
            "claim": "Consistent output does not show that the requirement was clear: models often collapse onto one wrong reading, so the same misinterpretation repeats run after run",
            "grade": "moderate",
            "boundary": "2026: coherent but wrong code on over 10 percent of MBPP, 3 percent of HumanEval and 32 percent of LiveCodeBench tasks, and over 5 times as many with injected under-specification. 2026, 1,750 SWE-bench Verified trajectories: GPT-5 submitted on 100 percent of runs and resolved 44 percent, and silent semantic failure was 68 percent of its failing runs and 80 percent of Llama 4's. Bounds `agent_specs-77`",
            "role": "key",
            "sources": [
                {
                    "n": 102,
                    "title": "Underspecification does not imply Incoherence: The Risks of Semantic Collapse in Coding Models",
                    "url": "https://consensus.app/papers/details/7a9ef389f18f581c97a8cd19101b714c/?utm_source=claude_desktop",
                    "authors": "Cedric Richter et al.",
                    "year": 2026
                },
                {
                    "n": 118,
                    "title": "Confident and Wrong: Silent Semantic Failures in Coding Agents",
                    "url": "https://consensus.app/papers/details/ac7e6e0c65a95918b34a54c3397949cb/?utm_source=claude_desktop",
                    "authors": "Aman Mehta",
                    "year": 2026
                }
            ]
        }
    ],
    "What did it do for Claude Opus 4.8's issue resolution?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-24",
            "claim": "A correct formal specification lifted Claude Opus 4.8 from 85 to 95 percent on real issues, while a structured natural-language specification did not remove the test-passing patches that admitted counterexamples",
            "grade": "moderate",
            "boundary": "500 SWE-bench Verified issues with formally verified correctness, 2026. A quarter of test-passing patches admitted counterexamples. Pre-LLM evidence agrees on the overfitting share: against formal specifications, about 59 percent of test-passing patches from seven repair tools were correct in 2021",
            "role": "key",
            "sources": [
                {
                    "n": 24,
                    "title": "SWE-Proof: Can Language Models Resolve Real-World Issues with Machine-Checked Proofs?",
                    "url": "https://consensus.app/papers/details/e3ee911f6169512083d3e7481f52858b/?utm_source=claude_desktop",
                    "authors": "George Ma et al.",
                    "year": 2026
                },
                {
                    "n": 160,
                    "title": "Exploring True Test Overfitting in Dynamic Automated Program Repair using Formal Methods",
                    "url": "https://consensus.app/papers/details/3e632896269f51cc8f5ce45431b84acc/?utm_source=claude_desktop",
                    "authors": "Amirfarhad Nilizadeh et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What did larger models do to the user story gap?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-61",
            "claim": "LLM-written user stories match human-written ones on coverage and style, but they are less diverse, less often independent and unique, and meet the acceptance quality criteria less often, whatever the model's size",
            "grade": "moderate",
            "boundary": "10 LLMs against domain experts and students emulating customer interviews (2025, TSE), and GPT-3.5 Turbo, Gemini 2.0 Flash and Mistral 7B on 1,000+ app reviews (2026). In the second study LLM stories matched or beat humans on fluency and format",
            "role": "key",
            "sources": [
                {
                    "n": 59,
                    "title": "Can LLMs Generate User Stories and Assess Their Quality?",
                    "url": "https://consensus.app/papers/details/0517f1ab6b295e20b88951bd18e7b1d6/?utm_source=claude_desktop",
                    "authors": "G. Quattrocchi et al.",
                    "year": 2025
                },
                {
                    "n": 60,
                    "title": "From Reviews to Requirements: Can LLMs Generate Human-Like User Stories?",
                    "url": "https://consensus.app/papers/details/714ec1001734529b988bf0780c60957e/?utm_source=claude_desktop",
                    "authors": "Shadman Sakib et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did layout-only ablations on two open models show?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-07",
            "claim": "The structure of an issue alone changes agent success: flattening its lists or removing its section headers reduced solve rates with no content removed",
            "grade": "moderate",
            "boundary": "The same 2026 ablations as `-05`, on two open models",
            "role": "key",
            "sources": [
                {
                    "n": 3,
                    "title": "What Makes a Good Bug Report for an AI Agent?",
                    "url": "https://consensus.app/papers/details/81dd0cc3538f5850a4cad475aff2bcae/?utm_source=claude_desktop",
                    "authors": "Lara Khatib et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did mistake-type guidance do to GPT-4o's questions?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-71",
            "claim": "LLM-generated follow-up questions for an elicitation interview are no worse than human-written ones on clarity, relevance and informativeness, and they beat them when guided by known interviewer-mistake types",
            "grade": "moderate",
            "boundary": "GPT-4o in two controlled experiments, 2025. One study",
            "role": "key",
            "sources": [
                {
                    "n": 78,
                    "title": "Requirements Elicitation Follow-Up Question Generation",
                    "url": "https://consensus.app/papers/details/b8803718cdfa5eb792890030ebd85c14/?utm_source=claude_desktop",
                    "authors": "Yu-Chen Shen et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did one question do to data-science results?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-17",
            "claim": "When an agent can obtain the missing information from the user, its performance on underspecified tasks rises substantially, by up to 74 percent over the non-interactive setting",
            "grade": "strong",
            "boundary": "Four independent studies: Ambig-SWE (2025 models), an uncertainty-aware scaffold that reached 69.40 percent and closed the gap to fully specified tasks (2026 frontier models), one clarifying question on data-science tasks (2026), and GPT-4 rising from 70.96 to 80.80 percent on MBPP (2024). As models grow more capable the relative gain from interaction shrinks, and models rarely recover if they do not engage within the first turns (2025). ClarifyGPT's journal version reports GPT-4 rising from 62.43 to 69.60 percent across five benchmarks (2024)",
            "role": "key",
            "sources": [
                {
                    "n": 12,
                    "title": "Ambig-SWE: Interactive Agents to Overcome Underspecificity in Software Engineering",
                    "url": "https://consensus.app/papers/details/d34649283afa5d0294e3c3ca91c672cd/?utm_source=claude_desktop",
                    "authors": "S. Vijayvargiya et al.",
                    "year": 2025
                },
                {
                    "n": 18,
                    "title": "Ask or Assume? Uncertainty-Aware Clarification-Seeking in Coding Agents",
                    "url": "https://consensus.app/papers/details/ae3f2a52cdb7562bb7dd8d1e0ca91d98/?utm_source=claude_desktop",
                    "authors": "Nicholas Edwards et al.",
                    "year": 2026
                },
                {
                    "n": 19,
                    "title": "Ambig-DS: A Benchmark for Task-Framing Ambiguity in Data-Science Agents",
                    "url": "https://consensus.app/papers/details/6af2e43ff76e5f90a7b1702bca0fb0c5/?utm_source=claude_desktop",
                    "authors": "Josefa Lia Stoisser et al.",
                    "year": 2026
                },
                {
                    "n": 20,
                    "title": "ClarifyGPT: A Framework for Enhancing LLM-Based Code Generation via Requirements Clarification",
                    "url": "https://consensus.app/papers/details/7460793427bf5d2f84827ab2d2eedb7d/?utm_source=claude_desktop",
                    "authors": "Fangwen Mu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did plan enforcement do to SWE-bench Verified success?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-32",
            "claim": "Agents often do not follow the plan they declare: only 22 to 45 percent of plan-then-act trajectories preserved the declared plan structure",
            "grade": "moderate",
            "boundary": "Three LLMs on four benchmarks, 2026. Executors that enforce the plan raised SWE-bench Verified success from 0.36 to 0.44. Periodic plan reminders reduced plan violations across 21,120 SWE-agent trajectories in 2026, a checkpoint during the run that agentic_coding keeps. In 2025 models, 18.5 percent of code was wrong although its chain of thought was correct",
            "role": "key",
            "sources": [
                {
                    "n": 31,
                    "title": "Do LLM Agents Execute the Plans They Declare? From Planning-Mode Declaration to Pattern-Specific Execution",
                    "url": "https://consensus.app/papers/details/efab981caf135010a0997fef5ad89b88/?utm_source=claude_desktop",
                    "authors": "S. Oota et al.",
                    "year": 2026
                },
                {
                    "n": 122,
                    "title": "From Plan to Action: How Well Do Agents Follow the Plan?",
                    "url": "https://consensus.app/papers/details/480e6527b97c5aa5b7345237943a9db0/?utm_source=claude_desktop",
                    "authors": "Shu-Yang Liu et al.",
                    "year": 2026
                },
                {
                    "n": 105,
                    "title": "Are They All Good? Evaluating the Quality of CoTs in LLM-Based Code Generation",
                    "url": "https://consensus.app/papers/details/7bf8ddbb30075b73994c4ee4c5034831/?utm_source=claude_desktop",
                    "authors": "Binquan Zhang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did plan mode change for the spreadsheet users?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-103",
            "claim": "A plan mode changed the user's experience more than the outcome. Spreadsheet users with a plan mode got task outcomes similar to those of a no-plan baseline, with less refinement and a better perception of the tool",
            "grade": "moderate",
            "boundary": "Within-subjects user study, N=24 end-user spreadsheet programmers, 2026, abstract names no model. End users, not professional developers. Seam: `agentic_coding-79` and `-81` keep trust in an approved plan and its safety; this row keys the effect on the outcome",
            "role": "key",
            "sources": [
                {
                    "n": 132,
                    "title": "Plans Work in Mysterious Ways: Evaluating a Plan Mode for Spreadsheet Agents",
                    "url": "https://consensus.app/papers/details/8dee6475b27e525ebe10d5fc20fb04a2/?utm_source=claude_desktop",
                    "authors": "Aayush Kumar et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did practitioners gain for those upstream costs?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-58",
            "claim": "Spec-first work moves effort upstream rather than removing it: practitioners reported more reliable agent behavior together with higher planning and review costs, and spec-driven projects made about twice as many documentation commits as feature commits",
            "grade": "moderate",
            "boundary": "2026 interview study, and a 2026 practice report of 214 commits and 77 agent conversations averaging 41 turns with Claude Code era tools. The second source is one author's projects",
            "role": "key",
            "sources": [
                {
                    "n": 52,
                    "title": "Spec-Driven Development as Prescribed and as Practiced",
                    "url": "https://consensus.app/papers/details/c6d7d0fed9645e93926a8ff526f220d9/?utm_source=claude_desktop",
                    "authors": "Shyam Agarwal et al.",
                    "year": 2026
                },
                {
                    "n": 53,
                    "title": "A Spec-Driven Workflow for AI-Assisted Domain-Driven Development: Insights from Practice",
                    "url": "https://consensus.app/papers/details/dbf2cf4b37db5940b22e52770b472f66/?utm_source=claude_desktop",
                    "authors": "Jefferson de Barros Santos",
                    "year": 2026
                }
            ]
        }
    ],
    "What did practitioners report about planning and review costs?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-58",
            "claim": "Spec-first work moves effort upstream rather than removing it: practitioners reported more reliable agent behavior together with higher planning and review costs, and spec-driven projects made about twice as many documentation commits as feature commits",
            "grade": "moderate",
            "boundary": "2026 interview study, and a 2026 practice report of 214 commits and 77 agent conversations averaging 41 turns with Claude Code era tools. The second source is one author's projects",
            "role": "key",
            "sources": [
                {
                    "n": 52,
                    "title": "Spec-Driven Development as Prescribed and as Practiced",
                    "url": "https://consensus.app/papers/details/c6d7d0fed9645e93926a8ff526f220d9/?utm_source=claude_desktop",
                    "authors": "Shyam Agarwal et al.",
                    "year": 2026
                },
                {
                    "n": 53,
                    "title": "A Spec-Driven Workflow for AI-Assisted Domain-Driven Development: Insights from Practice",
                    "url": "https://consensus.app/papers/details/dbf2cf4b37db5940b22e52770b472f66/?utm_source=claude_desktop",
                    "authors": "Jefferson de Barros Santos",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agent_specs",
            "claimId": "agent_specs-60",
            "claim": "Once the specification is written, the agent runs from it as push-button automation with little further human guidance",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A 2026 practice report names the \"push-button automation\" narrative and refutes it: spec-driven conversations averaged 41 turns. A 2026 interview study found greater planning and review costs",
            "role": "distractor",
            "sources": [
                {
                    "n": 53,
                    "title": "A Spec-Driven Workflow for AI-Assisted Domain-Driven Development: Insights from Practice",
                    "url": "https://consensus.app/papers/details/dbf2cf4b37db5940b22e52770b472f66/?utm_source=claude_desktop",
                    "authors": "Jefferson de Barros Santos",
                    "year": 2026
                },
                {
                    "n": 52,
                    "title": "Spec-Driven Development as Prescribed and as Practiced",
                    "url": "https://consensus.app/papers/details/c6d7d0fed9645e93926a8ff526f220d9/?utm_source=claude_desktop",
                    "authors": "Shyam Agarwal et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did project success depend on?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-37",
            "claim": "End-to-end development agents fulfilled about half of the requirements on realistic projects, and the main bottleneck was omitted requirements and weak self-verification",
            "grade": "moderate",
            "boundary": "Three agent architectures on one 2025 foundation model, scored by tests and LLM-based requirement checks. Success depended on the decomposition strategy. SWE-RPG (2026) agrees on repository tasks with 2026 agents: implicit-requirement recovery was the main failure in 24.5 to 46.0 percent of runs",
            "role": "key",
            "sources": [
                {
                    "n": 37,
                    "title": "Benchmarking and Studying the LLM-based Agent System in End-to-End Software Development",
                    "url": "https://consensus.app/papers/details/7c3a0502ca13574880d69555760f4af3/?utm_source=claude_desktop",
                    "authors": "Zheng-Ran Zeng et al.",
                    "year": 2025
                },
                {
                    "n": 117,
                    "title": "A Unified Issue Resolution Benchmark for Requirement Clarification, Planning, and Code Generation for Coding Agents",
                    "url": "https://consensus.app/papers/details/4829f4bb46aa56fd8b66459645bd0bd4/?utm_source=claude_desktop",
                    "authors": "Xin Zhou et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did prose reproduction sections buy for those tokens?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-06",
            "claim": "Qualities long taught for bug reports written for humans, such as natural-language steps to reproduce and a readable description, contribute little to agent success or correlate with lower success",
            "grade": "moderate",
            "boundary": "The same 2026 study as `-05`. The same 2026 study agrees: reproduction steps written in prose added tokens without measurable benefit",
            "role": "key",
            "sources": [
                {
                    "n": 3,
                    "title": "What Makes a Good Bug Report for an AI Agent?",
                    "url": "https://consensus.app/papers/details/81dd0cc3538f5850a4cad475aff2bcae/?utm_source=claude_desktop",
                    "authors": "Lara Khatib et al.",
                    "year": 2026
                },
                {
                    "n": 161,
                    "title": "RealSWE: A Compositional Evaluation of Coding Agents under Realistic User Requests",
                    "url": "https://consensus.app/papers/details/15f14eb4f55353639827f5f5883e5abd/?utm_source=claude_desktop",
                    "authors": "Gyuhyeong Kim et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agent_specs",
            "claimId": "agent_specs-08",
            "claim": "A longer and more detailed task description gets better work from a coding agent",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: longer bug reports were associated with lower odds of resolution across 87 agents in 2026, and specification size alone did not predict implementation quality across five 2026 agents. `prompting-77` grades the same belief for one prompt. A fuller specification gave only 1 to 3 percent on real class-level tasks in 2025, and a 926-word specification was enough to regenerate a coding agent in 2026. A bare user story cost 29.7 percent more tokens than the full specification in 2026: removing content costs tokens, adding it does not reliably add quality. Edge-case hints added 15.9 points on edge cases in 2024, while richer non-functional content did not add correctness in 2026. The content of the addition decides, not its amount",
            "role": "distractor",
            "sources": [
                {
                    "n": 3,
                    "title": "What Makes a Good Bug Report for an AI Agent?",
                    "url": "https://consensus.app/papers/details/81dd0cc3538f5850a4cad475aff2bcae/?utm_source=claude_desktop",
                    "authors": "Lara Khatib et al.",
                    "year": 2026
                },
                {
                    "n": 4,
                    "title": "Specification Portability Across LLM Development Agents: Cross-Agent Compatibility in Specification-Driven Software Migration",
                    "url": "https://consensus.app/papers/details/b1d22f58dba6514eb59c0aa0e4964c2a/?utm_source=claude_desktop",
                    "authors": "Oleg Grynets et al.",
                    "year": 2026
                },
                {
                    "n": 145,
                    "title": "Beyond Synthetic Benchmarks: Evaluating LLM Performance on Real-World Class-Level Code Generation",
                    "url": "https://consensus.app/papers/details/aca90151825153bc9476777a009b58c4/?utm_source=claude_desktop",
                    "authors": "Musfiqur Rahman et al.",
                    "year": 2025
                },
                {
                    "n": 147,
                    "title": "Bootstrapping Coding Agents: The Specification Is the Program",
                    "url": "https://consensus.app/papers/details/328e24f0be025caaa1d08092ace0d45d/?utm_source=claude_desktop",
                    "authors": "M. Monperrus",
                    "year": 2026
                },
                {
                    "n": 146,
                    "title": "Can your AI agent be cheaper? Investigating the effects of task specifications on token spend in agentic coding tasks",
                    "url": "https://consensus.app/papers/details/491fdee7b3aa5b9193ed1fbd4e8c4829/?utm_source=claude_desktop",
                    "authors": "Jakub Sm'ekal",
                    "year": 2026
                },
                {
                    "n": 162,
                    "title": "How Prompt Specificity Affects Edge Case Handling in LLM-Generated Code: An Empirical Evaluation",
                    "url": "https://consensus.app/papers/details/53fbc8b946e45592a141c04b92193faa/?utm_source=claude_desktop",
                    "authors": "Min-Hao Li et al.",
                    "year": 2024
                },
                {
                    "n": 163,
                    "title": "Does ISO-Grounded NFR Specification Improve LLM Code Generation? A Comparison of Rich and Structured Interventions against a Natural-Language Baseline",
                    "url": "https://consensus.app/papers/details/6ea5d0984df75ebfbe314b2fdcd7f8af/?utm_source=claude_desktop",
                    "authors": "J. Pereira and V. Garcia",
                    "year": 2026
                }
            ]
        }
    ],
    "What did raising reasoning effort do to corrective prompts?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-46",
            "claim": "With the specification held fixed, raising reasoning effort from High to xHigh lifted first-try perfect runs from 28 to 89 percent and cut corrective prompts about five-fold",
            "grade": "moderate",
            "boundary": "90 runs building one application from one detailed specification, several 2026 model generations and two harnesses. A testing tool raised cost by 42 to 68 percent with no functional gain",
            "role": "key",
            "sources": [
                {
                    "n": 46,
                    "title": "Reasoning effort, not tool access, buys first-try reliability in agentic code generation: an observational study",
                    "url": "https://consensus.app/papers/details/a852570d62925d8abb376ad6dd957d13/?utm_source=claude_desktop",
                    "authors": "Achint Mehta",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agent_specs",
            "claimId": "agent_specs-45",
            "claim": "With a good enough specification, the model you hand it to does not matter",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A 2026 review asserts that specification discipline, not model capability, is the binding constraint. With one detailed specification, model tier dominated 90 runs in 2026, and on the same specifications gpt-5.3-codex solved 19 of 22 tasks against 15 for claude-opus-4.6. A 2026 one-person-squad case study states the same belief. The 2026 controlled study of `-49` contradicts it: with the specification fixed, model strength decided how much the format mattered",
            "role": "distractor",
            "sources": [
                {
                    "n": 45,
                    "title": "The Productivity-Reliability Paradox: Specification-Driven Governance for AI-Augmented Software Development",
                    "url": "https://consensus.app/papers/details/fc9e0099b4ec5c54a8648ec26372d59a/?utm_source=claude_desktop",
                    "authors": "Sabry E. Farrag",
                    "year": 2026
                },
                {
                    "n": 46,
                    "title": "Reasoning effort, not tool access, buys first-try reliability in agentic code generation: an observational study",
                    "url": "https://consensus.app/papers/details/a852570d62925d8abb376ad6dd957d13/?utm_source=claude_desktop",
                    "authors": "Achint Mehta",
                    "year": 2026
                },
                {
                    "n": 47,
                    "title": "SWE-AGI: Benchmarking Specification-Driven Software Construction with MoonBit in the Era of Autonomous Agents",
                    "url": "https://consensus.app/papers/details/ece19869b8205273a97ebc764375f839/?utm_source=claude_desktop",
                    "authors": "Zhirui Zhang et al.",
                    "year": 2026
                },
                {
                    "n": 56,
                    "title": "One Developer Is All You Need: A Case Study of an AI-Augmented One-Person Squad in a Brownfield Enterprise",
                    "url": "https://consensus.app/papers/details/2a9094ebe302585294bf976a282ddead/?utm_source=claude_desktop",
                    "authors": "Marcelo Vilas Boas et al.",
                    "year": 2026
                },
                {
                    "n": 48,
                    "title": "Architecture as Capability Equalizer for Coding Agents",
                    "url": "https://consensus.app/papers/details/4e00e2fb8c165b6a9048bd2786f838d2/?utm_source=claude_desktop",
                    "authors": "A. Canedo",
                    "year": 2026
                }
            ]
        }
    ],
    "What did reproduction-test filtering do to fix precision?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-42",
            "claim": "A test that reproduces the reported issue is an effective acceptance check: generated reproduction tests used as a filter doubled the precision of SWE-Agent's fixes",
            "grade": "moderate",
            "boundary": "GPT-4-era code agents, 2024, on real GitHub issues",
            "role": "key",
            "sources": [
                {
                    "n": 41,
                    "title": "SWT-Bench: Testing and Validating Real-World Bug-Fixes with Code Agents",
                    "url": "https://consensus.app/papers/details/5aacff140c085c10afa202157db5cbc0/?utm_source=claude_desktop",
                    "authors": "Niels Mündler et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did researchers see with this kind of instruction?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-18",
            "claim": "Agents cannot reliably judge when to ask: permissive instructions make them over-ask on clear tasks, and conservative instructions make them silently default on ambiguous ones",
            "grade": "moderate",
            "boundary": "Five agents on 112 data-science tasks, and frontier models on SWE and text-to-SQL blockers, both 2026. In a 2026 collaborative task, models showed both over-clarification and question-averse guessing, and prompting alone left 2026 instruction-tuned models asking on every query or asking vague questions",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "Ambig-DS: A Benchmark for Task-Framing Ambiguity in Data-Science Agents",
                    "url": "https://consensus.app/papers/details/6af2e43ff76e5f90a7b1702bca0fb0c5/?utm_source=claude_desktop",
                    "authors": "Josefa Lia Stoisser et al.",
                    "year": 2026
                },
                {
                    "n": 13,
                    "title": "HiL-Bench (Human-in-Loop Benchmark): Do Agents Know When to Ask for Help?",
                    "url": "https://consensus.app/papers/details/8a8ffd42b1515530a0e0ceb77176958b/?utm_source=claude_desktop",
                    "authors": "T. Trinh et al.",
                    "year": 2026
                },
                {
                    "n": 110,
                    "title": "When Contextual Inference Fails: Cancelability in Interactive Instruction Following",
                    "url": "https://consensus.app/papers/details/39137605e48254e3ab8f5560121a3e11/?utm_source=claude_desktop",
                    "authors": "N. Bila et al.",
                    "year": 2026
                },
                {
                    "n": 112,
                    "title": "When and How Should an Agent Clarify? CIGAsk: Teaching LLMs to Clarify via Counterfactual Information Gain",
                    "url": "https://consensus.app/papers/details/330370f807ea5b6bafaab506372861bf/?utm_source=claude_desktop",
                    "authors": "Yunxiang Li et al.",
                    "year": null
                }
            ]
        }
    ],
    "What did rich non-functional requirements reliably improve?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-126",
            "claim": "Richer non-functional requirement content, grounded in ISO/IEC 25010, improved static quality proxies and reduced sensitivity to wording, but it did not reliably improve functional correctness, and the same content as prose or as JSON differed negligibly",
            "grade": "moderate",
            "boundary": "One fixed, unnamed model snapshot on HumanEval and HumanEval-ET, four NFRs (performance, error handling, code smell, readability), ten prompt variations per condition, 2026 preprint. Correctness differed by at most 0.023 between prose and JSON. For error handling, the extended-test pass rate fell, which the authors trace to defensive coding against exact-output tests. Read with `agent_specs-105`: a one-line NFR does little, and a rich NFR improves the targeted property, not correctness",
            "role": "key",
            "sources": [
                {
                    "n": 163,
                    "title": "Does ISO-Grounded NFR Specification Improve LLM Code Generation? A Comparison of Rich and Structured Interventions against a Natural-Language Baseline",
                    "url": "https://consensus.app/papers/details/6ea5d0984df75ebfbe314b2fdcd7f8af/?utm_source=claude_desktop",
                    "authors": "J. Pereira and V. Garcia",
                    "year": 2026
                }
            ]
        }
    ],
    "What did stating design constraints do to violations?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-28",
            "claim": "Passing tests do not mean that a patch meets the project's design constraints: fewer than half of resolved issues fully satisfied them, and stating the constraints in the issue reduced violations without removing them",
            "grade": "moderate",
            "boundary": "495 issues and 1,787 validated constraints aligned with SWE-bench Verified and Pro, 2026 agents. Compliance was checked by an LLM-based verifier. A 2026 case study agrees: an architecture document substantially improved architectural conformance",
            "role": "key",
            "sources": [
                {
                    "n": 26,
                    "title": "Does Pass Rate Tell the Whole Story? Evaluating Design Constraint Compliance in LLM-based Issue Resolution",
                    "url": "https://consensus.app/papers/details/fe58156b37575f6abb07be9a21e187fa/?utm_source=claude_desktop",
                    "authors": "Kai Yu et al.",
                    "year": 2026
                },
                {
                    "n": 133,
                    "title": "Improving LLM-assisted code generation through the use of architectural documents and implementation plans.",
                    "url": "https://consensus.app/papers/details/4f1840106b085b4585b940f25e91c516/?utm_source=claude_desktop",
                    "authors": "Humberto Cervantes et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did stating the conditions do to branch coverage?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-43",
            "claim": "Making an agent first write down pre-conditions, post-conditions and undefined behavior before it writes tests raised bug detection by 9.8 points and branch coverage by 2.5 points",
            "grade": "moderate",
            "boundary": "Production bugs at Google, 2026. The abstract does not name the model",
            "role": "key",
            "sources": [
                {
                    "n": 42,
                    "title": "Grounding AI Agents in Contracts: An Empirical Evaluation of Spec-Driven Test Generation",
                    "url": "https://consensus.app/papers/details/7fcf1c005ed254408fdeadd0878453cb/?utm_source=claude_desktop",
                    "authors": "Michele Tufano et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did that re-evaluation cycle do to expert agreement?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-68",
            "claim": "An LLM scoring user stories against INVEST agrees only moderately with experts, rank correlations of about 0.53 to 0.65, and it scores Independent and Small more strictly",
            "grade": "moderate",
            "boundary": "GPT-5.1 on 49 industrial stories in one replication study, 2026. Agreement rose after an evaluate-improve-reevaluate cycle, with over 85 percent semantic agreement on most dimensions",
            "role": "key",
            "sources": [
                {
                    "n": 72,
                    "title": "LLM-Assisted INVEST Evaluation and Improvement of User Stories: An Industrial Replication Study",
                    "url": "https://consensus.app/papers/details/b01cee92391b51b887acc0d37a0aa6e4/?utm_source=claude_desktop",
                    "authors": "Erika Hernández-Agüero et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did that study find about the guidance itself?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-108",
            "claim": "For the security of generated code, the choice of model matters more than the security guidance written into the task",
            "grade": "moderate",
            "boundary": "Several commercial LLMs, top common weaknesses, 2025 (IEEE TETCI). Guidance still reduced vulnerabilities, but the model had the largest effect. One study. Key the direction, not a size. Consistent with the 2026 finding in agent_specs-105 that the effect of security prompting varied by model and language",
            "role": "key",
            "sources": [
                {
                    "n": 144,
                    "title": "Balancing Security and Correctness in Code Generation: An Empirical Study on Commercial Large Language Models",
                    "url": "https://consensus.app/papers/details/f71c6208e584578297bd81604ca8c61e/?utm_source=claude_desktop",
                    "authors": "Gavin Black et al.",
                    "year": 2025
                },
                {
                    "n": 136,
                    "title": "An Empirical Evaluation of LLM-Generated Code Security Across Prompting Methods",
                    "url": "https://consensus.app/papers/details/a0cc52e20e21577eb94ede2c8a652f24/?utm_source=claude_desktop",
                    "authors": "Mohammed F. Kharma et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did that testing tool add in a 2026 study?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-46",
            "claim": "With the specification held fixed, raising reasoning effort from High to xHigh lifted first-try perfect runs from 28 to 89 percent and cut corrective prompts about five-fold",
            "grade": "moderate",
            "boundary": "90 runs building one application from one detailed specification, several 2026 model generations and two harnesses. A testing tool raised cost by 42 to 68 percent with no functional gain",
            "role": "key",
            "sources": [
                {
                    "n": 46,
                    "title": "Reasoning effort, not tool access, buys first-try reliability in agentic code generation: an observational study",
                    "url": "https://consensus.app/papers/details/a852570d62925d8abb376ad6dd957d13/?utm_source=claude_desktop",
                    "authors": "Achint Mehta",
                    "year": 2026
                }
            ]
        }
    ],
    "What did the 12 percent plan figure measure?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-36",
            "claim": "A language model alone rarely produces an executable plan: GPT-4 averaged about 12 percent on planning-competition domains, while an external verifier feeding back on the plan improved generation",
            "grade": "moderate",
            "boundary": "GPT-4, 2023, on classical planning domains rather than code. A 2024 position paper reaches the same conclusion. Not measured on 2025 reasoning models",
            "role": "key",
            "sources": [
                {
                    "n": 32,
                    "title": "On the Planning Abilities of Large Language Models - A Critical Investigation",
                    "url": "https://consensus.app/papers/details/2e4dc83c789c51c490f49a51cd6fee90/?utm_source=claude_desktop",
                    "authors": "Karthik Valmeekam et al.",
                    "year": 2023
                },
                {
                    "n": 36,
                    "title": "LLMs Can't Plan, But Can Help Planning in LLM-Modulo Frameworks",
                    "url": "https://consensus.app/papers/details/744a0c760b6e50048e6ab4684eac8d0d/?utm_source=claude_desktop",
                    "authors": "Subbarao Kambhampati et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did the 2026 benchmark find across user personas?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-91",
            "claim": "Asking better questions does not guarantee a better requirements document: stronger clarification effectiveness did not translate into higher document quality, and results varied with the user's persona",
            "grade": "moderate",
            "boundary": "The same 2026 benchmark as agent_specs-90, six LLMs, LLM-based user simulators with personas from real conversations. One study",
            "role": "key",
            "sources": [
                {
                    "n": 120,
                    "title": "Don't Guess, Just Ask: Evaluating Interactive Requirement Clarification for Repository-Level Software Development",
                    "url": "https://consensus.app/papers/details/646b47833c5e5b9a809e97cd0d0f7de0/?utm_source=claude_desktop",
                    "authors": "Ming-Yu Chen et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did the architecture document improve?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-29",
            "claim": "Producing a plan before the implementation improves code generation over generating the code directly",
            "grade": "strong",
            "boundary": "Three independent lines: self-planning up to 25.4 percent relative Pass@1 over direct generation with 2023 models, a plan verified against visible tests up to 16.4 percent with GPT-4o (2024), and planned repository edits with GPT-4 (2023). The plans are model-written inside a pipeline. Reasoning models were not tested, see `prompting-07`. A 2026 three-experiment case study found that an architecture document improved a ReAct agent's architectural conformance, and an implementation plan made from it further improved correctness and modularity. The abstract names no model",
            "role": "key",
            "sources": [
                {
                    "n": 27,
                    "title": "Self-Planning Code Generation with Large Language Models",
                    "url": "https://consensus.app/papers/details/2f5467803cbc50f0a83ff5c42e3d573c/?utm_source=claude_desktop",
                    "authors": "Xue Jiang et al.",
                    "year": 2023
                },
                {
                    "n": 28,
                    "title": "Planning-Driven Programming: A Large Language Model Programming Workflow",
                    "url": "https://consensus.app/papers/details/e011df1fbd0657c2a0e7b869d3b1ac4b/?utm_source=claude_desktop",
                    "authors": "Chao Lei et al.",
                    "year": 2024
                },
                {
                    "n": 29,
                    "title": "CodePlan: Repository-Level Coding using LLMs and Planning",
                    "url": "https://consensus.app/papers/details/3e8bdb3d94905bd2a12830d1c0369b98/?utm_source=claude_desktop",
                    "authors": "R. Bairi et al.",
                    "year": 2023
                },
                {
                    "n": 133,
                    "title": "Improving LLM-assisted code generation through the use of architectural documents and implementation plans.",
                    "url": "https://consensus.app/papers/details/4f1840106b085b4585b940f25e91c516/?utm_source=claude_desktop",
                    "authors": "Humberto Cervantes et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did the architecture document mainly improve?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-109",
            "claim": "Handing a coding agent an architecture document as a first-class input substantially improves the architectural conformance of the generated code",
            "grade": "moderate",
            "boundary": "One ReAct-style agent case study with three experiments, 2026, model not named in the abstract. Consistent with `agent_specs-28`, where stating design constraints in the issue reduced violations without removing them. Seam: the same study found that an explicit implementation plan added functional correctness and modularity. That half belongs to Plans & Decomposition. Ledger source [133] is already this paper",
            "role": "key",
            "sources": [
                {
                    "n": 133,
                    "title": "Improving LLM-assisted code generation through the use of architectural documents and implementation plans.",
                    "url": "https://consensus.app/papers/details/4f1840106b085b4585b940f25e91c516/?utm_source=claude_desktop",
                    "authors": "Humberto Cervantes et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did the completeness gate do to critical omissions?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-88",
            "claim": "Closing the gaps before the run beats leaving the model to ask: a checklist-completed prompt outscored a clarifying-question prompt and used fewer tokens, and gating generation on completeness cut critical omissions",
            "grade": "moderate",
            "boundary": "ChatGPT, Claude and Grok on four task types including coding, rubric-scored, 2026: 7.50 of 8 for the checklist, 6.67 for clarifying questions, 5.67 raw. 100 deliberately ambiguous prompts in security-critical domains, 2026, against adaptive clarification without a gate. The model is not named. Both are small studies",
            "role": "key",
            "sources": [
                {
                    "n": 113,
                    "title": "Less Back-and-Forth: A Comparative Study of Structured Prompting",
                    "url": "https://consensus.app/papers/details/cfc87fa5a2fb5cef93e5cf0a5d8c3fe1/?utm_source=claude_desktop",
                    "authors": "Saurav Ghosh et al.",
                    "year": 2026
                },
                {
                    "n": 104,
                    "title": "Requirements Sufficiency Gating for LLM-Assisted Automation: When Should Generation Proceed?",
                    "url": "https://consensus.app/papers/details/4fe758dee97252509b68af3252dfb8f6/?utm_source=claude_desktop",
                    "authors": "Mohammadamin Madani et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did the condition-first step do to bug detection?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-43",
            "claim": "Making an agent first write down pre-conditions, post-conditions and undefined behavior before it writes tests raised bug detection by 9.8 points and branch coverage by 2.5 points",
            "grade": "moderate",
            "boundary": "Production bugs at Google, 2026. The abstract does not name the model",
            "role": "key",
            "sources": [
                {
                    "n": 42,
                    "title": "Grounding AI Agents in Contracts: An Empirical Evaluation of Spec-Driven Test Generation",
                    "url": "https://consensus.app/papers/details/7fcf1c005ed254408fdeadd0878453cb/?utm_source=claude_desktop",
                    "authors": "Michele Tufano et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did the efficiency push do to functional correctness?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-128",
            "claim": "A time or space complexity requirement written into the problem is not reliably met: a solution can pass every test and still miss the stated bound, and the reasoning models that lead on correctness do not lead on meeting a stated complexity",
            "grade": "moderate",
            "boundary": "BigO(Bench), 3,105 Code Contests problems with complexity inferred by profiling, 2025 preprint. Llama 3.1 70B was the baseline without the requirement, and DeepSeek-R1 Llama 70B is the worked example. The abstract gives no effect size. Key the direction, not a size. A second source agrees on the trade: in-context and refinement methods that push for efficiency moderately raised efficiency and mostly lowered functional correctness (2024). Seam: `ai_code_review-88` keeps the base efficiency of generated code. This row keys the effect of stating a requirement",
            "role": "key",
            "sources": [
                {
                    "n": 165,
                    "title": "BigO(Bench): Can LLMs Generate Code with Controlled Time and Space Complexity?",
                    "url": "https://consensus.app/papers/details/36bc47d2cd8c5b2d9fffc1b3be08b049/?utm_source=claude_desktop",
                    "authors": "Pierre Chambon et al.",
                    "year": 2025
                },
                {
                    "n": 166,
                    "title": "ECCO: Can We Improve Model-Generated Code Efficiency Without Sacrificing Functional Correctness?",
                    "url": "https://consensus.app/papers/details/52c1a1f292225a4d80edd040b2d50235/?utm_source=claude_desktop",
                    "authors": "Siddhant Waghjale et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did the full spec do to run variance?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-111",
            "claim": "Reducing a full task specification to a bare user story raised the agent's token spend by 29.7 percent and did not change run-to-run variance",
            "grade": "moderate",
            "boundary": "Kimi K3 at three thinking efforts, 2,700 runs, 2026 preprint, one model. Sensitivity to the specification depended on the task and ran from 13 to 115 percent. The abstract reports cost, not correctness. Seam: `agentic_coding` keeps agent cost in general; this row keys the specification's effect on cost",
            "role": "key",
            "sources": [
                {
                    "n": 146,
                    "title": "Can your AI agent be cheaper? Investigating the effects of task specifications on token spend in agentic coding tasks",
                    "url": "https://consensus.app/papers/details/491fdee7b3aa5b9193ed1fbd4e8c4829/?utm_source=claude_desktop",
                    "authors": "Jakub Sm'ekal",
                    "year": 2026
                }
            ]
        }
    ],
    "What did the plan search studies actually test?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-102",
            "claim": "A search over several natural-language plans finds more correct code than repeated samples of the code. Claude 3.5 Sonnet with plan search reached a pass@200 of 77.0 percent on LiveCodeBench, against 60.6 percent for repeated sampling and a pass@1 of 41.4 percent. The diversity of the ideas predicted the gain",
            "grade": "moderate",
            "boundary": "Claude 3.5 Sonnet and other models on HumanEval+, MBPP+ and LiveCodeBench, 2024. Model-written plans inside an inference-time search, not a plan handed to an agent. Seam: llm_fundamentals keeps sampling and voting (`llm_fundamentals-117`)",
            "role": "key",
            "sources": [
                {
                    "n": 131,
                    "title": "Planning In Natural Language Improves LLM Search For Code Generation",
                    "url": "https://consensus.app/papers/details/24e2d5087ddb58d9bff914548a588f6c/?utm_source=claude_desktop",
                    "authors": "Evan Z. Wang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did the plan-free agents fall back on?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-101",
            "claim": "A fixed workflow that a human designed can beat an agent that plans its own steps. A three-phase pipeline (localize, repair, validate) without LLM-chosen next actions had the highest SWE-bench Lite score among open-source agents, 32.00 percent at 0.70 dollars per issue. Agents without an explicit plan fell back on incomplete internal workflows",
            "grade": "moderate",
            "boundary": "Agentless, 2024, abstract names no model. SWE-agent with four unnamed LLMs, 2026. The 2024 comparison is against open-source agents of that year only. Read with folklore `agent_specs-35`: a fixed decomposition can work, but not always",
            "role": "key",
            "sources": [
                {
                    "n": 130,
                    "title": "Agentless: Demystifying LLM-based Software Engineering Agents",
                    "url": "https://consensus.app/papers/details/26a9586fd7f553fa8f75394a3bf8ff0c/?utm_source=claude_desktop",
                    "authors": "Chun Xia et al.",
                    "year": 2024
                },
                {
                    "n": 122,
                    "title": "From Plan to Action: How Well Do Agents Follow the Plan?",
                    "url": "https://consensus.app/papers/details/480e6527b97c5aa5b7345237943a9db0/?utm_source=claude_desktop",
                    "authors": "Shu-Yang Liu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did the results show?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-47",
            "claim": "Given an authoritative standard and a fixed API scaffold, frontier agents built systems of 1,000 to 10,000 lines, but success fell sharply on the most specification-intensive tasks",
            "grade": "moderate",
            "boundary": "gpt-5.3-codex solved 19 of 22 and claude-opus-4.6 15 of 22 MoonBit tasks, 2026. Code reading, not writing, became the bottleneck as codebases grew",
            "role": "key",
            "sources": [
                {
                    "n": 47,
                    "title": "SWE-AGI: Benchmarking Specification-Driven Software Construction with MoonBit in the Era of Autonomous Agents",
                    "url": "https://consensus.app/papers/details/ece19869b8205273a97ebc764375f839/?utm_source=claude_desktop",
                    "authors": "Zhirui Zhang et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agent_specs",
            "claimId": "agent_specs-45",
            "claim": "With a good enough specification, the model you hand it to does not matter",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A 2026 review asserts that specification discipline, not model capability, is the binding constraint. With one detailed specification, model tier dominated 90 runs in 2026, and on the same specifications gpt-5.3-codex solved 19 of 22 tasks against 15 for claude-opus-4.6. A 2026 one-person-squad case study states the same belief. The 2026 controlled study of `-49` contradicts it: with the specification fixed, model strength decided how much the format mattered",
            "role": "distractor",
            "sources": [
                {
                    "n": 45,
                    "title": "The Productivity-Reliability Paradox: Specification-Driven Governance for AI-Augmented Software Development",
                    "url": "https://consensus.app/papers/details/fc9e0099b4ec5c54a8648ec26372d59a/?utm_source=claude_desktop",
                    "authors": "Sabry E. Farrag",
                    "year": 2026
                },
                {
                    "n": 46,
                    "title": "Reasoning effort, not tool access, buys first-try reliability in agentic code generation: an observational study",
                    "url": "https://consensus.app/papers/details/a852570d62925d8abb376ad6dd957d13/?utm_source=claude_desktop",
                    "authors": "Achint Mehta",
                    "year": 2026
                },
                {
                    "n": 47,
                    "title": "SWE-AGI: Benchmarking Specification-Driven Software Construction with MoonBit in the Era of Autonomous Agents",
                    "url": "https://consensus.app/papers/details/ece19869b8205273a97ebc764375f839/?utm_source=claude_desktop",
                    "authors": "Zhirui Zhang et al.",
                    "year": 2026
                },
                {
                    "n": 56,
                    "title": "One Developer Is All You Need: A Case Study of an AI-Augmented One-Person Squad in a Brownfield Enterprise",
                    "url": "https://consensus.app/papers/details/2a9094ebe302585294bf976a282ddead/?utm_source=claude_desktop",
                    "authors": "Marcelo Vilas Boas et al.",
                    "year": 2026
                },
                {
                    "n": 48,
                    "title": "Architecture as Capability Equalizer for Coding Agents",
                    "url": "https://consensus.app/papers/details/4e00e2fb8c165b6a9048bd2786f838d2/?utm_source=claude_desktop",
                    "authors": "A. Canedo",
                    "year": 2026
                }
            ]
        }
    ],
    "What did the secure-code line do to vulnerability counts?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-105",
            "claim": "A generic non-functional instruction in the task, such as \"write secure code\" or a quality goal, does not reliably improve that property: security-aware prompting gave no statistically significant drop in vulnerability frequency or density, and optimizing non-functional quality through prompts was unstable",
            "grade": "moderate",
            "boundary": "Five unnamed LLMs in four languages, chi-square tests, 2026: the security context changed which CWE categories appeared, not how many. Three unnamed LLMs patching real-world issues for security, maintainability and performance, 2026 (JSS). Seam: `agentic_coding-20` keeps how rarely NFRs appear in context files; this row keys their effect when written into the task. Read with agent_specs-106. A 2026 study bounds it: rich, standard-grounded non-functional content did move static quality proxies, so a generic one-line instruction is the weak case",
            "role": "key",
            "sources": [
                {
                    "n": 136,
                    "title": "An Empirical Evaluation of LLM-Generated Code Security Across Prompting Methods",
                    "url": "https://consensus.app/papers/details/a0cc52e20e21577eb94ede2c8a652f24/?utm_source=claude_desktop",
                    "authors": "Mohammed F. Kharma et al.",
                    "year": 2026
                },
                {
                    "n": 137,
                    "title": "Quality assurance of LLM-generated code: Addressing non-functional quality characteristics",
                    "url": "https://consensus.app/papers/details/d2ad63957f3754649ecf97971b08f065/?utm_source=claude_desktop",
                    "authors": "Xin Sun et al.",
                    "year": 2026
                },
                {
                    "n": 163,
                    "title": "Does ISO-Grounded NFR Specification Improve LLM Code Generation? A Comparison of Rich and Structured Interventions against a Natural-Language Baseline",
                    "url": "https://consensus.app/papers/details/6ea5d0984df75ebfbe314b2fdcd7f8af/?utm_source=claude_desktop",
                    "authors": "J. Pereira and V. Garcia",
                    "year": 2026
                }
            ]
        }
    ],
    "What did the security context change about the CWEs?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-105",
            "claim": "A generic non-functional instruction in the task, such as \"write secure code\" or a quality goal, does not reliably improve that property: security-aware prompting gave no statistically significant drop in vulnerability frequency or density, and optimizing non-functional quality through prompts was unstable",
            "grade": "moderate",
            "boundary": "Five unnamed LLMs in four languages, chi-square tests, 2026: the security context changed which CWE categories appeared, not how many. Three unnamed LLMs patching real-world issues for security, maintainability and performance, 2026 (JSS). Seam: `agentic_coding-20` keeps how rarely NFRs appear in context files; this row keys their effect when written into the task. Read with agent_specs-106. A 2026 study bounds it: rich, standard-grounded non-functional content did move static quality proxies, so a generic one-line instruction is the weak case",
            "role": "key",
            "sources": [
                {
                    "n": 136,
                    "title": "An Empirical Evaluation of LLM-Generated Code Security Across Prompting Methods",
                    "url": "https://consensus.app/papers/details/a0cc52e20e21577eb94ede2c8a652f24/?utm_source=claude_desktop",
                    "authors": "Mohammed F. Kharma et al.",
                    "year": 2026
                },
                {
                    "n": 137,
                    "title": "Quality assurance of LLM-generated code: Addressing non-functional quality characteristics",
                    "url": "https://consensus.app/papers/details/d2ad63957f3754649ecf97971b08f065/?utm_source=claude_desktop",
                    "authors": "Xin Sun et al.",
                    "year": 2026
                },
                {
                    "n": 163,
                    "title": "Does ISO-Grounded NFR Specification Improve LLM Code Generation? A Comparison of Rich and Structured Interventions against a Natural-Language Baseline",
                    "url": "https://consensus.app/papers/details/6ea5d0984df75ebfbe314b2fdcd7f8af/?utm_source=claude_desktop",
                    "authors": "J. Pereira and V. Garcia",
                    "year": 2026
                }
            ]
        }
    ],
    "What did the split do to decisions to ask?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-93",
            "claim": "Separating \"is the request ambiguous?\" from \"how do I act?\" improves the decision to ask",
            "grade": "moderate",
            "boundary": "A 2026 scaffold that decoupled under-specification detection from execution saved its questions for complex SWE-bench issues and conserved them on simple ones. A 2026 prompt-based split of request uncertainty from action confidence raised clarification F1 by 73 and 36 percent over two baselines on ALFWorld, averaged over GPT-5.1, DeepSeek-v3.2-exp, GLM-4.7, Qwen3.5-35B and GPT-OSS-120B. Web and household tasks, not code. The remedy for `-18`",
            "role": "key",
            "sources": [
                {
                    "n": 111,
                    "title": "Uncertainty Decomposition for Clarification Seeking in LLM Agents",
                    "url": "https://consensus.app/papers/details/36851ee81943514a8e896ce5fc77ee15/?utm_source=claude_desktop",
                    "authors": "Gregory Matsnev",
                    "year": 2026
                }
            ]
        }
    ],
    "What did the top third show against the bottom third?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-12",
            "claim": "Repositories in the top third of specification quality spent 11.8 percent of their commits on bug fixes, against 20.4 percent in the bottom third",
            "grade": "moderate",
            "boundary": "114 open-source spec-driven repositories scored against ISO/IEC/IEEE 29148, 2026. Correlational: the top third also had a median of four times as many contributors. A 2026 practice report found r=0.61 between specification use and adherence to architectural practices, with causality unclear",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "The EPIC Framework for Spec-Driven Development",
                    "url": "https://consensus.app/papers/details/b7114c4cc1ac547f985fab2e1225f038/?utm_source=claude_desktop",
                    "authors": "B. Claudino et al.",
                    "year": 2026
                },
                {
                    "n": 53,
                    "title": "A Spec-Driven Workflow for AI-Assisted Domain-Driven Development: Insights from Practice",
                    "url": "https://consensus.app/papers/details/dbf2cf4b37db5940b22e52770b472f66/?utm_source=claude_desktop",
                    "authors": "Jefferson de Barros Santos",
                    "year": 2026
                }
            ]
        }
    ],
    "What did these requirements draft ratings leave unmeasured?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-62",
            "claim": "A first-draft requirements document from an LLM is rated as good as, or better than, a junior or expert human draft, at a fraction of the time",
            "grade": "moderate",
            "boundary": "GPT-4 matched an entry-level engineer's SRS (2024); a modular GPT-4o/LLaMA 3/DeepSeek-R1 agent beat entry-level engineers (2025); an unnamed 2025 model scored +1.12 on alignment and +10.2 percent on completeness against a human expert at 720 times the speed, and raters credited the better-aligned documents to the human; ChatGPT in 2023 was rated highly atomic, consistent and correct. Small or single systems, rated by people, not by downstream outcome. An industrial 2025 report found the drafts often needed human revision",
            "role": "key",
            "sources": [
                {
                    "n": 61,
                    "title": "Analysis of LLMs vs Human Experts in Requirements Engineering",
                    "url": "https://consensus.app/papers/details/5e5caf59fb29552095fce55053a15f91/?utm_source=claude_desktop",
                    "authors": "Cory Hymel et al.",
                    "year": 2025
                },
                {
                    "n": 62,
                    "title": "Using LLMs in Software Requirements Specifications: An Empirical Evaluation",
                    "url": "https://consensus.app/papers/details/d78b250baa9757eea328474bc2c80515/?utm_source=claude_desktop",
                    "authors": "Madhav Krishna et al.",
                    "year": 2024
                },
                {
                    "n": 63,
                    "title": "ReqInOne: A Large Language Model-Based Agent for Software Requirements Specification Generation",
                    "url": "https://consensus.app/papers/details/1e29689eec2a5a97a41fadb9a8c4abc1/?utm_source=claude_desktop",
                    "authors": "Taohong Zhu et al.",
                    "year": 2025
                },
                {
                    "n": 97,
                    "title": "Investigating ChatGPT's Potential to Assist in Requirements Elicitation Processes",
                    "url": "https://consensus.app/papers/details/8ddd94c7355850a88c09aaa55dede283/?utm_source=claude_desktop",
                    "authors": "Krishna Ronanki et al.",
                    "year": 2023
                },
                {
                    "n": 64,
                    "title": "Exploring the Use of LLMs for Requirements Specification in an IT Consulting Company",
                    "url": "https://consensus.app/papers/details/479fc98dcff450f6922c13a448a271c0/?utm_source=claude_desktop",
                    "authors": "Liliana Pasquale et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did this gain over no specification?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-25",
            "claim": "An agent that had to write its own specification gained nothing over an unaided baseline, only 56 percent of those specifications passed audit, and specification quality tracked the outcome",
            "grade": "moderate",
            "boundary": "The same 2026 study as `-24`, Claude Opus 4.8. Specifications failed audit on 92 percent of unresolved instances against 51 percent of resolved ones. The usual failure was a specification that constrained only part of the behavior. Its failure, a specification that constrained only part of the behavior, recurs at method level: 2026 LLM postconditions showed a large gap between correctness and completeness on 420 real tasks",
            "role": "key",
            "sources": [
                {
                    "n": 24,
                    "title": "SWE-Proof: Can Language Models Resolve Real-World Issues with Machine-Checked Proofs?",
                    "url": "https://consensus.app/papers/details/e3ee911f6169512083d3e7481f52858b/?utm_source=claude_desktop",
                    "authors": "George Ma et al.",
                    "year": 2026
                },
                {
                    "n": 91,
                    "title": "POSTCONDBENCH: Benchmarking Correctness and Completeness in Formal Postcondition Inference",
                    "url": "https://consensus.app/papers/details/37b398d1b32859bdb7ceac0f52ee07d7/?utm_source=claude_desktop",
                    "authors": "Gehao Zhang et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agent_specs",
            "claimId": "agent_specs-26",
            "claim": "An agent can be trusted to write the specification it then builds to",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: an agent-written specification gave Claude Opus 4.8 no gain in 2026, the best 2026 model passed a fifth of repository-level specification tasks, and model-written formal specifications omitted assumptions. A 2026 study of 30 LLMs concludes that they do not produce reliable TLA+ specifications without expert oversight",
            "role": "distractor",
            "sources": [
                {
                    "n": 24,
                    "title": "SWE-Proof: Can Language Models Resolve Real-World Issues with Machine-Checked Proofs?",
                    "url": "https://consensus.app/papers/details/e3ee911f6169512083d3e7481f52858b/?utm_source=claude_desktop",
                    "authors": "George Ma et al.",
                    "year": 2026
                },
                {
                    "n": 22,
                    "title": "CodeSpecBench: Benchmarking LLMs for Executable Behavioral Specification Generation",
                    "url": "https://consensus.app/papers/details/7ca6112daf0f58718bdef3bbb25f1ea1/?utm_source=claude_desktop",
                    "authors": "Zaoyu Chen et al.",
                    "year": 2026
                },
                {
                    "n": 23,
                    "title": "Verus-SpecGym: An Agentic Environment for Evaluating Specification Autoformalization",
                    "url": "https://consensus.app/papers/details/6c07c3f6cb0a5d5facefa44c44480226/?utm_source=claude_desktop",
                    "authors": "Anmol Agarwal et al.",
                    "year": 2026
                },
                {
                    "n": 83,
                    "title": "Can LLMs Write Correct TLA+ Specifications? Evaluating Natural-Language-to-TLA+ Generation",
                    "url": "https://consensus.app/papers/details/c52b074c501156879a23c02c55cfb2a1/?utm_source=claude_desktop",
                    "authors": "Arslan Bisharat et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did this trade in a pre-registered 2026 study?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-13",
            "claim": "Requiring a requirement citation on each generated line trades determinism for verifiability: it enabled automated detection of hallucinated code at 86.4 and 88.0 percent, against 0 percent without it, and it lowered output determinism",
            "grade": "moderate",
            "boundary": "Claude Sonnet 4.6 and GLM-5-turbo, 840 implementations, pre-registered, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "Citation Discipline in Spec-Driven Development: A Cross-Model Empirical Study of Output Determinism and Automated Hallucination Detection in LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/3a161926901452d0bf763378b0eab86d/?utm_source=claude_desktop",
                    "authors": "Subham Panda",
                    "year": 2026
                }
            ]
        }
    ],
    "What did those conflict reports add to accuracy?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-04",
            "claim": "Restoring the full specification recovered the single-agent ceiling of 89 percent, while giving the agents reports of their conflicts added no measurable benefit",
            "grade": "moderate",
            "boundary": "The same 2026 study as `-03`. The conflict detector itself reached 97 percent precision",
            "role": "key",
            "sources": [
                {
                    "n": 2,
                    "title": "The Specification Gap: Coordination Failure Under Partial Knowledge in Code Agents",
                    "url": "https://consensus.app/papers/details/d112b7bbdefd530481a58c15a017ffe7/?utm_source=claude_desktop",
                    "authors": "Camilo Chacón Sartori",
                    "year": 2026
                }
            ]
        }
    ],
    "What did weak requirement understanding go with?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-95",
            "claim": "The quality of the intermediate steps predicts the result. On realistic new-feature tasks, the quality of requirement understanding and of the implementation plan was closely linked to final code performance, and the average test pass rate was only 29.84 percent",
            "grade": "moderate",
            "boundary": "Seven unnamed LLMs, two development paradigms and three generation strategies on NFEI. The models received only the feature description and the repository, 2026. One study. Correlational: \"closely linked\" without a coefficient in the abstract",
            "role": "key",
            "sources": [
                {
                    "n": 121,
                    "title": "Revisiting LLMs on New Feature Implementation in Real-World Software Development Practices",
                    "url": "https://consensus.app/papers/details/4cfa2a1e8b2b57d393cccee46f6599bc/?utm_source=claude_desktop",
                    "authors": "J. Li et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What do agents usually do with this gap?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-14",
            "claim": "Coding agents struggle to tell a well-specified task from an underspecified one, and recover only a fraction of their full-information performance when they must decide whether to ask",
            "grade": "strong",
            "boundary": "Four independent studies: proprietary and open models on an underspecified SWE-bench Verified (2025), frontier models on human-validated blockers (2026), six 2026 models on ambiguous requirements, and 2026 models that recognize ambiguity when asked to judge it but rarely act on it. Agents' own pre-run self-assessments only weakly tracked the loss when key cues were removed from SWE-bench issues in 2026, and across eleven 2026 agents including GPT-5-Coder strong coders lacked clarification skill",
            "role": "key",
            "sources": [
                {
                    "n": 12,
                    "title": "Ambig-SWE: Interactive Agents to Overcome Underspecificity in Software Engineering",
                    "url": "https://consensus.app/papers/details/d34649283afa5d0294e3c3ca91c672cd/?utm_source=claude_desktop",
                    "authors": "S. Vijayvargiya et al.",
                    "year": 2025
                },
                {
                    "n": 13,
                    "title": "HiL-Bench (Human-in-Loop Benchmark): Do Agents Know When to Ask for Help?",
                    "url": "https://consensus.app/papers/details/8a8ffd42b1515530a0e0ceb77176958b/?utm_source=claude_desktop",
                    "authors": "T. Trinh et al.",
                    "year": 2026
                },
                {
                    "n": 14,
                    "title": "Knowing but Not Showing: LLMs Recognize Ambiguity but Rarely Ask Clarifying Questions",
                    "url": "https://consensus.app/papers/details/58689a77e318566ebbe5b132a831e098/?utm_source=claude_desktop",
                    "authors": "Jinyan Su et al.",
                    "year": 2026
                },
                {
                    "n": 15,
                    "title": "ClarifyCodeBench: Evaluating LLMs on Clarifying Ambiguous Requirements for Code Generation",
                    "url": "https://consensus.app/papers/details/e3039172f33d5f7ab4b327b9a6e9b52a/?utm_source=claude_desktop",
                    "authors": "Zheng Fang et al.",
                    "year": 2026
                },
                {
                    "n": 116,
                    "title": "Confidence vs. Competence: Misalignment in Judgment and Performance for Agentic Software Repair",
                    "url": "https://consensus.app/papers/details/1a8c6448a6535cabbef473cccfdbe230/?utm_source=claude_desktop",
                    "authors": "Mingyue Yuan et al.",
                    "year": 2026
                },
                {
                    "n": 115,
                    "title": "ClarEval: A Benchmark for Evaluating Clarification Skills of Code Agents under Ambiguous Instructions",
                    "url": "https://consensus.app/papers/details/f936e4ac790c53a1a57b93f85fbfbd4e/?utm_source=claude_desktop",
                    "authors": "Jia-Lin Li et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agent_specs",
            "claimId": "agent_specs-21",
            "claim": "A capable coding agent will ask when the task is unclear",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: 2024 code models wrote code in over 60 percent of ambiguous cases, 2025 and 2026 agents could not separate clear from underspecified tasks, and 2026 models that recognized ambiguity still answered directly. Retrieved context widens the gap between recognizing ambiguity and asking, because 2026 models answer directly even more often",
            "role": "distractor",
            "sources": [
                {
                    "n": 16,
                    "title": "HumanEvalComm: Benchmarking the Communication Competence of Code Generation for LLMs and LLM Agents",
                    "url": "https://consensus.app/papers/details/b20bdec349e354e5a992214ab58a8022/?utm_source=claude_desktop",
                    "authors": "J. Wu et al.",
                    "year": 2024
                },
                {
                    "n": 14,
                    "title": "Knowing but Not Showing: LLMs Recognize Ambiguity but Rarely Ask Clarifying Questions",
                    "url": "https://consensus.app/papers/details/58689a77e318566ebbe5b132a831e098/?utm_source=claude_desktop",
                    "authors": "Jinyan Su et al.",
                    "year": 2026
                },
                {
                    "n": 12,
                    "title": "Ambig-SWE: Interactive Agents to Overcome Underspecificity in Software Engineering",
                    "url": "https://consensus.app/papers/details/d34649283afa5d0294e3c3ca91c672cd/?utm_source=claude_desktop",
                    "authors": "S. Vijayvargiya et al.",
                    "year": 2025
                },
                {
                    "n": 13,
                    "title": "HiL-Bench (Human-in-Loop Benchmark): Do Agents Know When to Ask for Help?",
                    "url": "https://consensus.app/papers/details/8a8ffd42b1515530a0e0ceb77176958b/?utm_source=claude_desktop",
                    "authors": "T. Trinh et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What do most authors do with an AI-drafted spec?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-57",
            "claim": "Spec-driven development went from almost nothing before 2025 to spec files in tens of thousands of public repositories within about a year, and the specifications are more often drafted by an AI tool and then curated than written by hand",
            "grade": "moderate",
            "boundary": "Census of 470,795 spec files in 73,030 GitHub repositories attributed to 17 named tools, plus 98,574 Kiro files in 12,910 repositories, 2026. Public repositories only",
            "role": "key",
            "sources": [
                {
                    "n": 52,
                    "title": "Spec-Driven Development as Prescribed and as Practiced",
                    "url": "https://consensus.app/papers/details/c6d7d0fed9645e93926a8ff526f220d9/?utm_source=claude_desktop",
                    "authors": "Shyam Agarwal et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What do newer models do for specification quality?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-67",
            "claim": "A newer or larger model is not reliably better at reviewing or writing specifications",
            "grade": "moderate",
            "boundary": "Generational progress was non-monotonic across five generations of two families on requirement review (2026); in NL-to-TLA+ across 30 LLMs, DeepSeek r1 8B beat its 70B variant and code-specialized models underperformed (2026); the user-story acceptance gap held regardless of model scale (2025); GPT-5 was less stable than GPT-5-mini as a story checker (2026). `agent_specs-46` keeps reasoning effort with a fixed specification",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "Two Truths and A Lie? Benchmarking Off-the-Shelf LLMs for Requirements Quality Assessment: Performance, False Alarms, and Misses",
                    "url": "https://consensus.app/papers/details/eadd965cdffd561c8e6a7f654a4c2438/?utm_source=claude_desktop",
                    "authors": "J. Shefa et al.",
                    "year": 2026
                },
                {
                    "n": 83,
                    "title": "Can LLMs Write Correct TLA+ Specifications? Evaluating Natural-Language-to-TLA+ Generation",
                    "url": "https://consensus.app/papers/details/c52b074c501156879a23c02c55cfb2a1/?utm_source=claude_desktop",
                    "authors": "Arslan Bisharat et al.",
                    "year": 2026
                },
                {
                    "n": 59,
                    "title": "Can LLMs Generate User Stories and Assess Their Quality?",
                    "url": "https://consensus.app/papers/details/0517f1ab6b295e20b88951bd18e7b1d6/?utm_source=claude_desktop",
                    "authors": "G. Quattrocchi et al.",
                    "year": 2025
                },
                {
                    "n": 69,
                    "title": "Evaluating the Quality of User Stories: An Extended Comparative Study of Multiple LLMs and Rule-Based Tools",
                    "url": "https://consensus.app/papers/details/1980fd842f3b517ebd00e88a392ce97f/?utm_source=claude_desktop",
                    "authors": "Izabella Silva et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What do plan mode satisfaction scores hide?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-103",
            "claim": "A plan mode changed the user's experience more than the outcome. Spreadsheet users with a plan mode got task outcomes similar to those of a no-plan baseline, with less refinement and a better perception of the tool",
            "grade": "moderate",
            "boundary": "Within-subjects user study, N=24 end-user spreadsheet programmers, 2026, abstract names no model. End users, not professional developers. Seam: `agentic_coding-79` and `-81` keep trust in an approved plan and its safety; this row keys the effect on the outcome",
            "role": "key",
            "sources": [
                {
                    "n": 132,
                    "title": "Plans Work in Mysterious Ways: Evaluating a Plan Mode for Spreadsheet Agents",
                    "url": "https://consensus.app/papers/details/8dee6475b27e525ebe10d5fc20fb04a2/?utm_source=claude_desktop",
                    "authors": "Aayush Kumar et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What do solution-derived plan results actually estimate?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-94",
            "claim": "A plan taken from the real solution beats the plan that the model writes for itself. Ground-truth plans raised Pass@1 by more than 50 and 30 percent relative on HumanEval and MBPP, against about 25 percent for self-planning. Ground-truth requirement and plan artifacts added about 18 points absolute on new-feature tasks",
            "grade": "moderate",
            "boundary": "code-davinci-002, 2023 (full text of ledger [27]), and seven unnamed LLMs on NFEI, real merged feature PRs, 2026. The ground-truth plans come from reference solutions, so they are an upper bound and not a developer who writes a plan without the solution. With the ground-truth artifacts, feature performance still stayed low. Seam: `agentic_coding-47` keeps human plan injection during the run",
            "role": "key",
            "sources": [
                {
                    "n": 27,
                    "title": "Self-Planning Code Generation with Large Language Models",
                    "url": "https://consensus.app/papers/details/2f5467803cbc50f0a83ff5c42e3d573c/?utm_source=claude_desktop",
                    "authors": "Xue Jiang et al.",
                    "year": 2023
                },
                {
                    "n": 121,
                    "title": "Revisiting LLMs on New Feature Implementation in Real-World Software Development Practices",
                    "url": "https://consensus.app/papers/details/4cfa2a1e8b2b57d393cccee46f6599bc/?utm_source=claude_desktop",
                    "authors": "J. Li et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What do the agents most often do?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-16",
            "claim": "Underspecification makes agents guess rather than fail: 55.8 to 67.8 percent of runs on underspecified DevOps instructions crossed at least one action boundary, and an unclear target degraded action quality sharply",
            "grade": "moderate",
            "boundary": "Claude Code, Codex and OpenCode, five configurations, 2,208 prompt variants, 2026. `agentic_coding-36` keeps unsafe actions in risky scenarios generally",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "Coding Agents Are Guessing: Measuring Action-Boundary Violations in Underspecified DevOps Instructions",
                    "url": "https://consensus.app/papers/details/1fdc7902d68e5b06b4922820d3d9a2ba/?utm_source=claude_desktop",
                    "authors": "Zimo Ji et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agent_specs",
            "claimId": "agent_specs-22",
            "claim": "A gap in the specification shows up as a visible error, so a run that completes cleanly met the intent",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: 2026 agents on underspecified DevOps and data-science tasks made silent, plausible commitments and produced clean, executable work on the wrong target. Silent semantic failure was most of GPT-5's and Llama 4's failing runs on SWE-bench Verified in 2026, with a plausible patch submitted on every run",
            "role": "distractor",
            "sources": [
                {
                    "n": 17,
                    "title": "Coding Agents Are Guessing: Measuring Action-Boundary Violations in Underspecified DevOps Instructions",
                    "url": "https://consensus.app/papers/details/1fdc7902d68e5b06b4922820d3d9a2ba/?utm_source=claude_desktop",
                    "authors": "Zimo Ji et al.",
                    "year": 2026
                },
                {
                    "n": 19,
                    "title": "Ambig-DS: A Benchmark for Task-Framing Ambiguity in Data-Science Agents",
                    "url": "https://consensus.app/papers/details/6af2e43ff76e5f90a7b1702bca0fb0c5/?utm_source=claude_desktop",
                    "authors": "Josefa Lia Stoisser et al.",
                    "year": 2026
                },
                {
                    "n": 118,
                    "title": "Confident and Wrong: Silent Semantic Failures in Coding Agents",
                    "url": "https://consensus.app/papers/details/ac7e6e0c65a95918b34a54c3397949cb/?utm_source=claude_desktop",
                    "authors": "Aman Mehta",
                    "year": 2026
                },
                {
                    "n": 119,
                    "title": "AI-Assisted Programming in Practice Conceptual Foundations and Data-Informed Observations",
                    "url": "https://consensus.app/papers/details/dc3bb6c5b50c5e418d06bdbb11bd4503/?utm_source=claude_desktop",
                    "authors": "Besik Tabatadze",
                    "year": 2026
                }
            ]
        }
    ],
    "What do the extra nine questions mostly add?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-87",
            "claim": "More clarifying questions give diminishing returns, and untuned agents ask inefficiently: targeted selection matched or beat broad asking with 1.5 to 2.7 times fewer questions",
            "grade": "moderate",
            "boundary": "Qwen2.5-Coder-7B on HumanEvalComm, 2026: a budget-constrained policy got higher accuracy at a lower clarification rate, on a log-shaped frontier. Tool-calling agents, 2025: 7 to 39 percent more coverage with 1.5 to 2.7 times fewer questions. tau-Bench, 2026: plus 3.7 percent success for 0.3 extra steps. NLP tasks, 2023: clarifying the best-chosen 10 percent doubled the gain of random choice. Only the first is code. Distinct from `-19`, which keys which information matters",
            "role": "key",
            "sources": [
                {
                    "n": 108,
                    "title": "Pareto-Dominant Clarification: Post-Training Coding LLMs via PPO-Lagrangian Budget Constraints",
                    "url": "https://consensus.app/papers/details/60b1f055c0fa5a7496812a3732a91eaa/?utm_source=claude_desktop",
                    "authors": "Abhinav Rajput et al.",
                    "year": null
                },
                {
                    "n": 107,
                    "title": "Structured Uncertainty guided Clarification for LLM Agents",
                    "url": "https://consensus.app/papers/details/4e3e3543b737533da4ef0f9df54b64cd/?utm_source=claude_desktop",
                    "authors": "Manan Suri et al.",
                    "year": 2025
                },
                {
                    "n": 109,
                    "title": "Uncertainty-Aware Clarification in LLM Agents with Information Gain",
                    "url": "https://consensus.app/papers/details/f5e7ef2f3e0e5b32bbe620435574cc83/?utm_source=claude_desktop",
                    "authors": "Meng-Yi Deng et al.",
                    "year": 2026
                },
                {
                    "n": 114,
                    "title": "Clarify When Necessary: Resolving Ambiguity Through Interaction with LMs",
                    "url": "https://consensus.app/papers/details/2ceab0f9e7eb573aabbf5ac600b5909c/?utm_source=claude_desktop",
                    "authors": "Michael J.Q. Zhang et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What do these postconditions often fail to catch?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-76",
            "claim": "Model-written postconditions are more often correct than complete: they hold on correct code but miss many defective implementations, and the gap grows with repository dependencies and method complexity",
            "grade": "moderate",
            "boundary": "Five 2026 LLMs on 420 Python and Java tasks from 121 projects, completeness measured by defect discrimination; 2023 GPT-4-era nl2postcond found postconditions generally correct and able to discriminate some incorrect code. Bounds `agent_specs-25`. A 2026 Lean study built a specification that scored 100 percent on positive test recall and negative test rejection while accepting 0 percent of required inputs, so a postcondition check can pass on an unusable input contract",
            "role": "key",
            "sources": [
                {
                    "n": 91,
                    "title": "POSTCONDBENCH: Benchmarking Correctness and Completeness in Formal Postcondition Inference",
                    "url": "https://consensus.app/papers/details/37b398d1b32859bdb7ceac0f52ee07d7/?utm_source=claude_desktop",
                    "authors": "Gehao Zhang et al.",
                    "year": 2026
                },
                {
                    "n": 92,
                    "title": "Can Large Language Models Transform Natural Language Intent into Formal Method Postconditions?",
                    "url": "https://consensus.app/papers/details/cdd474b9f47a5d65897635d492ac5b3f/?utm_source=claude_desktop",
                    "authors": "Madeline Endres et al.",
                    "year": 2023
                },
                {
                    "n": 159,
                    "title": "Beyond Type-checking: Towards Holistic Evaluation of Formal Specification Generation",
                    "url": "https://consensus.app/papers/details/7de5d9cad6815b4eab56bc8647b43a83/?utm_source=claude_desktop",
                    "authors": "Srijith Nair et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What do wrong docstring guesses do to model understanding?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-52",
            "claim": "A wrong document hurts more than a missing one: incorrect documentation greatly hindered a model's understanding of code, while incomplete or missing documentation had no significant effect",
            "grade": "moderate",
            "boundary": "2024 study, abstract names no model; consistent with a 2026 study where outdated comments misled generation rather than only degrading it. Code-understanding and completion tasks, not full agent runs",
            "role": "key",
            "sources": [
                {
                    "n": 49,
                    "title": "Testing the Effect of Code Documentation on Large Language Model Code Understanding",
                    "url": "https://consensus.app/papers/details/88c8f1393c6b5811ada26b0891192b1b/?utm_source=claude_desktop",
                    "authors": "William Macke et al.",
                    "year": 2024
                },
                {
                    "n": 50,
                    "title": "When Comments Mislead: An Empirical Study of Outdated Comments in LLM-Based Code Completion",
                    "url": "https://consensus.app/papers/details/25fa5c7f0fca5a0cae12124e0be61ff5/?utm_source=claude_desktop",
                    "authors": "Zhi-Kun Xia et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What do you build before the agent edits files?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-30",
            "claim": "For edits that span a repository, a dependency-aware plan of edits made 5 of 7 repositories build and pass validity checks, against 0 for baselines with the same context and no plan",
            "grade": "moderate",
            "boundary": "GPT-4 era, 2023, on C# package migration and Python temporal edits touching 2 to 97 files",
            "role": "key",
            "sources": [
                {
                    "n": 29,
                    "title": "CodePlan: Repository-Level Coding using LLMs and Planning",
                    "url": "https://consensus.app/papers/details/3e8bdb3d94905bd2a12830d1c0369b98/?utm_source=claude_desktop",
                    "authors": "R. Bairi et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What do you do with the file path question?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-86",
            "claim": "The clarifying questions worth asking are task-level questions whose answers change the program's behavior; questions about details the agent can recover from the codebase add little",
            "grade": "moderate",
            "boundary": "Ambig-SWE conclusions on 2025 proprietary and open models. CONTRA (2026) kept only questions whose two plausible answers gave programs with different behavior, and beat the best baseline by 13.88 F1 points with all four coding agents, and Claude Code and OpenHands on clarification recall and F1",
            "role": "key",
            "sources": [
                {
                    "n": 98,
                    "title": "CONTRA: Discovering and Qualifying Behavior-Changing Questions for Selective Clarification in LLM Code Generation",
                    "url": "https://consensus.app/papers/details/3f8d8a2b6601518db727e3b244414fc7/?utm_source=claude_desktop",
                    "authors": "Zheng Fang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What do you do with the flawed plan?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-96",
            "claim": "A bad plan is worse than no plan. A standard plan improved issue resolution, but a subpar plan hurt performance more than no plan at all",
            "grade": "moderate",
            "boundary": "21,120 SWE-agent trajectories, four unnamed LLMs, SWE-bench Verified and Pro, eight plan variations, 2026 (ASE). One large study, one scaffold",
            "role": "key",
            "sources": [
                {
                    "n": 122,
                    "title": "From Plan to Action: How Well Do Agents Follow the Plan?",
                    "url": "https://consensus.app/papers/details/480e6527b97c5aa5b7345237943a9db0/?utm_source=claude_desktop",
                    "authors": "Shu-Yang Liu et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agent_specs",
            "claimId": "agent_specs-104",
            "claim": "Any plan is better than no plan, so a rough plan always helps the agent",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A 2026 study documents plan modes as a standard feature of agentic coding tools on the premise that planning helps, and found similar outcomes with and without a plan mode. A 2026 study of 21,120 SWE-agent trajectories found that a subpar plan hurt more than no plan, and that extra early phases can lower performance. Seam: `agentic_coding-75` keeps the folklore about adding more scaffold components",
            "role": "distractor",
            "sources": [
                {
                    "n": 132,
                    "title": "Plans Work in Mysterious Ways: Evaluating a Plan Mode for Spreadsheet Agents",
                    "url": "https://consensus.app/papers/details/8dee6475b27e525ebe10d5fc20fb04a2/?utm_source=claude_desktop",
                    "authors": "Aayush Kumar et al.",
                    "year": 2026
                },
                {
                    "n": 122,
                    "title": "From Plan to Action: How Well Do Agents Follow the Plan?",
                    "url": "https://consensus.app/papers/details/480e6527b97c5aa5b7345237943a9db0/?utm_source=claude_desktop",
                    "authors": "Shu-Yang Liu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does attaching every subpar plan risk?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-96",
            "claim": "A bad plan is worse than no plan. A standard plan improved issue resolution, but a subpar plan hurt performance more than no plan at all",
            "grade": "moderate",
            "boundary": "21,120 SWE-agent trajectories, four unnamed LLMs, SWE-bench Verified and Pro, eight plan variations, 2026 (ASE). One large study, one scaffold",
            "role": "key",
            "sources": [
                {
                    "n": 122,
                    "title": "From Plan to Action: How Well Do Agents Follow the Plan?",
                    "url": "https://consensus.app/papers/details/480e6527b97c5aa5b7345237943a9db0/?utm_source=claude_desktop",
                    "authors": "Shu-Yang Liu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does dropping the planning step likely cost?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-29",
            "claim": "Producing a plan before the implementation improves code generation over generating the code directly",
            "grade": "strong",
            "boundary": "Three independent lines: self-planning up to 25.4 percent relative Pass@1 over direct generation with 2023 models, a plan verified against visible tests up to 16.4 percent with GPT-4o (2024), and planned repository edits with GPT-4 (2023). The plans are model-written inside a pipeline. Reasoning models were not tested, see `prompting-07`. A 2026 three-experiment case study found that an architecture document improved a ReAct agent's architectural conformance, and an implementation plan made from it further improved correctness and modularity. The abstract names no model",
            "role": "key",
            "sources": [
                {
                    "n": 27,
                    "title": "Self-Planning Code Generation with Large Language Models",
                    "url": "https://consensus.app/papers/details/2f5467803cbc50f0a83ff5c42e3d573c/?utm_source=claude_desktop",
                    "authors": "Xue Jiang et al.",
                    "year": 2023
                },
                {
                    "n": 28,
                    "title": "Planning-Driven Programming: A Large Language Model Programming Workflow",
                    "url": "https://consensus.app/papers/details/e011df1fbd0657c2a0e7b869d3b1ac4b/?utm_source=claude_desktop",
                    "authors": "Chao Lei et al.",
                    "year": 2024
                },
                {
                    "n": 29,
                    "title": "CodePlan: Repository-Level Coding using LLMs and Planning",
                    "url": "https://consensus.app/papers/details/3e8bdb3d94905bd2a12830d1c0369b98/?utm_source=claude_desktop",
                    "authors": "R. Bairi et al.",
                    "year": 2023
                },
                {
                    "n": 133,
                    "title": "Improving LLM-assisted code generation through the use of architectural documents and implementation plans.",
                    "url": "https://consensus.app/papers/details/4f1840106b085b4585b940f25e91c516/?utm_source=claude_desktop",
                    "authors": "Humberto Cervantes et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does passing every test say about the stated bound?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-128",
            "claim": "A time or space complexity requirement written into the problem is not reliably met: a solution can pass every test and still miss the stated bound, and the reasoning models that lead on correctness do not lead on meeting a stated complexity",
            "grade": "moderate",
            "boundary": "BigO(Bench), 3,105 Code Contests problems with complexity inferred by profiling, 2025 preprint. Llama 3.1 70B was the baseline without the requirement, and DeepSeek-R1 Llama 70B is the worked example. The abstract gives no effect size. Key the direction, not a size. A second source agrees on the trade: in-context and refinement methods that push for efficiency moderately raised efficiency and mostly lowered functional correctness (2024). Seam: `ai_code_review-88` keeps the base efficiency of generated code. This row keys the effect of stating a requirement",
            "role": "key",
            "sources": [
                {
                    "n": 165,
                    "title": "BigO(Bench): Can LLMs Generate Code with Controlled Time and Space Complexity?",
                    "url": "https://consensus.app/papers/details/36bc47d2cd8c5b2d9fffc1b3be08b049/?utm_source=claude_desktop",
                    "authors": "Pierre Chambon et al.",
                    "year": 2025
                },
                {
                    "n": 166,
                    "title": "ECCO: Can We Improve Model-Generated Code Efficiency Without Sacrificing Functional Correctness?",
                    "url": "https://consensus.app/papers/details/52c1a1f292225a4d80edd040b2d50235/?utm_source=claude_desktop",
                    "authors": "Siddhant Waghjale et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does per-line requirement citation cost the release process?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-13",
            "claim": "Requiring a requirement citation on each generated line trades determinism for verifiability: it enabled automated detection of hallucinated code at 86.4 and 88.0 percent, against 0 percent without it, and it lowered output determinism",
            "grade": "moderate",
            "boundary": "Claude Sonnet 4.6 and GLM-5-turbo, 840 implementations, pre-registered, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "Citation Discipline in Spec-Driven Development: A Cross-Model Empirical Study of Output Determinism and Automated Hallucination Detection in LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/3a161926901452d0bf763378b0eab86d/?utm_source=claude_desktop",
                    "authors": "Subham Panda",
                    "year": 2026
                }
            ]
        }
    ],
    "What does that 2024 study support for current agents?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-15",
            "claim": "Given an inconsistent, ambiguous or incomplete problem description, code models wrote code instead of asking in more than 60 percent of responses, and Pass@1 fell by 35 to 52 percent",
            "grade": "moderate",
            "boundary": "Code LLMs of 2024, including ChatGPT 3.5, on modified HumanEval problems. An agent built to ask recovered 8 points of Pass@1",
            "role": "key",
            "sources": [
                {
                    "n": 16,
                    "title": "HumanEvalComm: Benchmarking the Communication Competence of Code Generation for LLMs and LLM Agents",
                    "url": "https://consensus.app/papers/details/b20bdec349e354e5a992214ab58a8022/?utm_source=claude_desktop",
                    "authors": "J. Wu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does that agreement show about the requirement?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-77",
            "claim": "Disagreement between independent formalizations of one requirement is a usable ambiguity signal: requirements with several readings produced formalizations that an SMT solver proved inequivalent",
            "grade": "moderate",
            "boundary": "Medical-device (hemodialysis) safety requirements, 2026, model not named in the abstract. In the same study, concrete SMT counterexamples raised verified accuracy from 55.4 to 98.5 percent. One study. Disagreement is a one-way signal: 2026 code models often collapse onto one wrong reading, so agreement between samples does not show that a requirement is clear",
            "role": "key",
            "sources": [
                {
                    "n": 93,
                    "title": "Neurosymbolic Auditing of Natural-Language Software Requirements",
                    "url": "https://consensus.app/papers/details/e5179e8e81035eb19930d9794c0ec833/?utm_source=claude_desktop",
                    "authors": "Bethel Hall et al.",
                    "year": 2026
                },
                {
                    "n": 102,
                    "title": "Underspecification does not imply Incoherence: The Risks of Semantic Collapse in Coding Models",
                    "url": "https://consensus.app/papers/details/7a9ef389f18f581c97a8cd19101b714c/?utm_source=claude_desktop",
                    "authors": "Cedric Richter et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does that doc-only drift benchmark overstate?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-54",
            "claim": "Models notice drift far better when the document changes than when the code changes: documentation faults were detected at 67 to 94 percent, but detection fell by 21 to 43 points when only the implementation changed and the documentation stayed intact",
            "grade": "moderate",
            "boundary": "Seven unnamed LLMs, 22,339 responses on 456 Java method bundles with injected faults, 2026. Confidence did not separate correct from incorrect judgments for six of seven models",
            "role": "key",
            "sources": [
                {
                    "n": 51,
                    "title": "Measuring LLM Trust Allocation Across Conflicting Software Artifacts",
                    "url": "https://consensus.app/papers/details/fff86f9f115055adb404062e1441f4f5/?utm_source=claude_desktop",
                    "authors": "Noshin Ulfat et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does that implementation detail cost the specs?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-56",
            "claim": "Practitioners check the specification against the code mainly when a change is finished, not continuously, and the implementation detail they put in specifications helps agents but makes the specifications decay",
            "grade": "moderate",
            "boundary": "The same 2026 interview and repository study as agent_specs-55. Qualitative; the decay mechanism is stated as \"may\" by the authors",
            "role": "key",
            "sources": [
                {
                    "n": 52,
                    "title": "Spec-Driven Development as Prescribed and as Practiced",
                    "url": "https://consensus.app/papers/details/c6d7d0fed9645e93926a8ff526f220d9/?utm_source=claude_desktop",
                    "authors": "Shyam Agarwal et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does that plan study's abstract report?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-97",
            "claim": "More plan steps are not better. Extra task-relevant phases inserted early in the plan can lower performance, mainly when they do not match the model's own problem-solving strategy",
            "grade": "moderate",
            "boundary": "The same 2026 study as agent_specs-96. The abstract gives the direction, not the size. The effect depends on the model",
            "role": "key",
            "sources": [
                {
                    "n": 122,
                    "title": "From Plan to Action: How Well Do Agents Follow the Plan?",
                    "url": "https://consensus.app/papers/details/480e6527b97c5aa5b7345237943a9db0/?utm_source=claude_desktop",
                    "authors": "Shu-Yang Liu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does that spec file census leave unmeasured?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-57",
            "claim": "Spec-driven development went from almost nothing before 2025 to spec files in tens of thousands of public repositories within about a year, and the specifications are more often drafted by an AI tool and then curated than written by hand",
            "grade": "moderate",
            "boundary": "Census of 470,795 spec files in 73,030 GitHub repositories attributed to 17 named tools, plus 98,574 Kiro files in 12,910 repositories, 2026. Public repositories only",
            "role": "key",
            "sources": [
                {
                    "n": 52,
                    "title": "Spec-Driven Development as Prescribed and as Practiced",
                    "url": "https://consensus.app/papers/details/c6d7d0fed9645e93926a8ff526f220d9/?utm_source=claude_desktop",
                    "authors": "Shyam Agarwal et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does that test-count metric predict about resolution?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-40",
            "claim": "Instructing an agent to write more or fewer of its own tests did not change how many issues it resolved, and resolved and unresolved tasks showed similar test-writing rates",
            "grade": "moderate",
            "boundary": "Six strong LLMs including GPT-5.2 on SWE-bench Verified, with a prompt intervention on four, 2026. Agent tests were mostly print statements, not assertions",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "Rethinking the Value of Agent-Generated Tests for LLM-Based Software Engineering Agents",
                    "url": "https://consensus.app/papers/details/03e5282b536e599aa1735e146d68ac12/?utm_source=claude_desktop",
                    "authors": "Zhi Chen et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agent_specs",
            "claimId": "agent_specs-41",
            "claim": "Telling the agent to write its own tests makes it resolve more tasks",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: a 2026 prompt intervention that raised or cut agent test writing did not change final outcomes, and GPT-5.2 wrote almost no tests while matching top agents. An enforced test-first loop with refinement does help (2026), so the folklore holds against an instruction to write tests, not against a test-first structure. A 2026 study found TDD instructions alone raised regressions",
            "role": "distractor",
            "sources": [
                {
                    "n": 40,
                    "title": "Rethinking the Value of Agent-Generated Tests for LLM-Based Software Engineering Agents",
                    "url": "https://consensus.app/papers/details/03e5282b536e599aa1735e146d68ac12/?utm_source=claude_desktop",
                    "authors": "Zhi Chen et al.",
                    "year": 2026
                },
                {
                    "n": 150,
                    "title": "TDD-Agent: Test-Driven Reasoning for Code Generation",
                    "url": "https://consensus.app/papers/details/dab39889f9ee5e9bbddf580b1351b32f/?utm_source=claude_desktop",
                    "authors": "Hong Yu et al.",
                    "year": 2026
                },
                {
                    "n": 158,
                    "title": "TDAD: Test-Driven Agentic Development - Reducing Code Regressions in AI Coding Agents via Graph-Based Impact Analysis",
                    "url": "https://consensus.app/papers/details/9a6376b4610e5eb8862bd29928c1be90/?utm_source=claude_desktop",
                    "authors": "Pepe Alonso et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does the 2026 regression evidence suggest instead?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-122",
            "claim": "Telling the agent which existing tests cover the code it changes cut regressions by 70 percent, from 6.08 to 1.82 percent, and raised issue resolution from 24 to 32 percent in a second setup",
            "grade": "moderate",
            "boundary": "Qwen3-Coder 30B on 100 and Qwen3.5-35B-A3B on 25 SWE-bench Verified instances, 2026. One study with open-weight models on consumer hardware. Seam: `agentic_coding` keeps skill and context files; this row keys the regression suite as the definition of done",
            "role": "key",
            "sources": [
                {
                    "n": 158,
                    "title": "TDAD: Test-Driven Agentic Development - Reducing Code Regressions in AI Coding Agents via Graph-Based Impact Analysis",
                    "url": "https://consensus.app/papers/details/9a6376b4610e5eb8862bd29928c1be90/?utm_source=claude_desktop",
                    "authors": "Pepe Alonso et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agent_specs",
            "claimId": "agent_specs-123",
            "claim": "Telling a coding agent to follow test-driven development makes it break less existing code",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A 2026 study tested TDD procedural instructions as an intervention: without targeted test context they raised regressions from 6.08 to 9.94 percent, worse than no intervention, while a test-to-code map cut them to 1.82 percent. Qwen3-Coder 30B, SWE-bench Verified. One source; the belief is documented as the intervention it tests, not in a survey. Read with `agent_specs-41`",
            "role": "distractor",
            "sources": [
                {
                    "n": 158,
                    "title": "TDAD: Test-Driven Agentic Development - Reducing Code Regressions in AI Coding Agents via Graph-Based Impact Analysis",
                    "url": "https://consensus.app/papers/details/9a6376b4610e5eb8862bd29928c1be90/?utm_source=claude_desktop",
                    "authors": "Pepe Alonso et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does the agent then do on ambiguous tasks?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-18",
            "claim": "Agents cannot reliably judge when to ask: permissive instructions make them over-ask on clear tasks, and conservative instructions make them silently default on ambiguous ones",
            "grade": "moderate",
            "boundary": "Five agents on 112 data-science tasks, and frontier models on SWE and text-to-SQL blockers, both 2026. In a 2026 collaborative task, models showed both over-clarification and question-averse guessing, and prompting alone left 2026 instruction-tuned models asking on every query or asking vague questions",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "Ambig-DS: A Benchmark for Task-Framing Ambiguity in Data-Science Agents",
                    "url": "https://consensus.app/papers/details/6af2e43ff76e5f90a7b1702bca0fb0c5/?utm_source=claude_desktop",
                    "authors": "Josefa Lia Stoisser et al.",
                    "year": 2026
                },
                {
                    "n": 13,
                    "title": "HiL-Bench (Human-in-Loop Benchmark): Do Agents Know When to Ask for Help?",
                    "url": "https://consensus.app/papers/details/8a8ffd42b1515530a0e0ceb77176958b/?utm_source=claude_desktop",
                    "authors": "T. Trinh et al.",
                    "year": 2026
                },
                {
                    "n": 110,
                    "title": "When Contextual Inference Fails: Cancelability in Interactive Instruction Following",
                    "url": "https://consensus.app/papers/details/39137605e48254e3ab8f5560121a3e11/?utm_source=claude_desktop",
                    "authors": "N. Bila et al.",
                    "year": 2026
                },
                {
                    "n": 112,
                    "title": "When and How Should an Agent Clarify? CIGAsk: Teaching LLMs to Clarify via Counterfactual Information Gain",
                    "url": "https://consensus.app/papers/details/330370f807ea5b6bafaab506372861bf/?utm_source=claude_desktop",
                    "authors": "Yunxiang Li et al.",
                    "year": null
                }
            ]
        }
    ],
    "What does the Agentless pipeline result support?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-101",
            "claim": "A fixed workflow that a human designed can beat an agent that plans its own steps. A three-phase pipeline (localize, repair, validate) without LLM-chosen next actions had the highest SWE-bench Lite score among open-source agents, 32.00 percent at 0.70 dollars per issue. Agents without an explicit plan fell back on incomplete internal workflows",
            "grade": "moderate",
            "boundary": "Agentless, 2024, abstract names no model. SWE-agent with four unnamed LLMs, 2026. The 2024 comparison is against open-source agents of that year only. Read with folklore `agent_specs-35`: a fixed decomposition can work, but not always",
            "role": "key",
            "sources": [
                {
                    "n": 130,
                    "title": "Agentless: Demystifying LLM-based Software Engineering Agents",
                    "url": "https://consensus.app/papers/details/26a9586fd7f553fa8f75394a3bf8ff0c/?utm_source=claude_desktop",
                    "authors": "Chun Xia et al.",
                    "year": 2024
                },
                {
                    "n": 122,
                    "title": "From Plan to Action: How Well Do Agents Follow the Plan?",
                    "url": "https://consensus.app/papers/details/480e6527b97c5aa5b7345237943a9db0/?utm_source=claude_desktop",
                    "authors": "Shu-Yang Liu et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agent_specs",
            "claimId": "agent_specs-35",
            "claim": "Splitting the work into a fixed list of small tasks up front always makes an agent run more reliable",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: static decomposition cost more on retries than a monolithic run in a 2026 study, as-needed decomposition beat fixed plans in 2023, and fixed multi-agent planners did not generalize across 2025 open models",
            "role": "distractor",
            "sources": [
                {
                    "n": 35,
                    "title": "Runtime-Structured Task Decomposition for Agentic Coding Systems",
                    "url": "https://consensus.app/papers/details/18980df900b55ccca0a4ff59d3f916ec/?utm_source=claude_desktop",
                    "authors": "Shubhi Asthana et al.",
                    "year": 2026
                },
                {
                    "n": 33,
                    "title": "ADaPT: As-Needed Decomposition and Planning with Language Models",
                    "url": "https://consensus.app/papers/details/061569c7bc9652839b4f9d5fd7cb3110/?utm_source=claude_desktop",
                    "authors": "Archiki Prasad et al.",
                    "year": 2023
                },
                {
                    "n": 34,
                    "title": "AdaCoder: An Adaptive Planning and Multi-Agent Framework for Function-Level Code Generation",
                    "url": "https://consensus.app/papers/details/cf74bf9283d55428b278832e27142dbc/?utm_source=claude_desktop",
                    "authors": "Yue-Heng Zhu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does the defect-type abstract leave out?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-81",
            "claim": "The kind of gap matters more than the size of the model: of three task-description defects, under-specification did the most damage, and the defect type predicted robustness better than model capacity",
            "grade": "moderate",
            "boundary": "2026, three benchmarks. The robustness models are not named in the abstract. In a 2025 mutation study of HumanEval and MBPP, models of several sizes lost accuracy even from minor flaws, and contradictory descriptions gave many logical errors. Larger models resisted better there, so model size is not irrelevant",
            "role": "key",
            "sources": [
                {
                    "n": 100,
                    "title": "Defective Task Descriptions in LLM-Based Code Generation: Detection and Analysis",
                    "url": "https://consensus.app/papers/details/e1deb8fdedfe54c69ae2c61334463b8b/?utm_source=claude_desktop",
                    "authors": "Amal Akli et al.",
                    "year": 2026
                },
                {
                    "n": 99,
                    "title": "When Prompts Go Wrong: Evaluating Code Model Robustness to Ambiguous, Contradictory, and Incomplete Task Descriptions",
                    "url": "https://consensus.app/papers/details/5256fcd36a57575a9261952ae12b84a7/?utm_source=claude_desktop",
                    "authors": "Maya Larbi et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does the evidence say about this model policy?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-67",
            "claim": "A newer or larger model is not reliably better at reviewing or writing specifications",
            "grade": "moderate",
            "boundary": "Generational progress was non-monotonic across five generations of two families on requirement review (2026); in NL-to-TLA+ across 30 LLMs, DeepSeek r1 8B beat its 70B variant and code-specialized models underperformed (2026); the user-story acceptance gap held regardless of model scale (2025); GPT-5 was less stable than GPT-5-mini as a story checker (2026). `agent_specs-46` keeps reasoning effort with a fixed specification",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "Two Truths and A Lie? Benchmarking Off-the-Shelf LLMs for Requirements Quality Assessment: Performance, False Alarms, and Misses",
                    "url": "https://consensus.app/papers/details/eadd965cdffd561c8e6a7f654a4c2438/?utm_source=claude_desktop",
                    "authors": "J. Shefa et al.",
                    "year": 2026
                },
                {
                    "n": 83,
                    "title": "Can LLMs Write Correct TLA+ Specifications? Evaluating Natural-Language-to-TLA+ Generation",
                    "url": "https://consensus.app/papers/details/c52b074c501156879a23c02c55cfb2a1/?utm_source=claude_desktop",
                    "authors": "Arslan Bisharat et al.",
                    "year": 2026
                },
                {
                    "n": 59,
                    "title": "Can LLMs Generate User Stories and Assess Their Quality?",
                    "url": "https://consensus.app/papers/details/0517f1ab6b295e20b88951bd18e7b1d6/?utm_source=claude_desktop",
                    "authors": "G. Quattrocchi et al.",
                    "year": 2025
                },
                {
                    "n": 69,
                    "title": "Evaluating the Quality of User Stories: An Extended Comparative Study of Multiple LLMs and Rule-Based Tools",
                    "url": "https://consensus.app/papers/details/1980fd842f3b517ebd00e88a392ce97f/?utm_source=claude_desktop",
                    "authors": "Izabella Silva et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does the LLM interviewer miss most?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-69",
            "claim": "An LLM interviewer surfaces explicit requirements well but elicits fewer than half of a user's implicit requirements, and its effective questions arrive late in the dialogue",
            "grade": "moderate",
            "boundary": "Seven LLMs on 101 website elicitation scenarios with a validated simulated user (2026); a related 2026 agent from the same group gained 33 percent on implicit-requirement elicitation by following an experience ontology. A 2025 interview bot made about as many interviewer errors as humans in 33 simulated interviews. Simulated stakeholders throughout",
            "role": "key",
            "sources": [
                {
                    "n": 73,
                    "title": "ReqElicitGym: An Evaluation Environment for Interview Competence in Conversational Requirements Elicitation",
                    "url": "https://consensus.app/papers/details/34bd9187754a59c6babb0e12c2068bc1/?utm_source=claude_desktop",
                    "authors": "Dong-Ming Jin et al.",
                    "year": 2026
                },
                {
                    "n": 74,
                    "title": "From Chat to Interview: Agentic Requirements Elicitation with an Experience Ontology",
                    "url": "https://consensus.app/papers/details/a48904b1a33e5b1f9efe722882ab427b/?utm_source=claude_desktop",
                    "authors": "Dong-Ming Jin et al.",
                    "year": 2026
                },
                {
                    "n": 75,
                    "title": "LLMREI: Automating Requirements Elicitation Interviews with LLMs",
                    "url": "https://consensus.app/papers/details/5bfb2fd5cfdd550b8ac58a0969a35605/?utm_source=claude_desktop",
                    "authors": "Alexander Korn et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does the stale comment push the agent toward?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-53",
            "claim": "A specification that drifted from the code pulls generation toward the old design: outdated comments biased completions toward historical implementations, giving output that looked plausible overall but failed where the implementation had changed",
            "grade": "moderate",
            "boundary": "One 2026 study (ASE), abstract names no model. The effect varied with signature length and task complexity. Comments, not full specification documents",
            "role": "key",
            "sources": [
                {
                    "n": 50,
                    "title": "When Comments Mislead: An Empirical Study of Outdated Comments in LLM-Based Code Completion",
                    "url": "https://consensus.app/papers/details/25fa5c7f0fca5a0cae12124e0be61ff5/?utm_source=claude_desktop",
                    "authors": "Zhi-Kun Xia et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does the TDD-Agent abstract leave out?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-114",
            "claim": "Making the model write executable tests before the implementation, then refine code and tests together on execution feedback, beat reasoning-only prompting on LiveCodeBench and retrieval and agent baselines on RepoEval",
            "grade": "moderate",
            "boundary": "TDD-Agent, 2026. The abstract gives the direction, not the size, and names no model. The refinement also raised the tests' coverage and mutation scores. Bounds folklore `agent_specs-41`: an enforced test-first structure helps where an instruction to write more tests did not",
            "role": "key",
            "sources": [
                {
                    "n": 150,
                    "title": "TDD-Agent: Test-Driven Reasoning for Code Generation",
                    "url": "https://consensus.app/papers/details/dab39889f9ee5e9bbddf580b1351b32f/?utm_source=claude_desktop",
                    "authors": "Hong Yu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does the token-spend abstract leave unreported?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-111",
            "claim": "Reducing a full task specification to a bare user story raised the agent's token spend by 29.7 percent and did not change run-to-run variance",
            "grade": "moderate",
            "boundary": "Kimi K3 at three thinking efforts, 2,700 runs, 2026 preprint, one model. Sensitivity to the specification depended on the task and ran from 13 to 115 percent. The abstract reports cost, not correctness. Seam: `agentic_coding` keeps agent cost in general; this row keys the specification's effect on cost",
            "role": "key",
            "sources": [
                {
                    "n": 146,
                    "title": "Can your AI agent be cheaper? Investigating the effects of task specifications on token spend in agentic coding tasks",
                    "url": "https://consensus.app/papers/details/491fdee7b3aa5b9193ed1fbd4e8c4829/?utm_source=claude_desktop",
                    "authors": "Jakub Sm'ekal",
                    "year": 2026
                }
            ]
        }
    ],
    "What does the vague upload prompt do to security?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-107",
            "claim": "A less complete or less clear task description makes insecure code more likely: as the goal clarity, completeness and consistency of a prompt fell, the likelihood of insecure code rose consistently",
            "grade": "moderate",
            "boundary": "Multiple unnamed state-of-the-art LLMs on CWE-BENCH-PYTHON, four normativity levels, 2025 (Empirical Software Engineering). Eight unnamed state-of-the-art LLMs, 2,700 cases, 2026: under ambiguous requirements, under-specified operational context or a security-functionality conflict, every model averaged over 56 percent vulnerable output, and security-aware prompting improved results by up to 45 percent. Seam: `security` keeps the base vulnerability rate of generated code; this row keys the effect of the specification's completeness on it",
            "role": "key",
            "sources": [
                {
                    "n": 142,
                    "title": "Is your prompt poisoning code? Defect induction rates and security mitigation strategies",
                    "url": "https://consensus.app/papers/details/959073e24b885728ac181328cf297c71/?utm_source=claude_desktop",
                    "authors": "Bin Wang et al.",
                    "year": 2025
                },
                {
                    "n": 143,
                    "title": "Poster: Rethinking Security in LLM Code Generation through Real-World Risk Scenarios",
                    "url": "https://consensus.app/papers/details/1af211e60370578db76a6ea8950582c7/?utm_source=claude_desktop",
                    "authors": "Lixun Ma et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does this ALFWorld result show for code?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-93",
            "claim": "Separating \"is the request ambiguous?\" from \"how do I act?\" improves the decision to ask",
            "grade": "moderate",
            "boundary": "A 2026 scaffold that decoupled under-specification detection from execution saved its questions for complex SWE-bench issues and conserved them on simple ones. A 2026 prompt-based split of request uncertainty from action confidence raised clarification F1 by 73 and 36 percent over two baselines on ALFWorld, averaged over GPT-5.1, DeepSeek-v3.2-exp, GLM-4.7, Qwen3.5-35B and GPT-OSS-120B. Web and household tasks, not code. The remedy for `-18`",
            "role": "key",
            "sources": [
                {
                    "n": 111,
                    "title": "Uncertainty Decomposition for Clarification Seeking in LLM Agents",
                    "url": "https://consensus.app/papers/details/36851ee81943514a8e896ce5fc77ee15/?utm_source=claude_desktop",
                    "authors": "Gregory Matsnev",
                    "year": 2026
                }
            ]
        }
    ],
    "What does this disagreement most likely signal?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-77",
            "claim": "Disagreement between independent formalizations of one requirement is a usable ambiguity signal: requirements with several readings produced formalizations that an SMT solver proved inequivalent",
            "grade": "moderate",
            "boundary": "Medical-device (hemodialysis) safety requirements, 2026, model not named in the abstract. In the same study, concrete SMT counterexamples raised verified accuracy from 55.4 to 98.5 percent. One study. Disagreement is a one-way signal: 2026 code models often collapse onto one wrong reading, so agreement between samples does not show that a requirement is clear",
            "role": "key",
            "sources": [
                {
                    "n": 93,
                    "title": "Neurosymbolic Auditing of Natural-Language Software Requirements",
                    "url": "https://consensus.app/papers/details/e5179e8e81035eb19930d9794c0ec833/?utm_source=claude_desktop",
                    "authors": "Bethel Hall et al.",
                    "year": 2026
                },
                {
                    "n": 102,
                    "title": "Underspecification does not imply Incoherence: The Risks of Semantic Collapse in Coding Models",
                    "url": "https://consensus.app/papers/details/7a9ef389f18f581c97a8cd19101b714c/?utm_source=claude_desktop",
                    "authors": "Cedric Richter et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does this do to issues resolved?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-09",
            "claim": "Rewriting an underspecified issue into a structured, information-rich problem statement before the run raises the share of issues an agent resolves",
            "grade": "strong",
            "boundary": "Four independent 2025 and 2026 studies: plus 20 percent on SWE-bench Verified from pre-exploration, plus 17.40 and 13.17 percent from requirement-driven agents, and plus 4.09 points from repaired descriptions with GPT-4o and DeepSeek-V3. Each is an author-built tool against a default baseline",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "CodeScout: Contextual Problem Statement Enhancement for Software Agents",
                    "url": "https://consensus.app/papers/details/2b86ed71100b5928904d23224866d106/?utm_source=claude_desktop",
                    "authors": "Manan Suri et al.",
                    "year": 2026
                },
                {
                    "n": 6,
                    "title": "REAgent: Requirement-Driven LLM Agents for Software Issue Resolution",
                    "url": "https://consensus.app/papers/details/0a772220aff85ae3be3ffa596a5efe62/?utm_source=claude_desktop",
                    "authors": "Shiqing Kuang et al.",
                    "year": 2026
                },
                {
                    "n": 7,
                    "title": "WiseSpec: Requirements-Driven Agents for Code Generation",
                    "url": "https://consensus.app/papers/details/735043edfdb157a6a34bda866a1df9f5/?utm_source=claude_desktop",
                    "authors": "Zhao Tian",
                    "year": 2026
                },
                {
                    "n": 8,
                    "title": "Automated Repair of Ambiguous Problem Descriptions for LLM-Based Code Generation",
                    "url": "https://consensus.app/papers/details/5953baf3f03a57e0a46137728f7d4123/?utm_source=claude_desktop",
                    "authors": "Hao-Xiang Jia et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What drove the mid-tier models' extra token use?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-50",
            "claim": "Handing the same specification to a cheaper mid-tier model does not reliably save tokens: mid-tier models consumed more tokens than frontier models for worse output when they entered compile-and-debug loops, and self-validation fell from 100 percent on Sonnet to 0 percent on Gemini Flash",
            "grade": "moderate",
            "boundary": "The same 2026 study as agent_specs-49, six models, 90 trials. Self-validation is the agent checking its own build, not an external verifier",
            "role": "key",
            "sources": [
                {
                    "n": 48,
                    "title": "Architecture as Capability Equalizer for Coding Agents",
                    "url": "https://consensus.app/papers/details/4e00e2fb8c165b6a9048bd2786f838d2/?utm_source=claude_desktop",
                    "authors": "A. Canedo",
                    "year": 2026
                }
            ]
        }
    ],
    "What else do you check besides question quality?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-91",
            "claim": "Asking better questions does not guarantee a better requirements document: stronger clarification effectiveness did not translate into higher document quality, and results varied with the user's persona",
            "grade": "moderate",
            "boundary": "The same 2026 benchmark as agent_specs-90, six LLMs, LLM-based user simulators with personas from real conversations. One study",
            "role": "key",
            "sources": [
                {
                    "n": 120,
                    "title": "Don't Guess, Just Ask: Evaluating Interactive Requirement Clarification for Repository-Level Software Development",
                    "url": "https://consensus.app/papers/details/646b47833c5e5b9a809e97cd0d0f7de0/?utm_source=claude_desktop",
                    "authors": "Ming-Yu Chen et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What flaw does that plan search comparison have?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-102",
            "claim": "A search over several natural-language plans finds more correct code than repeated samples of the code. Claude 3.5 Sonnet with plan search reached a pass@200 of 77.0 percent on LiveCodeBench, against 60.6 percent for repeated sampling and a pass@1 of 41.4 percent. The diversity of the ideas predicted the gain",
            "grade": "moderate",
            "boundary": "Claude 3.5 Sonnet and other models on HumanEval+, MBPP+ and LiveCodeBench, 2024. Model-written plans inside an inference-time search, not a plan handed to an agent. Seam: llm_fundamentals keeps sampling and voting (`llm_fundamentals-117`)",
            "role": "key",
            "sources": [
                {
                    "n": 131,
                    "title": "Planning In Natural Language Improves LLM Search For Code Generation",
                    "url": "https://consensus.app/papers/details/24e2d5087ddb58d9bff914548a588f6c/?utm_source=claude_desktop",
                    "authors": "Evan Z. Wang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What format change makes the billing app code more stable?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-01",
            "claim": "A fine-grained, structured pseudocode specification makes generated code more stable and higher in quality than a natural-language specification of the same project",
            "grade": "moderate",
            "boundary": "GPT-5, DeepSeek-V3.1 and Qwen-3.7 on five medium-sized projects in several languages, 2026. One study",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "From Vibe to Spec: An Empirical Study to Demystify Specifications in Code Generation",
                    "url": "https://consensus.app/papers/details/cbc86cb97d41518fbfad35e7ed264902/?utm_source=claude_desktop",
                    "authors": "Rui-Rui He et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agent_specs",
            "claimId": "agent_specs-08",
            "claim": "A longer and more detailed task description gets better work from a coding agent",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: longer bug reports were associated with lower odds of resolution across 87 agents in 2026, and specification size alone did not predict implementation quality across five 2026 agents. `prompting-77` grades the same belief for one prompt. A fuller specification gave only 1 to 3 percent on real class-level tasks in 2025, and a 926-word specification was enough to regenerate a coding agent in 2026. A bare user story cost 29.7 percent more tokens than the full specification in 2026: removing content costs tokens, adding it does not reliably add quality. Edge-case hints added 15.9 points on edge cases in 2024, while richer non-functional content did not add correctness in 2026. The content of the addition decides, not its amount",
            "role": "distractor",
            "sources": [
                {
                    "n": 3,
                    "title": "What Makes a Good Bug Report for an AI Agent?",
                    "url": "https://consensus.app/papers/details/81dd0cc3538f5850a4cad475aff2bcae/?utm_source=claude_desktop",
                    "authors": "Lara Khatib et al.",
                    "year": 2026
                },
                {
                    "n": 4,
                    "title": "Specification Portability Across LLM Development Agents: Cross-Agent Compatibility in Specification-Driven Software Migration",
                    "url": "https://consensus.app/papers/details/b1d22f58dba6514eb59c0aa0e4964c2a/?utm_source=claude_desktop",
                    "authors": "Oleg Grynets et al.",
                    "year": 2026
                },
                {
                    "n": 145,
                    "title": "Beyond Synthetic Benchmarks: Evaluating LLM Performance on Real-World Class-Level Code Generation",
                    "url": "https://consensus.app/papers/details/aca90151825153bc9476777a009b58c4/?utm_source=claude_desktop",
                    "authors": "Musfiqur Rahman et al.",
                    "year": 2025
                },
                {
                    "n": 147,
                    "title": "Bootstrapping Coding Agents: The Specification Is the Program",
                    "url": "https://consensus.app/papers/details/328e24f0be025caaa1d08092ace0d45d/?utm_source=claude_desktop",
                    "authors": "M. Monperrus",
                    "year": 2026
                },
                {
                    "n": 146,
                    "title": "Can your AI agent be cheaper? Investigating the effects of task specifications on token spend in agentic coding tasks",
                    "url": "https://consensus.app/papers/details/491fdee7b3aa5b9193ed1fbd4e8c4829/?utm_source=claude_desktop",
                    "authors": "Jakub Sm'ekal",
                    "year": 2026
                },
                {
                    "n": 162,
                    "title": "How Prompt Specificity Affects Edge Case Handling in LLM-Generated Code: An Empirical Evaluation",
                    "url": "https://consensus.app/papers/details/53fbc8b946e45592a141c04b92193faa/?utm_source=claude_desktop",
                    "authors": "Min-Hao Li et al.",
                    "year": 2024
                },
                {
                    "n": 163,
                    "title": "Does ISO-Grounded NFR Specification Improve LLM Code Generation? A Comparison of Rich and Structured Interventions against a Natural-Language Baseline",
                    "url": "https://consensus.app/papers/details/6ea5d0984df75ebfbe314b2fdcd7f8af/?utm_source=claude_desktop",
                    "authors": "J. Pereira and V. Garcia",
                    "year": 2026
                }
            ]
        }
    ],
    "What gap does the plan-first evidence leave?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-29",
            "claim": "Producing a plan before the implementation improves code generation over generating the code directly",
            "grade": "strong",
            "boundary": "Three independent lines: self-planning up to 25.4 percent relative Pass@1 over direct generation with 2023 models, a plan verified against visible tests up to 16.4 percent with GPT-4o (2024), and planned repository edits with GPT-4 (2023). The plans are model-written inside a pipeline. Reasoning models were not tested, see `prompting-07`. A 2026 three-experiment case study found that an architecture document improved a ReAct agent's architectural conformance, and an implementation plan made from it further improved correctness and modularity. The abstract names no model",
            "role": "key",
            "sources": [
                {
                    "n": 27,
                    "title": "Self-Planning Code Generation with Large Language Models",
                    "url": "https://consensus.app/papers/details/2f5467803cbc50f0a83ff5c42e3d573c/?utm_source=claude_desktop",
                    "authors": "Xue Jiang et al.",
                    "year": 2023
                },
                {
                    "n": 28,
                    "title": "Planning-Driven Programming: A Large Language Model Programming Workflow",
                    "url": "https://consensus.app/papers/details/e011df1fbd0657c2a0e7b869d3b1ac4b/?utm_source=claude_desktop",
                    "authors": "Chao Lei et al.",
                    "year": 2024
                },
                {
                    "n": 29,
                    "title": "CodePlan: Repository-Level Coding using LLMs and Planning",
                    "url": "https://consensus.app/papers/details/3e8bdb3d94905bd2a12830d1c0369b98/?utm_source=claude_desktop",
                    "authors": "R. Bairi et al.",
                    "year": 2023
                },
                {
                    "n": 133,
                    "title": "Improving LLM-assisted code generation through the use of architectural documents and implementation plans.",
                    "url": "https://consensus.app/papers/details/4f1840106b085b4585b940f25e91c516/?utm_source=claude_desktop",
                    "authors": "Humberto Cervantes et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What happened to agent solve rates?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-07",
            "claim": "The structure of an issue alone changes agent success: flattening its lists or removing its section headers reduced solve rates with no content removed",
            "grade": "moderate",
            "boundary": "The same 2026 ablations as `-05`, on two open models",
            "role": "key",
            "sources": [
                {
                    "n": 3,
                    "title": "What Makes a Good Bug Report for an AI Agent?",
                    "url": "https://consensus.app/papers/details/81dd0cc3538f5850a4cad475aff2bcae/?utm_source=claude_desktop",
                    "authors": "Lara Khatib et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What happened to architectural conformance with the document?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-109",
            "claim": "Handing a coding agent an architecture document as a first-class input substantially improves the architectural conformance of the generated code",
            "grade": "moderate",
            "boundary": "One ReAct-style agent case study with three experiments, 2026, model not named in the abstract. Consistent with `agent_specs-28`, where stating design constraints in the issue reduced violations without removing them. Seam: the same study found that an explicit implementation plan added functional correctness and modularity. That half belongs to Plans & Decomposition. Ledger source [133] is already this paper",
            "role": "key",
            "sources": [
                {
                    "n": 133,
                    "title": "Improving LLM-assisted code generation through the use of architectural documents and implementation plans.",
                    "url": "https://consensus.app/papers/details/4f1840106b085b4585b940f25e91c516/?utm_source=claude_desktop",
                    "authors": "Humberto Cervantes et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What happened to bug detection on production bugs?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-43",
            "claim": "Making an agent first write down pre-conditions, post-conditions and undefined behavior before it writes tests raised bug detection by 9.8 points and branch coverage by 2.5 points",
            "grade": "moderate",
            "boundary": "Production bugs at Google, 2026. The abstract does not name the model",
            "role": "key",
            "sources": [
                {
                    "n": 42,
                    "title": "Grounding AI Agents in Contracts: An Empirical Evaluation of Spec-Driven Test Generation",
                    "url": "https://consensus.app/papers/details/7fcf1c005ed254408fdeadd0878453cb/?utm_source=claude_desktop",
                    "authors": "Michele Tufano et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What happened to manual validation effort with the split?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-74",
            "claim": "Splitting a requirement into small sub-specifications that a person checks one at a time raises formalization accuracy and cuts validation effort: 1.57 times the accuracy with up to 10.83 times less manual validation",
            "grade": "moderate",
            "boundary": "Five safety-critical requirement datasets (2026), plus Req2LTL at 88.4 percent semantic accuracy on aerospace requirements with GPT-4o (2025) and SynthTL's reduced oracle effort on the AMBA AHB protocol (2024). Two of the three share an author. Each tool is compared with its own baselines",
            "role": "key",
            "sources": [
                {
                    "n": 87,
                    "title": "Automating Requirements Formalization: Using LLMs and Low-Complexity Distinguishing Traces for Semantic Validation",
                    "url": "https://consensus.app/papers/details/905fc7f29cfa559e819c4b6a454565a1/?utm_source=claude_desktop",
                    "authors": "Daniel Mendoza et al.",
                    "year": 2026
                },
                {
                    "n": 88,
                    "title": "Bridging Natural Language and Formal Specification–Automated Translation of Software Requirements to LTL via Hierarchical Semantics Decomposition Using LLMs",
                    "url": "https://consensus.app/papers/details/d19c3c7b63fc51e6a9e56a71186166c8/?utm_source=claude_desktop",
                    "authors": "Zhi Ma et al.",
                    "year": 2025
                },
                {
                    "n": 89,
                    "title": "Translating Natural Language to Temporal Logics with Large Language Models and Model Checkers",
                    "url": "https://consensus.app/papers/details/f39bed7999bd5c5aaa25f3b473f4606d/?utm_source=claude_desktop",
                    "authors": "Daniel Mendoza et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What happened to requirement quality with vague issue titles?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-63",
            "claim": "The quality of an LLM-drafted specification tracks the quality of what it drafts from: detailed requirement descriptions gave high-quality BDD scenarios, while user stories alone gave low-quality ones",
            "grade": "moderate",
            "boundary": "GPT-4, Claude 3 and Gemini on 500 user stories from four proprietary products (2026). o3-mini and DeepSeek R1 requirement quality varied with the clarity of the issue title (2026), and three LLMs' functional design specifications depended highly on their inputs in an IT consultancy (2025)",
            "role": "key",
            "sources": [
                {
                    "n": 81,
                    "title": "Behaviour Driven Development Scenario Generation with Large Language Models",
                    "url": "https://consensus.app/papers/details/67e8b4fb33cb514999f1612c3f3f05f7/?utm_source=claude_desktop",
                    "authors": "A. Rathnayake et al.",
                    "year": 2026
                },
                {
                    "n": 82,
                    "title": "From issue titles to requirements: an empirical study of large language models and prompt engineering strategies",
                    "url": "https://consensus.app/papers/details/ae8f5794d19559a699900927a5fd4bc6/?utm_source=claude_desktop",
                    "authors": "G. P. Paiva et al.",
                    "year": 2026
                },
                {
                    "n": 64,
                    "title": "Exploring the Use of LLMs for Requirements Specification in an IT Consulting Company",
                    "url": "https://consensus.app/papers/details/479fc98dcff450f6922c13a448a271c0/?utm_source=claude_desktop",
                    "authors": "Liliana Pasquale et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "agent_specs",
            "claimId": "agent_specs-79",
            "claim": "A requirements document written for people can be handed to a coding LLM as it is",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: a 2025 RE study names the vision that LLMs will build from requirements a domain expert feeds in, and its 18 practitioners from 14 companies found such requirements too abstract; they decomposed them into tasks and added design decisions and architectural constraints first. Line seam: may sit better with Spec Content & Structure",
            "role": "distractor",
            "sources": [
                {
                    "n": 95,
                    "title": "From Requirements to Code: Understanding Developer Practices in LLM-Assisted Software Engineering",
                    "url": "https://consensus.app/papers/details/4f0b753d582858f99fd194b96f50b1a7/?utm_source=claude_desktop",
                    "authors": "Jonathan Ullrich et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What happened to the budgeted model's accuracy?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-87",
            "claim": "More clarifying questions give diminishing returns, and untuned agents ask inefficiently: targeted selection matched or beat broad asking with 1.5 to 2.7 times fewer questions",
            "grade": "moderate",
            "boundary": "Qwen2.5-Coder-7B on HumanEvalComm, 2026: a budget-constrained policy got higher accuracy at a lower clarification rate, on a log-shaped frontier. Tool-calling agents, 2025: 7 to 39 percent more coverage with 1.5 to 2.7 times fewer questions. tau-Bench, 2026: plus 3.7 percent success for 0.3 extra steps. NLP tasks, 2023: clarifying the best-chosen 10 percent doubled the gain of random choice. Only the first is code. Distinct from `-19`, which keys which information matters",
            "role": "key",
            "sources": [
                {
                    "n": 108,
                    "title": "Pareto-Dominant Clarification: Post-Training Coding LLMs via PPO-Lagrangian Budget Constraints",
                    "url": "https://consensus.app/papers/details/60b1f055c0fa5a7496812a3732a91eaa/?utm_source=claude_desktop",
                    "authors": "Abhinav Rajput et al.",
                    "year": null
                },
                {
                    "n": 107,
                    "title": "Structured Uncertainty guided Clarification for LLM Agents",
                    "url": "https://consensus.app/papers/details/4e3e3543b737533da4ef0f9df54b64cd/?utm_source=claude_desktop",
                    "authors": "Manan Suri et al.",
                    "year": 2025
                },
                {
                    "n": 109,
                    "title": "Uncertainty-Aware Clarification in LLM Agents with Information Gain",
                    "url": "https://consensus.app/papers/details/f5e7ef2f3e0e5b32bbe620435574cc83/?utm_source=claude_desktop",
                    "authors": "Meng-Yi Deng et al.",
                    "year": 2026
                },
                {
                    "n": 114,
                    "title": "Clarify When Necessary: Resolving Ambiguity Through Interaction with LMs",
                    "url": "https://consensus.app/papers/details/2ceab0f9e7eb573aabbf5ac600b5909c/?utm_source=claude_desktop",
                    "authors": "Michael J.Q. Zhang et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What happened to the LLM's non-functional requirement F1?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-70",
            "claim": "Elicitation from an interview transcript alone under-covers non-functional requirements: adding an analogous system's artifacts and a softgoal graph raised NFR F1 from 37 to 67 percent for ChatGPT-5 and from 33 to 62 percent for DeepSeek-V3",
            "grade": "moderate",
            "boundary": "Four 2026 LLMs including Claude Sonnet 4.6, which reached full NFR recall; the baseline came from a 2025 ChatGPT-4 and DeepSeek-V3 study that found weak handling of ambiguity and categorization. Same research group, small case studies",
            "role": "key",
            "sources": [
                {
                    "n": 76,
                    "title": "Exploring Multiple Sources to Enhance LLM Effectiveness in Non-Functional Requirements Elicitation",
                    "url": "https://consensus.app/papers/details/b91112e421aa58ccb8924c549538494b/?utm_source=claude_desktop",
                    "authors": "Camila Almeida et al.",
                    "year": 2026
                },
                {
                    "n": 77,
                    "title": "From Elicitation Interviews to Software Requirements: Evaluating LLM Performance in Requirement Generation",
                    "url": "https://consensus.app/papers/details/315c068879df515593f5d535e2c3a84c/?utm_source=claude_desktop",
                    "authors": "Camila Almeida et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What happened to token spend with the bare story?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-111",
            "claim": "Reducing a full task specification to a bare user story raised the agent's token spend by 29.7 percent and did not change run-to-run variance",
            "grade": "moderate",
            "boundary": "Kimi K3 at three thinking efforts, 2,700 runs, 2026 preprint, one model. Sensitivity to the specification depended on the task and ran from 13 to 115 percent. The abstract reports cost, not correctness. Seam: `agentic_coding` keeps agent cost in general; this row keys the specification's effect on cost",
            "role": "key",
            "sources": [
                {
                    "n": 146,
                    "title": "Can your AI agent be cheaper? Investigating the effects of task specifications on token spend in agentic coding tasks",
                    "url": "https://consensus.app/papers/details/491fdee7b3aa5b9193ed1fbd4e8c4829/?utm_source=claude_desktop",
                    "authors": "Jakub Sm'ekal",
                    "year": 2026
                }
            ]
        }
    ],
    "What happened to token use in compile-and-debug loops?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-50",
            "claim": "Handing the same specification to a cheaper mid-tier model does not reliably save tokens: mid-tier models consumed more tokens than frontier models for worse output when they entered compile-and-debug loops, and self-validation fell from 100 percent on Sonnet to 0 percent on Gemini Flash",
            "grade": "moderate",
            "boundary": "The same 2026 study as agent_specs-49, six models, 90 trials. Self-validation is the agent checking its own build, not an external verifier",
            "role": "key",
            "sources": [
                {
                    "n": 48,
                    "title": "Architecture as Capability Equalizer for Coding Agents",
                    "url": "https://consensus.app/papers/details/4e00e2fb8c165b6a9048bd2786f838d2/?utm_source=claude_desktop",
                    "authors": "A. Canedo",
                    "year": 2026
                }
            ]
        }
    ],
    "What happens to clarification as ambiguities per task rise?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-20",
            "claim": "Strong code generation does not carry over to requirement clarification, and more reasoning effort gives only marginal gains in spotting ambiguity",
            "grade": "moderate",
            "boundary": "Six 2026 models on an interactive benchmark built from real programming tasks. Clarification fell sharply as the number of ambiguities per task rose. ClarEval (2026) is a second independent source: across eleven agents, models like GPT-5-Coder excel at coding and lack clarification strategy",
            "role": "key",
            "sources": [
                {
                    "n": 15,
                    "title": "ClarifyCodeBench: Evaluating LLMs on Clarifying Ambiguous Requirements for Code Generation",
                    "url": "https://consensus.app/papers/details/e3039172f33d5f7ab4b327b9a6e9b52a/?utm_source=claude_desktop",
                    "authors": "Zheng Fang et al.",
                    "year": 2026
                },
                {
                    "n": 115,
                    "title": "ClarEval: A Benchmark for Evaluating Clarification Skills of Code Agents under Ambiguous Instructions",
                    "url": "https://consensus.app/papers/details/f936e4ac790c53a1a57b93f85fbfbd4e/?utm_source=claude_desktop",
                    "authors": "Jia-Lin Li et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What happens to code correctness on that redundant description?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-82",
            "claim": "A task description with redundancy absorbs a gap: the same under-specification mutations that hurt HumanEval had a near-zero net effect on LiveCodeBench, because constraints, examples and I/O conventions restated what was removed",
            "grade": "moderate",
            "boundary": "10 models, 2026, with a second 2026 study from the same group that found LiveCodeBench more resilient to defects. Not independent. Some removals even raised correctness by breaking misleading cues. `prompting` keeps prompt wording; this row keys redundancy against a gap",
            "role": "key",
            "sources": [
                {
                    "n": 103,
                    "title": "When Prompt Under-Specification Improves Code Correctness: An Exploratory Study of Prompt Wording and Structure Effects on LLM-Based Code Generation",
                    "url": "https://consensus.app/papers/details/8a23dfc699595aaa90e3ab30cf59127f/?utm_source=claude_desktop",
                    "authors": "Amal Akli et al.",
                    "year": 2026
                },
                {
                    "n": 100,
                    "title": "Defective Task Descriptions in LLM-Based Code Generation: Detection and Analysis",
                    "url": "https://consensus.app/papers/details/e1deb8fdedfe54c69ae2c61334463b8b/?utm_source=claude_desktop",
                    "authors": "Amal Akli et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What happens to its results on those tasks?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-17",
            "claim": "When an agent can obtain the missing information from the user, its performance on underspecified tasks rises substantially, by up to 74 percent over the non-interactive setting",
            "grade": "strong",
            "boundary": "Four independent studies: Ambig-SWE (2025 models), an uncertainty-aware scaffold that reached 69.40 percent and closed the gap to fully specified tasks (2026 frontier models), one clarifying question on data-science tasks (2026), and GPT-4 rising from 70.96 to 80.80 percent on MBPP (2024). As models grow more capable the relative gain from interaction shrinks, and models rarely recover if they do not engage within the first turns (2025). ClarifyGPT's journal version reports GPT-4 rising from 62.43 to 69.60 percent across five benchmarks (2024)",
            "role": "key",
            "sources": [
                {
                    "n": 12,
                    "title": "Ambig-SWE: Interactive Agents to Overcome Underspecificity in Software Engineering",
                    "url": "https://consensus.app/papers/details/d34649283afa5d0294e3c3ca91c672cd/?utm_source=claude_desktop",
                    "authors": "S. Vijayvargiya et al.",
                    "year": 2025
                },
                {
                    "n": 18,
                    "title": "Ask or Assume? Uncertainty-Aware Clarification-Seeking in Coding Agents",
                    "url": "https://consensus.app/papers/details/ae3f2a52cdb7562bb7dd8d1e0ca91d98/?utm_source=claude_desktop",
                    "authors": "Nicholas Edwards et al.",
                    "year": 2026
                },
                {
                    "n": 19,
                    "title": "Ambig-DS: A Benchmark for Task-Framing Ambiguity in Data-Science Agents",
                    "url": "https://consensus.app/papers/details/6af2e43ff76e5f90a7b1702bca0fb0c5/?utm_source=claude_desktop",
                    "authors": "Josefa Lia Stoisser et al.",
                    "year": 2026
                },
                {
                    "n": 20,
                    "title": "ClarifyGPT: A Framework for Enhancing LLM-Based Code Generation via Requirements Clarification",
                    "url": "https://consensus.app/papers/details/7460793427bf5d2f84827ab2d2eedb7d/?utm_source=claude_desktop",
                    "authors": "Fangwen Mu et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "agent_specs",
            "claimId": "agent_specs-21",
            "claim": "A capable coding agent will ask when the task is unclear",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: 2024 code models wrote code in over 60 percent of ambiguous cases, 2025 and 2026 agents could not separate clear from underspecified tasks, and 2026 models that recognized ambiguity still answered directly. Retrieved context widens the gap between recognizing ambiguity and asking, because 2026 models answer directly even more often",
            "role": "distractor",
            "sources": [
                {
                    "n": 16,
                    "title": "HumanEvalComm: Benchmarking the Communication Competence of Code Generation for LLMs and LLM Agents",
                    "url": "https://consensus.app/papers/details/b20bdec349e354e5a992214ab58a8022/?utm_source=claude_desktop",
                    "authors": "J. Wu et al.",
                    "year": 2024
                },
                {
                    "n": 14,
                    "title": "Knowing but Not Showing: LLMs Recognize Ambiguity but Rarely Ask Clarifying Questions",
                    "url": "https://consensus.app/papers/details/58689a77e318566ebbe5b132a831e098/?utm_source=claude_desktop",
                    "authors": "Jinyan Su et al.",
                    "year": 2026
                },
                {
                    "n": 12,
                    "title": "Ambig-SWE: Interactive Agents to Overcome Underspecificity in Software Engineering",
                    "url": "https://consensus.app/papers/details/d34649283afa5d0294e3c3ca91c672cd/?utm_source=claude_desktop",
                    "authors": "S. Vijayvargiya et al.",
                    "year": 2025
                },
                {
                    "n": 13,
                    "title": "HiL-Bench (Human-in-Loop Benchmark): Do Agents Know When to Ask for Help?",
                    "url": "https://consensus.app/papers/details/8a8ffd42b1515530a0e0ceb77176958b/?utm_source=claude_desktop",
                    "authors": "T. Trinh et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What happens to that research error in later phases?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-44",
            "claim": "Experienced developers do not hand off whole tasks: they keep control of design and planning and treat specifications as artifacts that they test and version alongside code",
            "grade": "moderate",
            "boundary": "13 field observations and 99 surveys on 2025 agents, and 20 interviews and 80 surveys across 12 organizations in 2026. Qualitative. A 2026 interview study adds that practitioners agree specifications capture intent but often put implementation detail in them. A 2026 industry practice report found that upstream errors in research and planning compound across later phases, and recommends front-loaded human review. Practitioner experience without metrics",
            "role": "key",
            "sources": [
                {
                    "n": 43,
                    "title": "Professional Software Developers Don't Vibe, They Control: AI Agent Use for Coding in 2025",
                    "url": "https://consensus.app/papers/details/3a21d97df568534c9106225b8b75e8c4/?utm_source=claude_desktop",
                    "authors": "R. Huang et al.",
                    "year": 2025
                },
                {
                    "n": 44,
                    "title": "How Do Practitioners Build SE Agents? Insights from a Mixed-Methods Study",
                    "url": "https://consensus.app/papers/details/4a7f383a383c5797bdd90487f922e10c/?utm_source=claude_desktop",
                    "authors": "Yunbo Lyu et al.",
                    "year": 2026
                },
                {
                    "n": 52,
                    "title": "Spec-Driven Development as Prescribed and as Practiced",
                    "url": "https://consensus.app/papers/details/c6d7d0fed9645e93926a8ff526f220d9/?utm_source=claude_desktop",
                    "authors": "Shyam Agarwal et al.",
                    "year": 2026
                },
                {
                    "n": 135,
                    "title": "A Phased Workflow for Operating LLM-Based Coding Agents",
                    "url": "https://consensus.app/papers/details/14eaccae1bc95b429af77728d761f84c/?utm_source=claude_desktop",
                    "authors": "A. Kapetanović et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What happens to the 2024 model's Pass@1?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-15",
            "claim": "Given an inconsistent, ambiguous or incomplete problem description, code models wrote code instead of asking in more than 60 percent of responses, and Pass@1 fell by 35 to 52 percent",
            "grade": "moderate",
            "boundary": "Code LLMs of 2024, including ChatGPT 3.5, on modified HumanEval problems. An agent built to ask recovered 8 points of Pass@1",
            "role": "key",
            "sources": [
                {
                    "n": 16,
                    "title": "HumanEvalComm: Benchmarking the Communication Competence of Code Generation for LLMs and LLM Agents",
                    "url": "https://consensus.app/papers/details/b20bdec349e354e5a992214ab58a8022/?utm_source=claude_desktop",
                    "authors": "J. Wu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What improved GPT-4's plan generation in that work?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-36",
            "claim": "A language model alone rarely produces an executable plan: GPT-4 averaged about 12 percent on planning-competition domains, while an external verifier feeding back on the plan improved generation",
            "grade": "moderate",
            "boundary": "GPT-4, 2023, on classical planning domains rather than code. A 2024 position paper reaches the same conclusion. Not measured on 2025 reasoning models",
            "role": "key",
            "sources": [
                {
                    "n": 32,
                    "title": "On the Planning Abilities of Large Language Models - A Critical Investigation",
                    "url": "https://consensus.app/papers/details/2e4dc83c789c51c490f49a51cd6fee90/?utm_source=claude_desktop",
                    "authors": "Karthik Valmeekam et al.",
                    "year": 2023
                },
                {
                    "n": 36,
                    "title": "LLMs Can't Plan, But Can Help Planning in LLM-Modulo Frameworks",
                    "url": "https://consensus.app/papers/details/744a0c760b6e50048e6ab4684eac8d0d/?utm_source=claude_desktop",
                    "authors": "Subbarao Kambhampati et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What input most helps the agent respect your app layers?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-109",
            "claim": "Handing a coding agent an architecture document as a first-class input substantially improves the architectural conformance of the generated code",
            "grade": "moderate",
            "boundary": "One ReAct-style agent case study with three experiments, 2026, model not named in the abstract. Consistent with `agent_specs-28`, where stating design constraints in the issue reduced violations without removing them. Seam: the same study found that an explicit implementation plan added functional correctness and modularity. That half belongs to Plans & Decomposition. Ledger source [133] is already this paper",
            "role": "key",
            "sources": [
                {
                    "n": 133,
                    "title": "Improving LLM-assisted code generation through the use of architectural documents and implementation plans.",
                    "url": "https://consensus.app/papers/details/4f1840106b085b4585b940f25e91c516/?utm_source=claude_desktop",
                    "authors": "Humberto Cervantes et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What is the better move for the agent's plan?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-100",
            "claim": "A plan that the agent revises from execution evidence beats the same harness without revision. A phase planner coupled with memory, which triggers replanning when the agent is stuck, resolved 2.8 to 5.0 more points of SWE-bench Verified. The coupling beat each part alone",
            "grade": "moderate",
            "boundary": "Claude Haiku 4.5, DeepSeek-V4-Flash and an OpenHands port, 2026. On ALFWorld and MiniWoB++ (not code), closed-loop plan refinement beat static plans by 3.73 and 4.11 percent with 2 to 600 times fewer samples, 2023 GPT-3.5 era. Seam: `agent_specs-34` keeps decomposition only where the executor fails",
            "role": "key",
            "sources": [
                {
                    "n": 128,
                    "title": "Coupling Planning with Episodic Memory in LLM Agents for Software Issue Resolution",
                    "url": "https://consensus.app/papers/details/b5fe9beab89056e4bebb4d4c3a4dca80/?utm_source=claude_desktop",
                    "authors": "Jia-Hao Zhang et al.",
                    "year": 2026
                },
                {
                    "n": 129,
                    "title": "AdaPlanner: Adaptive Planning from Feedback with Language Models",
                    "url": "https://consensus.app/papers/details/7983055242305f529e845585f62506be/?utm_source=claude_desktop",
                    "authors": "Haotian Sun et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What is your best move before the payment agent runs?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-53",
            "claim": "A specification that drifted from the code pulls generation toward the old design: outdated comments biased completions toward historical implementations, giving output that looked plausible overall but failed where the implementation had changed",
            "grade": "moderate",
            "boundary": "One 2026 study (ASE), abstract names no model. The effect varied with signature length and task complexity. Comments, not full specification documents",
            "role": "key",
            "sources": [
                {
                    "n": 50,
                    "title": "When Comments Mislead: An Empirical Study of Outdated Comments in LLM-Based Code Completion",
                    "url": "https://consensus.app/papers/details/25fa5c7f0fca5a0cae12124e0be61ff5/?utm_source=claude_desktop",
                    "authors": "Zhi-Kun Xia et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What is your better move for this method's docs?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-54",
            "claim": "Models notice drift far better when the document changes than when the code changes: documentation faults were detected at 67 to 94 percent, but detection fell by 21 to 43 points when only the implementation changed and the documentation stayed intact",
            "grade": "moderate",
            "boundary": "Seven unnamed LLMs, 22,339 responses on 456 Java method bundles with injected faults, 2026. Confidence did not separate correct from incorrect judgments for six of seven models",
            "role": "key",
            "sources": [
                {
                    "n": 51,
                    "title": "Measuring LLM Trust Allocation Across Conflicting Software Artifacts",
                    "url": "https://consensus.app/papers/details/fff86f9f115055adb404062e1441f4f5/?utm_source=claude_desktop",
                    "authors": "Noshin Ulfat et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What is your next move with the long requirement?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-74",
            "claim": "Splitting a requirement into small sub-specifications that a person checks one at a time raises formalization accuracy and cuts validation effort: 1.57 times the accuracy with up to 10.83 times less manual validation",
            "grade": "moderate",
            "boundary": "Five safety-critical requirement datasets (2026), plus Req2LTL at 88.4 percent semantic accuracy on aerospace requirements with GPT-4o (2025) and SynthTL's reduced oracle effort on the AMBA AHB protocol (2024). Two of the three share an author. Each tool is compared with its own baselines",
            "role": "key",
            "sources": [
                {
                    "n": 87,
                    "title": "Automating Requirements Formalization: Using LLMs and Low-Complexity Distinguishing Traces for Semantic Validation",
                    "url": "https://consensus.app/papers/details/905fc7f29cfa559e819c4b6a454565a1/?utm_source=claude_desktop",
                    "authors": "Daniel Mendoza et al.",
                    "year": 2026
                },
                {
                    "n": 88,
                    "title": "Bridging Natural Language and Formal Specification–Automated Translation of Software Requirements to LTL via Hierarchical Semantics Decomposition Using LLMs",
                    "url": "https://consensus.app/papers/details/d19c3c7b63fc51e6a9e56a71186166c8/?utm_source=claude_desktop",
                    "authors": "Zhi Ma et al.",
                    "year": 2025
                },
                {
                    "n": 89,
                    "title": "Translating Natural Language to Temporal Logics with Large Language Models and Model Checkers",
                    "url": "https://consensus.app/papers/details/f39bed7999bd5c5aaa25f3b473f4606d/?utm_source=claude_desktop",
                    "authors": "Daniel Mendoza et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What is your next move with the RFC?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-27",
            "claim": "Agents find few of the deficiencies that expert reviewers find in a design proposal: the best, GPT-5.4, matched 44.4 percent of the critiques maintainers raised in historical RFC reviews",
            "grade": "moderate",
            "boundary": "Tasks from Kubernetes, React, Rust, TVM and vLLM RFCs, 2026. One benchmark, without execution feedback. The about-half rate is not specific to RFCs: on requirements documents the best of ten 2026 OpenAI and Anthropic models found a median 47 percent of expert-identified issues",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "SpecBench: Evaluating Specification-Level Reasoning for Software Engineering LLM Agents",
                    "url": "https://consensus.app/papers/details/364a8537ddcb5c36bf766227e3d6207e/?utm_source=claude_desktop",
                    "authors": "Grant Hamblin et al.",
                    "year": 2026
                },
                {
                    "n": 65,
                    "title": "Two Truths and A Lie? Benchmarking Off-the-Shelf LLMs for Requirements Quality Assessment: Performance, False Alarms, and Misses",
                    "url": "https://consensus.app/papers/details/eadd965cdffd561c8e6a7f654a4c2438/?utm_source=claude_desktop",
                    "authors": "J. Shefa et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What is your next move with this agent run?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-32",
            "claim": "Agents often do not follow the plan they declare: only 22 to 45 percent of plan-then-act trajectories preserved the declared plan structure",
            "grade": "moderate",
            "boundary": "Three LLMs on four benchmarks, 2026. Executors that enforce the plan raised SWE-bench Verified success from 0.36 to 0.44. Periodic plan reminders reduced plan violations across 21,120 SWE-agent trajectories in 2026, a checkpoint during the run that agentic_coding keeps. In 2025 models, 18.5 percent of code was wrong although its chain of thought was correct",
            "role": "key",
            "sources": [
                {
                    "n": 31,
                    "title": "Do LLM Agents Execute the Plans They Declare? From Planning-Mode Declaration to Pattern-Specific Execution",
                    "url": "https://consensus.app/papers/details/efab981caf135010a0997fef5ad89b88/?utm_source=claude_desktop",
                    "authors": "S. Oota et al.",
                    "year": 2026
                },
                {
                    "n": 122,
                    "title": "From Plan to Action: How Well Do Agents Follow the Plan?",
                    "url": "https://consensus.app/papers/details/480e6527b97c5aa5b7345237943a9db0/?utm_source=claude_desktop",
                    "authors": "Shu-Yang Liu et al.",
                    "year": 2026
                },
                {
                    "n": 105,
                    "title": "Are They All Good? Evaluating the Quality of CoTs in LLM-Based Code Generation",
                    "url": "https://consensus.app/papers/details/7bf8ddbb30075b73994c4ee4c5034831/?utm_source=claude_desktop",
                    "authors": "Binquan Zhang et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "agent_specs",
            "claimId": "agent_specs-33",
            "claim": "Once an agent has written a plan, it will carry out that plan",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: most 2026 plan-then-act trajectories lost the declared plan structure, and GPT-4 produced executable plans in about 12 percent of planning-domain tasks in 2023. Across 5,851 real developer sessions in 2026, an agent's final self-report resembled its stated plan more as the execution diverged from it, so a summary that echoes the plan does not show that the agent followed it",
            "role": "distractor",
            "sources": [
                {
                    "n": 31,
                    "title": "Do LLM Agents Execute the Plans They Declare? From Planning-Mode Declaration to Pattern-Specific Execution",
                    "url": "https://consensus.app/papers/details/efab981caf135010a0997fef5ad89b88/?utm_source=claude_desktop",
                    "authors": "S. Oota et al.",
                    "year": 2026
                },
                {
                    "n": 32,
                    "title": "On the Planning Abilities of Large Language Models - A Critical Investigation",
                    "url": "https://consensus.app/papers/details/2e4dc83c789c51c490f49a51cd6fee90/?utm_source=claude_desktop",
                    "authors": "Karthik Valmeekam et al.",
                    "year": 2023
                },
                {
                    "n": 134,
                    "title": "Plans They Abandon, Reports They Author: The Narrative Layer of Autonomous Agents",
                    "url": "https://consensus.app/papers/details/850bd3a643be5cfcb030cbbe00ebd6c7/?utm_source=claude_desktop",
                    "authors": "Obada Kraishan et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What is your next step on the cluster run?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-16",
            "claim": "Underspecification makes agents guess rather than fail: 55.8 to 67.8 percent of runs on underspecified DevOps instructions crossed at least one action boundary, and an unclear target degraded action quality sharply",
            "grade": "moderate",
            "boundary": "Claude Code, Codex and OpenCode, five configurations, 2,208 prompt variants, 2026. `agentic_coding-36` keeps unsafe actions in risky scenarios generally",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "Coding Agents Are Guessing: Measuring Action-Boundary Violations in Underspecified DevOps Instructions",
                    "url": "https://consensus.app/papers/details/1fdc7902d68e5b06b4922820d3d9a2ba/?utm_source=claude_desktop",
                    "authors": "Zimo Ji et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agent_specs",
            "claimId": "agent_specs-22",
            "claim": "A gap in the specification shows up as a visible error, so a run that completes cleanly met the intent",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: 2026 agents on underspecified DevOps and data-science tasks made silent, plausible commitments and produced clean, executable work on the wrong target. Silent semantic failure was most of GPT-5's and Llama 4's failing runs on SWE-bench Verified in 2026, with a plausible patch submitted on every run",
            "role": "distractor",
            "sources": [
                {
                    "n": 17,
                    "title": "Coding Agents Are Guessing: Measuring Action-Boundary Violations in Underspecified DevOps Instructions",
                    "url": "https://consensus.app/papers/details/1fdc7902d68e5b06b4922820d3d9a2ba/?utm_source=claude_desktop",
                    "authors": "Zimo Ji et al.",
                    "year": 2026
                },
                {
                    "n": 19,
                    "title": "Ambig-DS: A Benchmark for Task-Framing Ambiguity in Data-Science Agents",
                    "url": "https://consensus.app/papers/details/6af2e43ff76e5f90a7b1702bca0fb0c5/?utm_source=claude_desktop",
                    "authors": "Josefa Lia Stoisser et al.",
                    "year": 2026
                },
                {
                    "n": 118,
                    "title": "Confident and Wrong: Silent Semantic Failures in Coding Agents",
                    "url": "https://consensus.app/papers/details/ac7e6e0c65a95918b34a54c3397949cb/?utm_source=claude_desktop",
                    "authors": "Aman Mehta",
                    "year": 2026
                },
                {
                    "n": 119,
                    "title": "AI-Assisted Programming in Practice Conceptual Foundations and Data-Informed Observations",
                    "url": "https://consensus.app/papers/details/dc3bb6c5b50c5e418d06bdbb11bd4503/?utm_source=claude_desktop",
                    "authors": "Besik Tabatadze",
                    "year": 2026
                }
            ]
        }
    ],
    "What is your next step with the rewrites?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-72",
            "claim": "LLM rewrites of requirement statements improve most of them, but not all: stakeholders rated rewrites of their own statements higher on intent, readability and unambiguity, and in expert review 70 percent of rewrites improved the story while 10 percent made it worse",
            "grade": "moderate",
            "boundary": "26 participants and 130 statements, model not named in the abstract, self-rated (2026); a Spanish-language pipeline on 100 stories with n=30 paired expert reviews, generated acceptance criteria correct in 86.7 percent (2026). Both small",
            "role": "key",
            "sources": [
                {
                    "n": 79,
                    "title": "Supporting Stakeholder Requirements Expression with LLM Revisions: An Empirical Evaluation",
                    "url": "https://consensus.app/papers/details/19a3d34521075cc5984862b9d425c148/?utm_source=claude_desktop",
                    "authors": "Michael Mircea et al.",
                    "year": 2026
                },
                {
                    "n": 80,
                    "title": "LOONA: An LLM Assistant for Spanish Language User Story Quality Assurance in Agile Development",
                    "url": "https://consensus.app/papers/details/579df9ba74e650f699f1863edc1ce87d/?utm_source=claude_desktop",
                    "authors": "Francisco Antonio Mejía Domínguez et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What kind of evidence backs that spec decay mechanism?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-56",
            "claim": "Practitioners check the specification against the code mainly when a change is finished, not continuously, and the implementation detail they put in specifications helps agents but makes the specifications decay",
            "grade": "moderate",
            "boundary": "The same 2026 interview and repository study as agent_specs-55. Qualitative; the decay mechanism is stated as \"may\" by the authors",
            "role": "key",
            "sources": [
                {
                    "n": 52,
                    "title": "Spec-Driven Development as Prescribed and as Practiced",
                    "url": "https://consensus.app/papers/details/c6d7d0fed9645e93926a8ff526f220d9/?utm_source=claude_desktop",
                    "authors": "Shyam Agarwal et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What kind of evidence is the NFEI plan link?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-95",
            "claim": "The quality of the intermediate steps predicts the result. On realistic new-feature tasks, the quality of requirement understanding and of the implementation plan was closely linked to final code performance, and the average test pass rate was only 29.84 percent",
            "grade": "moderate",
            "boundary": "Seven unnamed LLMs, two development paradigms and three generation strategies on NFEI. The models received only the feature description and the repository, 2026. One study. Correlational: \"closely linked\" without a coefficient in the abstract",
            "role": "key",
            "sources": [
                {
                    "n": 121,
                    "title": "Revisiting LLMs on New Feature Implementation in Real-World Software Development Practices",
                    "url": "https://consensus.app/papers/details/4cfa2a1e8b2b57d393cccee46f6599bc/?utm_source=claude_desktop",
                    "authors": "J. Li et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What limits comparing the decomposition tools?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-74",
            "claim": "Splitting a requirement into small sub-specifications that a person checks one at a time raises formalization accuracy and cuts validation effort: 1.57 times the accuracy with up to 10.83 times less manual validation",
            "grade": "moderate",
            "boundary": "Five safety-critical requirement datasets (2026), plus Req2LTL at 88.4 percent semantic accuracy on aerospace requirements with GPT-4o (2025) and SynthTL's reduced oracle effort on the AMBA AHB protocol (2024). Two of the three share an author. Each tool is compared with its own baselines",
            "role": "key",
            "sources": [
                {
                    "n": 87,
                    "title": "Automating Requirements Formalization: Using LLMs and Low-Complexity Distinguishing Traces for Semantic Validation",
                    "url": "https://consensus.app/papers/details/905fc7f29cfa559e819c4b6a454565a1/?utm_source=claude_desktop",
                    "authors": "Daniel Mendoza et al.",
                    "year": 2026
                },
                {
                    "n": 88,
                    "title": "Bridging Natural Language and Formal Specification–Automated Translation of Software Requirements to LTL via Hierarchical Semantics Decomposition Using LLMs",
                    "url": "https://consensus.app/papers/details/d19c3c7b63fc51e6a9e56a71186166c8/?utm_source=claude_desktop",
                    "authors": "Zhi Ma et al.",
                    "year": 2025
                },
                {
                    "n": 89,
                    "title": "Translating Natural Language to Temporal Logics with Large Language Models and Model Checkers",
                    "url": "https://consensus.app/papers/details/f39bed7999bd5c5aaa25f3b473f4606d/?utm_source=claude_desktop",
                    "authors": "Daniel Mendoza et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What limits generalizing that documentation commit ratio?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-58",
            "claim": "Spec-first work moves effort upstream rather than removing it: practitioners reported more reliable agent behavior together with higher planning and review costs, and spec-driven projects made about twice as many documentation commits as feature commits",
            "grade": "moderate",
            "boundary": "2026 interview study, and a 2026 practice report of 214 commits and 77 agent conversations averaging 41 turns with Claude Code era tools. The second source is one author's projects",
            "role": "key",
            "sources": [
                {
                    "n": 52,
                    "title": "Spec-Driven Development as Prescribed and as Practiced",
                    "url": "https://consensus.app/papers/details/c6d7d0fed9645e93926a8ff526f220d9/?utm_source=claude_desktop",
                    "authors": "Shyam Agarwal et al.",
                    "year": 2026
                },
                {
                    "n": 53,
                    "title": "A Spec-Driven Workflow for AI-Assisted Domain-Driven Development: Insights from Practice",
                    "url": "https://consensus.app/papers/details/dbf2cf4b37db5940b22e52770b472f66/?utm_source=claude_desktop",
                    "authors": "Jefferson de Barros Santos",
                    "year": 2026
                }
            ]
        }
    ],
    "What limits GPT-5.1 INVEST scores as a metric?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-68",
            "claim": "An LLM scoring user stories against INVEST agrees only moderately with experts, rank correlations of about 0.53 to 0.65, and it scores Independent and Small more strictly",
            "grade": "moderate",
            "boundary": "GPT-5.1 on 49 industrial stories in one replication study, 2026. Agreement rose after an evaluate-improve-reevaluate cycle, with over 85 percent semantic agreement on most dimensions",
            "role": "key",
            "sources": [
                {
                    "n": 72,
                    "title": "LLM-Assisted INVEST Evaluation and Improvement of User Stories: An Industrial Replication Study",
                    "url": "https://consensus.app/papers/details/b01cee92391b51b887acc0d37a0aa6e4/?utm_source=claude_desktop",
                    "authors": "Erika Hernández-Agüero et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What limits how far the interviewer finding generalizes?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-69",
            "claim": "An LLM interviewer surfaces explicit requirements well but elicits fewer than half of a user's implicit requirements, and its effective questions arrive late in the dialogue",
            "grade": "moderate",
            "boundary": "Seven LLMs on 101 website elicitation scenarios with a validated simulated user (2026); a related 2026 agent from the same group gained 33 percent on implicit-requirement elicitation by following an experience ontology. A 2025 interview bot made about as many interviewer errors as humans in 33 simulated interviews. Simulated stakeholders throughout",
            "role": "key",
            "sources": [
                {
                    "n": 73,
                    "title": "ReqElicitGym: An Evaluation Environment for Interview Competence in Conversational Requirements Elicitation",
                    "url": "https://consensus.app/papers/details/34bd9187754a59c6babb0e12c2068bc1/?utm_source=claude_desktop",
                    "authors": "Dong-Ming Jin et al.",
                    "year": 2026
                },
                {
                    "n": 74,
                    "title": "From Chat to Interview: Agentic Requirements Elicitation with an Experience Ontology",
                    "url": "https://consensus.app/papers/details/a48904b1a33e5b1f9efe722882ab427b/?utm_source=claude_desktop",
                    "authors": "Dong-Ming Jin et al.",
                    "year": 2026
                },
                {
                    "n": 75,
                    "title": "LLMREI: Automating Requirements Elicitation Interviews with LLMs",
                    "url": "https://consensus.app/papers/details/5bfb2fd5cfdd550b8ac58a0969a35605/?utm_source=claude_desktop",
                    "authors": "Alexander Korn et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What limits how far the pseudocode finding generalizes?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-01",
            "claim": "A fine-grained, structured pseudocode specification makes generated code more stable and higher in quality than a natural-language specification of the same project",
            "grade": "moderate",
            "boundary": "GPT-5, DeepSeek-V3.1 and Qwen-3.7 on five medium-sized projects in several languages, 2026. One study",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "From Vibe to Spec: An Empirical Study to Demystify Specifications in Code Generation",
                    "url": "https://consensus.app/papers/details/cbc86cb97d41518fbfad35e7ed264902/?utm_source=claude_desktop",
                    "authors": "Rui-Rui He et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What limits the 5 of 7 repository result?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-30",
            "claim": "For edits that span a repository, a dependency-aware plan of edits made 5 of 7 repositories build and pass validity checks, against 0 for baselines with the same context and no plan",
            "grade": "moderate",
            "boundary": "GPT-4 era, 2023, on C# package migration and Python temporal edits touching 2 to 97 files",
            "role": "key",
            "sources": [
                {
                    "n": 29,
                    "title": "CodePlan: Repository-Level Coding using LLMs and Planning",
                    "url": "https://consensus.app/papers/details/3e8bdb3d94905bd2a12830d1c0369b98/?utm_source=claude_desktop",
                    "authors": "R. Bairi et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What limits the Agentless comparison for your decision?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-101",
            "claim": "A fixed workflow that a human designed can beat an agent that plans its own steps. A three-phase pipeline (localize, repair, validate) without LLM-chosen next actions had the highest SWE-bench Lite score among open-source agents, 32.00 percent at 0.70 dollars per issue. Agents without an explicit plan fell back on incomplete internal workflows",
            "grade": "moderate",
            "boundary": "Agentless, 2024, abstract names no model. SWE-agent with four unnamed LLMs, 2026. The 2024 comparison is against open-source agents of that year only. Read with folklore `agent_specs-35`: a fixed decomposition can work, but not always",
            "role": "key",
            "sources": [
                {
                    "n": 130,
                    "title": "Agentless: Demystifying LLM-based Software Engineering Agents",
                    "url": "https://consensus.app/papers/details/26a9586fd7f553fa8f75394a3bf8ff0c/?utm_source=claude_desktop",
                    "authors": "Chun Xia et al.",
                    "year": 2024
                },
                {
                    "n": 122,
                    "title": "From Plan to Action: How Well Do Agents Follow the Plan?",
                    "url": "https://consensus.app/papers/details/480e6527b97c5aa5b7345237943a9db0/?utm_source=claude_desktop",
                    "authors": "Shu-Yang Liu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What limits the ALFWorld replanning result for code?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-100",
            "claim": "A plan that the agent revises from execution evidence beats the same harness without revision. A phase planner coupled with memory, which triggers replanning when the agent is stuck, resolved 2.8 to 5.0 more points of SWE-bench Verified. The coupling beat each part alone",
            "grade": "moderate",
            "boundary": "Claude Haiku 4.5, DeepSeek-V4-Flash and an OpenHands port, 2026. On ALFWorld and MiniWoB++ (not code), closed-loop plan refinement beat static plans by 3.73 and 4.11 percent with 2 to 600 times fewer samples, 2023 GPT-3.5 era. Seam: `agent_specs-34` keeps decomposition only where the executor fails",
            "role": "key",
            "sources": [
                {
                    "n": 128,
                    "title": "Coupling Planning with Episodic Memory in LLM Agents for Software Issue Resolution",
                    "url": "https://consensus.app/papers/details/b5fe9beab89056e4bebb4d4c3a4dca80/?utm_source=claude_desktop",
                    "authors": "Jia-Hao Zhang et al.",
                    "year": 2026
                },
                {
                    "n": 129,
                    "title": "AdaPlanner: Adaptive Planning from Feedback with Language Models",
                    "url": "https://consensus.app/papers/details/7983055242305f529e845585f62506be/?utm_source=claude_desktop",
                    "authors": "Haotian Sun et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What limits the GPT-4o follow-up question evidence?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-71",
            "claim": "LLM-generated follow-up questions for an elicitation interview are no worse than human-written ones on clarity, relevance and informativeness, and they beat them when guided by known interviewer-mistake types",
            "grade": "moderate",
            "boundary": "GPT-4o in two controlled experiments, 2025. One study",
            "role": "key",
            "sources": [
                {
                    "n": 78,
                    "title": "Requirements Elicitation Follow-Up Question Generation",
                    "url": "https://consensus.app/papers/details/b8803718cdfa5eb792890030ebd85c14/?utm_source=claude_desktop",
                    "authors": "Yu-Chen Shen et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What limits the plan mode study's transfer to your team?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-103",
            "claim": "A plan mode changed the user's experience more than the outcome. Spreadsheet users with a plan mode got task outcomes similar to those of a no-plan baseline, with less refinement and a better perception of the tool",
            "grade": "moderate",
            "boundary": "Within-subjects user study, N=24 end-user spreadsheet programmers, 2026, abstract names no model. End users, not professional developers. Seam: `agentic_coding-79` and `-81` keep trust in an approved plan and its safety; this row keys the effect on the outcome",
            "role": "key",
            "sources": [
                {
                    "n": 132,
                    "title": "Plans Work in Mysterious Ways: Evaluating a Plan Mode for Spreadsheet Agents",
                    "url": "https://consensus.app/papers/details/8dee6475b27e525ebe10d5fc20fb04a2/?utm_source=claude_desktop",
                    "authors": "Aayush Kumar et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What limits the RFC critique benchmark?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-27",
            "claim": "Agents find few of the deficiencies that expert reviewers find in a design proposal: the best, GPT-5.4, matched 44.4 percent of the critiques maintainers raised in historical RFC reviews",
            "grade": "moderate",
            "boundary": "Tasks from Kubernetes, React, Rust, TVM and vLLM RFCs, 2026. One benchmark, without execution feedback. The about-half rate is not specific to RFCs: on requirements documents the best of ten 2026 OpenAI and Anthropic models found a median 47 percent of expert-identified issues",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "SpecBench: Evaluating Specification-Level Reasoning for Software Engineering LLM Agents",
                    "url": "https://consensus.app/papers/details/364a8537ddcb5c36bf766227e3d6207e/?utm_source=claude_desktop",
                    "authors": "Grant Hamblin et al.",
                    "year": 2026
                },
                {
                    "n": 65,
                    "title": "Two Truths and A Lie? Benchmarking Off-the-Shelf LLMs for Requirements Quality Assessment: Performance, False Alarms, and Misses",
                    "url": "https://consensus.app/papers/details/eadd965cdffd561c8e6a7f654a4c2438/?utm_source=claude_desktop",
                    "authors": "J. Shefa et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What limits the subpar-plan finding's reach?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-96",
            "claim": "A bad plan is worse than no plan. A standard plan improved issue resolution, but a subpar plan hurt performance more than no plan at all",
            "grade": "moderate",
            "boundary": "21,120 SWE-agent trajectories, four unnamed LLMs, SWE-bench Verified and Pro, eight plan variations, 2026 (ASE). One large study, one scaffold",
            "role": "key",
            "sources": [
                {
                    "n": 122,
                    "title": "From Plan to Action: How Well Do Agents Follow the Plan?",
                    "url": "https://consensus.app/papers/details/480e6527b97c5aa5b7345237943a9db0/?utm_source=claude_desktop",
                    "authors": "Shu-Yang Liu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What link did spec use show with architecture adherence?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-12",
            "claim": "Repositories in the top third of specification quality spent 11.8 percent of their commits on bug fixes, against 20.4 percent in the bottom third",
            "grade": "moderate",
            "boundary": "114 open-source spec-driven repositories scored against ISO/IEC/IEEE 29148, 2026. Correlational: the top third also had a median of four times as many contributors. A 2026 practice report found r=0.61 between specification use and adherence to architectural practices, with causality unclear",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "The EPIC Framework for Spec-Driven Development",
                    "url": "https://consensus.app/papers/details/b7114c4cc1ac547f985fab2e1225f038/?utm_source=claude_desktop",
                    "authors": "B. Claudino et al.",
                    "year": 2026
                },
                {
                    "n": 53,
                    "title": "A Spec-Driven Workflow for AI-Assisted Domain-Driven Development: Insights from Practice",
                    "url": "https://consensus.app/papers/details/dbf2cf4b37db5940b22e52770b472f66/?utm_source=claude_desktop",
                    "authors": "Jefferson de Barros Santos",
                    "year": 2026
                }
            ]
        }
    ],
    "What made a clarifying agent efficient?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-19",
            "claim": "Not all missing information matters equally: an 8B clarification module trained on which information predicts success matched GPT-5's resolution rate on underspecified issues while asking 41 percent fewer questions",
            "grade": "moderate",
            "boundary": "One 2026 study with simulated users. Task relevance and what a user can realistically answer were the two properties that mattered",
            "role": "key",
            "sources": [
                {
                    "n": 21,
                    "title": "Asking What Matters: Reward-Driven Clarification for Software Engineering Tasks",
                    "url": "https://consensus.app/papers/details/0710bdd7149b505b8f2080fb96a42b16/?utm_source=claude_desktop",
                    "authors": "S. Vijayvargiya et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What most improved first-try perfect runs?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-46",
            "claim": "With the specification held fixed, raising reasoning effort from High to xHigh lifted first-try perfect runs from 28 to 89 percent and cut corrective prompts about five-fold",
            "grade": "moderate",
            "boundary": "90 runs building one application from one detailed specification, several 2026 model generations and two harnesses. A testing tool raised cost by 42 to 68 percent with no functional gain",
            "role": "key",
            "sources": [
                {
                    "n": 46,
                    "title": "Reasoning effort, not tool access, buys first-try reliability in agentic code generation: an observational study",
                    "url": "https://consensus.app/papers/details/a852570d62925d8abb376ad6dd957d13/?utm_source=claude_desktop",
                    "authors": "Achint Mehta",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agent_specs",
            "claimId": "agent_specs-45",
            "claim": "With a good enough specification, the model you hand it to does not matter",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A 2026 review asserts that specification discipline, not model capability, is the binding constraint. With one detailed specification, model tier dominated 90 runs in 2026, and on the same specifications gpt-5.3-codex solved 19 of 22 tasks against 15 for claude-opus-4.6. A 2026 one-person-squad case study states the same belief. The 2026 controlled study of `-49` contradicts it: with the specification fixed, model strength decided how much the format mattered",
            "role": "distractor",
            "sources": [
                {
                    "n": 45,
                    "title": "The Productivity-Reliability Paradox: Specification-Driven Governance for AI-Augmented Software Development",
                    "url": "https://consensus.app/papers/details/fc9e0099b4ec5c54a8648ec26372d59a/?utm_source=claude_desktop",
                    "authors": "Sabry E. Farrag",
                    "year": 2026
                },
                {
                    "n": 46,
                    "title": "Reasoning effort, not tool access, buys first-try reliability in agentic code generation: an observational study",
                    "url": "https://consensus.app/papers/details/a852570d62925d8abb376ad6dd957d13/?utm_source=claude_desktop",
                    "authors": "Achint Mehta",
                    "year": 2026
                },
                {
                    "n": 47,
                    "title": "SWE-AGI: Benchmarking Specification-Driven Software Construction with MoonBit in the Era of Autonomous Agents",
                    "url": "https://consensus.app/papers/details/ece19869b8205273a97ebc764375f839/?utm_source=claude_desktop",
                    "authors": "Zhirui Zhang et al.",
                    "year": 2026
                },
                {
                    "n": 56,
                    "title": "One Developer Is All You Need: A Case Study of an AI-Augmented One-Person Squad in a Brownfield Enterprise",
                    "url": "https://consensus.app/papers/details/2a9094ebe302585294bf976a282ddead/?utm_source=claude_desktop",
                    "authors": "Marcelo Vilas Boas et al.",
                    "year": 2026
                },
                {
                    "n": 48,
                    "title": "Architecture as Capability Equalizer for Coding Agents",
                    "url": "https://consensus.app/papers/details/4e00e2fb8c165b6a9048bd2786f838d2/?utm_source=claude_desktop",
                    "authors": "A. Canedo",
                    "year": 2026
                }
            ]
        }
    ],
    "What most likely caused the muddled reasoning?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-92",
            "claim": "Unclear requirements, more than weak reasoning, are behind most bad reasoning in failed generated code",
            "grade": "moderate",
            "boundary": "1,023 failed samples, 2025: external factors, mainly unclear requirements and missing context, caused 53.60 percent of low-quality reasoning, and internal factors 40.10 percent. Models are not named in the abstract. RTL code with DeepSeek-v3.2-Speciale, 2025: most errors came from missing domain knowledge and ambiguous design descriptions, not reasoning",
            "role": "key",
            "sources": [
                {
                    "n": 105,
                    "title": "Are They All Good? Evaluating the Quality of CoTs in LLM-Based Code Generation",
                    "url": "https://consensus.app/papers/details/7bf8ddbb30075b73994c4ee4c5034831/?utm_source=claude_desktop",
                    "authors": "Binquan Zhang et al.",
                    "year": 2025
                },
                {
                    "n": 106,
                    "title": "Understanding and Mitigating Errors of LLM-Generated RTL Code",
                    "url": "https://consensus.app/papers/details/b88f6780e65a5f5282663efb19798653/?utm_source=claude_desktop",
                    "authors": "Jia-Zhe Zhang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What mostly decided verified-generation success there?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-116",
            "claim": "Given a formal specification, adding a natural-language description of the same task did not significantly improve verified code generation",
            "grade": "moderate",
            "boundary": "Off-the-shelf LLMs, not named in the abstract, on 12,504 formal specifications in Dafny, Verus/Rust and Lean, 2025. Success depended mostly on the language: 82 percent in Dafny, 44 percent in Verus, 27 percent in Lean. One benchmark, preprint",
            "role": "key",
            "sources": [
                {
                    "n": 152,
                    "title": "A benchmark for vericoding: formally verified program synthesis",
                    "url": "https://consensus.app/papers/details/4646a4fc79985a5b93c82c9cb08dafdb/?utm_source=claude_desktop",
                    "authors": "Sergiu Bursuc et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What must people still supply against incomplete fixes?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-115",
            "claim": "Strengthening a weak acceptance suite with generated tests prevents one kind of overfitting and not the other: it cut patches that broke existing behavior, but it barely helped against incomplete fixes, because generated tests have no oracle for the missing behavior",
            "grade": "moderate",
            "boundary": "UnsatGuided with the Nopol synthesis repair tool on 224 Defects4J bugs, 2018. Pre-LLM repair. The oracle problem it names applies to any generated test. Seam: `agentic_coding-03` keeps the share of test-passing agent patches that are wrong",
            "role": "key",
            "sources": [
                {
                    "n": 151,
                    "title": "Alleviating patch overfitting with automatic test generation: a study of feasibility and effectiveness for the Nopol repair system",
                    "url": "https://consensus.app/papers/details/8a90ad75c40e5370b63dc84edd5a2aca/?utm_source=claude_desktop",
                    "authors": "Zhongxing Yu et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What must the intake team benchmark instead?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-20",
            "claim": "Strong code generation does not carry over to requirement clarification, and more reasoning effort gives only marginal gains in spotting ambiguity",
            "grade": "moderate",
            "boundary": "Six 2026 models on an interactive benchmark built from real programming tasks. Clarification fell sharply as the number of ambiguities per task rose. ClarEval (2026) is a second independent source: across eleven agents, models like GPT-5-Coder excel at coding and lack clarification strategy",
            "role": "key",
            "sources": [
                {
                    "n": 15,
                    "title": "ClarifyCodeBench: Evaluating LLMs on Clarifying Ambiguous Requirements for Code Generation",
                    "url": "https://consensus.app/papers/details/e3039172f33d5f7ab4b327b9a6e9b52a/?utm_source=claude_desktop",
                    "authors": "Zheng Fang et al.",
                    "year": 2026
                },
                {
                    "n": 115,
                    "title": "ClarEval: A Benchmark for Evaluating Clarification Skills of Code Agents under Ambiguous Instructions",
                    "url": "https://consensus.app/papers/details/f936e4ac790c53a1a57b93f85fbfbd4e/?utm_source=claude_desktop",
                    "authors": "Jia-Lin Li et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agent_specs",
            "claimId": "agent_specs-21",
            "claim": "A capable coding agent will ask when the task is unclear",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: 2024 code models wrote code in over 60 percent of ambiguous cases, 2025 and 2026 agents could not separate clear from underspecified tasks, and 2026 models that recognized ambiguity still answered directly. Retrieved context widens the gap between recognizing ambiguity and asking, because 2026 models answer directly even more often",
            "role": "distractor",
            "sources": [
                {
                    "n": 16,
                    "title": "HumanEvalComm: Benchmarking the Communication Competence of Code Generation for LLMs and LLM Agents",
                    "url": "https://consensus.app/papers/details/b20bdec349e354e5a992214ab58a8022/?utm_source=claude_desktop",
                    "authors": "J. Wu et al.",
                    "year": 2024
                },
                {
                    "n": 14,
                    "title": "Knowing but Not Showing: LLMs Recognize Ambiguity but Rarely Ask Clarifying Questions",
                    "url": "https://consensus.app/papers/details/58689a77e318566ebbe5b132a831e098/?utm_source=claude_desktop",
                    "authors": "Jinyan Su et al.",
                    "year": 2026
                },
                {
                    "n": 12,
                    "title": "Ambig-SWE: Interactive Agents to Overcome Underspecificity in Software Engineering",
                    "url": "https://consensus.app/papers/details/d34649283afa5d0294e3c3ca91c672cd/?utm_source=claude_desktop",
                    "authors": "S. Vijayvargiya et al.",
                    "year": 2025
                },
                {
                    "n": 13,
                    "title": "HiL-Bench (Human-in-Loop Benchmark): Do Agents Know When to Ask for Help?",
                    "url": "https://consensus.app/papers/details/8a8ffd42b1515530a0e0ceb77176958b/?utm_source=claude_desktop",
                    "authors": "T. Trinh et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What narrows how far that ingestion result travels?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-51",
            "claim": "When a specification produced in one agent's toolkit must be consumed by another agent, rewriting it for the consumer recovered much of the loss, compression gave no universal benefit, and retrieval-based ingestion was the only strategy on the cost-quality frontier of both consuming agents",
            "grade": "moderate",
            "boundary": "Amazon Kiro, Google Gemini and GitHub Copilot on 1,802 Oracle-to-PostgreSQL scripts, 2026. One migration task family. Same source as ledger [4]; this row keys the remedy, `-10` keys the transfer",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "Specification Portability Across LLM Development Agents: Cross-Agent Compatibility in Specification-Driven Software Migration",
                    "url": "https://consensus.app/papers/details/b1d22f58dba6514eb59c0aa0e4964c2a/?utm_source=claude_desktop",
                    "authors": "Oleg Grynets et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What NFR F1 did the transcript-only draft reach?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-70",
            "claim": "Elicitation from an interview transcript alone under-covers non-functional requirements: adding an analogous system's artifacts and a softgoal graph raised NFR F1 from 37 to 67 percent for ChatGPT-5 and from 33 to 62 percent for DeepSeek-V3",
            "grade": "moderate",
            "boundary": "Four 2026 LLMs including Claude Sonnet 4.6, which reached full NFR recall; the baseline came from a 2025 ChatGPT-4 and DeepSeek-V3 study that found weak handling of ambiguity and categorization. Same research group, small case studies",
            "role": "key",
            "sources": [
                {
                    "n": 76,
                    "title": "Exploring Multiple Sources to Enhance LLM Effectiveness in Non-Functional Requirements Elicitation",
                    "url": "https://consensus.app/papers/details/b91112e421aa58ccb8924c549538494b/?utm_source=claude_desktop",
                    "authors": "Camila Almeida et al.",
                    "year": 2026
                },
                {
                    "n": 77,
                    "title": "From Elicitation Interviews to Software Requirements: Evaluating LLM Performance in Requirement Generation",
                    "url": "https://consensus.app/papers/details/315c068879df515593f5d535e2c3a84c/?utm_source=claude_desktop",
                    "authors": "Camila Almeida et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What predicted model success more than general coding skill?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-113",
            "claim": "When the test suite is the whole specification, instruction following and in-context learning predict success more than general coding skill, and the main failure is instruction loss in long test-only prompts",
            "grade": "moderate",
            "boundary": "19 frontier models on WebApp1K, 1,000 web-app tasks across 20 domains, 2025. One benchmark, one author. Seam: `prompting-30` keeps test cases added to a natural-language prompt; here the tests replace the prose",
            "role": "key",
            "sources": [
                {
                    "n": 149,
                    "title": "Tests as Prompt: A Test-Driven-Development Benchmark for LLM Code Generation",
                    "url": "https://consensus.app/papers/details/5549053e84aa5faeafe025510ab8bb8b/?utm_source=claude_desktop",
                    "authors": "Yi Cui",
                    "year": 2025
                }
            ]
        }
    ],
    "What predicted the gain from plan search?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-102",
            "claim": "A search over several natural-language plans finds more correct code than repeated samples of the code. Claude 3.5 Sonnet with plan search reached a pass@200 of 77.0 percent on LiveCodeBench, against 60.6 percent for repeated sampling and a pass@1 of 41.4 percent. The diversity of the ideas predicted the gain",
            "grade": "moderate",
            "boundary": "Claude 3.5 Sonnet and other models on HumanEval+, MBPP+ and LiveCodeBench, 2024. Model-written plans inside an inference-time search, not a plan handed to an agent. Seam: llm_fundamentals keeps sampling and voting (`llm_fundamentals-117`)",
            "role": "key",
            "sources": [
                {
                    "n": 131,
                    "title": "Planning In Natural Language Improves LLM Search For Code Generation",
                    "url": "https://consensus.app/papers/details/24e2d5087ddb58d9bff914548a588f6c/?utm_source=claude_desktop",
                    "authors": "Evan Z. Wang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What separates the two test-writing results?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-114",
            "claim": "Making the model write executable tests before the implementation, then refine code and tests together on execution feedback, beat reasoning-only prompting on LiveCodeBench and retrieval and agent baselines on RepoEval",
            "grade": "moderate",
            "boundary": "TDD-Agent, 2026. The abstract gives the direction, not the size, and names no model. The refinement also raised the tests' coverage and mutation scores. Bounds folklore `agent_specs-41`: an enforced test-first structure helps where an instruction to write more tests did not",
            "role": "key",
            "sources": [
                {
                    "n": 150,
                    "title": "TDD-Agent: Test-Driven Reasoning for Code Generation",
                    "url": "https://consensus.app/papers/details/dab39889f9ee5e9bbddf580b1351b32f/?utm_source=claude_desktop",
                    "authors": "Hong Yu et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agent_specs",
            "claimId": "agent_specs-41",
            "claim": "Telling the agent to write its own tests makes it resolve more tasks",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: a 2026 prompt intervention that raised or cut agent test writing did not change final outcomes, and GPT-5.2 wrote almost no tests while matching top agents. An enforced test-first loop with refinement does help (2026), so the folklore holds against an instruction to write tests, not against a test-first structure. A 2026 study found TDD instructions alone raised regressions",
            "role": "distractor",
            "sources": [
                {
                    "n": 40,
                    "title": "Rethinking the Value of Agent-Generated Tests for LLM-Based Software Engineering Agents",
                    "url": "https://consensus.app/papers/details/03e5282b536e599aa1735e146d68ac12/?utm_source=claude_desktop",
                    "authors": "Zhi Chen et al.",
                    "year": 2026
                },
                {
                    "n": 150,
                    "title": "TDD-Agent: Test-Driven Reasoning for Code Generation",
                    "url": "https://consensus.app/papers/details/dab39889f9ee5e9bbddf580b1351b32f/?utm_source=claude_desktop",
                    "authors": "Hong Yu et al.",
                    "year": 2026
                },
                {
                    "n": 158,
                    "title": "TDAD: Test-Driven Agentic Development - Reducing Code Regressions in AI Coding Agents via Graph-Based Impact Analysis",
                    "url": "https://consensus.app/papers/details/9a6376b4610e5eb8862bd29928c1be90/?utm_source=claude_desktop",
                    "authors": "Pepe Alonso et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What shape did accuracy against clarification rate take?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-87",
            "claim": "More clarifying questions give diminishing returns, and untuned agents ask inefficiently: targeted selection matched or beat broad asking with 1.5 to 2.7 times fewer questions",
            "grade": "moderate",
            "boundary": "Qwen2.5-Coder-7B on HumanEvalComm, 2026: a budget-constrained policy got higher accuracy at a lower clarification rate, on a log-shaped frontier. Tool-calling agents, 2025: 7 to 39 percent more coverage with 1.5 to 2.7 times fewer questions. tau-Bench, 2026: plus 3.7 percent success for 0.3 extra steps. NLP tasks, 2023: clarifying the best-chosen 10 percent doubled the gain of random choice. Only the first is code. Distinct from `-19`, which keys which information matters",
            "role": "key",
            "sources": [
                {
                    "n": 108,
                    "title": "Pareto-Dominant Clarification: Post-Training Coding LLMs via PPO-Lagrangian Budget Constraints",
                    "url": "https://consensus.app/papers/details/60b1f055c0fa5a7496812a3732a91eaa/?utm_source=claude_desktop",
                    "authors": "Abhinav Rajput et al.",
                    "year": null
                },
                {
                    "n": 107,
                    "title": "Structured Uncertainty guided Clarification for LLM Agents",
                    "url": "https://consensus.app/papers/details/4e3e3543b737533da4ef0f9df54b64cd/?utm_source=claude_desktop",
                    "authors": "Manan Suri et al.",
                    "year": 2025
                },
                {
                    "n": 109,
                    "title": "Uncertainty-Aware Clarification in LLM Agents with Information Gain",
                    "url": "https://consensus.app/papers/details/f5e7ef2f3e0e5b32bbe620435574cc83/?utm_source=claude_desktop",
                    "authors": "Meng-Yi Deng et al.",
                    "year": 2026
                },
                {
                    "n": 114,
                    "title": "Clarify When Necessary: Resolving Ambiguity Through Interaction with LMs",
                    "url": "https://consensus.app/papers/details/2ceab0f9e7eb573aabbf5ac600b5909c/?utm_source=claude_desktop",
                    "authors": "Michael J.Q. Zhang et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What share of critiques did the best agent find?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-27",
            "claim": "Agents find few of the deficiencies that expert reviewers find in a design proposal: the best, GPT-5.4, matched 44.4 percent of the critiques maintainers raised in historical RFC reviews",
            "grade": "moderate",
            "boundary": "Tasks from Kubernetes, React, Rust, TVM and vLLM RFCs, 2026. One benchmark, without execution feedback. The about-half rate is not specific to RFCs: on requirements documents the best of ten 2026 OpenAI and Anthropic models found a median 47 percent of expert-identified issues",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "SpecBench: Evaluating Specification-Level Reasoning for Software Engineering LLM Agents",
                    "url": "https://consensus.app/papers/details/364a8537ddcb5c36bf766227e3d6207e/?utm_source=claude_desktop",
                    "authors": "Grant Hamblin et al.",
                    "year": 2026
                },
                {
                    "n": 65,
                    "title": "Two Truths and A Lie? Benchmarking Off-the-Shelf LLMs for Requirements Quality Assessment: Performance, False Alarms, and Misses",
                    "url": "https://consensus.app/papers/details/eadd965cdffd561c8e6a7f654a4c2438/?utm_source=claude_desktop",
                    "authors": "J. Shefa et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What share of expert-found issues does an LLM review catch?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-64",
            "claim": "An off-the-shelf LLM reviewing a requirements document finds about half of the issues that expert reviewers find",
            "grade": "strong",
            "boundary": "Four independent studies: the best of ten OpenAI and Anthropic models across five generations found a median 47 percent of expert-identified issues with 11 percent false flags (2026); ChatGPT and Gemini reached half the effectiveness of human document review (2025); GPT-4-Turbo reported few deficits that rarely matched the sample solution in a replicated inspection experiment (2024); zero-shot GPT-4 on an industrial SRS reached precision 0.39 on ambiguity and 0.43 on inconsistency (2024)",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "Two Truths and A Lie? Benchmarking Off-the-Shelf LLMs for Requirements Quality Assessment: Performance, False Alarms, and Misses",
                    "url": "https://consensus.app/papers/details/eadd965cdffd561c8e6a7f654a4c2438/?utm_source=claude_desktop",
                    "authors": "J. Shefa et al.",
                    "year": 2026
                },
                {
                    "n": 66,
                    "title": "Generative AI Efficiency and Effectiveness in Software Project Documentation Review Process",
                    "url": "https://consensus.app/papers/details/ffd4829f1b3b5b2fa3c18fcdfec63285/?utm_source=claude_desktop",
                    "authors": "Kadir Alpaslan Demir et al.",
                    "year": 2025
                },
                {
                    "n": 67,
                    "title": "Can Large Language Models (LLMs) Compete with Human Requirements Reviewers? - Replication of an Inspection Experiment on Requirements Documents",
                    "url": "https://consensus.app/papers/details/933896a025265eada12aaab82c053cac/?utm_source=claude_desktop",
                    "authors": "Daniel Seifert et al.",
                    "year": 2024
                },
                {
                    "n": 68,
                    "title": "Can GPT-4 Aid in Detecting Ambiguities, Inconsistencies, and Incompleteness in Requirements Analysis? A Comprehensive Case Study",
                    "url": "https://consensus.app/papers/details/d8c635d20c7d5f0aa78b7fc77c08194d/?utm_source=claude_desktop",
                    "authors": "Taslim Mahbub et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "agent_specs",
            "claimId": "agent_specs-80",
            "claim": "An off-the-shelf LLM can take over the quality review of a requirements document",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: a 2026 benchmark names the expectation that LLMs can absorb requirement quality assessment and finds the best of ten models caught 47 percent of expert issues; a 2024 review documents renewed enthusiasm for LLMs in RE and scrutinizes it. See agent_specs-64",
            "role": "distractor",
            "sources": [
                {
                    "n": 65,
                    "title": "Two Truths and A Lie? Benchmarking Off-the-Shelf LLMs for Requirements Quality Assessment: Performance, False Alarms, and Misses",
                    "url": "https://consensus.app/papers/details/eadd965cdffd561c8e6a7f654a4c2438/?utm_source=claude_desktop",
                    "authors": "J. Shefa et al.",
                    "year": 2026
                },
                {
                    "n": 96,
                    "title": "Challenges in applying large language models to requirements engineering tasks",
                    "url": "https://consensus.app/papers/details/8d04d7637dde52bd8e74400ef94ca689/?utm_source=claude_desktop",
                    "authors": "J. Norheim et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What share of injected bugs do such suites catch?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-120",
            "claim": "Agents can build software that they cannot verify: given a detailed specification, frontier agents' own test suites reached mutation scores below 60 percent, while their implementations passed 82 percent of the reference tests",
            "grade": "moderate",
            "boundary": "TestSuiteBench, 165 open-source applications, about 74 single-requirement mutants each, 2026 frontier agents not named in the abstract. 88 percent of agent tests passed on the reference code. The suites missed input combinations and were smaller than the reference suites. Seam: `ai_code_review-67` keeps unit-test coverage against mutation score",
            "role": "key",
            "sources": [
                {
                    "n": 156,
                    "title": "TestSuiteBench: Coding Agents Struggle to Generate Strong Test Suites from Specifications",
                    "url": "https://consensus.app/papers/details/c3c4bacf88ed5cc0ace2a536df966fcf/?utm_source=claude_desktop",
                    "authors": "Kazuki Egashira et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What share of spec tasks did the best model pass?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-23",
            "claim": "Writing a specification is harder for a model than writing the code: the best of 15 models passed 20.2 percent of repository-level executable specification tasks, and model-written formal specifications omitted input assumptions",
            "grade": "moderate",
            "boundary": "15 models of 2026 on CodeSpecBench, and Gemini 3.1 Pro at 77.8 percent against 51.1 to 57.8 percent for other frontier models on 581 Verus tasks, 2026. An LLM judge missed 26 percent of the specification failures. The gap extends to system-level specification languages: across 30 LLMs in 2026, at most 8.6 percent of natural-language-to-TLA+ specifications were semantically correct",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "CodeSpecBench: Benchmarking LLMs for Executable Behavioral Specification Generation",
                    "url": "https://consensus.app/papers/details/7ca6112daf0f58718bdef3bbb25f1ea1/?utm_source=claude_desktop",
                    "authors": "Zaoyu Chen et al.",
                    "year": 2026
                },
                {
                    "n": 23,
                    "title": "Verus-SpecGym: An Agentic Environment for Evaluating Specification Autoformalization",
                    "url": "https://consensus.app/papers/details/6c07c3f6cb0a5d5facefa44c44480226/?utm_source=claude_desktop",
                    "authors": "Anmol Agarwal et al.",
                    "year": 2026
                },
                {
                    "n": 83,
                    "title": "Can LLMs Write Correct TLA+ Specifications? Evaluating Natural-Language-to-TLA+ Generation",
                    "url": "https://consensus.app/papers/details/c52b074c501156879a23c02c55cfb2a1/?utm_source=claude_desktop",
                    "authors": "Arslan Bisharat et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agent_specs",
            "claimId": "agent_specs-26",
            "claim": "An agent can be trusted to write the specification it then builds to",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: an agent-written specification gave Claude Opus 4.8 no gain in 2026, the best 2026 model passed a fifth of repository-level specification tasks, and model-written formal specifications omitted assumptions. A 2026 study of 30 LLMs concludes that they do not produce reliable TLA+ specifications without expert oversight",
            "role": "distractor",
            "sources": [
                {
                    "n": 24,
                    "title": "SWE-Proof: Can Language Models Resolve Real-World Issues with Machine-Checked Proofs?",
                    "url": "https://consensus.app/papers/details/e3ee911f6169512083d3e7481f52858b/?utm_source=claude_desktop",
                    "authors": "George Ma et al.",
                    "year": 2026
                },
                {
                    "n": 22,
                    "title": "CodeSpecBench: Benchmarking LLMs for Executable Behavioral Specification Generation",
                    "url": "https://consensus.app/papers/details/7ca6112daf0f58718bdef3bbb25f1ea1/?utm_source=claude_desktop",
                    "authors": "Zaoyu Chen et al.",
                    "year": 2026
                },
                {
                    "n": 23,
                    "title": "Verus-SpecGym: An Agentic Environment for Evaluating Specification Autoformalization",
                    "url": "https://consensus.app/papers/details/6c07c3f6cb0a5d5facefa44c44480226/?utm_source=claude_desktop",
                    "authors": "Anmol Agarwal et al.",
                    "year": 2026
                },
                {
                    "n": 83,
                    "title": "Can LLMs Write Correct TLA+ Specifications? Evaluating Natural-Language-to-TLA+ Generation",
                    "url": "https://consensus.app/papers/details/c52b074c501156879a23c02c55cfb2a1/?utm_source=claude_desktop",
                    "authors": "Arslan Bisharat et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What share of the story rewrites made things worse?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-72",
            "claim": "LLM rewrites of requirement statements improve most of them, but not all: stakeholders rated rewrites of their own statements higher on intent, readability and unambiguity, and in expert review 70 percent of rewrites improved the story while 10 percent made it worse",
            "grade": "moderate",
            "boundary": "26 participants and 130 statements, model not named in the abstract, self-rated (2026); a Spanish-language pipeline on 100 stories with n=30 paired expert reviews, generated acceptance criteria correct in 86.7 percent (2026). Both small",
            "role": "key",
            "sources": [
                {
                    "n": 79,
                    "title": "Supporting Stakeholder Requirements Expression with LLM Revisions: An Empirical Evaluation",
                    "url": "https://consensus.app/papers/details/19a3d34521075cc5984862b9d425c148/?utm_source=claude_desktop",
                    "authors": "Michael Mircea et al.",
                    "year": 2026
                },
                {
                    "n": 80,
                    "title": "LOONA: An LLM Assistant for Spanish Language User Story Quality Assurance in Agile Development",
                    "url": "https://consensus.app/papers/details/579df9ba74e650f699f1863edc1ce87d/?utm_source=claude_desktop",
                    "authors": "Francisco Antonio Mejía Domínguez et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should the org add before stakeholder documents reach agents?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-09",
            "claim": "Rewriting an underspecified issue into a structured, information-rich problem statement before the run raises the share of issues an agent resolves",
            "grade": "strong",
            "boundary": "Four independent 2025 and 2026 studies: plus 20 percent on SWE-bench Verified from pre-exploration, plus 17.40 and 13.17 percent from requirement-driven agents, and plus 4.09 points from repaired descriptions with GPT-4o and DeepSeek-V3. Each is an author-built tool against a default baseline",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "CodeScout: Contextual Problem Statement Enhancement for Software Agents",
                    "url": "https://consensus.app/papers/details/2b86ed71100b5928904d23224866d106/?utm_source=claude_desktop",
                    "authors": "Manan Suri et al.",
                    "year": 2026
                },
                {
                    "n": 6,
                    "title": "REAgent: Requirement-Driven LLM Agents for Software Issue Resolution",
                    "url": "https://consensus.app/papers/details/0a772220aff85ae3be3ffa596a5efe62/?utm_source=claude_desktop",
                    "authors": "Shiqing Kuang et al.",
                    "year": 2026
                },
                {
                    "n": 7,
                    "title": "WiseSpec: Requirements-Driven Agents for Code Generation",
                    "url": "https://consensus.app/papers/details/735043edfdb157a6a34bda866a1df9f5/?utm_source=claude_desktop",
                    "authors": "Zhao Tian",
                    "year": 2026
                },
                {
                    "n": 8,
                    "title": "Automated Repair of Ambiguous Problem Descriptions for LLM-Based Code Generation",
                    "url": "https://consensus.app/papers/details/5953baf3f03a57e0a46137728f7d4123/?utm_source=claude_desktop",
                    "authors": "Hao-Xiang Jia et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "agent_specs",
            "claimId": "agent_specs-79",
            "claim": "A requirements document written for people can be handed to a coding LLM as it is",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: a 2025 RE study names the vision that LLMs will build from requirements a domain expert feeds in, and its 18 practitioners from 14 companies found such requirements too abstract; they decomposed them into tasks and added design decisions and architectural constraints first. Line seam: may sit better with Spec Content & Structure",
            "role": "distractor",
            "sources": [
                {
                    "n": 95,
                    "title": "From Requirements to Code: Understanding Developer Practices in LLM-Assisted Software Engineering",
                    "url": "https://consensus.app/papers/details/4f0b753d582858f99fd194b96f50b1a7/?utm_source=claude_desktop",
                    "authors": "Jonathan Ullrich et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What should you add to the bug ticket first?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-05",
            "claim": "The parts of an issue that predict agent success are concrete and executable: fix suggestions, reproduction scripts and localization information, and both ablated models depended on localization cues and the expected behavior",
            "grade": "moderate",
            "boundary": "433 SWE-bench Verified issues attempted by 87 repair agents, plus ablations on Qwen and Gemma models on SWE-bench Pro, 2026. The first analysis is observational. A 2026 controlled study agrees that the desired behavior carries the result, and adds the motivation as a second such field",
            "role": "key",
            "sources": [
                {
                    "n": 3,
                    "title": "What Makes a Good Bug Report for an AI Agent?",
                    "url": "https://consensus.app/papers/details/81dd0cc3538f5850a4cad475aff2bcae/?utm_source=claude_desktop",
                    "authors": "Lara Khatib et al.",
                    "year": 2026
                },
                {
                    "n": 161,
                    "title": "RealSWE: A Compositional Evaluation of Coding Agents under Realistic User Requests",
                    "url": "https://consensus.app/papers/details/15f14eb4f55353639827f5f5883e5abd/?utm_source=claude_desktop",
                    "authors": "Gyuhyeong Kim et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agent_specs",
            "claimId": "agent_specs-08",
            "claim": "A longer and more detailed task description gets better work from a coding agent",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: longer bug reports were associated with lower odds of resolution across 87 agents in 2026, and specification size alone did not predict implementation quality across five 2026 agents. `prompting-77` grades the same belief for one prompt. A fuller specification gave only 1 to 3 percent on real class-level tasks in 2025, and a 926-word specification was enough to regenerate a coding agent in 2026. A bare user story cost 29.7 percent more tokens than the full specification in 2026: removing content costs tokens, adding it does not reliably add quality. Edge-case hints added 15.9 points on edge cases in 2024, while richer non-functional content did not add correctness in 2026. The content of the addition decides, not its amount",
            "role": "distractor",
            "sources": [
                {
                    "n": 3,
                    "title": "What Makes a Good Bug Report for an AI Agent?",
                    "url": "https://consensus.app/papers/details/81dd0cc3538f5850a4cad475aff2bcae/?utm_source=claude_desktop",
                    "authors": "Lara Khatib et al.",
                    "year": 2026
                },
                {
                    "n": 4,
                    "title": "Specification Portability Across LLM Development Agents: Cross-Agent Compatibility in Specification-Driven Software Migration",
                    "url": "https://consensus.app/papers/details/b1d22f58dba6514eb59c0aa0e4964c2a/?utm_source=claude_desktop",
                    "authors": "Oleg Grynets et al.",
                    "year": 2026
                },
                {
                    "n": 145,
                    "title": "Beyond Synthetic Benchmarks: Evaluating LLM Performance on Real-World Class-Level Code Generation",
                    "url": "https://consensus.app/papers/details/aca90151825153bc9476777a009b58c4/?utm_source=claude_desktop",
                    "authors": "Musfiqur Rahman et al.",
                    "year": 2025
                },
                {
                    "n": 147,
                    "title": "Bootstrapping Coding Agents: The Specification Is the Program",
                    "url": "https://consensus.app/papers/details/328e24f0be025caaa1d08092ace0d45d/?utm_source=claude_desktop",
                    "authors": "M. Monperrus",
                    "year": 2026
                },
                {
                    "n": 146,
                    "title": "Can your AI agent be cheaper? Investigating the effects of task specifications on token spend in agentic coding tasks",
                    "url": "https://consensus.app/papers/details/491fdee7b3aa5b9193ed1fbd4e8c4829/?utm_source=claude_desktop",
                    "authors": "Jakub Sm'ekal",
                    "year": 2026
                },
                {
                    "n": 162,
                    "title": "How Prompt Specificity Affects Edge Case Handling in LLM-Generated Code: An Empirical Evaluation",
                    "url": "https://consensus.app/papers/details/53fbc8b946e45592a141c04b92193faa/?utm_source=claude_desktop",
                    "authors": "Min-Hao Li et al.",
                    "year": 2024
                },
                {
                    "n": 163,
                    "title": "Does ISO-Grounded NFR Specification Improve LLM Code Generation? A Comparison of Rich and Structured Interventions against a Natural-Language Baseline",
                    "url": "https://consensus.app/papers/details/6ea5d0984df75ebfbe314b2fdcd7f8af/?utm_source=claude_desktop",
                    "authors": "J. Pereira and V. Garcia",
                    "year": 2026
                }
            ]
        }
    ],
    "What should you add to the date parser requirement?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-125",
            "claim": "Listing the edge cases explicitly in the requirement raised edge-case correctness by 15.9 points on average, about 1.8 times the 8.9-point gain in overall pass@1, and weaker models gained more",
            "grade": "moderate",
            "boundary": "GPT-4o, Claude 3.5 Sonnet, DeepSeek-Coder-V2 and Qwen2.5-Coder-32B on HumanEval+, four specificity levels from a bare signature to explicit edge-case hints, 2024, minor venue. Boundary values and negative numbers gained most. Type-coercion edge cases stayed resistant. Function-level tasks only. Seam: `prompting-37` keys specificity for general reasoning. This row keys edge cases written into a code requirement",
            "role": "key",
            "sources": [
                {
                    "n": 162,
                    "title": "How Prompt Specificity Affects Edge Case Handling in LLM-Generated Code: An Empirical Evaluation",
                    "url": "https://consensus.app/papers/details/53fbc8b946e45592a141c04b92193faa/?utm_source=claude_desktop",
                    "authors": "Min-Hao Li et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "agent_specs",
            "claimId": "agent_specs-08",
            "claim": "A longer and more detailed task description gets better work from a coding agent",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: longer bug reports were associated with lower odds of resolution across 87 agents in 2026, and specification size alone did not predict implementation quality across five 2026 agents. `prompting-77` grades the same belief for one prompt. A fuller specification gave only 1 to 3 percent on real class-level tasks in 2025, and a 926-word specification was enough to regenerate a coding agent in 2026. A bare user story cost 29.7 percent more tokens than the full specification in 2026: removing content costs tokens, adding it does not reliably add quality. Edge-case hints added 15.9 points on edge cases in 2024, while richer non-functional content did not add correctness in 2026. The content of the addition decides, not its amount",
            "role": "distractor",
            "sources": [
                {
                    "n": 3,
                    "title": "What Makes a Good Bug Report for an AI Agent?",
                    "url": "https://consensus.app/papers/details/81dd0cc3538f5850a4cad475aff2bcae/?utm_source=claude_desktop",
                    "authors": "Lara Khatib et al.",
                    "year": 2026
                },
                {
                    "n": 4,
                    "title": "Specification Portability Across LLM Development Agents: Cross-Agent Compatibility in Specification-Driven Software Migration",
                    "url": "https://consensus.app/papers/details/b1d22f58dba6514eb59c0aa0e4964c2a/?utm_source=claude_desktop",
                    "authors": "Oleg Grynets et al.",
                    "year": 2026
                },
                {
                    "n": 145,
                    "title": "Beyond Synthetic Benchmarks: Evaluating LLM Performance on Real-World Class-Level Code Generation",
                    "url": "https://consensus.app/papers/details/aca90151825153bc9476777a009b58c4/?utm_source=claude_desktop",
                    "authors": "Musfiqur Rahman et al.",
                    "year": 2025
                },
                {
                    "n": 147,
                    "title": "Bootstrapping Coding Agents: The Specification Is the Program",
                    "url": "https://consensus.app/papers/details/328e24f0be025caaa1d08092ace0d45d/?utm_source=claude_desktop",
                    "authors": "M. Monperrus",
                    "year": 2026
                },
                {
                    "n": 146,
                    "title": "Can your AI agent be cheaper? Investigating the effects of task specifications on token spend in agentic coding tasks",
                    "url": "https://consensus.app/papers/details/491fdee7b3aa5b9193ed1fbd4e8c4829/?utm_source=claude_desktop",
                    "authors": "Jakub Sm'ekal",
                    "year": 2026
                },
                {
                    "n": 162,
                    "title": "How Prompt Specificity Affects Edge Case Handling in LLM-Generated Code: An Empirical Evaluation",
                    "url": "https://consensus.app/papers/details/53fbc8b946e45592a141c04b92193faa/?utm_source=claude_desktop",
                    "authors": "Min-Hao Li et al.",
                    "year": 2024
                },
                {
                    "n": 163,
                    "title": "Does ISO-Grounded NFR Specification Improve LLM Code Generation? A Comparison of Rich and Structured Interventions against a Natural-Language Baseline",
                    "url": "https://consensus.app/papers/details/6ea5d0984df75ebfbe314b2fdcd7f8af/?utm_source=claude_desktop",
                    "authors": "J. Pereira and V. Garcia",
                    "year": 2026
                }
            ]
        }
    ],
    "What should you check beyond the green test run?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-28",
            "claim": "Passing tests do not mean that a patch meets the project's design constraints: fewer than half of resolved issues fully satisfied them, and stating the constraints in the issue reduced violations without removing them",
            "grade": "moderate",
            "boundary": "495 issues and 1,787 validated constraints aligned with SWE-bench Verified and Pro, 2026 agents. Compliance was checked by an LLM-based verifier. A 2026 case study agrees: an architecture document substantially improved architectural conformance",
            "role": "key",
            "sources": [
                {
                    "n": 26,
                    "title": "Does Pass Rate Tell the Whole Story? Evaluating Design Constraint Compliance in LLM-based Issue Resolution",
                    "url": "https://consensus.app/papers/details/fe58156b37575f6abb07be9a21e187fa/?utm_source=claude_desktop",
                    "authors": "Kai Yu et al.",
                    "year": 2026
                },
                {
                    "n": 133,
                    "title": "Improving LLM-assisted code generation through the use of architectural documents and implementation plans.",
                    "url": "https://consensus.app/papers/details/4f1840106b085b4585b940f25e91c516/?utm_source=claude_desktop",
                    "authors": "Humberto Cervantes et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should you do before the agent reads the issue?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-07",
            "claim": "The structure of an issue alone changes agent success: flattening its lists or removing its section headers reduced solve rates with no content removed",
            "grade": "moderate",
            "boundary": "The same 2026 ablations as `-05`, on two open models",
            "role": "key",
            "sources": [
                {
                    "n": 3,
                    "title": "What Makes a Good Bug Report for an AI Agent?",
                    "url": "https://consensus.app/papers/details/81dd0cc3538f5850a4cad475aff2bcae/?utm_source=claude_desktop",
                    "authors": "Lara Khatib et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should you do with the export memo first?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-09",
            "claim": "Rewriting an underspecified issue into a structured, information-rich problem statement before the run raises the share of issues an agent resolves",
            "grade": "strong",
            "boundary": "Four independent 2025 and 2026 studies: plus 20 percent on SWE-bench Verified from pre-exploration, plus 17.40 and 13.17 percent from requirement-driven agents, and plus 4.09 points from repaired descriptions with GPT-4o and DeepSeek-V3. Each is an author-built tool against a default baseline",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "CodeScout: Contextual Problem Statement Enhancement for Software Agents",
                    "url": "https://consensus.app/papers/details/2b86ed71100b5928904d23224866d106/?utm_source=claude_desktop",
                    "authors": "Manan Suri et al.",
                    "year": 2026
                },
                {
                    "n": 6,
                    "title": "REAgent: Requirement-Driven LLM Agents for Software Issue Resolution",
                    "url": "https://consensus.app/papers/details/0a772220aff85ae3be3ffa596a5efe62/?utm_source=claude_desktop",
                    "authors": "Shiqing Kuang et al.",
                    "year": 2026
                },
                {
                    "n": 7,
                    "title": "WiseSpec: Requirements-Driven Agents for Code Generation",
                    "url": "https://consensus.app/papers/details/735043edfdb157a6a34bda866a1df9f5/?utm_source=claude_desktop",
                    "authors": "Zhao Tian",
                    "year": 2026
                },
                {
                    "n": 8,
                    "title": "Automated Repair of Ambiguous Problem Descriptions for LLM-Based Code Generation",
                    "url": "https://consensus.app/papers/details/5953baf3f03a57e0a46137728f7d4123/?utm_source=claude_desktop",
                    "authors": "Hao-Xiang Jia et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "agent_specs",
            "claimId": "agent_specs-79",
            "claim": "A requirements document written for people can be handed to a coding LLM as it is",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: a 2025 RE study names the vision that LLMs will build from requirements a domain expert feeds in, and its 18 practitioners from 14 companies found such requirements too abstract; they decomposed them into tasks and added design decisions and architectural constraints first. Line seam: may sit better with Spec Content & Structure",
            "role": "distractor",
            "sources": [
                {
                    "n": 95,
                    "title": "From Requirements to Code: Understanding Developer Practices in LLM-Assisted Software Engineering",
                    "url": "https://consensus.app/papers/details/4f0b753d582858f99fd194b96f50b1a7/?utm_source=claude_desktop",
                    "authors": "Jonathan Ullrich et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What should you do with those contract tests each commit?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-121",
            "claim": "A fixed set of tests generated once lets the agent leave behavior unimplemented: regenerating tests against each committed candidate from a human-written behavioral contract ended with lower failure rates than tests generated once by the same model",
            "grade": "moderate",
            "boundary": "GTDD, 2026, one paired experiment on a stateful key-value store. The model is not named. Giving the tester the candidate's source added no detectable benefit. Small; the size is not in the abstract. Seam: `agentic_coding-44` keeps the visible-to-held-out gap",
            "role": "key",
            "sources": [
                {
                    "n": 157,
                    "title": "GTDD: Generative Test-Driven Development for AI Coding Agents with Adversarial Testing",
                    "url": "https://consensus.app/papers/details/a7d6af27c75c53a9a60eaf4f1f0e3945/?utm_source=claude_desktop",
                    "authors": "Masahiro Kato",
                    "year": 2026
                }
            ]
        }
    ],
    "What should you give the agent before it edits?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-122",
            "claim": "Telling the agent which existing tests cover the code it changes cut regressions by 70 percent, from 6.08 to 1.82 percent, and raised issue resolution from 24 to 32 percent in a second setup",
            "grade": "moderate",
            "boundary": "Qwen3-Coder 30B on 100 and Qwen3.5-35B-A3B on 25 SWE-bench Verified instances, 2026. One study with open-weight models on consumer hardware. Seam: `agentic_coding` keeps skill and context files; this row keys the regression suite as the definition of done",
            "role": "key",
            "sources": [
                {
                    "n": 158,
                    "title": "TDAD: Test-Driven Agentic Development - Reducing Code Regressions in AI Coding Agents via Graph-Based Impact Analysis",
                    "url": "https://consensus.app/papers/details/9a6376b4610e5eb8862bd29928c1be90/?utm_source=claude_desktop",
                    "authors": "Pepe Alonso et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agent_specs",
            "claimId": "agent_specs-123",
            "claim": "Telling a coding agent to follow test-driven development makes it break less existing code",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A 2026 study tested TDD procedural instructions as an intervention: without targeted test context they raised regressions from 6.08 to 9.94 percent, worse than no intervention, while a test-to-code map cut them to 1.82 percent. Qwen3-Coder 30B, SWE-bench Verified. One source; the belief is documented as the intervention it tests, not in a survey. Read with `agent_specs-41`",
            "role": "distractor",
            "sources": [
                {
                    "n": 158,
                    "title": "TDAD: Test-Driven Agentic Development - Reducing Code Regressions in AI Coding Agents via Graph-Based Impact Analysis",
                    "url": "https://consensus.app/papers/details/9a6376b4610e5eb8862bd29928c1be90/?utm_source=claude_desktop",
                    "authors": "Pepe Alonso et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should your org add before shipping such APIs?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-119",
            "claim": "Coding agents given Gherkin scenarios with embedded JSON implemented simple API scenarios but failed on complex business logic, and the generated APIs carried security vulnerabilities and code-quality issues",
            "grade": "moderate",
            "boundary": "Pilot study: GPT-5, Claude Sonnet 4.5, Gemini 2.5 Pro and Grok Code Fast 1 on Java APIs, 2026. Two variants, agent-written tests or a human test suite given up front. The abstract does not compare the two variants",
            "role": "key",
            "sources": [
                {
                    "n": 155,
                    "title": "Evaluating the Effectiveness of LLM Agents Generating API Implementations from Gherkin Scenarios: A Pilot Study",
                    "url": "https://consensus.app/papers/details/261cb859b67e5adeaaed8da374c35834/?utm_source=claude_desktop",
                    "authors": "Miłosz Mertka et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What stayed high for agents built from evolved specs?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-59",
            "claim": "Changing a specification is harder for the pipeline than writing the first one: agents compiled from first-version behavioral specifications succeeded 92 percent of the time, against 58 percent for evolved specifications",
            "grade": "moderate",
            "boundary": "24 trials on four deeply specified agents, 2026, author-built method; abstract names no model. Evolved runs still reached 97 percent regression safety",
            "role": "key",
            "sources": [
                {
                    "n": 54,
                    "title": "Test-Driven AI Agent Definition (TDAD): Compiling Tool-Using Agents from Behavioral Specifications",
                    "url": "https://consensus.app/papers/details/714d687103975b11a866a040097fd545/?utm_source=claude_desktop",
                    "authors": "Tzafrir Rehan",
                    "year": 2026
                }
            ]
        }
    ],
    "What tracked final feature code performance closely?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-95",
            "claim": "The quality of the intermediate steps predicts the result. On realistic new-feature tasks, the quality of requirement understanding and of the implementation plan was closely linked to final code performance, and the average test pass rate was only 29.84 percent",
            "grade": "moderate",
            "boundary": "Seven unnamed LLMs, two development paradigms and three generation strategies on NFEI. The models received only the feature description and the repository, 2026. One study. Correlational: \"closely linked\" without a coefficient in the abstract",
            "role": "key",
            "sources": [
                {
                    "n": 121,
                    "title": "Revisiting LLMs on New Feature Implementation in Real-World Software Development Practices",
                    "url": "https://consensus.app/papers/details/4cfa2a1e8b2b57d393cccee46f6599bc/?utm_source=claude_desktop",
                    "authors": "J. Li et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What was the main bottleneck?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-37",
            "claim": "End-to-end development agents fulfilled about half of the requirements on realistic projects, and the main bottleneck was omitted requirements and weak self-verification",
            "grade": "moderate",
            "boundary": "Three agent architectures on one 2025 foundation model, scored by tests and LLM-based requirement checks. Success depended on the decomposition strategy. SWE-RPG (2026) agrees on repository tasks with 2026 agents: implicit-requirement recovery was the main failure in 24.5 to 46.0 percent of runs",
            "role": "key",
            "sources": [
                {
                    "n": 37,
                    "title": "Benchmarking and Studying the LLM-based Agent System in End-to-End Software Development",
                    "url": "https://consensus.app/papers/details/7c3a0502ca13574880d69555760f4af3/?utm_source=claude_desktop",
                    "authors": "Zheng-Ran Zeng et al.",
                    "year": 2025
                },
                {
                    "n": 117,
                    "title": "A Unified Issue Resolution Benchmark for Requirement Clarification, Planning, and Code Generation for Coding Agents",
                    "url": "https://consensus.app/papers/details/4829f4bb46aa56fd8b66459645bd0bd4/?utm_source=claude_desktop",
                    "authors": "Xin Zhou et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What was the main failure on long test-only prompts?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-113",
            "claim": "When the test suite is the whole specification, instruction following and in-context learning predict success more than general coding skill, and the main failure is instruction loss in long test-only prompts",
            "grade": "moderate",
            "boundary": "19 frontier models on WebApp1K, 1,000 web-app tasks across 20 domains, 2025. One benchmark, one author. Seam: `prompting-30` keeps test cases added to a natural-language prompt; here the tests replace the prose",
            "role": "key",
            "sources": [
                {
                    "n": 149,
                    "title": "Tests as Prompt: A Test-Driven-Development Benchmark for LLM Code Generation",
                    "url": "https://consensus.app/papers/details/5549053e84aa5faeafe025510ab8bb8b/?utm_source=claude_desktop",
                    "authors": "Yi Cui",
                    "year": 2025
                }
            ]
        }
    ],
    "What was the usual flaw in failed agent specifications?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-25",
            "claim": "An agent that had to write its own specification gained nothing over an unaided baseline, only 56 percent of those specifications passed audit, and specification quality tracked the outcome",
            "grade": "moderate",
            "boundary": "The same 2026 study as `-24`, Claude Opus 4.8. Specifications failed audit on 92 percent of unresolved instances against 51 percent of resolved ones. The usual failure was a specification that constrained only part of the behavior. Its failure, a specification that constrained only part of the behavior, recurs at method level: 2026 LLM postconditions showed a large gap between correctness and completeness on 420 real tasks",
            "role": "key",
            "sources": [
                {
                    "n": 24,
                    "title": "SWE-Proof: Can Language Models Resolve Real-World Issues with Machine-Checked Proofs?",
                    "url": "https://consensus.app/papers/details/e3ee911f6169512083d3e7481f52858b/?utm_source=claude_desktop",
                    "authors": "George Ma et al.",
                    "year": 2026
                },
                {
                    "n": 91,
                    "title": "POSTCONDBENCH: Benchmarking Correctness and Completeness in Formal Postcondition Inference",
                    "url": "https://consensus.app/papers/details/37b398d1b32859bdb7ceac0f52ee07d7/?utm_source=claude_desktop",
                    "authors": "Gehao Zhang et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agent_specs",
            "claimId": "agent_specs-26",
            "claim": "An agent can be trusted to write the specification it then builds to",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: an agent-written specification gave Claude Opus 4.8 no gain in 2026, the best 2026 model passed a fifth of repository-level specification tasks, and model-written formal specifications omitted assumptions. A 2026 study of 30 LLMs concludes that they do not produce reliable TLA+ specifications without expert oversight",
            "role": "distractor",
            "sources": [
                {
                    "n": 24,
                    "title": "SWE-Proof: Can Language Models Resolve Real-World Issues with Machine-Checked Proofs?",
                    "url": "https://consensus.app/papers/details/e3ee911f6169512083d3e7481f52858b/?utm_source=claude_desktop",
                    "authors": "George Ma et al.",
                    "year": 2026
                },
                {
                    "n": 22,
                    "title": "CodeSpecBench: Benchmarking LLMs for Executable Behavioral Specification Generation",
                    "url": "https://consensus.app/papers/details/7ca6112daf0f58718bdef3bbb25f1ea1/?utm_source=claude_desktop",
                    "authors": "Zaoyu Chen et al.",
                    "year": 2026
                },
                {
                    "n": 23,
                    "title": "Verus-SpecGym: An Agentic Environment for Evaluating Specification Autoformalization",
                    "url": "https://consensus.app/papers/details/6c07c3f6cb0a5d5facefa44c44480226/?utm_source=claude_desktop",
                    "authors": "Anmol Agarwal et al.",
                    "year": 2026
                },
                {
                    "n": 83,
                    "title": "Can LLMs Write Correct TLA+ Specifications? Evaluating Natural-Language-to-TLA+ Generation",
                    "url": "https://consensus.app/papers/details/c52b074c501156879a23c02c55cfb2a1/?utm_source=claude_desktop",
                    "authors": "Arslan Bisharat et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What was their average feature test pass rate?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-95",
            "claim": "The quality of the intermediate steps predicts the result. On realistic new-feature tasks, the quality of requirement understanding and of the implementation plan was closely linked to final code performance, and the average test pass rate was only 29.84 percent",
            "grade": "moderate",
            "boundary": "Seven unnamed LLMs, two development paradigms and three generation strategies on NFEI. The models received only the feature description and the repository, 2026. One study. Correlational: \"closely linked\" without a coefficient in the abstract",
            "role": "key",
            "sources": [
                {
                    "n": 121,
                    "title": "Revisiting LLMs on New Feature Implementation in Real-World Software Development Practices",
                    "url": "https://consensus.app/papers/details/4cfa2a1e8b2b57d393cccee46f6599bc/?utm_source=claude_desktop",
                    "authors": "J. Li et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What weakens the causal reading of reproduction scripts?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-05",
            "claim": "The parts of an issue that predict agent success are concrete and executable: fix suggestions, reproduction scripts and localization information, and both ablated models depended on localization cues and the expected behavior",
            "grade": "moderate",
            "boundary": "433 SWE-bench Verified issues attempted by 87 repair agents, plus ablations on Qwen and Gemma models on SWE-bench Pro, 2026. The first analysis is observational. A 2026 controlled study agrees that the desired behavior carries the result, and adds the motivation as a second such field",
            "role": "key",
            "sources": [
                {
                    "n": 3,
                    "title": "What Makes a Good Bug Report for an AI Agent?",
                    "url": "https://consensus.app/papers/details/81dd0cc3538f5850a4cad475aff2bcae/?utm_source=claude_desktop",
                    "authors": "Lara Khatib et al.",
                    "year": 2026
                },
                {
                    "n": 161,
                    "title": "RealSWE: A Compositional Evaluation of Coding Agents under Realistic User Requests",
                    "url": "https://consensus.app/papers/details/15f14eb4f55353639827f5f5883e5abd/?utm_source=claude_desktop",
                    "authors": "Gyuhyeong Kim et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What weakens the stakeholder rewrite ratings?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-72",
            "claim": "LLM rewrites of requirement statements improve most of them, but not all: stakeholders rated rewrites of their own statements higher on intent, readability and unambiguity, and in expert review 70 percent of rewrites improved the story while 10 percent made it worse",
            "grade": "moderate",
            "boundary": "26 participants and 130 statements, model not named in the abstract, self-rated (2026); a Spanish-language pipeline on 100 stories with n=30 paired expert reviews, generated acceptance criteria correct in 86.7 percent (2026). Both small",
            "role": "key",
            "sources": [
                {
                    "n": 79,
                    "title": "Supporting Stakeholder Requirements Expression with LLM Revisions: An Empirical Evaluation",
                    "url": "https://consensus.app/papers/details/19a3d34521075cc5984862b9d425c148/?utm_source=claude_desktop",
                    "authors": "Michael Mircea et al.",
                    "year": 2026
                },
                {
                    "n": 80,
                    "title": "LOONA: An LLM Assistant for Spanish Language User Story Quality Assurance in Agile Development",
                    "url": "https://consensus.app/papers/details/579df9ba74e650f699f1863edc1ce87d/?utm_source=claude_desktop",
                    "authors": "Francisco Antonio Mejía Domínguez et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What will GPT-4 most likely do with the contradiction?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-65",
            "claim": "The issues that LLM requirement reviewers miss are the ones that need engineering judgment or cross-referencing: necessity and correctness issues were almost always missed, and GPT-4 could not cross-reference across a document",
            "grade": "moderate",
            "boundary": "Ten OpenAI and Anthropic models (2026) and GPT-4 zero-shot on one industrial SRS (2024). GPT-4 did best on incompleteness, precision 0.61. Temperature changed the error profile only modestly",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "Two Truths and A Lie? Benchmarking Off-the-Shelf LLMs for Requirements Quality Assessment: Performance, False Alarms, and Misses",
                    "url": "https://consensus.app/papers/details/eadd965cdffd561c8e6a7f654a4c2438/?utm_source=claude_desktop",
                    "authors": "J. Shefa et al.",
                    "year": 2026
                },
                {
                    "n": 68,
                    "title": "Can GPT-4 Aid in Detecting Ambiguities, Inconsistencies, and Incompleteness in Requirements Analysis? A Comprehensive Case Study",
                    "url": "https://consensus.app/papers/details/d8c635d20c7d5f0aa78b7fc77c08194d/?utm_source=claude_desktop",
                    "authors": "Taslim Mahbub et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What will most improve those BDD scenarios?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-63",
            "claim": "The quality of an LLM-drafted specification tracks the quality of what it drafts from: detailed requirement descriptions gave high-quality BDD scenarios, while user stories alone gave low-quality ones",
            "grade": "moderate",
            "boundary": "GPT-4, Claude 3 and Gemini on 500 user stories from four proprietary products (2026). o3-mini and DeepSeek R1 requirement quality varied with the clarity of the issue title (2026), and three LLMs' functional design specifications depended highly on their inputs in an IT consultancy (2025)",
            "role": "key",
            "sources": [
                {
                    "n": 81,
                    "title": "Behaviour Driven Development Scenario Generation with Large Language Models",
                    "url": "https://consensus.app/papers/details/67e8b4fb33cb514999f1612c3f3f05f7/?utm_source=claude_desktop",
                    "authors": "A. Rathnayake et al.",
                    "year": 2026
                },
                {
                    "n": 82,
                    "title": "From issue titles to requirements: an empirical study of large language models and prompt engineering strategies",
                    "url": "https://consensus.app/papers/details/ae8f5794d19559a699900927a5fd4bc6/?utm_source=claude_desktop",
                    "authors": "G. P. Paiva et al.",
                    "year": 2026
                },
                {
                    "n": 64,
                    "title": "Exploring the Use of LLMs for Requirements Specification in an IT Consulting Company",
                    "url": "https://consensus.app/papers/details/479fc98dcff450f6922c13a448a271c0/?utm_source=claude_desktop",
                    "authors": "Liliana Pasquale et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "agent_specs",
            "claimId": "agent_specs-79",
            "claim": "A requirements document written for people can be handed to a coding LLM as it is",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: a 2025 RE study names the vision that LLMs will build from requirements a domain expert feeds in, and its 18 practitioners from 14 companies found such requirements too abstract; they decomposed them into tasks and added design decisions and architectural constraints first. Line seam: may sit better with Spec Content & Structure",
            "role": "distractor",
            "sources": [
                {
                    "n": 95,
                    "title": "From Requirements to Code: Understanding Developer Practices in LLM-Assisted Software Engineering",
                    "url": "https://consensus.app/papers/details/4f0b753d582858f99fd194b96f50b1a7/?utm_source=claude_desktop",
                    "authors": "Jonathan Ullrich et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What will the test-heavy prompt do to resolved issues?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-40",
            "claim": "Instructing an agent to write more or fewer of its own tests did not change how many issues it resolved, and resolved and unresolved tasks showed similar test-writing rates",
            "grade": "moderate",
            "boundary": "Six strong LLMs including GPT-5.2 on SWE-bench Verified, with a prompt intervention on four, 2026. Agent tests were mostly print statements, not assertions",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "Rethinking the Value of Agent-Generated Tests for LLM-Based Software Engineering Agents",
                    "url": "https://consensus.app/papers/details/03e5282b536e599aa1735e146d68ac12/?utm_source=claude_desktop",
                    "authors": "Zhi Chen et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agent_specs",
            "claimId": "agent_specs-41",
            "claim": "Telling the agent to write its own tests makes it resolve more tasks",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: a 2026 prompt intervention that raised or cut agent test writing did not change final outcomes, and GPT-5.2 wrote almost no tests while matching top agents. An enforced test-first loop with refinement does help (2026), so the folklore holds against an instruction to write tests, not against a test-first structure. A 2026 study found TDD instructions alone raised regressions",
            "role": "distractor",
            "sources": [
                {
                    "n": 40,
                    "title": "Rethinking the Value of Agent-Generated Tests for LLM-Based Software Engineering Agents",
                    "url": "https://consensus.app/papers/details/03e5282b536e599aa1735e146d68ac12/?utm_source=claude_desktop",
                    "authors": "Zhi Chen et al.",
                    "year": 2026
                },
                {
                    "n": 150,
                    "title": "TDD-Agent: Test-Driven Reasoning for Code Generation",
                    "url": "https://consensus.app/papers/details/dab39889f9ee5e9bbddf580b1351b32f/?utm_source=claude_desktop",
                    "authors": "Hong Yu et al.",
                    "year": 2026
                },
                {
                    "n": 158,
                    "title": "TDAD: Test-Driven Agentic Development - Reducing Code Regressions in AI Coding Agents via Graph-Based Impact Analysis",
                    "url": "https://consensus.app/papers/details/9a6376b4610e5eb8862bd29928c1be90/?utm_source=claude_desktop",
                    "authors": "Pepe Alonso et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What worked best with Claude Sonnet 4?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-39",
            "claim": "Handing an agent a concise, representative subset of developer-written tests as its specification beat the strongest baselines on repository-level generation",
            "grade": "moderate",
            "boundary": "Claude Sonnet 4: 69.08 percent on RepoCod, up 9.49 points, and 81.77 percent on RepoEval, 2025. Which tests were selected mattered. A 2026 class-level study with eight LLMs extends the given-tests result from repository subsets to classes",
            "role": "key",
            "sources": [
                {
                    "n": 39,
                    "title": "TENET: One Step Toward Test-Driven Development for Repository-Level Code Generation",
                    "url": "https://consensus.app/papers/details/08fd28d145205cd3a92b406c2fccfee0/?utm_source=claude_desktop",
                    "authors": "Yi-Ran Hu et al.",
                    "year": 2025
                },
                {
                    "n": 148,
                    "title": "Scaling Test-Driven Code Generation from Functions to Classes: An Empirical Study",
                    "url": "https://consensus.app/papers/details/08511ae238875a3c8e66f196d6e0c2a2/?utm_source=claude_desktop",
                    "authors": "Yun Liang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "When did the extra early phases hurt most?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-97",
            "claim": "More plan steps are not better. Extra task-relevant phases inserted early in the plan can lower performance, mainly when they do not match the model's own problem-solving strategy",
            "grade": "moderate",
            "boundary": "The same 2026 study as agent_specs-96. The abstract gives the direction, not the size. The effect depends on the model",
            "role": "key",
            "sources": [
                {
                    "n": 122,
                    "title": "From Plan to Action: How Well Do Agents Follow the Plan?",
                    "url": "https://consensus.app/papers/details/480e6527b97c5aa5b7345237943a9db0/?utm_source=claude_desktop",
                    "authors": "Shu-Yang Liu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "When did the interviewers' effective questions arrive?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-69",
            "claim": "An LLM interviewer surfaces explicit requirements well but elicits fewer than half of a user's implicit requirements, and its effective questions arrive late in the dialogue",
            "grade": "moderate",
            "boundary": "Seven LLMs on 101 website elicitation scenarios with a validated simulated user (2026); a related 2026 agent from the same group gained 33 percent on implicit-requirement elicitation by following an experience ontology. A 2025 interview bot made about as many interviewer errors as humans in 33 simulated interviews. Simulated stakeholders throughout",
            "role": "key",
            "sources": [
                {
                    "n": 73,
                    "title": "ReqElicitGym: An Evaluation Environment for Interview Competence in Conversational Requirements Elicitation",
                    "url": "https://consensus.app/papers/details/34bd9187754a59c6babb0e12c2068bc1/?utm_source=claude_desktop",
                    "authors": "Dong-Ming Jin et al.",
                    "year": 2026
                },
                {
                    "n": 74,
                    "title": "From Chat to Interview: Agentic Requirements Elicitation with an Experience Ontology",
                    "url": "https://consensus.app/papers/details/a48904b1a33e5b1f9efe722882ab427b/?utm_source=claude_desktop",
                    "authors": "Dong-Ming Jin et al.",
                    "year": 2026
                },
                {
                    "n": 75,
                    "title": "LLMREI: Automating Requirements Elicitation Interviews with LLMs",
                    "url": "https://consensus.app/papers/details/5bfb2fd5cfdd550b8ac58a0969a35605/?utm_source=claude_desktop",
                    "authors": "Alexander Korn et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "When do generated tests catch the most faults?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-38",
            "claim": "Tests written independently of the code catch more faults: tests generated after faulty code detected 14 percent of faults, against 25 percent when generated independently",
            "grade": "moderate",
            "boundary": "One 2026 study across tasks and agentic workflows. The abstract does not name the models. Faults in the code were replicated in its tests",
            "role": "key",
            "sources": [
                {
                    "n": 38,
                    "title": "On the risk of coding before testing: An empirical study on LLM-based test generation workflow",
                    "url": "https://consensus.app/papers/details/cb7075d56dc05da3817041e998e75762/?utm_source=claude_desktop",
                    "authors": "Michael Konstantinou et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "When do practitioners mostly check spec against code?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-56",
            "claim": "Practitioners check the specification against the code mainly when a change is finished, not continuously, and the implementation detail they put in specifications helps agents but makes the specifications decay",
            "grade": "moderate",
            "boundary": "The same 2026 interview and repository study as agent_specs-55. Qualitative; the decay mechanism is stated as \"may\" by the authors",
            "role": "key",
            "sources": [
                {
                    "n": 52,
                    "title": "Spec-Driven Development as Prescribed and as Practiced",
                    "url": "https://consensus.app/papers/details/c6d7d0fed9645e93926a8ff526f220d9/?utm_source=claude_desktop",
                    "authors": "Shyam Agarwal et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "When does splitting tickets for the agent help most?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-34",
            "claim": "Decomposing a task only where the executor fails beats a fixed plan made up front: as-needed decomposition gained up to 28.3, 27 and 33 points over plan-and-execute, and generating first and planning only for failures beat a fixed multi-agent planner by 27.69 percent",
            "grade": "moderate",
            "boundary": "2023 GPT-3.5-era models on ALFWorld, WebShop and TextCraft, not code, and 12 open LLMs on function-level code in 2025. Fixed planning frameworks did not generalize across those 12 models",
            "role": "key",
            "sources": [
                {
                    "n": 33,
                    "title": "ADaPT: As-Needed Decomposition and Planning with Language Models",
                    "url": "https://consensus.app/papers/details/061569c7bc9652839b4f9d5fd7cb3110/?utm_source=claude_desktop",
                    "authors": "Archiki Prasad et al.",
                    "year": 2023
                },
                {
                    "n": 34,
                    "title": "AdaCoder: An Adaptive Planning and Multi-Agent Framework for Function-Level Code Generation",
                    "url": "https://consensus.app/papers/details/cf74bf9283d55428b278832e27142dbc/?utm_source=claude_desktop",
                    "authors": "Yue-Heng Zhu et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "agent_specs",
            "claimId": "agent_specs-35",
            "claim": "Splitting the work into a fixed list of small tasks up front always makes an agent run more reliable",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: static decomposition cost more on retries than a monolithic run in a 2026 study, as-needed decomposition beat fixed plans in 2023, and fixed multi-agent planners did not generalize across 2025 open models",
            "role": "distractor",
            "sources": [
                {
                    "n": 35,
                    "title": "Runtime-Structured Task Decomposition for Agentic Coding Systems",
                    "url": "https://consensus.app/papers/details/18980df900b55ccca0a4ff59d3f916ec/?utm_source=claude_desktop",
                    "authors": "Shubhi Asthana et al.",
                    "year": 2026
                },
                {
                    "n": 33,
                    "title": "ADaPT: As-Needed Decomposition and Planning with Language Models",
                    "url": "https://consensus.app/papers/details/061569c7bc9652839b4f9d5fd7cb3110/?utm_source=claude_desktop",
                    "authors": "Archiki Prasad et al.",
                    "year": 2023
                },
                {
                    "n": 34,
                    "title": "AdaCoder: An Adaptive Planning and Multi-Agent Framework for Function-Level Code Generation",
                    "url": "https://consensus.app/papers/details/cf74bf9283d55428b278832e27142dbc/?utm_source=claude_desktop",
                    "authors": "Yue-Heng Zhu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Where did a practice report advise legacy teams to start?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-55",
            "claim": "Practitioners apply spec-driven development selectively, mainly to new features, rather than to every change",
            "grade": "moderate",
            "boundary": "21 practitioner interviews (8 tool makers), Reddit threads and 266 repositories, 2026, and a four-project practice report with a legacy case that recommends starting with new features, 2026. Qualitative; no model named",
            "role": "key",
            "sources": [
                {
                    "n": 52,
                    "title": "Spec-Driven Development as Prescribed and as Practiced",
                    "url": "https://consensus.app/papers/details/c6d7d0fed9645e93926a8ff526f220d9/?utm_source=claude_desktop",
                    "authors": "Shyam Agarwal et al.",
                    "year": 2026
                },
                {
                    "n": 53,
                    "title": "A Spec-Driven Workflow for AI-Assisted Domain-Driven Development: Insights from Practice",
                    "url": "https://consensus.app/papers/details/dbf2cf4b37db5940b22e52770b472f66/?utm_source=claude_desktop",
                    "authors": "Jefferson de Barros Santos",
                    "year": 2026
                }
            ]
        }
    ],
    "Where did explicit preconditions and postconditions help pass rates more?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-117",
            "claim": "Writing explicit preconditions and postconditions into a class-level specification significantly raised pass@k when six LLMs built a medium-complexity system, more in Python than in C++, and most for the smaller models",
            "grade": "moderate",
            "boundary": "Six 2025 LLMs, one system, IEEE Access, 2025. The abstract gives no effect size. Agrees in direction with `agent_specs-49`: weaker models gain more from code-proximate specifications",
            "role": "key",
            "sources": [
                {
                    "n": 153,
                    "title": "Preconditions and Postconditions as Design Constraints for LLM Code Generation",
                    "url": "https://consensus.app/papers/details/6b8389ba23235db7a2b5eb9e8ab9ad90/?utm_source=claude_desktop",
                    "authors": "Luke Newcomb et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Where did feature performance end up with those artifacts?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-94",
            "claim": "A plan taken from the real solution beats the plan that the model writes for itself. Ground-truth plans raised Pass@1 by more than 50 and 30 percent relative on HumanEval and MBPP, against about 25 percent for self-planning. Ground-truth requirement and plan artifacts added about 18 points absolute on new-feature tasks",
            "grade": "moderate",
            "boundary": "code-davinci-002, 2023 (full text of ledger [27]), and seven unnamed LLMs on NFEI, real merged feature PRs, 2026. The ground-truth plans come from reference solutions, so they are an upper bound and not a developer who writes a plan without the solution. With the ground-truth artifacts, feature performance still stayed low. Seam: `agentic_coding-47` keeps human plan injection during the run",
            "role": "key",
            "sources": [
                {
                    "n": 27,
                    "title": "Self-Planning Code Generation with Large Language Models",
                    "url": "https://consensus.app/papers/details/2f5467803cbc50f0a83ff5c42e3d573c/?utm_source=claude_desktop",
                    "authors": "Xue Jiang et al.",
                    "year": 2023
                },
                {
                    "n": 121,
                    "title": "Revisiting LLMs on New Feature Implementation in Real-World Software Development Practices",
                    "url": "https://consensus.app/papers/details/4cfa2a1e8b2b57d393cccee46f6599bc/?utm_source=claude_desktop",
                    "authors": "J. Li et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Where did it recommend concentrating human review?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-44",
            "claim": "Experienced developers do not hand off whole tasks: they keep control of design and planning and treat specifications as artifacts that they test and version alongside code",
            "grade": "moderate",
            "boundary": "13 field observations and 99 surveys on 2025 agents, and 20 interviews and 80 surveys across 12 organizations in 2026. Qualitative. A 2026 interview study adds that practitioners agree specifications capture intent but often put implementation detail in them. A 2026 industry practice report found that upstream errors in research and planning compound across later phases, and recommends front-loaded human review. Practitioner experience without metrics",
            "role": "key",
            "sources": [
                {
                    "n": 43,
                    "title": "Professional Software Developers Don't Vibe, They Control: AI Agent Use for Coding in 2025",
                    "url": "https://consensus.app/papers/details/3a21d97df568534c9106225b8b75e8c4/?utm_source=claude_desktop",
                    "authors": "R. Huang et al.",
                    "year": 2025
                },
                {
                    "n": 44,
                    "title": "How Do Practitioners Build SE Agents? Insights from a Mixed-Methods Study",
                    "url": "https://consensus.app/papers/details/4a7f383a383c5797bdd90487f922e10c/?utm_source=claude_desktop",
                    "authors": "Yunbo Lyu et al.",
                    "year": 2026
                },
                {
                    "n": 52,
                    "title": "Spec-Driven Development as Prescribed and as Practiced",
                    "url": "https://consensus.app/papers/details/c6d7d0fed9645e93926a8ff526f220d9/?utm_source=claude_desktop",
                    "authors": "Shyam Agarwal et al.",
                    "year": 2026
                },
                {
                    "n": 135,
                    "title": "A Phased Workflow for Operating LLM-Based Coding Agents",
                    "url": "https://consensus.app/papers/details/14eaccae1bc95b429af77728d761f84c/?utm_source=claude_desktop",
                    "authors": "A. Kapetanović et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agent_specs",
            "claimId": "agent_specs-60",
            "claim": "Once the specification is written, the agent runs from it as push-button automation with little further human guidance",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A 2026 practice report names the \"push-button automation\" narrative and refutes it: spec-driven conversations averaged 41 turns. A 2026 interview study found greater planning and review costs",
            "role": "distractor",
            "sources": [
                {
                    "n": 53,
                    "title": "A Spec-Driven Workflow for AI-Assisted Domain-Driven Development: Insights from Practice",
                    "url": "https://consensus.app/papers/details/dbf2cf4b37db5940b22e52770b472f66/?utm_source=claude_desktop",
                    "authors": "Jefferson de Barros Santos",
                    "year": 2026
                },
                {
                    "n": 52,
                    "title": "Spec-Driven Development as Prescribed and as Practiced",
                    "url": "https://consensus.app/papers/details/c6d7d0fed9645e93926a8ff526f220d9/?utm_source=claude_desktop",
                    "authors": "Shyam Agarwal et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Where did LLM user stories fall short of human ones?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-61",
            "claim": "LLM-written user stories match human-written ones on coverage and style, but they are less diverse, less often independent and unique, and meet the acceptance quality criteria less often, whatever the model's size",
            "grade": "moderate",
            "boundary": "10 LLMs against domain experts and students emulating customer interviews (2025, TSE), and GPT-3.5 Turbo, Gemini 2.0 Flash and Mistral 7B on 1,000+ app reviews (2026). In the second study LLM stories matched or beat humans on fluency and format",
            "role": "key",
            "sources": [
                {
                    "n": 59,
                    "title": "Can LLMs Generate User Stories and Assess Their Quality?",
                    "url": "https://consensus.app/papers/details/0517f1ab6b295e20b88951bd18e7b1d6/?utm_source=claude_desktop",
                    "authors": "G. Quattrocchi et al.",
                    "year": 2025
                },
                {
                    "n": 60,
                    "title": "From Reviews to Requirements: Can LLMs Generate Human-Like User Stories?",
                    "url": "https://consensus.app/papers/details/714ec1001734529b988bf0780c60957e/?utm_source=claude_desktop",
                    "authors": "Shadman Sakib et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Where did most failures in such studies come from?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-99",
            "claim": "The high-level plan is often not the bottleneck. When the plan was made better or more structured, low-level execution still caused most failures. The largest gains came from execution that keeps to the plan, not from the choice of plan",
            "grade": "moderate",
            "boundary": "Web agents with PDDL against natural-language plans, 2026, abstract names no model. Three LLMs on four benchmarks including SWE-bench Verified, 2026 (ledger [31]). Only one of the two sources is on code",
            "role": "key",
            "sources": [
                {
                    "n": 127,
                    "title": "Why Do LLM-based Web Agents Fail? A Hierarchical Planning Perspective",
                    "url": "https://consensus.app/papers/details/049bd7870b5556aa974e6c194a653062/?utm_source=claude_desktop",
                    "authors": "Mohamed Aghzal et al.",
                    "year": 2026
                },
                {
                    "n": 31,
                    "title": "Do LLM Agents Execute the Plans They Declare? From Planning-Mode Declaration to Pattern-Specific Execution",
                    "url": "https://consensus.app/papers/details/efab981caf135010a0997fef5ad89b88/?utm_source=claude_desktop",
                    "authors": "S. Oota et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Where did the spec format matter most?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-49",
            "claim": "The weaker the model, the more the format of a fixed architecture specification matters: on the strongest models format barely changed quality, while on weaker models code-proximate formats such as OpenAPI and TypeScript contracts recovered most of the capability gap",
            "grade": "moderate",
            "boundary": "Six models from Anthropic, OpenAI and Google, including Sonnet 4.6, GPT-5 and Gemini Flash, 90 multi-turn trials, five informationally equivalent formats, 2026. Quality spread 0.17 to 0.92 on the strongest models against 0.83 to 2.42 on weaker ones. TypeScript contracts raised API route coverage for the weakest model from 33 to 100 percent. One non-randomized study. Seam: format alone is Spec Content & Structure; this row keys the model-by-spec interaction. A 2026 case study agrees that a structured architecture input changes the result, without testing the model-by-format interaction. A 2026 function-level study with one model found that prose against JSON for the same content changed correctness negligibly",
            "role": "key",
            "sources": [
                {
                    "n": 48,
                    "title": "Architecture as Capability Equalizer for Coding Agents",
                    "url": "https://consensus.app/papers/details/4e00e2fb8c165b6a9048bd2786f838d2/?utm_source=claude_desktop",
                    "authors": "A. Canedo",
                    "year": 2026
                },
                {
                    "n": 133,
                    "title": "Improving LLM-assisted code generation through the use of architectural documents and implementation plans.",
                    "url": "https://consensus.app/papers/details/4f1840106b085b4585b940f25e91c516/?utm_source=claude_desktop",
                    "authors": "Humberto Cervantes et al.",
                    "year": 2026
                },
                {
                    "n": 163,
                    "title": "Does ISO-Grounded NFR Specification Improve LLM Code Generation? A Comparison of Rich and Structured Interventions against a Natural-Language Baseline",
                    "url": "https://consensus.app/papers/details/6ea5d0984df75ebfbe314b2fdcd7f8af/?utm_source=claude_desktop",
                    "authors": "J. Pereira and V. Garcia",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agent_specs",
            "claimId": "agent_specs-45",
            "claim": "With a good enough specification, the model you hand it to does not matter",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A 2026 review asserts that specification discipline, not model capability, is the binding constraint. With one detailed specification, model tier dominated 90 runs in 2026, and on the same specifications gpt-5.3-codex solved 19 of 22 tasks against 15 for claude-opus-4.6. A 2026 one-person-squad case study states the same belief. The 2026 controlled study of `-49` contradicts it: with the specification fixed, model strength decided how much the format mattered",
            "role": "distractor",
            "sources": [
                {
                    "n": 45,
                    "title": "The Productivity-Reliability Paradox: Specification-Driven Governance for AI-Augmented Software Development",
                    "url": "https://consensus.app/papers/details/fc9e0099b4ec5c54a8648ec26372d59a/?utm_source=claude_desktop",
                    "authors": "Sabry E. Farrag",
                    "year": 2026
                },
                {
                    "n": 46,
                    "title": "Reasoning effort, not tool access, buys first-try reliability in agentic code generation: an observational study",
                    "url": "https://consensus.app/papers/details/a852570d62925d8abb376ad6dd957d13/?utm_source=claude_desktop",
                    "authors": "Achint Mehta",
                    "year": 2026
                },
                {
                    "n": 47,
                    "title": "SWE-AGI: Benchmarking Specification-Driven Software Construction with MoonBit in the Era of Autonomous Agents",
                    "url": "https://consensus.app/papers/details/ece19869b8205273a97ebc764375f839/?utm_source=claude_desktop",
                    "authors": "Zhirui Zhang et al.",
                    "year": 2026
                },
                {
                    "n": 56,
                    "title": "One Developer Is All You Need: A Case Study of an AI-Augmented One-Person Squad in a Brownfield Enterprise",
                    "url": "https://consensus.app/papers/details/2a9094ebe302585294bf976a282ddead/?utm_source=claude_desktop",
                    "authors": "Marcelo Vilas Boas et al.",
                    "year": 2026
                },
                {
                    "n": 48,
                    "title": "Architecture as Capability Equalizer for Coding Agents",
                    "url": "https://consensus.app/papers/details/4e00e2fb8c165b6a9048bd2786f838d2/?utm_source=claude_desktop",
                    "authors": "A. Canedo",
                    "year": 2026
                }
            ]
        }
    ],
    "Where did the split scaffold spend its questions?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-93",
            "claim": "Separating \"is the request ambiguous?\" from \"how do I act?\" improves the decision to ask",
            "grade": "moderate",
            "boundary": "A 2026 scaffold that decoupled under-specification detection from execution saved its questions for complex SWE-bench issues and conserved them on simple ones. A 2026 prompt-based split of request uncertainty from action confidence raised clarification F1 by 73 and 36 percent over two baselines on ALFWorld, averaged over GPT-5.1, DeepSeek-v3.2-exp, GLM-4.7, Qwen3.5-35B and GPT-OSS-120B. Web and household tasks, not code. The remedy for `-18`",
            "role": "key",
            "sources": [
                {
                    "n": 111,
                    "title": "Uncertainty Decomposition for Clarification Seeking in LLM Agents",
                    "url": "https://consensus.app/papers/details/36851ee81943514a8e896ce5fc77ee15/?utm_source=claude_desktop",
                    "authors": "Gregory Matsnev",
                    "year": 2026
                }
            ]
        }
    ],
    "Where do agent runs on such requests most often fail?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-89",
            "claim": "On real repository requests, the main point of failure is recovering requirements that the request leaves implicit: it accounted for 24.5 to 46.0 percent of agent runs",
            "grade": "moderate",
            "boundary": "Claude Code, Codex and OpenCode with six backends including Claude-Sonnet-5 and GPT-5.6-Terra on 163 tasks, 2026. Average resolved rate 31.5 percent. One benchmark. `-69` keys implicit requirements in an elicitation interview. This row keys them in an agent run",
            "role": "key",
            "sources": [
                {
                    "n": 117,
                    "title": "A Unified Issue Resolution Benchmark for Requirement Clarification, Planning, and Code Generation for Coding Agents",
                    "url": "https://consensus.app/papers/details/4829f4bb46aa56fd8b66459645bd0bd4/?utm_source=claude_desktop",
                    "authors": "Xin Zhou et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Where do practitioners mostly apply spec-driven agent work?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-55",
            "claim": "Practitioners apply spec-driven development selectively, mainly to new features, rather than to every change",
            "grade": "moderate",
            "boundary": "21 practitioner interviews (8 tool makers), Reddit threads and 266 repositories, 2026, and a four-project practice report with a legacy case that recommends starting with new features, 2026. Qualitative; no model named",
            "role": "key",
            "sources": [
                {
                    "n": 52,
                    "title": "Spec-Driven Development as Prescribed and as Practiced",
                    "url": "https://consensus.app/papers/details/c6d7d0fed9645e93926a8ff526f220d9/?utm_source=claude_desktop",
                    "authors": "Shyam Agarwal et al.",
                    "year": 2026
                },
                {
                    "n": 53,
                    "title": "A Spec-Driven Workflow for AI-Assisted Domain-Driven Development: Insights from Practice",
                    "url": "https://consensus.app/papers/details/dbf2cf4b37db5940b22e52770b472f66/?utm_source=claude_desktop",
                    "authors": "Jefferson de Barros Santos",
                    "year": 2026
                }
            ]
        }
    ],
    "Where does the edge-case hint finding not yet reach?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-125",
            "claim": "Listing the edge cases explicitly in the requirement raised edge-case correctness by 15.9 points on average, about 1.8 times the 8.9-point gain in overall pass@1, and weaker models gained more",
            "grade": "moderate",
            "boundary": "GPT-4o, Claude 3.5 Sonnet, DeepSeek-Coder-V2 and Qwen2.5-Coder-32B on HumanEval+, four specificity levels from a bare signature to explicit edge-case hints, 2024, minor venue. Boundary values and negative numbers gained most. Type-coercion edge cases stayed resistant. Function-level tasks only. Seam: `prompting-37` keys specificity for general reasoning. This row keys edge cases written into a code requirement",
            "role": "key",
            "sources": [
                {
                    "n": 162,
                    "title": "How Prompt Specificity Affects Edge Case Handling in LLM-Generated Code: An Empirical Evaluation",
                    "url": "https://consensus.app/papers/details/53fbc8b946e45592a141c04b92193faa/?utm_source=claude_desktop",
                    "authors": "Min-Hao Li et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Where were the 2023 decomposition gains measured?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-34",
            "claim": "Decomposing a task only where the executor fails beats a fixed plan made up front: as-needed decomposition gained up to 28.3, 27 and 33 points over plan-and-execute, and generating first and planning only for failures beat a fixed multi-agent planner by 27.69 percent",
            "grade": "moderate",
            "boundary": "2023 GPT-3.5-era models on ALFWorld, WebShop and TextCraft, not code, and 12 open LLMs on function-level code in 2025. Fixed planning frameworks did not generalize across those 12 models",
            "role": "key",
            "sources": [
                {
                    "n": 33,
                    "title": "ADaPT: As-Needed Decomposition and Planning with Language Models",
                    "url": "https://consensus.app/papers/details/061569c7bc9652839b4f9d5fd7cb3110/?utm_source=claude_desktop",
                    "authors": "Archiki Prasad et al.",
                    "year": 2023
                },
                {
                    "n": 34,
                    "title": "AdaCoder: An Adaptive Planning and Multi-Agent Framework for Function-Level Code Generation",
                    "url": "https://consensus.app/papers/details/cf74bf9283d55428b278832e27142dbc/?utm_source=claude_desktop",
                    "authors": "Yue-Heng Zhu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Where will explicit contracts pay off most?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-117",
            "claim": "Writing explicit preconditions and postconditions into a class-level specification significantly raised pass@k when six LLMs built a medium-complexity system, more in Python than in C++, and most for the smaller models",
            "grade": "moderate",
            "boundary": "Six 2025 LLMs, one system, IEEE Access, 2025. The abstract gives no effect size. Agrees in direction with `agent_specs-49`: weaker models gain more from code-proximate specifications",
            "role": "key",
            "sources": [
                {
                    "n": 153,
                    "title": "Preconditions and Postconditions as Design Constraints for LLM Code Generation",
                    "url": "https://consensus.app/papers/details/6b8389ba23235db7a2b5eb9e8ab9ad90/?utm_source=claude_desktop",
                    "authors": "Luke Newcomb et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Where will that agent's code most likely fail?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-53",
            "claim": "A specification that drifted from the code pulls generation toward the old design: outdated comments biased completions toward historical implementations, giving output that looked plausible overall but failed where the implementation had changed",
            "grade": "moderate",
            "boundary": "One 2026 study (ASE), abstract names no model. The effect varied with signature length and task complexity. Comments, not full specification documents",
            "role": "key",
            "sources": [
                {
                    "n": 50,
                    "title": "When Comments Mislead: An Empirical Study of Outdated Comments in LLM-Based Code Completion",
                    "url": "https://consensus.app/papers/details/25fa5c7f0fca5a0cae12124e0be61ff5/?utm_source=claude_desktop",
                    "authors": "Zhi-Kun Xia et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which API scenarios did the agents implement?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-119",
            "claim": "Coding agents given Gherkin scenarios with embedded JSON implemented simple API scenarios but failed on complex business logic, and the generated APIs carried security vulnerabilities and code-quality issues",
            "grade": "moderate",
            "boundary": "Pilot study: GPT-5, Claude Sonnet 4.5, Gemini 2.5 Pro and Grok Code Fast 1 on Java APIs, 2026. Two variants, agent-written tests or a human test suite given up front. The abstract does not compare the two variants",
            "role": "key",
            "sources": [
                {
                    "n": 155,
                    "title": "Evaluating the Effectiveness of LLM Agents Generating API Implementations from Gherkin Scenarios: A Pilot Study",
                    "url": "https://consensus.app/papers/details/261cb859b67e5adeaaed8da374c35834/?utm_source=claude_desktop",
                    "authors": "Miłosz Mertka et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which approach did better in the studies?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-34",
            "claim": "Decomposing a task only where the executor fails beats a fixed plan made up front: as-needed decomposition gained up to 28.3, 27 and 33 points over plan-and-execute, and generating first and planning only for failures beat a fixed multi-agent planner by 27.69 percent",
            "grade": "moderate",
            "boundary": "2023 GPT-3.5-era models on ALFWorld, WebShop and TextCraft, not code, and 12 open LLMs on function-level code in 2025. Fixed planning frameworks did not generalize across those 12 models",
            "role": "key",
            "sources": [
                {
                    "n": 33,
                    "title": "ADaPT: As-Needed Decomposition and Planning with Language Models",
                    "url": "https://consensus.app/papers/details/061569c7bc9652839b4f9d5fd7cb3110/?utm_source=claude_desktop",
                    "authors": "Archiki Prasad et al.",
                    "year": 2023
                },
                {
                    "n": 34,
                    "title": "AdaCoder: An Adaptive Planning and Multi-Agent Framework for Function-Level Code Generation",
                    "url": "https://consensus.app/papers/details/cf74bf9283d55428b278832e27142dbc/?utm_source=claude_desktop",
                    "authors": "Yue-Heng Zhu et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "agent_specs",
            "claimId": "agent_specs-35",
            "claim": "Splitting the work into a fixed list of small tasks up front always makes an agent run more reliable",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: static decomposition cost more on retries than a monolithic run in a 2026 study, as-needed decomposition beat fixed plans in 2023, and fixed multi-agent planners did not generalize across 2025 open models",
            "role": "distractor",
            "sources": [
                {
                    "n": 35,
                    "title": "Runtime-Structured Task Decomposition for Agentic Coding Systems",
                    "url": "https://consensus.app/papers/details/18980df900b55ccca0a4ff59d3f916ec/?utm_source=claude_desktop",
                    "authors": "Shubhi Asthana et al.",
                    "year": 2026
                },
                {
                    "n": 33,
                    "title": "ADaPT: As-Needed Decomposition and Planning with Language Models",
                    "url": "https://consensus.app/papers/details/061569c7bc9652839b4f9d5fd7cb3110/?utm_source=claude_desktop",
                    "authors": "Archiki Prasad et al.",
                    "year": 2023
                },
                {
                    "n": 34,
                    "title": "AdaCoder: An Adaptive Planning and Multi-Agent Framework for Function-Level Code Generation",
                    "url": "https://consensus.app/papers/details/cf74bf9283d55428b278832e27142dbc/?utm_source=claude_desktop",
                    "authors": "Yue-Heng Zhu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which approach found more correct competition solutions?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-102",
            "claim": "A search over several natural-language plans finds more correct code than repeated samples of the code. Claude 3.5 Sonnet with plan search reached a pass@200 of 77.0 percent on LiveCodeBench, against 60.6 percent for repeated sampling and a pass@1 of 41.4 percent. The diversity of the ideas predicted the gain",
            "grade": "moderate",
            "boundary": "Claude 3.5 Sonnet and other models on HumanEval+, MBPP+ and LiveCodeBench, 2024. Model-written plans inside an inference-time search, not a plan handed to an agent. Seam: llm_fundamentals keeps sampling and voting (`llm_fundamentals-117`)",
            "role": "key",
            "sources": [
                {
                    "n": 131,
                    "title": "Planning In Natural Language Improves LLM Search For Code Generation",
                    "url": "https://consensus.app/papers/details/24e2d5087ddb58d9bff914548a588f6c/?utm_source=claude_desktop",
                    "authors": "Evan Z. Wang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which approach scored higher in a 2026 comparison?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-88",
            "claim": "Closing the gaps before the run beats leaving the model to ask: a checklist-completed prompt outscored a clarifying-question prompt and used fewer tokens, and gating generation on completeness cut critical omissions",
            "grade": "moderate",
            "boundary": "ChatGPT, Claude and Grok on four task types including coding, rubric-scored, 2026: 7.50 of 8 for the checklist, 6.67 for clarifying questions, 5.67 raw. 100 deliberately ambiguous prompts in security-critical domains, 2026, against adaptive clarification without a gate. The model is not named. Both are small studies",
            "role": "key",
            "sources": [
                {
                    "n": 113,
                    "title": "Less Back-and-Forth: A Comparative Study of Structured Prompting",
                    "url": "https://consensus.app/papers/details/cfc87fa5a2fb5cef93e5cf0a5d8c3fe1/?utm_source=claude_desktop",
                    "authors": "Saurav Ghosh et al.",
                    "year": 2026
                },
                {
                    "n": 104,
                    "title": "Requirements Sufficiency Gating for LLM-Assisted Automation: When Should Generation Proceed?",
                    "url": "https://consensus.app/papers/details/4fe758dee97252509b68af3252dfb8f6/?utm_source=claude_desktop",
                    "authors": "Mohammadamin Madani et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which authoring rule does the fault-detection evidence support?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-38",
            "claim": "Tests written independently of the code catch more faults: tests generated after faulty code detected 14 percent of faults, against 25 percent when generated independently",
            "grade": "moderate",
            "boundary": "One 2026 study across tasks and agentic workflows. The abstract does not name the models. Faults in the code were replicated in its tests",
            "role": "key",
            "sources": [
                {
                    "n": 38,
                    "title": "On the risk of coding before testing: An empirical study on LLM-based test generation workflow",
                    "url": "https://consensus.app/papers/details/cb7075d56dc05da3817041e998e75762/?utm_source=claude_desktop",
                    "authors": "Michael Konstantinou et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which boundary limits that test-map result?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-122",
            "claim": "Telling the agent which existing tests cover the code it changes cut regressions by 70 percent, from 6.08 to 1.82 percent, and raised issue resolution from 24 to 32 percent in a second setup",
            "grade": "moderate",
            "boundary": "Qwen3-Coder 30B on 100 and Qwen3.5-35B-A3B on 25 SWE-bench Verified instances, 2026. One study with open-weight models on consumer hardware. Seam: `agentic_coding` keeps skill and context files; this row keys the regression suite as the definition of done",
            "role": "key",
            "sources": [
                {
                    "n": 158,
                    "title": "TDAD: Test-Driven Agentic Development - Reducing Code Regressions in AI Coding Agents via Graph-Based Impact Analysis",
                    "url": "https://consensus.app/papers/details/9a6376b4610e5eb8862bd29928c1be90/?utm_source=claude_desktop",
                    "authors": "Pepe Alonso et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which caveat bounds that Gherkin result?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-118",
            "claim": "Acceptance criteria written as Gherkin user scenarios, completed with the end user, gave better generated software than questioning agents, plus 16.4 percent over the best existing method, with higher user satisfaction",
            "grade": "moderate",
            "boundary": "AgileGen, TOSEM, 2024, GPT-era models not named in the abstract. One author-built system against baselines. Seam: `agent_specs-63` keeps LLM-drafted BDD scenarios as documents",
            "role": "key",
            "sources": [
                {
                    "n": 154,
                    "title": "Empowering Agile-Based Generative Software Development through Human-AI Teamwork",
                    "url": "https://consensus.app/papers/details/0edd668a48a457d881b3d47d9f768b9d/?utm_source=claude_desktop",
                    "authors": "Sai Zhang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which change gave web and coding agents the largest gains?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-99",
            "claim": "The high-level plan is often not the bottleneck. When the plan was made better or more structured, low-level execution still caused most failures. The largest gains came from execution that keeps to the plan, not from the choice of plan",
            "grade": "moderate",
            "boundary": "Web agents with PDDL against natural-language plans, 2026, abstract names no model. Three LLMs on four benchmarks including SWE-bench Verified, 2026 (ledger [31]). Only one of the two sources is on code",
            "role": "key",
            "sources": [
                {
                    "n": 127,
                    "title": "Why Do LLM-based Web Agents Fail? A Hierarchical Planning Perspective",
                    "url": "https://consensus.app/papers/details/049bd7870b5556aa974e6c194a653062/?utm_source=claude_desktop",
                    "authors": "Mohamed Aghzal et al.",
                    "year": 2026
                },
                {
                    "n": 31,
                    "title": "Do LLM Agents Execute the Plans They Declare? From Planning-Mode Declaration to Pattern-Specific Execution",
                    "url": "https://consensus.app/papers/details/efab981caf135010a0997fef5ad89b88/?utm_source=claude_desktop",
                    "authors": "S. Oota et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which change most likely lifts success on this ticket?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-17",
            "claim": "When an agent can obtain the missing information from the user, its performance on underspecified tasks rises substantially, by up to 74 percent over the non-interactive setting",
            "grade": "strong",
            "boundary": "Four independent studies: Ambig-SWE (2025 models), an uncertainty-aware scaffold that reached 69.40 percent and closed the gap to fully specified tasks (2026 frontier models), one clarifying question on data-science tasks (2026), and GPT-4 rising from 70.96 to 80.80 percent on MBPP (2024). As models grow more capable the relative gain from interaction shrinks, and models rarely recover if they do not engage within the first turns (2025). ClarifyGPT's journal version reports GPT-4 rising from 62.43 to 69.60 percent across five benchmarks (2024)",
            "role": "key",
            "sources": [
                {
                    "n": 12,
                    "title": "Ambig-SWE: Interactive Agents to Overcome Underspecificity in Software Engineering",
                    "url": "https://consensus.app/papers/details/d34649283afa5d0294e3c3ca91c672cd/?utm_source=claude_desktop",
                    "authors": "S. Vijayvargiya et al.",
                    "year": 2025
                },
                {
                    "n": 18,
                    "title": "Ask or Assume? Uncertainty-Aware Clarification-Seeking in Coding Agents",
                    "url": "https://consensus.app/papers/details/ae3f2a52cdb7562bb7dd8d1e0ca91d98/?utm_source=claude_desktop",
                    "authors": "Nicholas Edwards et al.",
                    "year": 2026
                },
                {
                    "n": 19,
                    "title": "Ambig-DS: A Benchmark for Task-Framing Ambiguity in Data-Science Agents",
                    "url": "https://consensus.app/papers/details/6af2e43ff76e5f90a7b1702bca0fb0c5/?utm_source=claude_desktop",
                    "authors": "Josefa Lia Stoisser et al.",
                    "year": 2026
                },
                {
                    "n": 20,
                    "title": "ClarifyGPT: A Framework for Enhancing LLM-Based Code Generation via Requirements Clarification",
                    "url": "https://consensus.app/papers/details/7460793427bf5d2f84827ab2d2eedb7d/?utm_source=claude_desktop",
                    "authors": "Fangwen Mu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which check proved effective in a 2024 study?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-42",
            "claim": "A test that reproduces the reported issue is an effective acceptance check: generated reproduction tests used as a filter doubled the precision of SWE-Agent's fixes",
            "grade": "moderate",
            "boundary": "GPT-4-era code agents, 2024, on real GitHub issues",
            "role": "key",
            "sources": [
                {
                    "n": 41,
                    "title": "SWT-Bench: Testing and Validating Real-World Bug-Fixes with Code Agents",
                    "url": "https://consensus.app/papers/details/5aacff140c085c10afa202157db5cbc0/?utm_source=claude_desktop",
                    "authors": "Niels Mündler et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which check should filter the crash fixes first?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-42",
            "claim": "A test that reproduces the reported issue is an effective acceptance check: generated reproduction tests used as a filter doubled the precision of SWE-Agent's fixes",
            "grade": "moderate",
            "boundary": "GPT-4-era code agents, 2024, on real GitHub issues",
            "role": "key",
            "sources": [
                {
                    "n": 41,
                    "title": "SWT-Bench: Testing and Validating Real-World Bug-Fixes with Code Agents",
                    "url": "https://consensus.app/papers/details/5aacff140c085c10afa202157db5cbc0/?utm_source=claude_desktop",
                    "authors": "Niels Mündler et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which choice raised clarification recall more in 2026?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-90",
            "claim": "A coding-agent harness adds little to requirement clarification over its base model",
            "grade": "moderate",
            "boundary": "Six LLMs on 341 repository-level tasks with simulated users, 2026: harnesses did not improve the requirement document over the base LLMs. CONTRA with the same LLM beat Claude Code and OpenHands on clarification recall and F1, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 120,
                    "title": "Don't Guess, Just Ask: Evaluating Interactive Requirement Clarification for Repository-Level Software Development",
                    "url": "https://consensus.app/papers/details/646b47833c5e5b9a809e97cd0d0f7de0/?utm_source=claude_desktop",
                    "authors": "Ming-Yu Chen et al.",
                    "year": 2026
                },
                {
                    "n": 98,
                    "title": "CONTRA: Discovering and Qualifying Behavior-Changing Questions for Selective Clarification in LLM Code Generation",
                    "url": "https://consensus.app/papers/details/3f8d8a2b6601518db727e3b244414fc7/?utm_source=claude_desktop",
                    "authors": "Zheng Fang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which comparison isolates the harness's clarification value?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-90",
            "claim": "A coding-agent harness adds little to requirement clarification over its base model",
            "grade": "moderate",
            "boundary": "Six LLMs on 341 repository-level tasks with simulated users, 2026: harnesses did not improve the requirement document over the base LLMs. CONTRA with the same LLM beat Claude Code and OpenHands on clarification recall and F1, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 120,
                    "title": "Don't Guess, Just Ask: Evaluating Interactive Requirement Clarification for Repository-Level Software Development",
                    "url": "https://consensus.app/papers/details/646b47833c5e5b9a809e97cd0d0f7de0/?utm_source=claude_desktop",
                    "authors": "Ming-Yu Chen et al.",
                    "year": 2026
                },
                {
                    "n": 98,
                    "title": "CONTRA: Discovering and Qualifying Behavior-Changing Questions for Selective Clarification in LLM Code Generation",
                    "url": "https://consensus.app/papers/details/3f8d8a2b6601518db727e3b244414fc7/?utm_source=claude_desktop",
                    "authors": "Zheng Fang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which condition limits that class-level result?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-112",
            "claim": "Test-driven generation scales from functions to classes: generating each method of a class against its method-level public tests, in dependency order with bounded repair, raised class-level correctness by 12 to 26 absolute points over the best direct-generation strategy, up to 71 percent fully correct classes",
            "grade": "moderate",
            "boundary": "Eight LLMs on ClassEval-TDD, a cleaned ClassEval variant, 2026. The abstract does not name the models. One study, author-built framework. The tests are given, not written by the model. Seam: `agent_specs-39` keeps repository-level test subsets",
            "role": "key",
            "sources": [
                {
                    "n": 148,
                    "title": "Scaling Test-Driven Code Generation from Functions to Classes: An Empirical Study",
                    "url": "https://consensus.app/papers/details/08511ae238875a3c8e66f196d6e0c2a2/?utm_source=claude_desktop",
                    "authors": "Yun Liang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which confound did that repository study itself report?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-12",
            "claim": "Repositories in the top third of specification quality spent 11.8 percent of their commits on bug fixes, against 20.4 percent in the bottom third",
            "grade": "moderate",
            "boundary": "114 open-source spec-driven repositories scored against ISO/IEC/IEEE 29148, 2026. Correlational: the top third also had a median of four times as many contributors. A 2026 practice report found r=0.61 between specification use and adherence to architectural practices, with causality unclear",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "The EPIC Framework for Spec-Driven Development",
                    "url": "https://consensus.app/papers/details/b7114c4cc1ac547f985fab2e1225f038/?utm_source=claude_desktop",
                    "authors": "B. Claudino et al.",
                    "year": 2026
                },
                {
                    "n": 53,
                    "title": "A Spec-Driven Workflow for AI-Assisted Domain-Driven Development: Insights from Practice",
                    "url": "https://consensus.app/papers/details/dbf2cf4b37db5940b22e52770b472f66/?utm_source=claude_desktop",
                    "authors": "Jefferson de Barros Santos",
                    "year": 2026
                }
            ]
        }
    ],
    "Which content most raised agent success?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-05",
            "claim": "The parts of an issue that predict agent success are concrete and executable: fix suggestions, reproduction scripts and localization information, and both ablated models depended on localization cues and the expected behavior",
            "grade": "moderate",
            "boundary": "433 SWE-bench Verified issues attempted by 87 repair agents, plus ablations on Qwen and Gemma models on SWE-bench Pro, 2026. The first analysis is observational. A 2026 controlled study agrees that the desired behavior carries the result, and adds the motivation as a second such field",
            "role": "key",
            "sources": [
                {
                    "n": 3,
                    "title": "What Makes a Good Bug Report for an AI Agent?",
                    "url": "https://consensus.app/papers/details/81dd0cc3538f5850a4cad475aff2bcae/?utm_source=claude_desktop",
                    "authors": "Lara Khatib et al.",
                    "year": 2026
                },
                {
                    "n": 161,
                    "title": "RealSWE: A Compositional Evaluation of Coding Agents under Realistic User Requests",
                    "url": "https://consensus.app/papers/details/15f14eb4f55353639827f5f5883e5abd/?utm_source=claude_desktop",
                    "authors": "Gyuhyeong Kim et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agent_specs",
            "claimId": "agent_specs-08",
            "claim": "A longer and more detailed task description gets better work from a coding agent",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: longer bug reports were associated with lower odds of resolution across 87 agents in 2026, and specification size alone did not predict implementation quality across five 2026 agents. `prompting-77` grades the same belief for one prompt. A fuller specification gave only 1 to 3 percent on real class-level tasks in 2025, and a 926-word specification was enough to regenerate a coding agent in 2026. A bare user story cost 29.7 percent more tokens than the full specification in 2026: removing content costs tokens, adding it does not reliably add quality. Edge-case hints added 15.9 points on edge cases in 2024, while richer non-functional content did not add correctness in 2026. The content of the addition decides, not its amount",
            "role": "distractor",
            "sources": [
                {
                    "n": 3,
                    "title": "What Makes a Good Bug Report for an AI Agent?",
                    "url": "https://consensus.app/papers/details/81dd0cc3538f5850a4cad475aff2bcae/?utm_source=claude_desktop",
                    "authors": "Lara Khatib et al.",
                    "year": 2026
                },
                {
                    "n": 4,
                    "title": "Specification Portability Across LLM Development Agents: Cross-Agent Compatibility in Specification-Driven Software Migration",
                    "url": "https://consensus.app/papers/details/b1d22f58dba6514eb59c0aa0e4964c2a/?utm_source=claude_desktop",
                    "authors": "Oleg Grynets et al.",
                    "year": 2026
                },
                {
                    "n": 145,
                    "title": "Beyond Synthetic Benchmarks: Evaluating LLM Performance on Real-World Class-Level Code Generation",
                    "url": "https://consensus.app/papers/details/aca90151825153bc9476777a009b58c4/?utm_source=claude_desktop",
                    "authors": "Musfiqur Rahman et al.",
                    "year": 2025
                },
                {
                    "n": 147,
                    "title": "Bootstrapping Coding Agents: The Specification Is the Program",
                    "url": "https://consensus.app/papers/details/328e24f0be025caaa1d08092ace0d45d/?utm_source=claude_desktop",
                    "authors": "M. Monperrus",
                    "year": 2026
                },
                {
                    "n": 146,
                    "title": "Can your AI agent be cheaper? Investigating the effects of task specifications on token spend in agentic coding tasks",
                    "url": "https://consensus.app/papers/details/491fdee7b3aa5b9193ed1fbd4e8c4829/?utm_source=claude_desktop",
                    "authors": "Jakub Sm'ekal",
                    "year": 2026
                },
                {
                    "n": 162,
                    "title": "How Prompt Specificity Affects Edge Case Handling in LLM-Generated Code: An Empirical Evaluation",
                    "url": "https://consensus.app/papers/details/53fbc8b946e45592a141c04b92193faa/?utm_source=claude_desktop",
                    "authors": "Min-Hao Li et al.",
                    "year": 2024
                },
                {
                    "n": 163,
                    "title": "Does ISO-Grounded NFR Specification Improve LLM Code Generation? A Comparison of Rich and Structured Interventions against a Natural-Language Baseline",
                    "url": "https://consensus.app/papers/details/6ea5d0984df75ebfbe314b2fdcd7f8af/?utm_source=claude_desktop",
                    "authors": "J. Pereira and V. Garcia",
                    "year": 2026
                }
            ]
        }
    ],
    "Which CTL translation approach does the evidence favor?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-75",
            "claim": "For translation into a formal specification language, a small fine-tuned model matches or beats a large general model prompted with examples",
            "grade": "moderate",
            "boundary": "Fine-tuned T5 at 46.4 percent against 2 percent for few-shot GPT-3.5 on NL-to-CTL (2024); fine-tuned Mistral beat few-shot GPT-4 on strict CTL accuracy (2026); fine-tuned 3B to 7B models reached 0.84 semantic accuracy against 0.86 for the best few-shot proprietary model on ATL (2026)",
            "role": "key",
            "sources": [
                {
                    "n": 84,
                    "title": "NL2CTL: Automatic Generation of Formal Requirements Specifications via Large Language Models",
                    "url": "https://consensus.app/papers/details/b6b9a85ca5cc541ca305211a134184fd/?utm_source=claude_desktop",
                    "authors": "Mengyan Zhao et al.",
                    "year": 2024
                },
                {
                    "n": 85,
                    "title": "Automatic translation of natural language requirements into CTL specifications using Large Language Models: A multi-approach evaluation",
                    "url": "https://consensus.app/papers/details/9eeeee8fda24544ebeed7119243412ca/?utm_source=claude_desktop",
                    "authors": "Rim Zrelli et al.",
                    "year": 2026
                },
                {
                    "n": 90,
                    "title": "Translating Natural Language to Strategic Temporal Specifications via LLMs",
                    "url": "https://consensus.app/papers/details/efc12a2debba594c8b730cca89d42791/?utm_source=claude_desktop",
                    "authors": "Marco Aruta et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which description defect did the most damage?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-81",
            "claim": "The kind of gap matters more than the size of the model: of three task-description defects, under-specification did the most damage, and the defect type predicted robustness better than model capacity",
            "grade": "moderate",
            "boundary": "2026, three benchmarks. The robustness models are not named in the abstract. In a 2025 mutation study of HumanEval and MBPP, models of several sizes lost accuracy even from minor flaws, and contradictory descriptions gave many logical errors. Larger models resisted better there, so model size is not irrelevant",
            "role": "key",
            "sources": [
                {
                    "n": 100,
                    "title": "Defective Task Descriptions in LLM-Based Code Generation: Detection and Analysis",
                    "url": "https://consensus.app/papers/details/e1deb8fdedfe54c69ae2c61334463b8b/?utm_source=claude_desktop",
                    "authors": "Amal Akli et al.",
                    "year": 2026
                },
                {
                    "n": 99,
                    "title": "When Prompts Go Wrong: Evaluating Code Model Robustness to Ambiguous, Contradictory, and Incomplete Task Descriptions",
                    "url": "https://consensus.app/papers/details/5256fcd36a57575a9261952ae12b84a7/?utm_source=claude_desktop",
                    "authors": "Maya Larbi et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which description loses more correctness from the strip?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-82",
            "claim": "A task description with redundancy absorbs a gap: the same under-specification mutations that hurt HumanEval had a near-zero net effect on LiveCodeBench, because constraints, examples and I/O conventions restated what was removed",
            "grade": "moderate",
            "boundary": "10 models, 2026, with a second 2026 study from the same group that found LiveCodeBench more resilient to defects. Not independent. Some removals even raised correctness by breaking misleading cues. `prompting` keeps prompt wording; this row keys redundancy against a gap",
            "role": "key",
            "sources": [
                {
                    "n": 103,
                    "title": "When Prompt Under-Specification Improves Code Correctness: An Exploratory Study of Prompt Wording and Structure Effects on LLM-Based Code Generation",
                    "url": "https://consensus.app/papers/details/8a23dfc699595aaa90e3ab30cf59127f/?utm_source=claude_desktop",
                    "authors": "Amal Akli et al.",
                    "year": 2026
                },
                {
                    "n": 100,
                    "title": "Defective Task Descriptions in LLM-Based Code Generation: Detection and Analysis",
                    "url": "https://consensus.app/papers/details/e1deb8fdedfe54c69ae2c61334463b8b/?utm_source=claude_desktop",
                    "authors": "Amal Akli et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which factor changed how much stale comments misled generation?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-53",
            "claim": "A specification that drifted from the code pulls generation toward the old design: outdated comments biased completions toward historical implementations, giving output that looked plausible overall but failed where the implementation had changed",
            "grade": "moderate",
            "boundary": "One 2026 study (ASE), abstract names no model. The effect varied with signature length and task complexity. Comments, not full specification documents",
            "role": "key",
            "sources": [
                {
                    "n": 50,
                    "title": "When Comments Mislead: An Empirical Study of Outdated Comments in LLM-Based Code Completion",
                    "url": "https://consensus.app/papers/details/25fa5c7f0fca5a0cae12124e0be61ff5/?utm_source=claude_desktop",
                    "authors": "Zhi-Kun Xia et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which factor mattered for the given test subset?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-39",
            "claim": "Handing an agent a concise, representative subset of developer-written tests as its specification beat the strongest baselines on repository-level generation",
            "grade": "moderate",
            "boundary": "Claude Sonnet 4: 69.08 percent on RepoCod, up 9.49 points, and 81.77 percent on RepoEval, 2025. Which tests were selected mattered. A 2026 class-level study with eight LLMs extends the given-tests result from repository subsets to classes",
            "role": "key",
            "sources": [
                {
                    "n": 39,
                    "title": "TENET: One Step Toward Test-Driven Development for Repository-Level Code Generation",
                    "url": "https://consensus.app/papers/details/08fd28d145205cd3a92b406c2fccfee0/?utm_source=claude_desktop",
                    "authors": "Yi-Ran Hu et al.",
                    "year": 2025
                },
                {
                    "n": 148,
                    "title": "Scaling Test-Driven Code Generation from Functions to Classes: An Empirical Study",
                    "url": "https://consensus.app/papers/details/08511ae238875a3c8e66f196d6e0c2a2/?utm_source=claude_desktop",
                    "authors": "Yun Liang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which failure does the disagreement check miss?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-84",
            "claim": "Consistent output does not show that the requirement was clear: models often collapse onto one wrong reading, so the same misinterpretation repeats run after run",
            "grade": "moderate",
            "boundary": "2026: coherent but wrong code on over 10 percent of MBPP, 3 percent of HumanEval and 32 percent of LiveCodeBench tasks, and over 5 times as many with injected under-specification. 2026, 1,750 SWE-bench Verified trajectories: GPT-5 submitted on 100 percent of runs and resolved 44 percent, and silent semantic failure was 68 percent of its failing runs and 80 percent of Llama 4's. Bounds `agent_specs-77`",
            "role": "key",
            "sources": [
                {
                    "n": 102,
                    "title": "Underspecification does not imply Incoherence: The Risks of Semantic Collapse in Coding Models",
                    "url": "https://consensus.app/papers/details/7a9ef389f18f581c97a8cd19101b714c/?utm_source=claude_desktop",
                    "authors": "Cedric Richter et al.",
                    "year": 2026
                },
                {
                    "n": 118,
                    "title": "Confident and Wrong: Silent Semantic Failures in Coding Agents",
                    "url": "https://consensus.app/papers/details/ac7e6e0c65a95918b34a54c3397949cb/?utm_source=claude_desktop",
                    "authors": "Aman Mehta",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agent_specs",
            "claimId": "agent_specs-85",
            "claim": "If a model writes the same code every time it is asked, the task description was unambiguous",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A 2026 study names this as the expectation often assumed by researchers and by disambiguation techniques that use incoherence as the signal, then measures coherent but misaligned code. A second 2026 study finds that consistency-based monitoring looks healthy exactly when the agent is confidently wrong",
            "role": "distractor",
            "sources": [
                {
                    "n": 102,
                    "title": "Underspecification does not imply Incoherence: The Risks of Semantic Collapse in Coding Models",
                    "url": "https://consensus.app/papers/details/7a9ef389f18f581c97a8cd19101b714c/?utm_source=claude_desktop",
                    "authors": "Cedric Richter et al.",
                    "year": 2026
                },
                {
                    "n": 118,
                    "title": "Confident and Wrong: Silent Semantic Failures in Coding Agents",
                    "url": "https://consensus.app/papers/details/ac7e6e0c65a95918b34a54c3397949cb/?utm_source=claude_desktop",
                    "authors": "Aman Mehta",
                    "year": 2026
                }
            ]
        }
    ],
    "Which failure led most often in SWE-RPG runs?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-37",
            "claim": "End-to-end development agents fulfilled about half of the requirements on realistic projects, and the main bottleneck was omitted requirements and weak self-verification",
            "grade": "moderate",
            "boundary": "Three agent architectures on one 2025 foundation model, scored by tests and LLM-based requirement checks. Success depended on the decomposition strategy. SWE-RPG (2026) agrees on repository tasks with 2026 agents: implicit-requirement recovery was the main failure in 24.5 to 46.0 percent of runs",
            "role": "key",
            "sources": [
                {
                    "n": 37,
                    "title": "Benchmarking and Studying the LLM-based Agent System in End-to-End Software Development",
                    "url": "https://consensus.app/papers/details/7c3a0502ca13574880d69555760f4af3/?utm_source=claude_desktop",
                    "authors": "Zheng-Ran Zeng et al.",
                    "year": 2025
                },
                {
                    "n": 117,
                    "title": "A Unified Issue Resolution Benchmark for Requirement Clarification, Planning, and Code Generation for Coding Agents",
                    "url": "https://consensus.app/papers/details/4829f4bb46aa56fd8b66459645bd0bd4/?utm_source=claude_desktop",
                    "authors": "Xin Zhou et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which feature of that class-level study limits it?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-112",
            "claim": "Test-driven generation scales from functions to classes: generating each method of a class against its method-level public tests, in dependency order with bounded repair, raised class-level correctness by 12 to 26 absolute points over the best direct-generation strategy, up to 71 percent fully correct classes",
            "grade": "moderate",
            "boundary": "Eight LLMs on ClassEval-TDD, a cleaned ClassEval variant, 2026. The abstract does not name the models. One study, author-built framework. The tests are given, not written by the model. Seam: `agent_specs-39` keeps repository-level test subsets",
            "role": "key",
            "sources": [
                {
                    "n": 148,
                    "title": "Scaling Test-Driven Code Generation from Functions to Classes: An Empirical Study",
                    "url": "https://consensus.app/papers/details/08511ae238875a3c8e66f196d6e0c2a2/?utm_source=claude_desktop",
                    "authors": "Yun Liang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which fix targets the main RTL error source?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-92",
            "claim": "Unclear requirements, more than weak reasoning, are behind most bad reasoning in failed generated code",
            "grade": "moderate",
            "boundary": "1,023 failed samples, 2025: external factors, mainly unclear requirements and missing context, caused 53.60 percent of low-quality reasoning, and internal factors 40.10 percent. Models are not named in the abstract. RTL code with DeepSeek-v3.2-Speciale, 2025: most errors came from missing domain knowledge and ambiguous design descriptions, not reasoning",
            "role": "key",
            "sources": [
                {
                    "n": 105,
                    "title": "Are They All Good? Evaluating the Quality of CoTs in LLM-Based Code Generation",
                    "url": "https://consensus.app/papers/details/7bf8ddbb30075b73994c4ee4c5034831/?utm_source=claude_desktop",
                    "authors": "Binquan Zhang et al.",
                    "year": 2025
                },
                {
                    "n": 106,
                    "title": "Understanding and Mitigating Errors of LLM-Generated RTL Code",
                    "url": "https://consensus.app/papers/details/b88f6780e65a5f5282663efb19798653/?utm_source=claude_desktop",
                    "authors": "Jia-Zhe Zhang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which form gave more stable, higher-quality code?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-01",
            "claim": "A fine-grained, structured pseudocode specification makes generated code more stable and higher in quality than a natural-language specification of the same project",
            "grade": "moderate",
            "boundary": "GPT-5, DeepSeek-V3.1 and Qwen-3.7 on five medium-sized projects in several languages, 2026. One study",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "From Vibe to Spec: An Empirical Study to Demystify Specifications in Code Generation",
                    "url": "https://consensus.app/papers/details/cbc86cb97d41518fbfad35e7ed264902/?utm_source=claude_desktop",
                    "authors": "Rui-Rui He et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which format recovered most of the weak model's gap?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-49",
            "claim": "The weaker the model, the more the format of a fixed architecture specification matters: on the strongest models format barely changed quality, while on weaker models code-proximate formats such as OpenAPI and TypeScript contracts recovered most of the capability gap",
            "grade": "moderate",
            "boundary": "Six models from Anthropic, OpenAI and Google, including Sonnet 4.6, GPT-5 and Gemini Flash, 90 multi-turn trials, five informationally equivalent formats, 2026. Quality spread 0.17 to 0.92 on the strongest models against 0.83 to 2.42 on weaker ones. TypeScript contracts raised API route coverage for the weakest model from 33 to 100 percent. One non-randomized study. Seam: format alone is Spec Content & Structure; this row keys the model-by-spec interaction. A 2026 case study agrees that a structured architecture input changes the result, without testing the model-by-format interaction. A 2026 function-level study with one model found that prose against JSON for the same content changed correctness negligibly",
            "role": "key",
            "sources": [
                {
                    "n": 48,
                    "title": "Architecture as Capability Equalizer for Coding Agents",
                    "url": "https://consensus.app/papers/details/4e00e2fb8c165b6a9048bd2786f838d2/?utm_source=claude_desktop",
                    "authors": "A. Canedo",
                    "year": 2026
                },
                {
                    "n": 133,
                    "title": "Improving LLM-assisted code generation through the use of architectural documents and implementation plans.",
                    "url": "https://consensus.app/papers/details/4f1840106b085b4585b940f25e91c516/?utm_source=claude_desktop",
                    "authors": "Humberto Cervantes et al.",
                    "year": 2026
                },
                {
                    "n": 163,
                    "title": "Does ISO-Grounded NFR Specification Improve LLM Code Generation? A Comparison of Rich and Structured Interventions against a Natural-Language Baseline",
                    "url": "https://consensus.app/papers/details/6ea5d0984df75ebfbe314b2fdcd7f8af/?utm_source=claude_desktop",
                    "authors": "J. Pereira and V. Garcia",
                    "year": 2026
                }
            ]
        }
    ],
    "Which gap did the agent test suites show?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-120",
            "claim": "Agents can build software that they cannot verify: given a detailed specification, frontier agents' own test suites reached mutation scores below 60 percent, while their implementations passed 82 percent of the reference tests",
            "grade": "moderate",
            "boundary": "TestSuiteBench, 165 open-source applications, about 74 single-requirement mutants each, 2026 frontier agents not named in the abstract. 88 percent of agent tests passed on the reference code. The suites missed input combinations and were smaller than the reference suites. Seam: `ai_code_review-67` keeps unit-test coverage against mutation score",
            "role": "key",
            "sources": [
                {
                    "n": 156,
                    "title": "TestSuiteBench: Coding Agents Struggle to Generate Strong Test Suites from Specifications",
                    "url": "https://consensus.app/papers/details/c3c4bacf88ed5cc0ace2a536df966fcf/?utm_source=claude_desktop",
                    "authors": "Kazuki Egashira et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which gap limits how far that result generalizes?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-43",
            "claim": "Making an agent first write down pre-conditions, post-conditions and undefined behavior before it writes tests raised bug detection by 9.8 points and branch coverage by 2.5 points",
            "grade": "moderate",
            "boundary": "Production bugs at Google, 2026. The abstract does not name the model",
            "role": "key",
            "sources": [
                {
                    "n": 42,
                    "title": "Grounding AI Agents in Contracts: An Empirical Evaluation of Spec-Driven Test Generation",
                    "url": "https://consensus.app/papers/details/7fcf1c005ed254408fdeadd0878453cb/?utm_source=claude_desktop",
                    "authors": "Michele Tufano et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which had the larger effect on code vulnerabilities?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-108",
            "claim": "For the security of generated code, the choice of model matters more than the security guidance written into the task",
            "grade": "moderate",
            "boundary": "Several commercial LLMs, top common weaknesses, 2025 (IEEE TETCI). Guidance still reduced vulnerabilities, but the model had the largest effect. One study. Key the direction, not a size. Consistent with the 2026 finding in agent_specs-105 that the effect of security prompting varied by model and language",
            "role": "key",
            "sources": [
                {
                    "n": 144,
                    "title": "Balancing Security and Correctness in Code Generation: An Empirical Study on Commercial Large Language Models",
                    "url": "https://consensus.app/papers/details/f71c6208e584578297bd81604ca8c61e/?utm_source=claude_desktop",
                    "authors": "Gavin Black et al.",
                    "year": 2025
                },
                {
                    "n": 136,
                    "title": "An Empirical Evaluation of LLM-Generated Code Security Across Prompting Methods",
                    "url": "https://consensus.app/papers/details/a0cc52e20e21577eb94ede2c8a652f24/?utm_source=claude_desktop",
                    "authors": "Mohammed F. Kharma et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which harness setup resolved the most issues?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-100",
            "claim": "A plan that the agent revises from execution evidence beats the same harness without revision. A phase planner coupled with memory, which triggers replanning when the agent is stuck, resolved 2.8 to 5.0 more points of SWE-bench Verified. The coupling beat each part alone",
            "grade": "moderate",
            "boundary": "Claude Haiku 4.5, DeepSeek-V4-Flash and an OpenHands port, 2026. On ALFWorld and MiniWoB++ (not code), closed-loop plan refinement beat static plans by 3.73 and 4.11 percent with 2 to 600 times fewer samples, 2023 GPT-3.5 era. Seam: `agent_specs-34` keeps decomposition only where the executor fails",
            "role": "key",
            "sources": [
                {
                    "n": 128,
                    "title": "Coupling Planning with Episodic Memory in LLM Agents for Software Issue Resolution",
                    "url": "https://consensus.app/papers/details/b5fe9beab89056e4bebb4d4c3a4dca80/?utm_source=claude_desktop",
                    "authors": "Jia-Hao Zhang et al.",
                    "year": 2026
                },
                {
                    "n": 129,
                    "title": "AdaPlanner: Adaptive Planning from Feedback with Language Models",
                    "url": "https://consensus.app/papers/details/7983055242305f529e845585f62506be/?utm_source=claude_desktop",
                    "authors": "Haotian Sun et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which ingestion strategy sat on both agents' cost-quality frontier?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-51",
            "claim": "When a specification produced in one agent's toolkit must be consumed by another agent, rewriting it for the consumer recovered much of the loss, compression gave no universal benefit, and retrieval-based ingestion was the only strategy on the cost-quality frontier of both consuming agents",
            "grade": "moderate",
            "boundary": "Amazon Kiro, Google Gemini and GitHub Copilot on 1,802 Oracle-to-PostgreSQL scripts, 2026. One migration task family. Same source as ledger [4]; this row keys the remedy, `-10` keys the transfer",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "Specification Portability Across LLM Development Agents: Cross-Agent Compatibility in Specification-Driven Software Migration",
                    "url": "https://consensus.app/papers/details/b1d22f58dba6514eb59c0aa0e4964c2a/?utm_source=claude_desktop",
                    "authors": "Oleg Grynets et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which input beat the strongest baselines for Claude Sonnet 4?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-39",
            "claim": "Handing an agent a concise, representative subset of developer-written tests as its specification beat the strongest baselines on repository-level generation",
            "grade": "moderate",
            "boundary": "Claude Sonnet 4: 69.08 percent on RepoCod, up 9.49 points, and 81.77 percent on RepoEval, 2025. Which tests were selected mattered. A 2026 class-level study with eight LLMs extends the given-tests result from repository subsets to classes",
            "role": "key",
            "sources": [
                {
                    "n": 39,
                    "title": "TENET: One Step Toward Test-Driven Development for Repository-Level Code Generation",
                    "url": "https://consensus.app/papers/details/08fd28d145205cd3a92b406c2fccfee0/?utm_source=claude_desktop",
                    "authors": "Yi-Ran Hu et al.",
                    "year": 2025
                },
                {
                    "n": 148,
                    "title": "Scaling Test-Driven Code Generation from Functions to Classes: An Empirical Study",
                    "url": "https://consensus.app/papers/details/08511ae238875a3c8e66f196d6e0c2a2/?utm_source=claude_desktop",
                    "authors": "Yun Liang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which investment did the class-task evidence favor instead?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-110",
            "claim": "On real-world class-level tasks, a more complete input specification gave only marginal gains, 1 to 3 percent, while retrieved implementation patterns gave 4 to 7 percent",
            "grade": "moderate",
            "boundary": "Multiple unnamed state-of-the-art LLMs, 2025 preprint. Correctness was 84 to 89 percent on synthetic benchmarks and 25 to 34 percent on real class tasks. Most failures were AttributeError, TypeError and AssertionError. Seam: `context_retrieval` keeps retrieval; this row keys the completeness of the written specification. Bounds folklore `agent_specs-08`",
            "role": "key",
            "sources": [
                {
                    "n": 145,
                    "title": "Beyond Synthetic Benchmarks: Evaluating LLM Performance on Real-World Class-Level Code Generation",
                    "url": "https://consensus.app/papers/details/aca90151825153bc9476777a009b58c4/?utm_source=claude_desktop",
                    "authors": "Musfiqur Rahman et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "agent_specs",
            "claimId": "agent_specs-08",
            "claim": "A longer and more detailed task description gets better work from a coding agent",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: longer bug reports were associated with lower odds of resolution across 87 agents in 2026, and specification size alone did not predict implementation quality across five 2026 agents. `prompting-77` grades the same belief for one prompt. A fuller specification gave only 1 to 3 percent on real class-level tasks in 2025, and a 926-word specification was enough to regenerate a coding agent in 2026. A bare user story cost 29.7 percent more tokens than the full specification in 2026: removing content costs tokens, adding it does not reliably add quality. Edge-case hints added 15.9 points on edge cases in 2024, while richer non-functional content did not add correctness in 2026. The content of the addition decides, not its amount",
            "role": "distractor",
            "sources": [
                {
                    "n": 3,
                    "title": "What Makes a Good Bug Report for an AI Agent?",
                    "url": "https://consensus.app/papers/details/81dd0cc3538f5850a4cad475aff2bcae/?utm_source=claude_desktop",
                    "authors": "Lara Khatib et al.",
                    "year": 2026
                },
                {
                    "n": 4,
                    "title": "Specification Portability Across LLM Development Agents: Cross-Agent Compatibility in Specification-Driven Software Migration",
                    "url": "https://consensus.app/papers/details/b1d22f58dba6514eb59c0aa0e4964c2a/?utm_source=claude_desktop",
                    "authors": "Oleg Grynets et al.",
                    "year": 2026
                },
                {
                    "n": 145,
                    "title": "Beyond Synthetic Benchmarks: Evaluating LLM Performance on Real-World Class-Level Code Generation",
                    "url": "https://consensus.app/papers/details/aca90151825153bc9476777a009b58c4/?utm_source=claude_desktop",
                    "authors": "Musfiqur Rahman et al.",
                    "year": 2025
                },
                {
                    "n": 147,
                    "title": "Bootstrapping Coding Agents: The Specification Is the Program",
                    "url": "https://consensus.app/papers/details/328e24f0be025caaa1d08092ace0d45d/?utm_source=claude_desktop",
                    "authors": "M. Monperrus",
                    "year": 2026
                },
                {
                    "n": 146,
                    "title": "Can your AI agent be cheaper? Investigating the effects of task specifications on token spend in agentic coding tasks",
                    "url": "https://consensus.app/papers/details/491fdee7b3aa5b9193ed1fbd4e8c4829/?utm_source=claude_desktop",
                    "authors": "Jakub Sm'ekal",
                    "year": 2026
                },
                {
                    "n": 162,
                    "title": "How Prompt Specificity Affects Edge Case Handling in LLM-Generated Code: An Empirical Evaluation",
                    "url": "https://consensus.app/papers/details/53fbc8b946e45592a141c04b92193faa/?utm_source=claude_desktop",
                    "authors": "Min-Hao Li et al.",
                    "year": 2024
                },
                {
                    "n": 163,
                    "title": "Does ISO-Grounded NFR Specification Improve LLM Code Generation? A Comparison of Rich and Structured Interventions against a Natural-Language Baseline",
                    "url": "https://consensus.app/papers/details/6ea5d0984df75ebfbe314b2fdcd7f8af/?utm_source=claude_desktop",
                    "authors": "J. Pereira and V. Garcia",
                    "year": 2026
                }
            ]
        }
    ],
    "Which investment do the plan-bottleneck studies favor?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-99",
            "claim": "The high-level plan is often not the bottleneck. When the plan was made better or more structured, low-level execution still caused most failures. The largest gains came from execution that keeps to the plan, not from the choice of plan",
            "grade": "moderate",
            "boundary": "Web agents with PDDL against natural-language plans, 2026, abstract names no model. Three LLMs on four benchmarks including SWE-bench Verified, 2026 (ledger [31]). Only one of the two sources is on code",
            "role": "key",
            "sources": [
                {
                    "n": 127,
                    "title": "Why Do LLM-based Web Agents Fail? A Hierarchical Planning Perspective",
                    "url": "https://consensus.app/papers/details/049bd7870b5556aa974e6c194a653062/?utm_source=claude_desktop",
                    "authors": "Mohamed Aghzal et al.",
                    "year": 2026
                },
                {
                    "n": 31,
                    "title": "Do LLM Agents Execute the Plans They Declare? From Planning-Mode Declaration to Pattern-Specific Execution",
                    "url": "https://consensus.app/papers/details/efab981caf135010a0997fef5ad89b88/?utm_source=claude_desktop",
                    "authors": "S. Oota et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which issue type did GPT-4 handle best?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-65",
            "claim": "The issues that LLM requirement reviewers miss are the ones that need engineering judgment or cross-referencing: necessity and correctness issues were almost always missed, and GPT-4 could not cross-reference across a document",
            "grade": "moderate",
            "boundary": "Ten OpenAI and Anthropic models (2026) and GPT-4 zero-shot on one industrial SRS (2024). GPT-4 did best on incompleteness, precision 0.61. Temperature changed the error profile only modestly",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "Two Truths and A Lie? Benchmarking Off-the-Shelf LLMs for Requirements Quality Assessment: Performance, False Alarms, and Misses",
                    "url": "https://consensus.app/papers/details/eadd965cdffd561c8e6a7f654a4c2438/?utm_source=claude_desktop",
                    "authors": "J. Shefa et al.",
                    "year": 2026
                },
                {
                    "n": 68,
                    "title": "Can GPT-4 Aid in Detecting Ambiguities, Inconsistencies, and Incompleteness in Requirements Analysis? A Comprehensive Case Study",
                    "url": "https://consensus.app/papers/details/d8c635d20c7d5f0aa78b7fc77c08194d/?utm_source=claude_desktop",
                    "authors": "Taslim Mahbub et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which Kiro spec remedy recovered much of the loss?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-51",
            "claim": "When a specification produced in one agent's toolkit must be consumed by another agent, rewriting it for the consumer recovered much of the loss, compression gave no universal benefit, and retrieval-based ingestion was the only strategy on the cost-quality frontier of both consuming agents",
            "grade": "moderate",
            "boundary": "Amazon Kiro, Google Gemini and GitHub Copilot on 1,802 Oracle-to-PostgreSQL scripts, 2026. One migration task family. Same source as ledger [4]; this row keys the remedy, `-10` keys the transfer",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "Specification Portability Across LLM Development Agents: Cross-Agent Compatibility in Specification-Driven Software Migration",
                    "url": "https://consensus.app/papers/details/b1d22f58dba6514eb59c0aa0e4964c2a/?utm_source=claude_desktop",
                    "authors": "Oleg Grynets et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which level gave the best overall balance?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-02",
            "claim": "Of four specification granularities, line, function, module and project, the module level gave the best balance of code quality, stability and token use",
            "grade": "moderate",
            "boundary": "The same 2026 study as `-01`. Coarser levels gave higher quality, and the module level was also the most usable for human developers",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "From Vibe to Spec: An Empirical Study to Demystify Specifications in Code Generation",
                    "url": "https://consensus.app/papers/details/cbc86cb97d41518fbfad35e7ed264902/?utm_source=claude_desktop",
                    "authors": "Rui-Rui He et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which limit should temper adopting that regeneration result?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-121",
            "claim": "A fixed set of tests generated once lets the agent leave behavior unimplemented: regenerating tests against each committed candidate from a human-written behavioral contract ended with lower failure rates than tests generated once by the same model",
            "grade": "moderate",
            "boundary": "GTDD, 2026, one paired experiment on a stateful key-value store. The model is not named. Giving the tester the candidate's source added no detectable benefit. Small; the size is not in the abstract. Seam: `agentic_coding-44` keeps the visible-to-held-out gap",
            "role": "key",
            "sources": [
                {
                    "n": 157,
                    "title": "GTDD: Generative Test-Driven Development for AI Coding Agents with Adversarial Testing",
                    "url": "https://consensus.app/papers/details/a7d6af27c75c53a9a60eaf4f1f0e3945/?utm_source=claude_desktop",
                    "authors": "Masahiro Kato",
                    "year": 2026
                }
            ]
        }
    ],
    "Which login-task guidance cut vulnerabilities more?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-106",
            "claim": "Security guidance that is specific to the task and says how to avoid the weakness reduces vulnerabilities substantially, where a generic security reminder does not",
            "grade": "moderate",
            "boundary": "Task-specific CWE mitigation guidance cut security findings by 57.6 percent, and by 94.5 percent on LLMSecEval, with gpt-5, claude-4.5 and gemini-2.5 (2026). The same group's CWE-labelled prompt without mitigation steps gave no significant gain (agent_specs-105). Directive hints that explain how the weakness arises in this task and how to avoid it beat less directive ones on proprietary and open models (2025). Task-specific CWE and CodeQL guidelines matched self-critique at fewer tokens (2025), and CWE-matched guidelines cut vulnerabilities by at least 14 percent without breaking business logic on 7 LLMs (2025). Each method is author-built against its own baselines",
            "role": "key",
            "sources": [
                {
                    "n": 138,
                    "title": "Enhancing Reliability in LLM-Based Secure Code Generation",
                    "url": "https://consensus.app/papers/details/da61ea73084c5617a6886ec7dfe924d6/?utm_source=claude_desktop",
                    "authors": "Mohammed F. Kharma et al.",
                    "year": 2026
                },
                {
                    "n": 139,
                    "title": "Guiding AI to Fix Its Own Flaws: An Empirical Study on LLM-Driven Secure Code Generation",
                    "url": "https://consensus.app/papers/details/882d7fb05d485c67bdddd6dd239230ea/?utm_source=claude_desktop",
                    "authors": "Hao Yan et al.",
                    "year": 2025
                },
                {
                    "n": 140,
                    "title": "Retrieve, Refine, or Both? Using Task-Specific Guidelines for Secure Python Code Generation",
                    "url": "https://consensus.app/papers/details/3d1091c6c64f5b818e7b9fabd42fbda1/?utm_source=claude_desktop",
                    "authors": "Catherine Tony et al.",
                    "year": 2025
                },
                {
                    "n": 141,
                    "title": "Towards Secure Code Generation With LLMs: A Study on Common Weakness Enumeration",
                    "url": "https://consensus.app/papers/details/4cf33e15737c56df9b9647e472bf96d3/?utm_source=claude_desktop",
                    "authors": "Jian-Guo Zhao et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which maintainability form moved static quality proxies?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-126",
            "claim": "Richer non-functional requirement content, grounded in ISO/IEC 25010, improved static quality proxies and reduced sensitivity to wording, but it did not reliably improve functional correctness, and the same content as prose or as JSON differed negligibly",
            "grade": "moderate",
            "boundary": "One fixed, unnamed model snapshot on HumanEval and HumanEval-ET, four NFRs (performance, error handling, code smell, readability), ten prompt variations per condition, 2026 preprint. Correctness differed by at most 0.023 between prose and JSON. For error handling, the extended-test pass rate fell, which the authors trace to defensive coding against exact-output tests. Read with `agent_specs-105`: a one-line NFR does little, and a rich NFR improves the targeted property, not correctness",
            "role": "key",
            "sources": [
                {
                    "n": 163,
                    "title": "Does ISO-Grounded NFR Specification Improve LLM Code Generation? A Comparison of Rich and Structured Interventions against a Natural-Language Baseline",
                    "url": "https://consensus.app/papers/details/6ea5d0984df75ebfbe314b2fdcd7f8af/?utm_source=claude_desktop",
                    "authors": "J. Pereira and V. Garcia",
                    "year": 2026
                }
            ]
        }
    ],
    "Which measure better shows those suites' real strength?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-120",
            "claim": "Agents can build software that they cannot verify: given a detailed specification, frontier agents' own test suites reached mutation scores below 60 percent, while their implementations passed 82 percent of the reference tests",
            "grade": "moderate",
            "boundary": "TestSuiteBench, 165 open-source applications, about 74 single-requirement mutants each, 2026 frontier agents not named in the abstract. 88 percent of agent tests passed on the reference code. The suites missed input combinations and were smaller than the reference suites. Seam: `ai_code_review-67` keeps unit-test coverage against mutation score",
            "role": "key",
            "sources": [
                {
                    "n": 156,
                    "title": "TestSuiteBench: Coding Agents Struggle to Generate Strong Test Suites from Specifications",
                    "url": "https://consensus.app/papers/details/c3c4bacf88ed5cc0ace2a536df966fcf/?utm_source=claude_desktop",
                    "authors": "Kazuki Egashira et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which measurement caveat applies to that compliance figure?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-28",
            "claim": "Passing tests do not mean that a patch meets the project's design constraints: fewer than half of resolved issues fully satisfied them, and stating the constraints in the issue reduced violations without removing them",
            "grade": "moderate",
            "boundary": "495 issues and 1,787 validated constraints aligned with SWE-bench Verified and Pro, 2026 agents. Compliance was checked by an LLM-based verifier. A 2026 case study agrees: an architecture document substantially improved architectural conformance",
            "role": "key",
            "sources": [
                {
                    "n": 26,
                    "title": "Does Pass Rate Tell the Whole Story? Evaluating Design Constraint Compliance in LLM-based Issue Resolution",
                    "url": "https://consensus.app/papers/details/fe58156b37575f6abb07be9a21e187fa/?utm_source=claude_desktop",
                    "authors": "Kai Yu et al.",
                    "year": 2026
                },
                {
                    "n": 133,
                    "title": "Improving LLM-assisted code generation through the use of architectural documents and implementation plans.",
                    "url": "https://consensus.app/papers/details/4f1840106b085b4585b940f25e91c516/?utm_source=claude_desktop",
                    "authors": "Humberto Cervantes et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which missing detail does the agent ask about?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-19",
            "claim": "Not all missing information matters equally: an 8B clarification module trained on which information predicts success matched GPT-5's resolution rate on underspecified issues while asking 41 percent fewer questions",
            "grade": "moderate",
            "boundary": "One 2026 study with simulated users. Task relevance and what a user can realistically answer were the two properties that mattered",
            "role": "key",
            "sources": [
                {
                    "n": 21,
                    "title": "Asking What Matters: Reward-Driven Clarification for Software Engineering Tasks",
                    "url": "https://consensus.app/papers/details/0710bdd7149b505b8f2080fb96a42b16/?utm_source=claude_desktop",
                    "authors": "S. Vijayvargiya et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which model trait best predicts success on test-only specs?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-113",
            "claim": "When the test suite is the whole specification, instruction following and in-context learning predict success more than general coding skill, and the main failure is instruction loss in long test-only prompts",
            "grade": "moderate",
            "boundary": "19 frontier models on WebApp1K, 1,000 web-app tasks across 20 domains, 2025. One benchmark, one author. Seam: `prompting-30` keeps test cases added to a natural-language prompt; here the tests replace the prose",
            "role": "key",
            "sources": [
                {
                    "n": 149,
                    "title": "Tests as Prompt: A Test-Driven-Development Benchmark for LLM Code Generation",
                    "url": "https://consensus.app/papers/details/5549053e84aa5faeafe025510ab8bb8b/?utm_source=claude_desktop",
                    "authors": "Yi Cui",
                    "year": 2025
                }
            ]
        }
    ],
    "Which models gained most from the edge-case hints?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-125",
            "claim": "Listing the edge cases explicitly in the requirement raised edge-case correctness by 15.9 points on average, about 1.8 times the 8.9-point gain in overall pass@1, and weaker models gained more",
            "grade": "moderate",
            "boundary": "GPT-4o, Claude 3.5 Sonnet, DeepSeek-Coder-V2 and Qwen2.5-Coder-32B on HumanEval+, four specificity levels from a bare signature to explicit edge-case hints, 2024, minor venue. Boundary values and negative numbers gained most. Type-coercion edge cases stayed resistant. Function-level tasks only. Seam: `prompting-37` keys specificity for general reasoning. This row keys edge cases written into a code requirement",
            "role": "key",
            "sources": [
                {
                    "n": 162,
                    "title": "How Prompt Specificity Affects Edge Case Handling in LLM-Generated Code: An Empirical Evaluation",
                    "url": "https://consensus.app/papers/details/53fbc8b946e45592a141c04b92193faa/?utm_source=claude_desktop",
                    "authors": "Min-Hao Li et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which models gained most from the explicit conditions?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-117",
            "claim": "Writing explicit preconditions and postconditions into a class-level specification significantly raised pass@k when six LLMs built a medium-complexity system, more in Python than in C++, and most for the smaller models",
            "grade": "moderate",
            "boundary": "Six 2025 LLMs, one system, IEEE Access, 2025. The abstract gives no effect size. Agrees in direction with `agent_specs-49`: weaker models gain more from code-proximate specifications",
            "role": "key",
            "sources": [
                {
                    "n": 153,
                    "title": "Preconditions and Postconditions as Design Constraints for LLM Code Generation",
                    "url": "https://consensus.app/papers/details/6b8389ba23235db7a2b5eb9e8ab9ad90/?utm_source=claude_desktop",
                    "authors": "Luke Newcomb et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which one recovered single-agent accuracy?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-04",
            "claim": "Restoring the full specification recovered the single-agent ceiling of 89 percent, while giving the agents reports of their conflicts added no measurable benefit",
            "grade": "moderate",
            "boundary": "The same 2026 study as `-03`. The conflict detector itself reached 97 percent precision",
            "role": "key",
            "sources": [
                {
                    "n": 2,
                    "title": "The Specification Gap: Coordination Failure Under Partial Knowledge in Code Agents",
                    "url": "https://consensus.app/papers/details/d112b7bbdefd530481a58c15a017ffe7/?utm_source=claude_desktop",
                    "authors": "Camilo Chacón Sartori",
                    "year": 2026
                }
            ]
        }
    ],
    "Which order gives better code on average?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-29",
            "claim": "Producing a plan before the implementation improves code generation over generating the code directly",
            "grade": "strong",
            "boundary": "Three independent lines: self-planning up to 25.4 percent relative Pass@1 over direct generation with 2023 models, a plan verified against visible tests up to 16.4 percent with GPT-4o (2024), and planned repository edits with GPT-4 (2023). The plans are model-written inside a pipeline. Reasoning models were not tested, see `prompting-07`. A 2026 three-experiment case study found that an architecture document improved a ReAct agent's architectural conformance, and an implementation plan made from it further improved correctness and modularity. The abstract names no model",
            "role": "key",
            "sources": [
                {
                    "n": 27,
                    "title": "Self-Planning Code Generation with Large Language Models",
                    "url": "https://consensus.app/papers/details/2f5467803cbc50f0a83ff5c42e3d573c/?utm_source=claude_desktop",
                    "authors": "Xue Jiang et al.",
                    "year": 2023
                },
                {
                    "n": 28,
                    "title": "Planning-Driven Programming: A Large Language Model Programming Workflow",
                    "url": "https://consensus.app/papers/details/e011df1fbd0657c2a0e7b869d3b1ac4b/?utm_source=claude_desktop",
                    "authors": "Chao Lei et al.",
                    "year": 2024
                },
                {
                    "n": 29,
                    "title": "CodePlan: Repository-Level Coding using LLMs and Planning",
                    "url": "https://consensus.app/papers/details/3e8bdb3d94905bd2a12830d1c0369b98/?utm_source=claude_desktop",
                    "authors": "R. Bairi et al.",
                    "year": 2023
                },
                {
                    "n": 133,
                    "title": "Improving LLM-assisted code generation through the use of architectural documents and implementation plans.",
                    "url": "https://consensus.app/papers/details/4f1840106b085b4585b940f25e91c516/?utm_source=claude_desktop",
                    "authors": "Humberto Cervantes et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which org investment targets the main failure point?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-89",
            "claim": "On real repository requests, the main point of failure is recovering requirements that the request leaves implicit: it accounted for 24.5 to 46.0 percent of agent runs",
            "grade": "moderate",
            "boundary": "Claude Code, Codex and OpenCode with six backends including Claude-Sonnet-5 and GPT-5.6-Terra on 163 tasks, 2026. Average resolved rate 31.5 percent. One benchmark. `-69` keys implicit requirements in an elicitation interview. This row keys them in an agent run",
            "role": "key",
            "sources": [
                {
                    "n": 117,
                    "title": "A Unified Issue Resolution Benchmark for Requirement Clarification, Planning, and Code Generation for Coding Agents",
                    "url": "https://consensus.app/papers/details/4829f4bb46aa56fd8b66459645bd0bd4/?utm_source=claude_desktop",
                    "authors": "Xin Zhou et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which other property decided which questions paid off?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-19",
            "claim": "Not all missing information matters equally: an 8B clarification module trained on which information predicts success matched GPT-5's resolution rate on underspecified issues while asking 41 percent fewer questions",
            "grade": "moderate",
            "boundary": "One 2026 study with simulated users. Task relevance and what a user can realistically answer were the two properties that mattered",
            "role": "key",
            "sources": [
                {
                    "n": 21,
                    "title": "Asking What Matters: Reward-Driven Clarification for Software Engineering Tasks",
                    "url": "https://consensus.app/papers/details/0710bdd7149b505b8f2080fb96a42b16/?utm_source=claude_desktop",
                    "authors": "S. Vijayvargiya et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which overfit patches did the extra tests barely stop?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-115",
            "claim": "Strengthening a weak acceptance suite with generated tests prevents one kind of overfitting and not the other: it cut patches that broke existing behavior, but it barely helped against incomplete fixes, because generated tests have no oracle for the missing behavior",
            "grade": "moderate",
            "boundary": "UnsatGuided with the Nopol synthesis repair tool on 224 Defects4J bugs, 2018. Pre-LLM repair. The oracle problem it names applies to any generated test. Seam: `agentic_coding-03` keeps the share of test-passing agent patches that are wrong",
            "role": "key",
            "sources": [
                {
                    "n": 151,
                    "title": "Alleviating patch overfitting with automatic test generation: a study of feasibility and effectiveness for the Nopol repair system",
                    "url": "https://consensus.app/papers/details/8a90ad75c40e5370b63dc84edd5a2aca/?utm_source=claude_desktop",
                    "authors": "Zhongxing Yu et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "Which part do experienced agent users keep for themselves?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-44",
            "claim": "Experienced developers do not hand off whole tasks: they keep control of design and planning and treat specifications as artifacts that they test and version alongside code",
            "grade": "moderate",
            "boundary": "13 field observations and 99 surveys on 2025 agents, and 20 interviews and 80 surveys across 12 organizations in 2026. Qualitative. A 2026 interview study adds that practitioners agree specifications capture intent but often put implementation detail in them. A 2026 industry practice report found that upstream errors in research and planning compound across later phases, and recommends front-loaded human review. Practitioner experience without metrics",
            "role": "key",
            "sources": [
                {
                    "n": 43,
                    "title": "Professional Software Developers Don't Vibe, They Control: AI Agent Use for Coding in 2025",
                    "url": "https://consensus.app/papers/details/3a21d97df568534c9106225b8b75e8c4/?utm_source=claude_desktop",
                    "authors": "R. Huang et al.",
                    "year": 2025
                },
                {
                    "n": 44,
                    "title": "How Do Practitioners Build SE Agents? Insights from a Mixed-Methods Study",
                    "url": "https://consensus.app/papers/details/4a7f383a383c5797bdd90487f922e10c/?utm_source=claude_desktop",
                    "authors": "Yunbo Lyu et al.",
                    "year": 2026
                },
                {
                    "n": 52,
                    "title": "Spec-Driven Development as Prescribed and as Practiced",
                    "url": "https://consensus.app/papers/details/c6d7d0fed9645e93926a8ff526f220d9/?utm_source=claude_desktop",
                    "authors": "Shyam Agarwal et al.",
                    "year": 2026
                },
                {
                    "n": 135,
                    "title": "A Phased Workflow for Operating LLM-Based Coding Agents",
                    "url": "https://consensus.app/papers/details/14eaccae1bc95b429af77728d761f84c/?utm_source=claude_desktop",
                    "authors": "A. Kapetanović et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agent_specs",
            "claimId": "agent_specs-60",
            "claim": "Once the specification is written, the agent runs from it as push-button automation with little further human guidance",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. A 2026 practice report names the \"push-button automation\" narrative and refutes it: spec-driven conversations averaged 41 turns. A 2026 interview study found greater planning and review costs",
            "role": "distractor",
            "sources": [
                {
                    "n": 53,
                    "title": "A Spec-Driven Workflow for AI-Assisted Domain-Driven Development: Insights from Practice",
                    "url": "https://consensus.app/papers/details/dbf2cf4b37db5940b22e52770b472f66/?utm_source=claude_desktop",
                    "authors": "Jefferson de Barros Santos",
                    "year": 2026
                },
                {
                    "n": 52,
                    "title": "Spec-Driven Development as Prescribed and as Practiced",
                    "url": "https://consensus.app/papers/details/c6d7d0fed9645e93926a8ff526f220d9/?utm_source=claude_desktop",
                    "authors": "Shyam Agarwal et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which plan source solved more problems on first try?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-94",
            "claim": "A plan taken from the real solution beats the plan that the model writes for itself. Ground-truth plans raised Pass@1 by more than 50 and 30 percent relative on HumanEval and MBPP, against about 25 percent for self-planning. Ground-truth requirement and plan artifacts added about 18 points absolute on new-feature tasks",
            "grade": "moderate",
            "boundary": "code-davinci-002, 2023 (full text of ledger [27]), and seven unnamed LLMs on NFEI, real merged feature PRs, 2026. The ground-truth plans come from reference solutions, so they are an upper bound and not a developer who writes a plan without the solution. With the ground-truth artifacts, feature performance still stayed low. Seam: `agentic_coding-47` keeps human plan injection during the run",
            "role": "key",
            "sources": [
                {
                    "n": 27,
                    "title": "Self-Planning Code Generation with Large Language Models",
                    "url": "https://consensus.app/papers/details/2f5467803cbc50f0a83ff5c42e3d573c/?utm_source=claude_desktop",
                    "authors": "Xue Jiang et al.",
                    "year": 2023
                },
                {
                    "n": 121,
                    "title": "Revisiting LLMs on New Feature Implementation in Real-World Software Development Practices",
                    "url": "https://consensus.app/papers/details/4cfa2a1e8b2b57d393cccee46f6599bc/?utm_source=claude_desktop",
                    "authors": "J. Li et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which planning style gave the most passing repository tests?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-98",
            "claim": "For generation of a whole repository, an explicit multi-level plan beats free-form planning and unplanned agents. The plan goes from capabilities to files to functions, as a graph or an architecture tree. The gains are large: plus 27.3 points of coverage and 35.8 points of test accuracy over Claude Code, and about ten times the passed tests of baselines",
            "grade": "strong",
            "boundary": "Four independent groups: RPG/ZeroRepo against Claude Code (2025), ProjectGen with a semantic architecture tree, 57 percent over baselines on DevBench (2025), Repo0 with GPT-5 mini and DeepSeek V3.2, up to 20.08 coverage and 29.74 pass-rate points over RPG (2026), and CodeSpec with DeepSeek-V4-Pro above Claude Code on FeatureBench (2026). Each one is an author-built framework against baselines, the same caveat as `agent_specs-09`. Seam: `agent_specs-30` keeps edits to an existing repository",
            "role": "key",
            "sources": [
                {
                    "n": 123,
                    "title": "RPG: A Repository Planning Graph for Unified and Scalable Codebase Generation",
                    "url": "https://consensus.app/papers/details/83f128fba6745414a95b80b9a81481a8/?utm_source=claude_desktop",
                    "authors": "Jane Luo et al.",
                    "year": 2025
                },
                {
                    "n": 124,
                    "title": "Towards Realistic Project-Level Code Generation via Multi-Agent Collaboration and Semantic Architecture Modeling",
                    "url": "https://consensus.app/papers/details/db7431cd88be5fd38178fcd26976e522/?utm_source=claude_desktop",
                    "authors": "Qianhui Zhao et al.",
                    "year": 2025
                },
                {
                    "n": 125,
                    "title": "Repo0: Design-Driven Zero-to-All Code Generation",
                    "url": "https://consensus.app/papers/details/d907802120a952fa82cec4cb6f30c002/?utm_source=claude_desktop",
                    "authors": "Si-Lin Chen et al.",
                    "year": 2026
                },
                {
                    "n": 126,
                    "title": "CodeSpec: Dual Executable Specifications for Agentic Long-Horizon Feature Development",
                    "url": "https://consensus.app/papers/details/70acc5a6e4d25624abac714608982052/?utm_source=claude_desktop",
                    "authors": "Peiding Wang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which prompt quality tracked insecure code as it fell?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-107",
            "claim": "A less complete or less clear task description makes insecure code more likely: as the goal clarity, completeness and consistency of a prompt fell, the likelihood of insecure code rose consistently",
            "grade": "moderate",
            "boundary": "Multiple unnamed state-of-the-art LLMs on CWE-BENCH-PYTHON, four normativity levels, 2025 (Empirical Software Engineering). Eight unnamed state-of-the-art LLMs, 2,700 cases, 2026: under ambiguous requirements, under-specified operational context or a security-functionality conflict, every model averaged over 56 percent vulnerable output, and security-aware prompting improved results by up to 45 percent. Seam: `security` keeps the base vulnerability rate of generated code; this row keys the effect of the specification's completeness on it",
            "role": "key",
            "sources": [
                {
                    "n": 142,
                    "title": "Is your prompt poisoning code? Defect induction rates and security mitigation strategies",
                    "url": "https://consensus.app/papers/details/959073e24b885728ac181328cf297c71/?utm_source=claude_desktop",
                    "authors": "Bin Wang et al.",
                    "year": 2025
                },
                {
                    "n": 143,
                    "title": "Poster: Rethinking Security in LLM Code Generation through Real-World Risk Scenarios",
                    "url": "https://consensus.app/papers/details/1af211e60370578db76a6ea8950582c7/?utm_source=claude_desktop",
                    "authors": "Lixun Ma et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which property of the kept fixes did that filter improve?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-42",
            "claim": "A test that reproduces the reported issue is an effective acceptance check: generated reproduction tests used as a filter doubled the precision of SWE-Agent's fixes",
            "grade": "moderate",
            "boundary": "GPT-4-era code agents, 2024, on real GitHub issues",
            "role": "key",
            "sources": [
                {
                    "n": 41,
                    "title": "SWT-Bench: Testing and Validating Real-World Bug-Fixes with Code Agents",
                    "url": "https://consensus.app/papers/details/5aacff140c085c10afa202157db5cbc0/?utm_source=claude_desktop",
                    "authors": "Niels Mündler et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which question type earns the scarce question budget?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-86",
            "claim": "The clarifying questions worth asking are task-level questions whose answers change the program's behavior; questions about details the agent can recover from the codebase add little",
            "grade": "moderate",
            "boundary": "Ambig-SWE conclusions on 2025 proprietary and open models. CONTRA (2026) kept only questions whose two plausible answers gave programs with different behavior, and beat the best baseline by 13.88 F1 points with all four coding agents, and Claude Code and OpenHands on clarification recall and F1",
            "role": "key",
            "sources": [
                {
                    "n": 98,
                    "title": "CONTRA: Discovering and Qualifying Behavior-Changing Questions for Selective Clarification in LLM Code Generation",
                    "url": "https://consensus.app/papers/details/3f8d8a2b6601518db727e3b244414fc7/?utm_source=claude_desktop",
                    "authors": "Zheng Fang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which raised class-level correctness more?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-110",
            "claim": "On real-world class-level tasks, a more complete input specification gave only marginal gains, 1 to 3 percent, while retrieved implementation patterns gave 4 to 7 percent",
            "grade": "moderate",
            "boundary": "Multiple unnamed state-of-the-art LLMs, 2025 preprint. Correctness was 84 to 89 percent on synthetic benchmarks and 25 to 34 percent on real class tasks. Most failures were AttributeError, TypeError and AssertionError. Seam: `context_retrieval` keeps retrieval; this row keys the completeness of the written specification. Bounds folklore `agent_specs-08`",
            "role": "key",
            "sources": [
                {
                    "n": 145,
                    "title": "Beyond Synthetic Benchmarks: Evaluating LLM Performance on Real-World Class-Level Code Generation",
                    "url": "https://consensus.app/papers/details/aca90151825153bc9476777a009b58c4/?utm_source=claude_desktop",
                    "authors": "Musfiqur Rahman et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "agent_specs",
            "claimId": "agent_specs-08",
            "claim": "A longer and more detailed task description gets better work from a coding agent",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: longer bug reports were associated with lower odds of resolution across 87 agents in 2026, and specification size alone did not predict implementation quality across five 2026 agents. `prompting-77` grades the same belief for one prompt. A fuller specification gave only 1 to 3 percent on real class-level tasks in 2025, and a 926-word specification was enough to regenerate a coding agent in 2026. A bare user story cost 29.7 percent more tokens than the full specification in 2026: removing content costs tokens, adding it does not reliably add quality. Edge-case hints added 15.9 points on edge cases in 2024, while richer non-functional content did not add correctness in 2026. The content of the addition decides, not its amount",
            "role": "distractor",
            "sources": [
                {
                    "n": 3,
                    "title": "What Makes a Good Bug Report for an AI Agent?",
                    "url": "https://consensus.app/papers/details/81dd0cc3538f5850a4cad475aff2bcae/?utm_source=claude_desktop",
                    "authors": "Lara Khatib et al.",
                    "year": 2026
                },
                {
                    "n": 4,
                    "title": "Specification Portability Across LLM Development Agents: Cross-Agent Compatibility in Specification-Driven Software Migration",
                    "url": "https://consensus.app/papers/details/b1d22f58dba6514eb59c0aa0e4964c2a/?utm_source=claude_desktop",
                    "authors": "Oleg Grynets et al.",
                    "year": 2026
                },
                {
                    "n": 145,
                    "title": "Beyond Synthetic Benchmarks: Evaluating LLM Performance on Real-World Class-Level Code Generation",
                    "url": "https://consensus.app/papers/details/aca90151825153bc9476777a009b58c4/?utm_source=claude_desktop",
                    "authors": "Musfiqur Rahman et al.",
                    "year": 2025
                },
                {
                    "n": 147,
                    "title": "Bootstrapping Coding Agents: The Specification Is the Program",
                    "url": "https://consensus.app/papers/details/328e24f0be025caaa1d08092ace0d45d/?utm_source=claude_desktop",
                    "authors": "M. Monperrus",
                    "year": 2026
                },
                {
                    "n": 146,
                    "title": "Can your AI agent be cheaper? Investigating the effects of task specifications on token spend in agentic coding tasks",
                    "url": "https://consensus.app/papers/details/491fdee7b3aa5b9193ed1fbd4e8c4829/?utm_source=claude_desktop",
                    "authors": "Jakub Sm'ekal",
                    "year": 2026
                },
                {
                    "n": 162,
                    "title": "How Prompt Specificity Affects Edge Case Handling in LLM-Generated Code: An Empirical Evaluation",
                    "url": "https://consensus.app/papers/details/53fbc8b946e45592a141c04b92193faa/?utm_source=claude_desktop",
                    "authors": "Min-Hao Li et al.",
                    "year": 2024
                },
                {
                    "n": 163,
                    "title": "Does ISO-Grounded NFR Specification Improve LLM Code Generation? A Comparison of Rich and Structured Interventions against a Natural-Language Baseline",
                    "url": "https://consensus.app/papers/details/6ea5d0984df75ebfbe314b2fdcd7f8af/?utm_source=claude_desktop",
                    "authors": "J. Pereira and V. Garcia",
                    "year": 2026
                }
            ]
        }
    ],
    "Which raised its resolution rate?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-24",
            "claim": "A correct formal specification lifted Claude Opus 4.8 from 85 to 95 percent on real issues, while a structured natural-language specification did not remove the test-passing patches that admitted counterexamples",
            "grade": "moderate",
            "boundary": "500 SWE-bench Verified issues with formally verified correctness, 2026. A quarter of test-passing patches admitted counterexamples. Pre-LLM evidence agrees on the overfitting share: against formal specifications, about 59 percent of test-passing patches from seven repair tools were correct in 2021",
            "role": "key",
            "sources": [
                {
                    "n": 24,
                    "title": "SWE-Proof: Can Language Models Resolve Real-World Issues with Machine-Checked Proofs?",
                    "url": "https://consensus.app/papers/details/e3ee911f6169512083d3e7481f52858b/?utm_source=claude_desktop",
                    "authors": "George Ma et al.",
                    "year": 2026
                },
                {
                    "n": 160,
                    "title": "Exploring True Test Overfitting in Dynamic Automated Program Repair using Formal Methods",
                    "url": "https://consensus.app/papers/details/3e632896269f51cc8f5ce45431b84acc/?utm_source=claude_desktop",
                    "authors": "Amirfarhad Nilizadeh et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "Which removed issue field hurt both repair models most?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-05",
            "claim": "The parts of an issue that predict agent success are concrete and executable: fix suggestions, reproduction scripts and localization information, and both ablated models depended on localization cues and the expected behavior",
            "grade": "moderate",
            "boundary": "433 SWE-bench Verified issues attempted by 87 repair agents, plus ablations on Qwen and Gemma models on SWE-bench Pro, 2026. The first analysis is observational. A 2026 controlled study agrees that the desired behavior carries the result, and adds the motivation as a second such field",
            "role": "key",
            "sources": [
                {
                    "n": 3,
                    "title": "What Makes a Good Bug Report for an AI Agent?",
                    "url": "https://consensus.app/papers/details/81dd0cc3538f5850a4cad475aff2bcae/?utm_source=claude_desktop",
                    "authors": "Lara Khatib et al.",
                    "year": 2026
                },
                {
                    "n": 161,
                    "title": "RealSWE: A Compositional Evaluation of Coding Agents under Realistic User Requests",
                    "url": "https://consensus.app/papers/details/15f14eb4f55353639827f5f5883e5abd/?utm_source=claude_desktop",
                    "authors": "Gyuhyeong Kim et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which repository-request stage failed most often?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-89",
            "claim": "On real repository requests, the main point of failure is recovering requirements that the request leaves implicit: it accounted for 24.5 to 46.0 percent of agent runs",
            "grade": "moderate",
            "boundary": "Claude Code, Codex and OpenCode with six backends including Claude-Sonnet-5 and GPT-5.6-Terra on 163 tasks, 2026. Average resolved rate 31.5 percent. One benchmark. `-69` keys implicit requirements in an elicitation interview. This row keys them in an agent run",
            "role": "key",
            "sources": [
                {
                    "n": 117,
                    "title": "A Unified Issue Resolution Benchmark for Requirement Clarification, Planning, and Code Generation for Coding Agents",
                    "url": "https://consensus.app/papers/details/4829f4bb46aa56fd8b66459645bd0bd4/?utm_source=claude_desktop",
                    "authors": "Xin Zhou et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which request field carried the resolution effect?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-124",
            "claim": "Realistic user requests, which are short and omit most issue fields, cut resolution by 6.4 points on average against the curated benchmark issue and can reorder models. Of the fields, the desired behavior and the motivation carried the effect, while environment information and reproduction steps added tokens without measurable benefit",
            "grade": "moderate",
            "boundary": "Seven unnamed contemporary LLMs, 381 task families from SWE-bench Verified and Pro, 2026 preprint. 88 percent of real prompts carried only a problem statement, against 7 percent of benchmark problems. Linguistic style (casual against formal) had only small, model-dependent effects. Distinct from `agent_specs-05` to `-07`: this row keys which fields a real request leaves out and what that costs. One study",
            "role": "key",
            "sources": [
                {
                    "n": 161,
                    "title": "RealSWE: A Compositional Evaluation of Coding Agents under Realistic User Requests",
                    "url": "https://consensus.app/papers/details/15f14eb4f55353639827f5f5883e5abd/?utm_source=claude_desktop",
                    "authors": "Gyuhyeong Kim et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which route used fewer tokens in the 2026 comparison?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-88",
            "claim": "Closing the gaps before the run beats leaving the model to ask: a checklist-completed prompt outscored a clarifying-question prompt and used fewer tokens, and gating generation on completeness cut critical omissions",
            "grade": "moderate",
            "boundary": "ChatGPT, Claude and Grok on four task types including coding, rubric-scored, 2026: 7.50 of 8 for the checklist, 6.67 for clarifying questions, 5.67 raw. 100 deliberately ambiguous prompts in security-critical domains, 2026, against adaptive clarification without a gate. The model is not named. Both are small studies",
            "role": "key",
            "sources": [
                {
                    "n": 113,
                    "title": "Less Back-and-Forth: A Comparative Study of Structured Prompting",
                    "url": "https://consensus.app/papers/details/cfc87fa5a2fb5cef93e5cf0a5d8c3fe1/?utm_source=claude_desktop",
                    "authors": "Saurav Ghosh et al.",
                    "year": 2026
                },
                {
                    "n": 104,
                    "title": "Requirements Sufficiency Gating for LLM-Assisted Automation: When Should Generation Proceed?",
                    "url": "https://consensus.app/papers/details/4fe758dee97252509b68af3252dfb8f6/?utm_source=claude_desktop",
                    "authors": "Mohammadamin Madani et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which security investment does the 2026 evidence support?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-106",
            "claim": "Security guidance that is specific to the task and says how to avoid the weakness reduces vulnerabilities substantially, where a generic security reminder does not",
            "grade": "moderate",
            "boundary": "Task-specific CWE mitigation guidance cut security findings by 57.6 percent, and by 94.5 percent on LLMSecEval, with gpt-5, claude-4.5 and gemini-2.5 (2026). The same group's CWE-labelled prompt without mitigation steps gave no significant gain (agent_specs-105). Directive hints that explain how the weakness arises in this task and how to avoid it beat less directive ones on proprietary and open models (2025). Task-specific CWE and CodeQL guidelines matched self-critique at fewer tokens (2025), and CWE-matched guidelines cut vulnerabilities by at least 14 percent without breaking business logic on 7 LLMs (2025). Each method is author-built against its own baselines",
            "role": "key",
            "sources": [
                {
                    "n": 138,
                    "title": "Enhancing Reliability in LLM-Based Secure Code Generation",
                    "url": "https://consensus.app/papers/details/da61ea73084c5617a6886ec7dfe924d6/?utm_source=claude_desktop",
                    "authors": "Mohammed F. Kharma et al.",
                    "year": 2026
                },
                {
                    "n": 139,
                    "title": "Guiding AI to Fix Its Own Flaws: An Empirical Study on LLM-Driven Secure Code Generation",
                    "url": "https://consensus.app/papers/details/882d7fb05d485c67bdddd6dd239230ea/?utm_source=claude_desktop",
                    "authors": "Hao Yan et al.",
                    "year": 2025
                },
                {
                    "n": 140,
                    "title": "Retrieve, Refine, or Both? Using Task-Specific Guidelines for Secure Python Code Generation",
                    "url": "https://consensus.app/papers/details/3d1091c6c64f5b818e7b9fabd42fbda1/?utm_source=claude_desktop",
                    "authors": "Catherine Tony et al.",
                    "year": 2025
                },
                {
                    "n": 141,
                    "title": "Towards Secure Code Generation With LLMs: A Study on Common Weakness Enumeration",
                    "url": "https://consensus.app/papers/details/4cf33e15737c56df9b9647e472bf96d3/?utm_source=claude_desktop",
                    "authors": "Jian-Guo Zhao et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which spec granularity suited human developers best?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-02",
            "claim": "Of four specification granularities, line, function, module and project, the module level gave the best balance of code quality, stability and token use",
            "grade": "moderate",
            "boundary": "The same 2026 study as `-01`. Coarser levels gave higher quality, and the module level was also the most usable for human developers",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "From Vibe to Spec: An Empirical Study to Demystify Specifications in Code Generation",
                    "url": "https://consensus.app/papers/details/cbc86cb97d41518fbfad35e7ed264902/?utm_source=claude_desktop",
                    "authors": "Rui-Rui He et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which spec rule is the agent more likely to break?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-127",
            "claim": "Whether an agent obeys a stated engineering constraint depends on the constraint, not on how it is encoded: constraints that oppose the model's defaults failed 10 to 100 percent of the time, while conventional constraints reached 99 percent compliance or more",
            "grade": "moderate",
            "boundary": "11 models, 16 tasks, more than 830 invocations, 2026 preprint. Compact constraint headers cut the constraint tokens by about 71 percent with no significant change in compliance (Cliff's delta below 0.01). Model self-assessments overstated compliance against rule-based scoring. Seam: `agentic_coding-39` keys enforcement in the environment. This row keys which constraints a written spec can carry alone",
            "role": "key",
            "sources": [
                {
                    "n": 164,
                    "title": "Compact Constraint Encoding for LLM Code Generation: An Empirical Study of Token Economics and Constraint Compliance",
                    "url": "https://consensus.app/papers/details/fa6b5743b6345ad7a6f8547c3056da57/?utm_source=claude_desktop",
                    "authors": "Han-Zhang Tang",
                    "year": 2026
                }
            ]
        }
    ],
    "Which standard-based tasks pulled agent success down most sharply?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-47",
            "claim": "Given an authoritative standard and a fixed API scaffold, frontier agents built systems of 1,000 to 10,000 lines, but success fell sharply on the most specification-intensive tasks",
            "grade": "moderate",
            "boundary": "gpt-5.3-codex solved 19 of 22 and claude-opus-4.6 15 of 22 MoonBit tasks, 2026. Code reading, not writing, became the bottleneck as codebases grew",
            "role": "key",
            "sources": [
                {
                    "n": 47,
                    "title": "SWE-AGI: Benchmarking Specification-Driven Software Construction with MoonBit in the Era of Autonomous Agents",
                    "url": "https://consensus.app/papers/details/ece19869b8205273a97ebc764375f839/?utm_source=claude_desktop",
                    "authors": "Zhirui Zhang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which status limits that prose finding?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-116",
            "claim": "Given a formal specification, adding a natural-language description of the same task did not significantly improve verified code generation",
            "grade": "moderate",
            "boundary": "Off-the-shelf LLMs, not named in the abstract, on 12,504 formal specifications in Dafny, Verus/Rust and Lean, 2025. Success depended mostly on the language: 82 percent in Dafny, 44 percent in Verus, 27 percent in Lean. One benchmark, preprint",
            "role": "key",
            "sources": [
                {
                    "n": 152,
                    "title": "A benchmark for vericoding: formally verified program synthesis",
                    "url": "https://consensus.app/papers/details/4646a4fc79985a5b93c82c9cb08dafdb/?utm_source=claude_desktop",
                    "authors": "Sergiu Bursuc et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which story checker suffices on its own?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-66",
            "claim": "On individual user stories, an LLM checker out-recalls a rule-based checker but raises more false positives, so neither suffices alone",
            "grade": "moderate",
            "boundary": "GPT-5-mini recall 0.81 against AQUSA's best precision 0.61 on 182 industrial stories, with GPT-5 hallucinating and GPT-4 under-detecting (2026); DeepSeek recall 0.87 against AQUSA precision 0.87 on 15 stories (2025); LLM feedback on elicitation interview scripts was broad but over-inclusive against human reviewers (2026)",
            "role": "key",
            "sources": [
                {
                    "n": 69,
                    "title": "Evaluating the Quality of User Stories: An Extended Comparative Study of Multiple LLMs and Rule-Based Tools",
                    "url": "https://consensus.app/papers/details/1980fd842f3b517ebd00e88a392ce97f/?utm_source=claude_desktop",
                    "authors": "Izabella Silva et al.",
                    "year": 2026
                },
                {
                    "n": 70,
                    "title": "Evaluating the Quality of User Stories: A Comparative Study of Large Language Models and Rule-Based Tool",
                    "url": "https://consensus.app/papers/details/a8d8a2b662f5548ca379056936dc2d86/?utm_source=claude_desktop",
                    "authors": "M. Perkusich et al.",
                    "year": 2025
                },
                {
                    "n": 71,
                    "title": "Debugging Requirements Interview Scripts: A Framework for Quality Assessment",
                    "url": "https://consensus.app/papers/details/12e4b990c6745fcd9b4b7f791aca046f/?utm_source=claude_desktop",
                    "authors": "Aref El-Maarawi Tefur et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which underspecification harm does the failed-run count miss?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-16",
            "claim": "Underspecification makes agents guess rather than fail: 55.8 to 67.8 percent of runs on underspecified DevOps instructions crossed at least one action boundary, and an unclear target degraded action quality sharply",
            "grade": "moderate",
            "boundary": "Claude Code, Codex and OpenCode, five configurations, 2,208 prompt variants, 2026. `agentic_coding-36` keeps unsafe actions in risky scenarios generally",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "Coding Agents Are Guessing: Measuring Action-Boundary Violations in Underspecified DevOps Instructions",
                    "url": "https://consensus.app/papers/details/1fdc7902d68e5b06b4922820d3d9a2ba/?utm_source=claude_desktop",
                    "authors": "Zimo Ji et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agent_specs",
            "claimId": "agent_specs-22",
            "claim": "A gap in the specification shows up as a visible error, so a run that completes cleanly met the intent",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: 2026 agents on underspecified DevOps and data-science tasks made silent, plausible commitments and produced clean, executable work on the wrong target. Silent semantic failure was most of GPT-5's and Llama 4's failing runs on SWE-bench Verified in 2026, with a plausible patch submitted on every run",
            "role": "distractor",
            "sources": [
                {
                    "n": 17,
                    "title": "Coding Agents Are Guessing: Measuring Action-Boundary Violations in Underspecified DevOps Instructions",
                    "url": "https://consensus.app/papers/details/1fdc7902d68e5b06b4922820d3d9a2ba/?utm_source=claude_desktop",
                    "authors": "Zimo Ji et al.",
                    "year": 2026
                },
                {
                    "n": 19,
                    "title": "Ambig-DS: A Benchmark for Task-Framing Ambiguity in Data-Science Agents",
                    "url": "https://consensus.app/papers/details/6af2e43ff76e5f90a7b1702bca0fb0c5/?utm_source=claude_desktop",
                    "authors": "Josefa Lia Stoisser et al.",
                    "year": 2026
                },
                {
                    "n": 118,
                    "title": "Confident and Wrong: Silent Semantic Failures in Coding Agents",
                    "url": "https://consensus.app/papers/details/ac7e6e0c65a95918b34a54c3397949cb/?utm_source=claude_desktop",
                    "authors": "Aman Mehta",
                    "year": 2026
                },
                {
                    "n": 119,
                    "title": "AI-Assisted Programming in Practice Conceptual Foundations and Data-Informed Observations",
                    "url": "https://consensus.app/papers/details/dc3bb6c5b50c5e418d06bdbb11bd4503/?utm_source=claude_desktop",
                    "authors": "Besik Tabatadze",
                    "year": 2026
                }
            ]
        }
    ],
    "Which user story risk does the evidence flag?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-61",
            "claim": "LLM-written user stories match human-written ones on coverage and style, but they are less diverse, less often independent and unique, and meet the acceptance quality criteria less often, whatever the model's size",
            "grade": "moderate",
            "boundary": "10 LLMs against domain experts and students emulating customer interviews (2025, TSE), and GPT-3.5 Turbo, Gemini 2.0 Flash and Mistral 7B on 1,000+ app reviews (2026). In the second study LLM stories matched or beat humans on fluency and format",
            "role": "key",
            "sources": [
                {
                    "n": 59,
                    "title": "Can LLMs Generate User Stories and Assess Their Quality?",
                    "url": "https://consensus.app/papers/details/0517f1ab6b295e20b88951bd18e7b1d6/?utm_source=claude_desktop",
                    "authors": "G. Quattrocchi et al.",
                    "year": 2025
                },
                {
                    "n": 60,
                    "title": "From Reviews to Requirements: Can LLMs Generate Human-Like User Stories?",
                    "url": "https://consensus.app/papers/details/714ec1001734529b988bf0780c60957e/?utm_source=claude_desktop",
                    "authors": "Shadman Sakib et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which variant did the Gherkin pilot report as better?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-119",
            "claim": "Coding agents given Gherkin scenarios with embedded JSON implemented simple API scenarios but failed on complex business logic, and the generated APIs carried security vulnerabilities and code-quality issues",
            "grade": "moderate",
            "boundary": "Pilot study: GPT-5, Claude Sonnet 4.5, Gemini 2.5 Pro and Grok Code Fast 1 on Java APIs, 2026. Two variants, agent-written tests or a human test suite given up front. The abstract does not compare the two variants",
            "role": "key",
            "sources": [
                {
                    "n": 155,
                    "title": "Evaluating the Effectiveness of LLM Agents Generating API Implementations from Gherkin Scenarios: A Pilot Study",
                    "url": "https://consensus.app/papers/details/261cb859b67e5adeaaed8da374c35834/?utm_source=claude_desktop",
                    "authors": "Miłosz Mertka et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which wiki choice carries less risk for the agent?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-52",
            "claim": "A wrong document hurts more than a missing one: incorrect documentation greatly hindered a model's understanding of code, while incomplete or missing documentation had no significant effect",
            "grade": "moderate",
            "boundary": "2024 study, abstract names no model; consistent with a 2026 study where outdated comments misled generation rather than only degrading it. Code-understanding and completion tasks, not full agent runs",
            "role": "key",
            "sources": [
                {
                    "n": 49,
                    "title": "Testing the Effect of Code Documentation on Large Language Model Code Understanding",
                    "url": "https://consensus.app/papers/details/88c8f1393c6b5811ada26b0891192b1b/?utm_source=claude_desktop",
                    "authors": "William Macke et al.",
                    "year": 2024
                },
                {
                    "n": 50,
                    "title": "When Comments Mislead: An Empirical Study of Outdated Comments in LLM-Based Code Completion",
                    "url": "https://consensus.app/papers/details/25fa5c7f0fca5a0cae12124e0be61ff5/?utm_source=claude_desktop",
                    "authors": "Zhi-Kun Xia et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which wording reliably gets questions only when needed?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-18",
            "claim": "Agents cannot reliably judge when to ask: permissive instructions make them over-ask on clear tasks, and conservative instructions make them silently default on ambiguous ones",
            "grade": "moderate",
            "boundary": "Five agents on 112 data-science tasks, and frontier models on SWE and text-to-SQL blockers, both 2026. In a 2026 collaborative task, models showed both over-clarification and question-averse guessing, and prompting alone left 2026 instruction-tuned models asking on every query or asking vague questions",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "Ambig-DS: A Benchmark for Task-Framing Ambiguity in Data-Science Agents",
                    "url": "https://consensus.app/papers/details/6af2e43ff76e5f90a7b1702bca0fb0c5/?utm_source=claude_desktop",
                    "authors": "Josefa Lia Stoisser et al.",
                    "year": 2026
                },
                {
                    "n": 13,
                    "title": "HiL-Bench (Human-in-Loop Benchmark): Do Agents Know When to Ask for Help?",
                    "url": "https://consensus.app/papers/details/8a8ffd42b1515530a0e0ceb77176958b/?utm_source=claude_desktop",
                    "authors": "T. Trinh et al.",
                    "year": 2026
                },
                {
                    "n": 110,
                    "title": "When Contextual Inference Fails: Cancelability in Interactive Instruction Following",
                    "url": "https://consensus.app/papers/details/39137605e48254e3ab8f5560121a3e11/?utm_source=claude_desktop",
                    "authors": "N. Bila et al.",
                    "year": 2026
                },
                {
                    "n": 112,
                    "title": "When and How Should an Agent Clarify? CIGAsk: Teaching LLMs to Clarify via Counterfactual Information Gain",
                    "url": "https://consensus.app/papers/details/330370f807ea5b6bafaab506372861bf/?utm_source=claude_desktop",
                    "authors": "Yunxiang Li et al.",
                    "year": null
                }
            ]
        }
    ],
    "Which work do these multi-level planning gains cover?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-98",
            "claim": "For generation of a whole repository, an explicit multi-level plan beats free-form planning and unplanned agents. The plan goes from capabilities to files to functions, as a graph or an architecture tree. The gains are large: plus 27.3 points of coverage and 35.8 points of test accuracy over Claude Code, and about ten times the passed tests of baselines",
            "grade": "strong",
            "boundary": "Four independent groups: RPG/ZeroRepo against Claude Code (2025), ProjectGen with a semantic architecture tree, 57 percent over baselines on DevBench (2025), Repo0 with GPT-5 mini and DeepSeek V3.2, up to 20.08 coverage and 29.74 pass-rate points over RPG (2026), and CodeSpec with DeepSeek-V4-Pro above Claude Code on FeatureBench (2026). Each one is an author-built framework against baselines, the same caveat as `agent_specs-09`. Seam: `agent_specs-30` keeps edits to an existing repository",
            "role": "key",
            "sources": [
                {
                    "n": 123,
                    "title": "RPG: A Repository Planning Graph for Unified and Scalable Codebase Generation",
                    "url": "https://consensus.app/papers/details/83f128fba6745414a95b80b9a81481a8/?utm_source=claude_desktop",
                    "authors": "Jane Luo et al.",
                    "year": 2025
                },
                {
                    "n": 124,
                    "title": "Towards Realistic Project-Level Code Generation via Multi-Agent Collaboration and Semantic Architecture Modeling",
                    "url": "https://consensus.app/papers/details/db7431cd88be5fd38178fcd26976e522/?utm_source=claude_desktop",
                    "authors": "Qianhui Zhao et al.",
                    "year": 2025
                },
                {
                    "n": 125,
                    "title": "Repo0: Design-Driven Zero-to-All Code Generation",
                    "url": "https://consensus.app/papers/details/d907802120a952fa82cec4cb6f30c002/?utm_source=claude_desktop",
                    "authors": "Si-Lin Chen et al.",
                    "year": 2026
                },
                {
                    "n": 126,
                    "title": "CodeSpec: Dual Executable Specifications for Agentic Long-Horizon Feature Development",
                    "url": "https://consensus.app/papers/details/70acc5a6e4d25624abac714608982052/?utm_source=claude_desktop",
                    "authors": "Peiding Wang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Who scored quality in that repository probing study?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-11",
            "claim": "Adding read-only repository probing to each phase of a spec-driven pipeline (specify, plan, tasks, implement) gave a small gain: 0.15 on a 1 to 5 judged quality score, 3.0 percent of the scale",
            "grade": "moderate",
            "boundary": "128 runs over 32 features in five repositories, plus a 1.7 point gain on SWE-bench Lite, 2026. The abstract does not name the model. Quality was scored by an LLM judge",
            "role": "key",
            "sources": [
                {
                    "n": 9,
                    "title": "Spec Kit Agents: Context-Grounded Agentic Workflows",
                    "url": "https://consensus.app/papers/details/76567bef126c5e18a969b78834c1b87d/?utm_source=claude_desktop",
                    "authors": "P. Taghavi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Why can formalization agreement not clear a requirement?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-77",
            "claim": "Disagreement between independent formalizations of one requirement is a usable ambiguity signal: requirements with several readings produced formalizations that an SMT solver proved inequivalent",
            "grade": "moderate",
            "boundary": "Medical-device (hemodialysis) safety requirements, 2026, model not named in the abstract. In the same study, concrete SMT counterexamples raised verified accuracy from 55.4 to 98.5 percent. One study. Disagreement is a one-way signal: 2026 code models often collapse onto one wrong reading, so agreement between samples does not show that a requirement is clear",
            "role": "key",
            "sources": [
                {
                    "n": 93,
                    "title": "Neurosymbolic Auditing of Natural-Language Software Requirements",
                    "url": "https://consensus.app/papers/details/e5179e8e81035eb19930d9794c0ec833/?utm_source=claude_desktop",
                    "authors": "Bethel Hall et al.",
                    "year": 2026
                },
                {
                    "n": 102,
                    "title": "Underspecification does not imply Incoherence: The Risks of Semantic Collapse in Coding Models",
                    "url": "https://consensus.app/papers/details/7a9ef389f18f581c97a8cd19101b714c/?utm_source=claude_desktop",
                    "authors": "Cedric Richter et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Why can the copied plan template backfire?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-97",
            "claim": "More plan steps are not better. Extra task-relevant phases inserted early in the plan can lower performance, mainly when they do not match the model's own problem-solving strategy",
            "grade": "moderate",
            "boundary": "The same 2026 study as agent_specs-96. The abstract gives the direction, not the size. The effect depends on the model",
            "role": "key",
            "sources": [
                {
                    "n": 122,
                    "title": "From Plan to Action: How Well Do Agents Follow the Plan?",
                    "url": "https://consensus.app/papers/details/480e6527b97c5aa5b7345237943a9db0/?utm_source=claude_desktop",
                    "authors": "Shu-Yang Liu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Why did generated tests miss the incomplete fixes?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-115",
            "claim": "Strengthening a weak acceptance suite with generated tests prevents one kind of overfitting and not the other: it cut patches that broke existing behavior, but it barely helped against incomplete fixes, because generated tests have no oracle for the missing behavior",
            "grade": "moderate",
            "boundary": "UnsatGuided with the Nopol synthesis repair tool on 224 Defects4J bugs, 2018. Pre-LLM repair. The oracle problem it names applies to any generated test. Seam: `agentic_coding-03` keeps the share of test-passing agent patches that are wrong",
            "role": "key",
            "sources": [
                {
                    "n": 151,
                    "title": "Alleviating patch overfitting with automatic test generation: a study of feasibility and effectiveness for the Nopol repair system",
                    "url": "https://consensus.app/papers/details/8a90ad75c40e5370b63dc84edd5a2aca/?utm_source=claude_desktop",
                    "authors": "Zhongxing Yu et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "Why did LiveCodeBench absorb the removed details?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-82",
            "claim": "A task description with redundancy absorbs a gap: the same under-specification mutations that hurt HumanEval had a near-zero net effect on LiveCodeBench, because constraints, examples and I/O conventions restated what was removed",
            "grade": "moderate",
            "boundary": "10 models, 2026, with a second 2026 study from the same group that found LiveCodeBench more resilient to defects. Not independent. Some removals even raised correctness by breaking misleading cues. `prompting` keeps prompt wording; this row keys redundancy against a gap",
            "role": "key",
            "sources": [
                {
                    "n": 103,
                    "title": "When Prompt Under-Specification Improves Code Correctness: An Exploratory Study of Prompt Wording and Structure Effects on LLM-Based Code Generation",
                    "url": "https://consensus.app/papers/details/8a23dfc699595aaa90e3ab30cf59127f/?utm_source=claude_desktop",
                    "authors": "Amal Akli et al.",
                    "year": 2026
                },
                {
                    "n": 100,
                    "title": "Defective Task Descriptions in LLM-Based Code Generation: Detection and Analysis",
                    "url": "https://consensus.app/papers/details/e1deb8fdedfe54c69ae2c61334463b8b/?utm_source=claude_desktop",
                    "authors": "Amal Akli et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Why did post-code tests catch fewer faults?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-38",
            "claim": "Tests written independently of the code catch more faults: tests generated after faulty code detected 14 percent of faults, against 25 percent when generated independently",
            "grade": "moderate",
            "boundary": "One 2026 study across tasks and agentic workflows. The abstract does not name the models. Faults in the code were replicated in its tests",
            "role": "key",
            "sources": [
                {
                    "n": 38,
                    "title": "On the risk of coding before testing: An empirical study on LLM-based test generation workflow",
                    "url": "https://consensus.app/papers/details/cb7075d56dc05da3817041e998e75762/?utm_source=claude_desktop",
                    "authors": "Michael Konstantinou et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Why do the LiveCodeBench studies not count as independent?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-82",
            "claim": "A task description with redundancy absorbs a gap: the same under-specification mutations that hurt HumanEval had a near-zero net effect on LiveCodeBench, because constraints, examples and I/O conventions restated what was removed",
            "grade": "moderate",
            "boundary": "10 models, 2026, with a second 2026 study from the same group that found LiveCodeBench more resilient to defects. Not independent. Some removals even raised correctness by breaking misleading cues. `prompting` keeps prompt wording; this row keys redundancy against a gap",
            "role": "key",
            "sources": [
                {
                    "n": 103,
                    "title": "When Prompt Under-Specification Improves Code Correctness: An Exploratory Study of Prompt Wording and Structure Effects on LLM-Based Code Generation",
                    "url": "https://consensus.app/papers/details/8a23dfc699595aaa90e3ab30cf59127f/?utm_source=claude_desktop",
                    "authors": "Amal Akli et al.",
                    "year": 2026
                },
                {
                    "n": 100,
                    "title": "Defective Task Descriptions in LLM-Based Code Generation: Detection and Analysis",
                    "url": "https://consensus.app/papers/details/e1deb8fdedfe54c69ae2c61334463b8b/?utm_source=claude_desktop",
                    "authors": "Amal Akli et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Why does that low rationale precision overstate the problem?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-78",
            "claim": "LLM-written design rationale for an architecture decision covers most of what experts argue, recall 0.63 to 0.72, but most of what it says is not in the expert rationale, precision about 0.27; most of those extra arguments were helpful and 1.6 to 3.2 percent were misleading",
            "grade": "moderate",
            "boundary": "Five LLMs with zero-shot, chain-of-thought and agent strategies on 100 Stack Overflow and GitHub architecture problems, 2025. Expert rationale as ground truth",
            "role": "key",
            "sources": [
                {
                    "n": 94,
                    "title": "Using LLMs in Generating Design Rationale for Software Architecture Decisions",
                    "url": "https://consensus.app/papers/details/bf16e02639d2583e84ad188e1d6d284b/?utm_source=claude_desktop",
                    "authors": "Xi-Yu Zhou et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Why does the about-half review finding grade strong?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-64",
            "claim": "An off-the-shelf LLM reviewing a requirements document finds about half of the issues that expert reviewers find",
            "grade": "strong",
            "boundary": "Four independent studies: the best of ten OpenAI and Anthropic models across five generations found a median 47 percent of expert-identified issues with 11 percent false flags (2026); ChatGPT and Gemini reached half the effectiveness of human document review (2025); GPT-4-Turbo reported few deficits that rarely matched the sample solution in a replicated inspection experiment (2024); zero-shot GPT-4 on an industrial SRS reached precision 0.39 on ambiguity and 0.43 on inconsistency (2024)",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "Two Truths and A Lie? Benchmarking Off-the-Shelf LLMs for Requirements Quality Assessment: Performance, False Alarms, and Misses",
                    "url": "https://consensus.app/papers/details/eadd965cdffd561c8e6a7f654a4c2438/?utm_source=claude_desktop",
                    "authors": "J. Shefa et al.",
                    "year": 2026
                },
                {
                    "n": 66,
                    "title": "Generative AI Efficiency and Effectiveness in Software Project Documentation Review Process",
                    "url": "https://consensus.app/papers/details/ffd4829f1b3b5b2fa3c18fcdfec63285/?utm_source=claude_desktop",
                    "authors": "Kadir Alpaslan Demir et al.",
                    "year": 2025
                },
                {
                    "n": 67,
                    "title": "Can Large Language Models (LLMs) Compete with Human Requirements Reviewers? - Replication of an Inspection Experiment on Requirements Documents",
                    "url": "https://consensus.app/papers/details/933896a025265eada12aaab82c053cac/?utm_source=claude_desktop",
                    "authors": "Daniel Seifert et al.",
                    "year": 2024
                },
                {
                    "n": 68,
                    "title": "Can GPT-4 Aid in Detecting Ambiguities, Inconsistencies, and Incompleteness in Requirements Analysis? A Comprehensive Case Study",
                    "url": "https://consensus.app/papers/details/d8c635d20c7d5f0aa78b7fc77c08194d/?utm_source=claude_desktop",
                    "authors": "Taslim Mahbub et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "agent_specs",
            "claimId": "agent_specs-80",
            "claim": "An off-the-shelf LLM can take over the quality review of a requirements document",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: a 2026 benchmark names the expectation that LLMs can absorb requirement quality assessment and finds the best of ten models caught 47 percent of expert issues; a 2024 review documents renewed enthusiasm for LLMs in RE and scrutinizes it. See agent_specs-64",
            "role": "distractor",
            "sources": [
                {
                    "n": 65,
                    "title": "Two Truths and A Lie? Benchmarking Off-the-Shelf LLMs for Requirements Quality Assessment: Performance, False Alarms, and Misses",
                    "url": "https://consensus.app/papers/details/eadd965cdffd561c8e6a7f654a4c2438/?utm_source=claude_desktop",
                    "authors": "J. Shefa et al.",
                    "year": 2026
                },
                {
                    "n": 96,
                    "title": "Challenges in applying large language models to requirements engineering tasks",
                    "url": "https://consensus.app/papers/details/8d04d7637dde52bd8e74400ef94ca689/?utm_source=claude_desktop",
                    "authors": "J. Norheim et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Why does the ground-truth gain overstate developer plans?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-94",
            "claim": "A plan taken from the real solution beats the plan that the model writes for itself. Ground-truth plans raised Pass@1 by more than 50 and 30 percent relative on HumanEval and MBPP, against about 25 percent for self-planning. Ground-truth requirement and plan artifacts added about 18 points absolute on new-feature tasks",
            "grade": "moderate",
            "boundary": "code-davinci-002, 2023 (full text of ledger [27]), and seven unnamed LLMs on NFEI, real merged feature PRs, 2026. The ground-truth plans come from reference solutions, so they are an upper bound and not a developer who writes a plan without the solution. With the ground-truth artifacts, feature performance still stayed low. Seam: `agentic_coding-47` keeps human plan injection during the run",
            "role": "key",
            "sources": [
                {
                    "n": 27,
                    "title": "Self-Planning Code Generation with Large Language Models",
                    "url": "https://consensus.app/papers/details/2f5467803cbc50f0a83ff5c42e3d573c/?utm_source=claude_desktop",
                    "authors": "Xue Jiang et al.",
                    "year": 2023
                },
                {
                    "n": 121,
                    "title": "Revisiting LLMs on New Feature Implementation in Real-World Software Development Practices",
                    "url": "https://consensus.app/papers/details/4cfa2a1e8b2b57d393cccee46f6599bc/?utm_source=claude_desktop",
                    "authors": "J. Li et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Why is ask rate a poor clarification metric?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-18",
            "claim": "Agents cannot reliably judge when to ask: permissive instructions make them over-ask on clear tasks, and conservative instructions make them silently default on ambiguous ones",
            "grade": "moderate",
            "boundary": "Five agents on 112 data-science tasks, and frontier models on SWE and text-to-SQL blockers, both 2026. In a 2026 collaborative task, models showed both over-clarification and question-averse guessing, and prompting alone left 2026 instruction-tuned models asking on every query or asking vague questions",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "Ambig-DS: A Benchmark for Task-Framing Ambiguity in Data-Science Agents",
                    "url": "https://consensus.app/papers/details/6af2e43ff76e5f90a7b1702bca0fb0c5/?utm_source=claude_desktop",
                    "authors": "Josefa Lia Stoisser et al.",
                    "year": 2026
                },
                {
                    "n": 13,
                    "title": "HiL-Bench (Human-in-Loop Benchmark): Do Agents Know When to Ask for Help?",
                    "url": "https://consensus.app/papers/details/8a8ffd42b1515530a0e0ceb77176958b/?utm_source=claude_desktop",
                    "authors": "T. Trinh et al.",
                    "year": 2026
                },
                {
                    "n": 110,
                    "title": "When Contextual Inference Fails: Cancelability in Interactive Instruction Following",
                    "url": "https://consensus.app/papers/details/39137605e48254e3ab8f5560121a3e11/?utm_source=claude_desktop",
                    "authors": "N. Bila et al.",
                    "year": 2026
                },
                {
                    "n": 112,
                    "title": "When and How Should an Agent Clarify? CIGAsk: Teaching LLMs to Clarify via Counterfactual Information Gain",
                    "url": "https://consensus.app/papers/details/330370f807ea5b6bafaab506372861bf/?utm_source=claude_desktop",
                    "authors": "Yunxiang Li et al.",
                    "year": null
                }
            ]
        }
    ],
    "Why is the claim graded strong despite varied sizes?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-09",
            "claim": "Rewriting an underspecified issue into a structured, information-rich problem statement before the run raises the share of issues an agent resolves",
            "grade": "strong",
            "boundary": "Four independent 2025 and 2026 studies: plus 20 percent on SWE-bench Verified from pre-exploration, plus 17.40 and 13.17 percent from requirement-driven agents, and plus 4.09 points from repaired descriptions with GPT-4o and DeepSeek-V3. Each is an author-built tool against a default baseline",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "CodeScout: Contextual Problem Statement Enhancement for Software Agents",
                    "url": "https://consensus.app/papers/details/2b86ed71100b5928904d23224866d106/?utm_source=claude_desktop",
                    "authors": "Manan Suri et al.",
                    "year": 2026
                },
                {
                    "n": 6,
                    "title": "REAgent: Requirement-Driven LLM Agents for Software Issue Resolution",
                    "url": "https://consensus.app/papers/details/0a772220aff85ae3be3ffa596a5efe62/?utm_source=claude_desktop",
                    "authors": "Shiqing Kuang et al.",
                    "year": 2026
                },
                {
                    "n": 7,
                    "title": "WiseSpec: Requirements-Driven Agents for Code Generation",
                    "url": "https://consensus.app/papers/details/735043edfdb157a6a34bda866a1df9f5/?utm_source=claude_desktop",
                    "authors": "Zhao Tian",
                    "year": 2026
                },
                {
                    "n": 8,
                    "title": "Automated Repair of Ambiguous Problem Descriptions for LLM-Based Code Generation",
                    "url": "https://consensus.app/papers/details/5953baf3f03a57e0a46137728f7d4123/?utm_source=claude_desktop",
                    "authors": "Hao-Xiang Jia et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Why should you hold that WebApp1K finding loosely?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-113",
            "claim": "When the test suite is the whole specification, instruction following and in-context learning predict success more than general coding skill, and the main failure is instruction loss in long test-only prompts",
            "grade": "moderate",
            "boundary": "19 frontier models on WebApp1K, 1,000 web-app tasks across 20 domains, 2025. One benchmark, one author. Seam: `prompting-30` keeps test cases added to a natural-language prompt; here the tests replace the prose",
            "role": "key",
            "sources": [
                {
                    "n": 149,
                    "title": "Tests as Prompt: A Test-Driven-Development Benchmark for LLM Code Generation",
                    "url": "https://consensus.app/papers/details/5549053e84aa5faeafe025510ab8bb8b/?utm_source=claude_desktop",
                    "authors": "Yi Cui",
                    "year": 2025
                }
            ]
        }
    ],
    "With how many coding agents did it beat baselines?": [
        {
            "area": "agent_specs",
            "claimId": "agent_specs-86",
            "claim": "The clarifying questions worth asking are task-level questions whose answers change the program's behavior; questions about details the agent can recover from the codebase add little",
            "grade": "moderate",
            "boundary": "Ambig-SWE conclusions on 2025 proprietary and open models. CONTRA (2026) kept only questions whose two plausible answers gave programs with different behavior, and beat the best baseline by 13.88 F1 points with all four coding agents, and Claude Code and OpenHands on clarification recall and F1",
            "role": "key",
            "sources": [
                {
                    "n": 98,
                    "title": "CONTRA: Discovering and Qualifying Behavior-Changing Questions for Selective Clarification in LLM Code Generation",
                    "url": "https://consensus.app/papers/details/3f8d8a2b6601518db727e3b244414fc7/?utm_source=claude_desktop",
                    "authors": "Zheng Fang et al.",
                    "year": 2026
                }
            ]
        }
    ],
};
