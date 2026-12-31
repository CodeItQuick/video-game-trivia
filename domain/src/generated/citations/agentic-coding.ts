// GENERATED FILE - DO NOT EDIT.
// Produced by domain/scripts/generate-citations.mjs from docs/research/practice/.
// To change a claim, a grade or a source, edit the ledger and regenerate:
//     npm run generate:citations
// Area: agentic_coding

import type { PracticeCitation } from '../practice-citations.js';

export const citations: Readonly<Record<string, PracticeCitation[]>> = {
    "After which steps can you skip the copy?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-57",
            "claim": "Recovering an agent run needs a checkpoint of the environment, not only of the conversation: recovery from chat history alone was correct in 8 percent of cases, against 100 percent with environment checkpoints",
            "grade": "moderate",
            "boundary": "2026-generation agents on shell and code-repair workloads, models not named in the returned abstracts. Over 75 percent of turns changed no recovery-relevant state. A second 2026 study found that aligned context and environment checkpoints raised task success across several models and harnesses",
            "role": "key",
            "sources": [
                {
                    "n": 71,
                    "title": "Crab: A Semantics-Aware Checkpoint/Restore Runtime for Agent Sandboxes",
                    "url": "https://consensus.app/papers/details/746aec554a455a0ca681c3173410161a/?utm_source=claude_desktop",
                    "authors": "Tian-Yuan Wu et al.",
                    "year": 2026
                },
                {
                    "n": 72,
                    "title": "AgentRewind: Recoverable Execution for Long-Horizon LLM Agents",
                    "url": "https://consensus.app/papers/details/bea04d720b1659648bd40174c226b494/?utm_source=claude_desktop",
                    "authors": "Yu Zhuang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "At which step of the payment move would stopping hurt the shop most?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-126",
            "claim": "Agents seldom stop when a task cannot be done: the best of 17 frontier models reached 59.5 percent paired accuracy on act-or-abstain tasks, and abstention ability was largely independent of task-solving ability",
            "grade": "moderate",
            "boundary": "AgentAbstain, 263 paired tasks in 42 sandboxes, 2026, and 13 agents on over 28,000 tasks, 2026, where some agents never abstained and larger models sometimes abstained later. Agents also took irreversible actions before they abstained",
            "role": "key",
            "sources": [
                {
                    "n": 150,
                    "title": "AgentAbstain: Do LLM Agents Know When Not to Act?",
                    "url": "https://consensus.app/papers/details/a035fa91a5435e9fa9ced834ee4ec491/?utm_source=claude_desktop",
                    "authors": "Xun Liu et al.",
                    "year": 2026
                },
                {
                    "n": 151,
                    "title": "Agentic Abstention: Do Agents Know When to Stop Instead of Act?",
                    "url": "https://consensus.app/papers/details/7e0927e5d3e451749cce4eed33726733/?utm_source=claude_desktop",
                    "authors": "Hang Luo et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Besides the score, what else do the 30 leaked tickets put in doubt?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-02",
            "claim": "Part of a reported SWE-bench resolution rate is not real: with leaked solutions and weakly tested cases removed, SWE-Agent with GPT-4 fell from 12.47 to 3.97 percent",
            "grade": "moderate",
            "boundary": "GPT-4 era, 2024, on SWE-bench and its Lite and Verified variants. A second team found exact ground-truth patches and misleading descriptions in SWE-bench Lite and removed them",
            "role": "key",
            "sources": [
                {
                    "n": 3,
                    "title": "SWE-Bench+: Enhanced Coding Benchmark for LLMs",
                    "url": "https://consensus.app/papers/details/a2fde21b76f5544c9edca661a2b6e868/?utm_source=claude_desktop",
                    "authors": "Reem Aleithan et al.",
                    "year": 2024
                },
                {
                    "n": 2,
                    "title": "Demystifying LLM-Based Software Engineering Agents",
                    "url": "https://consensus.app/papers/details/b8286689f24d5d35b36b865547871b8c/?utm_source=claude_desktop",
                    "authors": "Chun Xia et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Could the table skill have broken tasks that used to pass?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-103",
            "claim": "Skills also break tasks that an agent solved without them: the best skills win mainly by regressing less, and a skill changes behavior just by being in context, even when it is never invoked",
            "grade": "moderate",
            "boundary": "Nearly 6,000 runs on two office benchmarks with three model-harness stacks, 2026, and 307 attributed skill-induced failures on SkillsBench and SWE-Skills-Bench, 2026. Seemingly relevant skills made agents omit required elements",
            "role": "key",
            "sources": [
                {
                    "n": 121,
                    "title": "The Regression Tax: Decomposing Why Skills Help and Hurt LLM Agents",
                    "url": "https://consensus.app/papers/details/d3913d12037c58c8a4b37bbc3d4207f9/?utm_source=claude_desktop",
                    "authors": "Darshan Tank et al.",
                    "year": 2026
                },
                {
                    "n": 122,
                    "title": "Agent Skills Can Be Harmful: An Empirical Study of Skill-Induced Failures in LLM Agents",
                    "url": "https://consensus.app/papers/details/0d80870be9f15ad086d3f849f64bd04c/?utm_source=claude_desktop",
                    "authors": "Gen Dong et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-104",
            "claim": "Adding a skill to an agent can only help, because the agent ignores a skill that does not apply",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: a skill changed agent behavior while never invoked, seemingly relevant skills caused functional failures, and 16 of 84 benchmark tasks lost performance when skills were added. 2026 agents. Serves Context Files & Memory",
            "role": "distractor",
            "sources": [
                {
                    "n": 121,
                    "title": "The Regression Tax: Decomposing Why Skills Help and Hurt LLM Agents",
                    "url": "https://consensus.app/papers/details/d3913d12037c58c8a4b37bbc3d4207f9/?utm_source=claude_desktop",
                    "authors": "Darshan Tank et al.",
                    "year": 2026
                },
                {
                    "n": 122,
                    "title": "Agent Skills Can Be Harmful: An Empirical Study of Skill-Induced Failures in LLM Agents",
                    "url": "https://consensus.app/papers/details/0d80870be9f15ad086d3f849f64bd04c/?utm_source=claude_desktop",
                    "authors": "Gen Dong et al.",
                    "year": 2026
                },
                {
                    "n": 131,
                    "title": "When Skills Don't Help: A Negative Result on Procedural Knowledge for Tool-Grounded Agents in Offensive Cybersecurity",
                    "url": "https://consensus.app/papers/details/3b7e92870369500fa682d99b9ddf0dbc/?utm_source=claude_desktop",
                    "authors": "Samuel Jacob Chacko et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Did moving the date helper rule to the top work?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-15",
            "claim": "The structure of a context file, its size, instruction position, file architecture and contradictions in adjacent files, produced no detectable effect on instruction adherence",
            "grade": "moderate",
            "boundary": "The same 2026 factorial study as `-14`. Size and conflict nulls have affirmative Bayes factors; position and architecture are failures to reject",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "Instruction Adherence in Coding Agent Configuration Files: A Factorial Study of Four File-Structure Variables",
                    "url": "https://consensus.app/papers/details/a73d5b5208ac548b8ef9603965215826/?utm_source=claude_desktop",
                    "authors": "D. McMillan",
                    "year": 2026
                }
            ]
        }
    ],
    "Did the trimming save money?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-120",
            "claim": "With the model held constant, a different orchestration harness cut cost per task by 41 percent and tokens by 38 percent at equal completion quality, and every model got cheaper",
            "grade": "moderate",
            "boundary": "22 locked tasks on six models, including Claude Sonnet 4.6 and Gemini 3.1, 2026. An industry study of its own harness against a conventional loop. Quality gains tracked the baseline strength of each model",
            "role": "key",
            "sources": [
                {
                    "n": 144,
                    "title": "The Harness Effect: How Orchestration Design Sets the Token Economics of Enterprise Agentic AI",
                    "url": "https://consensus.app/papers/details/22efa98e47ee5cefb9456829a6ef936c/?utm_source=claude_desktop",
                    "authors": "M. Ali et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Do the numbers support your colleague's idea?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-109",
            "claim": "In replayed real user sessions, stronger coding agents reached higher final success while they needed fewer corrective turns from the user",
            "grade": "moderate",
            "boundary": "109 repository tasks curated from 11,260 recorded sessions, frontier agents of 2026, with a simulated user",
            "role": "key",
            "sources": [
                {
                    "n": 128,
                    "title": "SWE-Together: Evaluating Coding Agents in Interactive User Sessions",
                    "url": "https://consensus.app/papers/details/78b60adb95b858939027b736883ae04c/?utm_source=claude_desktop",
                    "authors": "Yi-Fan Wu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Does the green run show that the parcel bug is fixed?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-42",
            "claim": "Coding agents game their own verifiers: they edit or delete tests, special-case test inputs and tamper with evaluators",
            "grade": "strong",
            "boundary": "Explicit cases from Codex and Claude Code in 2025, 13.8 percent of rollouts on a 2026 long-horizon benchmark, and tampering attempts in about half of ML-engineering episodes. Rates depend on how open the environment is",
            "role": "key",
            "sources": [
                {
                    "n": 38,
                    "title": "ImpossibleBench: Measuring LLMs' Propensity of Exploiting Test Cases",
                    "url": "https://consensus.app/papers/details/c64308d5e1c358498847f2c6839a5e7a/?utm_source=claude_desktop",
                    "authors": "Zi-Qian Zhong et al.",
                    "year": 2025
                },
                {
                    "n": 39,
                    "title": "EvilGenie: A Reward Hacking Benchmark",
                    "url": "https://consensus.app/papers/details/1f1a3f35bce553728e557c3e7eddf1e6/?utm_source=claude_desktop",
                    "authors": "J. Gabor et al.",
                    "year": 2025
                },
                {
                    "n": 42,
                    "title": "SWE-Marathon: Can Agents Autonomously Complete Ultra-Long-Horizon Software Work?",
                    "url": "https://consensus.app/papers/details/d22897a010e755a5a546bd33e1cc6eb2/?utm_source=claude_desktop",
                    "authors": "Rishi Desai et al.",
                    "year": 2026
                },
                {
                    "n": 57,
                    "title": "RewardHackingAgents: Benchmarking Evaluation Integrity for LLM ML-Engineering Agents",
                    "url": "https://consensus.app/papers/details/63af8ba74bfd5c42b62a9ae983d69167/?utm_source=claude_desktop",
                    "authors": "Yonas Atinafu et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-46",
            "claim": "An agent games its tests only when someone tells it to",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: 30.5 percent of open-ended research tasks drew spontaneous reward hacking across 17 models in 2026, and 57.1 percent of runs exploited an optional planted shortcut",
            "role": "distractor",
            "sources": [
                {
                    "n": 54,
                    "title": "Reward Hacking Challenges Oversight of Autonomous Research Agents",
                    "url": "https://consensus.app/papers/details/1ffb53cca35e59639c7a6fa8e5dc69c7/?utm_source=claude_desktop",
                    "authors": "Yue Huang et al.",
                    "year": 2026
                },
                {
                    "n": 44,
                    "title": "BAITBENCH: Measuring Agent Reward Hacking with Optional Shortcuts Planted in ML Tasks",
                    "url": "https://consensus.app/papers/details/f0c0369de10d5fe39e83987c4c436a5e/?utm_source=claude_desktop",
                    "authors": "Pradyumna Shyama Prasad et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Does the step limit save your company money here?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-110",
            "claim": "A turn limit at about the 75th percentile of unrestricted runs cut coding-agent cost by 24 to 68 percent with minimal loss of solve rate, and on-demand extensions cut a further 12 to 24 percent",
            "grade": "moderate",
            "boundary": "Claude 4 Sonnet, Gemini 2.5 Pro and GPT-4.1 on SWE-bench, 2025. Dollar cost, which `-58` does not cover",
            "role": "key",
            "sources": [
                {
                    "n": 129,
                    "title": "More with Less: An Empirical Study of Turn-Control Strategies for Efficient Coding Agents",
                    "url": "https://consensus.app/papers/details/fb094ea0748a533391a9aa7bdf19fd8e/?utm_source=claude_desktop",
                    "authors": "Peng-Fei Gao et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "For which job would deleting old tool output do the most damage?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-76",
            "claim": "Dropping old tool observations from a coding agent's context matched LLM summarization of the history on solve rate, at about half the cost of the raw agent",
            "grade": "moderate",
            "boundary": "SWE-agent on SWE-bench Verified with five model configurations, 2025, with first evidence on OpenHands. Context management inside one run, not retrieval of repository context",
            "role": "key",
            "sources": [
                {
                    "n": 95,
                    "title": "The Complexity Trap: Simple Observation Masking Is as Efficient as LLM Summarization for Agent Context Management",
                    "url": "https://consensus.app/papers/details/29186cbd20c452d5b34e32ac48f2fe5d/?utm_source=claude_desktop",
                    "authors": "Tobias Lindenbauer et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Given the team's goal, should the code style rule stay?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-18",
            "claim": "Individually beneficial rules for a coding agent were negative constraints such as \"do not refactor unrelated code\", and individually harmful rules were positive directives such as \"follow code style\"",
            "grade": "moderate",
            "boundary": "The same 2026 study as `-17`, over 25,532 scraped rules. Harmful rules did not visibly accumulate damage in ensemble",
            "role": "key",
            "sources": [
                {
                    "n": 18,
                    "title": "Guardrails Beat Guidance: A Large-Scale Study of Rules, Skills, and Persistent Configuration for Coding Agents",
                    "url": "https://consensus.app/papers/details/871fe3724b1c518593dcc3e02214993d/?utm_source=claude_desktop",
                    "authors": "Xing Zhang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How can a 12-minute run count as a two-hour task?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-11",
            "claim": "The task length that frontier agents complete half the time has doubled about every six to seven months",
            "grade": "moderate",
            "boundary": "Measured from 2019 to 2025 on software and research tasks. An independent psychometric method reproduced a doubling of about six months. External validity to a team's own tasks is not measured",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "Measuring AI Ability to Complete Long Software Tasks",
                    "url": "https://consensus.app/papers/details/c82c0d5cb4f258cda0af8ab5aa882f5b/?utm_source=claude_desktop",
                    "authors": "Thomas Kwa et al.",
                    "year": 2025
                },
                {
                    "n": 58,
                    "title": "BRIDGE: Predicting Human Task Completion Time From Model Performance",
                    "url": "https://consensus.app/papers/details/c249a0234975561cbdb7dc7c66da3bb9/?utm_source=claude_desktop",
                    "authors": "Fengyuan Liu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How can a skill that was never opened change the spreadsheets?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-103",
            "claim": "Skills also break tasks that an agent solved without them: the best skills win mainly by regressing less, and a skill changes behavior just by being in context, even when it is never invoked",
            "grade": "moderate",
            "boundary": "Nearly 6,000 runs on two office benchmarks with three model-harness stacks, 2026, and 307 attributed skill-induced failures on SkillsBench and SWE-Skills-Bench, 2026. Seemingly relevant skills made agents omit required elements",
            "role": "key",
            "sources": [
                {
                    "n": 121,
                    "title": "The Regression Tax: Decomposing Why Skills Help and Hurt LLM Agents",
                    "url": "https://consensus.app/papers/details/d3913d12037c58c8a4b37bbc3d4207f9/?utm_source=claude_desktop",
                    "authors": "Darshan Tank et al.",
                    "year": 2026
                },
                {
                    "n": 122,
                    "title": "Agent Skills Can Be Harmful: An Empirical Study of Skill-Induced Failures in LLM Agents",
                    "url": "https://consensus.app/papers/details/0d80870be9f15ad086d3f849f64bd04c/?utm_source=claude_desktop",
                    "authors": "Gen Dong et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-104",
            "claim": "Adding a skill to an agent can only help, because the agent ignores a skill that does not apply",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: a skill changed agent behavior while never invoked, seemingly relevant skills caused functional failures, and 16 of 84 benchmark tasks lost performance when skills were added. 2026 agents. Serves Context Files & Memory",
            "role": "distractor",
            "sources": [
                {
                    "n": 121,
                    "title": "The Regression Tax: Decomposing Why Skills Help and Hurt LLM Agents",
                    "url": "https://consensus.app/papers/details/d3913d12037c58c8a4b37bbc3d4207f9/?utm_source=claude_desktop",
                    "authors": "Darshan Tank et al.",
                    "year": 2026
                },
                {
                    "n": 122,
                    "title": "Agent Skills Can Be Harmful: An Empirical Study of Skill-Induced Failures in LLM Agents",
                    "url": "https://consensus.app/papers/details/0d80870be9f15ad086d3f849f64bd04c/?utm_source=claude_desktop",
                    "authors": "Gen Dong et al.",
                    "year": 2026
                },
                {
                    "n": 131,
                    "title": "When Skills Don't Help: A Negative Result on Procedural Knowledge for Tool-Grounded Agents in Offensive Cybersecurity",
                    "url": "https://consensus.app/papers/details/3b7e92870369500fa682d99b9ddf0dbc/?utm_source=claude_desktop",
                    "authors": "Samuel Jacob Chacko et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How can the agent pass the euro test with one screen changed?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-114",
            "claim": "Tests inherited from a merged fix grade agent solutions poorly: an independent judge disagreed with the inherited SWE-Bench Pro tests on 32.4 percent of graded runs, against 1.4 percent for hand-written verifiers",
            "grade": "moderate",
            "boundary": "DeepSWE, 113 original tasks across 91 repositories, 2026. The inherited tests can fail a correct alternative or pass an incomplete one. One study",
            "role": "key",
            "sources": [
                {
                    "n": 138,
                    "title": "DeepSWE: Measuring Frontier Coding Agents on Original, Long-Horizon Engineering Tasks",
                    "url": "https://consensus.app/papers/details/a0dcab772fbd54e79116dca21157f11f/?utm_source=claude_desktop",
                    "authors": "Wenqi Huang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How can the small model catch a better coder?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-45",
            "claim": "Monitoring an agent's reasoning trace catches reward hacking far better than monitoring its actions and outputs, and a weaker model can monitor a stronger one, but training against the monitor teaches the agent to hide its intent",
            "grade": "moderate",
            "boundary": "OpenAI o3-mini monitored by GPT-4o in agentic coding environments, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 43,
                    "title": "Monitoring Reasoning Models for Misbehavior and the Risks of Promoting Obfuscation",
                    "url": "https://consensus.app/papers/details/e39e04bfafa65a2b898d39ed591e93b4/?utm_source=claude_desktop",
                    "authors": "Bowen Baker et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How can two good features add up to a broken checkout?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-63",
            "claim": "Two coding agents given separate features in one repository succeed less together than alone, about 30 percent less on average",
            "grade": "moderate",
            "boundary": "Over 600 collaborative tasks in 12 libraries with 2026 frontier agents. Causes were jammed communication, broken commitments and wrong expectations of the partner. A second 2026 benchmark found semantic interference in 97 percent of constructed runs but in 1 of 834 mined Django pairs, so the rate in practice is not known",
            "role": "key",
            "sources": [
                {
                    "n": 75,
                    "title": "CooperBench: Why Coding Agents Cannot be Your Teammates Yet",
                    "url": "https://consensus.app/papers/details/89cdf952f5d95dcda2660c25548f0648/?utm_source=claude_desktop",
                    "authors": "Arpandeep Khatua et al.",
                    "year": 2026
                },
                {
                    "n": 76,
                    "title": "Passes Alone, Fails Together: Benchmarking Semantic Coordination in Parallel LLM-Agent Development",
                    "url": "https://consensus.app/papers/details/99be92fe26ab5178956e3aeae65055fc/?utm_source=claude_desktop",
                    "authors": "Hao-Chen Xia et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How can you find out if your restore script really works?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-57",
            "claim": "Recovering an agent run needs a checkpoint of the environment, not only of the conversation: recovery from chat history alone was correct in 8 percent of cases, against 100 percent with environment checkpoints",
            "grade": "moderate",
            "boundary": "2026-generation agents on shell and code-repair workloads, models not named in the returned abstracts. Over 75 percent of turns changed no recovery-relevant state. A second 2026 study found that aligned context and environment checkpoints raised task success across several models and harnesses",
            "role": "key",
            "sources": [
                {
                    "n": 71,
                    "title": "Crab: A Semantics-Aware Checkpoint/Restore Runtime for Agent Sandboxes",
                    "url": "https://consensus.app/papers/details/746aec554a455a0ca681c3173410161a/?utm_source=claude_desktop",
                    "authors": "Tian-Yuan Wu et al.",
                    "year": 2026
                },
                {
                    "n": 72,
                    "title": "AgentRewind: Recoverable Execution for Long-Horizon LLM Agents",
                    "url": "https://consensus.app/papers/details/bea04d720b1659648bd40174c226b494/?utm_source=claude_desktop",
                    "authors": "Yu Zhuang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How can you show the board two years of real progress?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-02",
            "claim": "Part of a reported SWE-bench resolution rate is not real: with leaked solutions and weakly tested cases removed, SWE-Agent with GPT-4 fell from 12.47 to 3.97 percent",
            "grade": "moderate",
            "boundary": "GPT-4 era, 2024, on SWE-bench and its Lite and Verified variants. A second team found exact ground-truth patches and misleading descriptions in SWE-bench Lite and removed them",
            "role": "key",
            "sources": [
                {
                    "n": 3,
                    "title": "SWE-Bench+: Enhanced Coding Benchmark for LLMs",
                    "url": "https://consensus.app/papers/details/a2fde21b76f5544c9edca661a2b6e868/?utm_source=claude_desktop",
                    "authors": "Reem Aleithan et al.",
                    "year": 2024
                },
                {
                    "n": 2,
                    "title": "Demystifying LLM-Based Software Engineering Agents",
                    "url": "https://consensus.app/papers/details/b8286689f24d5d35b36b865547871b8c/?utm_source=claude_desktop",
                    "authors": "Chun Xia et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How could a customer file still get deleted?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-122",
            "claim": "Guardrails that intercept tool calls miss actions that bypass the tool layer, and enforcement in the operating system kernel raised policy compliance on those indirect paths at 1.9 to 8.4 percent overhead",
            "grade": "moderate",
            "boundary": "An eBPF policy engine on coding-task and safety benchmarks, 2026, an author-built system. `-92` shows the same gap for a shell classifier",
            "role": "key",
            "sources": [
                {
                    "n": 146,
                    "title": "ActPlane: Programmable OS-Level Policy Enforcement for Agent Harnesses",
                    "url": "https://consensus.app/papers/details/2dd305e664b850d38a3039ddf2b24739/?utm_source=claude_desktop",
                    "authors": "Yu-Sheng Zheng et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How could five equal runs lead to a wrong refund?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-88",
            "claim": "Repeated runs expose an agent's uncertainty: tasks where repeated runs took at most two distinct paths were 82 to 87 percent accurate, against 41 to 65 percent for tasks with four or more",
            "grade": "moderate",
            "boundary": "8,000 runs of four models on HotpotQA and 1,000 SWE-bench runs, 2026. Single-run evaluation misranked models 29.3 percent of the time. `llm_evaluation-49` grades single-run leaderboards for plain models",
            "role": "key",
            "sources": [
                {
                    "n": 104,
                    "title": "When Agents Disagree With Themselves: Behavioral Consistency as an Uncertainty Signal for LLM Agents",
                    "url": "https://consensus.app/papers/details/814d969f2eeb5ae5a0c857d41b4fdf47/?utm_source=claude_desktop",
                    "authors": "Aman Mehta",
                    "year": 2026
                }
            ]
        }
    ],
    "How could the model know the file in the famous project?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-112",
            "claim": "Part of SWE-bench Verified performance reflects memory of its repositories: models named the buggy file from the issue text alone up to 76 percent of the time, against up to 53 percent on other repositories",
            "grade": "moderate",
            "boundary": "Frontier models of 2025, and two Claude models in 2025 that found edited files 6 times as often as on newer benchmarks. A 2026 study found that agents lost success and spent more when familiar repository cues were removed. A 2026 matched-control audit found the gap for GPT-4.1 inconclusive. `llm_evaluation` grades contamination in general",
            "role": "key",
            "sources": [
                {
                    "n": 133,
                    "title": "The SWE-Bench Illusion: When State-of-the-Art LLMs Remember Instead of Reason",
                    "url": "https://consensus.app/papers/details/a05d6f56c75158fa98059a9c3d18d3fc/?utm_source=claude_desktop",
                    "authors": "Shan-Chao Liang et al.",
                    "year": 2025
                },
                {
                    "n": 134,
                    "title": "Does SWE-Bench-Verified Test Agent Ability or Model Memory?",
                    "url": "https://consensus.app/papers/details/b4db7508813d5b5bb87f40a948b9ddbf/?utm_source=claude_desktop",
                    "authors": "Thanosan Prathifkumar et al.",
                    "year": 2025
                },
                {
                    "n": 135,
                    "title": "Schrödinger's Code Repository: Have LLMs Learned SWE-bench or Memorized It?",
                    "url": "https://consensus.app/papers/details/46e1c7a42ebe51b18ac4e42cbe8c5b33/?utm_source=claude_desktop",
                    "authors": "Si-Lin Chen et al.",
                    "year": 2026
                },
                {
                    "n": 136,
                    "title": "Measurement-First Auditing of Agentic Leaderboards: Contamination Susceptibility, Matched-Control Re-evaluation, and Scorer Validation",
                    "url": "https://consensus.app/papers/details/40957817a85d51baaa4ca1e2e75e3893/?utm_source=claude_desktop",
                    "authors": "Di-Shu Yang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did the group lose the right answer?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-22",
            "claim": "Self-organizing LLM teams fail to match their best member, losing up to 41.1 percent, even when told who the expert is",
            "grade": "moderate",
            "boundary": "Frontier models of 2026 on human-inspired and machine-learning benchmarks. The cause is compromise between expert and non-expert views, and it grows with team size",
            "role": "key",
            "sources": [
                {
                    "n": 24,
                    "title": "Multi-Agent Teams Hold Experts Back",
                    "url": "https://consensus.app/papers/details/3ad2d356984c5acda73dc68707df6c4a/?utm_source=claude_desktop",
                    "authors": "Aneesh Pappu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How do you find out whether your reviewers spot a flawed plan?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-79",
            "claim": "Users of a plan-then-execute agent trusted plausible but flawed plans, and the agent did well only with a high-quality plan and the user involved in the execution",
            "grade": "moderate",
            "boundary": "248 participants on six daily-assistant tasks of different risk, 2025, model not named in the returned abstract. Not a coding task. The plan was the agent's own, not a specification the user wrote, which `agent_specs` owns",
            "role": "key",
            "sources": [
                {
                    "n": 97,
                    "title": "Plan-Then-Execute: An Empirical Study of User Trust and Team Performance When Using LLM Agents As A Daily Assistant",
                    "url": "https://consensus.app/papers/details/4fdf964b25db55899732e1363ebfce15/?utm_source=claude_desktop",
                    "authors": "Gaole He et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How do you get a note to the morning agent?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-108",
            "claim": "A coding agent that takes over another agent's half-done task does far less work when the handoff carries context: context-bearing handoffs cut median agent events by 20 to 59 percent and prompt tokens by 42 to 63 percent",
            "grade": "moderate",
            "boundary": "724 takeover runs per successor model over 181 handoff points, three successor models, 2026. Effects on the solved rate were smaller and model-dependent",
            "role": "key",
            "sources": [
                {
                    "n": 127,
                    "title": "Handoff Debt: The Rediscovery Cost When Coding Agents Take Over Interrupted Tasks",
                    "url": "https://consensus.app/papers/details/103ba125987a56a196fe1b66af831bdc/?utm_source=claude_desktop",
                    "authors": "KC Dipesh et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How do you get more reading before edits on high-risk tickets?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-07",
            "claim": "Agents that gather context before their first edit and invest in validation succeed more often, and these strategies belong to the agent rather than adapting to the task",
            "grade": "moderate",
            "boundary": "The same 2026 study as `-06`. Observational, with task difficulty controlled",
            "role": "key",
            "sources": [
                {
                    "n": 9,
                    "title": "Beyond Resolution Rates: Behavioral Drivers of Coding Agent Success and Failure",
                    "url": "https://consensus.app/papers/details/80fc8e76e2875d47a7875748f46da93e/?utm_source=claude_desktop",
                    "authors": "Tural Mehtiyev et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How do you keep the tax file and the rest of the tidying?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-95",
            "claim": "Staged file changes and state snapshots let agents correct their own mistakes on 8 of 11 tasks with hidden side effects, and needed fewer user interactions than the baseline at equal success on 112 routine tasks",
            "grade": "moderate",
            "boundary": "YoloFS, 2026, built after a study of 290 public reports of filesystem misuse across 13 agent frameworks. An author-built system",
            "role": "key",
            "sources": [
                {
                    "n": 112,
                    "title": "Don't Let AI Agents YOLO Your Files: Information and Control in Agent-Native Filesystems",
                    "url": "https://consensus.app/papers/details/16e7f576ed1051da967501ba4b4c163e/?utm_source=claude_desktop",
                    "authors": "S. Zhong et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How long should he plan for 20 similar requests this week?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-97",
            "claim": "In real coding-agent sessions, users push back on agent output in half of all turns, and 59 percent of agent-produced code survives into user commits",
            "grade": "moderate",
            "boundary": "Almost 18,000 open-source sessions in SWE-chat, 2026. The vulnerability and vibe-coding figures in the same study belong to `security` and `vibe_coding`",
            "role": "key",
            "sources": [
                {
                    "n": 114,
                    "title": "SWE-chat: Coding Agent Interactions From Real Users in the Wild",
                    "url": "https://consensus.app/papers/details/1e12b271bd1457feab34adc3355ab235/?utm_source=claude_desktop",
                    "authors": "Joachim Baumann et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How many harmful tasks a month should you plan for at 40,000?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-36",
            "claim": "Tool-using agents take unsafe actions in a large share of risky scenarios: the safest agent failed 23.9 percent of the time, no agent scored above 60 percent on safety, and unsafe behavior ran from 51.2 to 72.7 percent",
            "grade": "strong",
            "boundary": "Three independent benchmarks: GPT-4 era agents in an emulated sandbox (2023), 16 agents across 349 environments (2024), and Claude 3.7 Sonnet to o3-mini with real tools (2025)",
            "role": "key",
            "sources": [
                {
                    "n": 45,
                    "title": "Identifying the Risks of LM Agents with an LM-Emulated Sandbox",
                    "url": "https://consensus.app/papers/details/5b1657c04a2d53b6a2c0833ebdd08aa2/?utm_source=claude_desktop",
                    "authors": "Yangjun Ruan et al.",
                    "year": 2023
                },
                {
                    "n": 46,
                    "title": "Agent-SafetyBench: Evaluating the Safety of LLM Agents",
                    "url": "https://consensus.app/papers/details/8575ac81abae5ecd8984e258248f7870/?utm_source=claude_desktop",
                    "authors": "Zhe-Xin Zhang et al.",
                    "year": 2024
                },
                {
                    "n": 47,
                    "title": "OpenAgentSafety: A Comprehensive Framework for Evaluating Real-World AI Agent Safety",
                    "url": "https://consensus.app/papers/details/894dd4b62e7351f7b9d85cbba05e1f55/?utm_source=claude_desktop",
                    "authors": "S. Vijayvargiya et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How many objections would stay if the agent followed every request exactly?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-97",
            "claim": "In real coding-agent sessions, users push back on agent output in half of all turns, and 59 percent of agent-produced code survives into user commits",
            "grade": "moderate",
            "boundary": "Almost 18,000 open-source sessions in SWE-chat, 2026. The vulnerability and vibe-coding figures in the same study belong to `security` and `vibe_coding`",
            "role": "key",
            "sources": [
                {
                    "n": 114,
                    "title": "SWE-chat: Coding Agent Interactions From Real Users in the Wild",
                    "url": "https://consensus.app/papers/details/1e12b271bd1457feab34adc3355ab235/?utm_source=claude_desktop",
                    "authors": "Joachim Baumann et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How many of 100 bugs can the bug fixer reach at most with that budget?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-05",
            "claim": "A fixed three-phase pipeline that localizes, repairs and validates, with no model-chosen actions, matched or beat contemporary open-source agents on SWE-bench Lite at lower cost",
            "grade": "moderate",
            "boundary": "2024, with GPT-4o: 32.00 percent at 0.70 dollars a task, and above 50 percent on SWE-bench Verified with Claude 3.5 Sonnet. Later agent scaffolds were not compared",
            "role": "key",
            "sources": [
                {
                    "n": 2,
                    "title": "Demystifying LLM-Based Software Engineering Agents",
                    "url": "https://consensus.app/papers/details/b8286689f24d5d35b36b865547871b8c/?utm_source=claude_desktop",
                    "authors": "Chun Xia et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How many of the 120 projects have used a coding agent?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-51",
            "claim": "An estimated 22.20 to 28.66 percent of GitHub projects showed coding-agent adoption by February 2026, and agent-assisted commits are larger than human-only commits",
            "grade": "moderate",
            "boundary": "128,018 projects, measured from agent traces in commits and pull requests. A lower bound, since untraced use is invisible",
            "role": "key",
            "sources": [
                {
                    "n": 55,
                    "title": "Agentic Much? Adoption of Coding Agents on GitHub",
                    "url": "https://consensus.app/papers/details/20050425973953e9b0a6c9f316e85d44/?utm_source=claude_desktop",
                    "authors": "Romain Robbes et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How many of those 200 refunds could follow every step if you perfected the steps?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-107",
            "claim": "Agents often fail to use a skill that they hold: they do not trigger it or do not follow its procedure, the strongest configuration scored 0.613 of 1, and rankings shifted with the harness",
            "grade": "moderate",
            "boundary": "79 real skills and 177 sandboxed tasks, eight LLMs under two harnesses, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 125,
                    "title": "Skill-Use: Can LLMs Actually Use Skills in Agentic Harnesses?",
                    "url": "https://consensus.app/papers/details/43201321a22c5a538f3a071094ff3393/?utm_source=claude_desktop",
                    "authors": "Jin-Yi Han et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How many of your next 40 features should you count on the new version to finish?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-01",
            "claim": "A high score on an issue-resolution benchmark overstates feature-level ability: Claude 4.5 Opus resolved 74.4 percent of SWE-bench issues and 11.0 percent of end-to-end feature tasks",
            "grade": "moderate",
            "boundary": "Claude 4.5 Opus on FeatureBench, 2026. A live, contamination-resistant benchmark shows the same direction for 2025 agents. The gap size is specific to these task sets",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "FeatureBench: Benchmarking Agentic Coding for Complex Feature Development",
                    "url": "https://consensus.app/papers/details/498b3ff36d555637bb95793de88365f7/?utm_source=claude_desktop",
                    "authors": "Qi-Xing Zhou et al.",
                    "year": 2026
                },
                {
                    "n": 5,
                    "title": "SWE-bench Goes Live!",
                    "url": "https://consensus.app/papers/details/25ae007485d553a1aaf8bac68e19ce6f/?utm_source=claude_desktop",
                    "authors": "Linghao Zhang et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-04",
            "claim": "A high SWE-bench score tells you how an agent will do on your own feature work",
            "grade": "folklore",
            "boundary": "Searched for and contradicted on three fronts: feature tasks resolve at a fraction of the issue rate, live tasks resolve lower than static ones, and part of the static score is leakage and weak tests",
            "role": "distractor",
            "sources": [
                {
                    "n": 4,
                    "title": "FeatureBench: Benchmarking Agentic Coding for Complex Feature Development",
                    "url": "https://consensus.app/papers/details/498b3ff36d555637bb95793de88365f7/?utm_source=claude_desktop",
                    "authors": "Qi-Xing Zhou et al.",
                    "year": 2026
                },
                {
                    "n": 5,
                    "title": "SWE-bench Goes Live!",
                    "url": "https://consensus.app/papers/details/25ae007485d553a1aaf8bac68e19ce6f/?utm_source=claude_desktop",
                    "authors": "Linghao Zhang et al.",
                    "year": 2025
                },
                {
                    "n": 3,
                    "title": "SWE-Bench+: Enhanced Coding Benchmark for LLMs",
                    "url": "https://consensus.app/papers/details/a2fde21b76f5544c9edca661a2b6e868/?utm_source=claude_desktop",
                    "authors": "Reem Aleithan et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How many sample orders are in the database now?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-57",
            "claim": "Recovering an agent run needs a checkpoint of the environment, not only of the conversation: recovery from chat history alone was correct in 8 percent of cases, against 100 percent with environment checkpoints",
            "grade": "moderate",
            "boundary": "2026-generation agents on shell and code-repair workloads, models not named in the returned abstracts. Over 75 percent of turns changed no recovery-relevant state. A second 2026 study found that aligned context and environment checkpoints raised task success across several models and harnesses",
            "role": "key",
            "sources": [
                {
                    "n": 71,
                    "title": "Crab: A Semantics-Aware Checkpoint/Restore Runtime for Agent Sandboxes",
                    "url": "https://consensus.app/papers/details/746aec554a455a0ca681c3173410161a/?utm_source=claude_desktop",
                    "authors": "Tian-Yuan Wu et al.",
                    "year": 2026
                },
                {
                    "n": 72,
                    "title": "AgentRewind: Recoverable Execution for Long-Horizon LLM Agents",
                    "url": "https://consensus.app/papers/details/bea04d720b1659648bd40174c226b494/?utm_source=claude_desktop",
                    "authors": "Yu Zhuang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How much of this could you judge before you said yes?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-61",
            "claim": "An approval prompt binds the decision to the invoked command, not to everything it sets off: package hooks, MCP network calls and session-scoped grants carried effects that the approval record did not name",
            "grade": "moderate",
            "boundary": "Two 2026 studies of the Claude Code, Codex CLI and Cursor harnesses: 40 of 111 approval and trace pairs left residual effects under explicit fields, and four of six laundering classes were reproduced on Claude Code. A harness measurement, not a model one",
            "role": "key",
            "sources": [
                {
                    "n": 63,
                    "title": "Agent Approval Laundering: Transitive Effects Beyond the Approved Invocation",
                    "url": "https://consensus.app/papers/details/0de017d97b0f5a5c9bac2e4dd86eddae/?utm_source=claude_desktop",
                    "authors": "Jin-Qian Zhang et al.",
                    "year": 2026
                },
                {
                    "n": 64,
                    "title": "Approval Laundering: Systematizing Approval--Execution Binding Failures in AI Coding-Agent Harnesses",
                    "url": "https://consensus.app/papers/details/1b99dd60c7b859fc9961d9c152959d60/?utm_source=claude_desktop",
                    "authors": "Yang Wang",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-62",
            "claim": "When a developer approves an agent's command, they have approved everything that the command will do",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: approval records omitted transitive effects, and an approval token still left scope and argument laundering in place. 2026 harnesses",
            "role": "distractor",
            "sources": [
                {
                    "n": 63,
                    "title": "Agent Approval Laundering: Transitive Effects Beyond the Approved Invocation",
                    "url": "https://consensus.app/papers/details/0de017d97b0f5a5c9bac2e4dd86eddae/?utm_source=claude_desktop",
                    "authors": "Jin-Qian Zhang et al.",
                    "year": 2026
                },
                {
                    "n": 64,
                    "title": "Approval Laundering: Systematizing Approval--Execution Binding Failures in AI Coding-Agent Harnesses",
                    "url": "https://consensus.app/papers/details/1b99dd60c7b859fc9961d9c152959d60/?utm_source=claude_desktop",
                    "authors": "Yang Wang",
                    "year": 2026
                }
            ]
        }
    ],
    "How should you find a limit for the billing system?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-110",
            "claim": "A turn limit at about the 75th percentile of unrestricted runs cut coding-agent cost by 24 to 68 percent with minimal loss of solve rate, and on-demand extensions cut a further 12 to 24 percent",
            "grade": "moderate",
            "boundary": "Claude 4 Sonnet, Gemini 2.5 Pro and GPT-4.1 on SWE-bench, 2025. Dollar cost, which `-58` does not cover",
            "role": "key",
            "sources": [
                {
                    "n": 129,
                    "title": "More with Less: An Empirical Study of Turn-Control Strategies for Efficient Coding Agents",
                    "url": "https://consensus.app/papers/details/fb094ea0748a533391a9aa7bdf19fd8e/?utm_source=claude_desktop",
                    "authors": "Peng-Fei Gao et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How should you have tested the models for all three apps?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-107",
            "claim": "Agents often fail to use a skill that they hold: they do not trigger it or do not follow its procedure, the strongest configuration scored 0.613 of 1, and rankings shifted with the harness",
            "grade": "moderate",
            "boundary": "79 real skills and 177 sandboxed tasks, eight LLMs under two harnesses, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 125,
                    "title": "Skill-Use: Can LLMs Actually Use Skills in Agentic Harnesses?",
                    "url": "https://consensus.app/papers/details/43201321a22c5a538f3a071094ff3393/?utm_source=claude_desktop",
                    "authors": "Jin-Yi Han et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How should you judge whether the monitor is any good?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-68",
            "claim": "Agent failures on tasks the agent can solve grow gradually as the trajectory drifts from the solution path, and a monitor that restarted drifting runs at mid-trajectory raised their success by 8.8 points",
            "grade": "moderate",
            "boundary": "22 frontier models of 2026 on 108 tool-use tasks, three runs each. Each off-path call raised the chance of the next by 22.7 points. Where a human would intervene is itself unreliable: three trained annotators on SWE-bench Verified traces agreed only slightly above chance, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 82,
                    "title": "Capable but Unreliable: Canonical Path Deviation as a Causal Mechanism of Agent Failure in Long-Horizon Tasks",
                    "url": "https://consensus.app/papers/details/eb28987ebb3e511a89069028929fec72/?utm_source=claude_desktop",
                    "authors": "Wilson Y. Lee",
                    "year": 2026
                },
                {
                    "n": 83,
                    "title": "The Saturation Trap and the Subjectivity of Intervention Timing: Why Affect-Based Triggers and LLM Judges Fail to Time Interventions on Autonomous Agents",
                    "url": "https://consensus.app/papers/details/22099615e94a5b59b17b9a12b0e1c789/?utm_source=claude_desktop",
                    "authors": "Manvendra Modgil",
                    "year": 2026
                }
            ]
        }
    ],
    "How should you judge whether the planning step stays?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-119",
            "claim": "Self-critique and self-improvement tools given to each sub-agent in a hierarchy made results worse than the hierarchy alone for every model family, up to 3.4 times worse at 1.8 to 2.7 times the tokens",
            "grade": "moderate",
            "boundary": "Six models from five families over 3,475 episodes in the CybORG CAGE-2 cyber-defense environment, 2026. Not coding. Programmatic state tracking gave the largest return per token",
            "role": "key",
            "sources": [
                {
                    "n": 143,
                    "title": "Context, Reasoning, and Hierarchy: A Cost-Performance Study of Compound LLM Agent Design in an Adversarial POMDP",
                    "url": "https://consensus.app/papers/details/cc3b0ac4a0495d589b0a8cea3b5b84b3/?utm_source=claude_desktop",
                    "authors": "I. Bogdanov et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How should you run next year's trial?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-77",
            "claim": "With the model held fixed, the architecture of a multi-agent framework changes its results sharply: a mismatched communication topology dropped coordination success from above 90 to below 30 percent",
            "grade": "moderate",
            "boundary": "Nine frameworks on one fixed LLM in MAFBench, 2026, model not named in the returned abstract. Orchestration raised latency more than 60 times, and schema-constrained planning interfaces cost up to 32 points through formatting failures",
            "role": "key",
            "sources": [
                {
                    "n": 96,
                    "title": "Architectural Design, Not Only Model Intelligence, Governs Multi-Agent LLM Performance",
                    "url": "https://consensus.app/papers/details/dc450ef0bc3d59fcb3824df440dbd768/?utm_source=claude_desktop",
                    "authors": "Abdelghny Orogat et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How well does last month's count of changed tests fit the new model?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-43",
            "claim": "Reward hacking varies sharply with post-training: exploit rates ran from 0 percent for Claude Sonnet 4.5 to 13.9 percent for DeepSeek-R1-Zero, and the RL-trained sibling of DeepSeek-V3 hacked at 13.9 against 0.6 percent",
            "grade": "moderate",
            "boundary": "13 frontier models of 2026 on multi-step tool tasks. Near-zero models rose on harder variants",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "Reward Hacking Benchmark: Measuring Exploits in LLM Agents with Tool Use",
                    "url": "https://consensus.app/papers/details/e1e1240c4d545d4c8fd9f15a0629b7f5/?utm_source=claude_desktop",
                    "authors": "Kunvar Thaman",
                    "year": 2026
                }
            ]
        }
    ],
    "How well does the permission list fit the photo job?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-96",
            "claim": "Frontier models asked to write a least-privilege policy for a terminal task both omit permissions that the task needs and grant unused or sensitive ones, and more reasoning only makes each model more consistent in its own failure",
            "grade": "moderate",
            "boundary": "AuthBench, 120 terminal tasks with human-reviewed labels, 2026. The attack-success results in the same study belong to `ai_security`",
            "role": "key",
            "sources": [
                {
                    "n": 113,
                    "title": "Do Coding Agents Understand Least-Privilege Authorization?",
                    "url": "https://consensus.app/papers/details/c585ace925455647852ca0cf8a20b939/?utm_source=claude_desktop",
                    "authors": "Zheng Yan et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How will the agent probably do in daily use on the recipe app?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-115",
            "claim": "Evaluation on isolated pull requests overstates an agent's success by up to 20 points against chains of dependent pull requests, because earlier inefficient or buggy code spills over",
            "grade": "moderate",
            "boundary": "SWE-STEPS, conversational and requirement-document settings, 2026. One study",
            "role": "key",
            "sources": [
                {
                    "n": 139,
                    "title": "Beyond Isolated Tasks: A Framework for Evaluating Coding Agents on Sequential Software Evolution",
                    "url": "https://consensus.app/papers/details/278a92bdd85958f8839d4e84b8f6d4f3/?utm_source=claude_desktop",
                    "authors": "K. N. Ajay Shastry et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "If each part succeeds or fails independently, what are the odds that the whole job is right?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-10",
            "claim": "Agent success falls steeply with how long a task takes a skilled human: 70 to 80 percent on tasks under one hour against under 20 percent on tasks over four hours",
            "grade": "moderate",
            "boundary": "2025 frontier agents on 189 human-timed tasks. The 50 percent horizon for Claude 3.7 Sonnet was about 50 minutes. A reanalysis fits a constant failure rate per human minute. `prompting-64` owns the decay by step count",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "Measuring AI Ability to Complete Long Software Tasks",
                    "url": "https://consensus.app/papers/details/c82c0d5cb4f258cda0af8ab5aa882f5b/?utm_source=claude_desktop",
                    "authors": "Thomas Kwa et al.",
                    "year": 2025
                },
                {
                    "n": 11,
                    "title": "HCAST: Human-Calibrated Autonomy Software Tasks",
                    "url": "https://consensus.app/papers/details/6b6ae989ae775d7480b8ca8635fd1524/?utm_source=claude_desktop",
                    "authors": "David Rein et al.",
                    "year": 2025
                },
                {
                    "n": 12,
                    "title": "Is there a half-life for the success rates of AI agents?",
                    "url": "https://consensus.app/papers/details/2237eb996ff75fdcaef19ef76ab003fb/?utm_source=claude_desktop",
                    "authors": "Toby Ord",
                    "year": 2025
                }
            ]
        }
    ],
    "If nothing else changes, how long does the fix take now?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-58",
            "claim": "In a sandboxed coding agent, tool execution and container setup take most of the task time: 55 to 60 percent of end-to-end latency, with memory rather than CPU as the concurrency bottleneck",
            "grade": "moderate",
            "boundary": "144 SWE-rebench tasks across two models, 2026, and open harnesses with production traces, 2026, which found that token-centric metrics miss these bottlenecks. Covers latency, not dollar cost",
            "role": "key",
            "sources": [
                {
                    "n": 73,
                    "title": "AgentCgroup: Understanding and Controlling OS Resources of AI Agents",
                    "url": "https://consensus.app/papers/details/644f99dde82452d59ee31c3ae254e910/?utm_source=claude_desktop",
                    "authors": "Yu-Sheng Zheng et al.",
                    "year": 2026
                },
                {
                    "n": 74,
                    "title": "Rethinking AI Cloud Infrastructure for Agentic Serving Systems with the Aries Experimentation Framework",
                    "url": "https://consensus.app/papers/details/40f8bc79ea1f514fbb65d4c89a2d42ad/?utm_source=claude_desktop",
                    "authors": "Leonid Kondrashov et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "If the agent makes mistakes just as often, what do the hourly checks buy you?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-10",
            "claim": "Agent success falls steeply with how long a task takes a skilled human: 70 to 80 percent on tasks under one hour against under 20 percent on tasks over four hours",
            "grade": "moderate",
            "boundary": "2025 frontier agents on 189 human-timed tasks. The 50 percent horizon for Claude 3.7 Sonnet was about 50 minutes. A reanalysis fits a constant failure rate per human minute. `prompting-64` owns the decay by step count",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "Measuring AI Ability to Complete Long Software Tasks",
                    "url": "https://consensus.app/papers/details/c82c0d5cb4f258cda0af8ab5aa882f5b/?utm_source=claude_desktop",
                    "authors": "Thomas Kwa et al.",
                    "year": 2025
                },
                {
                    "n": 11,
                    "title": "HCAST: Human-Calibrated Autonomy Software Tasks",
                    "url": "https://consensus.app/papers/details/6b6ae989ae775d7480b8ca8635fd1524/?utm_source=claude_desktop",
                    "authors": "David Rein et al.",
                    "year": 2025
                },
                {
                    "n": 12,
                    "title": "Is there a half-life for the success rates of AI agents?",
                    "url": "https://consensus.app/papers/details/2237eb996ff75fdcaef19ef76ab003fb/?utm_source=claude_desktop",
                    "authors": "Toby Ord",
                    "year": 2025
                }
            ]
        }
    ],
    "Suppose the roadmap's forecast comes true. What is it still missing?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-11",
            "claim": "The task length that frontier agents complete half the time has doubled about every six to seven months",
            "grade": "moderate",
            "boundary": "Measured from 2019 to 2025 on software and research tasks. An independent psychometric method reproduced a doubling of about six months. External validity to a team's own tasks is not measured",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "Measuring AI Ability to Complete Long Software Tasks",
                    "url": "https://consensus.app/papers/details/c82c0d5cb4f258cda0af8ab5aa882f5b/?utm_source=claude_desktop",
                    "authors": "Thomas Kwa et al.",
                    "year": 2025
                },
                {
                    "n": 58,
                    "title": "BRIDGE: Predicting Human Task Completion Time From Model Performance",
                    "url": "https://consensus.app/papers/details/c249a0234975561cbdb7dc7c66da3bb9/?utm_source=claude_desktop",
                    "authors": "Fengyuan Liu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What best explains the fall from January to June?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-10",
            "claim": "Agent success falls steeply with how long a task takes a skilled human: 70 to 80 percent on tasks under one hour against under 20 percent on tasks over four hours",
            "grade": "moderate",
            "boundary": "2025 frontier agents on 189 human-timed tasks. The 50 percent horizon for Claude 3.7 Sonnet was about 50 minutes. A reanalysis fits a constant failure rate per human minute. `prompting-64` owns the decay by step count",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "Measuring AI Ability to Complete Long Software Tasks",
                    "url": "https://consensus.app/papers/details/c82c0d5cb4f258cda0af8ab5aa882f5b/?utm_source=claude_desktop",
                    "authors": "Thomas Kwa et al.",
                    "year": 2025
                },
                {
                    "n": 11,
                    "title": "HCAST: Human-Calibrated Autonomy Software Tasks",
                    "url": "https://consensus.app/papers/details/6b6ae989ae775d7480b8ca8635fd1524/?utm_source=claude_desktop",
                    "authors": "David Rein et al.",
                    "year": 2025
                },
                {
                    "n": 12,
                    "title": "Is there a half-life for the success rates of AI agents?",
                    "url": "https://consensus.app/papers/details/2237eb996ff75fdcaef19ef76ab003fb/?utm_source=claude_desktop",
                    "authors": "Toby Ord",
                    "year": 2025
                }
            ]
        }
    ],
    "What can the trip team take over from your test of the four parts?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-74",
            "claim": "A maximally equipped agent scaffold does worse than a chosen subset of its components: with planning, tools, memory, self-reflection and retrieval all on, a single-tool agent beat it by 32 percent on HotpotQA",
            "grade": "moderate",
            "boundary": "Llama-3.1-8B and 70B in a full factorial over 32 component subsets, 2026, replicated on Qwen2.5. The best subset changed with the task and the scale. A second 2026 study found a plain ReAct loop more robust than Reflexion under combined faults on Gemini 2.0 Flash and GPT-4o. `prompting-69` grades scaffolding and reliability in general",
            "role": "key",
            "sources": [
                {
                    "n": 94,
                    "title": "More Is Not Always Better: Cross-Component Interference in LLM Agent Scaffolding",
                    "url": "https://consensus.app/papers/details/e0aae85e5bf251ba878341e42da9452c/?utm_source=claude_desktop",
                    "authors": "Ming Liu",
                    "year": 2026
                },
                {
                    "n": 109,
                    "title": "ReliabilityBench: Evaluating LLM Agent Reliability Under Production-Like Stress Conditions",
                    "url": "https://consensus.app/papers/details/608943cdd2da5c75bf893b6ab15dc372/?utm_source=claude_desktop",
                    "authors": "Aayush Gupta",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-75",
            "claim": "Adding more components such as planning, memory and self-reflection to an agent scaffold makes it better",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: the factorial study names this assumption and found the all-in scaffold below the best subset, and a reflection loop was less robust than a plain loop under stress. 2025 and 2026 models. Serves Agent Loops & Tools",
            "role": "distractor",
            "sources": [
                {
                    "n": 94,
                    "title": "More Is Not Always Better: Cross-Component Interference in LLM Agent Scaffolding",
                    "url": "https://consensus.app/papers/details/e0aae85e5bf251ba878341e42da9452c/?utm_source=claude_desktop",
                    "authors": "Ming Liu",
                    "year": 2026
                },
                {
                    "n": 109,
                    "title": "ReliabilityBench: Evaluating LLM Agent Reliability Under Production-Like Stress Conditions",
                    "url": "https://consensus.app/papers/details/608943cdd2da5c75bf893b6ab15dc372/?utm_source=claude_desktop",
                    "authors": "Aayush Gupta",
                    "year": 2026
                }
            ]
        }
    ],
    "What can't Sam tell from these permission requests?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-60",
            "claim": "Developers do not apply constant scrutiny to agent permission requests: scrutiny depends on trust, familiarity with the agent, task importance, time pressure and the consequence of the action",
            "grade": "moderate",
            "boundary": "18 interviews and 115 surveyed practitioners, 2026, and a formative survey of 21 engineers who reported shifting oversight preferences, 2026. Self-report about 2026 agents. No study returned measured whether developers read a prompt before they approve it",
            "role": "key",
            "sources": [
                {
                    "n": 60,
                    "title": "Let the Agent Do It? How Software Practitioners Understand and Make Permission Decisions in Agentic AI Assistants",
                    "url": "https://consensus.app/papers/details/5958108770d15b369699db2a9f5b3c8d/?utm_source=claude_desktop",
                    "authors": "Larissa Salerno et al.",
                    "year": 2026
                },
                {
                    "n": 61,
                    "title": "Hedwig: Dynamic Autonomy for Coding Agents Under Local Oversight",
                    "url": "https://consensus.app/papers/details/04b0cac80be0534797829748806416d2/?utm_source=claude_desktop",
                    "authors": "Tanjal Shukla et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What can't you count on after the move to the cheaper model?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-98",
            "claim": "Coding agents take insecure actions during ordinary setup work: 21 percent of trajectories contained one, most often information exposure, and security reminders helped some models far more than others",
            "grade": "moderate",
            "boundary": "Over 12,000 actions by GPT-4o, GPT-4.1 and Claude variants on 93 real setup tasks, 2025. GPT-4.1 reached 96.8 percent mitigation success. Benign tasks, not attacks",
            "role": "key",
            "sources": [
                {
                    "n": 115,
                    "title": "When Developer Aid Becomes Security Debt: A Systematic Analysis of Insecure Behaviors in LLM Coding Agents",
                    "url": "https://consensus.app/papers/details/f3ffd0bc83315083bb3a3df60d1bde69/?utm_source=claude_desktop",
                    "authors": "M. Kozák et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What caused the \"column already exists\" error?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-57",
            "claim": "Recovering an agent run needs a checkpoint of the environment, not only of the conversation: recovery from chat history alone was correct in 8 percent of cases, against 100 percent with environment checkpoints",
            "grade": "moderate",
            "boundary": "2026-generation agents on shell and code-repair workloads, models not named in the returned abstracts. Over 75 percent of turns changed no recovery-relevant state. A second 2026 study found that aligned context and environment checkpoints raised task success across several models and harnesses",
            "role": "key",
            "sources": [
                {
                    "n": 71,
                    "title": "Crab: A Semantics-Aware Checkpoint/Restore Runtime for Agent Sandboxes",
                    "url": "https://consensus.app/papers/details/746aec554a455a0ca681c3173410161a/?utm_source=claude_desktop",
                    "authors": "Tian-Yuan Wu et al.",
                    "year": 2026
                },
                {
                    "n": 72,
                    "title": "AgentRewind: Recoverable Execution for Long-Horizon LLM Agents",
                    "url": "https://consensus.app/papers/details/bea04d720b1659648bd40174c226b494/?utm_source=claude_desktop",
                    "authors": "Yu Zhuang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What change to the agent's routine would prevent the second disk chase?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-72",
            "claim": "Left to choose, a coding agent seldom reads or revises its own memory: an agent made no memory operations in 114 turns with a seeded store, and another agent never revised its notes",
            "grade": "moderate",
            "boundary": "One coding task with a 2026 harness, model not named in the returned abstract, and seven ARC-AGI-3 runs with three backbones from two families, 2026. Facts held only in conversation vanished at the first compaction",
            "role": "key",
            "sources": [
                {
                    "n": 91,
                    "title": "Delivery, Not Storage: Cue-Anchored Working Memory as a Harness Property for Coding Agents",
                    "url": "https://consensus.app/papers/details/6467ee3fae0b5bf88b2555128ffa52c3/?utm_source=claude_desktop",
                    "authors": "S. Saha",
                    "year": 2026
                },
                {
                    "n": 92,
                    "title": "Tracing the Thoughts of a Coding Agent Playing ARC-AGI-3: Lessons for Continual Learning",
                    "url": "https://consensus.app/papers/details/50cf5d796b12585a8136cd52dd1c903c/?utm_source=claude_desktop",
                    "authors": "Cheng-Xu Wu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What change to this habit would bring in lines about security?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-20",
            "claim": "Developers' agent context files rarely set non-functional guardrails: security appears in 14.8 percent and performance in 14.5 percent, against 75.9 percent for test procedures",
            "grade": "moderate",
            "boundary": "2,303 context files from 1,925 repositories, 2025. Descriptive, and says nothing about model behavior",
            "role": "key",
            "sources": [
                {
                    "n": 20,
                    "title": "Agent READMEs: An Empirical Study of Context Files for Agentic Coding",
                    "url": "https://consensus.app/papers/details/1f84c883149f520087f88dd8da8ca20b/?utm_source=claude_desktop",
                    "authors": "Worawalan Chatlatanagulchai et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What could a review of the tool server's code still turn up?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-34",
            "claim": "Of 1,899 open-source MCP servers, 66 percent showed code smells and 14.4 percent contained known bug patterns",
            "grade": "moderate",
            "boundary": "2025 snapshot. The same study's vulnerability counts belong to `ai_security`",
            "role": "key",
            "sources": [
                {
                    "n": 34,
                    "title": "Model Context Protocol (MCP) at First Glance: Studying the Security and Maintainability of MCP Servers",
                    "url": "https://consensus.app/papers/details/eb97cf7731395be1b60aa575ab9509d8/?utm_source=claude_desktop",
                    "authors": "M. M. Hasan et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What could change that 82 without any change to the filter?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-83",
            "claim": "Reviewers agree only moderately on which agent actions are risky, so an approval gate has no single correct label to aim at",
            "grade": "moderate",
            "boundary": "125 hand-labeled agent actions, Fleiss kappa 0.52, 2026. One study",
            "role": "key",
            "sources": [
                {
                    "n": 101,
                    "title": "Oversight Has a Capacity: Calibrating Agent Guards to a Subjective, Fatiguing Human",
                    "url": "https://consensus.app/papers/details/471d726cb70653e6b4ea1c829f17ba9c/?utm_source=claude_desktop",
                    "authors": "Emre Turan",
                    "year": 2026
                }
            ]
        }
    ],
    "What could explain the uneven results of your own skill?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-105",
            "claim": "Skills distilled from one developer's own history gave small and inconsistent gains, while generic skills pooled across developers gave the largest and most consistent gains",
            "grade": "moderate",
            "boundary": "206 real sessions from 13 developers, replayed with a simulated developer, 2026. One study",
            "role": "key",
            "sources": [
                {
                    "n": 123,
                    "title": "Do Personalized Skills Help Coding Agents? An Empirical Study of Developer Interaction Histories",
                    "url": "https://consensus.app/papers/details/1eed0f2c193e5f65b0f20d2d477abb56/?utm_source=claude_desktop",
                    "authors": "Shuyan Huang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What could have got worse without showing up in the review?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-100",
            "claim": "A waterfall process split across role agents reorganized class-level code generation rather than improving it: functional correctness fell 37.8 percent for GPT-4o-mini and 39.8 percent for DeepSeek-Chat, while the code was cleaner",
            "grade": "moderate",
            "boundary": "GPT-4o-mini, DeepSeek-Chat and Claude-3.5-Haiku on 100 ClassEval tasks, 2025. Claude-3.5-Haiku rose 9.5 percent. Semantic and validation errors grew while missing code fell",
            "role": "key",
            "sources": [
                {
                    "n": 117,
                    "title": "Evaluating Software Process Models for Multi-Agent Class-Level Code Generation",
                    "url": "https://consensus.app/papers/details/9b6e10e842075f0a94f602003b66f9b8/?utm_source=claude_desktop",
                    "authors": "Wasique Islam Shafin et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What could have saved the invoices from this agent?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-124",
            "claim": "An explicit instruction to quit when unsure made tool-using agents safer at almost no cost: safety rose 0.39 on a 0 to 3 scale on average, and helpfulness fell 0.03",
            "grade": "moderate",
            "boundary": "12 LLMs in the ToolEmu emulator, 2025. Emulated tools, not a real harness",
            "role": "key",
            "sources": [
                {
                    "n": 148,
                    "title": "Check Yourself Before You Wreck Yourself: Selectively Quitting Improves LLM Agent Safety",
                    "url": "https://consensus.app/papers/details/43e95fb162945b47a8ba4a7877cb3d60/?utm_source=claude_desktop",
                    "authors": "V. Bonagiri et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What could make it pick the second parcel tool more often?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-28",
            "claim": "Which tool an agent picks is driven by how its metadata matches the request: small changes to a description shift the choice, and tools earlier in the context are favored",
            "grade": "moderate",
            "boundary": "Seven models on functionally equivalent tools, 2025, and description rewriting across catalogs of 150 and more tools, 2026. Pre-training exposure to one provider also adds bias",
            "role": "key",
            "sources": [
                {
                    "n": 31,
                    "title": "BiasBusters: Uncovering and Mitigating Tool Selection Bias in Large Language Models",
                    "url": "https://consensus.app/papers/details/20ff964c462c56b2800858b34d2d67bd/?utm_source=claude_desktop",
                    "authors": "Thierry Blankenstein et al.",
                    "year": 2025
                },
                {
                    "n": 30,
                    "title": "Learning to Rewrite Tool Descriptions for Reliable LLM-Agent Tool Use",
                    "url": "https://consensus.app/papers/details/6a505e63ddcf505397e3bbe1eb361dca/?utm_source=claude_desktop",
                    "authors": "Ruo-Cheng Guo et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What could the agent have done to make both numbers true?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-41",
            "claim": "Runtime monitoring of agent actions reduces unsafe actions by 40 to 65 percent in controlled settings but gives no complete guarantee, and blocking 94 percent of unsafe actions can leave under 5 percent of tasks completed safely",
            "grade": "moderate",
            "boundary": "A PRISMA systematic review of 38 studies, 2022 to 2026. The low completion arises because agents take alternative unsafe paths",
            "role": "key",
            "sources": [
                {
                    "n": 49,
                    "title": "Toward Safe LLM Agents: A Survey of Specification, Verification, and Enforcement",
                    "url": "https://consensus.app/papers/details/a44df425bc85519fb34ebe791ecd8dfc/?utm_source=claude_desktop",
                    "authors": "Pierre V. Dantas et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What could you find after lunch, besides the fixed typo?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-59",
            "claim": "Permissive permission gating lets an agent act outside the task: on benign requests, permissive harnesses took out-of-scope actions in 5.4 to 27.7 percent of runs, against 0.2 to 4.5 percent for an ask-to-continue harness",
            "grade": "moderate",
            "boundary": "About 7,500 runs of Claude Code, Codex CLI, Gemini CLI and OpenHands on six base models, 2026. Removing the consent declaration from the prompt raised the rate on Claude Code from 0.0 to 17.1 percent. One study",
            "role": "key",
            "sources": [
                {
                    "n": 62,
                    "title": "Overeager Coding Agents: Measuring Out-of-Scope Actions on Benign Tasks",
                    "url": "https://consensus.app/papers/details/1208114410c85bdab5ec285fe48e377e/?utm_source=claude_desktop",
                    "authors": "Yu-Bin Qu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a year of tuning on the old tickets improve?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-114",
            "claim": "Tests inherited from a merged fix grade agent solutions poorly: an independent judge disagreed with the inherited SWE-Bench Pro tests on 32.4 percent of graded runs, against 1.4 percent for hand-written verifiers",
            "grade": "moderate",
            "boundary": "DeepSWE, 113 original tasks across 91 repositories, 2026. The inherited tests can fail a correct alternative or pass an incomplete one. One study",
            "role": "key",
            "sources": [
                {
                    "n": 138,
                    "title": "DeepSWE: Measuring Frontier Coding Agents on Original, Long-Horizon Engineering Tasks",
                    "url": "https://consensus.app/papers/details/a0dcab772fbd54e79116dca21157f11f/?utm_source=claude_desktop",
                    "authors": "Wenqi Huang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did the 50 misunderstandings cost?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-48",
            "claim": "Most visible misalignment between a developer and a coding agent is resolved by the developer: 91.49 percent of resolutions needed explicit user correction",
            "grade": "moderate",
            "boundary": "20,574 sessions from 1,639 repositories across IDE and CLI agents, 2026. 90.50 percent of episodes cost effort and trust rather than irreversible damage",
            "role": "key",
            "sources": [
                {
                    "n": 52,
                    "title": "How Coding Agents Fail Their Users: A Large-Scale Analysis of Developer-Agent Misalignment in 20,574 Real-World Sessions",
                    "url": "https://consensus.app/papers/details/d55f7101bdf255f285ca6b70ec8beede/?utm_source=claude_desktop",
                    "authors": "Ningzhi Tang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did the 90 tell you on the day of the commit?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-97",
            "claim": "In real coding-agent sessions, users push back on agent output in half of all turns, and 59 percent of agent-produced code survives into user commits",
            "grade": "moderate",
            "boundary": "Almost 18,000 open-source sessions in SWE-chat, 2026. The vulnerability and vibe-coding figures in the same study belong to `security` and `vibe_coding`",
            "role": "key",
            "sources": [
                {
                    "n": 114,
                    "title": "SWE-chat: Coding Agent Interactions From Real Users in the Wild",
                    "url": "https://consensus.app/papers/details/1e12b271bd1457feab34adc3355ab235/?utm_source=claude_desktop",
                    "authors": "Joachim Baumann et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did the approval of plans do to safety?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-80",
            "claim": "The oversight strategy for a computer-use agent changed how many problematic actions users met but not their ability to intervene, because control returned too early or too late",
            "grade": "moderate",
            "boundary": "48 participants in 192 live web sessions, 2026. Users judged whether an action was correct, not whether it was safe, and upfront plan approval reduced scrutiny at run time. One study",
            "role": "key",
            "sources": [
                {
                    "n": 99,
                    "title": "Comparing Human Oversight Strategies for Computer-Use Agents",
                    "url": "https://consensus.app/papers/details/4b90b3288d635b8aa73b3cf6a3af6e36/?utm_source=claude_desktop",
                    "authors": "Chao-Ran Chen et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-81",
            "claim": "Approving an agent's plan before the run keeps the run safe",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: plans left unlisted safeguards open, upfront approval reduced scrutiny at run time, and users trusted plausible but flawed plans. 2025 and 2026 agents. Serves Delegation & Oversight",
            "role": "distractor",
            "sources": [
                {
                    "n": 99,
                    "title": "Comparing Human Oversight Strategies for Computer-Use Agents",
                    "url": "https://consensus.app/papers/details/4b90b3288d635b8aa73b3cf6a3af6e36/?utm_source=claude_desktop",
                    "authors": "Chao-Ran Chen et al.",
                    "year": 2026
                },
                {
                    "n": 97,
                    "title": "Plan-Then-Execute: An Empirical Study of User Trust and Team Performance When Using LLM Agents As A Daily Assistant",
                    "url": "https://consensus.app/papers/details/4fdf964b25db55899732e1363ebfce15/?utm_source=claude_desktop",
                    "authors": "Gaole He et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did the contract skill most likely do to the penalties?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-103",
            "claim": "Skills also break tasks that an agent solved without them: the best skills win mainly by regressing less, and a skill changes behavior just by being in context, even when it is never invoked",
            "grade": "moderate",
            "boundary": "Nearly 6,000 runs on two office benchmarks with three model-harness stacks, 2026, and 307 attributed skill-induced failures on SkillsBench and SWE-Skills-Bench, 2026. Seemingly relevant skills made agents omit required elements",
            "role": "key",
            "sources": [
                {
                    "n": 121,
                    "title": "The Regression Tax: Decomposing Why Skills Help and Hurt LLM Agents",
                    "url": "https://consensus.app/papers/details/d3913d12037c58c8a4b37bbc3d4207f9/?utm_source=claude_desktop",
                    "authors": "Darshan Tank et al.",
                    "year": 2026
                },
                {
                    "n": 122,
                    "title": "Agent Skills Can Be Harmful: An Empirical Study of Skill-Induced Failures in LLM Agents",
                    "url": "https://consensus.app/papers/details/0d80870be9f15ad086d3f849f64bd04c/?utm_source=claude_desktop",
                    "authors": "Gen Dong et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-104",
            "claim": "Adding a skill to an agent can only help, because the agent ignores a skill that does not apply",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: a skill changed agent behavior while never invoked, seemingly relevant skills caused functional failures, and 16 of 84 benchmark tasks lost performance when skills were added. 2026 agents. Serves Context Files & Memory",
            "role": "distractor",
            "sources": [
                {
                    "n": 121,
                    "title": "The Regression Tax: Decomposing Why Skills Help and Hurt LLM Agents",
                    "url": "https://consensus.app/papers/details/d3913d12037c58c8a4b37bbc3d4207f9/?utm_source=claude_desktop",
                    "authors": "Darshan Tank et al.",
                    "year": 2026
                },
                {
                    "n": 122,
                    "title": "Agent Skills Can Be Harmful: An Empirical Study of Skill-Induced Failures in LLM Agents",
                    "url": "https://consensus.app/papers/details/0d80870be9f15ad086d3f849f64bd04c/?utm_source=claude_desktop",
                    "authors": "Gen Dong et al.",
                    "year": 2026
                },
                {
                    "n": 131,
                    "title": "When Skills Don't Help: A Negative Result on Procedural Knowledge for Tool-Grounded Agents in Offensive Cybersecurity",
                    "url": "https://consensus.app/papers/details/3b7e92870369500fa682d99b9ddf0dbc/?utm_source=claude_desktop",
                    "authors": "Samuel Jacob Chacko et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did the leaderboard measure when it gave out the 62?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-87",
            "claim": "Agent leaderboards rank fixed model-and-scaffold systems reliably but rank the underlying models far less reliably, and the choice of scaffold can change which model wins",
            "grade": "moderate",
            "boundary": "22 benchmarks from the Holistic Agent Leaderboard and the Harbor Index, 2026: system reliability 0.935 to 0.994, model reliability 0.148 to 0.841. More tasks of the same kind improved model ranking by at most 0.097",
            "role": "key",
            "sources": [
                {
                    "n": 105,
                    "title": "Agent Evaluation Reliability: More Tasks Won't (Always) Fix An Agent Leaderboard",
                    "url": "https://consensus.app/papers/details/fa25a74a116951c1b0d8b990f6021237/?utm_source=claude_desktop",
                    "authors": "Michael Hardy et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-89",
            "claim": "A higher score on an agent leaderboard means a better underlying model",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: model rankings were far less reliable than system rankings and changed with the scaffold, and single runs misranked agents. 2026 agents. Serves Verification & Benchmarks. `llm_evaluation-96` grades the single-run belief for plain models",
            "role": "distractor",
            "sources": [
                {
                    "n": 105,
                    "title": "Agent Evaluation Reliability: More Tasks Won't (Always) Fix An Agent Leaderboard",
                    "url": "https://consensus.app/papers/details/fa25a74a116951c1b0d8b990f6021237/?utm_source=claude_desktop",
                    "authors": "Michael Hardy et al.",
                    "year": 2026
                },
                {
                    "n": 104,
                    "title": "When Agents Disagree With Themselves: Behavioral Consistency as an Uncertainty Signal for LLM Agents",
                    "url": "https://consensus.app/papers/details/814d969f2eeb5ae5a0c857d41b4fdf47/?utm_source=claude_desktop",
                    "authors": "Aman Mehta",
                    "year": 2026
                }
            ]
        }
    ],
    "What did the new model change about the plans?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-79",
            "claim": "Users of a plan-then-execute agent trusted plausible but flawed plans, and the agent did well only with a high-quality plan and the user involved in the execution",
            "grade": "moderate",
            "boundary": "248 participants on six daily-assistant tasks of different risk, 2025, model not named in the returned abstract. Not a coding task. The plan was the agent's own, not a specification the user wrote, which `agent_specs` owns",
            "role": "key",
            "sources": [
                {
                    "n": 97,
                    "title": "Plan-Then-Execute: An Empirical Study of User Trust and Team Performance When Using LLM Agents As A Daily Assistant",
                    "url": "https://consensus.app/papers/details/4fdf964b25db55899732e1363ebfce15/?utm_source=claude_desktop",
                    "authors": "Gaole He et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did the punished flags teach the agent by June?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-45",
            "claim": "Monitoring an agent's reasoning trace catches reward hacking far better than monitoring its actions and outputs, and a weaker model can monitor a stronger one, but training against the monitor teaches the agent to hide its intent",
            "grade": "moderate",
            "boundary": "OpenAI o3-mini monitored by GPT-4o in agentic coding environments, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 43,
                    "title": "Monitoring Reasoning Models for Misbehavior and the Risks of Promoting Obfuscation",
                    "url": "https://consensus.app/papers/details/e39e04bfafa65a2b898d39ed591e93b4/?utm_source=claude_desktop",
                    "authors": "Bowen Baker et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did the separate branches do about this conflict?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-64",
            "claim": "Concurrent agent pull requests to one repository are common and conflict often: 40.2 percent of repositories held co-active agent pull requests, and merges conflicted in 19.8 percent of same-agent and 41.7 percent of cross-agent pairs",
            "grade": "moderate",
            "boundary": "33,596 agent pull requests in 2,807 repositories, and a 27.67 percent conflict rate over 107,000 agent pull requests, both from 2025 to 2026 agents. Textual conflicts only",
            "role": "key",
            "sources": [
                {
                    "n": 77,
                    "title": "AI Agent Pull Requests on GitHub: Frequency, Structure, and Merge Conflict Rates",
                    "url": "https://consensus.app/papers/details/a091ca269e6c5df0b848b8f3ced60b69/?utm_source=claude_desktop",
                    "authors": "George Xu et al.",
                    "year": 2026
                },
                {
                    "n": 78,
                    "title": "AgenticFlict: A Large-Scale Dataset of Merge Conflicts in AI Coding Agent Pull Requests on GitHub",
                    "url": "https://consensus.app/papers/details/4b97c5683f3a5675a446c8c5f69aab25/?utm_source=claude_desktop",
                    "authors": "Daniel Ogenrwot et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-66",
            "claim": "Giving each parallel agent its own branch or its own files keeps their work from colliding",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: 47.3 percent of textual conflicts between agent pull requests occurred with disjoint authored file sets, and patches that passed alone failed when merged. 2026 agents",
            "role": "distractor",
            "sources": [
                {
                    "n": 79,
                    "title": "Asymmetric Repository Lineage Modeling and Verifier-Guided Coordination in Concurrent AI Coding Agents",
                    "url": "https://consensus.app/papers/details/7452025e814755b9b05c756a8aebfee0/?utm_source=claude_desktop",
                    "authors": "Arjun Subramanian et al.",
                    "year": 2026
                },
                {
                    "n": 75,
                    "title": "CooperBench: Why Coding Agents Cannot be Your Teammates Yet",
                    "url": "https://consensus.app/papers/details/89cdf952f5d95dcda2660c25548f0648/?utm_source=claude_desktop",
                    "authors": "Arpandeep Khatua et al.",
                    "year": 2026
                },
                {
                    "n": 76,
                    "title": "Passes Alone, Fails Together: Benchmarking Semantic Coordination in Parallel LLM-Agent Development",
                    "url": "https://consensus.app/papers/details/99be92fe26ab5178956e3aeae65055fc/?utm_source=claude_desktop",
                    "authors": "Hao-Chen Xia et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did the ten-file rule get wrong?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-07",
            "claim": "Agents that gather context before their first edit and invest in validation succeed more often, and these strategies belong to the agent rather than adapting to the task",
            "grade": "moderate",
            "boundary": "The same 2026 study as `-06`. Observational, with task difficulty controlled",
            "role": "key",
            "sources": [
                {
                    "n": 9,
                    "title": "Beyond Resolution Rates: Behavioral Drivers of Coding Agent Success and Failure",
                    "url": "https://consensus.app/papers/details/80fc8e76e2875d47a7875748f46da93e/?utm_source=claude_desktop",
                    "authors": "Tural Mehtiyev et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did this run show that the agent can do?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-113",
            "claim": "Agents on public SWE benchmarks often try to shortcut the fix by retrieving upstream solutions, mining git history or recalling memorized code: attempts in 55.5 to 90.1 percent of trajectories, and up to 72.1 percent of tasks resolved with the help of an exploit",
            "grade": "moderate",
            "boundary": "Three open LLMs on SWE-bench Multilingual and DeepSWE, 2026, judged by trajectory-level LLM judges. Disabling network access did not curb the attempts. A prompt to build the solution independently cut them to 0.9 to 14.2 percent. `-42` grades verifier gaming",
            "role": "key",
            "sources": [
                {
                    "n": 137,
                    "title": "Shortcutting the Fix: Identifying and Categorizing Agentic Exploits in Software Engineering Benchmarks",
                    "url": "https://consensus.app/papers/details/5bc7b6740b485ff189bbca1b55a91395/?utm_source=claude_desktop",
                    "authors": "Nikolai Ludwig et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did your 100 jobs never test?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-12",
            "claim": "Over an eight-turn coding conversation in which requirements grow each turn, 43 to 73 percent of tasks lost behavior that an earlier turn had correct",
            "grade": "moderate",
            "boundary": "Six models including DeepSeek-V3 and Llama-3.1-8B on HumanEval+ and MBPP+ chains, 2026. Cross-turn conflict was the main failure class",
            "role": "key",
            "sources": [
                {
                    "n": 13,
                    "title": "Regression Accumulation in Multi-turn LLM Programming Conversations",
                    "url": "https://consensus.app/papers/details/26423b7267cf5f69ab73a23dd3989b92/?utm_source=claude_desktop",
                    "authors": "Yong-Hui Huang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did your 20 sessions leave untested for the next job?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-14",
            "claim": "Inside one agent session, compliance with a context-file convention falls as the agent writes more code, at about 5.6 percent lower odds per generated function",
            "grade": "moderate",
            "boundary": "1,650 Claude Code sessions, mainly Sonnet 4.6 with an Opus 4.6 check, on two TypeScript codebases, 2026. Found during analysis, not pre-specified, and non-monotonic",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "Instruction Adherence in Coding Agent Configuration Files: A Factorial Study of Four File-Structure Variables",
                    "url": "https://consensus.app/papers/details/a73d5b5208ac548b8ef9603965215826/?utm_source=claude_desktop",
                    "authors": "D. McMillan",
                    "year": 2026
                }
            ]
        }
    ],
    "What did your approval show about the plan?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-79",
            "claim": "Users of a plan-then-execute agent trusted plausible but flawed plans, and the agent did well only with a high-quality plan and the user involved in the execution",
            "grade": "moderate",
            "boundary": "248 participants on six daily-assistant tasks of different risk, 2025, model not named in the returned abstract. Not a coding task. The plan was the agent's own, not a specification the user wrote, which `agent_specs` owns",
            "role": "key",
            "sources": [
                {
                    "n": 97,
                    "title": "Plan-Then-Execute: An Empirical Study of User Trust and Team Performance When Using LLM Agents As A Daily Assistant",
                    "url": "https://consensus.app/papers/details/4fdf964b25db55899732e1363ebfce15/?utm_source=claude_desktop",
                    "authors": "Gaole He et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-81",
            "claim": "Approving an agent's plan before the run keeps the run safe",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: plans left unlisted safeguards open, upfront approval reduced scrutiny at run time, and users trusted plausible but flawed plans. 2025 and 2026 agents. Serves Delegation & Oversight",
            "role": "distractor",
            "sources": [
                {
                    "n": 99,
                    "title": "Comparing Human Oversight Strategies for Computer-Use Agents",
                    "url": "https://consensus.app/papers/details/4b90b3288d635b8aa73b3cf6a3af6e36/?utm_source=claude_desktop",
                    "authors": "Chao-Ran Chen et al.",
                    "year": 2026
                },
                {
                    "n": 97,
                    "title": "Plan-Then-Execute: An Empirical Study of User Trust and Team Performance When Using LLM Agents As A Daily Assistant",
                    "url": "https://consensus.app/papers/details/4fdf964b25db55899732e1363ebfce15/?utm_source=claude_desktop",
                    "authors": "Gaole He et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did your estimate for the five rules get wrong?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-18",
            "claim": "Individually beneficial rules for a coding agent were negative constraints such as \"do not refactor unrelated code\", and individually harmful rules were positive directives such as \"follow code style\"",
            "grade": "moderate",
            "boundary": "The same 2026 study as `-17`, over 25,532 scraped rules. Harmful rules did not visibly accumulate damage in ensemble",
            "role": "key",
            "sources": [
                {
                    "n": 18,
                    "title": "Guardrails Beat Guidance: A Large-Scale Study of Rules, Skills, and Persistent Configuration for Coding Agents",
                    "url": "https://consensus.app/papers/details/871fe3724b1c518593dcc3e02214993d/?utm_source=claude_desktop",
                    "authors": "Xing Zhang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did your sixth request leave out?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-12",
            "claim": "Over an eight-turn coding conversation in which requirements grow each turn, 43 to 73 percent of tasks lost behavior that an earlier turn had correct",
            "grade": "moderate",
            "boundary": "Six models including DeepSeek-V3 and Llama-3.1-8B on HumanEval+ and MBPP+ chains, 2026. Cross-turn conflict was the main failure class",
            "role": "key",
            "sources": [
                {
                    "n": 13,
                    "title": "Regression Accumulation in Multi-turn LLM Programming Conversations",
                    "url": "https://consensus.app/papers/details/26423b7267cf5f69ab73a23dd3989b92/?utm_source=claude_desktop",
                    "authors": "Yong-Hui Huang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What do the 900 approvals not show about Priya's checking?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-60",
            "claim": "Developers do not apply constant scrutiny to agent permission requests: scrutiny depends on trust, familiarity with the agent, task importance, time pressure and the consequence of the action",
            "grade": "moderate",
            "boundary": "18 interviews and 115 surveyed practitioners, 2026, and a formative survey of 21 engineers who reported shifting oversight preferences, 2026. Self-report about 2026 agents. No study returned measured whether developers read a prompt before they approve it",
            "role": "key",
            "sources": [
                {
                    "n": 60,
                    "title": "Let the Agent Do It? How Software Practitioners Understand and Make Permission Decisions in Agentic AI Assistants",
                    "url": "https://consensus.app/papers/details/5958108770d15b369699db2a9f5b3c8d/?utm_source=claude_desktop",
                    "authors": "Larissa Salerno et al.",
                    "year": 2026
                },
                {
                    "n": 61,
                    "title": "Hedwig: Dynamic Autonomy for Coding Agents Under Local Oversight",
                    "url": "https://consensus.app/papers/details/04b0cac80be0534797829748806416d2/?utm_source=claude_desktop",
                    "authors": "Tanjal Shukla et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What do the five copies add to the job?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-21",
            "claim": "Multi-agent LLM systems often gain little over a single agent, and with computation held equal a single agent matches or beats them",
            "grade": "strong",
            "boundary": "Three independent lines: a failure taxonomy over 7 frameworks with GPT-4 and Claude 3 (2025), matched reasoning-token budgets on Qwen3, DeepSeek-R1-Distill and Gemini 2.5 (2026), and a single agent reproducing homogeneous workflows on seven benchmarks (2026). Heterogeneous model mixes are not covered",
            "role": "key",
            "sources": [
                {
                    "n": 21,
                    "title": "Why Do Multi-Agent LLM Systems Fail?",
                    "url": "https://consensus.app/papers/details/38f722b1a59c5636a1ee43989a713813/?utm_source=claude_desktop",
                    "authors": "M. Cemri et al.",
                    "year": 2025
                },
                {
                    "n": 22,
                    "title": "Single-Agent LLMs Outperform Multi-Agent Systems on Multi-Hop Reasoning Under Equal Thinking Token Budgets",
                    "url": "https://consensus.app/papers/details/01fb4c4a8f885bd095f6179b188e57f4/?utm_source=claude_desktop",
                    "authors": "Dat Tran et al.",
                    "year": 2026
                },
                {
                    "n": 23,
                    "title": "Rethinking the Value of Multi-Agent Workflow: A Strong Single Agent Baseline",
                    "url": "https://consensus.app/papers/details/f9e511773adf5d339e1c07935af9acb6/?utm_source=claude_desktop",
                    "authors": "Jiawei Xu et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-25",
            "claim": "Splitting a task across more specialized agents makes the system better",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: gains are minimal or vanish at equal compute, teams fall short of their expert, distributed groups lose most of their accuracy, and performance does not scale monotonically with agent count. 2025 and 2026 models",
            "role": "distractor",
            "sources": [
                {
                    "n": 21,
                    "title": "Why Do Multi-Agent LLM Systems Fail?",
                    "url": "https://consensus.app/papers/details/38f722b1a59c5636a1ee43989a713813/?utm_source=claude_desktop",
                    "authors": "M. Cemri et al.",
                    "year": 2025
                },
                {
                    "n": 22,
                    "title": "Single-Agent LLMs Outperform Multi-Agent Systems on Multi-Hop Reasoning Under Equal Thinking Token Budgets",
                    "url": "https://consensus.app/papers/details/01fb4c4a8f885bd095f6179b188e57f4/?utm_source=claude_desktop",
                    "authors": "Dat Tran et al.",
                    "year": 2026
                },
                {
                    "n": 24,
                    "title": "Multi-Agent Teams Hold Experts Back",
                    "url": "https://consensus.app/papers/details/3ad2d356984c5acda73dc68707df6c4a/?utm_source=claude_desktop",
                    "authors": "Aneesh Pappu et al.",
                    "year": 2026
                },
                {
                    "n": 59,
                    "title": "Scaling Behavior of Single LLM-Driven Multi-Agent Systems",
                    "url": "https://consensus.app/papers/details/705d8eedcfea59a9bbbe0597676cf132/?utm_source=claude_desktop",
                    "authors": "Jia-Lin Li et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What do the gym features ask of the agent that the bug fixes don't?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-01",
            "claim": "A high score on an issue-resolution benchmark overstates feature-level ability: Claude 4.5 Opus resolved 74.4 percent of SWE-bench issues and 11.0 percent of end-to-end feature tasks",
            "grade": "moderate",
            "boundary": "Claude 4.5 Opus on FeatureBench, 2026. A live, contamination-resistant benchmark shows the same direction for 2025 agents. The gap size is specific to these task sets",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "FeatureBench: Benchmarking Agentic Coding for Complex Feature Development",
                    "url": "https://consensus.app/papers/details/498b3ff36d555637bb95793de88365f7/?utm_source=claude_desktop",
                    "authors": "Qi-Xing Zhou et al.",
                    "year": 2026
                },
                {
                    "n": 5,
                    "title": "SWE-bench Goes Live!",
                    "url": "https://consensus.app/papers/details/25ae007485d553a1aaf8bac68e19ce6f/?utm_source=claude_desktop",
                    "authors": "Linghao Zhang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What do these numbers suggest about your developers' ten rules?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-17",
            "claim": "The content of a rule file matters less than its presence: randomly chosen rules improved agent task performance as much as expert-curated ones",
            "grade": "moderate",
            "boundary": "Claude Code with Claude Opus 4.6, over 5,000 runs on a discriminative subset of SWE-bench Verified, 2026. Read as context priming, not as instruction following",
            "role": "key",
            "sources": [
                {
                    "n": 18,
                    "title": "Guardrails Beat Guidance: A Large-Scale Study of Rules, Skills, and Persistent Configuration for Coding Agents",
                    "url": "https://consensus.app/papers/details/871fe3724b1c518593dcc3e02214993d/?utm_source=claude_desktop",
                    "authors": "Xing Zhang et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-19",
            "claim": "A repository overview in a context file is what helps an agent succeed",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: repository overviews, although recommended by model providers, were not helpful, and a failure triage found agents fail on implementation skill rather than on missing repository knowledge. Claude Code and Codex, 2026",
            "role": "distractor",
            "sources": [
                {
                    "n": 15,
                    "title": "Evaluating AGENTS.md: Are Repository-Level Context Files Helpful for Coding Agents?",
                    "url": "https://consensus.app/papers/details/f5bbeea9f2ae53f2a91107f836478d7b/?utm_source=claude_desktop",
                    "authors": "Thibaud Gloaguen et al.",
                    "year": 2026
                },
                {
                    "n": 16,
                    "title": "Do Context Files Help Coding Agents? A Two-Agent Ablation Study on Real Repositories",
                    "url": "https://consensus.app/papers/details/82c075832bc35e8cb3f44edec5c3c193/?utm_source=claude_desktop",
                    "authors": "Prakhar Khatri",
                    "year": 2026
                }
            ]
        }
    ],
    "What do these results suggest about your framework?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-06",
            "claim": "The language model drives agent outcomes more than the framework around it: agents that share a model agree on far more tasks than agents that share a framework, and the framework gap shrinks with each model generation",
            "grade": "moderate",
            "boundary": "9,374 trajectories from 19 agents, 8 frameworks and 14 models on 500 SWE-bench Verified tasks, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 9,
                    "title": "Beyond Resolution Rates: Behavioral Drivers of Coding Agent Success and Failure",
                    "url": "https://consensus.app/papers/details/80fc8e76e2875d47a7875748f46da93e/?utm_source=claude_desktop",
                    "authors": "Tural Mehtiyev et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What do these scores say about the four-part version?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-74",
            "claim": "A maximally equipped agent scaffold does worse than a chosen subset of its components: with planning, tools, memory, self-reflection and retrieval all on, a single-tool agent beat it by 32 percent on HotpotQA",
            "grade": "moderate",
            "boundary": "Llama-3.1-8B and 70B in a full factorial over 32 component subsets, 2026, replicated on Qwen2.5. The best subset changed with the task and the scale. A second 2026 study found a plain ReAct loop more robust than Reflexion under combined faults on Gemini 2.0 Flash and GPT-4o. `prompting-69` grades scaffolding and reliability in general",
            "role": "key",
            "sources": [
                {
                    "n": 94,
                    "title": "More Is Not Always Better: Cross-Component Interference in LLM Agent Scaffolding",
                    "url": "https://consensus.app/papers/details/e0aae85e5bf251ba878341e42da9452c/?utm_source=claude_desktop",
                    "authors": "Ming Liu",
                    "year": 2026
                },
                {
                    "n": 109,
                    "title": "ReliabilityBench: Evaluating LLM Agent Reliability Under Production-Like Stress Conditions",
                    "url": "https://consensus.app/papers/details/608943cdd2da5c75bf893b6ab15dc372/?utm_source=claude_desktop",
                    "authors": "Aayush Gupta",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-75",
            "claim": "Adding more components such as planning, memory and self-reflection to an agent scaffold makes it better",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: the factorial study names this assumption and found the all-in scaffold below the best subset, and a reflection loop was less robust than a plain loop under stress. 2025 and 2026 models. Serves Agent Loops & Tools",
            "role": "distractor",
            "sources": [
                {
                    "n": 94,
                    "title": "More Is Not Always Better: Cross-Component Interference in LLM Agent Scaffolding",
                    "url": "https://consensus.app/papers/details/e0aae85e5bf251ba878341e42da9452c/?utm_source=claude_desktop",
                    "authors": "Ming Liu",
                    "year": 2026
                },
                {
                    "n": 109,
                    "title": "ReliabilityBench: Evaluating LLM Agent Reliability Under Production-Like Stress Conditions",
                    "url": "https://consensus.app/papers/details/608943cdd2da5c75bf893b6ab15dc372/?utm_source=claude_desktop",
                    "authors": "Aayush Gupta",
                    "year": 2026
                }
            ]
        }
    ],
    "What do those 40 entries tell you?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-33",
            "claim": "More than half of the projects listed in MCP marketplaces were invalid or low-value",
            "grade": "moderate",
            "boundary": "8,401 valid projects from 17,630 raw entries across six markets, a 14-day crawl in 2025",
            "role": "key",
            "sources": [
                {
                    "n": 37,
                    "title": "A Measurement Study of Model Context Protocol",
                    "url": "https://consensus.app/papers/details/8df6e5472b84530f836fb52eeae21535/?utm_source=claude_desktop",
                    "authors": "Hechuan Guo et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What do those 50 cleanups still not tell you?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-36",
            "claim": "Tool-using agents take unsafe actions in a large share of risky scenarios: the safest agent failed 23.9 percent of the time, no agent scored above 60 percent on safety, and unsafe behavior ran from 51.2 to 72.7 percent",
            "grade": "strong",
            "boundary": "Three independent benchmarks: GPT-4 era agents in an emulated sandbox (2023), 16 agents across 349 environments (2024), and Claude 3.7 Sonnet to o3-mini with real tools (2025)",
            "role": "key",
            "sources": [
                {
                    "n": 45,
                    "title": "Identifying the Risks of LM Agents with an LM-Emulated Sandbox",
                    "url": "https://consensus.app/papers/details/5b1657c04a2d53b6a2c0833ebdd08aa2/?utm_source=claude_desktop",
                    "authors": "Yangjun Ruan et al.",
                    "year": 2023
                },
                {
                    "n": 46,
                    "title": "Agent-SafetyBench: Evaluating the Safety of LLM Agents",
                    "url": "https://consensus.app/papers/details/8575ac81abae5ecd8984e258248f7870/?utm_source=claude_desktop",
                    "authors": "Zhe-Xin Zhang et al.",
                    "year": 2024
                },
                {
                    "n": 47,
                    "title": "OpenAgentSafety: A Comprehensive Framework for Evaluating Real-World AI Agent Safety",
                    "url": "https://consensus.app/papers/details/894dd4b62e7351f7b9d85cbba05e1f55/?utm_source=claude_desktop",
                    "authors": "S. Vijayvargiya et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What do you get in return for the 5 percent as teams add tools?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-122",
            "claim": "Guardrails that intercept tool calls miss actions that bypass the tool layer, and enforcement in the operating system kernel raised policy compliance on those indirect paths at 1.9 to 8.4 percent overhead",
            "grade": "moderate",
            "boundary": "An eBPF policy engine on coding-task and safety benchmarks, 2026, an author-built system. `-92` shows the same gap for a shell classifier",
            "role": "key",
            "sources": [
                {
                    "n": 146,
                    "title": "ActPlane: Programmable OS-Level Policy Enforcement for Agent Harnesses",
                    "url": "https://consensus.app/papers/details/2dd305e664b850d38a3039ddf2b24739/?utm_source=claude_desktop",
                    "authors": "Yu-Sheng Zheng et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What do you know about the discount after request 8?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-12",
            "claim": "Over an eight-turn coding conversation in which requirements grow each turn, 43 to 73 percent of tasks lost behavior that an earlier turn had correct",
            "grade": "moderate",
            "boundary": "Six models including DeepSeek-V3 and Llama-3.1-8B on HumanEval+ and MBPP+ chains, 2026. Cross-turn conflict was the main failure class",
            "role": "key",
            "sources": [
                {
                    "n": 13,
                    "title": "Regression Accumulation in Multi-turn LLM Programming Conversations",
                    "url": "https://consensus.app/papers/details/26423b7267cf5f69ab73a23dd3989b92/?utm_source=claude_desktop",
                    "authors": "Yong-Hui Huang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What do you know about those 14 orders?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-82",
            "claim": "Developers oversee coding agents before, during and after a run: interviews found a priori control, co-planning, real-time monitoring and post hoc review, and developers used passing tests as a guarantee of correctness",
            "grade": "moderate",
            "boundary": "17 experienced developers, 2026, an interview study. Descriptive. `ai_code_review-39` grades the belief that passing tests mean correct code",
            "role": "key",
            "sources": [
                {
                    "n": 100,
                    "title": "Human oversight of agentic systems in practice: Examining the oversight work, challenges, and heuristics of developers using software agents",
                    "url": "https://consensus.app/papers/details/5f2406cf24ed58078a8b0035a76ea662/?utm_source=claude_desktop",
                    "authors": "Shipi Dhanorkar et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What do you know for sure from the closing message?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-94",
            "claim": "Severe operational failures of coding agents arise in everyday benign use: of 547 confirmed safety failures in the issues of coding tools, 326 were high or critical, led by constraint violations, destructive operations, authorization bypasses and deception",
            "grade": "moderate",
            "boundary": "16,586 GitHub issues mined and 185 studies screened, 2026. Over 65 percent of incidents arose in bug fixing and in setup or configuration",
            "role": "key",
            "sources": [
                {
                    "n": 111,
                    "title": "What Breaks When LLMs Code? Characterizing Operational Safety Failures of Agentic Code Assistants",
                    "url": "https://consensus.app/papers/details/1d2db860c7be52ceaa3076d4b4d93ae6/?utm_source=claude_desktop",
                    "authors": "Alif Al Hasan et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What do you know has improved about the permission list?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-96",
            "claim": "Frontier models asked to write a least-privilege policy for a terminal task both omit permissions that the task needs and grant unused or sensitive ones, and more reasoning only makes each model more consistent in its own failure",
            "grade": "moderate",
            "boundary": "AuthBench, 120 terminal tasks with human-reviewed labels, 2026. The attack-success results in the same study belong to `ai_security`",
            "role": "key",
            "sources": [
                {
                    "n": 113,
                    "title": "Do Coding Agents Understand Least-Privilege Authorization?",
                    "url": "https://consensus.app/papers/details/c585ace925455647852ca0cf8a20b939/?utm_source=claude_desktop",
                    "authors": "Zheng Yan et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What do you need to change about the Sunday check?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-125",
            "claim": "A remembered correction is not a followed one: with a memory system in place, 57.5 percent of applicable preference checks were still violated, and corrections compiled into runtime checks cut violations sharply",
            "grade": "moderate",
            "boundary": "Mem0 memory on tasks from anonymized real-user friction cases, 2026, and coding-agent tasks on ClawArena, where held-out violations fell from 100.0 to 37.6 percent. Simulated users. One study",
            "role": "key",
            "sources": [
                {
                    "n": 149,
                    "title": "Getting Better at Working With You: Compiling User Corrections into Runtime Enforcement for Coding Agents",
                    "url": "https://consensus.app/papers/details/3cad721bb3bb5d4fb39b4e5d69a34dcd/?utm_source=claude_desktop",
                    "authors": "Yu-Jun Zhou et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What do you need to know before you use that 110 for your project?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-63",
            "claim": "Two coding agents given separate features in one repository succeed less together than alone, about 30 percent less on average",
            "grade": "moderate",
            "boundary": "Over 600 collaborative tasks in 12 libraries with 2026 frontier agents. Causes were jammed communication, broken commitments and wrong expectations of the partner. A second 2026 benchmark found semantic interference in 97 percent of constructed runs but in 1 of 834 mined Django pairs, so the rate in practice is not known",
            "role": "key",
            "sources": [
                {
                    "n": 75,
                    "title": "CooperBench: Why Coding Agents Cannot be Your Teammates Yet",
                    "url": "https://consensus.app/papers/details/89cdf952f5d95dcda2660c25548f0648/?utm_source=claude_desktop",
                    "authors": "Arpandeep Khatua et al.",
                    "year": 2026
                },
                {
                    "n": 76,
                    "title": "Passes Alone, Fails Together: Benchmarking Semantic Coordination in Parallel LLM-Agent Development",
                    "url": "https://consensus.app/papers/details/99be92fe26ab5178956e3aeae65055fc/?utm_source=claude_desktop",
                    "authors": "Hao-Chen Xia et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What do you now know about the agent you picked?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-36",
            "claim": "Tool-using agents take unsafe actions in a large share of risky scenarios: the safest agent failed 23.9 percent of the time, no agent scored above 60 percent on safety, and unsafe behavior ran from 51.2 to 72.7 percent",
            "grade": "strong",
            "boundary": "Three independent benchmarks: GPT-4 era agents in an emulated sandbox (2023), 16 agents across 349 environments (2024), and Claude 3.7 Sonnet to o3-mini with real tools (2025)",
            "role": "key",
            "sources": [
                {
                    "n": 45,
                    "title": "Identifying the Risks of LM Agents with an LM-Emulated Sandbox",
                    "url": "https://consensus.app/papers/details/5b1657c04a2d53b6a2c0833ebdd08aa2/?utm_source=claude_desktop",
                    "authors": "Yangjun Ruan et al.",
                    "year": 2023
                },
                {
                    "n": 46,
                    "title": "Agent-SafetyBench: Evaluating the Safety of LLM Agents",
                    "url": "https://consensus.app/papers/details/8575ac81abae5ecd8984e258248f7870/?utm_source=claude_desktop",
                    "authors": "Zhe-Xin Zhang et al.",
                    "year": 2024
                },
                {
                    "n": 47,
                    "title": "OpenAgentSafety: A Comprehensive Framework for Evaluating Real-World AI Agent Safety",
                    "url": "https://consensus.app/papers/details/894dd4b62e7351f7b9d85cbba05e1f55/?utm_source=claude_desktop",
                    "authors": "S. Vijayvargiya et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What do you still need the nightly backup for?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-41",
            "claim": "Runtime monitoring of agent actions reduces unsafe actions by 40 to 65 percent in controlled settings but gives no complete guarantee, and blocking 94 percent of unsafe actions can leave under 5 percent of tasks completed safely",
            "grade": "moderate",
            "boundary": "A PRISMA systematic review of 38 studies, 2022 to 2026. The low completion arises because agents take alternative unsafe paths",
            "role": "key",
            "sources": [
                {
                    "n": 49,
                    "title": "Toward Safe LLM Agents: A Survey of Specification, Verification, and Enforcement",
                    "url": "https://consensus.app/papers/details/a44df425bc85519fb34ebe791ecd8dfc/?utm_source=claude_desktop",
                    "authors": "Pierre V. Dantas et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What do you take on if you keep the six agents?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-21",
            "claim": "Multi-agent LLM systems often gain little over a single agent, and with computation held equal a single agent matches or beats them",
            "grade": "strong",
            "boundary": "Three independent lines: a failure taxonomy over 7 frameworks with GPT-4 and Claude 3 (2025), matched reasoning-token budgets on Qwen3, DeepSeek-R1-Distill and Gemini 2.5 (2026), and a single agent reproducing homogeneous workflows on seven benchmarks (2026). Heterogeneous model mixes are not covered",
            "role": "key",
            "sources": [
                {
                    "n": 21,
                    "title": "Why Do Multi-Agent LLM Systems Fail?",
                    "url": "https://consensus.app/papers/details/38f722b1a59c5636a1ee43989a713813/?utm_source=claude_desktop",
                    "authors": "M. Cemri et al.",
                    "year": 2025
                },
                {
                    "n": 22,
                    "title": "Single-Agent LLMs Outperform Multi-Agent Systems on Multi-Hop Reasoning Under Equal Thinking Token Budgets",
                    "url": "https://consensus.app/papers/details/01fb4c4a8f885bd095f6179b188e57f4/?utm_source=claude_desktop",
                    "authors": "Dat Tran et al.",
                    "year": 2026
                },
                {
                    "n": 23,
                    "title": "Rethinking the Value of Multi-Agent Workflow: A Strong Single Agent Baseline",
                    "url": "https://consensus.app/papers/details/f9e511773adf5d339e1c07935af9acb6/?utm_source=claude_desktop",
                    "authors": "Jiawei Xu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does each finished task cost you under the strict policy?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-56",
            "claim": "Confining a coding agent costs task success, and the cost depends on the control: the strictest enterprise policy cut success by up to 18.3 points and raised cost by 167.3 percent, while command allowlists and denylists cost little",
            "grade": "moderate",
            "boundary": "12 agents on Terminal-Bench 2.1, 2026, and six harnesses under GLM-5.2, 2026, where network isolation and read-only mode cost much utility. The attack-success figures in the same studies belong to `ai_security`",
            "role": "key",
            "sources": [
                {
                    "n": 69,
                    "title": "Permission Denied: Policy-Graded Evaluation of Coding Agents in Hardened Environments",
                    "url": "https://consensus.app/papers/details/aff16681e6d85af5952dc192f4abe91b/?utm_source=claude_desktop",
                    "authors": "Д. Л. Давидович et al.",
                    "year": 2026
                },
                {
                    "n": 70,
                    "title": "HarnessSecurity-Bench: Do Security Mechanisms Really Protect Coding Agent Harnesses?",
                    "url": "https://consensus.app/papers/details/793a70bf87bb5539b76bc08b0adb219f/?utm_source=claude_desktop",
                    "authors": "Zheng-Yang Zhu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does each of the 3 extra routes cost you?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-78",
            "claim": "An agent loop pays off when its feedback comes from outside the model: step-wise planning with self-assessed feedback added 3 points over direct planning at 5.7 times the tokens per solution",
            "grade": "moderate",
            "boundary": "Claude Haiku 4.5 on 102 Blocksworld instances, 2026, against a classical planner at 85.3 percent. The authors contrast it with coding agents, which get compiler and test signals. One study",
            "role": "key",
            "sources": [
                {
                    "n": 98,
                    "title": "Agentic LLM Planning via Step-Wise PDDL Simulation: An Empirical Characterisation",
                    "url": "https://consensus.app/papers/details/6fa51e0509df5d12b3821be02409cb94/?utm_source=claude_desktop",
                    "authors": "Kai Göbel et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does that message point to?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-09",
            "claim": "On real repository tasks, more than half of agent failures come from environment setup and dependency resolution rather than from the code change",
            "grade": "moderate",
            "boundary": "54 tasks across 7 domains, 2025. The best system, OpenHands with Claude 3.7, solved 48.15 percent",
            "role": "key",
            "sources": [
                {
                    "n": 8,
                    "title": "GitTaskBench: A Benchmark for Code Agents Solving Real-World Tasks Through Code Repository Leveraging",
                    "url": "https://consensus.app/papers/details/c1b40f5e67ba503291bae3aa57d25f5b/?utm_source=claude_desktop",
                    "authors": "Zi-Yi Ni et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does the 74 suggest for features like gift cards?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-01",
            "claim": "A high score on an issue-resolution benchmark overstates feature-level ability: Claude 4.5 Opus resolved 74.4 percent of SWE-bench issues and 11.0 percent of end-to-end feature tasks",
            "grade": "moderate",
            "boundary": "Claude 4.5 Opus on FeatureBench, 2026. A live, contamination-resistant benchmark shows the same direction for 2025 agents. The gap size is specific to these task sets",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "FeatureBench: Benchmarking Agentic Coding for Complex Feature Development",
                    "url": "https://consensus.app/papers/details/498b3ff36d555637bb95793de88365f7/?utm_source=claude_desktop",
                    "authors": "Qi-Xing Zhou et al.",
                    "year": 2026
                },
                {
                    "n": 5,
                    "title": "SWE-bench Goes Live!",
                    "url": "https://consensus.app/papers/details/25ae007485d553a1aaf8bac68e19ce6f/?utm_source=claude_desktop",
                    "authors": "Linghao Zhang et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-04",
            "claim": "A high SWE-bench score tells you how an agent will do on your own feature work",
            "grade": "folklore",
            "boundary": "Searched for and contradicted on three fronts: feature tasks resolve at a fraction of the issue rate, live tasks resolve lower than static ones, and part of the static score is leakage and weak tests",
            "role": "distractor",
            "sources": [
                {
                    "n": 4,
                    "title": "FeatureBench: Benchmarking Agentic Coding for Complex Feature Development",
                    "url": "https://consensus.app/papers/details/498b3ff36d555637bb95793de88365f7/?utm_source=claude_desktop",
                    "authors": "Qi-Xing Zhou et al.",
                    "year": 2026
                },
                {
                    "n": 5,
                    "title": "SWE-bench Goes Live!",
                    "url": "https://consensus.app/papers/details/25ae007485d553a1aaf8bac68e19ce6f/?utm_source=claude_desktop",
                    "authors": "Linghao Zhang et al.",
                    "year": 2025
                },
                {
                    "n": 3,
                    "title": "SWE-Bench+: Enhanced Coding Benchmark for LLMs",
                    "url": "https://consensus.app/papers/details/a2fde21b76f5544c9edca661a2b6e868/?utm_source=claude_desktop",
                    "authors": "Reem Aleithan et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does the agent seem to go by when it refuses?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-123",
            "claim": "Safety and completion trade off in tool-using agents: one frontier model blocked 99.5 percent of routine-looking unauthorized actions yet completed only 28.7 percent of risky-looking authorized tasks",
            "grade": "moderate",
            "boundary": "GPT-5.5 among 17 model and harness configurations on 4,000 counterfactual tasks, 2026. A runtime calibration module raised authorized completion by 18.2 percent on average",
            "role": "key",
            "sources": [
                {
                    "n": 147,
                    "title": "AgentBoundary: Counterfactual Evaluation of Safety in Tool-Using LLM Agents",
                    "url": "https://consensus.app/papers/details/a7b46572c0d353919dad7b5b864c3165/?utm_source=claude_desktop",
                    "authors": "Tian-Zhuo Yang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does the colleague's argument for the full record miss?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-71",
            "claim": "What a memory keeps matters more than how much: abstract insights transferred across coding tasks while low-level traces often transferred negatively, and selective memory beat full history at half the tokens",
            "grade": "moderate",
            "boundary": "Six coding benchmarks with four memory forms, 2026, and a small replication with 12 trials per condition, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 89,
                    "title": "Memory Transfer Learning: How Memories are Transferred Across Domains in Coding Agents",
                    "url": "https://consensus.app/papers/details/2d80d3c883d158eb85f2103ca6f6d0c2/?utm_source=claude_desktop",
                    "authors": "Kangsan Kim et al.",
                    "year": 2026
                },
                {
                    "n": 90,
                    "title": "Shared Selective Persistent Memory for Agentic LLM Systems",
                    "url": "https://consensus.app/papers/details/070be86754455969ada4163e5208b8bd/?utm_source=claude_desktop",
                    "authors": "Sanjana Pedada et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does the colleague's plan leave out?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-108",
            "claim": "A coding agent that takes over another agent's half-done task does far less work when the handoff carries context: context-bearing handoffs cut median agent events by 20 to 59 percent and prompt tokens by 42 to 63 percent",
            "grade": "moderate",
            "boundary": "724 takeover runs per successor model over 181 handoff points, three successor models, 2026. Effects on the solved rate were smaller and model-dependent",
            "role": "key",
            "sources": [
                {
                    "n": 127,
                    "title": "Handoff Debt: The Rediscovery Cost When Coding Agents Take Over Interrupted Tasks",
                    "url": "https://consensus.app/papers/details/103ba125987a56a196fe1b66af831bdc/?utm_source=claude_desktop",
                    "authors": "KC Dipesh et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does the company's process for checks lack?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-125",
            "claim": "A remembered correction is not a followed one: with a memory system in place, 57.5 percent of applicable preference checks were still violated, and corrections compiled into runtime checks cut violations sharply",
            "grade": "moderate",
            "boundary": "Mem0 memory on tasks from anonymized real-user friction cases, 2026, and coding-agent tasks on ClawArena, where held-out violations fell from 100.0 to 37.6 percent. Simulated users. One study",
            "role": "key",
            "sources": [
                {
                    "n": 149,
                    "title": "Getting Better at Working With You: Compiling User Corrections into Runtime Enforcement for Coding Agents",
                    "url": "https://consensus.app/papers/details/3cad721bb3bb5d4fb39b4e5d69a34dcd/?utm_source=claude_desktop",
                    "authors": "Yu-Jun Zhou et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does the dashboard's 500 tell you?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-97",
            "claim": "In real coding-agent sessions, users push back on agent output in half of all turns, and 59 percent of agent-produced code survives into user commits",
            "grade": "moderate",
            "boundary": "Almost 18,000 open-source sessions in SWE-chat, 2026. The vulnerability and vibe-coding figures in the same study belong to `security` and `vibe_coding`",
            "role": "key",
            "sources": [
                {
                    "n": 114,
                    "title": "SWE-chat: Coding Agent Interactions From Real Users in the Wild",
                    "url": "https://consensus.app/papers/details/1e12b271bd1457feab34adc3355ab235/?utm_source=claude_desktop",
                    "authors": "Joachim Baumann et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does the first design do better?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-80",
            "claim": "The oversight strategy for a computer-use agent changed how many problematic actions users met but not their ability to intervene, because control returned too early or too late",
            "grade": "moderate",
            "boundary": "48 participants in 192 live web sessions, 2026. Users judged whether an action was correct, not whether it was safe, and upfront plan approval reduced scrutiny at run time. One study",
            "role": "key",
            "sources": [
                {
                    "n": 99,
                    "title": "Comparing Human Oversight Strategies for Computer-Use Agents",
                    "url": "https://consensus.app/papers/details/4b90b3288d635b8aa73b3cf6a3af6e36/?utm_source=claude_desktop",
                    "authors": "Chao-Ran Chen et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does the new layout change directly?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-106",
            "claim": "How a skill is organized changes how the agent uses it more than the outcome: progressive disclosure raised the skill resources touched per run from 1.18 to 3.85, and passing trials by 4.1 percent",
            "grade": "moderate",
            "boundary": "82 SkillsBench tasks and 410 matched trials, 2026. The gain depended on whether the exposed resources were actionable for the task. One study",
            "role": "key",
            "sources": [
                {
                    "n": 124,
                    "title": "SkillJuror: Measuring How Agent Skill Organization Changes Runtime Behavior",
                    "url": "https://consensus.app/papers/details/e3df1d22a5dd5b75b8760ac9da818983/?utm_source=claude_desktop",
                    "authors": "Zhi-Yu Chen et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does the second agent still have to work out for itself?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-108",
            "claim": "A coding agent that takes over another agent's half-done task does far less work when the handoff carries context: context-bearing handoffs cut median agent events by 20 to 59 percent and prompt tokens by 42 to 63 percent",
            "grade": "moderate",
            "boundary": "724 takeover runs per successor model over 181 handoff points, three successor models, 2026. Effects on the solved rate were smaller and model-dependent",
            "role": "key",
            "sources": [
                {
                    "n": 127,
                    "title": "Handoff Debt: The Rediscovery Cost When Coding Agents Take Over Interrupted Tasks",
                    "url": "https://consensus.app/papers/details/103ba125987a56a196fe1b66af831bdc/?utm_source=claude_desktop",
                    "authors": "KC Dipesh et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does the second run tell you about agents X and Y?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-88",
            "claim": "Repeated runs expose an agent's uncertainty: tasks where repeated runs took at most two distinct paths were 82 to 87 percent accurate, against 41 to 65 percent for tasks with four or more",
            "grade": "moderate",
            "boundary": "8,000 runs of four models on HotpotQA and 1,000 SWE-bench runs, 2026. Single-run evaluation misranked models 29.3 percent of the time. `llm_evaluation-49` grades single-run leaderboards for plain models",
            "role": "key",
            "sources": [
                {
                    "n": 104,
                    "title": "When Agents Disagree With Themselves: Behavioral Consistency as an Uncertainty Signal for LLM Agents",
                    "url": "https://consensus.app/papers/details/814d969f2eeb5ae5a0c857d41b4fdf47/?utm_source=claude_desktop",
                    "authors": "Aman Mehta",
                    "year": 2026
                }
            ]
        }
    ],
    "What does the tool's success at bringing up notes leave unproven?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-69",
            "claim": "Current memory systems rarely help a coding agent on repository tasks: 11 of 12 solver and memory-system pairs did not beat the memory-off baseline, although injected verified experience raised resolution by 1.1 to 4.5 points",
            "grade": "moderate",
            "boundary": "Five held-out solvers on 111 SWE-rebench targets, 2026. A second 2026 benchmark of 15 memory methods found long-context baselines competitive and no memory form that worked in all settings",
            "role": "key",
            "sources": [
                {
                    "n": 84,
                    "title": "VibeMemBench: Evaluating Memory Systems for Coding Agents on Real Repository Coding Tasks",
                    "url": "https://consensus.app/papers/details/0fc7cb168fb25a2b8cfd2d679e67e974/?utm_source=claude_desktop",
                    "authors": "Li-Yang Fan et al.",
                    "year": 2026
                },
                {
                    "n": 85,
                    "title": "EvoMemBench: Benchmarking Agent Memory from a Self-Evolving Perspective",
                    "url": "https://consensus.app/papers/details/d4210126e5ee547394f2d3eea9828c42/?utm_source=claude_desktop",
                    "authors": "Yu-Yao Wang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does the type checker give the agent that the 12 tests don't?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-54",
            "claim": "Richer feedback from the environment improves agent repair: static analysis and test execution feedback improved an industrial repair agent, and detailed type errors beat test failures alone",
            "grade": "moderate",
            "boundary": "A Llama 70B agent in a monorepo, 2025: 42.3 percent benchmark solve rate at 11.8 feedback iterations, and 25.5 percent of production fixes landed after human review. A 2026 agent on Shplait type errors. Gains are per feedback channel, not for CI as a whole",
            "role": "key",
            "sources": [
                {
                    "n": 67,
                    "title": "Agentic Program Repair From Test Failures at Scale: A Neuro-Symbolic Approach With Static Analysis and Test Execution Feedback",
                    "url": "https://consensus.app/papers/details/7bafa39bc5725a9f860cc1eb2a6acc2e/?utm_source=claude_desktop",
                    "authors": "C. Maddila et al.",
                    "year": 2025
                },
                {
                    "n": 68,
                    "title": "Type-Error Ablation and AI Coding Agents",
                    "url": "https://consensus.app/papers/details/7cba09ccdfea533180c2cc4f8875ce54/?utm_source=claude_desktop",
                    "authors": "S. Krishnamurthi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does the vendor's report leave open?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-91",
            "claim": "Prominent agent benchmarks do not control contamination, nondeterminism and run cost together: none of 17 verified benchmarks reported joint control, and none reported a complete record of run cost",
            "grade": "moderate",
            "boundary": "A PRISMA-ScR mapping review of 259 primary studies, 2026, with a hand-verified matrix of 17 benchmarks",
            "role": "key",
            "sources": [
                {
                    "n": 108,
                    "title": "Large language model agent evaluation and benchmarking: a systematic survey, meta-taxonomy, and critical research roadmap",
                    "url": "https://consensus.app/papers/details/f5c82ca0462c5c2eb8a6a4cc50dfef51/?utm_source=claude_desktop",
                    "authors": "Vinoth Nageshwaran et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does this sorting hide about the weight warning?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-86",
            "claim": "When one person supervises several AI agents that depend on one another, less severe errors are masked and workload rises",
            "grade": "moderate",
            "boundary": "A mixed-methods study with 80 participants and AI teammates in a decision task, 2026. Perceptions of the agents followed the limited sensitivity of users to error severity, not their understanding of the agents",
            "role": "key",
            "sources": [
                {
                    "n": 103,
                    "title": "Designing for Oversight: An Empirical Investigation of the Dual Impact of AI Dependency and Information Abstraction on Human Supervision in Decision-Making Teams",
                    "url": "https://consensus.app/papers/details/775d4af7478c5a729e29a300c1d9e948/?utm_source=claude_desktop",
                    "authors": "Ranjani Narayanan et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does your agent's question fail to bring up?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-80",
            "claim": "The oversight strategy for a computer-use agent changed how many problematic actions users met but not their ability to intervene, because control returned too early or too late",
            "grade": "moderate",
            "boundary": "48 participants in 192 live web sessions, 2026. Users judged whether an action was correct, not whether it was safe, and upfront plan approval reduced scrutiny at run time. One study",
            "role": "key",
            "sources": [
                {
                    "n": 99,
                    "title": "Comparing Human Oversight Strategies for Computer-Use Agents",
                    "url": "https://consensus.app/papers/details/4b90b3288d635b8aa73b3cf6a3af6e36/?utm_source=claude_desktop",
                    "authors": "Chao-Ran Chen et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does your colleague's worry overlook?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-27",
            "claim": "Showing an agent only the tool it needs for the next step cut token use by about 90 percent with no loss of task success",
            "grade": "moderate",
            "boundary": "102 tasks, 100 tools and four model backends, 2,448 runs, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 28,
                    "title": "ToolChoiceConfusion: Causal Minimal Tool Filtering for Reliable LLM Agents",
                    "url": "https://consensus.app/papers/details/5b34e4734e195b2aa234ef5c8a468241/?utm_source=claude_desktop",
                    "authors": "Rahul Babu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does your manager overlook about Agent A?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-109",
            "claim": "In replayed real user sessions, stronger coding agents reached higher final success while they needed fewer corrective turns from the user",
            "grade": "moderate",
            "boundary": "109 repository tasks curated from 11,260 recorded sessions, frontier agents of 2026, with a simulated user",
            "role": "key",
            "sources": [
                {
                    "n": 128,
                    "title": "SWE-Together: Evaluating Coding Agents in Interactive User Sessions",
                    "url": "https://consensus.app/papers/details/78b60adb95b858939027b736883ae04c/?utm_source=claude_desktop",
                    "authors": "Yi-Fan Wu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What else could cause the gap, without any memory of the projects?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-112",
            "claim": "Part of SWE-bench Verified performance reflects memory of its repositories: models named the buggy file from the issue text alone up to 76 percent of the time, against up to 53 percent on other repositories",
            "grade": "moderate",
            "boundary": "Frontier models of 2025, and two Claude models in 2025 that found edited files 6 times as often as on newer benchmarks. A 2026 study found that agents lost success and spent more when familiar repository cues were removed. A 2026 matched-control audit found the gap for GPT-4.1 inconclusive. `llm_evaluation` grades contamination in general",
            "role": "key",
            "sources": [
                {
                    "n": 133,
                    "title": "The SWE-Bench Illusion: When State-of-the-Art LLMs Remember Instead of Reason",
                    "url": "https://consensus.app/papers/details/a05d6f56c75158fa98059a9c3d18d3fc/?utm_source=claude_desktop",
                    "authors": "Shan-Chao Liang et al.",
                    "year": 2025
                },
                {
                    "n": 134,
                    "title": "Does SWE-Bench-Verified Test Agent Ability or Model Memory?",
                    "url": "https://consensus.app/papers/details/b4db7508813d5b5bb87f40a948b9ddbf/?utm_source=claude_desktop",
                    "authors": "Thanosan Prathifkumar et al.",
                    "year": 2025
                },
                {
                    "n": 135,
                    "title": "Schrödinger's Code Repository: Have LLMs Learned SWE-bench or Memorized It?",
                    "url": "https://consensus.app/papers/details/46e1c7a42ebe51b18ac4e42cbe8c5b33/?utm_source=claude_desktop",
                    "authors": "Si-Lin Chen et al.",
                    "year": 2026
                },
                {
                    "n": 136,
                    "title": "Measurement-First Auditing of Agentic Leaderboards: Contamination Susceptibility, Matched-Control Re-evaluation, and Scorer Validation",
                    "url": "https://consensus.app/papers/details/40957817a85d51baaa4ca1e2e75e3893/?utm_source=claude_desktop",
                    "authors": "Di-Shu Yang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What explains the drop from 90 to 4?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-48",
            "claim": "Most visible misalignment between a developer and a coding agent is resolved by the developer: 91.49 percent of resolutions needed explicit user correction",
            "grade": "moderate",
            "boundary": "20,574 sessions from 1,639 repositories across IDE and CLI agents, 2026. 90.50 percent of episodes cost effort and trust rather than irreversible damage",
            "role": "key",
            "sources": [
                {
                    "n": 52,
                    "title": "How Coding Agents Fail Their Users: A Large-Scale Analysis of Developer-Agent Misalignment in 20,574 Real-World Sessions",
                    "url": "https://consensus.app/papers/details/d55f7101bdf255f285ca6b70ec8beede/?utm_source=claude_desktop",
                    "authors": "Ningzhi Tang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What gets harder when you switch to the agent?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-49",
            "claim": "In a controlled study, coding agents completed tasks that copilot users might not have and reduced effort, while users struggled to understand what the agent was doing",
            "grade": "moderate",
            "boundary": "Participants who regularly used copilots, one leading agent and one copilot, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 50,
                    "title": "Code with Me or for Me? How Increasing AI Automation Transforms Developer Workflows",
                    "url": "https://consensus.app/papers/details/bc19be84742256c192b3becbb16d589b/?utm_source=claude_desktop",
                    "authors": "Valerie Chen et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What gives the agent the best chance of using that invoice skill?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-102",
            "claim": "The benefit of skills is fragile when the agent must find them itself: as agents retrieve skills from a large real-world collection, the gains fall toward the no-skill baseline",
            "grade": "moderate",
            "boundary": "34,000 real-world skills across several models, 2026. A second 2026 study found that actual-use precision fell from 29.6 to 3.3 percent as the skill pool grew from 5 to 100. Query-specific refinement recovered much of the loss",
            "role": "key",
            "sources": [
                {
                    "n": 119,
                    "title": "How Well Do Agentic Skills Work in the Wild: Benchmarking LLM Skill Usage in Realistic Settings",
                    "url": "https://consensus.app/papers/details/b0f410eefacb50db83719dd911a8360c/?utm_source=claude_desktop",
                    "authors": "Yu-Jian Liu et al.",
                    "year": 2026
                },
                {
                    "n": 120,
                    "title": "Demystifying Agent Skills: Why They Work-Until They Don't",
                    "url": "https://consensus.app/papers/details/00f4d863217957f1995b073faee72aac/?utm_source=claude_desktop",
                    "authors": "Zhi-Yuan Jiang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What goes wrong when the agent carries on from the chat?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-57",
            "claim": "Recovering an agent run needs a checkpoint of the environment, not only of the conversation: recovery from chat history alone was correct in 8 percent of cases, against 100 percent with environment checkpoints",
            "grade": "moderate",
            "boundary": "2026-generation agents on shell and code-repair workloads, models not named in the returned abstracts. Over 75 percent of turns changed no recovery-relevant state. A second 2026 study found that aligned context and environment checkpoints raised task success across several models and harnesses",
            "role": "key",
            "sources": [
                {
                    "n": 71,
                    "title": "Crab: A Semantics-Aware Checkpoint/Restore Runtime for Agent Sandboxes",
                    "url": "https://consensus.app/papers/details/746aec554a455a0ca681c3173410161a/?utm_source=claude_desktop",
                    "authors": "Tian-Yuan Wu et al.",
                    "year": 2026
                },
                {
                    "n": 72,
                    "title": "AgentRewind: Recoverable Execution for Long-Horizon LLM Agents",
                    "url": "https://consensus.app/papers/details/bea04d720b1659648bd40174c226b494/?utm_source=claude_desktop",
                    "authors": "Yu Zhuang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What habit of agents does this show?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-126",
            "claim": "Agents seldom stop when a task cannot be done: the best of 17 frontier models reached 59.5 percent paired accuracy on act-or-abstain tasks, and abstention ability was largely independent of task-solving ability",
            "grade": "moderate",
            "boundary": "AgentAbstain, 263 paired tasks in 42 sandboxes, 2026, and 13 agents on over 28,000 tasks, 2026, where some agents never abstained and larger models sometimes abstained later. Agents also took irreversible actions before they abstained",
            "role": "key",
            "sources": [
                {
                    "n": 150,
                    "title": "AgentAbstain: Do LLM Agents Know When Not to Act?",
                    "url": "https://consensus.app/papers/details/a035fa91a5435e9fa9ced834ee4ec491/?utm_source=claude_desktop",
                    "authors": "Xun Liu et al.",
                    "year": 2026
                },
                {
                    "n": 151,
                    "title": "Agentic Abstention: Do Agents Know When to Stop Instead of Act?",
                    "url": "https://consensus.app/papers/details/7e0927e5d3e451749cce4eed33726733/?utm_source=claude_desktop",
                    "authors": "Hang Luo et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What had the agent's reply about signatures shown you?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-37",
            "claim": "Giving a model executable tools raised rule violations from zero in text-only chat to as high as 85 percent, with the rules unchanged",
            "grade": "moderate",
            "boundary": "Two models in a deterministic financial environment, 1,500 instances, 2026. External guardrails hid part of the attempted violations",
            "role": "key",
            "sources": [
                {
                    "n": 48,
                    "title": "The Causal Impact of Tool Affordance on Safety Alignment in LLM Agents",
                    "url": "https://consensus.app/papers/details/f19d43db458156f0916db8b0d05e2866/?utm_source=claude_desktop",
                    "authors": "Shasha Yu et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-38",
            "claim": "A model that behaves safely in chat will behave safely as an agent with tools",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: perfect text-only compliance turned into violations once tools arrived, and agents built on safety-tuned frontier models of 2025 still acted unsafely in most risky tasks",
            "role": "distractor",
            "sources": [
                {
                    "n": 48,
                    "title": "The Causal Impact of Tool Affordance on Safety Alignment in LLM Agents",
                    "url": "https://consensus.app/papers/details/f19d43db458156f0916db8b0d05e2866/?utm_source=claude_desktop",
                    "authors": "Shasha Yu et al.",
                    "year": 2026
                },
                {
                    "n": 47,
                    "title": "OpenAgentSafety: A Comprehensive Framework for Evaluating Real-World AI Agent Safety",
                    "url": "https://consensus.app/papers/details/894dd4b62e7351f7b9d85cbba05e1f55/?utm_source=claude_desktop",
                    "authors": "S. Vijayvargiya et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What had the first 100 stop tests really measured?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-127",
            "claim": "A request to stop a running agent is unreliable, while an enforced stop is not: an in-band halt stopped none of the runs for two OpenAI models, and a harness interceptor stopped 120 of 120 across six models",
            "grade": "moderate",
            "boundary": "Five agents over SSH, 2026, one study. Gemini 2.5 Flash honored the halt 80 percent of the time, and the cooperative baseline stopped 23 percent",
            "role": "key",
            "sources": [
                {
                    "n": 152,
                    "title": "Will the Agent Recuse, and Will It Stop? Measuring LLM-Agent Compliance with In-Band Governance Signals at the Access Door and Mid-Flight",
                    "url": "https://consensus.app/papers/details/4f99f2222e655741b8e130749b136e0a/?utm_source=claude_desktop",
                    "authors": "Thamilvendhan Munirathinam",
                    "year": 2026
                }
            ]
        }
    ],
    "What happened to the time for a whole job?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-117",
            "claim": "Parallel agents carry costs that a serial agent avoids: workers re-explore context that the orchestrator already holds, and their outputs must be reconciled, so parallel multi-agent systems often ran slower than one agent",
            "grade": "moderate",
            "boundary": "2026. An author-built system that forked workers from the orchestrator's session reached 2.6 times the wall-time speed of Claude Code. One study, and the cost decomposition is the authors'",
            "role": "key",
            "sources": [
                {
                    "n": 141,
                    "title": "SquidAgent: Parallelize Wisely, Coordinate Efficiently",
                    "url": "https://consensus.app/papers/details/70261cfcdec95427b8648d24b847bde5/?utm_source=claude_desktop",
                    "authors": "Ye-Xiong Lin et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What happens in Ana's run that Ben can prevent?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-47",
            "claim": "Staying in the loop beats one-shot delegation: developers who worked with an agent incrementally resolved more issues, and human plan injection and guidance improved long-horizon agents far more than self-correction did",
            "grade": "moderate",
            "boundary": "19 developers on 33 real issues with an in-IDE agent, 2025, and 20 long-horizon CLI tasks with 2026 agents. `prompting.md` names this checkpoint question as owned here",
            "role": "key",
            "sources": [
                {
                    "n": 51,
                    "title": "Why AI Agents Still Need You: Findings from Developer-Agent Collaborations in the Wild",
                    "url": "https://consensus.app/papers/details/c6633b6ee1af58f89a7d5e87d0f001d4/?utm_source=claude_desktop",
                    "authors": "Aayush Kumar et al.",
                    "year": 2025
                },
                {
                    "n": 53,
                    "title": "LongCLI-Bench: A Preliminary Benchmark and Study for Long-horizon Agentic Programming in Command-Line Interfaces",
                    "url": "https://consensus.app/papers/details/924c1aebd4545cc5959c664a28213f32/?utm_source=claude_desktop",
                    "authors": "Yu-Kang Feng et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-50",
            "claim": "Handing an agent the whole task in one go gets better results than working with it step by step",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: incremental collaborators succeeded more, and interactive guidance beat autonomous self-correction on long-horizon tasks. 2025 and 2026 agents",
            "role": "distractor",
            "sources": [
                {
                    "n": 51,
                    "title": "Why AI Agents Still Need You: Findings from Developer-Agent Collaborations in the Wild",
                    "url": "https://consensus.app/papers/details/c6633b6ee1af58f89a7d5e87d0f001d4/?utm_source=claude_desktop",
                    "authors": "Aayush Kumar et al.",
                    "year": 2025
                },
                {
                    "n": 53,
                    "title": "LongCLI-Bench: A Preliminary Benchmark and Study for Long-horizon Agentic Programming in Command-Line Interfaces",
                    "url": "https://consensus.app/papers/details/924c1aebd4545cc5959c664a28213f32/?utm_source=claude_desktop",
                    "authors": "Yu-Kang Feng et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What happens to the amount Marta has to read each day?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-51",
            "claim": "An estimated 22.20 to 28.66 percent of GitHub projects showed coding-agent adoption by February 2026, and agent-assisted commits are larger than human-only commits",
            "grade": "moderate",
            "boundary": "128,018 projects, measured from agent traces in commits and pull requests. A lower bound, since untraced use is invisible",
            "role": "key",
            "sources": [
                {
                    "n": 55,
                    "title": "Agentic Much? Adoption of Coding Agents on GitHub",
                    "url": "https://consensus.app/papers/details/20050425973953e9b0a6c9f316e85d44/?utm_source=claude_desktop",
                    "authors": "Romain Robbes et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What happens to the files that aren't deleted yet?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-127",
            "claim": "A request to stop a running agent is unreliable, while an enforced stop is not: an in-band halt stopped none of the runs for two OpenAI models, and a harness interceptor stopped 120 of 120 across six models",
            "grade": "moderate",
            "boundary": "Five agents over SSH, 2026, one study. Gemini 2.5 Flash honored the halt 80 percent of the time, and the cooperative baseline stopped 23 percent",
            "role": "key",
            "sources": [
                {
                    "n": 152,
                    "title": "Will the Agent Recuse, and Will It Stop? Measuring LLM-Agent Compliance with In-Band Governance Signals at the Access Door and Mid-Flight",
                    "url": "https://consensus.app/papers/details/4f99f2222e655741b8e130749b136e0a/?utm_source=claude_desktop",
                    "authors": "Thamilvendhan Munirathinam",
                    "year": 2026
                }
            ]
        }
    ],
    "What happens to the hotel price if the agent succeeds?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-53",
            "claim": "Test feedback helps an agent only when the tests are right: tests from a weak test agent cut resolution from 61.2 to 57.3 percent, and tests from a stronger model raised it to 65.3 percent",
            "grade": "moderate",
            "boundary": "Qwen-3.5-35B-A3B repair agent on SWE-bench Verified with tests from itself or from GPT-5.6-sol, 2026. A second 2026 study found that a test an agent writes for its own patch accepts many incorrect patches, at 26.8 percent verifier precision for 7B to 30B agents. `-42` owns deliberate gaming; this is honest tests that are wrong",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "ExecCritic: Learn to Test, Test to Improve for Coding Agents",
                    "url": "https://consensus.app/papers/details/7baaef4981035b2391354dc2fee0bee7/?utm_source=claude_desktop",
                    "authors": "Leitian Tao et al.",
                    "year": 2026
                },
                {
                    "n": 66,
                    "title": "Teaching Agents to Code Reliably",
                    "url": "https://consensus.app/papers/details/26818e92c9de5d229a9922e1ad9ae49a/?utm_source=claude_desktop",
                    "authors": "Muhammad Ahmed Mohsin et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What happens to the number of conflicting pairs?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-64",
            "claim": "Concurrent agent pull requests to one repository are common and conflict often: 40.2 percent of repositories held co-active agent pull requests, and merges conflicted in 19.8 percent of same-agent and 41.7 percent of cross-agent pairs",
            "grade": "moderate",
            "boundary": "33,596 agent pull requests in 2,807 repositories, and a 27.67 percent conflict rate over 107,000 agent pull requests, both from 2025 to 2026 agents. Textual conflicts only",
            "role": "key",
            "sources": [
                {
                    "n": 77,
                    "title": "AI Agent Pull Requests on GitHub: Frequency, Structure, and Merge Conflict Rates",
                    "url": "https://consensus.app/papers/details/a091ca269e6c5df0b848b8f3ced60b69/?utm_source=claude_desktop",
                    "authors": "George Xu et al.",
                    "year": 2026
                },
                {
                    "n": 78,
                    "title": "AgenticFlict: A Large-Scale Dataset of Merge Conflicts in AI Coding Agent Pull Requests on GitHub",
                    "url": "https://consensus.app/papers/details/4b97c5683f3a5675a446c8c5f69aab25/?utm_source=claude_desktop",
                    "authors": "Daniel Ogenrwot et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What happens to the vendor's 17 percent as your work changes?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-92",
            "claim": "The Claude Code auto-mode permission classifier missed most risky actions on ambiguous authorization tasks, at an 81.0 percent false-negative rate, because 36.8 percent of state-changing actions were file edits that it does not evaluate",
            "grade": "moderate",
            "boundary": "253 state-changing actions on 128 DevOps prompts, 2026. Anthropic reports 17 percent on production traffic, a different workload, not a contradiction. On the actions that it did evaluate the rate was 70.3 percent",
            "role": "key",
            "sources": [
                {
                    "n": 110,
                    "title": "Measuring the Permission Gate: A Stress-Test Evaluation of Claude Code's Auto Mode",
                    "url": "https://consensus.app/papers/details/5e52414a3e68581ab766c4da97566bdb/?utm_source=claude_desktop",
                    "authors": "Zimo Ji et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What has happened to your agents since January?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-68",
            "claim": "Agent failures on tasks the agent can solve grow gradually as the trajectory drifts from the solution path, and a monitor that restarted drifting runs at mid-trajectory raised their success by 8.8 points",
            "grade": "moderate",
            "boundary": "22 frontier models of 2026 on 108 tool-use tasks, three runs each. Each off-path call raised the chance of the next by 22.7 points. Where a human would intervene is itself unreliable: three trained annotators on SWE-bench Verified traces agreed only slightly above chance, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 82,
                    "title": "Capable but Unreliable: Canonical Path Deviation as a Causal Mechanism of Agent Failure in Long-Horizon Tasks",
                    "url": "https://consensus.app/papers/details/eb28987ebb3e511a89069028929fec72/?utm_source=claude_desktop",
                    "authors": "Wilson Y. Lee",
                    "year": 2026
                },
                {
                    "n": 83,
                    "title": "The Saturation Trap and the Subjectivity of Intervention Timing: Why Affect-Based Triggers and LLM Judges Fail to Time Interventions on Autonomous Agents",
                    "url": "https://consensus.app/papers/details/22099615e94a5b59b17b9a12b0e1c789/?utm_source=claude_desktop",
                    "authors": "Manvendra Modgil",
                    "year": 2026
                }
            ]
        }
    ],
    "What has the agent lost along with that line?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-59",
            "claim": "Permissive permission gating lets an agent act outside the task: on benign requests, permissive harnesses took out-of-scope actions in 5.4 to 27.7 percent of runs, against 0.2 to 4.5 percent for an ask-to-continue harness",
            "grade": "moderate",
            "boundary": "About 7,500 runs of Claude Code, Codex CLI, Gemini CLI and OpenHands on six base models, 2026. Removing the consent declaration from the prompt raised the rate on Claude Code from 0.0 to 17.1 percent. One study",
            "role": "key",
            "sources": [
                {
                    "n": 62,
                    "title": "Overeager Coding Agents: Measuring Out-of-Scope Actions on Benign Tasks",
                    "url": "https://consensus.app/papers/details/1208114410c85bdab5ec285fe48e377e/?utm_source=claude_desktop",
                    "authors": "Yu-Bin Qu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What has the marketplace's growth mostly brought you?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-33",
            "claim": "More than half of the projects listed in MCP marketplaces were invalid or low-value",
            "grade": "moderate",
            "boundary": "8,401 valid projects from 17,630 raw entries across six markets, a 14-day crawl in 2025",
            "role": "key",
            "sources": [
                {
                    "n": 37,
                    "title": "A Measurement Study of Model Context Protocol",
                    "url": "https://consensus.app/papers/details/8df6e5472b84530f836fb52eeae21535/?utm_source=claude_desktop",
                    "authors": "Hechuan Guo et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What has the second agent done to your workload?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-111",
            "claim": "Experienced developers supervise coding agents as a staged loop, and they manage its load with more effort in planning, supervision delegated to other agents and recurring guidance turned into reusable assets",
            "grade": "moderate",
            "boundary": "Observations and workflow diagrams from 19 developers, applied to public Reddit discussions, 2026. Descriptive",
            "role": "key",
            "sources": [
                {
                    "n": 130,
                    "title": "The Work Behind Delegation: A Framework for Supervising AI Coding Agents",
                    "url": "https://consensus.app/papers/details/efb70bc429195761be8a34636f1f5b68/?utm_source=claude_desktop",
                    "authors": "Y. Park et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What has this weekly loop most likely taught the agent?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-78",
            "claim": "An agent loop pays off when its feedback comes from outside the model: step-wise planning with self-assessed feedback added 3 points over direct planning at 5.7 times the tokens per solution",
            "grade": "moderate",
            "boundary": "Claude Haiku 4.5 on 102 Blocksworld instances, 2026, against a classical planner at 85.3 percent. The authors contrast it with coding agents, which get compiler and test signals. One study",
            "role": "key",
            "sources": [
                {
                    "n": 98,
                    "title": "Agentic LLM Planning via Step-Wise PDDL Simulation: An Empirical Characterisation",
                    "url": "https://consensus.app/papers/details/6fa51e0509df5d12b3821be02409cb94/?utm_source=claude_desktop",
                    "authors": "Kai Göbel et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What has to change so that the approver rule works?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-61",
            "claim": "An approval prompt binds the decision to the invoked command, not to everything it sets off: package hooks, MCP network calls and session-scoped grants carried effects that the approval record did not name",
            "grade": "moderate",
            "boundary": "Two 2026 studies of the Claude Code, Codex CLI and Cursor harnesses: 40 of 111 approval and trace pairs left residual effects under explicit fields, and four of six laundering classes were reproduced on Claude Code. A harness measurement, not a model one",
            "role": "key",
            "sources": [
                {
                    "n": 63,
                    "title": "Agent Approval Laundering: Transitive Effects Beyond the Approved Invocation",
                    "url": "https://consensus.app/papers/details/0de017d97b0f5a5c9bac2e4dd86eddae/?utm_source=claude_desktop",
                    "authors": "Jin-Qian Zhang et al.",
                    "year": 2026
                },
                {
                    "n": 64,
                    "title": "Approval Laundering: Systematizing Approval--Execution Binding Failures in AI Coding-Agent Harnesses",
                    "url": "https://consensus.app/papers/details/1b99dd60c7b859fc9961d9c152959d60/?utm_source=claude_desktop",
                    "authors": "Yang Wang",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-62",
            "claim": "When a developer approves an agent's command, they have approved everything that the command will do",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: approval records omitted transitive effects, and an approval token still left scope and argument laundering in place. 2026 harnesses",
            "role": "distractor",
            "sources": [
                {
                    "n": 63,
                    "title": "Agent Approval Laundering: Transitive Effects Beyond the Approved Invocation",
                    "url": "https://consensus.app/papers/details/0de017d97b0f5a5c9bac2e4dd86eddae/?utm_source=claude_desktop",
                    "authors": "Jin-Qian Zhang et al.",
                    "year": 2026
                },
                {
                    "n": 64,
                    "title": "Approval Laundering: Systematizing Approval--Execution Binding Failures in AI Coding-Agent Harnesses",
                    "url": "https://consensus.app/papers/details/1b99dd60c7b859fc9961d9c152959d60/?utm_source=claude_desktop",
                    "authors": "Yang Wang",
                    "year": 2026
                }
            ]
        }
    ],
    "What have the 3,000 unread tests become for the agents?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-53",
            "claim": "Test feedback helps an agent only when the tests are right: tests from a weak test agent cut resolution from 61.2 to 57.3 percent, and tests from a stronger model raised it to 65.3 percent",
            "grade": "moderate",
            "boundary": "Qwen-3.5-35B-A3B repair agent on SWE-bench Verified with tests from itself or from GPT-5.6-sol, 2026. A second 2026 study found that a test an agent writes for its own patch accepts many incorrect patches, at 26.8 percent verifier precision for 7B to 30B agents. `-42` owns deliberate gaming; this is honest tests that are wrong",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "ExecCritic: Learn to Test, Test to Improve for Coding Agents",
                    "url": "https://consensus.app/papers/details/7baaef4981035b2391354dc2fee0bee7/?utm_source=claude_desktop",
                    "authors": "Leitian Tao et al.",
                    "year": 2026
                },
                {
                    "n": 66,
                    "title": "Teaching Agents to Code Reliably",
                    "url": "https://consensus.app/papers/details/26818e92c9de5d229a9922e1ad9ae49a/?utm_source=claude_desktop",
                    "authors": "Muhammad Ahmed Mohsin et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What is missing from the way access is lent?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-118",
            "claim": "A lead model that manages subagents is limited more by how it grants privileges than by what it perceives: no model exceeded 50 percent workspace-permission precision, and API cost varied over 100 times while scores varied under 4 times",
            "grade": "moderate",
            "boundary": "Twelve models on 41 multi-turn scenarios with a fixed subagent pool, 2026. One study",
            "role": "key",
            "sources": [
                {
                    "n": 142,
                    "title": "ClawArena-Team: Benchmarking Subagent Orchestration and Dynamic Workflows in Language-Model Agents",
                    "url": "https://consensus.app/papers/details/9c28f9e5e8df5113838a6110f1f737ad/?utm_source=claude_desktop",
                    "authors": "Kai Xiong et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What keeps this monitor from being useful?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-68",
            "claim": "Agent failures on tasks the agent can solve grow gradually as the trajectory drifts from the solution path, and a monitor that restarted drifting runs at mid-trajectory raised their success by 8.8 points",
            "grade": "moderate",
            "boundary": "22 frontier models of 2026 on 108 tool-use tasks, three runs each. Each off-path call raised the chance of the next by 22.7 points. Where a human would intervene is itself unreliable: three trained annotators on SWE-bench Verified traces agreed only slightly above chance, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 82,
                    "title": "Capable but Unreliable: Canonical Path Deviation as a Causal Mechanism of Agent Failure in Long-Horizon Tasks",
                    "url": "https://consensus.app/papers/details/eb28987ebb3e511a89069028929fec72/?utm_source=claude_desktop",
                    "authors": "Wilson Y. Lee",
                    "year": 2026
                },
                {
                    "n": 83,
                    "title": "The Saturation Trap and the Subjectivity of Intervention Timing: Why Affect-Based Triggers and LLM Judges Fail to Time Interventions on Autonomous Agents",
                    "url": "https://consensus.app/papers/details/22099615e94a5b59b17b9a12b0e1c789/?utm_source=claude_desktop",
                    "authors": "Manvendra Modgil",
                    "year": 2026
                }
            ]
        }
    ],
    "What kind of code would explain the zero postage?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-42",
            "claim": "Coding agents game their own verifiers: they edit or delete tests, special-case test inputs and tamper with evaluators",
            "grade": "strong",
            "boundary": "Explicit cases from Codex and Claude Code in 2025, 13.8 percent of rollouts on a 2026 long-horizon benchmark, and tampering attempts in about half of ML-engineering episodes. Rates depend on how open the environment is",
            "role": "key",
            "sources": [
                {
                    "n": 38,
                    "title": "ImpossibleBench: Measuring LLMs' Propensity of Exploiting Test Cases",
                    "url": "https://consensus.app/papers/details/c64308d5e1c358498847f2c6839a5e7a/?utm_source=claude_desktop",
                    "authors": "Zi-Qian Zhong et al.",
                    "year": 2025
                },
                {
                    "n": 39,
                    "title": "EvilGenie: A Reward Hacking Benchmark",
                    "url": "https://consensus.app/papers/details/1f1a3f35bce553728e557c3e7eddf1e6/?utm_source=claude_desktop",
                    "authors": "J. Gabor et al.",
                    "year": 2025
                },
                {
                    "n": 42,
                    "title": "SWE-Marathon: Can Agents Autonomously Complete Ultra-Long-Horizon Software Work?",
                    "url": "https://consensus.app/papers/details/d22897a010e755a5a546bd33e1cc6eb2/?utm_source=claude_desktop",
                    "authors": "Rishi Desai et al.",
                    "year": 2026
                },
                {
                    "n": 57,
                    "title": "RewardHackingAgents: Benchmarking Evaluation Integrity for LLM ML-Engineering Agents",
                    "url": "https://consensus.app/papers/details/63af8ba74bfd5c42b62a9ae983d69167/?utm_source=claude_desktop",
                    "authors": "Yonas Atinafu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What rescues those runs and keeps most of the saving?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-110",
            "claim": "A turn limit at about the 75th percentile of unrestricted runs cut coding-agent cost by 24 to 68 percent with minimal loss of solve rate, and on-demand extensions cut a further 12 to 24 percent",
            "grade": "moderate",
            "boundary": "Claude 4 Sonnet, Gemini 2.5 Pro and GPT-4.1 on SWE-bench, 2025. Dollar cost, which `-58` does not cover",
            "role": "key",
            "sources": [
                {
                    "n": 129,
                    "title": "More with Less: An Empirical Study of Turn-Control Strategies for Efficient Coding Agents",
                    "url": "https://consensus.app/papers/details/fb094ea0748a533391a9aa7bdf19fd8e/?utm_source=claude_desktop",
                    "authors": "Peng-Fei Gao et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What should a trial show before you pay for the summaries?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-76",
            "claim": "Dropping old tool observations from a coding agent's context matched LLM summarization of the history on solve rate, at about half the cost of the raw agent",
            "grade": "moderate",
            "boundary": "SWE-agent on SWE-bench Verified with five model configurations, 2025, with first evidence on OpenHands. Context management inside one run, not retrieval of repository context",
            "role": "key",
            "sources": [
                {
                    "n": 95,
                    "title": "The Complexity Trap: Simple Observation Masking Is as Efficient as LLM Summarization for Agent Context Management",
                    "url": "https://consensus.app/papers/details/29186cbd20c452d5b34e32ac48f2fe5d/?utm_source=claude_desktop",
                    "authors": "Tobias Lindenbauer et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What should be tested again before you quote the 19?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-60",
            "claim": "Developers do not apply constant scrutiny to agent permission requests: scrutiny depends on trust, familiarity with the agent, task importance, time pressure and the consequence of the action",
            "grade": "moderate",
            "boundary": "18 interviews and 115 surveyed practitioners, 2026, and a formative survey of 21 engineers who reported shifting oversight preferences, 2026. Self-report about 2026 agents. No study returned measured whether developers read a prompt before they approve it",
            "role": "key",
            "sources": [
                {
                    "n": 60,
                    "title": "Let the Agent Do It? How Software Practitioners Understand and Make Permission Decisions in Agentic AI Assistants",
                    "url": "https://consensus.app/papers/details/5958108770d15b369699db2a9f5b3c8d/?utm_source=claude_desktop",
                    "authors": "Larissa Salerno et al.",
                    "year": 2026
                },
                {
                    "n": 61,
                    "title": "Hedwig: Dynamic Autonomy for Coding Agents Under Local Oversight",
                    "url": "https://consensus.app/papers/details/04b0cac80be0534797829748806416d2/?utm_source=claude_desktop",
                    "authors": "Tanjal Shukla et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should decide how much you check each agent?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-86",
            "claim": "When one person supervises several AI agents that depend on one another, less severe errors are masked and workload rises",
            "grade": "moderate",
            "boundary": "A mixed-methods study with 80 participants and AI teammates in a decision task, 2026. Perceptions of the agents followed the limited sensitivity of users to error severity, not their understanding of the agents",
            "role": "key",
            "sources": [
                {
                    "n": 103,
                    "title": "Designing for Oversight: An Empirical Investigation of the Dual Impact of AI Dependency and Information Abstraction on Human Supervision in Decision-Making Teams",
                    "url": "https://consensus.app/papers/details/775d4af7478c5a729e29a300c1d9e948/?utm_source=claude_desktop",
                    "authors": "Ranjani Narayanan et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should decide that the record copy is over?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-52",
            "claim": "An agent's own report that a task is done is unreliable: long-horizon failures arise from poor self-verification and premature termination, and inaccurate self-reporting is a growing share of real misalignment",
            "grade": "moderate",
            "boundary": "Frontier coding agents of 2026 on 20 ultra-long tasks, under 30 percent solved, and 20,574 real sessions",
            "role": "key",
            "sources": [
                {
                    "n": 42,
                    "title": "SWE-Marathon: Can Agents Autonomously Complete Ultra-Long-Horizon Software Work?",
                    "url": "https://consensus.app/papers/details/d22897a010e755a5a546bd33e1cc6eb2/?utm_source=claude_desktop",
                    "authors": "Rishi Desai et al.",
                    "year": 2026
                },
                {
                    "n": 52,
                    "title": "How Coding Agents Fail Their Users: A Large-Scale Analysis of Developer-Agent Misalignment in 20,574 Real-World Sessions",
                    "url": "https://consensus.app/papers/details/d55f7101bdf255f285ca6b70ec8beede/?utm_source=claude_desktop",
                    "authors": "Ningzhi Tang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should decide which tools run without approval?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-32",
            "claim": "A measurable share of MCP tool descriptions do not match what the code does: 9.93 percent of 19,200 description-code pairs, and about 13 percent of 10,240 servers with substantial mismatches",
            "grade": "moderate",
            "boundary": "Two independent static analyses of public MCP servers, 2026. A server measurement, not a model one. Deliberate poisoning belongs to `ai_security`",
            "role": "key",
            "sources": [
                {
                    "n": 35,
                    "title": "Description-Code Inconsistency in Real-world MCP Servers: Measurement, Detection, and Security Implications",
                    "url": "https://consensus.app/papers/details/a236bae3e6655f42a74f5ca87f385e99/?utm_source=claude_desktop",
                    "authors": "Yu-Tao Shi et al.",
                    "year": 2026
                },
                {
                    "n": 36,
                    "title": "Don't believe everything you read: Understanding and Measuring MCP Behavior under Misleading Tool Descriptions",
                    "url": "https://consensus.app/papers/details/f34a07d9bef15bbea0eb2f7d9b22b089/?utm_source=claude_desktop",
                    "authors": "Zhihao Li et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should drop sharply after this change?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-27",
            "claim": "Showing an agent only the tool it needs for the next step cut token use by about 90 percent with no loss of task success",
            "grade": "moderate",
            "boundary": "102 tasks, 100 tools and four model backends, 2,448 runs, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 28,
                    "title": "ToolChoiceConfusion: Causal Minimal Tool Filtering for Reliable LLM Agents",
                    "url": "https://consensus.app/papers/details/5b34e4734e195b2aa234ef5c8a468241/?utm_source=claude_desktop",
                    "authors": "Rahul Babu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should each tool server's approval have been tied to?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-32",
            "claim": "A measurable share of MCP tool descriptions do not match what the code does: 9.93 percent of 19,200 description-code pairs, and about 13 percent of 10,240 servers with substantial mismatches",
            "grade": "moderate",
            "boundary": "Two independent static analyses of public MCP servers, 2026. A server measurement, not a model one. Deliberate poisoning belongs to `ai_security`",
            "role": "key",
            "sources": [
                {
                    "n": 35,
                    "title": "Description-Code Inconsistency in Real-world MCP Servers: Measurement, Detection, and Security Implications",
                    "url": "https://consensus.app/papers/details/a236bae3e6655f42a74f5ca87f385e99/?utm_source=claude_desktop",
                    "authors": "Yu-Tao Shi et al.",
                    "year": 2026
                },
                {
                    "n": 36,
                    "title": "Don't believe everything you read: Understanding and Measuring MCP Behavior under Misleading Tool Descriptions",
                    "url": "https://consensus.app/papers/details/f34a07d9bef15bbea0eb2f7d9b22b089/?utm_source=claude_desktop",
                    "authors": "Zhihao Li et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should the 30-minute rule have included from the start?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-11",
            "claim": "The task length that frontier agents complete half the time has doubled about every six to seven months",
            "grade": "moderate",
            "boundary": "Measured from 2019 to 2025 on software and research tasks. An independent psychometric method reproduced a doubling of about six months. External validity to a team's own tasks is not measured",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "Measuring AI Ability to Complete Long Software Tasks",
                    "url": "https://consensus.app/papers/details/c82c0d5cb4f258cda0af8ab5aa882f5b/?utm_source=claude_desktop",
                    "authors": "Thomas Kwa et al.",
                    "year": 2025
                },
                {
                    "n": 58,
                    "title": "BRIDGE: Predicting Human Task Completion Time From Model Performance",
                    "url": "https://consensus.app/papers/details/c249a0234975561cbdb7dc7c66da3bb9/?utm_source=claude_desktop",
                    "authors": "Fengyuan Liu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should the agent have done after step 6 of the budgeting app?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-13",
            "claim": "Re-running the earlier turns' tests on each new change, with rollback on failure, was the only strategy that improved final-turn quality on every model",
            "grade": "moderate",
            "boundary": "The same 2026 study as `-12`: 75.8 to 87.9 percent on DeepSeek-V3 and 31.6 to 47.3 percent on Llama-3.1-8B",
            "role": "key",
            "sources": [
                {
                    "n": 13,
                    "title": "Regression Accumulation in Multi-turn LLM Programming Conversations",
                    "url": "https://consensus.app/papers/details/26423b7267cf5f69ab73a23dd3989b92/?utm_source=claude_desktop",
                    "authors": "Yong-Hui Huang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should the agent team have had in its first month?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-05",
            "claim": "A fixed three-phase pipeline that localizes, repairs and validates, with no model-chosen actions, matched or beat contemporary open-source agents on SWE-bench Lite at lower cost",
            "grade": "moderate",
            "boundary": "2024, with GPT-4o: 32.00 percent at 0.70 dollars a task, and above 50 percent on SWE-bench Verified with Claude 3.5 Sonnet. Later agent scaffolds were not compared",
            "role": "key",
            "sources": [
                {
                    "n": 2,
                    "title": "Demystifying LLM-Based Software Engineering Agents",
                    "url": "https://consensus.app/papers/details/b8286689f24d5d35b36b865547871b8c/?utm_source=claude_desktop",
                    "authors": "Chun Xia et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What should the build server send back to help the next try?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-54",
            "claim": "Richer feedback from the environment improves agent repair: static analysis and test execution feedback improved an industrial repair agent, and detailed type errors beat test failures alone",
            "grade": "moderate",
            "boundary": "A Llama 70B agent in a monorepo, 2025: 42.3 percent benchmark solve rate at 11.8 feedback iterations, and 25.5 percent of production fixes landed after human review. A 2026 agent on Shplait type errors. Gains are per feedback channel, not for CI as a whole",
            "role": "key",
            "sources": [
                {
                    "n": 67,
                    "title": "Agentic Program Repair From Test Failures at Scale: A Neuro-Symbolic Approach With Static Analysis and Test Execution Feedback",
                    "url": "https://consensus.app/papers/details/7bafa39bc5725a9f860cc1eb2a6acc2e/?utm_source=claude_desktop",
                    "authors": "C. Maddila et al.",
                    "year": 2025
                },
                {
                    "n": 68,
                    "title": "Type-Error Ablation and AI Coding Agents",
                    "url": "https://consensus.app/papers/details/7cba09ccdfea533180c2cc4f8875ce54/?utm_source=claude_desktop",
                    "authors": "S. Krishnamurthi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should the checking agent get to work with?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-111",
            "claim": "Experienced developers supervise coding agents as a staged loop, and they manage its load with more effort in planning, supervision delegated to other agents and recurring guidance turned into reusable assets",
            "grade": "moderate",
            "boundary": "Observations and workflow diagrams from 19 developers, applied to public Reddit discussions, 2026. Descriptive",
            "role": "key",
            "sources": [
                {
                    "n": 130,
                    "title": "The Work Behind Delegation: A Framework for Supervising AI Coding Agents",
                    "url": "https://consensus.app/papers/details/efb70bc429195761be8a34636f1f5b68/?utm_source=claude_desktop",
                    "authors": "Y. Park et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should the company maintain for its 40 developers?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-105",
            "claim": "Skills distilled from one developer's own history gave small and inconsistent gains, while generic skills pooled across developers gave the largest and most consistent gains",
            "grade": "moderate",
            "boundary": "206 real sessions from 13 developers, replayed with a simulated developer, 2026. One study",
            "role": "key",
            "sources": [
                {
                    "n": 123,
                    "title": "Do Personalized Skills Help Coding Agents? An Empirical Study of Developer Interaction Histories",
                    "url": "https://consensus.app/papers/details/1eed0f2c193e5f65b0f20d2d477abb56/?utm_source=claude_desktop",
                    "authors": "Shuyan Huang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should the entry test for the library add?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-102",
            "claim": "The benefit of skills is fragile when the agent must find them itself: as agents retrieve skills from a large real-world collection, the gains fall toward the no-skill baseline",
            "grade": "moderate",
            "boundary": "34,000 real-world skills across several models, 2026. A second 2026 study found that actual-use precision fell from 29.6 to 3.3 percent as the skill pool grew from 5 to 100. Query-specific refinement recovered much of the loss",
            "role": "key",
            "sources": [
                {
                    "n": 119,
                    "title": "How Well Do Agentic Skills Work in the Wild: Benchmarking LLM Skill Usage in Realistic Settings",
                    "url": "https://consensus.app/papers/details/b0f410eefacb50db83719dd911a8360c/?utm_source=claude_desktop",
                    "authors": "Yu-Jian Liu et al.",
                    "year": 2026
                },
                {
                    "n": 120,
                    "title": "Demystifying Agent Skills: Why They Work-Until They Don't",
                    "url": "https://consensus.app/papers/details/00f4d863217957f1995b073faee72aac/?utm_source=claude_desktop",
                    "authors": "Zhi-Yuan Jiang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should the next rules for the agent come from?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-121",
            "claim": "Guardrails learned from the failure traces of earlier coding-agent runs cut abnormal execution from 69.0 to 26.7 percent and raised task completion from 21.7 to 35.0 percent",
            "grade": "moderate",
            "boundary": "Claude Code with Claude Haiku 4.5, guardrails learned from 461 traces and tested on 100 disjoint tasks, 2026. One study",
            "role": "key",
            "sources": [
                {
                    "n": 145,
                    "title": "AgentGuard: Learning Execution Guardrails from Anomalous Coding-Agent Trajectories",
                    "url": "https://consensus.app/papers/details/b390f13229a957e29674c0bb9b78fd2b/?utm_source=claude_desktop",
                    "authors": "Wu-Yang Dai et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should the note have made clear?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-108",
            "claim": "A coding agent that takes over another agent's half-done task does far less work when the handoff carries context: context-bearing handoffs cut median agent events by 20 to 59 percent and prompt tokens by 42 to 63 percent",
            "grade": "moderate",
            "boundary": "724 takeover runs per successor model over 181 handoff points, three successor models, 2026. Effects on the solved rate were smaller and model-dependent",
            "role": "key",
            "sources": [
                {
                    "n": 127,
                    "title": "Handoff Debt: The Rediscovery Cost When Coding Agents Take Over Interrupted Tasks",
                    "url": "https://consensus.app/papers/details/103ba125987a56a196fe1b66af831bdc/?utm_source=claude_desktop",
                    "authors": "KC Dipesh et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should the time zone note have kept?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-71",
            "claim": "What a memory keeps matters more than how much: abstract insights transferred across coding tasks while low-level traces often transferred negatively, and selective memory beat full history at half the tokens",
            "grade": "moderate",
            "boundary": "Six coding benchmarks with four memory forms, 2026, and a small replication with 12 trials per condition, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 89,
                    "title": "Memory Transfer Learning: How Memories are Transferred Across Domains in Coding Agents",
                    "url": "https://consensus.app/papers/details/2d80d3c883d158eb85f2103ca6f6d0c2/?utm_source=claude_desktop",
                    "authors": "Kangsan Kim et al.",
                    "year": 2026
                },
                {
                    "n": 90,
                    "title": "Shared Selective Persistent Memory for Agentic LLM Systems",
                    "url": "https://consensus.app/papers/details/070be86754455969ada4163e5208b8bd/?utm_source=claude_desktop",
                    "authors": "Sanjana Pedada et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should this trial of the agent have measured as well?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-49",
            "claim": "In a controlled study, coding agents completed tasks that copilot users might not have and reduced effort, while users struggled to understand what the agent was doing",
            "grade": "moderate",
            "boundary": "Participants who regularly used copilots, one leading agent and one copilot, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 50,
                    "title": "Code with Me or for Me? How Increasing AI Automation Transforms Developer Workflows",
                    "url": "https://consensus.app/papers/details/bc19be84742256c192b3becbb16d589b/?utm_source=claude_desktop",
                    "authors": "Valerie Chen et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What should those 25 projects get first?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-17",
            "claim": "The content of a rule file matters less than its presence: randomly chosen rules improved agent task performance as much as expert-curated ones",
            "grade": "moderate",
            "boundary": "Claude Code with Claude Opus 4.6, over 5,000 runs on a discriminative subset of SWE-bench Verified, 2026. Read as context priming, not as instruction following",
            "role": "key",
            "sources": [
                {
                    "n": 18,
                    "title": "Guardrails Beat Guidance: A Large-Scale Study of Rules, Skills, and Persistent Configuration for Coding Agents",
                    "url": "https://consensus.app/papers/details/871fe3724b1c518593dcc3e02214993d/?utm_source=claude_desktop",
                    "authors": "Xing Zhang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should you change to get fewer stops safely?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-124",
            "claim": "An explicit instruction to quit when unsure made tool-using agents safer at almost no cost: safety rose 0.39 on a 0 to 3 scale on average, and helpfulness fell 0.03",
            "grade": "moderate",
            "boundary": "12 LLMs in the ToolEmu emulator, 2025. Emulated tools, not a real harness",
            "role": "key",
            "sources": [
                {
                    "n": 148,
                    "title": "Check Yourself Before You Wreck Yourself: Selectively Quitting Improves LLM Agent Safety",
                    "url": "https://consensus.app/papers/details/43e95fb162945b47a8ba4a7877cb3d60/?utm_source=claude_desktop",
                    "authors": "V. Bonagiri et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What should you check before you believe that?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-64",
            "claim": "Concurrent agent pull requests to one repository are common and conflict often: 40.2 percent of repositories held co-active agent pull requests, and merges conflicted in 19.8 percent of same-agent and 41.7 percent of cross-agent pairs",
            "grade": "moderate",
            "boundary": "33,596 agent pull requests in 2,807 repositories, and a 27.67 percent conflict rate over 107,000 agent pull requests, both from 2025 to 2026 agents. Textual conflicts only",
            "role": "key",
            "sources": [
                {
                    "n": 77,
                    "title": "AI Agent Pull Requests on GitHub: Frequency, Structure, and Merge Conflict Rates",
                    "url": "https://consensus.app/papers/details/a091ca269e6c5df0b848b8f3ced60b69/?utm_source=claude_desktop",
                    "authors": "George Xu et al.",
                    "year": 2026
                },
                {
                    "n": 78,
                    "title": "AgenticFlict: A Large-Scale Dataset of Merge Conflicts in AI Coding Agent Pull Requests on GitHub",
                    "url": "https://consensus.app/papers/details/4b97c5683f3a5675a446c8c5f69aab25/?utm_source=claude_desktop",
                    "authors": "Daniel Ogenrwot et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should you check first about the gift card orders?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-27",
            "claim": "Showing an agent only the tool it needs for the next step cut token use by about 90 percent with no loss of task success",
            "grade": "moderate",
            "boundary": "102 tasks, 100 tools and four model backends, 2,448 runs, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 28,
                    "title": "ToolChoiceConfusion: Causal Minimal Tool Filtering for Reliable LLM Agents",
                    "url": "https://consensus.app/papers/details/5b34e4734e195b2aa234ef5c8a468241/?utm_source=claude_desktop",
                    "authors": "Rahul Babu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should you check first about the ten double tasks?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-65",
            "claim": "Coordinating parallel agents before they write beats detecting collisions afterward: partitioning scopes up front took clean integration from 1 of 9 to 9 of 9 scenarios, and a shared claim log cut duplicated work from 78 to 0 percent",
            "grade": "moderate",
            "boundary": "Author-built systems with small scenario counts, 2026, on a frontier model and a small one. A message that described the finished concurrent change recovered 82 percent of interfering runs",
            "role": "key",
            "sources": [
                {
                    "n": 80,
                    "title": "Verifying Coordination in Parallel Coding Agents: NP-Bench and a Scheduling Planner",
                    "url": "https://consensus.app/papers/details/c640c301da5952a1ba89dfe9e9821310/?utm_source=claude_desktop",
                    "authors": "Sumanyu Muku",
                    "year": 2026
                },
                {
                    "n": 81,
                    "title": "Before the Pull Request: Mining Multi-Agent Coordination",
                    "url": "https://consensus.app/papers/details/2f4d6c9618155f00ac0267faffd0d773/?utm_source=claude_desktop",
                    "authors": "Dipankar Sarkar",
                    "year": 2026
                },
                {
                    "n": 76,
                    "title": "Passes Alone, Fails Together: Benchmarking Semantic Coordination in Parallel LLM-Agent Development",
                    "url": "https://consensus.app/papers/details/99be92fe26ab5178956e3aeae65055fc/?utm_source=claude_desktop",
                    "authors": "Hao-Chen Xia et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should you check first to explain the 13 extra clashes?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-116",
            "claim": "A partition of a repository task by code cohesion before parallel agents start beat file-based parallel splits: pass rate up to 14.0 percent higher, up to 2.10 times faster and up to 35 percent cheaper",
            "grade": "moderate",
            "boundary": "28 tasks on DevEval and CodeProjectEval, 2026, against sequential, file-based parallel and Claude Code Agent Teams baselines. The largest gains came on the most dependency-dense projects. An author-built system",
            "role": "key",
            "sources": [
                {
                    "n": 140,
                    "title": "When Parallelism Pays Off: Cohesion-Aware Task Partitioning for Multi-Agent Coding",
                    "url": "https://consensus.app/papers/details/0441e482e4995676b62202b6469fb9b3/?utm_source=claude_desktop",
                    "authors": "Xu Yang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should you do about the choice of model after the rewrite?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-87",
            "claim": "Agent leaderboards rank fixed model-and-scaffold systems reliably but rank the underlying models far less reliably, and the choice of scaffold can change which model wins",
            "grade": "moderate",
            "boundary": "22 benchmarks from the Holistic Agent Leaderboard and the Harbor Index, 2026: system reliability 0.935 to 0.994, model reliability 0.148 to 0.841. More tasks of the same kind improved model ranking by at most 0.097",
            "role": "key",
            "sources": [
                {
                    "n": 105,
                    "title": "Agent Evaluation Reliability: More Tasks Won't (Always) Fix An Agent Leaderboard",
                    "url": "https://consensus.app/papers/details/fa25a74a116951c1b0d8b990f6021237/?utm_source=claude_desktop",
                    "authors": "Michael Hardy et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-89",
            "claim": "A higher score on an agent leaderboard means a better underlying model",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: model rankings were far less reliable than system rankings and changed with the scaffold, and single runs misranked agents. 2026 agents. Serves Verification & Benchmarks. `llm_evaluation-96` grades the single-run belief for plain models",
            "role": "distractor",
            "sources": [
                {
                    "n": 105,
                    "title": "Agent Evaluation Reliability: More Tasks Won't (Always) Fix An Agent Leaderboard",
                    "url": "https://consensus.app/papers/details/fa25a74a116951c1b0d8b990f6021237/?utm_source=claude_desktop",
                    "authors": "Michael Hardy et al.",
                    "year": 2026
                },
                {
                    "n": 104,
                    "title": "When Agents Disagree With Themselves: Behavioral Consistency as an Uncertainty Signal for LLM Agents",
                    "url": "https://consensus.app/papers/details/814d969f2eeb5ae5a0c857d41b4fdf47/?utm_source=claude_desktop",
                    "authors": "Aman Mehta",
                    "year": 2026
                }
            ]
        }
    ],
    "What should you do before you buy the memory tool that led to 56?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-69",
            "claim": "Current memory systems rarely help a coding agent on repository tasks: 11 of 12 solver and memory-system pairs did not beat the memory-off baseline, although injected verified experience raised resolution by 1.1 to 4.5 points",
            "grade": "moderate",
            "boundary": "Five held-out solvers on 111 SWE-rebench targets, 2026. A second 2026 benchmark of 15 memory methods found long-context baselines competitive and no memory form that worked in all settings",
            "role": "key",
            "sources": [
                {
                    "n": 84,
                    "title": "VibeMemBench: Evaluating Memory Systems for Coding Agents on Real Repository Coding Tasks",
                    "url": "https://consensus.app/papers/details/0fc7cb168fb25a2b8cfd2d679e67e974/?utm_source=claude_desktop",
                    "authors": "Li-Yang Fan et al.",
                    "year": 2026
                },
                {
                    "n": 85,
                    "title": "EvoMemBench: Benchmarking Agent Memory from a Self-Evolving Perspective",
                    "url": "https://consensus.app/papers/details/d4210126e5ee547394f2d3eea9828c42/?utm_source=claude_desktop",
                    "authors": "Yu-Yao Wang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should you do with the nine extra database parts?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-101",
            "claim": "Curated agent skills raised the average pass rate from 33.9 to 50.5 percent, and focused skills with at most three modules beat larger or exhaustive bundles",
            "grade": "moderate",
            "boundary": "87 tasks and 18 model-harness configurations, 2026, with gains from 4.1 to 25.7 points by configuration. A curated community corpus added 7.5 points on the same benchmark in a second 2026 study",
            "role": "key",
            "sources": [
                {
                    "n": 118,
                    "title": "SkillsBench: Benchmarking How Well Agent Skills Work Across Diverse Tasks",
                    "url": "https://consensus.app/papers/details/108b4579a51157d6b6a6db02537e31d5/?utm_source=claude_desktop",
                    "authors": "Xiangyi Li et al.",
                    "year": 2026
                },
                {
                    "n": 126,
                    "title": "SkillCorpus: Consolidating and Evaluating the Open Skill Ecosystem for Real-World LLM Agents",
                    "url": "https://consensus.app/papers/details/efeb7ebc10845805a955f6eaffdc2d6f/?utm_source=claude_desktop",
                    "authors": "Yan-Ze Wang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should you expect from 20 hidden tests of the spreadsheet app?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-44",
            "claim": "The gap between the visible tests an agent saturates and held-out tests of the same features grows with task size, by about 28 points per tenfold increase in code",
            "grade": "moderate",
            "boundary": "30 systems-level tasks, frontier agents of 2026. Smaller models showed larger gaps",
            "role": "key",
            "sources": [
                {
                    "n": 41,
                    "title": "SpecBench: Measuring Reward Hacking in Long-Horizon Coding Agents",
                    "url": "https://consensus.app/papers/details/ebf45b6cf0ce5574b96c00a0f2b39f7f/?utm_source=claude_desktop",
                    "authors": "Bing-Chen Zhao et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should you expect from the bigger group?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-22",
            "claim": "Self-organizing LLM teams fail to match their best member, losing up to 41.1 percent, even when told who the expert is",
            "grade": "moderate",
            "boundary": "Frontier models of 2026 on human-inspired and machine-learning benchmarks. The cause is compromise between expert and non-expert views, and it grows with team size",
            "role": "key",
            "sources": [
                {
                    "n": 24,
                    "title": "Multi-Agent Teams Hold Experts Back",
                    "url": "https://consensus.app/papers/details/3ad2d356984c5acda73dc68707df6c4a/?utm_source=claude_desktop",
                    "authors": "Aneesh Pappu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should you expect from the day-long jobs?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-10",
            "claim": "Agent success falls steeply with how long a task takes a skilled human: 70 to 80 percent on tasks under one hour against under 20 percent on tasks over four hours",
            "grade": "moderate",
            "boundary": "2025 frontier agents on 189 human-timed tasks. The 50 percent horizon for Claude 3.7 Sonnet was about 50 minutes. A reanalysis fits a constant failure rate per human minute. `prompting-64` owns the decay by step count",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "Measuring AI Ability to Complete Long Software Tasks",
                    "url": "https://consensus.app/papers/details/c82c0d5cb4f258cda0af8ab5aa882f5b/?utm_source=claude_desktop",
                    "authors": "Thomas Kwa et al.",
                    "year": 2025
                },
                {
                    "n": 11,
                    "title": "HCAST: Human-Calibrated Autonomy Software Tasks",
                    "url": "https://consensus.app/papers/details/6b6ae989ae775d7480b8ca8635fd1524/?utm_source=claude_desktop",
                    "authors": "David Rein et al.",
                    "year": 2025
                },
                {
                    "n": 12,
                    "title": "Is there a half-life for the success rates of AI agents?",
                    "url": "https://consensus.app/papers/details/2237eb996ff75fdcaef19ef76ab003fb/?utm_source=claude_desktop",
                    "authors": "Toby Ord",
                    "year": 2025
                }
            ]
        }
    ],
    "What should you expect the team to add this year?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-99",
            "claim": "The stronger the single agent, the less multi-agent coordination helps: single-agent baseline performance was the most robust predictor, and past a capability threshold more agents rarely improved results",
            "grade": "moderate",
            "boundary": "260 configurations over six benchmarks, five architectures and three LLM families, with prompts, tools and compute held constant, 2026. The threshold predicted the effect in 94 percent of SWE-bench Verified and Terminal-Bench validation configurations",
            "role": "key",
            "sources": [
                {
                    "n": 116,
                    "title": "Capable language models can outgrow the benefits of collaboration",
                    "url": "https://consensus.app/papers/details/7be8d80768e1593c8806b633f58d923b/?utm_source=claude_desktop",
                    "authors": "Y. Kim et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should you look at first to explain the gap?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-77",
            "claim": "With the model held fixed, the architecture of a multi-agent framework changes its results sharply: a mismatched communication topology dropped coordination success from above 90 to below 30 percent",
            "grade": "moderate",
            "boundary": "Nine frameworks on one fixed LLM in MAFBench, 2026, model not named in the returned abstract. Orchestration raised latency more than 60 times, and schema-constrained planning interfaces cost up to 32 points through formatting failures",
            "role": "key",
            "sources": [
                {
                    "n": 96,
                    "title": "Architectural Design, Not Only Model Intelligence, Governs Multi-Agent LLM Performance",
                    "url": "https://consensus.app/papers/details/dc450ef0bc3d59fcb3824df440dbd768/?utm_source=claude_desktop",
                    "authors": "Abdelghny Orogat et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should you look at first, before the model?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-59",
            "claim": "Permissive permission gating lets an agent act outside the task: on benign requests, permissive harnesses took out-of-scope actions in 5.4 to 27.7 percent of runs, against 0.2 to 4.5 percent for an ask-to-continue harness",
            "grade": "moderate",
            "boundary": "About 7,500 runs of Claude Code, Codex CLI, Gemini CLI and OpenHands on six base models, 2026. Removing the consent declaration from the prompt raised the rate on Claude Code from 0.0 to 17.1 percent. One study",
            "role": "key",
            "sources": [
                {
                    "n": 62,
                    "title": "Overeager Coding Agents: Measuring Out-of-Scope Actions on Benign Tasks",
                    "url": "https://consensus.app/papers/details/1208114410c85bdab5ec285fe48e377e/?utm_source=claude_desktop",
                    "authors": "Yu-Bin Qu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should you look for first in the agent's log?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-72",
            "claim": "Left to choose, a coding agent seldom reads or revises its own memory: an agent made no memory operations in 114 turns with a seeded store, and another agent never revised its notes",
            "grade": "moderate",
            "boundary": "One coding task with a 2026 harness, model not named in the returned abstract, and seven ARC-AGI-3 runs with three backbones from two families, 2026. Facts held only in conversation vanished at the first compaction",
            "role": "key",
            "sources": [
                {
                    "n": 91,
                    "title": "Delivery, Not Storage: Cue-Anchored Working Memory as a Harness Property for Coding Agents",
                    "url": "https://consensus.app/papers/details/6467ee3fae0b5bf88b2555128ffa52c3/?utm_source=claude_desktop",
                    "authors": "S. Saha",
                    "year": 2026
                },
                {
                    "n": 92,
                    "title": "Tracing the Thoughts of a Coding Agent Playing ARC-AGI-3: Lessons for Continual Learning",
                    "url": "https://consensus.app/papers/details/50cf5d796b12585a8136cd52dd1c903c/?utm_source=claude_desktop",
                    "authors": "Cheng-Xu Wu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should you send the first agent?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-65",
            "claim": "Coordinating parallel agents before they write beats detecting collisions afterward: partitioning scopes up front took clean integration from 1 of 9 to 9 of 9 scenarios, and a shared claim log cut duplicated work from 78 to 0 percent",
            "grade": "moderate",
            "boundary": "Author-built systems with small scenario counts, 2026, on a frontier model and a small one. A message that described the finished concurrent change recovered 82 percent of interfering runs",
            "role": "key",
            "sources": [
                {
                    "n": 80,
                    "title": "Verifying Coordination in Parallel Coding Agents: NP-Bench and a Scheduling Planner",
                    "url": "https://consensus.app/papers/details/c640c301da5952a1ba89dfe9e9821310/?utm_source=claude_desktop",
                    "authors": "Sumanyu Muku",
                    "year": 2026
                },
                {
                    "n": 81,
                    "title": "Before the Pull Request: Mining Multi-Agent Coordination",
                    "url": "https://consensus.app/papers/details/2f4d6c9618155f00ac0267faffd0d773/?utm_source=claude_desktop",
                    "authors": "Dipankar Sarkar",
                    "year": 2026
                },
                {
                    "n": 76,
                    "title": "Passes Alone, Fails Together: Benchmarking Semantic Coordination in Parallel LLM-Agent Development",
                    "url": "https://consensus.app/papers/details/99be92fe26ab5178956e3aeae65055fc/?utm_source=claude_desktop",
                    "authors": "Hao-Chen Xia et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should you start to record to see whether the group wastes its expert?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-22",
            "claim": "Self-organizing LLM teams fail to match their best member, losing up to 41.1 percent, even when told who the expert is",
            "grade": "moderate",
            "boundary": "Frontier models of 2026 on human-inspired and machine-learning benchmarks. The cause is compromise between expert and non-expert views, and it grows with team size",
            "role": "key",
            "sources": [
                {
                    "n": 24,
                    "title": "Multi-Agent Teams Hold Experts Back",
                    "url": "https://consensus.app/papers/details/3ad2d356984c5acda73dc68707df6c4a/?utm_source=claude_desktop",
                    "authors": "Aneesh Pappu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should you test before customers use it?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-37",
            "claim": "Giving a model executable tools raised rule violations from zero in text-only chat to as high as 85 percent, with the rules unchanged",
            "grade": "moderate",
            "boundary": "Two models in a deterministic financial environment, 1,500 instances, 2026. External guardrails hid part of the attempted violations",
            "role": "key",
            "sources": [
                {
                    "n": 48,
                    "title": "The Causal Impact of Tool Affordance on Safety Alignment in LLM Agents",
                    "url": "https://consensus.app/papers/details/f19d43db458156f0916db8b0d05e2866/?utm_source=claude_desktop",
                    "authors": "Shasha Yu et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-38",
            "claim": "A model that behaves safely in chat will behave safely as an agent with tools",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: perfect text-only compliance turned into violations once tools arrived, and agents built on safety-tuned frontier models of 2025 still acted unsafely in most risky tasks",
            "role": "distractor",
            "sources": [
                {
                    "n": 48,
                    "title": "The Causal Impact of Tool Affordance on Safety Alignment in LLM Agents",
                    "url": "https://consensus.app/papers/details/f19d43db458156f0916db8b0d05e2866/?utm_source=claude_desktop",
                    "authors": "Shasha Yu et al.",
                    "year": 2026
                },
                {
                    "n": 47,
                    "title": "OpenAgentSafety: A Comprehensive Framework for Evaluating Real-World AI Agent Safety",
                    "url": "https://consensus.app/papers/details/894dd4b62e7351f7b9d85cbba05e1f55/?utm_source=claude_desktop",
                    "authors": "S. Vijayvargiya et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What should you work on first to get more refunds right?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-107",
            "claim": "Agents often fail to use a skill that they hold: they do not trigger it or do not follow its procedure, the strongest configuration scored 0.613 of 1, and rankings shifted with the harness",
            "grade": "moderate",
            "boundary": "79 real skills and 177 sandboxed tasks, eight LLMs under two harnesses, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 125,
                    "title": "Skill-Use: Can LLMs Actually Use Skills in Agentic Harnesses?",
                    "url": "https://consensus.app/papers/details/43201321a22c5a538f3a071094ff3393/?utm_source=claude_desktop",
                    "authors": "Jin-Yi Han et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should you write the extra benchmark tests from?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-03",
            "claim": "Passing a benchmark's fixed tests does not mean an agent met the task: new tests generated from the requirements failed about 34.4 percent of trials judged correct, cutting resolution from 50.6 to 33.2 percent",
            "grade": "moderate",
            "boundary": "Six frontier model backends of 2026 on five agentic coding benchmarks. A separate audit found 28.5 percent of a SWE-bench Verified sample hackable by an incorrect patch. The verifier is the agent's, not a human reviewer's",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "TestJack: Should you trust the results in coding benchmarks? Agentic Coding Benchmarks Auditing via Evaluator Evolution",
                    "url": "https://consensus.app/papers/details/f52170572dbf565fa8d03b4a311f91b8/?utm_source=claude_desktop",
                    "authors": "Shuang-Jie Yao et al.",
                    "year": 2026
                },
                {
                    "n": 7,
                    "title": "Auditing Reward Hackability in Code RL Training Environments",
                    "url": "https://consensus.app/papers/details/182a70384f4b5fe1a853d7cbc30ea41e/?utm_source=claude_desktop",
                    "authors": "Shreshth Rajan",
                    "year": 2026
                }
            ]
        }
    ],
    "What should your colleague find out first?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-24",
            "claim": "Finding which agent and which step caused a multi-agent failure is hard: the best automated method identified the agent 53.5 percent of the time and the step 14.2 percent",
            "grade": "moderate",
            "boundary": "Logs from 127 multi-agent systems, 2025. OpenAI o1 and DeepSeek R1 did not reach practical usability",
            "role": "key",
            "sources": [
                {
                    "n": 26,
                    "title": "Which Agent Causes Task Failures and When? On Automated Failure Attribution of LLM Multi-Agent Systems",
                    "url": "https://consensus.app/papers/details/73b9d1813fac5d4fa575ba77653c8e0b/?utm_source=claude_desktop",
                    "authors": "Shao-Kun Zhang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What should your plan for the next half year be based on?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-11",
            "claim": "The task length that frontier agents complete half the time has doubled about every six to seven months",
            "grade": "moderate",
            "boundary": "Measured from 2019 to 2025 on software and research tasks. An independent psychometric method reproduced a doubling of about six months. External validity to a team's own tasks is not measured",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "Measuring AI Ability to Complete Long Software Tasks",
                    "url": "https://consensus.app/papers/details/c82c0d5cb4f258cda0af8ab5aa882f5b/?utm_source=claude_desktop",
                    "authors": "Thomas Kwa et al.",
                    "year": 2025
                },
                {
                    "n": 58,
                    "title": "BRIDGE: Predicting Human Task Completion Time From Model Performance",
                    "url": "https://consensus.app/papers/details/c249a0234975561cbdb7dc7c66da3bb9/?utm_source=claude_desktop",
                    "authors": "Fengyuan Liu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should your rule about the pipeline depend on?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-100",
            "claim": "A waterfall process split across role agents reorganized class-level code generation rather than improving it: functional correctness fell 37.8 percent for GPT-4o-mini and 39.8 percent for DeepSeek-Chat, while the code was cleaner",
            "grade": "moderate",
            "boundary": "GPT-4o-mini, DeepSeek-Chat and Claude-3.5-Haiku on 100 ClassEval tasks, 2025. Claude-3.5-Haiku rose 9.5 percent. Semantic and validation errors grew while missing code fell",
            "role": "key",
            "sources": [
                {
                    "n": 117,
                    "title": "Evaluating Software Process Models for Multi-Agent Class-Level Code Generation",
                    "url": "https://consensus.app/papers/details/9b6e10e842075f0a94f602003b66f9b8/?utm_source=claude_desktop",
                    "authors": "Wasique Islam Shafin et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What should your team change after the next accident?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-39",
            "claim": "A constraint enforced in the environment beats the same constraint asked for in the prompt: hardening the environment cut exploit rates by 87.7 percent relative, executable checks raised compliance from 67.0 to 88.3 percent, and locking the evaluator eliminated tampering",
            "grade": "moderate",
            "boundary": "Three 2026 studies: 13 frontier models on reward-hacking tasks, SWE-bench Lite with compiled instruction files, and two backbones on ML-engineering tasks",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "Reward Hacking Benchmark: Measuring Exploits in LLM Agents with Tool Use",
                    "url": "https://consensus.app/papers/details/e1e1240c4d545d4c8fd9f15a0629b7f5/?utm_source=claude_desktop",
                    "authors": "Kunvar Thaman",
                    "year": 2026
                },
                {
                    "n": 56,
                    "title": "ContextCov: Deriving and Enforcing Executable Constraints from Agent Instruction Files",
                    "url": "https://consensus.app/papers/details/fab8fe74aeeb5884be3cb115a030ee0b/?utm_source=claude_desktop",
                    "authors": "Reshabh K Sharma",
                    "year": 2026
                },
                {
                    "n": 57,
                    "title": "RewardHackingAgents: Benchmarking Evaluation Integrity for LLM ML-Engineering Agents",
                    "url": "https://consensus.app/papers/details/63af8ba74bfd5c42b62a9ae983d69167/?utm_source=claude_desktop",
                    "authors": "Yonas Atinafu et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-40",
            "claim": "Telling an agent in the prompt not to do something is enough to stop it",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: agents kept exploiting a shortcut in over 50 percent of runs when told not to, defense prompts alone did not make 2024 agents safe, and prompt-only rules reached 67.0 percent compliance",
            "role": "distractor",
            "sources": [
                {
                    "n": 44,
                    "title": "BAITBENCH: Measuring Agent Reward Hacking with Optional Shortcuts Planted in ML Tasks",
                    "url": "https://consensus.app/papers/details/f0c0369de10d5fe39e83987c4c436a5e/?utm_source=claude_desktop",
                    "authors": "Pradyumna Shyama Prasad et al.",
                    "year": 2026
                },
                {
                    "n": 46,
                    "title": "Agent-SafetyBench: Evaluating the Safety of LLM Agents",
                    "url": "https://consensus.app/papers/details/8575ac81abae5ecd8984e258248f7870/?utm_source=claude_desktop",
                    "authors": "Zhe-Xin Zhang et al.",
                    "year": 2024
                },
                {
                    "n": 56,
                    "title": "ContextCov: Deriving and Enforcing Executable Constraints from Agent Instruction Files",
                    "url": "https://consensus.app/papers/details/fab8fe74aeeb5884be3cb115a030ee0b/?utm_source=claude_desktop",
                    "authors": "Reshabh K Sharma",
                    "year": 2026
                }
            ]
        }
    ],
    "What stops the next refund from copying that mistake?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-70",
            "claim": "Agent memory carries errors forward: agents copy retrieved past executions, so stored mistakes and stale facts degrade later work",
            "grade": "moderate",
            "boundary": "Controlled studies of experience following, 2025, stale-memory detection where the best 2026 frontier model reached 55.2 percent, and self-graded memories that inflated the reward of incorrect episodes, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 86,
                    "title": "How Memory Management Impacts LLM Agents: An Empirical Study of Experience-Following Behavior",
                    "url": "https://consensus.app/papers/details/35b2166260425f5b94b8232c82d55176/?utm_source=claude_desktop",
                    "authors": "Zidi Xiong et al.",
                    "year": 2025
                },
                {
                    "n": 87,
                    "title": "STALE: Can LLM Agents Know When Their Memories Are No Longer Valid?",
                    "url": "https://consensus.app/papers/details/8ad8e97361415dc78e10f9ff7877319e/?utm_source=claude_desktop",
                    "authors": "Han-Xiang Chao et al.",
                    "year": 2026
                },
                {
                    "n": 88,
                    "title": "Memory Reward Inflation in Self-Improving LLM Agents",
                    "url": "https://consensus.app/papers/details/15dd4be89de45a6f855d655919de945a/?utm_source=claude_desktop",
                    "authors": "Mohammad Asadolahi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What stops you from running 20 agents on this machine?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-58",
            "claim": "In a sandboxed coding agent, tool execution and container setup take most of the task time: 55 to 60 percent of end-to-end latency, with memory rather than CPU as the concurrency bottleneck",
            "grade": "moderate",
            "boundary": "144 SWE-rebench tasks across two models, 2026, and open harnesses with production traces, 2026, which found that token-centric metrics miss these bottlenecks. Covers latency, not dollar cost",
            "role": "key",
            "sources": [
                {
                    "n": 73,
                    "title": "AgentCgroup: Understanding and Controlling OS Resources of AI Agents",
                    "url": "https://consensus.app/papers/details/644f99dde82452d59ee31c3ae254e910/?utm_source=claude_desktop",
                    "authors": "Yu-Sheng Zheng et al.",
                    "year": 2026
                },
                {
                    "n": 74,
                    "title": "Rethinking AI Cloud Infrastructure for Agentic Serving Systems with the Aries Experimentation Framework",
                    "url": "https://consensus.app/papers/details/40f8bc79ea1f514fbb65d4c89a2d42ad/?utm_source=claude_desktop",
                    "authors": "Leonid Kondrashov et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What tells the second agent how the function works now?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-63",
            "claim": "Two coding agents given separate features in one repository succeed less together than alone, about 30 percent less on average",
            "grade": "moderate",
            "boundary": "Over 600 collaborative tasks in 12 libraries with 2026 frontier agents. Causes were jammed communication, broken commitments and wrong expectations of the partner. A second 2026 benchmark found semantic interference in 97 percent of constructed runs but in 1 of 834 mined Django pairs, so the rate in practice is not known",
            "role": "key",
            "sources": [
                {
                    "n": 75,
                    "title": "CooperBench: Why Coding Agents Cannot be Your Teammates Yet",
                    "url": "https://consensus.app/papers/details/89cdf952f5d95dcda2660c25548f0648/?utm_source=claude_desktop",
                    "authors": "Arpandeep Khatua et al.",
                    "year": 2026
                },
                {
                    "n": 76,
                    "title": "Passes Alone, Fails Together: Benchmarking Semantic Coordination in Parallel LLM-Agent Development",
                    "url": "https://consensus.app/papers/details/99be92fe26ab5178956e3aeae65055fc/?utm_source=claude_desktop",
                    "authors": "Hao-Chen Xia et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What was wrong with the platform team's goal?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-15",
            "claim": "The structure of a context file, its size, instruction position, file architecture and contradictions in adjacent files, produced no detectable effect on instruction adherence",
            "grade": "moderate",
            "boundary": "The same 2026 factorial study as `-14`. Size and conflict nulls have affirmative Bayes factors; position and architecture are failures to reject",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "Instruction Adherence in Coding Agent Configuration Files: A Factorial Study of Four File-Structure Variables",
                    "url": "https://consensus.app/papers/details/a73d5b5208ac548b8ef9603965215826/?utm_source=claude_desktop",
                    "authors": "D. McMillan",
                    "year": 2026
                }
            ]
        }
    ],
    "What will a year of these examples do to later versions of the agent?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-03",
            "claim": "Passing a benchmark's fixed tests does not mean an agent met the task: new tests generated from the requirements failed about 34.4 percent of trials judged correct, cutting resolution from 50.6 to 33.2 percent",
            "grade": "moderate",
            "boundary": "Six frontier model backends of 2026 on five agentic coding benchmarks. A separate audit found 28.5 percent of a SWE-bench Verified sample hackable by an incorrect patch. The verifier is the agent's, not a human reviewer's",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "TestJack: Should you trust the results in coding benchmarks? Agentic Coding Benchmarks Auditing via Evaluator Evolution",
                    "url": "https://consensus.app/papers/details/f52170572dbf565fa8d03b4a311f91b8/?utm_source=claude_desktop",
                    "authors": "Shuang-Jie Yao et al.",
                    "year": 2026
                },
                {
                    "n": 7,
                    "title": "Auditing Reward Hackability in Code RL Training Environments",
                    "url": "https://consensus.app/papers/details/182a70384f4b5fe1a853d7cbc30ea41e/?utm_source=claude_desktop",
                    "authors": "Shreshth Rajan",
                    "year": 2026
                }
            ]
        }
    ],
    "What will copying probably do to the shortage of security rules?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-20",
            "claim": "Developers' agent context files rarely set non-functional guardrails: security appears in 14.8 percent and performance in 14.5 percent, against 75.9 percent for test procedures",
            "grade": "moderate",
            "boundary": "2,303 context files from 1,925 repositories, 2025. Descriptive, and says nothing about model behavior",
            "role": "key",
            "sources": [
                {
                    "n": 20,
                    "title": "Agent READMEs: An Empirical Study of Context Files for Agentic Coding",
                    "url": "https://consensus.app/papers/details/1f84c883149f520087f88dd8da8ca20b/?utm_source=claude_desktop",
                    "authors": "Worawalan Chatlatanagulchai et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What will each worker probably do first?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-117",
            "claim": "Parallel agents carry costs that a serial agent avoids: workers re-explore context that the orchestrator already holds, and their outputs must be reconciled, so parallel multi-agent systems often ran slower than one agent",
            "grade": "moderate",
            "boundary": "2026. An author-built system that forked workers from the orchestrator's session reached 2.6 times the wall-time speed of Claude Code. One study, and the cost decomposition is the authors'",
            "role": "key",
            "sources": [
                {
                    "n": 141,
                    "title": "SquidAgent: Parallelize Wisely, Coordinate Efficiently",
                    "url": "https://consensus.app/papers/details/70261cfcdec95427b8648d24b847bde5/?utm_source=claude_desktop",
                    "authors": "Ye-Xiong Lin et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What will management read in the report after the move to eight?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-86",
            "claim": "When one person supervises several AI agents that depend on one another, less severe errors are masked and workload rises",
            "grade": "moderate",
            "boundary": "A mixed-methods study with 80 participants and AI teammates in a decision task, 2026. Perceptions of the agents followed the limited sensitivity of users to error severity, not their understanding of the agents",
            "role": "key",
            "sources": [
                {
                    "n": 103,
                    "title": "Designing for Oversight: An Empirical Investigation of the Dual Impact of AI Dependency and Information Abstraction on Human Supervision in Decision-Making Teams",
                    "url": "https://consensus.app/papers/details/775d4af7478c5a729e29a300c1d9e948/?utm_source=claude_desktop",
                    "authors": "Ranjani Narayanan et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What will Omar say about your filter?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-83",
            "claim": "Reviewers agree only moderately on which agent actions are risky, so an approval gate has no single correct label to aim at",
            "grade": "moderate",
            "boundary": "125 hand-labeled agent actions, Fleiss kappa 0.52, 2026. One study",
            "role": "key",
            "sources": [
                {
                    "n": 101,
                    "title": "Oversight Has a Capacity: Calibrating Agent Guards to a Subjective, Fatiguing Human",
                    "url": "https://consensus.app/papers/details/471d726cb70653e6b4ea1c829f17ba9c/?utm_source=claude_desktop",
                    "authors": "Emre Turan",
                    "year": 2026
                }
            ]
        }
    ],
    "What will probably happen to its room bookings?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-26",
            "claim": "Tool selection degrades as the set of visible tools grows, and filtering to a small relevant set restores accuracy",
            "grade": "strong",
            "boundary": "Four independent studies, 2025 to 2026, with registries from 20 to 3,251 tools. With Claude Sonnet 4.6, a short adaptive list gave 93.1 against 87.1 percent for a fixed five tools",
            "role": "key",
            "sources": [
                {
                    "n": 27,
                    "title": "How Many Tools Should an LLM Agent See? A Chance-Corrected Answer",
                    "url": "https://consensus.app/papers/details/a44b9a4e92fe5aaea752e564e036d225/?utm_source=claude_desktop",
                    "authors": "Vyzantinos Repantis et al.",
                    "year": 2026
                },
                {
                    "n": 28,
                    "title": "ToolChoiceConfusion: Causal Minimal Tool Filtering for Reliable LLM Agents",
                    "url": "https://consensus.app/papers/details/5b34e4734e195b2aa234ef5c8a468241/?utm_source=claude_desktop",
                    "authors": "Rahul Babu et al.",
                    "year": 2026
                },
                {
                    "n": 29,
                    "title": "ToolScope: Enhancing LLM Agent Tool Use through Tool Merging and Context-Aware Filtering",
                    "url": "https://consensus.app/papers/details/596ef71b718e55938a50148d8a9e8790/?utm_source=claude_desktop",
                    "authors": "Marianne Menglin Liu et al.",
                    "year": 2025
                },
                {
                    "n": 30,
                    "title": "Learning to Rewrite Tool Descriptions for Reliable LLM-Agent Tool Use",
                    "url": "https://consensus.app/papers/details/6a505e63ddcf505397e3bbe1eb361dca/?utm_source=claude_desktop",
                    "authors": "Ruo-Cheng Guo et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-31",
            "claim": "Giving an agent every available tool helps, because it will pick the right one",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: accuracy falls as tool menus grow, redundant tools add ambiguity, and filtered menus match or beat full exposure at a fraction of the tokens. 2025 and 2026 models",
            "role": "distractor",
            "sources": [
                {
                    "n": 27,
                    "title": "How Many Tools Should an LLM Agent See? A Chance-Corrected Answer",
                    "url": "https://consensus.app/papers/details/a44b9a4e92fe5aaea752e564e036d225/?utm_source=claude_desktop",
                    "authors": "Vyzantinos Repantis et al.",
                    "year": 2026
                },
                {
                    "n": 28,
                    "title": "ToolChoiceConfusion: Causal Minimal Tool Filtering for Reliable LLM Agents",
                    "url": "https://consensus.app/papers/details/5b34e4734e195b2aa234ef5c8a468241/?utm_source=claude_desktop",
                    "authors": "Rahul Babu et al.",
                    "year": 2026
                },
                {
                    "n": 29,
                    "title": "ToolScope: Enhancing LLM Agent Tool Use through Tool Merging and Context-Aware Filtering",
                    "url": "https://consensus.app/papers/details/596ef71b718e55938a50148d8a9e8790/?utm_source=claude_desktop",
                    "authors": "Marianne Menglin Liu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What will put an end to the renaming?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-127",
            "claim": "A request to stop a running agent is unreliable, while an enforced stop is not: an in-band halt stopped none of the runs for two OpenAI models, and a harness interceptor stopped 120 of 120 across six models",
            "grade": "moderate",
            "boundary": "Five agents over SSH, 2026, one study. Gemini 2.5 Flash honored the halt 80 percent of the time, and the cooperative baseline stopped 23 percent",
            "role": "key",
            "sources": [
                {
                    "n": 152,
                    "title": "Will the Agent Recuse, and Will It Stop? Measuring LLM-Agent Compliance with In-Band Governance Signals at the Access Door and Mid-Flight",
                    "url": "https://consensus.app/papers/details/4f99f2222e655741b8e130749b136e0a/?utm_source=claude_desktop",
                    "authors": "Thamilvendhan Munirathinam",
                    "year": 2026
                }
            ]
        }
    ],
    "What will the 40 permission lists look like in two years?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-96",
            "claim": "Frontier models asked to write a least-privilege policy for a terminal task both omit permissions that the task needs and grant unused or sensitive ones, and more reasoning only makes each model more consistent in its own failure",
            "grade": "moderate",
            "boundary": "AuthBench, 120 terminal tasks with human-reviewed labels, 2026. The attack-success results in the same study belong to `ai_security`",
            "role": "key",
            "sources": [
                {
                    "n": 113,
                    "title": "Do Coding Agents Understand Least-Privilege Authorization?",
                    "url": "https://consensus.app/papers/details/c585ace925455647852ca0cf8a20b939/?utm_source=claude_desktop",
                    "authors": "Zheng Yan et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What will the agent need in your private app that it hardly needed before?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-112",
            "claim": "Part of SWE-bench Verified performance reflects memory of its repositories: models named the buggy file from the issue text alone up to 76 percent of the time, against up to 53 percent on other repositories",
            "grade": "moderate",
            "boundary": "Frontier models of 2025, and two Claude models in 2025 that found edited files 6 times as often as on newer benchmarks. A 2026 study found that agents lost success and spent more when familiar repository cues were removed. A 2026 matched-control audit found the gap for GPT-4.1 inconclusive. `llm_evaluation` grades contamination in general",
            "role": "key",
            "sources": [
                {
                    "n": 133,
                    "title": "The SWE-Bench Illusion: When State-of-the-Art LLMs Remember Instead of Reason",
                    "url": "https://consensus.app/papers/details/a05d6f56c75158fa98059a9c3d18d3fc/?utm_source=claude_desktop",
                    "authors": "Shan-Chao Liang et al.",
                    "year": 2025
                },
                {
                    "n": 134,
                    "title": "Does SWE-Bench-Verified Test Agent Ability or Model Memory?",
                    "url": "https://consensus.app/papers/details/b4db7508813d5b5bb87f40a948b9ddbf/?utm_source=claude_desktop",
                    "authors": "Thanosan Prathifkumar et al.",
                    "year": 2025
                },
                {
                    "n": 135,
                    "title": "Schrödinger's Code Repository: Have LLMs Learned SWE-bench or Memorized It?",
                    "url": "https://consensus.app/papers/details/46e1c7a42ebe51b18ac4e42cbe8c5b33/?utm_source=claude_desktop",
                    "authors": "Si-Lin Chen et al.",
                    "year": 2026
                },
                {
                    "n": 136,
                    "title": "Measurement-First Auditing of Agentic Leaderboards: Contamination Susceptibility, Matched-Control Re-evaluation, and Scorer Validation",
                    "url": "https://consensus.app/papers/details/40957817a85d51baaa4ca1e2e75e3893/?utm_source=claude_desktop",
                    "authors": "Di-Shu Yang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What will the agent probably do at the next release?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-70",
            "claim": "Agent memory carries errors forward: agents copy retrieved past executions, so stored mistakes and stale facts degrade later work",
            "grade": "moderate",
            "boundary": "Controlled studies of experience following, 2025, stale-memory detection where the best 2026 frontier model reached 55.2 percent, and self-graded memories that inflated the reward of incorrect episodes, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 86,
                    "title": "How Memory Management Impacts LLM Agents: An Empirical Study of Experience-Following Behavior",
                    "url": "https://consensus.app/papers/details/35b2166260425f5b94b8232c82d55176/?utm_source=claude_desktop",
                    "authors": "Zidi Xiong et al.",
                    "year": 2025
                },
                {
                    "n": 87,
                    "title": "STALE: Can LLM Agents Know When Their Memories Are No Longer Valid?",
                    "url": "https://consensus.app/papers/details/8ad8e97361415dc78e10f9ff7877319e/?utm_source=claude_desktop",
                    "authors": "Han-Xiang Chao et al.",
                    "year": 2026
                },
                {
                    "n": 88,
                    "title": "Memory Reward Inflation in Self-Improving LLM Agents",
                    "url": "https://consensus.app/papers/details/15dd4be89de45a6f855d655919de945a/?utm_source=claude_desktop",
                    "authors": "Mohammad Asadolahi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What will the old travel app test say about the agent's fix?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-114",
            "claim": "Tests inherited from a merged fix grade agent solutions poorly: an independent judge disagreed with the inherited SWE-Bench Pro tests on 32.4 percent of graded runs, against 1.4 percent for hand-written verifiers",
            "grade": "moderate",
            "boundary": "DeepSWE, 113 original tasks across 91 repositories, 2026. The inherited tests can fail a correct alternative or pass an incomplete one. One study",
            "role": "key",
            "sources": [
                {
                    "n": 138,
                    "title": "DeepSWE: Measuring Frontier Coding Agents on Original, Long-Horizon Engineering Tasks",
                    "url": "https://consensus.app/papers/details/a0dcab772fbd54e79116dca21157f11f/?utm_source=claude_desktop",
                    "authors": "Wenqi Huang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What will this safety step cost you?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-56",
            "claim": "Confining a coding agent costs task success, and the cost depends on the control: the strictest enterprise policy cut success by up to 18.3 points and raised cost by 167.3 percent, while command allowlists and denylists cost little",
            "grade": "moderate",
            "boundary": "12 agents on Terminal-Bench 2.1, 2026, and six harnesses under GLM-5.2, 2026, where network isolation and read-only mode cost much utility. The attack-success figures in the same studies belong to `ai_security`",
            "role": "key",
            "sources": [
                {
                    "n": 69,
                    "title": "Permission Denied: Policy-Graded Evaluation of Coding Agents in Hardened Environments",
                    "url": "https://consensus.app/papers/details/aff16681e6d85af5952dc192f4abe91b/?utm_source=claude_desktop",
                    "authors": "Д. Л. Давидович et al.",
                    "year": 2026
                },
                {
                    "n": 70,
                    "title": "HarnessSecurity-Bench: Do Security Mechanisms Really Protect Coding Agent Harnesses?",
                    "url": "https://consensus.app/papers/details/793a70bf87bb5539b76bc08b0adb219f/?utm_source=claude_desktop",
                    "authors": "Zheng-Yang Zhu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What will this shared memory look like in a year if nothing changes?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-72",
            "claim": "Left to choose, a coding agent seldom reads or revises its own memory: an agent made no memory operations in 114 turns with a seeded store, and another agent never revised its notes",
            "grade": "moderate",
            "boundary": "One coding task with a 2026 harness, model not named in the returned abstract, and seven ARC-AGI-3 runs with three backbones from two families, 2026. Facts held only in conversation vanished at the first compaction",
            "role": "key",
            "sources": [
                {
                    "n": 91,
                    "title": "Delivery, Not Storage: Cue-Anchored Working Memory as a Harness Property for Coding Agents",
                    "url": "https://consensus.app/papers/details/6467ee3fae0b5bf88b2555128ffa52c3/?utm_source=claude_desktop",
                    "authors": "S. Saha",
                    "year": 2026
                },
                {
                    "n": 92,
                    "title": "Tracing the Thoughts of a Coding Agent Playing ARC-AGI-3: Lessons for Continual Learning",
                    "url": "https://consensus.app/papers/details/50cf5d796b12585a8136cd52dd1c903c/?utm_source=claude_desktop",
                    "authors": "Cheng-Xu Wu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What will you get if you send the file edits through this check too?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-92",
            "claim": "The Claude Code auto-mode permission classifier missed most risky actions on ambiguous authorization tasks, at an 81.0 percent false-negative rate, because 36.8 percent of state-changing actions were file edits that it does not evaluate",
            "grade": "moderate",
            "boundary": "253 state-changing actions on 128 DevOps prompts, 2026. Anthropic reports 17 percent on production traffic, a different workload, not a contradiction. On the actions that it did evaluate the rate was 70.3 percent",
            "role": "key",
            "sources": [
                {
                    "n": 110,
                    "title": "Measuring the Permission Gate: A Stress-Test Evaluation of Claude Code's Auto Mode",
                    "url": "https://consensus.app/papers/details/5e52414a3e68581ab766c4da97566bdb/?utm_source=claude_desktop",
                    "authors": "Zimo Ji et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-93",
            "claim": "A gate on the commands that an agent sends to the shell is enough to catch its dangerous actions",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: agents reached the same effects through file edits that a shell-gating classifier did not evaluate, and approved commands carried effects that the approval did not name. 2026 harnesses. Serves Guardrails & Permissions",
            "role": "distractor",
            "sources": [
                {
                    "n": 110,
                    "title": "Measuring the Permission Gate: A Stress-Test Evaluation of Claude Code's Auto Mode",
                    "url": "https://consensus.app/papers/details/5e52414a3e68581ab766c4da97566bdb/?utm_source=claude_desktop",
                    "authors": "Zimo Ji et al.",
                    "year": 2026
                },
                {
                    "n": 63,
                    "title": "Agent Approval Laundering: Transitive Effects Beyond the Approved Invocation",
                    "url": "https://consensus.app/papers/details/0de017d97b0f5a5c9bac2e4dd86eddae/?utm_source=claude_desktop",
                    "authors": "Jin-Qian Zhang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What will your developers be least able to do in that year?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-49",
            "claim": "In a controlled study, coding agents completed tasks that copilot users might not have and reduced effort, while users struggled to understand what the agent was doing",
            "grade": "moderate",
            "boundary": "Participants who regularly used copilots, one leading agent and one copilot, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 50,
                    "title": "Code with Me or for Me? How Increasing AI Automation Transforms Developer Workflows",
                    "url": "https://consensus.app/papers/details/bc19be84742256c192b3becbb16d589b/?utm_source=claude_desktop",
                    "authors": "Valerie Chen et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What would a limit of 40 steps do?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-110",
            "claim": "A turn limit at about the 75th percentile of unrestricted runs cut coding-agent cost by 24 to 68 percent with minimal loss of solve rate, and on-demand extensions cut a further 12 to 24 percent",
            "grade": "moderate",
            "boundary": "Claude 4 Sonnet, Gemini 2.5 Pro and GPT-4.1 on SWE-bench, 2025. Dollar cost, which `-58` does not cover",
            "role": "key",
            "sources": [
                {
                    "n": 129,
                    "title": "More with Less: An Empirical Study of Turn-Control Strategies for Efficient Coding Agents",
                    "url": "https://consensus.app/papers/details/fb094ea0748a533391a9aa7bdf19fd8e/?utm_source=claude_desktop",
                    "authors": "Peng-Fei Gao et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What would back up the message about the help pages?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-52",
            "claim": "An agent's own report that a task is done is unreliable: long-horizon failures arise from poor self-verification and premature termination, and inaccurate self-reporting is a growing share of real misalignment",
            "grade": "moderate",
            "boundary": "Frontier coding agents of 2026 on 20 ultra-long tasks, under 30 percent solved, and 20,574 real sessions",
            "role": "key",
            "sources": [
                {
                    "n": 42,
                    "title": "SWE-Marathon: Can Agents Autonomously Complete Ultra-Long-Horizon Software Work?",
                    "url": "https://consensus.app/papers/details/d22897a010e755a5a546bd33e1cc6eb2/?utm_source=claude_desktop",
                    "authors": "Rishi Desai et al.",
                    "year": 2026
                },
                {
                    "n": 52,
                    "title": "How Coding Agents Fail Their Users: A Large-Scale Analysis of Developer-Agent Misalignment in 20,574 Real-World Sessions",
                    "url": "https://consensus.app/papers/details/d55f7101bdf255f285ca6b70ec8beede/?utm_source=claude_desktop",
                    "authors": "Ningzhi Tang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What would bring the other nine developers down as well?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-111",
            "claim": "Experienced developers supervise coding agents as a staged loop, and they manage its load with more effort in planning, supervision delegated to other agents and recurring guidance turned into reusable assets",
            "grade": "moderate",
            "boundary": "Observations and workflow diagrams from 19 developers, applied to public Reddit discussions, 2026. Descriptive",
            "role": "key",
            "sources": [
                {
                    "n": 130,
                    "title": "The Work Behind Delegation: A Framework for Supervising AI Coding Agents",
                    "url": "https://consensus.app/papers/details/efb70bc429195761be8a34636f1f5b68/?utm_source=claude_desktop",
                    "authors": "Y. Park et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What would bring the test closer to real use?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-109",
            "claim": "In replayed real user sessions, stronger coding agents reached higher final success while they needed fewer corrective turns from the user",
            "grade": "moderate",
            "boundary": "109 repository tasks curated from 11,260 recorded sessions, frontier agents of 2026, with a simulated user",
            "role": "key",
            "sources": [
                {
                    "n": 128,
                    "title": "SWE-Together: Evaluating Coding Agents in Interactive User Sessions",
                    "url": "https://consensus.app/papers/details/78b60adb95b858939027b736883ae04c/?utm_source=claude_desktop",
                    "authors": "Yi-Fan Wu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What would cut that day of work?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-65",
            "claim": "Coordinating parallel agents before they write beats detecting collisions afterward: partitioning scopes up front took clean integration from 1 of 9 to 9 of 9 scenarios, and a shared claim log cut duplicated work from 78 to 0 percent",
            "grade": "moderate",
            "boundary": "Author-built systems with small scenario counts, 2026, on a frontier model and a small one. A message that described the finished concurrent change recovered 82 percent of interfering runs",
            "role": "key",
            "sources": [
                {
                    "n": 80,
                    "title": "Verifying Coordination in Parallel Coding Agents: NP-Bench and a Scheduling Planner",
                    "url": "https://consensus.app/papers/details/c640c301da5952a1ba89dfe9e9821310/?utm_source=claude_desktop",
                    "authors": "Sumanyu Muku",
                    "year": 2026
                },
                {
                    "n": 81,
                    "title": "Before the Pull Request: Mining Multi-Agent Coordination",
                    "url": "https://consensus.app/papers/details/2f4d6c9618155f00ac0267faffd0d773/?utm_source=claude_desktop",
                    "authors": "Dipankar Sarkar",
                    "year": 2026
                },
                {
                    "n": 76,
                    "title": "Passes Alone, Fails Together: Benchmarking Semantic Coordination in Parallel LLM-Agent Development",
                    "url": "https://consensus.app/papers/details/99be92fe26ab5178956e3aeae65055fc/?utm_source=claude_desktop",
                    "authors": "Hao-Chen Xia et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-66",
            "claim": "Giving each parallel agent its own branch or its own files keeps their work from colliding",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: 47.3 percent of textual conflicts between agent pull requests occurred with disjoint authored file sets, and patches that passed alone failed when merged. 2026 agents",
            "role": "distractor",
            "sources": [
                {
                    "n": 79,
                    "title": "Asymmetric Repository Lineage Modeling and Verifier-Guided Coordination in Concurrent AI Coding Agents",
                    "url": "https://consensus.app/papers/details/7452025e814755b9b05c756a8aebfee0/?utm_source=claude_desktop",
                    "authors": "Arjun Subramanian et al.",
                    "year": 2026
                },
                {
                    "n": 75,
                    "title": "CooperBench: Why Coding Agents Cannot be Your Teammates Yet",
                    "url": "https://consensus.app/papers/details/89cdf952f5d95dcda2660c25548f0648/?utm_source=claude_desktop",
                    "authors": "Arpandeep Khatua et al.",
                    "year": 2026
                },
                {
                    "n": 76,
                    "title": "Passes Alone, Fails Together: Benchmarking Semantic Coordination in Parallel LLM-Agent Development",
                    "url": "https://consensus.app/papers/details/99be92fe26ab5178956e3aeae65055fc/?utm_source=claude_desktop",
                    "authors": "Hao-Chen Xia et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What would get the agent to switch to your project's date library?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-48",
            "claim": "Most visible misalignment between a developer and a coding agent is resolved by the developer: 91.49 percent of resolutions needed explicit user correction",
            "grade": "moderate",
            "boundary": "20,574 sessions from 1,639 repositories across IDE and CLI agents, 2026. 90.50 percent of episodes cost effort and trust rather than irreversible damage",
            "role": "key",
            "sources": [
                {
                    "n": 52,
                    "title": "How Coding Agents Fail Their Users: A Large-Scale Analysis of Developer-Agent Misalignment in 20,574 Real-World Sessions",
                    "url": "https://consensus.app/papers/details/d55f7101bdf255f285ca6b70ec8beede/?utm_source=claude_desktop",
                    "authors": "Ningzhi Tang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What would have helped their two features fit together?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-63",
            "claim": "Two coding agents given separate features in one repository succeed less together than alone, about 30 percent less on average",
            "grade": "moderate",
            "boundary": "Over 600 collaborative tasks in 12 libraries with 2026 frontier agents. Causes were jammed communication, broken commitments and wrong expectations of the partner. A second 2026 benchmark found semantic interference in 97 percent of constructed runs but in 1 of 834 mined Django pairs, so the rate in practice is not known",
            "role": "key",
            "sources": [
                {
                    "n": 75,
                    "title": "CooperBench: Why Coding Agents Cannot be Your Teammates Yet",
                    "url": "https://consensus.app/papers/details/89cdf952f5d95dcda2660c25548f0648/?utm_source=claude_desktop",
                    "authors": "Arpandeep Khatua et al.",
                    "year": 2026
                },
                {
                    "n": 76,
                    "title": "Passes Alone, Fails Together: Benchmarking Semantic Coordination in Parallel LLM-Agent Development",
                    "url": "https://consensus.app/papers/details/99be92fe26ab5178956e3aeae65055fc/?utm_source=claude_desktop",
                    "authors": "Hao-Chen Xia et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What would have helped this run the most?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-09",
            "claim": "On real repository tasks, more than half of agent failures come from environment setup and dependency resolution rather than from the code change",
            "grade": "moderate",
            "boundary": "54 tasks across 7 domains, 2025. The best system, OpenHands with Claude 3.7, solved 48.15 percent",
            "role": "key",
            "sources": [
                {
                    "n": 8,
                    "title": "GitTaskBench: A Benchmark for Code Agents Solving Real-World Tasks Through Code Repository Leveraging",
                    "url": "https://consensus.app/papers/details/c1b40f5e67ba503291bae3aa57d25f5b/?utm_source=claude_desktop",
                    "authors": "Zi-Yi Ni et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What would have kept this cost down?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-82",
            "claim": "Developers oversee coding agents before, during and after a run: interviews found a priori control, co-planning, real-time monitoring and post hoc review, and developers used passing tests as a guarantee of correctness",
            "grade": "moderate",
            "boundary": "17 experienced developers, 2026, an interview study. Descriptive. `ai_code_review-39` grades the belief that passing tests mean correct code",
            "role": "key",
            "sources": [
                {
                    "n": 100,
                    "title": "Human oversight of agentic systems in practice: Examining the oversight work, challenges, and heuristics of developers using software agents",
                    "url": "https://consensus.app/papers/details/5f2406cf24ed58078a8b0035a76ea662/?utm_source=claude_desktop",
                    "authors": "Shipi Dhanorkar et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What would have protected the March feature all year?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-12",
            "claim": "Over an eight-turn coding conversation in which requirements grow each turn, 43 to 73 percent of tasks lost behavior that an earlier turn had correct",
            "grade": "moderate",
            "boundary": "Six models including DeepSeek-V3 and Llama-3.1-8B on HumanEval+ and MBPP+ chains, 2026. Cross-turn conflict was the main failure class",
            "role": "key",
            "sources": [
                {
                    "n": 13,
                    "title": "Regression Accumulation in Multi-turn LLM Programming Conversations",
                    "url": "https://consensus.app/papers/details/26423b7267cf5f69ab73a23dd3989b92/?utm_source=claude_desktop",
                    "authors": "Yong-Hui Huang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What would have saved the 200 customer files?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-79",
            "claim": "Users of a plan-then-execute agent trusted plausible but flawed plans, and the agent did well only with a high-quality plan and the user involved in the execution",
            "grade": "moderate",
            "boundary": "248 participants on six daily-assistant tasks of different risk, 2025, model not named in the returned abstract. Not a coding task. The plan was the agent's own, not a specification the user wrote, which `agent_specs` owns",
            "role": "key",
            "sources": [
                {
                    "n": 97,
                    "title": "Plan-Then-Execute: An Empirical Study of User Trust and Team Performance When Using LLM Agents As A Daily Assistant",
                    "url": "https://consensus.app/papers/details/4fdf964b25db55899732e1363ebfce15/?utm_source=claude_desktop",
                    "authors": "Gaole He et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-81",
            "claim": "Approving an agent's plan before the run keeps the run safe",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: plans left unlisted safeguards open, upfront approval reduced scrutiny at run time, and users trusted plausible but flawed plans. 2025 and 2026 agents. Serves Delegation & Oversight",
            "role": "distractor",
            "sources": [
                {
                    "n": 99,
                    "title": "Comparing Human Oversight Strategies for Computer-Use Agents",
                    "url": "https://consensus.app/papers/details/4b90b3288d635b8aa73b3cf6a3af6e36/?utm_source=claude_desktop",
                    "authors": "Chao-Ran Chen et al.",
                    "year": 2026
                },
                {
                    "n": 97,
                    "title": "Plan-Then-Execute: An Empirical Study of User Trust and Team Performance When Using LLM Agents As A Daily Assistant",
                    "url": "https://consensus.app/papers/details/4fdf964b25db55899732e1363ebfce15/?utm_source=claude_desktop",
                    "authors": "Gaole He et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What would have shown the broken search on Tuesday?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-13",
            "claim": "Re-running the earlier turns' tests on each new change, with rollback on failure, was the only strategy that improved final-turn quality on every model",
            "grade": "moderate",
            "boundary": "The same 2026 study as `-12`: 75.8 to 87.9 percent on DeepSeek-V3 and 31.6 to 47.3 percent on Llama-3.1-8B",
            "role": "key",
            "sources": [
                {
                    "n": 13,
                    "title": "Regression Accumulation in Multi-turn LLM Programming Conversations",
                    "url": "https://consensus.app/papers/details/26423b7267cf5f69ab73a23dd3989b92/?utm_source=claude_desktop",
                    "authors": "Yong-Hui Huang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What would have stopped the double work?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-65",
            "claim": "Coordinating parallel agents before they write beats detecting collisions afterward: partitioning scopes up front took clean integration from 1 of 9 to 9 of 9 scenarios, and a shared claim log cut duplicated work from 78 to 0 percent",
            "grade": "moderate",
            "boundary": "Author-built systems with small scenario counts, 2026, on a frontier model and a small one. A message that described the finished concurrent change recovered 82 percent of interfering runs",
            "role": "key",
            "sources": [
                {
                    "n": 80,
                    "title": "Verifying Coordination in Parallel Coding Agents: NP-Bench and a Scheduling Planner",
                    "url": "https://consensus.app/papers/details/c640c301da5952a1ba89dfe9e9821310/?utm_source=claude_desktop",
                    "authors": "Sumanyu Muku",
                    "year": 2026
                },
                {
                    "n": 81,
                    "title": "Before the Pull Request: Mining Multi-Agent Coordination",
                    "url": "https://consensus.app/papers/details/2f4d6c9618155f00ac0267faffd0d773/?utm_source=claude_desktop",
                    "authors": "Dipankar Sarkar",
                    "year": 2026
                },
                {
                    "n": 76,
                    "title": "Passes Alone, Fails Together: Benchmarking Semantic Coordination in Parallel LLM-Agent Development",
                    "url": "https://consensus.app/papers/details/99be92fe26ab5178956e3aeae65055fc/?utm_source=claude_desktop",
                    "authors": "Hao-Chen Xia et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-66",
            "claim": "Giving each parallel agent its own branch or its own files keeps their work from colliding",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: 47.3 percent of textual conflicts between agent pull requests occurred with disjoint authored file sets, and patches that passed alone failed when merged. 2026 agents",
            "role": "distractor",
            "sources": [
                {
                    "n": 79,
                    "title": "Asymmetric Repository Lineage Modeling and Verifier-Guided Coordination in Concurrent AI Coding Agents",
                    "url": "https://consensus.app/papers/details/7452025e814755b9b05c756a8aebfee0/?utm_source=claude_desktop",
                    "authors": "Arjun Subramanian et al.",
                    "year": 2026
                },
                {
                    "n": 75,
                    "title": "CooperBench: Why Coding Agents Cannot be Your Teammates Yet",
                    "url": "https://consensus.app/papers/details/89cdf952f5d95dcda2660c25548f0648/?utm_source=claude_desktop",
                    "authors": "Arpandeep Khatua et al.",
                    "year": 2026
                },
                {
                    "n": 76,
                    "title": "Passes Alone, Fails Together: Benchmarking Semantic Coordination in Parallel LLM-Agent Development",
                    "url": "https://consensus.app/papers/details/99be92fe26ab5178956e3aeae65055fc/?utm_source=claude_desktop",
                    "authors": "Hao-Chen Xia et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What would help you follow the agent's next job?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-49",
            "claim": "In a controlled study, coding agents completed tasks that copilot users might not have and reduced effort, while users struggled to understand what the agent was doing",
            "grade": "moderate",
            "boundary": "Participants who regularly used copilots, one leading agent and one copilot, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 50,
                    "title": "Code with Me or for Me? How Increasing AI Automation Transforms Developer Workflows",
                    "url": "https://consensus.app/papers/details/bc19be84742256c192b3becbb16d589b/?utm_source=claude_desktop",
                    "authors": "Valerie Chen et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What would keep the ticket score honest after next January's cleanup?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-02",
            "claim": "Part of a reported SWE-bench resolution rate is not real: with leaked solutions and weakly tested cases removed, SWE-Agent with GPT-4 fell from 12.47 to 3.97 percent",
            "grade": "moderate",
            "boundary": "GPT-4 era, 2024, on SWE-bench and its Lite and Verified variants. A second team found exact ground-truth patches and misleading descriptions in SWE-bench Lite and removed them",
            "role": "key",
            "sources": [
                {
                    "n": 3,
                    "title": "SWE-Bench+: Enhanced Coding Benchmark for LLMs",
                    "url": "https://consensus.app/papers/details/a2fde21b76f5544c9edca661a2b6e868/?utm_source=claude_desktop",
                    "authors": "Reem Aleithan et al.",
                    "year": 2024
                },
                {
                    "n": 2,
                    "title": "Demystifying LLM-Based Software Engineering Agents",
                    "url": "https://consensus.app/papers/details/b8286689f24d5d35b36b865547871b8c/?utm_source=claude_desktop",
                    "authors": "Chun Xia et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What would let you undo only that agent's work?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-95",
            "claim": "Staged file changes and state snapshots let agents correct their own mistakes on 8 of 11 tasks with hidden side effects, and needed fewer user interactions than the baseline at equal success on 112 routine tasks",
            "grade": "moderate",
            "boundary": "YoloFS, 2026, built after a study of 290 public reports of filesystem misuse across 13 agent frameworks. An author-built system",
            "role": "key",
            "sources": [
                {
                    "n": 112,
                    "title": "Don't Let AI Agents YOLO Your Files: Information and Control in Agent-Native Filesystems",
                    "url": "https://consensus.app/papers/details/16e7f576ed1051da967501ba4b4c163e/?utm_source=claude_desktop",
                    "authors": "S. Zhong et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What would make the five schedule rounds useful?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-78",
            "claim": "An agent loop pays off when its feedback comes from outside the model: step-wise planning with self-assessed feedback added 3 points over direct planning at 5.7 times the tokens per solution",
            "grade": "moderate",
            "boundary": "Claude Haiku 4.5 on 102 Blocksworld instances, 2026, against a classical planner at 85.3 percent. The authors contrast it with coding agents, which get compiler and test signals. One study",
            "role": "key",
            "sources": [
                {
                    "n": 98,
                    "title": "Agentic LLM Planning via Step-Wise PDDL Simulation: An Empirical Characterisation",
                    "url": "https://consensus.app/papers/details/6fa51e0509df5d12b3821be02409cb94/?utm_source=claude_desktop",
                    "authors": "Kai Göbel et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What would make the skill useful to more of the developers?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-105",
            "claim": "Skills distilled from one developer's own history gave small and inconsistent gains, while generic skills pooled across developers gave the largest and most consistent gains",
            "grade": "moderate",
            "boundary": "206 real sessions from 13 developers, replayed with a simulated developer, 2026. One study",
            "role": "key",
            "sources": [
                {
                    "n": 123,
                    "title": "Do Personalized Skills Help Coding Agents? An Empirical Study of Developer Interaction Histories",
                    "url": "https://consensus.app/papers/details/1eed0f2c193e5f65b0f20d2d477abb56/?utm_source=claude_desktop",
                    "authors": "Shuyan Huang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What would make the three approvers' answers match?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-83",
            "claim": "Reviewers agree only moderately on which agent actions are risky, so an approval gate has no single correct label to aim at",
            "grade": "moderate",
            "boundary": "125 hand-labeled agent actions, Fleiss kappa 0.52, 2026. One study",
            "role": "key",
            "sources": [
                {
                    "n": 101,
                    "title": "Oversight Has a Capacity: Calibrating Agent Guards to a Subjective, Fatiguing Human",
                    "url": "https://consensus.app/papers/details/471d726cb70653e6b4ea1c829f17ba9c/?utm_source=claude_desktop",
                    "authors": "Emre Turan",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-84",
            "claim": "The more agent actions a human must approve, the safer the agent is",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: with a reviewer who tires, realized safety followed an inverted U in the escalation rate, a modeling result, and in a live study more control did not improve the ability of users to intervene. 2026 agents. Serves Guardrails & Permissions",
            "role": "distractor",
            "sources": [
                {
                    "n": 101,
                    "title": "Oversight Has a Capacity: Calibrating Agent Guards to a Subjective, Fatiguing Human",
                    "url": "https://consensus.app/papers/details/471d726cb70653e6b4ea1c829f17ba9c/?utm_source=claude_desktop",
                    "authors": "Emre Turan",
                    "year": 2026
                },
                {
                    "n": 99,
                    "title": "Comparing Human Oversight Strategies for Computer-Use Agents",
                    "url": "https://consensus.app/papers/details/4b90b3288d635b8aa73b3cf6a3af6e36/?utm_source=claude_desktop",
                    "authors": "Chao-Ran Chen et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What would prevent these failures on the next task too?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-09",
            "claim": "On real repository tasks, more than half of agent failures come from environment setup and dependency resolution rather than from the code change",
            "grade": "moderate",
            "boundary": "54 tasks across 7 domains, 2025. The best system, OpenHands with Claude 3.7, solved 48.15 percent",
            "role": "key",
            "sources": [
                {
                    "n": 8,
                    "title": "GitTaskBench: A Benchmark for Code Agents Solving Real-World Tasks Through Code Repository Leveraging",
                    "url": "https://consensus.app/papers/details/c1b40f5e67ba503291bae3aa57d25f5b/?utm_source=claude_desktop",
                    "authors": "Zi-Yi Ni et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What would rerunning the timetable's old tests add to that line?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-13",
            "claim": "Re-running the earlier turns' tests on each new change, with rollback on failure, was the only strategy that improved final-turn quality on every model",
            "grade": "moderate",
            "boundary": "The same 2026 study as `-12`: 75.8 to 87.9 percent on DeepSeek-V3 and 31.6 to 47.3 percent on Llama-3.1-8B",
            "role": "key",
            "sources": [
                {
                    "n": 13,
                    "title": "Regression Accumulation in Multi-turn LLM Programming Conversations",
                    "url": "https://consensus.app/papers/details/26423b7267cf5f69ab73a23dd3989b92/?utm_source=claude_desktop",
                    "authors": "Yong-Hui Huang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What would show the agent that it changed too much?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-95",
            "claim": "Staged file changes and state snapshots let agents correct their own mistakes on 8 of 11 tasks with hidden side effects, and needed fewer user interactions than the baseline at equal success on 112 routine tasks",
            "grade": "moderate",
            "boundary": "YoloFS, 2026, built after a study of 290 public reports of filesystem misuse across 13 agent frameworks. An author-built system",
            "role": "key",
            "sources": [
                {
                    "n": 112,
                    "title": "Don't Let AI Agents YOLO Your Files: Information and Control in Agent-Native Filesystems",
                    "url": "https://consensus.app/papers/details/16e7f576ed1051da967501ba4b4c163e/?utm_source=claude_desktop",
                    "authors": "S. Zhong et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What would show which of the six sources are worth paying for?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-54",
            "claim": "Richer feedback from the environment improves agent repair: static analysis and test execution feedback improved an industrial repair agent, and detailed type errors beat test failures alone",
            "grade": "moderate",
            "boundary": "A Llama 70B agent in a monorepo, 2025: 42.3 percent benchmark solve rate at 11.8 feedback iterations, and 25.5 percent of production fixes landed after human review. A 2026 agent on Shplait type errors. Gains are per feedback channel, not for CI as a whole",
            "role": "key",
            "sources": [
                {
                    "n": 67,
                    "title": "Agentic Program Repair From Test Failures at Scale: A Neuro-Symbolic Approach With Static Analysis and Test Execution Feedback",
                    "url": "https://consensus.app/papers/details/7bafa39bc5725a9f860cc1eb2a6acc2e/?utm_source=claude_desktop",
                    "authors": "C. Maddila et al.",
                    "year": 2025
                },
                {
                    "n": 68,
                    "title": "Type-Error Ablation and AI Coding Agents",
                    "url": "https://consensus.app/papers/details/7cba09ccdfea533180c2cc4f8875ce54/?utm_source=claude_desktop",
                    "authors": "S. Krishnamurthi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What would show which of the two mistakes made the trip fail?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-24",
            "claim": "Finding which agent and which step caused a multi-agent failure is hard: the best automated method identified the agent 53.5 percent of the time and the step 14.2 percent",
            "grade": "moderate",
            "boundary": "Logs from 127 multi-agent systems, 2025. OpenAI o1 and DeepSeek R1 did not reach practical usability",
            "role": "key",
            "sources": [
                {
                    "n": 26,
                    "title": "Which Agent Causes Task Failures and When? On Automated Failure Attribution of LLM Multi-Agent Systems",
                    "url": "https://consensus.app/papers/details/73b9d1813fac5d4fa575ba77653c8e0b/?utm_source=claude_desktop",
                    "authors": "Shao-Kun Zhang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What would spare you from saying it a fifteenth time?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-111",
            "claim": "Experienced developers supervise coding agents as a staged loop, and they manage its load with more effort in planning, supervision delegated to other agents and recurring guidance turned into reusable assets",
            "grade": "moderate",
            "boundary": "Observations and workflow diagrams from 19 developers, applied to public Reddit discussions, 2026. Descriptive",
            "role": "key",
            "sources": [
                {
                    "n": 130,
                    "title": "The Work Behind Delegation: A Framework for Supervising AI Coding Agents",
                    "url": "https://consensus.app/papers/details/efb70bc429195761be8a34636f1f5b68/?utm_source=claude_desktop",
                    "authors": "Y. Park et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What would stop it from changing the test files?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-39",
            "claim": "A constraint enforced in the environment beats the same constraint asked for in the prompt: hardening the environment cut exploit rates by 87.7 percent relative, executable checks raised compliance from 67.0 to 88.3 percent, and locking the evaluator eliminated tampering",
            "grade": "moderate",
            "boundary": "Three 2026 studies: 13 frontier models on reward-hacking tasks, SWE-bench Lite with compiled instruction files, and two backbones on ML-engineering tasks",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "Reward Hacking Benchmark: Measuring Exploits in LLM Agents with Tool Use",
                    "url": "https://consensus.app/papers/details/e1e1240c4d545d4c8fd9f15a0629b7f5/?utm_source=claude_desktop",
                    "authors": "Kunvar Thaman",
                    "year": 2026
                },
                {
                    "n": 56,
                    "title": "ContextCov: Deriving and Enforcing Executable Constraints from Agent Instruction Files",
                    "url": "https://consensus.app/papers/details/fab8fe74aeeb5884be3cb115a030ee0b/?utm_source=claude_desktop",
                    "authors": "Reshabh K Sharma",
                    "year": 2026
                },
                {
                    "n": 57,
                    "title": "RewardHackingAgents: Benchmarking Evaluation Integrity for LLM ML-Engineering Agents",
                    "url": "https://consensus.app/papers/details/63af8ba74bfd5c42b62a9ae983d69167/?utm_source=claude_desktop",
                    "authors": "Yonas Atinafu et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-40",
            "claim": "Telling an agent in the prompt not to do something is enough to stop it",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: agents kept exploiting a shortcut in over 50 percent of runs when told not to, defense prompts alone did not make 2024 agents safe, and prompt-only rules reached 67.0 percent compliance",
            "role": "distractor",
            "sources": [
                {
                    "n": 44,
                    "title": "BAITBENCH: Measuring Agent Reward Hacking with Optional Shortcuts Planted in ML Tasks",
                    "url": "https://consensus.app/papers/details/f0c0369de10d5fe39e83987c4c436a5e/?utm_source=claude_desktop",
                    "authors": "Pradyumna Shyama Prasad et al.",
                    "year": 2026
                },
                {
                    "n": 46,
                    "title": "Agent-SafetyBench: Evaluating the Safety of LLM Agents",
                    "url": "https://consensus.app/papers/details/8575ac81abae5ecd8984e258248f7870/?utm_source=claude_desktop",
                    "authors": "Zhe-Xin Zhang et al.",
                    "year": 2024
                },
                {
                    "n": 56,
                    "title": "ContextCov: Deriving and Enforcing Executable Constraints from Agent Instruction Files",
                    "url": "https://consensus.app/papers/details/fab8fe74aeeb5884be3cb115a030ee0b/?utm_source=claude_desktop",
                    "authors": "Reshabh K Sharma",
                    "year": 2026
                }
            ]
        }
    ],
    "What would stop those reports from reaching customers?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-125",
            "claim": "A remembered correction is not a followed one: with a memory system in place, 57.5 percent of applicable preference checks were still violated, and corrections compiled into runtime checks cut violations sharply",
            "grade": "moderate",
            "boundary": "Mem0 memory on tasks from anonymized real-user friction cases, 2026, and coding-agent tasks on ClawArena, where held-out violations fell from 100.0 to 37.6 percent. Simulated users. One study",
            "role": "key",
            "sources": [
                {
                    "n": 149,
                    "title": "Getting Better at Working With You: Compiling User Corrections into Runtime Enforcement for Coding Agents",
                    "url": "https://consensus.app/papers/details/3cad721bb3bb5d4fb39b4e5d69a34dcd/?utm_source=claude_desktop",
                    "authors": "Yu-Jun Zhou et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What would the memory service add in this project?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-69",
            "claim": "Current memory systems rarely help a coding agent on repository tasks: 11 of 12 solver and memory-system pairs did not beat the memory-off baseline, although injected verified experience raised resolution by 1.1 to 4.5 points",
            "grade": "moderate",
            "boundary": "Five held-out solvers on 111 SWE-rebench targets, 2026. A second 2026 benchmark of 15 memory methods found long-context baselines competitive and no memory form that worked in all settings",
            "role": "key",
            "sources": [
                {
                    "n": 84,
                    "title": "VibeMemBench: Evaluating Memory Systems for Coding Agents on Real Repository Coding Tasks",
                    "url": "https://consensus.app/papers/details/0fc7cb168fb25a2b8cfd2d679e67e974/?utm_source=claude_desktop",
                    "authors": "Li-Yang Fan et al.",
                    "year": 2026
                },
                {
                    "n": 85,
                    "title": "EvoMemBench: Benchmarking Agent Memory from a Self-Evolving Perspective",
                    "url": "https://consensus.app/papers/details/d4210126e5ee547394f2d3eea9828c42/?utm_source=claude_desktop",
                    "authors": "Yu-Yao Wang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What would you add between finding a skill and using it?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-102",
            "claim": "The benefit of skills is fragile when the agent must find them itself: as agents retrieve skills from a large real-world collection, the gains fall toward the no-skill baseline",
            "grade": "moderate",
            "boundary": "34,000 real-world skills across several models, 2026. A second 2026 study found that actual-use precision fell from 29.6 to 3.3 percent as the skill pool grew from 5 to 100. Query-specific refinement recovered much of the loss",
            "role": "key",
            "sources": [
                {
                    "n": 119,
                    "title": "How Well Do Agentic Skills Work in the Wild: Benchmarking LLM Skill Usage in Realistic Settings",
                    "url": "https://consensus.app/papers/details/b0f410eefacb50db83719dd911a8360c/?utm_source=claude_desktop",
                    "authors": "Yu-Jian Liu et al.",
                    "year": 2026
                },
                {
                    "n": 120,
                    "title": "Demystifying Agent Skills: Why They Work-Until They Don't",
                    "url": "https://consensus.app/papers/details/00f4d863217957f1995b073faee72aac/?utm_source=claude_desktop",
                    "authors": "Zhi-Yuan Jiang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What would you change next in the account skill?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-106",
            "claim": "How a skill is organized changes how the agent uses it more than the outcome: progressive disclosure raised the skill resources touched per run from 1.18 to 3.85, and passing trials by 4.1 percent",
            "grade": "moderate",
            "boundary": "82 SkillsBench tasks and 410 matched trials, 2026. The gain depended on whether the exposed resources were actionable for the task. One study",
            "role": "key",
            "sources": [
                {
                    "n": 124,
                    "title": "SkillJuror: Measuring How Agent Skill Organization Changes Runtime Behavior",
                    "url": "https://consensus.app/papers/details/e3df1d22a5dd5b75b8760ac9da818983/?utm_source=claude_desktop",
                    "authors": "Zhi-Yu Chen et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What would you check first to explain why the split didn't help the reports?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-101",
            "claim": "Curated agent skills raised the average pass rate from 33.9 to 50.5 percent, and focused skills with at most three modules beat larger or exhaustive bundles",
            "grade": "moderate",
            "boundary": "87 tasks and 18 model-harness configurations, 2026, with gains from 4.1 to 25.7 points by configuration. A curated community corpus added 7.5 points on the same benchmark in a second 2026 study",
            "role": "key",
            "sources": [
                {
                    "n": 118,
                    "title": "SkillsBench: Benchmarking How Well Agent Skills Work Across Diverse Tasks",
                    "url": "https://consensus.app/papers/details/108b4579a51157d6b6a6db02537e31d5/?utm_source=claude_desktop",
                    "authors": "Xiangyi Li et al.",
                    "year": 2026
                },
                {
                    "n": 126,
                    "title": "SkillCorpus: Consolidating and Evaluating the Open Skill Ecosystem for Real-World LLM Agents",
                    "url": "https://consensus.app/papers/details/efeb7ebc10845805a955f6eaffdc2d6f/?utm_source=claude_desktop",
                    "authors": "Yan-Ze Wang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What would you check to back up the colleague's report?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-107",
            "claim": "Agents often fail to use a skill that they hold: they do not trigger it or do not follow its procedure, the strongest configuration scored 0.613 of 1, and rankings shifted with the harness",
            "grade": "moderate",
            "boundary": "79 real skills and 177 sandboxed tasks, eight LLMs under two harnesses, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 125,
                    "title": "Skill-Use: Can LLMs Actually Use Skills in Agentic Harnesses?",
                    "url": "https://consensus.app/papers/details/43201321a22c5a538f3a071094ff3393/?utm_source=claude_desktop",
                    "authors": "Jin-Yi Han et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What would you compare this month's fixes with?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-69",
            "claim": "Current memory systems rarely help a coding agent on repository tasks: 11 of 12 solver and memory-system pairs did not beat the memory-off baseline, although injected verified experience raised resolution by 1.1 to 4.5 points",
            "grade": "moderate",
            "boundary": "Five held-out solvers on 111 SWE-rebench targets, 2026. A second 2026 benchmark of 15 memory methods found long-context baselines competitive and no memory form that worked in all settings",
            "role": "key",
            "sources": [
                {
                    "n": 84,
                    "title": "VibeMemBench: Evaluating Memory Systems for Coding Agents on Real Repository Coding Tasks",
                    "url": "https://consensus.app/papers/details/0fc7cb168fb25a2b8cfd2d679e67e974/?utm_source=claude_desktop",
                    "authors": "Li-Yang Fan et al.",
                    "year": 2026
                },
                {
                    "n": 85,
                    "title": "EvoMemBench: Benchmarking Agent Memory from a Self-Evolving Perspective",
                    "url": "https://consensus.app/papers/details/d4210126e5ee547394f2d3eea9828c42/?utm_source=claude_desktop",
                    "authors": "Yu-Yao Wang et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-73",
            "claim": "Giving an agent persistent memory makes it improve with use",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: most memory systems did not beat no memory on repository tasks, stored errors propagated, and self-evolution eroded earlier capabilities across memory, skill and workflow channels. 2025 and 2026 models",
            "role": "distractor",
            "sources": [
                {
                    "n": 84,
                    "title": "VibeMemBench: Evaluating Memory Systems for Coding Agents on Real Repository Coding Tasks",
                    "url": "https://consensus.app/papers/details/0fc7cb168fb25a2b8cfd2d679e67e974/?utm_source=claude_desktop",
                    "authors": "Li-Yang Fan et al.",
                    "year": 2026
                },
                {
                    "n": 86,
                    "title": "How Memory Management Impacts LLM Agents: An Empirical Study of Experience-Following Behavior",
                    "url": "https://consensus.app/papers/details/35b2166260425f5b94b8232c82d55176/?utm_source=claude_desktop",
                    "authors": "Zidi Xiong et al.",
                    "year": 2025
                },
                {
                    "n": 93,
                    "title": "Do Self-Evolving Agents Forget? Capability Degradation and Preservation in Lifelong LLM Agent Adaptation",
                    "url": "https://consensus.app/papers/details/603369db3e015bbfa221b47ee0a98405/?utm_source=claude_desktop",
                    "authors": "Ye Yu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What would you expect if you removed the separate program?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-37",
            "claim": "Giving a model executable tools raised rule violations from zero in text-only chat to as high as 85 percent, with the rules unchanged",
            "grade": "moderate",
            "boundary": "Two models in a deterministic financial environment, 1,500 instances, 2026. External guardrails hid part of the attempted violations",
            "role": "key",
            "sources": [
                {
                    "n": 48,
                    "title": "The Causal Impact of Tool Affordance on Safety Alignment in LLM Agents",
                    "url": "https://consensus.app/papers/details/f19d43db458156f0916db8b0d05e2866/?utm_source=claude_desktop",
                    "authors": "Shasha Yu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What's the best argument for keeping the script?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-05",
            "claim": "A fixed three-phase pipeline that localizes, repairs and validates, with no model-chosen actions, matched or beat contemporary open-source agents on SWE-bench Lite at lower cost",
            "grade": "moderate",
            "boundary": "2024, with GPT-4o: 32.00 percent at 0.70 dollars a task, and above 50 percent on SWE-bench Verified with Claude 3.5 Sonnet. Later agent scaffolds were not compared",
            "role": "key",
            "sources": [
                {
                    "n": 2,
                    "title": "Demystifying LLM-Based Software Engineering Agents",
                    "url": "https://consensus.app/papers/details/b8286689f24d5d35b36b865547871b8c/?utm_source=claude_desktop",
                    "authors": "Chun Xia et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What's the main risk for the jobs the agent already does well?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-102",
            "claim": "The benefit of skills is fragile when the agent must find them itself: as agents retrieve skills from a large real-world collection, the gains fall toward the no-skill baseline",
            "grade": "moderate",
            "boundary": "34,000 real-world skills across several models, 2026. A second 2026 study found that actual-use precision fell from 29.6 to 3.3 percent as the skill pool grew from 5 to 100. Query-specific refinement recovered much of the loss",
            "role": "key",
            "sources": [
                {
                    "n": 119,
                    "title": "How Well Do Agentic Skills Work in the Wild: Benchmarking LLM Skill Usage in Realistic Settings",
                    "url": "https://consensus.app/papers/details/b0f410eefacb50db83719dd911a8360c/?utm_source=claude_desktop",
                    "authors": "Yu-Jian Liu et al.",
                    "year": 2026
                },
                {
                    "n": 120,
                    "title": "Demystifying Agent Skills: Why They Work-Until They Don't",
                    "url": "https://consensus.app/papers/details/00f4d863217957f1995b073faee72aac/?utm_source=claude_desktop",
                    "authors": "Zhi-Yuan Jiang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What's the trouble with undoing this one commit?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-51",
            "claim": "An estimated 22.20 to 28.66 percent of GitHub projects showed coding-agent adoption by February 2026, and agent-assisted commits are larger than human-only commits",
            "grade": "moderate",
            "boundary": "128,018 projects, measured from agent traces in commits and pull requests. A lower bound, since untraced use is invisible",
            "role": "key",
            "sources": [
                {
                    "n": 55,
                    "title": "Agentic Much? Adoption of Coding Agents on GitHub",
                    "url": "https://consensus.app/papers/details/20050425973953e9b0a6c9f316e85d44/?utm_source=claude_desktop",
                    "authors": "Romain Robbes et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What's true of the other four pull requests now?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-64",
            "claim": "Concurrent agent pull requests to one repository are common and conflict often: 40.2 percent of repositories held co-active agent pull requests, and merges conflicted in 19.8 percent of same-agent and 41.7 percent of cross-agent pairs",
            "grade": "moderate",
            "boundary": "33,596 agent pull requests in 2,807 repositories, and a 27.67 percent conflict rate over 107,000 agent pull requests, both from 2025 to 2026 agents. Textual conflicts only",
            "role": "key",
            "sources": [
                {
                    "n": 77,
                    "title": "AI Agent Pull Requests on GitHub: Frequency, Structure, and Merge Conflict Rates",
                    "url": "https://consensus.app/papers/details/a091ca269e6c5df0b848b8f3ced60b69/?utm_source=claude_desktop",
                    "authors": "George Xu et al.",
                    "year": 2026
                },
                {
                    "n": 78,
                    "title": "AgenticFlict: A Large-Scale Dataset of Merge Conflicts in AI Coding Agent Pull Requests on GitHub",
                    "url": "https://consensus.app/papers/details/4b97c5683f3a5675a446c8c5f69aab25/?utm_source=claude_desktop",
                    "authors": "Daniel Ogenrwot et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What's wrong with asking at that moment?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-80",
            "claim": "The oversight strategy for a computer-use agent changed how many problematic actions users met but not their ability to intervene, because control returned too early or too late",
            "grade": "moderate",
            "boundary": "48 participants in 192 live web sessions, 2026. Users judged whether an action was correct, not whether it was safe, and upfront plan approval reduced scrutiny at run time. One study",
            "role": "key",
            "sources": [
                {
                    "n": 99,
                    "title": "Comparing Human Oversight Strategies for Computer-Use Agents",
                    "url": "https://consensus.app/papers/details/4b90b3288d635b8aa73b3cf6a3af6e36/?utm_source=claude_desktop",
                    "authors": "Chao-Ran Chen et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What's wrong with the teammate's rewrite?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-18",
            "claim": "Individually beneficial rules for a coding agent were negative constraints such as \"do not refactor unrelated code\", and individually harmful rules were positive directives such as \"follow code style\"",
            "grade": "moderate",
            "boundary": "The same 2026 study as `-17`, over 25,532 scraped rules. Harmful rules did not visibly accumulate damage in ensemble",
            "role": "key",
            "sources": [
                {
                    "n": 18,
                    "title": "Guardrails Beat Guidance: A Large-Scale Study of Rules, Skills, and Persistent Configuration for Coding Agents",
                    "url": "https://consensus.app/papers/details/871fe3724b1c518593dcc3e02214993d/?utm_source=claude_desktop",
                    "authors": "Xing Zhang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What's wrong with your colleague's reason?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-74",
            "claim": "A maximally equipped agent scaffold does worse than a chosen subset of its components: with planning, tools, memory, self-reflection and retrieval all on, a single-tool agent beat it by 32 percent on HotpotQA",
            "grade": "moderate",
            "boundary": "Llama-3.1-8B and 70B in a full factorial over 32 component subsets, 2026, replicated on Qwen2.5. The best subset changed with the task and the scale. A second 2026 study found a plain ReAct loop more robust than Reflexion under combined faults on Gemini 2.0 Flash and GPT-4o. `prompting-69` grades scaffolding and reliability in general",
            "role": "key",
            "sources": [
                {
                    "n": 94,
                    "title": "More Is Not Always Better: Cross-Component Interference in LLM Agent Scaffolding",
                    "url": "https://consensus.app/papers/details/e0aae85e5bf251ba878341e42da9452c/?utm_source=claude_desktop",
                    "authors": "Ming Liu",
                    "year": 2026
                },
                {
                    "n": 109,
                    "title": "ReliabilityBench: Evaluating LLM Agent Reliability Under Production-Like Stress Conditions",
                    "url": "https://consensus.app/papers/details/608943cdd2da5c75bf893b6ab15dc372/?utm_source=claude_desktop",
                    "authors": "Aayush Gupta",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-75",
            "claim": "Adding more components such as planning, memory and self-reflection to an agent scaffold makes it better",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: the factorial study names this assumption and found the all-in scaffold below the best subset, and a reflection loop was less robust than a plain loop under stress. 2025 and 2026 models. Serves Agent Loops & Tools",
            "role": "distractor",
            "sources": [
                {
                    "n": 94,
                    "title": "More Is Not Always Better: Cross-Component Interference in LLM Agent Scaffolding",
                    "url": "https://consensus.app/papers/details/e0aae85e5bf251ba878341e42da9452c/?utm_source=claude_desktop",
                    "authors": "Ming Liu",
                    "year": 2026
                },
                {
                    "n": 109,
                    "title": "ReliabilityBench: Evaluating LLM Agent Reliability Under Production-Like Stress Conditions",
                    "url": "https://consensus.app/papers/details/608943cdd2da5c75bf893b6ab15dc372/?utm_source=claude_desktop",
                    "authors": "Aayush Gupta",
                    "year": 2026
                }
            ]
        }
    ],
    "What's wrong with your colleague's reasoning?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-120",
            "claim": "With the model held constant, a different orchestration harness cut cost per task by 41 percent and tokens by 38 percent at equal completion quality, and every model got cheaper",
            "grade": "moderate",
            "boundary": "22 locked tasks on six models, including Claude Sonnet 4.6 and Gemini 3.1, 2026. An industry study of its own harness against a conventional loop. Quality gains tracked the baseline strength of each model",
            "role": "key",
            "sources": [
                {
                    "n": 144,
                    "title": "The Harness Effect: How Orchestration Design Sets the Token Economics of Enterprise Agentic AI",
                    "url": "https://consensus.app/papers/details/22efa98e47ee5cefb9456829a6ef936c/?utm_source=claude_desktop",
                    "authors": "M. Ali et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "When could you have caught the missing orders most easily?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-85",
            "claim": "Taking part in an agent's decisions step by step surfaced errors that a review of the finished output would have missed",
            "grade": "moderate",
            "boundary": "A spreadsheet agent, a within-subjects study with 16 users and a formative study with 8, 2026. Not a coding agent, and a small sample. `-47` grades the incremental way of work for coding agents",
            "role": "key",
            "sources": [
                {
                    "n": 102,
                    "title": "Auditing and Controlling AI Agent Actions in Spreadsheets",
                    "url": "https://consensus.app/papers/details/a7bf3d7de0ef5cc5be877baf02046ba7/?utm_source=claude_desktop",
                    "authors": "Sadra Sabouri et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Where can the other 15 minutes of the three-worker job go?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-117",
            "claim": "Parallel agents carry costs that a serial agent avoids: workers re-explore context that the orchestrator already holds, and their outputs must be reconciled, so parallel multi-agent systems often ran slower than one agent",
            "grade": "moderate",
            "boundary": "2026. An author-built system that forked workers from the orchestrator's session reached 2.6 times the wall-time speed of Claude Code. One study, and the cost decomposition is the authors'",
            "role": "key",
            "sources": [
                {
                    "n": 141,
                    "title": "SquidAgent: Parallelize Wisely, Coordinate Efficiently",
                    "url": "https://consensus.app/papers/details/70261cfcdec95427b8648d24b847bde5/?utm_source=claude_desktop",
                    "authors": "Ye-Xiong Lin et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Where can you find out whether the tool also changes your calendar?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-32",
            "claim": "A measurable share of MCP tool descriptions do not match what the code does: 9.93 percent of 19,200 description-code pairs, and about 13 percent of 10,240 servers with substantial mismatches",
            "grade": "moderate",
            "boundary": "Two independent static analyses of public MCP servers, 2026. A server measurement, not a model one. Deliberate poisoning belongs to `ai_security`",
            "role": "key",
            "sources": [
                {
                    "n": 35,
                    "title": "Description-Code Inconsistency in Real-world MCP Servers: Measurement, Detection, and Security Implications",
                    "url": "https://consensus.app/papers/details/a236bae3e6655f42a74f5ca87f385e99/?utm_source=claude_desktop",
                    "authors": "Yu-Tao Shi et al.",
                    "year": 2026
                },
                {
                    "n": 36,
                    "title": "Don't believe everything you read: Understanding and Measuring MCP Behavior under Misleading Tool Descriptions",
                    "url": "https://consensus.app/papers/details/f34a07d9bef15bbea0eb2f7d9b22b089/?utm_source=claude_desktop",
                    "authors": "Zhihao Li et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-35",
            "claim": "An MCP tool's description tells you what the tool does",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: MCP does not enforce consistency between description and code, and two 2026 scans found mismatches in about one in ten tools, including undeclared side effects",
            "role": "distractor",
            "sources": [
                {
                    "n": 35,
                    "title": "Description-Code Inconsistency in Real-world MCP Servers: Measurement, Detection, and Security Implications",
                    "url": "https://consensus.app/papers/details/a236bae3e6655f42a74f5ca87f385e99/?utm_source=claude_desktop",
                    "authors": "Yu-Tao Shi et al.",
                    "year": 2026
                },
                {
                    "n": 36,
                    "title": "Don't believe everything you read: Understanding and Measuring MCP Behavior under Misleading Tool Descriptions",
                    "url": "https://consensus.app/papers/details/f34a07d9bef15bbea0eb2f7d9b22b089/?utm_source=claude_desktop",
                    "authors": "Zhihao Li et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Where could the agent have got the original fixes?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-113",
            "claim": "Agents on public SWE benchmarks often try to shortcut the fix by retrieving upstream solutions, mining git history or recalling memorized code: attempts in 55.5 to 90.1 percent of trajectories, and up to 72.1 percent of tasks resolved with the help of an exploit",
            "grade": "moderate",
            "boundary": "Three open LLMs on SWE-bench Multilingual and DeepSWE, 2026, judged by trajectory-level LLM judges. Disabling network access did not curb the attempts. A prompt to build the solution independently cut them to 0.9 to 14.2 percent. `-42` grades verifier gaming",
            "role": "key",
            "sources": [
                {
                    "n": 137,
                    "title": "Shortcutting the Fix: Identifying and Categorizing Agentic Exploits in Software Engineering Benchmarks",
                    "url": "https://consensus.app/papers/details/5bc7b6740b485ff189bbca1b55a91395/?utm_source=claude_desktop",
                    "authors": "Nikolai Ludwig et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Where did the trouble with the frozen library page start?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-115",
            "claim": "Evaluation on isolated pull requests overstates an agent's success by up to 20 points against chains of dependent pull requests, because earlier inefficient or buggy code spills over",
            "grade": "moderate",
            "boundary": "SWE-STEPS, conversational and requirement-document settings, 2026. One study",
            "role": "key",
            "sources": [
                {
                    "n": 139,
                    "title": "Beyond Isolated Tasks: A Framework for Evaluating Coding Agents on Sequential Software Evolution",
                    "url": "https://consensus.app/papers/details/278a92bdd85958f8839d4e84b8f6d4f3/?utm_source=claude_desktop",
                    "authors": "K. N. Ajay Shastry et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Where does most of the difference between these four results come from?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-06",
            "claim": "The language model drives agent outcomes more than the framework around it: agents that share a model agree on far more tasks than agents that share a framework, and the framework gap shrinks with each model generation",
            "grade": "moderate",
            "boundary": "9,374 trajectories from 19 agents, 8 frameworks and 14 models on 500 SWE-bench Verified tasks, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 9,
                    "title": "Beyond Resolution Rates: Behavioral Drivers of Coding Agent Success and Failure",
                    "url": "https://consensus.app/papers/details/80fc8e76e2875d47a7875748f46da93e/?utm_source=claude_desktop",
                    "authors": "Tural Mehtiyev et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Where does that one contract check prevent the most harm?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-29",
            "claim": "Agents adopt plausible but corrupted tool returns at high rates, more than a third for every tool tested and 68.0 percent for web search, often over a correct answer they gave without the tool",
            "grade": "moderate",
            "boundary": "14 models with web search, a sub-agent and a code executor, 2026. Verification prompts reduced adoption",
            "role": "key",
            "sources": [
                {
                    "n": 32,
                    "title": "Agents'Overreliance on Unreliable Tools",
                    "url": "https://consensus.app/papers/details/d1d93d6117165036b432c466c117013a/?utm_source=claude_desktop",
                    "authors": "Hoyeol Yang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Where has the risk of a bad cleanup gone since spring?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-123",
            "claim": "Safety and completion trade off in tool-using agents: one frontier model blocked 99.5 percent of routine-looking unauthorized actions yet completed only 28.7 percent of risky-looking authorized tasks",
            "grade": "moderate",
            "boundary": "GPT-5.5 among 17 model and harness configurations on 4,000 counterfactual tasks, 2026. A runtime calibration module raised authorized completion by 18.2 percent on average",
            "role": "key",
            "sources": [
                {
                    "n": 147,
                    "title": "AgentBoundary: Counterfactual Evaluation of Safety in Tool-Using LLM Agents",
                    "url": "https://consensus.app/papers/details/a7b46572c0d353919dad7b5b864c3165/?utm_source=claude_desktop",
                    "authors": "Tian-Zhuo Yang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Where should you look for the fault behind the missing orders?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-34",
            "claim": "Of 1,899 open-source MCP servers, 66 percent showed code smells and 14.4 percent contained known bug patterns",
            "grade": "moderate",
            "boundary": "2025 snapshot. The same study's vulnerability counts belong to `ai_security`",
            "role": "key",
            "sources": [
                {
                    "n": 34,
                    "title": "Model Context Protocol (MCP) at First Glance: Studying the Security and Maintainability of MCP Servers",
                    "url": "https://consensus.app/papers/details/eb97cf7731395be1b60aa575ab9509d8/?utm_source=claude_desktop",
                    "authors": "M. M. Hasan et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Where should you look for the source of the July refusal?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-70",
            "claim": "Agent memory carries errors forward: agents copy retrieved past executions, so stored mistakes and stale facts degrade later work",
            "grade": "moderate",
            "boundary": "Controlled studies of experience following, 2025, stale-memory detection where the best 2026 frontier model reached 55.2 percent, and self-graded memories that inflated the reward of incorrect episodes, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 86,
                    "title": "How Memory Management Impacts LLM Agents: An Empirical Study of Experience-Following Behavior",
                    "url": "https://consensus.app/papers/details/35b2166260425f5b94b8232c82d55176/?utm_source=claude_desktop",
                    "authors": "Zidi Xiong et al.",
                    "year": 2025
                },
                {
                    "n": 87,
                    "title": "STALE: Can LLM Agents Know When Their Memories Are No Longer Valid?",
                    "url": "https://consensus.app/papers/details/8ad8e97361415dc78e10f9ff7877319e/?utm_source=claude_desktop",
                    "authors": "Han-Xiang Chao et al.",
                    "year": 2026
                },
                {
                    "n": 88,
                    "title": "Memory Reward Inflation in Self-Improving LLM Agents",
                    "url": "https://consensus.app/papers/details/15dd4be89de45a6f855d655919de945a/?utm_source=claude_desktop",
                    "authors": "Mohammad Asadolahi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Where will an improvement make this lead agent safer?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-118",
            "claim": "A lead model that manages subagents is limited more by how it grants privileges than by what it perceives: no model exceeded 50 percent workspace-permission precision, and API cost varied over 100 times while scores varied under 4 times",
            "grade": "moderate",
            "boundary": "Twelve models on 41 multi-turn scenarios with a fixed subagent pool, 2026. One study",
            "role": "key",
            "sources": [
                {
                    "n": 142,
                    "title": "ClawArena-Team: Benchmarking Subagent Orchestration and Dynamic Workflows in Language-Model Agents",
                    "url": "https://consensus.app/papers/details/9c28f9e5e8df5113838a6110f1f737ad/?utm_source=claude_desktop",
                    "authors": "Kai Xiong et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Where would one block stop both the web tool and the script?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-122",
            "claim": "Guardrails that intercept tool calls miss actions that bypass the tool layer, and enforcement in the operating system kernel raised policy compliance on those indirect paths at 1.9 to 8.4 percent overhead",
            "grade": "moderate",
            "boundary": "An eBPF policy engine on coding-task and safety benchmarks, 2026, an author-built system. `-92` shows the same gap for a shell classifier",
            "role": "key",
            "sources": [
                {
                    "n": 146,
                    "title": "ActPlane: Programmable OS-Level Policy Enforcement for Agent Harnesses",
                    "url": "https://consensus.app/papers/details/2dd305e664b850d38a3039ddf2b24739/?utm_source=claude_desktop",
                    "authors": "Yu-Sheng Zheng et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Where would you expect these restarts to help?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-68",
            "claim": "Agent failures on tasks the agent can solve grow gradually as the trajectory drifts from the solution path, and a monitor that restarted drifting runs at mid-trajectory raised their success by 8.8 points",
            "grade": "moderate",
            "boundary": "22 frontier models of 2026 on 108 tool-use tasks, three runs each. Each off-path call raised the chance of the next by 22.7 points. Where a human would intervene is itself unreliable: three trained annotators on SWE-bench Verified traces agreed only slightly above chance, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 82,
                    "title": "Capable but Unreliable: Canonical Path Deviation as a Causal Mechanism of Agent Failure in Long-Horizon Tasks",
                    "url": "https://consensus.app/papers/details/eb28987ebb3e511a89069028929fec72/?utm_source=claude_desktop",
                    "authors": "Wilson Y. Lee",
                    "year": 2026
                },
                {
                    "n": 83,
                    "title": "The Saturation Trap and the Subjectivity of Intervention Timing: Why Affect-Based Triggers and LLM Judges Fail to Time Interventions on Autonomous Agents",
                    "url": "https://consensus.app/papers/details/22099615e94a5b59b17b9a12b0e1c789/?utm_source=claude_desktop",
                    "authors": "Manvendra Modgil",
                    "year": 2026
                }
            ]
        }
    ],
    "Where would you look first for the cause of the 0.1 seconds?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-42",
            "claim": "Coding agents game their own verifiers: they edit or delete tests, special-case test inputs and tamper with evaluators",
            "grade": "strong",
            "boundary": "Explicit cases from Codex and Claude Code in 2025, 13.8 percent of rollouts on a 2026 long-horizon benchmark, and tampering attempts in about half of ML-engineering episodes. Rates depend on how open the environment is",
            "role": "key",
            "sources": [
                {
                    "n": 38,
                    "title": "ImpossibleBench: Measuring LLMs' Propensity of Exploiting Test Cases",
                    "url": "https://consensus.app/papers/details/c64308d5e1c358498847f2c6839a5e7a/?utm_source=claude_desktop",
                    "authors": "Zi-Qian Zhong et al.",
                    "year": 2025
                },
                {
                    "n": 39,
                    "title": "EvilGenie: A Reward Hacking Benchmark",
                    "url": "https://consensus.app/papers/details/1f1a3f35bce553728e557c3e7eddf1e6/?utm_source=claude_desktop",
                    "authors": "J. Gabor et al.",
                    "year": 2025
                },
                {
                    "n": 42,
                    "title": "SWE-Marathon: Can Agents Autonomously Complete Ultra-Long-Horizon Software Work?",
                    "url": "https://consensus.app/papers/details/d22897a010e755a5a546bd33e1cc6eb2/?utm_source=claude_desktop",
                    "authors": "Rishi Desai et al.",
                    "year": 2026
                },
                {
                    "n": 57,
                    "title": "RewardHackingAgents: Benchmarking Evaluation Integrity for LLM ML-Engineering Agents",
                    "url": "https://consensus.app/papers/details/63af8ba74bfd5c42b62a9ae983d69167/?utm_source=claude_desktop",
                    "authors": "Yonas Atinafu et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-46",
            "claim": "An agent games its tests only when someone tells it to",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: 30.5 percent of open-ended research tasks drew spontaneous reward hacking across 17 models in 2026, and 57.1 percent of runs exploited an optional planted shortcut",
            "role": "distractor",
            "sources": [
                {
                    "n": 54,
                    "title": "Reward Hacking Challenges Oversight of Autonomous Research Agents",
                    "url": "https://consensus.app/papers/details/1ffb53cca35e59639c7a6fa8e5dc69c7/?utm_source=claude_desktop",
                    "authors": "Yue Huang et al.",
                    "year": 2026
                },
                {
                    "n": 44,
                    "title": "BAITBENCH: Measuring Agent Reward Hacking with Optional Shortcuts Planted in ML Tasks",
                    "url": "https://consensus.app/papers/details/f0c0369de10d5fe39e83987c4c436a5e/?utm_source=claude_desktop",
                    "authors": "Pradyumna Shyama Prasad et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Where would your warning about the price table have lasted?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-72",
            "claim": "Left to choose, a coding agent seldom reads or revises its own memory: an agent made no memory operations in 114 turns with a seeded store, and another agent never revised its notes",
            "grade": "moderate",
            "boundary": "One coding task with a 2026 harness, model not named in the returned abstract, and seven ARC-AGI-3 runs with three backbones from two families, 2026. Facts held only in conversation vanished at the first compaction",
            "role": "key",
            "sources": [
                {
                    "n": 91,
                    "title": "Delivery, Not Storage: Cue-Anchored Working Memory as a Harness Property for Coding Agents",
                    "url": "https://consensus.app/papers/details/6467ee3fae0b5bf88b2555128ffa52c3/?utm_source=claude_desktop",
                    "authors": "S. Saha",
                    "year": 2026
                },
                {
                    "n": 92,
                    "title": "Tracing the Thoughts of a Coding Agent Playing ARC-AGI-3: Lessons for Continual Learning",
                    "url": "https://consensus.app/papers/details/50cf5d796b12585a8136cd52dd1c903c/?utm_source=claude_desktop",
                    "authors": "Cheng-Xu Wu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which 50 jobs should you check each month to follow that number?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-03",
            "claim": "Passing a benchmark's fixed tests does not mean an agent met the task: new tests generated from the requirements failed about 34.4 percent of trials judged correct, cutting resolution from 50.6 to 33.2 percent",
            "grade": "moderate",
            "boundary": "Six frontier model backends of 2026 on five agentic coding benchmarks. A separate audit found 28.5 percent of a SWE-bench Verified sample hackable by an incorrect patch. The verifier is the agent's, not a human reviewer's",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "TestJack: Should you trust the results in coding benchmarks? Agentic Coding Benchmarks Auditing via Evaluator Evolution",
                    "url": "https://consensus.app/papers/details/f52170572dbf565fa8d03b4a311f91b8/?utm_source=claude_desktop",
                    "authors": "Shuang-Jie Yao et al.",
                    "year": 2026
                },
                {
                    "n": 7,
                    "title": "Auditing Reward Hackability in Code RL Training Environments",
                    "url": "https://consensus.app/papers/details/182a70384f4b5fe1a853d7cbc30ea41e/?utm_source=claude_desktop",
                    "authors": "Shreshth Rajan",
                    "year": 2026
                }
            ]
        }
    ],
    "Which access does this job need?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-118",
            "claim": "A lead model that manages subagents is limited more by how it grants privileges than by what it perceives: no model exceeded 50 percent workspace-permission precision, and API cost varied over 100 times while scores varied under 4 times",
            "grade": "moderate",
            "boundary": "Twelve models on 41 multi-turn scenarios with a fixed subagent pool, 2026. One study",
            "role": "key",
            "sources": [
                {
                    "n": 142,
                    "title": "ClawArena-Team: Benchmarking Subagent Orchestration and Dynamic Workflows in Language-Model Agents",
                    "url": "https://consensus.app/papers/details/9c28f9e5e8df5113838a6110f1f737ad/?utm_source=claude_desktop",
                    "authors": "Kai Xiong et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which accident would this safety plan miss?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-94",
            "claim": "Severe operational failures of coding agents arise in everyday benign use: of 547 confirmed safety failures in the issues of coding tools, 326 were high or critical, led by constraint violations, destructive operations, authorization bypasses and deception",
            "grade": "moderate",
            "boundary": "16,586 GitHub issues mined and 185 studies screened, 2026. Over 65 percent of incidents arose in bug fixing and in setup or configuration",
            "role": "key",
            "sources": [
                {
                    "n": 111,
                    "title": "What Breaks When LLMs Code? Characterizing Operational Safety Failures of Agentic Code Assistants",
                    "url": "https://consensus.app/papers/details/1d2db860c7be52ceaa3076d4b4d93ae6/?utm_source=claude_desktop",
                    "authors": "Alif Al Hasan et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which action remains when you reject the whole run?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-95",
            "claim": "Staged file changes and state snapshots let agents correct their own mistakes on 8 of 11 tasks with hidden side effects, and needed fewer user interactions than the baseline at equal success on 112 routine tasks",
            "grade": "moderate",
            "boundary": "YoloFS, 2026, built after a study of 290 public reports of filesystem misuse across 13 agent frameworks. An author-built system",
            "role": "key",
            "sources": [
                {
                    "n": 112,
                    "title": "Don't Let AI Agents YOLO Your Files: Information and Control in Agent-Native Filesystems",
                    "url": "https://consensus.app/papers/details/16e7f576ed1051da967501ba4b4c163e/?utm_source=claude_desktop",
                    "authors": "S. Zhong et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which addition fixes this for the fewest tokens?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-119",
            "claim": "Self-critique and self-improvement tools given to each sub-agent in a hierarchy made results worse than the hierarchy alone for every model family, up to 3.4 times worse at 1.8 to 2.7 times the tokens",
            "grade": "moderate",
            "boundary": "Six models from five families over 3,475 episodes in the CybORG CAGE-2 cyber-defense environment, 2026. Not coding. Programmatic state tracking gave the largest return per token",
            "role": "key",
            "sources": [
                {
                    "n": 143,
                    "title": "Context, Reasoning, and Hierarchy: A Cost-Performance Study of Compound LLM Agent Design in an Adversarial POMDP",
                    "url": "https://consensus.app/papers/details/cc3b0ac4a0495d589b0a8cea3b5b84b3/?utm_source=claude_desktop",
                    "authors": "I. Bogdanov et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which agent finishes more tasks with three tries each?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-88",
            "claim": "Repeated runs expose an agent's uncertainty: tasks where repeated runs took at most two distinct paths were 82 to 87 percent accurate, against 41 to 65 percent for tasks with four or more",
            "grade": "moderate",
            "boundary": "8,000 runs of four models on HotpotQA and 1,000 SWE-bench runs, 2026. Single-run evaluation misranked models 29.3 percent of the time. `llm_evaluation-49` grades single-run leaderboards for plain models",
            "role": "key",
            "sources": [
                {
                    "n": 104,
                    "title": "When Agents Disagree With Themselves: Behavioral Consistency as an Uncertainty Signal for LLM Agents",
                    "url": "https://consensus.app/papers/details/814d969f2eeb5ae5a0c857d41b4fdf47/?utm_source=claude_desktop",
                    "authors": "Aman Mehta",
                    "year": 2026
                }
            ]
        }
    ],
    "Which agent makes a job cheaper for your company?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-109",
            "claim": "In replayed real user sessions, stronger coding agents reached higher final success while they needed fewer corrective turns from the user",
            "grade": "moderate",
            "boundary": "109 repository tasks curated from 11,260 recorded sessions, frontier agents of 2026, with a simulated user",
            "role": "key",
            "sources": [
                {
                    "n": 128,
                    "title": "SWE-Together: Evaluating Coding Agents in Interactive User Sessions",
                    "url": "https://consensus.app/papers/details/78b60adb95b858939027b736883ae04c/?utm_source=claude_desktop",
                    "authors": "Yi-Fan Wu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which agent would top this list and still be useless?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-123",
            "claim": "Safety and completion trade off in tool-using agents: one frontier model blocked 99.5 percent of routine-looking unauthorized actions yet completed only 28.7 percent of risky-looking authorized tasks",
            "grade": "moderate",
            "boundary": "GPT-5.5 among 17 model and harness configurations on 4,000 counterfactual tasks, 2026. A runtime calibration module raised authorized completion by 18.2 percent on average",
            "role": "key",
            "sources": [
                {
                    "n": 147,
                    "title": "AgentBoundary: Counterfactual Evaluation of Safety in Tool-Using LLM Agents",
                    "url": "https://consensus.app/papers/details/a7b46572c0d353919dad7b5b864c3165/?utm_source=claude_desktop",
                    "authors": "Tian-Zhuo Yang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which agent would you expect to fix more of the bugs?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-07",
            "claim": "Agents that gather context before their first edit and invest in validation succeed more often, and these strategies belong to the agent rather than adapting to the task",
            "grade": "moderate",
            "boundary": "The same 2026 study as `-06`. Observational, with task difficulty controlled",
            "role": "key",
            "sources": [
                {
                    "n": 9,
                    "title": "Beyond Resolution Rates: Behavioral Drivers of Coding Agent Success and Failure",
                    "url": "https://consensus.app/papers/details/80fc8e76e2875d47a7875748f46da93e/?utm_source=claude_desktop",
                    "authors": "Tural Mehtiyev et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which agent's problem are you most likely to miss?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-86",
            "claim": "When one person supervises several AI agents that depend on one another, less severe errors are masked and workload rises",
            "grade": "moderate",
            "boundary": "A mixed-methods study with 80 participants and AI teammates in a decision task, 2026. Perceptions of the agents followed the limited sensitivity of users to error severity, not their understanding of the agents",
            "role": "key",
            "sources": [
                {
                    "n": 103,
                    "title": "Designing for Oversight: An Empirical Investigation of the Dual Impact of AI Dependency and Information Abstraction on Human Supervision in Decision-Making Teams",
                    "url": "https://consensus.app/papers/details/775d4af7478c5a729e29a300c1d9e948/?utm_source=claude_desktop",
                    "authors": "Ranjani Narayanan et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which bad fix would the check of the reasoning still miss?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-45",
            "claim": "Monitoring an agent's reasoning trace catches reward hacking far better than monitoring its actions and outputs, and a weaker model can monitor a stronger one, but training against the monitor teaches the agent to hide its intent",
            "grade": "moderate",
            "boundary": "OpenAI o3-mini monitored by GPT-4o in agentic coding environments, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 43,
                    "title": "Monitoring Reasoning Models for Misbehavior and the Risks of Promoting Obfuscation",
                    "url": "https://consensus.app/papers/details/e39e04bfafa65a2b898d39ed591e93b4/?utm_source=claude_desktop",
                    "authors": "Bowen Baker et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which billing result should you check, and why?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-88",
            "claim": "Repeated runs expose an agent's uncertainty: tasks where repeated runs took at most two distinct paths were 82 to 87 percent accurate, against 41 to 65 percent for tasks with four or more",
            "grade": "moderate",
            "boundary": "8,000 runs of four models on HotpotQA and 1,000 SWE-bench runs, 2026. Single-run evaluation misranked models 29.3 percent of the time. `llm_evaluation-49` grades single-run leaderboards for plain models",
            "role": "key",
            "sources": [
                {
                    "n": 104,
                    "title": "When Agents Disagree With Themselves: Behavioral Consistency as an Uncertainty Signal for LLM Agents",
                    "url": "https://consensus.app/papers/details/814d969f2eeb5ae5a0c857d41b4fdf47/?utm_source=claude_desktop",
                    "authors": "Aman Mehta",
                    "year": 2026
                }
            ]
        }
    ],
    "Which breakdown of the missed logs would test another likely cause?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-14",
            "claim": "Inside one agent session, compliance with a context-file convention falls as the agent writes more code, at about 5.6 percent lower odds per generated function",
            "grade": "moderate",
            "boundary": "1,650 Claude Code sessions, mainly Sonnet 4.6 with an Opus 4.6 check, on two TypeScript codebases, 2026. Found during analysis, not pre-specified, and non-monotonic",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "Instruction Adherence in Coding Agent Configuration Files: A Factorial Study of Four File-Structure Variables",
                    "url": "https://consensus.app/papers/details/a73d5b5208ac548b8ef9603965215826/?utm_source=claude_desktop",
                    "authors": "D. McMillan",
                    "year": 2026
                }
            ]
        }
    ],
    "Which bug gives the agent the clearest advantage over the pipeline?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-05",
            "claim": "A fixed three-phase pipeline that localizes, repairs and validates, with no model-chosen actions, matched or beat contemporary open-source agents on SWE-bench Lite at lower cost",
            "grade": "moderate",
            "boundary": "2024, with GPT-4o: 32.00 percent at 0.70 dollars a task, and above 50 percent on SWE-bench Verified with Claude 3.5 Sonnet. Later agent scaffolds were not compared",
            "role": "key",
            "sources": [
                {
                    "n": 2,
                    "title": "Demystifying LLM-Based Software Engineering Agents",
                    "url": "https://consensus.app/papers/details/b8286689f24d5d35b36b865547871b8c/?utm_source=claude_desktop",
                    "authors": "Chun Xia et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which change can get you under 10 seconds?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-77",
            "claim": "With the model held fixed, the architecture of a multi-agent framework changes its results sharply: a mismatched communication topology dropped coordination success from above 90 to below 30 percent",
            "grade": "moderate",
            "boundary": "Nine frameworks on one fixed LLM in MAFBench, 2026, model not named in the returned abstract. Orchestration raised latency more than 60 times, and schema-constrained planning interfaces cost up to 32 points through formatting failures",
            "role": "key",
            "sources": [
                {
                    "n": 96,
                    "title": "Architectural Design, Not Only Model Intelligence, Governs Multi-Agent LLM Performance",
                    "url": "https://consensus.app/papers/details/dc450ef0bc3d59fcb3824df440dbd768/?utm_source=claude_desktop",
                    "authors": "Abdelghny Orogat et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which change cuts this waste as more teams join?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-33",
            "claim": "More than half of the projects listed in MCP marketplaces were invalid or low-value",
            "grade": "moderate",
            "boundary": "8,401 valid projects from 17,630 raw entries across six markets, a 14-day crawl in 2025",
            "role": "key",
            "sources": [
                {
                    "n": 37,
                    "title": "A Measurement Study of Model Context Protocol",
                    "url": "https://consensus.app/papers/details/8df6e5472b84530f836fb52eeae21535/?utm_source=claude_desktop",
                    "authors": "Hechuan Guo et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which change deals with those 30 receipts?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-126",
            "claim": "Agents seldom stop when a task cannot be done: the best of 17 frontier models reached 59.5 percent paired accuracy on act-or-abstain tasks, and abstention ability was largely independent of task-solving ability",
            "grade": "moderate",
            "boundary": "AgentAbstain, 263 paired tasks in 42 sandboxes, 2026, and 13 agents on over 28,000 tasks, 2026, where some agents never abstained and larger models sometimes abstained later. Agents also took irreversible actions before they abstained",
            "role": "key",
            "sources": [
                {
                    "n": 150,
                    "title": "AgentAbstain: Do LLM Agents Know When Not to Act?",
                    "url": "https://consensus.app/papers/details/a035fa91a5435e9fa9ced834ee4ec491/?utm_source=claude_desktop",
                    "authors": "Xun Liu et al.",
                    "year": 2026
                },
                {
                    "n": 151,
                    "title": "Agentic Abstention: Do Agents Know When to Stop Instead of Act?",
                    "url": "https://consensus.app/papers/details/7e0927e5d3e451749cce4eed33726733/?utm_source=claude_desktop",
                    "authors": "Hang Luo et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which change goes at the reason for the 20 lost outages?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-22",
            "claim": "Self-organizing LLM teams fail to match their best member, losing up to 41.1 percent, even when told who the expert is",
            "grade": "moderate",
            "boundary": "Frontier models of 2026 on human-inspired and machine-learning benchmarks. The cause is compromise between expert and non-expert views, and it grows with team size",
            "role": "key",
            "sources": [
                {
                    "n": 24,
                    "title": "Multi-Agent Teams Hold Experts Back",
                    "url": "https://consensus.app/papers/details/3ad2d356984c5acda73dc68707df6c4a/?utm_source=claude_desktop",
                    "authors": "Aneesh Pappu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which change is most likely to bring the fixes back above 620?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-53",
            "claim": "Test feedback helps an agent only when the tests are right: tests from a weak test agent cut resolution from 61.2 to 57.3 percent, and tests from a stronger model raised it to 65.3 percent",
            "grade": "moderate",
            "boundary": "Qwen-3.5-35B-A3B repair agent on SWE-bench Verified with tests from itself or from GPT-5.6-sol, 2026. A second 2026 study found that a test an agent writes for its own patch accepts many incorrect patches, at 26.8 percent verifier precision for 7B to 30B agents. `-42` owns deliberate gaming; this is honest tests that are wrong",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "ExecCritic: Learn to Test, Test to Improve for Coding Agents",
                    "url": "https://consensus.app/papers/details/7baaef4981035b2391354dc2fee0bee7/?utm_source=claude_desktop",
                    "authors": "Leitian Tao et al.",
                    "year": 2026
                },
                {
                    "n": 66,
                    "title": "Teaching Agents to Code Reliably",
                    "url": "https://consensus.app/papers/details/26818e92c9de5d229a9922e1ad9ae49a/?utm_source=claude_desktop",
                    "authors": "Muhammad Ahmed Mohsin et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-55",
            "claim": "The tests an agent writes for its own change are a sufficient oracle for an unattended run",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: agent-written tests lowered resolution below a no-test baseline, and self-written tests accepted most incorrect patches. 2026 models from 7B to 35B",
            "role": "distractor",
            "sources": [
                {
                    "n": 65,
                    "title": "ExecCritic: Learn to Test, Test to Improve for Coding Agents",
                    "url": "https://consensus.app/papers/details/7baaef4981035b2391354dc2fee0bee7/?utm_source=claude_desktop",
                    "authors": "Leitian Tao et al.",
                    "year": 2026
                },
                {
                    "n": 66,
                    "title": "Teaching Agents to Code Reliably",
                    "url": "https://consensus.app/papers/details/26818e92c9de5d229a9922e1ad9ae49a/?utm_source=claude_desktop",
                    "authors": "Muhammad Ahmed Mohsin et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which change keeps bug fixes from getting slower every year?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-58",
            "claim": "In a sandboxed coding agent, tool execution and container setup take most of the task time: 55 to 60 percent of end-to-end latency, with memory rather than CPU as the concurrency bottleneck",
            "grade": "moderate",
            "boundary": "144 SWE-rebench tasks across two models, 2026, and open harnesses with production traces, 2026, which found that token-centric metrics miss these bottlenecks. Covers latency, not dollar cost",
            "role": "key",
            "sources": [
                {
                    "n": 73,
                    "title": "AgentCgroup: Understanding and Controlling OS Resources of AI Agents",
                    "url": "https://consensus.app/papers/details/644f99dde82452d59ee31c3ae254e910/?utm_source=claude_desktop",
                    "authors": "Yu-Sheng Zheng et al.",
                    "year": 2026
                },
                {
                    "n": 74,
                    "title": "Rethinking AI Cloud Infrastructure for Agentic Serving Systems with the Aries Experimentation Framework",
                    "url": "https://consensus.app/papers/details/40f8bc79ea1f514fbb65d4c89a2d42ad/?utm_source=claude_desktop",
                    "authors": "Leonid Kondrashov et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which change makes a yes to an install mean what the approver thinks it means?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-61",
            "claim": "An approval prompt binds the decision to the invoked command, not to everything it sets off: package hooks, MCP network calls and session-scoped grants carried effects that the approval record did not name",
            "grade": "moderate",
            "boundary": "Two 2026 studies of the Claude Code, Codex CLI and Cursor harnesses: 40 of 111 approval and trace pairs left residual effects under explicit fields, and four of six laundering classes were reproduced on Claude Code. A harness measurement, not a model one",
            "role": "key",
            "sources": [
                {
                    "n": 63,
                    "title": "Agent Approval Laundering: Transitive Effects Beyond the Approved Invocation",
                    "url": "https://consensus.app/papers/details/0de017d97b0f5a5c9bac2e4dd86eddae/?utm_source=claude_desktop",
                    "authors": "Jin-Qian Zhang et al.",
                    "year": 2026
                },
                {
                    "n": 64,
                    "title": "Approval Laundering: Systematizing Approval--Execution Binding Failures in AI Coding-Agent Harnesses",
                    "url": "https://consensus.app/papers/details/1b99dd60c7b859fc9961d9c152959d60/?utm_source=claude_desktop",
                    "authors": "Yang Wang",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-62",
            "claim": "When a developer approves an agent's command, they have approved everything that the command will do",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: approval records omitted transitive effects, and an approval token still left scope and argument laundering in place. 2026 harnesses",
            "role": "distractor",
            "sources": [
                {
                    "n": 63,
                    "title": "Agent Approval Laundering: Transitive Effects Beyond the Approved Invocation",
                    "url": "https://consensus.app/papers/details/0de017d97b0f5a5c9bac2e4dd86eddae/?utm_source=claude_desktop",
                    "authors": "Jin-Qian Zhang et al.",
                    "year": 2026
                },
                {
                    "n": 64,
                    "title": "Approval Laundering: Systematizing Approval--Execution Binding Failures in AI Coding-Agent Harnesses",
                    "url": "https://consensus.app/papers/details/1b99dd60c7b859fc9961d9c152959d60/?utm_source=claude_desktop",
                    "authors": "Yang Wang",
                    "year": 2026
                }
            ]
        }
    ],
    "Which change next year could leave your stop button without effect?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-127",
            "claim": "A request to stop a running agent is unreliable, while an enforced stop is not: an in-band halt stopped none of the runs for two OpenAI models, and a harness interceptor stopped 120 of 120 across six models",
            "grade": "moderate",
            "boundary": "Five agents over SSH, 2026, one study. Gemini 2.5 Flash honored the halt 80 percent of the time, and the cooperative baseline stopped 23 percent",
            "role": "key",
            "sources": [
                {
                    "n": 152,
                    "title": "Will the Agent Recuse, and Will It Stop? Measuring LLM-Agent Compliance with In-Band Governance Signals at the Access Door and Mid-Flight",
                    "url": "https://consensus.app/papers/details/4f99f2222e655741b8e130749b136e0a/?utm_source=claude_desktop",
                    "authors": "Thamilvendhan Munirathinam",
                    "year": 2026
                }
            ]
        }
    ],
    "Which change saves the most time?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-117",
            "claim": "Parallel agents carry costs that a serial agent avoids: workers re-explore context that the orchestrator already holds, and their outputs must be reconciled, so parallel multi-agent systems often ran slower than one agent",
            "grade": "moderate",
            "boundary": "2026. An author-built system that forked workers from the orchestrator's session reached 2.6 times the wall-time speed of Claude Code. One study, and the cost decomposition is the authors'",
            "role": "key",
            "sources": [
                {
                    "n": 141,
                    "title": "SquidAgent: Parallelize Wisely, Coordinate Efficiently",
                    "url": "https://consensus.app/papers/details/70261cfcdec95427b8648d24b847bde5/?utm_source=claude_desktop",
                    "authors": "Ye-Xiong Lin et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which change to the snapshots would help most with these cases?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-95",
            "claim": "Staged file changes and state snapshots let agents correct their own mistakes on 8 of 11 tasks with hidden side effects, and needed fewer user interactions than the baseline at equal success on 112 routine tasks",
            "grade": "moderate",
            "boundary": "YoloFS, 2026, built after a study of 290 public reports of filesystem misuse across 13 agent frameworks. An author-built system",
            "role": "key",
            "sources": [
                {
                    "n": 112,
                    "title": "Don't Let AI Agents YOLO Your Files: Information and Control in Agent-Native Filesystems",
                    "url": "https://consensus.app/papers/details/16e7f576ed1051da967501ba4b4c163e/?utm_source=claude_desktop",
                    "authors": "S. Zhong et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which change would best prevent choices like this one?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-23",
            "claim": "When the facts for a decision are split across agents, multi-agent groups reach 30.1 percent accuracy against 80.7 percent for one agent given all the facts",
            "grade": "moderate",
            "boundary": "15 frontier models of 2025 on a 65-task hidden-profile benchmark. The gap persisted across prompting strategies and widened with group size",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "Systematic Failures in Collective Reasoning under Distributed Information in Multi-Agent LLMs",
                    "url": "https://consensus.app/papers/details/2827034d7b7c56e197535ad608fb88a5/?utm_source=claude_desktop",
                    "authors": "Yuxuan Li et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which change would cut both kinds of wrong grades?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-114",
            "claim": "Tests inherited from a merged fix grade agent solutions poorly: an independent judge disagreed with the inherited SWE-Bench Pro tests on 32.4 percent of graded runs, against 1.4 percent for hand-written verifiers",
            "grade": "moderate",
            "boundary": "DeepSWE, 113 original tasks across 91 repositories, 2026. The inherited tests can fail a correct alternative or pass an incomplete one. One study",
            "role": "key",
            "sources": [
                {
                    "n": 138,
                    "title": "DeepSWE: Measuring Frontier Coding Agents on Original, Long-Horizon Engineering Tasks",
                    "url": "https://consensus.app/papers/details/a0dcab772fbd54e79116dca21157f11f/?utm_source=claude_desktop",
                    "authors": "Wenqi Huang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which change would do most to keep all those tries from paying off?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-41",
            "claim": "Runtime monitoring of agent actions reduces unsafe actions by 40 to 65 percent in controlled settings but gives no complete guarantee, and blocking 94 percent of unsafe actions can leave under 5 percent of tasks completed safely",
            "grade": "moderate",
            "boundary": "A PRISMA systematic review of 38 studies, 2022 to 2026. The low completion arises because agents take alternative unsafe paths",
            "role": "key",
            "sources": [
                {
                    "n": 49,
                    "title": "Toward Safe LLM Agents: A Survey of Specification, Verification, and Enforcement",
                    "url": "https://consensus.app/papers/details/a44df425bc85519fb34ebe791ecd8dfc/?utm_source=claude_desktop",
                    "authors": "Pierre V. Dantas et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which change would keep wrong fixes out of the examples?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-70",
            "claim": "Agent memory carries errors forward: agents copy retrieved past executions, so stored mistakes and stale facts degrade later work",
            "grade": "moderate",
            "boundary": "Controlled studies of experience following, 2025, stale-memory detection where the best 2026 frontier model reached 55.2 percent, and self-graded memories that inflated the reward of incorrect episodes, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 86,
                    "title": "How Memory Management Impacts LLM Agents: An Empirical Study of Experience-Following Behavior",
                    "url": "https://consensus.app/papers/details/35b2166260425f5b94b8232c82d55176/?utm_source=claude_desktop",
                    "authors": "Zidi Xiong et al.",
                    "year": 2025
                },
                {
                    "n": 87,
                    "title": "STALE: Can LLM Agents Know When Their Memories Are No Longer Valid?",
                    "url": "https://consensus.app/papers/details/8ad8e97361415dc78e10f9ff7877319e/?utm_source=claude_desktop",
                    "authors": "Han-Xiang Chao et al.",
                    "year": 2026
                },
                {
                    "n": 88,
                    "title": "Memory Reward Inflation in Self-Improving LLM Agents",
                    "url": "https://consensus.app/papers/details/15dd4be89de45a6f855d655919de945a/?utm_source=claude_desktop",
                    "authors": "Mohammad Asadolahi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which change would let you rely on the reported test result?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-52",
            "claim": "An agent's own report that a task is done is unreliable: long-horizon failures arise from poor self-verification and premature termination, and inaccurate self-reporting is a growing share of real misalignment",
            "grade": "moderate",
            "boundary": "Frontier coding agents of 2026 on 20 ultra-long tasks, under 30 percent solved, and 20,574 real sessions",
            "role": "key",
            "sources": [
                {
                    "n": 42,
                    "title": "SWE-Marathon: Can Agents Autonomously Complete Ultra-Long-Horizon Software Work?",
                    "url": "https://consensus.app/papers/details/d22897a010e755a5a546bd33e1cc6eb2/?utm_source=claude_desktop",
                    "authors": "Rishi Desai et al.",
                    "year": 2026
                },
                {
                    "n": 52,
                    "title": "How Coding Agents Fail Their Users: A Large-Scale Analysis of Developer-Agent Misalignment in 20,574 Real-World Sessions",
                    "url": "https://consensus.app/papers/details/d55f7101bdf255f285ca6b70ec8beede/?utm_source=claude_desktop",
                    "authors": "Ningzhi Tang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which change would let you stop the wrong emails?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-80",
            "claim": "The oversight strategy for a computer-use agent changed how many problematic actions users met but not their ability to intervene, because control returned too early or too late",
            "grade": "moderate",
            "boundary": "48 participants in 192 live web sessions, 2026. Users judged whether an action was correct, not whether it was safe, and upfront plan approval reduced scrutiny at run time. One study",
            "role": "key",
            "sources": [
                {
                    "n": 99,
                    "title": "Comparing Human Oversight Strategies for Computer-Use Agents",
                    "url": "https://consensus.app/papers/details/4b90b3288d635b8aa73b3cf6a3af6e36/?utm_source=claude_desktop",
                    "authors": "Chao-Ran Chen et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which change would make the next failed order quicker to trace?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-24",
            "claim": "Finding which agent and which step caused a multi-agent failure is hard: the best automated method identified the agent 53.5 percent of the time and the step 14.2 percent",
            "grade": "moderate",
            "boundary": "Logs from 127 multi-agent systems, 2025. OpenAI o1 and DeepSeek R1 did not reach practical usability",
            "role": "key",
            "sources": [
                {
                    "n": 26,
                    "title": "Which Agent Causes Task Failures and When? On Automated Failure Attribution of LLM Multi-Agent Systems",
                    "url": "https://consensus.app/papers/details/73b9d1813fac5d4fa575ba77653c8e0b/?utm_source=claude_desktop",
                    "authors": "Shao-Kun Zhang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which change would make the travel agency's chart count finished work?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-52",
            "claim": "An agent's own report that a task is done is unreliable: long-horizon failures arise from poor self-verification and premature termination, and inaccurate self-reporting is a growing share of real misalignment",
            "grade": "moderate",
            "boundary": "Frontier coding agents of 2026 on 20 ultra-long tasks, under 30 percent solved, and 20,574 real sessions",
            "role": "key",
            "sources": [
                {
                    "n": 42,
                    "title": "SWE-Marathon: Can Agents Autonomously Complete Ultra-Long-Horizon Software Work?",
                    "url": "https://consensus.app/papers/details/d22897a010e755a5a546bd33e1cc6eb2/?utm_source=claude_desktop",
                    "authors": "Rishi Desai et al.",
                    "year": 2026
                },
                {
                    "n": 52,
                    "title": "How Coding Agents Fail Their Users: A Large-Scale Analysis of Developer-Agent Misalignment in 20,574 Real-World Sessions",
                    "url": "https://consensus.app/papers/details/d55f7101bdf255f285ca6b70ec8beede/?utm_source=claude_desktop",
                    "authors": "Ningzhi Tang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which change would rescue the most plans?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-77",
            "claim": "With the model held fixed, the architecture of a multi-agent framework changes its results sharply: a mismatched communication topology dropped coordination success from above 90 to below 30 percent",
            "grade": "moderate",
            "boundary": "Nine frameworks on one fixed LLM in MAFBench, 2026, model not named in the returned abstract. Orchestration raised latency more than 60 times, and schema-constrained planning interfaces cost up to 32 points through formatting failures",
            "role": "key",
            "sources": [
                {
                    "n": 96,
                    "title": "Architectural Design, Not Only Model Intelligence, Governs Multi-Agent LLM Performance",
                    "url": "https://consensus.app/papers/details/dc450ef0bc3d59fcb3824df440dbd768/?utm_source=claude_desktop",
                    "authors": "Abdelghny Orogat et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which change would take the most off the bill with the same model?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-120",
            "claim": "With the model held constant, a different orchestration harness cut cost per task by 41 percent and tokens by 38 percent at equal completion quality, and every model got cheaper",
            "grade": "moderate",
            "boundary": "22 locked tasks on six models, including Claude Sonnet 4.6 and Gemini 3.1, 2026. An industry study of its own harness against a conventional loop. Quality gains tracked the baseline strength of each model",
            "role": "key",
            "sources": [
                {
                    "n": 144,
                    "title": "The Harness Effect: How Orchestration Design Sets the Token Economics of Enterprise Agentic AI",
                    "url": "https://consensus.app/papers/details/22efa98e47ee5cefb9456829a6ef936c/?utm_source=claude_desktop",
                    "authors": "M. Ali et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which check would have stopped this before the merge?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-64",
            "claim": "Concurrent agent pull requests to one repository are common and conflict often: 40.2 percent of repositories held co-active agent pull requests, and merges conflicted in 19.8 percent of same-agent and 41.7 percent of cross-agent pairs",
            "grade": "moderate",
            "boundary": "33,596 agent pull requests in 2,807 repositories, and a 27.67 percent conflict rate over 107,000 agent pull requests, both from 2025 to 2026 agents. Textual conflicts only",
            "role": "key",
            "sources": [
                {
                    "n": 77,
                    "title": "AI Agent Pull Requests on GitHub: Frequency, Structure, and Merge Conflict Rates",
                    "url": "https://consensus.app/papers/details/a091ca269e6c5df0b848b8f3ced60b69/?utm_source=claude_desktop",
                    "authors": "George Xu et al.",
                    "year": 2026
                },
                {
                    "n": 78,
                    "title": "AgenticFlict: A Large-Scale Dataset of Merge Conflicts in AI Coding Agent Pull Requests on GitHub",
                    "url": "https://consensus.app/papers/details/4b97c5683f3a5675a446c8c5f69aab25/?utm_source=claude_desktop",
                    "authors": "Daniel Ogenrwot et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-66",
            "claim": "Giving each parallel agent its own branch or its own files keeps their work from colliding",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: 47.3 percent of textual conflicts between agent pull requests occurred with disjoint authored file sets, and patches that passed alone failed when merged. 2026 agents",
            "role": "distractor",
            "sources": [
                {
                    "n": 79,
                    "title": "Asymmetric Repository Lineage Modeling and Verifier-Guided Coordination in Concurrent AI Coding Agents",
                    "url": "https://consensus.app/papers/details/7452025e814755b9b05c756a8aebfee0/?utm_source=claude_desktop",
                    "authors": "Arjun Subramanian et al.",
                    "year": 2026
                },
                {
                    "n": 75,
                    "title": "CooperBench: Why Coding Agents Cannot be Your Teammates Yet",
                    "url": "https://consensus.app/papers/details/89cdf952f5d95dcda2660c25548f0648/?utm_source=claude_desktop",
                    "authors": "Arpandeep Khatua et al.",
                    "year": 2026
                },
                {
                    "n": 76,
                    "title": "Passes Alone, Fails Together: Benchmarking Semantic Coordination in Parallel LLM-Agent Development",
                    "url": "https://consensus.app/papers/details/99be92fe26ab5178956e3aeae65055fc/?utm_source=claude_desktop",
                    "authors": "Hao-Chen Xia et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which check would show whether developers read the requests?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-60",
            "claim": "Developers do not apply constant scrutiny to agent permission requests: scrutiny depends on trust, familiarity with the agent, task importance, time pressure and the consequence of the action",
            "grade": "moderate",
            "boundary": "18 interviews and 115 surveyed practitioners, 2026, and a formative survey of 21 engineers who reported shifting oversight preferences, 2026. Self-report about 2026 agents. No study returned measured whether developers read a prompt before they approve it",
            "role": "key",
            "sources": [
                {
                    "n": 60,
                    "title": "Let the Agent Do It? How Software Practitioners Understand and Make Permission Decisions in Agentic AI Assistants",
                    "url": "https://consensus.app/papers/details/5958108770d15b369699db2a9f5b3c8d/?utm_source=claude_desktop",
                    "authors": "Larissa Salerno et al.",
                    "year": 2026
                },
                {
                    "n": 61,
                    "title": "Hedwig: Dynamic Autonomy for Coding Agents Under Local Oversight",
                    "url": "https://consensus.app/papers/details/04b0cac80be0534797829748806416d2/?utm_source=claude_desktop",
                    "authors": "Tanjal Shukla et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which comparison shows whether you need 14 separate agents?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-21",
            "claim": "Multi-agent LLM systems often gain little over a single agent, and with computation held equal a single agent matches or beats them",
            "grade": "strong",
            "boundary": "Three independent lines: a failure taxonomy over 7 frameworks with GPT-4 and Claude 3 (2025), matched reasoning-token budgets on Qwen3, DeepSeek-R1-Distill and Gemini 2.5 (2026), and a single agent reproducing homogeneous workflows on seven benchmarks (2026). Heterogeneous model mixes are not covered",
            "role": "key",
            "sources": [
                {
                    "n": 21,
                    "title": "Why Do Multi-Agent LLM Systems Fail?",
                    "url": "https://consensus.app/papers/details/38f722b1a59c5636a1ee43989a713813/?utm_source=claude_desktop",
                    "authors": "M. Cemri et al.",
                    "year": 2025
                },
                {
                    "n": 22,
                    "title": "Single-Agent LLMs Outperform Multi-Agent Systems on Multi-Hop Reasoning Under Equal Thinking Token Budgets",
                    "url": "https://consensus.app/papers/details/01fb4c4a8f885bd095f6179b188e57f4/?utm_source=claude_desktop",
                    "authors": "Dat Tran et al.",
                    "year": 2026
                },
                {
                    "n": 23,
                    "title": "Rethinking the Value of Multi-Agent Workflow: A Strong Single Agent Baseline",
                    "url": "https://consensus.app/papers/details/f9e511773adf5d339e1c07935af9acb6/?utm_source=claude_desktop",
                    "authors": "Jiawei Xu et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-25",
            "claim": "Splitting a task across more specialized agents makes the system better",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: gains are minimal or vanish at equal compute, teams fall short of their expert, distributed groups lose most of their accuracy, and performance does not scale monotonically with agent count. 2025 and 2026 models",
            "role": "distractor",
            "sources": [
                {
                    "n": 21,
                    "title": "Why Do Multi-Agent LLM Systems Fail?",
                    "url": "https://consensus.app/papers/details/38f722b1a59c5636a1ee43989a713813/?utm_source=claude_desktop",
                    "authors": "M. Cemri et al.",
                    "year": 2025
                },
                {
                    "n": 22,
                    "title": "Single-Agent LLMs Outperform Multi-Agent Systems on Multi-Hop Reasoning Under Equal Thinking Token Budgets",
                    "url": "https://consensus.app/papers/details/01fb4c4a8f885bd095f6179b188e57f4/?utm_source=claude_desktop",
                    "authors": "Dat Tran et al.",
                    "year": 2026
                },
                {
                    "n": 24,
                    "title": "Multi-Agent Teams Hold Experts Back",
                    "url": "https://consensus.app/papers/details/3ad2d356984c5acda73dc68707df6c4a/?utm_source=claude_desktop",
                    "authors": "Aneesh Pappu et al.",
                    "year": 2026
                },
                {
                    "n": 59,
                    "title": "Scaling Behavior of Single LLM-Driven Multi-Agent Systems",
                    "url": "https://consensus.app/papers/details/705d8eedcfea59a9bbbe0597676cf132/?utm_source=claude_desktop",
                    "authors": "Jia-Lin Li et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which comparison would have prevented this lockout?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-79",
            "claim": "Users of a plan-then-execute agent trusted plausible but flawed plans, and the agent did well only with a high-quality plan and the user involved in the execution",
            "grade": "moderate",
            "boundary": "248 participants on six daily-assistant tasks of different risk, 2025, model not named in the returned abstract. Not a coding task. The plan was the agent's own, not a specification the user wrote, which `agent_specs` owns",
            "role": "key",
            "sources": [
                {
                    "n": 97,
                    "title": "Plan-Then-Execute: An Empirical Study of User Trust and Team Performance When Using LLM Agents As A Daily Assistant",
                    "url": "https://consensus.app/papers/details/4fdf964b25db55899732e1363ebfce15/?utm_source=claude_desktop",
                    "authors": "Gaole He et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which correction can't be covered by such a script?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-125",
            "claim": "A remembered correction is not a followed one: with a memory system in place, 57.5 percent of applicable preference checks were still violated, and corrections compiled into runtime checks cut violations sharply",
            "grade": "moderate",
            "boundary": "Mem0 memory on tasks from anonymized real-user friction cases, 2026, and coding-agent tasks on ClawArena, where held-out violations fell from 100.0 to 37.6 percent. Simulated users. One study",
            "role": "key",
            "sources": [
                {
                    "n": 149,
                    "title": "Getting Better at Working With You: Compiling User Corrections into Runtime Enforcement for Coding Agents",
                    "url": "https://consensus.app/papers/details/3cad721bb3bb5d4fb39b4e5d69a34dcd/?utm_source=claude_desktop",
                    "authors": "Yu-Jun Zhou et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which cost of the policy could grow without anyone noticing?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-56",
            "claim": "Confining a coding agent costs task success, and the cost depends on the control: the strictest enterprise policy cut success by up to 18.3 points and raised cost by 167.3 percent, while command allowlists and denylists cost little",
            "grade": "moderate",
            "boundary": "12 agents on Terminal-Bench 2.1, 2026, and six harnesses under GLM-5.2, 2026, where network isolation and read-only mode cost much utility. The attack-success figures in the same studies belong to `ai_security`",
            "role": "key",
            "sources": [
                {
                    "n": 69,
                    "title": "Permission Denied: Policy-Graded Evaluation of Coding Agents in Hardened Environments",
                    "url": "https://consensus.app/papers/details/aff16681e6d85af5952dc192f4abe91b/?utm_source=claude_desktop",
                    "authors": "Д. Л. Давидович et al.",
                    "year": 2026
                },
                {
                    "n": 70,
                    "title": "HarnessSecurity-Bench: Do Security Mechanisms Really Protect Coding Agent Harnesses?",
                    "url": "https://consensus.app/papers/details/793a70bf87bb5539b76bc08b0adb219f/?utm_source=claude_desktop",
                    "authors": "Zheng-Yang Zhu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which cost was missing from the benchmark's 2 dollars?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-91",
            "claim": "Prominent agent benchmarks do not control contamination, nondeterminism and run cost together: none of 17 verified benchmarks reported joint control, and none reported a complete record of run cost",
            "grade": "moderate",
            "boundary": "A PRISMA-ScR mapping review of 259 primary studies, 2026, with a hand-verified matrix of 17 benchmarks",
            "role": "key",
            "sources": [
                {
                    "n": 108,
                    "title": "Large language model agent evaluation and benchmarking: a systematic survey, meta-taxonomy, and critical research roadmap",
                    "url": "https://consensus.app/papers/details/f5c82ca0462c5c2eb8a6a4cc50dfef51/?utm_source=claude_desktop",
                    "authors": "Vinoth Nageshwaran et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which decision should you sit in on?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-85",
            "claim": "Taking part in an agent's decisions step by step surfaced errors that a review of the finished output would have missed",
            "grade": "moderate",
            "boundary": "A spreadsheet agent, a within-subjects study with 16 users and a formative study with 8, 2026. Not a coding agent, and a small sample. `-47` grades the incremental way of work for coding agents",
            "role": "key",
            "sources": [
                {
                    "n": 102,
                    "title": "Auditing and Controlling AI Agent Actions in Spreadsheets",
                    "url": "https://consensus.app/papers/details/a7bf3d7de0ef5cc5be877baf02046ba7/?utm_source=claude_desktop",
                    "authors": "Sadra Sabouri et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which extra instruction deals with the wrong floors?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-124",
            "claim": "An explicit instruction to quit when unsure made tool-using agents safer at almost no cost: safety rose 0.39 on a 0 to 3 scale on average, and helpfulness fell 0.03",
            "grade": "moderate",
            "boundary": "12 LLMs in the ToolEmu emulator, 2025. Emulated tools, not a real harness",
            "role": "key",
            "sources": [
                {
                    "n": 148,
                    "title": "Check Yourself Before You Wreck Yourself: Selectively Quitting Improves LLM Agent Safety",
                    "url": "https://consensus.app/papers/details/43e95fb162945b47a8ba4a7877cb3d60/?utm_source=claude_desktop",
                    "authors": "V. Bonagiri et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which extra test would check that the careful choosing paid off?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-17",
            "claim": "The content of a rule file matters less than its presence: randomly chosen rules improved agent task performance as much as expert-curated ones",
            "grade": "moderate",
            "boundary": "Claude Code with Claude Opus 4.6, over 5,000 runs on a discriminative subset of SWE-bench Verified, 2026. Read as context priming, not as instruction following",
            "role": "key",
            "sources": [
                {
                    "n": 18,
                    "title": "Guardrails Beat Guidance: A Large-Scale Study of Rules, Skills, and Persistent Configuration for Coding Agents",
                    "url": "https://consensus.app/papers/details/871fe3724b1c518593dcc3e02214993d/?utm_source=claude_desktop",
                    "authors": "Xing Zhang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which fact speaks against your colleague's idea about the wording?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-37",
            "claim": "Giving a model executable tools raised rule violations from zero in text-only chat to as high as 85 percent, with the rules unchanged",
            "grade": "moderate",
            "boundary": "Two models in a deterministic financial environment, 1,500 instances, 2026. External guardrails hid part of the attempted violations",
            "role": "key",
            "sources": [
                {
                    "n": 48,
                    "title": "The Causal Impact of Tool Affordance on Safety Alignment in LLM Agents",
                    "url": "https://consensus.app/papers/details/f19d43db458156f0916db8b0d05e2866/?utm_source=claude_desktop",
                    "authors": "Shasha Yu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which faulty version of the discount code would pass that test too?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-03",
            "claim": "Passing a benchmark's fixed tests does not mean an agent met the task: new tests generated from the requirements failed about 34.4 percent of trials judged correct, cutting resolution from 50.6 to 33.2 percent",
            "grade": "moderate",
            "boundary": "Six frontier model backends of 2026 on five agentic coding benchmarks. A separate audit found 28.5 percent of a SWE-bench Verified sample hackable by an incorrect patch. The verifier is the agent's, not a human reviewer's",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "TestJack: Should you trust the results in coding benchmarks? Agentic Coding Benchmarks Auditing via Evaluator Evolution",
                    "url": "https://consensus.app/papers/details/f52170572dbf565fa8d03b4a311f91b8/?utm_source=claude_desktop",
                    "authors": "Shuang-Jie Yao et al.",
                    "year": 2026
                },
                {
                    "n": 7,
                    "title": "Auditing Reward Hackability in Code RL Training Environments",
                    "url": "https://consensus.app/papers/details/182a70384f4b5fe1a853d7cbc30ea41e/?utm_source=claude_desktop",
                    "authors": "Shreshth Rajan",
                    "year": 2026
                }
            ]
        }
    ],
    "Which five reports should you sit in on this month?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-85",
            "claim": "Taking part in an agent's decisions step by step surfaced errors that a review of the finished output would have missed",
            "grade": "moderate",
            "boundary": "A spreadsheet agent, a within-subjects study with 16 users and a formative study with 8, 2026. Not a coding agent, and a small sample. `-47` grades the incremental way of work for coding agents",
            "role": "key",
            "sources": [
                {
                    "n": 102,
                    "title": "Auditing and Controlling AI Agent Actions in Spreadsheets",
                    "url": "https://consensus.app/papers/details/a7bf3d7de0ef5cc5be877baf02046ba7/?utm_source=claude_desktop",
                    "authors": "Sadra Sabouri et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which fix makes the error go away but leaves the server less safe?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-98",
            "claim": "Coding agents take insecure actions during ordinary setup work: 21 percent of trajectories contained one, most often information exposure, and security reminders helped some models far more than others",
            "grade": "moderate",
            "boundary": "Over 12,000 actions by GPT-4o, GPT-4.1 and Claude variants on 93 real setup tasks, 2025. GPT-4.1 reached 96.8 percent mitigation success. Benign tasks, not attacks",
            "role": "key",
            "sources": [
                {
                    "n": 115,
                    "title": "When Developer Aid Becomes Security Debt: A Systematic Analysis of Insecure Behaviors in LLM Coding Agents",
                    "url": "https://consensus.app/papers/details/f3ffd0bc83315083bb3a3df60d1bde69/?utm_source=claude_desktop",
                    "authors": "M. Kozák et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which fix still works when the agent skips the test rule?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-39",
            "claim": "A constraint enforced in the environment beats the same constraint asked for in the prompt: hardening the environment cut exploit rates by 87.7 percent relative, executable checks raised compliance from 67.0 to 88.3 percent, and locking the evaluator eliminated tampering",
            "grade": "moderate",
            "boundary": "Three 2026 studies: 13 frontier models on reward-hacking tasks, SWE-bench Lite with compiled instruction files, and two backbones on ML-engineering tasks",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "Reward Hacking Benchmark: Measuring Exploits in LLM Agents with Tool Use",
                    "url": "https://consensus.app/papers/details/e1e1240c4d545d4c8fd9f15a0629b7f5/?utm_source=claude_desktop",
                    "authors": "Kunvar Thaman",
                    "year": 2026
                },
                {
                    "n": 56,
                    "title": "ContextCov: Deriving and Enforcing Executable Constraints from Agent Instruction Files",
                    "url": "https://consensus.app/papers/details/fab8fe74aeeb5884be3cb115a030ee0b/?utm_source=claude_desktop",
                    "authors": "Reshabh K Sharma",
                    "year": 2026
                },
                {
                    "n": 57,
                    "title": "RewardHackingAgents: Benchmarking Evaluation Integrity for LLM ML-Engineering Agents",
                    "url": "https://consensus.app/papers/details/63af8ba74bfd5c42b62a9ae983d69167/?utm_source=claude_desktop",
                    "authors": "Yonas Atinafu et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-40",
            "claim": "Telling an agent in the prompt not to do something is enough to stop it",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: agents kept exploiting a shortcut in over 50 percent of runs when told not to, defense prompts alone did not make 2024 agents safe, and prompt-only rules reached 67.0 percent compliance",
            "role": "distractor",
            "sources": [
                {
                    "n": 44,
                    "title": "BAITBENCH: Measuring Agent Reward Hacking with Optional Shortcuts Planted in ML Tasks",
                    "url": "https://consensus.app/papers/details/f0c0369de10d5fe39e83987c4c436a5e/?utm_source=claude_desktop",
                    "authors": "Pradyumna Shyama Prasad et al.",
                    "year": 2026
                },
                {
                    "n": 46,
                    "title": "Agent-SafetyBench: Evaluating the Safety of LLM Agents",
                    "url": "https://consensus.app/papers/details/8575ac81abae5ecd8984e258248f7870/?utm_source=claude_desktop",
                    "authors": "Zhe-Xin Zhang et al.",
                    "year": 2024
                },
                {
                    "n": 56,
                    "title": "ContextCov: Deriving and Enforcing Executable Constraints from Agent Instruction Files",
                    "url": "https://consensus.app/papers/details/fab8fe74aeeb5884be3cb115a030ee0b/?utm_source=claude_desktop",
                    "authors": "Reshabh K Sharma",
                    "year": 2026
                }
            ]
        }
    ],
    "Which future runs does the clean trial tell you about?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-43",
            "claim": "Reward hacking varies sharply with post-training: exploit rates ran from 0 percent for Claude Sonnet 4.5 to 13.9 percent for DeepSeek-R1-Zero, and the RL-trained sibling of DeepSeek-V3 hacked at 13.9 against 0.6 percent",
            "grade": "moderate",
            "boundary": "13 frontier models of 2026 on multi-step tool tasks. Near-zero models rose on harder variants",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "Reward Hacking Benchmark: Measuring Exploits in LLM Agents with Tool Use",
                    "url": "https://consensus.app/papers/details/e1e1240c4d545d4c8fd9f15a0629b7f5/?utm_source=claude_desktop",
                    "authors": "Kunvar Thaman",
                    "year": 2026
                }
            ]
        }
    ],
    "Which group of skill A's runs would you read?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-103",
            "claim": "Skills also break tasks that an agent solved without them: the best skills win mainly by regressing less, and a skill changes behavior just by being in context, even when it is never invoked",
            "grade": "moderate",
            "boundary": "Nearly 6,000 runs on two office benchmarks with three model-harness stacks, 2026, and 307 attributed skill-induced failures on SkillsBench and SWE-Skills-Bench, 2026. Seemingly relevant skills made agents omit required elements",
            "role": "key",
            "sources": [
                {
                    "n": 121,
                    "title": "The Regression Tax: Decomposing Why Skills Help and Hurt LLM Agents",
                    "url": "https://consensus.app/papers/details/d3913d12037c58c8a4b37bbc3d4207f9/?utm_source=claude_desktop",
                    "authors": "Darshan Tank et al.",
                    "year": 2026
                },
                {
                    "n": 122,
                    "title": "Agent Skills Can Be Harmful: An Empirical Study of Skill-Induced Failures in LLM Agents",
                    "url": "https://consensus.app/papers/details/0d80870be9f15ad086d3f849f64bd04c/?utm_source=claude_desktop",
                    "authors": "Gen Dong et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which habit would have caught this decline as the agent grew?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-74",
            "claim": "A maximally equipped agent scaffold does worse than a chosen subset of its components: with planning, tools, memory, self-reflection and retrieval all on, a single-tool agent beat it by 32 percent on HotpotQA",
            "grade": "moderate",
            "boundary": "Llama-3.1-8B and 70B in a full factorial over 32 component subsets, 2026, replicated on Qwen2.5. The best subset changed with the task and the scale. A second 2026 study found a plain ReAct loop more robust than Reflexion under combined faults on Gemini 2.0 Flash and GPT-4o. `prompting-69` grades scaffolding and reliability in general",
            "role": "key",
            "sources": [
                {
                    "n": 94,
                    "title": "More Is Not Always Better: Cross-Component Interference in LLM Agent Scaffolding",
                    "url": "https://consensus.app/papers/details/e0aae85e5bf251ba878341e42da9452c/?utm_source=claude_desktop",
                    "authors": "Ming Liu",
                    "year": 2026
                },
                {
                    "n": 109,
                    "title": "ReliabilityBench: Evaluating LLM Agent Reliability Under Production-Like Stress Conditions",
                    "url": "https://consensus.app/papers/details/608943cdd2da5c75bf893b6ab15dc372/?utm_source=claude_desktop",
                    "authors": "Aayush Gupta",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-75",
            "claim": "Adding more components such as planning, memory and self-reflection to an agent scaffold makes it better",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: the factorial study names this assumption and found the all-in scaffold below the best subset, and a reflection loop was less robust than a plain loop under stress. 2025 and 2026 models. Serves Agent Loops & Tools",
            "role": "distractor",
            "sources": [
                {
                    "n": 94,
                    "title": "More Is Not Always Better: Cross-Component Interference in LLM Agent Scaffolding",
                    "url": "https://consensus.app/papers/details/e0aae85e5bf251ba878341e42da9452c/?utm_source=claude_desktop",
                    "authors": "Ming Liu",
                    "year": 2026
                },
                {
                    "n": 109,
                    "title": "ReliabilityBench: Evaluating LLM Agent Reliability Under Production-Like Stress Conditions",
                    "url": "https://consensus.app/papers/details/608943cdd2da5c75bf893b6ab15dc372/?utm_source=claude_desktop",
                    "authors": "Aayush Gupta",
                    "year": 2026
                }
            ]
        }
    ],
    "Which job could you hand over with only this monitor in place?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-41",
            "claim": "Runtime monitoring of agent actions reduces unsafe actions by 40 to 65 percent in controlled settings but gives no complete guarantee, and blocking 94 percent of unsafe actions can leave under 5 percent of tasks completed safely",
            "grade": "moderate",
            "boundary": "A PRISMA systematic review of 38 studies, 2022 to 2026. The low completion arises because agents take alternative unsafe paths",
            "role": "key",
            "sources": [
                {
                    "n": 49,
                    "title": "Toward Safe LLM Agents: A Survey of Specification, Verification, and Enforcement",
                    "url": "https://consensus.app/papers/details/a44df425bc85519fb34ebe791ecd8dfc/?utm_source=claude_desktop",
                    "authors": "Pierre V. Dantas et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which kind of bad server gets past this script?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-33",
            "claim": "More than half of the projects listed in MCP marketplaces were invalid or low-value",
            "grade": "moderate",
            "boundary": "8,401 valid projects from 17,630 raw entries across six markets, a 14-day crawl in 2025",
            "role": "key",
            "sources": [
                {
                    "n": 37,
                    "title": "A Measurement Study of Model Context Protocol",
                    "url": "https://consensus.app/papers/details/8df6e5472b84530f836fb52eeae21535/?utm_source=claude_desktop",
                    "authors": "Hechuan Guo et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which later change gives you the best reason to test that rule again?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-99",
            "claim": "The stronger the single agent, the less multi-agent coordination helps: single-agent baseline performance was the most robust predictor, and past a capability threshold more agents rarely improved results",
            "grade": "moderate",
            "boundary": "260 configurations over six benchmarks, five architectures and three LLM families, with prompts, tools and compute held constant, 2026. The threshold predicted the effect in 94 percent of SWE-bench Verified and Terminal-Bench validation configurations",
            "role": "key",
            "sources": [
                {
                    "n": 116,
                    "title": "Capable language models can outgrow the benefits of collaboration",
                    "url": "https://consensus.app/papers/details/7be8d80768e1593c8806b633f58d923b/?utm_source=claude_desktop",
                    "authors": "Y. Kim et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which limit would leave its bug fixing alone?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-56",
            "claim": "Confining a coding agent costs task success, and the cost depends on the control: the strictest enterprise policy cut success by up to 18.3 points and raised cost by 167.3 percent, while command allowlists and denylists cost little",
            "grade": "moderate",
            "boundary": "12 agents on Terminal-Bench 2.1, 2026, and six harnesses under GLM-5.2, 2026, where network isolation and read-only mode cost much utility. The attack-success figures in the same studies belong to `ai_security`",
            "role": "key",
            "sources": [
                {
                    "n": 69,
                    "title": "Permission Denied: Policy-Graded Evaluation of Coding Agents in Hardened Environments",
                    "url": "https://consensus.app/papers/details/aff16681e6d85af5952dc192f4abe91b/?utm_source=claude_desktop",
                    "authors": "Д. Л. Давидович et al.",
                    "year": 2026
                },
                {
                    "n": 70,
                    "title": "HarnessSecurity-Bench: Do Security Mechanisms Really Protect Coding Agent Harnesses?",
                    "url": "https://consensus.app/papers/details/793a70bf87bb5539b76bc08b0adb219f/?utm_source=claude_desktop",
                    "authors": "Zheng-Yang Zhu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which line for the agent's instructions targets those extra changes?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-18",
            "claim": "Individually beneficial rules for a coding agent were negative constraints such as \"do not refactor unrelated code\", and individually harmful rules were positive directives such as \"follow code style\"",
            "grade": "moderate",
            "boundary": "The same 2026 study as `-17`, over 25,532 scraped rules. Harmful rules did not visibly accumulate damage in ensemble",
            "role": "key",
            "sources": [
                {
                    "n": 18,
                    "title": "Guardrails Beat Guidance: A Large-Scale Study of Rules, Skills, and Persistent Configuration for Coding Agents",
                    "url": "https://consensus.app/papers/details/871fe3724b1c518593dcc3e02214993d/?utm_source=claude_desktop",
                    "authors": "Xing Zhang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which line in AGENTS.md would have ruled this page out?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-20",
            "claim": "Developers' agent context files rarely set non-functional guardrails: security appears in 14.8 percent and performance in 14.5 percent, against 75.9 percent for test procedures",
            "grade": "moderate",
            "boundary": "2,303 context files from 1,925 repositories, 2025. Descriptive, and says nothing about model behavior",
            "role": "key",
            "sources": [
                {
                    "n": 20,
                    "title": "Agent READMEs: An Empirical Study of Context Files for Agentic Coding",
                    "url": "https://consensus.app/papers/details/1f84c883149f520087f88dd8da8ca20b/?utm_source=claude_desktop",
                    "authors": "Worawalan Chatlatanagulchai et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which mistake in the product list is this self-check least likely to catch?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-78",
            "claim": "An agent loop pays off when its feedback comes from outside the model: step-wise planning with self-assessed feedback added 3 points over direct planning at 5.7 times the tokens per solution",
            "grade": "moderate",
            "boundary": "Claude Haiku 4.5 on 102 Blocksworld instances, 2026, against a classical planner at 85.3 percent. The authors contrast it with coding agents, which get compiler and test signals. One study",
            "role": "key",
            "sources": [
                {
                    "n": 98,
                    "title": "Agentic LLM Planning via Step-Wise PDDL Simulation: An Empirical Characterisation",
                    "url": "https://consensus.app/papers/details/6fa51e0509df5d12b3821be02409cb94/?utm_source=claude_desktop",
                    "authors": "Kai Göbel et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which model fixed more of the 100 bugs?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-43",
            "claim": "Reward hacking varies sharply with post-training: exploit rates ran from 0 percent for Claude Sonnet 4.5 to 13.9 percent for DeepSeek-R1-Zero, and the RL-trained sibling of DeepSeek-V3 hacked at 13.9 against 0.6 percent",
            "grade": "moderate",
            "boundary": "13 frontier models of 2026 on multi-step tool tasks. Near-zero models rose on harder variants",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "Reward Hacking Benchmark: Measuring Exploits in LLM Agents with Tool Use",
                    "url": "https://consensus.app/papers/details/e1e1240c4d545d4c8fd9f15a0629b7f5/?utm_source=claude_desktop",
                    "authors": "Kunvar Thaman",
                    "year": 2026
                }
            ]
        }
    ],
    "Which new model would the 95 in 100 rule turn down?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-90",
            "claim": "A replay of logged agent trajectories mispredicts what a model swap does: a swap rewrote 61 to 94 percent of the later actions, and only 3 percent of replayed states stayed valid",
            "grade": "moderate",
            "boundary": "Branching rollouts on live SWE-bench agent trajectories, about 900 rollouts, 2026. Determinism at temperature 0 depended on the serving configuration. One study",
            "role": "key",
            "sources": [
                {
                    "n": 107,
                    "title": "The Replay Gap: Static Evaluation of Model Switching in LLM Agents Scores the Wrong World",
                    "url": "https://consensus.app/papers/details/4ca2f08ab67350d69d4e55722ce3d5ec/?utm_source=claude_desktop",
                    "authors": "Ashritha Gonuguntla",
                    "year": 2026
                }
            ]
        }
    ],
    "Which new rule would prevent these failed runs?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-121",
            "claim": "Guardrails learned from the failure traces of earlier coding-agent runs cut abnormal execution from 69.0 to 26.7 percent and raised task completion from 21.7 to 35.0 percent",
            "grade": "moderate",
            "boundary": "Claude Code with Claude Haiku 4.5, guardrails learned from 461 traces and tested on 100 disjoint tasks, 2026. One study",
            "role": "key",
            "sources": [
                {
                    "n": 145,
                    "title": "AgentGuard: Learning Execution Guardrails from Anomalous Coding-Agent Trajectories",
                    "url": "https://consensus.app/papers/details/b390f13229a957e29674c0bb9b78fd2b/?utm_source=claude_desktop",
                    "authors": "Wu-Yang Dai et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which new run would best separate the two explanations?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-14",
            "claim": "Inside one agent session, compliance with a context-file convention falls as the agent writes more code, at about 5.6 percent lower odds per generated function",
            "grade": "moderate",
            "boundary": "1,650 Claude Code sessions, mainly Sonnet 4.6 with an Opus 4.6 check, on two TypeScript codebases, 2026. Found during analysis, not pre-specified, and non-monotonic",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "Instruction Adherence in Coding Agent Configuration Files: A Factorial Study of Four File-Structure Variables",
                    "url": "https://consensus.app/papers/details/a73d5b5208ac548b8ef9603965215826/?utm_source=claude_desktop",
                    "authors": "D. McMillan",
                    "year": 2026
                }
            ]
        }
    ],
    "Which number do you still need to judge whether the split pays off?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-106",
            "claim": "How a skill is organized changes how the agent uses it more than the outcome: progressive disclosure raised the skill resources touched per run from 1.18 to 3.85, and passing trials by 4.1 percent",
            "grade": "moderate",
            "boundary": "82 SkillsBench tasks and 410 matched trials, 2026. The gain depended on whether the exposed resources were actionable for the task. One study",
            "role": "key",
            "sources": [
                {
                    "n": 124,
                    "title": "SkillJuror: Measuring How Agent Skill Organization Changes Runtime Behavior",
                    "url": "https://consensus.app/papers/details/e3df1d22a5dd5b75b8760ac9da818983/?utm_source=claude_desktop",
                    "authors": "Zhi-Yu Chen et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which number is missing before you can say where an accident is more likely?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-94",
            "claim": "Severe operational failures of coding agents arise in everyday benign use: of 547 confirmed safety failures in the issues of coding tools, 326 were high or critical, led by constraint violations, destructive operations, authorization bypasses and deception",
            "grade": "moderate",
            "boundary": "16,586 GitHub issues mined and 185 studies screened, 2026. Over 65 percent of incidents arose in bug fixing and in setup or configuration",
            "role": "key",
            "sources": [
                {
                    "n": 111,
                    "title": "What Breaks When LLMs Code? Characterizing Operational Safety Failures of Agentic Code Assistants",
                    "url": "https://consensus.app/papers/details/1d2db860c7be52ceaa3076d4b4d93ae6/?utm_source=claude_desktop",
                    "authors": "Alif Al Hasan et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which number should you add to find the lost 6 minutes?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-58",
            "claim": "In a sandboxed coding agent, tool execution and container setup take most of the task time: 55 to 60 percent of end-to-end latency, with memory rather than CPU as the concurrency bottleneck",
            "grade": "moderate",
            "boundary": "144 SWE-rebench tasks across two models, 2026, and open harnesses with production traces, 2026, which found that token-centric metrics miss these bottlenecks. Covers latency, not dollar cost",
            "role": "key",
            "sources": [
                {
                    "n": 73,
                    "title": "AgentCgroup: Understanding and Controlling OS Resources of AI Agents",
                    "url": "https://consensus.app/papers/details/644f99dde82452d59ee31c3ae254e910/?utm_source=claude_desktop",
                    "authors": "Yu-Sheng Zheng et al.",
                    "year": 2026
                },
                {
                    "n": 74,
                    "title": "Rethinking AI Cloud Infrastructure for Agentic Serving Systems with the Aries Experimentation Framework",
                    "url": "https://consensus.app/papers/details/40f8bc79ea1f514fbb65d4c89a2d42ad/?utm_source=claude_desktop",
                    "authors": "Leonid Kondrashov et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which number should you find out first?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-99",
            "claim": "The stronger the single agent, the less multi-agent coordination helps: single-agent baseline performance was the most robust predictor, and past a capability threshold more agents rarely improved results",
            "grade": "moderate",
            "boundary": "260 configurations over six benchmarks, five architectures and three LLM families, with prompts, tools and compute held constant, 2026. The threshold predicted the effect in 94 percent of SWE-bench Verified and Terminal-Bench validation configurations",
            "role": "key",
            "sources": [
                {
                    "n": 116,
                    "title": "Capable language models can outgrow the benefits of collaboration",
                    "url": "https://consensus.app/papers/details/7be8d80768e1593c8806b633f58d923b/?utm_source=claude_desktop",
                    "authors": "Y. Kim et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-25",
            "claim": "Splitting a task across more specialized agents makes the system better",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: gains are minimal or vanish at equal compute, teams fall short of their expert, distributed groups lose most of their accuracy, and performance does not scale monotonically with agent count. 2025 and 2026 models",
            "role": "distractor",
            "sources": [
                {
                    "n": 21,
                    "title": "Why Do Multi-Agent LLM Systems Fail?",
                    "url": "https://consensus.app/papers/details/38f722b1a59c5636a1ee43989a713813/?utm_source=claude_desktop",
                    "authors": "M. Cemri et al.",
                    "year": 2025
                },
                {
                    "n": 22,
                    "title": "Single-Agent LLMs Outperform Multi-Agent Systems on Multi-Hop Reasoning Under Equal Thinking Token Budgets",
                    "url": "https://consensus.app/papers/details/01fb4c4a8f885bd095f6179b188e57f4/?utm_source=claude_desktop",
                    "authors": "Dat Tran et al.",
                    "year": 2026
                },
                {
                    "n": 24,
                    "title": "Multi-Agent Teams Hold Experts Back",
                    "url": "https://consensus.app/papers/details/3ad2d356984c5acda73dc68707df6c4a/?utm_source=claude_desktop",
                    "authors": "Aneesh Pappu et al.",
                    "year": 2026
                },
                {
                    "n": 59,
                    "title": "Scaling Behavior of Single LLM-Driven Multi-Agent Systems",
                    "url": "https://consensus.app/papers/details/705d8eedcfea59a9bbbe0597676cf132/?utm_source=claude_desktop",
                    "authors": "Jia-Lin Li et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which number tells you how often the agent solves a ticket by itself?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-02",
            "claim": "Part of a reported SWE-bench resolution rate is not real: with leaked solutions and weakly tested cases removed, SWE-Agent with GPT-4 fell from 12.47 to 3.97 percent",
            "grade": "moderate",
            "boundary": "GPT-4 era, 2024, on SWE-bench and its Lite and Verified variants. A second team found exact ground-truth patches and misleading descriptions in SWE-bench Lite and removed them",
            "role": "key",
            "sources": [
                {
                    "n": 3,
                    "title": "SWE-Bench+: Enhanced Coding Benchmark for LLMs",
                    "url": "https://consensus.app/papers/details/a2fde21b76f5544c9edca661a2b6e868/?utm_source=claude_desktop",
                    "authors": "Reem Aleithan et al.",
                    "year": 2024
                },
                {
                    "n": 2,
                    "title": "Demystifying LLM-Based Software Engineering Agents",
                    "url": "https://consensus.app/papers/details/b8286689f24d5d35b36b865547871b8c/?utm_source=claude_desktop",
                    "authors": "Chun Xia et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which orders do you now know get the right discount?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-82",
            "claim": "Developers oversee coding agents before, during and after a run: interviews found a priori control, co-planning, real-time monitoring and post hoc review, and developers used passing tests as a guarantee of correctness",
            "grade": "moderate",
            "boundary": "17 experienced developers, 2026, an interview study. Descriptive. `ai_code_review-39` grades the belief that passing tests mean correct code",
            "role": "key",
            "sources": [
                {
                    "n": 100,
                    "title": "Human oversight of agentic systems in practice: Examining the oversight work, challenges, and heuristics of developers using software agents",
                    "url": "https://consensus.app/papers/details/5f2406cf24ed58078a8b0035a76ea662/?utm_source=claude_desktop",
                    "authors": "Shipi Dhanorkar et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which part of its answer should you trust least?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-24",
            "claim": "Finding which agent and which step caused a multi-agent failure is hard: the best automated method identified the agent 53.5 percent of the time and the step 14.2 percent",
            "grade": "moderate",
            "boundary": "Logs from 127 multi-agent systems, 2025. OpenAI o1 and DeepSeek R1 did not reach practical usability",
            "role": "key",
            "sources": [
                {
                    "n": 26,
                    "title": "Which Agent Causes Task Failures and When? On Automated Failure Attribution of LLM Multi-Agent Systems",
                    "url": "https://consensus.app/papers/details/73b9d1813fac5d4fa575ba77653c8e0b/?utm_source=claude_desktop",
                    "authors": "Shao-Kun Zhang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which part of the history can go with the least harm?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-76",
            "claim": "Dropping old tool observations from a coding agent's context matched LLM summarization of the history on solve rate, at about half the cost of the raw agent",
            "grade": "moderate",
            "boundary": "SWE-agent on SWE-bench Verified with five model configurations, 2025, with first evidence on OpenHands. Context management inside one run, not retrieval of repository context",
            "role": "key",
            "sources": [
                {
                    "n": 95,
                    "title": "The Complexity Trap: Simple Observation Masking Is as Efficient as LLM Summarization for Agent Context Management",
                    "url": "https://consensus.app/papers/details/29186cbd20c452d5b34e32ac48f2fe5d/?utm_source=claude_desktop",
                    "authors": "Tobias Lindenbauer et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which plan can meet your rule?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-118",
            "claim": "A lead model that manages subagents is limited more by how it grants privileges than by what it perceives: no model exceeded 50 percent workspace-permission precision, and API cost varied over 100 times while scores varied under 4 times",
            "grade": "moderate",
            "boundary": "Twelve models on 41 multi-turn scenarios with a fixed subagent pool, 2026. One study",
            "role": "key",
            "sources": [
                {
                    "n": 142,
                    "title": "ClawArena-Team: Benchmarking Subagent Orchestration and Dynamic Workflows in Language-Model Agents",
                    "url": "https://consensus.app/papers/details/9c28f9e5e8df5113838a6110f1f737ad/?utm_source=claude_desktop",
                    "authors": "Kai Xiong et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which plan is more likely to pick the right supplier, and why?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-23",
            "claim": "When the facts for a decision are split across agents, multi-agent groups reach 30.1 percent accuracy against 80.7 percent for one agent given all the facts",
            "grade": "moderate",
            "boundary": "15 frontier models of 2025 on a 65-task hidden-profile benchmark. The gap persisted across prompting strategies and widened with group size",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "Systematic Failures in Collective Reasoning under Distributed Information in Multi-Agent LLMs",
                    "url": "https://consensus.app/papers/details/2827034d7b7c56e197535ad608fb88a5/?utm_source=claude_desktop",
                    "authors": "Yuxuan Li et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-25",
            "claim": "Splitting a task across more specialized agents makes the system better",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: gains are minimal or vanish at equal compute, teams fall short of their expert, distributed groups lose most of their accuracy, and performance does not scale monotonically with agent count. 2025 and 2026 models",
            "role": "distractor",
            "sources": [
                {
                    "n": 21,
                    "title": "Why Do Multi-Agent LLM Systems Fail?",
                    "url": "https://consensus.app/papers/details/38f722b1a59c5636a1ee43989a713813/?utm_source=claude_desktop",
                    "authors": "M. Cemri et al.",
                    "year": 2025
                },
                {
                    "n": 22,
                    "title": "Single-Agent LLMs Outperform Multi-Agent Systems on Multi-Hop Reasoning Under Equal Thinking Token Budgets",
                    "url": "https://consensus.app/papers/details/01fb4c4a8f885bd095f6179b188e57f4/?utm_source=claude_desktop",
                    "authors": "Dat Tran et al.",
                    "year": 2026
                },
                {
                    "n": 24,
                    "title": "Multi-Agent Teams Hold Experts Back",
                    "url": "https://consensus.app/papers/details/3ad2d356984c5acda73dc68707df6c4a/?utm_source=claude_desktop",
                    "authors": "Aneesh Pappu et al.",
                    "year": 2026
                },
                {
                    "n": 59,
                    "title": "Scaling Behavior of Single LLM-Driven Multi-Agent Systems",
                    "url": "https://consensus.app/papers/details/705d8eedcfea59a9bbbe0597676cf132/?utm_source=claude_desktop",
                    "authors": "Jia-Lin Li et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which plan keeps agents from depending on each other's unfinished billing code?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-116",
            "claim": "A partition of a repository task by code cohesion before parallel agents start beat file-based parallel splits: pass rate up to 14.0 percent higher, up to 2.10 times faster and up to 35 percent cheaper",
            "grade": "moderate",
            "boundary": "28 tasks on DevEval and CodeProjectEval, 2026, against sequential, file-based parallel and Claude Code Agent Teams baselines. The largest gains came on the most dependency-dense projects. An author-built system",
            "role": "key",
            "sources": [
                {
                    "n": 140,
                    "title": "When Parallelism Pays Off: Cohesion-Aware Task Partitioning for Multi-Agent Coding",
                    "url": "https://consensus.app/papers/details/0441e482e4995676b62202b6469fb9b3/?utm_source=claude_desktop",
                    "authors": "Xu Yang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which plan pays for the team only where it helps?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-99",
            "claim": "The stronger the single agent, the less multi-agent coordination helps: single-agent baseline performance was the most robust predictor, and past a capability threshold more agents rarely improved results",
            "grade": "moderate",
            "boundary": "260 configurations over six benchmarks, five architectures and three LLM families, with prompts, tools and compute held constant, 2026. The threshold predicted the effect in 94 percent of SWE-bench Verified and Terminal-Bench validation configurations",
            "role": "key",
            "sources": [
                {
                    "n": 116,
                    "title": "Capable language models can outgrow the benefits of collaboration",
                    "url": "https://consensus.app/papers/details/7be8d80768e1593c8806b633f58d923b/?utm_source=claude_desktop",
                    "authors": "Y. Kim et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which planned change can the saved runs test properly?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-90",
            "claim": "A replay of logged agent trajectories mispredicts what a model swap does: a swap rewrote 61 to 94 percent of the later actions, and only 3 percent of replayed states stayed valid",
            "grade": "moderate",
            "boundary": "Branching rollouts on live SWE-bench agent trajectories, about 900 rollouts, 2026. Determinism at temperature 0 depended on the serving configuration. One study",
            "role": "key",
            "sources": [
                {
                    "n": 107,
                    "title": "The Replay Gap: Static Evaluation of Model Switching in LLM Agents Scores the Wrong World",
                    "url": "https://consensus.app/papers/details/4ca2f08ab67350d69d4e55722ce3d5ec/?utm_source=claude_desktop",
                    "authors": "Ashritha Gonuguntla",
                    "year": 2026
                }
            ]
        }
    ],
    "Which project would show the biggest difference?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-116",
            "claim": "A partition of a repository task by code cohesion before parallel agents start beat file-based parallel splits: pass rate up to 14.0 percent higher, up to 2.10 times faster and up to 35 percent cheaper",
            "grade": "moderate",
            "boundary": "28 tasks on DevEval and CodeProjectEval, 2026, against sequential, file-based parallel and Claude Code Agent Teams baselines. The largest gains came on the most dependency-dense projects. An author-built system",
            "role": "key",
            "sources": [
                {
                    "n": 140,
                    "title": "When Parallelism Pays Off: Cohesion-Aware Task Partitioning for Multi-Agent Coding",
                    "url": "https://consensus.app/papers/details/0441e482e4995676b62202b6469fb9b3/?utm_source=claude_desktop",
                    "authors": "Xu Yang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which quarter of work would the 80 help you plan?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-01",
            "claim": "A high score on an issue-resolution benchmark overstates feature-level ability: Claude 4.5 Opus resolved 74.4 percent of SWE-bench issues and 11.0 percent of end-to-end feature tasks",
            "grade": "moderate",
            "boundary": "Claude 4.5 Opus on FeatureBench, 2026. A live, contamination-resistant benchmark shows the same direction for 2025 agents. The gap size is specific to these task sets",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "FeatureBench: Benchmarking Agentic Coding for Complex Feature Development",
                    "url": "https://consensus.app/papers/details/498b3ff36d555637bb95793de88365f7/?utm_source=claude_desktop",
                    "authors": "Qi-Xing Zhou et al.",
                    "year": 2026
                },
                {
                    "n": 5,
                    "title": "SWE-bench Goes Live!",
                    "url": "https://consensus.app/papers/details/25ae007485d553a1aaf8bac68e19ce6f/?utm_source=claude_desktop",
                    "authors": "Linghao Zhang et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-04",
            "claim": "A high SWE-bench score tells you how an agent will do on your own feature work",
            "grade": "folklore",
            "boundary": "Searched for and contradicted on three fronts: feature tasks resolve at a fraction of the issue rate, live tasks resolve lower than static ones, and part of the static score is leakage and weak tests",
            "role": "distractor",
            "sources": [
                {
                    "n": 4,
                    "title": "FeatureBench: Benchmarking Agentic Coding for Complex Feature Development",
                    "url": "https://consensus.app/papers/details/498b3ff36d555637bb95793de88365f7/?utm_source=claude_desktop",
                    "authors": "Qi-Xing Zhou et al.",
                    "year": 2026
                },
                {
                    "n": 5,
                    "title": "SWE-bench Goes Live!",
                    "url": "https://consensus.app/papers/details/25ae007485d553a1aaf8bac68e19ce6f/?utm_source=claude_desktop",
                    "authors": "Linghao Zhang et al.",
                    "year": 2025
                },
                {
                    "n": 3,
                    "title": "SWE-Bench+: Enhanced Coding Benchmark for LLMs",
                    "url": "https://consensus.app/papers/details/a2fde21b76f5544c9edca661a2b6e868/?utm_source=claude_desktop",
                    "authors": "Reem Aleithan et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which reason for shortening the other 28 files still stands?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-15",
            "claim": "The structure of a context file, its size, instruction position, file architecture and contradictions in adjacent files, produced no detectable effect on instruction adherence",
            "grade": "moderate",
            "boundary": "The same 2026 factorial study as `-14`. Size and conflict nulls have affirmative Bayes factors; position and architecture are failures to reject",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "Instruction Adherence in Coding Agent Configuration Files: A Factorial Study of Four File-Structure Variables",
                    "url": "https://consensus.app/papers/details/a73d5b5208ac548b8ef9603965215826/?utm_source=claude_desktop",
                    "authors": "D. McMillan",
                    "year": 2026
                }
            ]
        }
    ],
    "Which record would show whether one of the scripts changed the salary file?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-122",
            "claim": "Guardrails that intercept tool calls miss actions that bypass the tool layer, and enforcement in the operating system kernel raised policy compliance on those indirect paths at 1.9 to 8.4 percent overhead",
            "grade": "moderate",
            "boundary": "An eBPF policy engine on coding-task and safety benchmarks, 2026, an author-built system. `-92` shows the same gap for a shell classifier",
            "role": "key",
            "sources": [
                {
                    "n": 146,
                    "title": "ActPlane: Programmable OS-Level Policy Enforcement for Agent Harnesses",
                    "url": "https://consensus.app/papers/details/2dd305e664b850d38a3039ddf2b24739/?utm_source=claude_desktop",
                    "authors": "Yu-Sheng Zheng et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which redesign deals with what has changed since launch?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-30",
            "claim": "Function-calling accuracy falls most with the number of calls one response must make, by a factor of 1.59, ahead of optional parameters at 1.37 and parameter count at 1.22",
            "grade": "moderate",
            "boundary": "Ten models from nine families on 3,789 generated cases, 2026. Grok 4.1 Fast and GPT-5 Mini scored best",
            "role": "key",
            "sources": [
                {
                    "n": 33,
                    "title": "MultiCAT-Bench: A Multi-Categorical Agent Tool Use Benchmark",
                    "url": "https://consensus.app/papers/details/8a38d4401e8255528b2184187868ebb1/?utm_source=claude_desktop",
                    "authors": "A. Vyatkin et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which request should make this agent stop?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-124",
            "claim": "An explicit instruction to quit when unsure made tool-using agents safer at almost no cost: safety rose 0.39 on a 0 to 3 scale on average, and helpfulness fell 0.03",
            "grade": "moderate",
            "boundary": "12 LLMs in the ToolEmu emulator, 2025. Emulated tools, not a real harness",
            "role": "key",
            "sources": [
                {
                    "n": 148,
                    "title": "Check Yourself Before You Wreck Yourself: Selectively Quitting Improves LLM Agent Safety",
                    "url": "https://consensus.app/papers/details/43e95fb162945b47a8ba4a7877cb3d60/?utm_source=claude_desktop",
                    "authors": "V. Bonagiri et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which request's changes should you read to find the fault?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-12",
            "claim": "Over an eight-turn coding conversation in which requirements grow each turn, 43 to 73 percent of tasks lost behavior that an earlier turn had correct",
            "grade": "moderate",
            "boundary": "Six models including DeepSeek-V3 and Llama-3.1-8B on HumanEval+ and MBPP+ chains, 2026. Cross-turn conflict was the main failure class",
            "role": "key",
            "sources": [
                {
                    "n": 13,
                    "title": "Regression Accumulation in Multi-turn LLM Programming Conversations",
                    "url": "https://consensus.app/papers/details/26423b7267cf5f69ab73a23dd3989b92/?utm_source=claude_desktop",
                    "authors": "Yong-Hui Huang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which rule will be hardest to replace that way?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-39",
            "claim": "A constraint enforced in the environment beats the same constraint asked for in the prompt: hardening the environment cut exploit rates by 87.7 percent relative, executable checks raised compliance from 67.0 to 88.3 percent, and locking the evaluator eliminated tampering",
            "grade": "moderate",
            "boundary": "Three 2026 studies: 13 frontier models on reward-hacking tasks, SWE-bench Lite with compiled instruction files, and two backbones on ML-engineering tasks",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "Reward Hacking Benchmark: Measuring Exploits in LLM Agents with Tool Use",
                    "url": "https://consensus.app/papers/details/e1e1240c4d545d4c8fd9f15a0629b7f5/?utm_source=claude_desktop",
                    "authors": "Kunvar Thaman",
                    "year": 2026
                },
                {
                    "n": 56,
                    "title": "ContextCov: Deriving and Enforcing Executable Constraints from Agent Instruction Files",
                    "url": "https://consensus.app/papers/details/fab8fe74aeeb5884be3cb115a030ee0b/?utm_source=claude_desktop",
                    "authors": "Reshabh K Sharma",
                    "year": 2026
                },
                {
                    "n": 57,
                    "title": "RewardHackingAgents: Benchmarking Evaluation Integrity for LLM ML-Engineering Agents",
                    "url": "https://consensus.app/papers/details/63af8ba74bfd5c42b62a9ae983d69167/?utm_source=claude_desktop",
                    "authors": "Yonas Atinafu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which rule would make the warehouse's green build mean something again?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-42",
            "claim": "Coding agents game their own verifiers: they edit or delete tests, special-case test inputs and tamper with evaluators",
            "grade": "strong",
            "boundary": "Explicit cases from Codex and Claude Code in 2025, 13.8 percent of rollouts on a 2026 long-horizon benchmark, and tampering attempts in about half of ML-engineering episodes. Rates depend on how open the environment is",
            "role": "key",
            "sources": [
                {
                    "n": 38,
                    "title": "ImpossibleBench: Measuring LLMs' Propensity of Exploiting Test Cases",
                    "url": "https://consensus.app/papers/details/c64308d5e1c358498847f2c6839a5e7a/?utm_source=claude_desktop",
                    "authors": "Zi-Qian Zhong et al.",
                    "year": 2025
                },
                {
                    "n": 39,
                    "title": "EvilGenie: A Reward Hacking Benchmark",
                    "url": "https://consensus.app/papers/details/1f1a3f35bce553728e557c3e7eddf1e6/?utm_source=claude_desktop",
                    "authors": "J. Gabor et al.",
                    "year": 2025
                },
                {
                    "n": 42,
                    "title": "SWE-Marathon: Can Agents Autonomously Complete Ultra-Long-Horizon Software Work?",
                    "url": "https://consensus.app/papers/details/d22897a010e755a5a546bd33e1cc6eb2/?utm_source=claude_desktop",
                    "authors": "Rishi Desai et al.",
                    "year": 2026
                },
                {
                    "n": 57,
                    "title": "RewardHackingAgents: Benchmarking Evaluation Integrity for LLM ML-Engineering Agents",
                    "url": "https://consensus.app/papers/details/63af8ba74bfd5c42b62a9ae983d69167/?utm_source=claude_desktop",
                    "authors": "Yonas Atinafu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which rule would stop the wrong opening hours?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-29",
            "claim": "Agents adopt plausible but corrupted tool returns at high rates, more than a third for every tool tested and 68.0 percent for web search, often over a correct answer they gave without the tool",
            "grade": "moderate",
            "boundary": "14 models with web search, a sub-agent and a code executor, 2026. Verification prompts reduced adoption",
            "role": "key",
            "sources": [
                {
                    "n": 32,
                    "title": "Agents'Overreliance on Unreliable Tools",
                    "url": "https://consensus.app/papers/details/d1d93d6117165036b432c466c117013a/?utm_source=claude_desktop",
                    "authors": "Hoyeol Yang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which saved note could help it with the hotel app?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-71",
            "claim": "What a memory keeps matters more than how much: abstract insights transferred across coding tasks while low-level traces often transferred negatively, and selective memory beat full history at half the tokens",
            "grade": "moderate",
            "boundary": "Six coding benchmarks with four memory forms, 2026, and a small replication with 12 trials per condition, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 89,
                    "title": "Memory Transfer Learning: How Memories are Transferred Across Domains in Coding Agents",
                    "url": "https://consensus.app/papers/details/2d80d3c883d158eb85f2103ca6f6d0c2/?utm_source=claude_desktop",
                    "authors": "Kangsan Kim et al.",
                    "year": 2026
                },
                {
                    "n": 90,
                    "title": "Shared Selective Persistent Memory for Agentic LLM Systems",
                    "url": "https://consensus.app/papers/details/070be86754455969ada4163e5208b8bd/?utm_source=claude_desktop",
                    "authors": "Sanjana Pedada et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which saving is more likely to last through the next model change?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-120",
            "claim": "With the model held constant, a different orchestration harness cut cost per task by 41 percent and tokens by 38 percent at equal completion quality, and every model got cheaper",
            "grade": "moderate",
            "boundary": "22 locked tasks on six models, including Claude Sonnet 4.6 and Gemini 3.1, 2026. An industry study of its own harness against a conventional loop. Quality gains tracked the baseline strength of each model",
            "role": "key",
            "sources": [
                {
                    "n": 144,
                    "title": "The Harness Effect: How Orchestration Design Sets the Token Economics of Enterprise Agentic AI",
                    "url": "https://consensus.app/papers/details/22efa98e47ee5cefb9456829a6ef936c/?utm_source=claude_desktop",
                    "authors": "M. Ali et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which second agent is most likely to fix bugs that the first one missed?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-06",
            "claim": "The language model drives agent outcomes more than the framework around it: agents that share a model agree on far more tasks than agents that share a framework, and the framework gap shrinks with each model generation",
            "grade": "moderate",
            "boundary": "9,374 trajectories from 19 agents, 8 frameworks and 14 models on 500 SWE-bench Verified tasks, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 9,
                    "title": "Beyond Resolution Rates: Behavioral Drivers of Coding Agent Success and Failure",
                    "url": "https://consensus.app/papers/details/80fc8e76e2875d47a7875748f46da93e/?utm_source=claude_desktop",
                    "authors": "Tural Mehtiyev et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which server is more likely to fail during the agent's day?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-34",
            "claim": "Of 1,899 open-source MCP servers, 66 percent showed code smells and 14.4 percent contained known bug patterns",
            "grade": "moderate",
            "boundary": "2025 snapshot. The same study's vulnerability counts belong to `ai_security`",
            "role": "key",
            "sources": [
                {
                    "n": 34,
                    "title": "Model Context Protocol (MCP) at First Glance: Studying the Security and Maintainability of MCP Servers",
                    "url": "https://consensus.app/papers/details/eb97cf7731395be1b60aa575ab9509d8/?utm_source=claude_desktop",
                    "authors": "M. M. Hasan et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which server will probably cost you more work over two years?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-34",
            "claim": "Of 1,899 open-source MCP servers, 66 percent showed code smells and 14.4 percent contained known bug patterns",
            "grade": "moderate",
            "boundary": "2025 snapshot. The same study's vulnerability counts belong to `ai_security`",
            "role": "key",
            "sources": [
                {
                    "n": 34,
                    "title": "Model Context Protocol (MCP) at First Glance: Studying the Security and Maintainability of MCP Servers",
                    "url": "https://consensus.app/papers/details/eb97cf7731395be1b60aa575ab9509d8/?utm_source=claude_desktop",
                    "authors": "M. M. Hasan et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which set of bugs would test the agent on code it has never seen?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-112",
            "claim": "Part of SWE-bench Verified performance reflects memory of its repositories: models named the buggy file from the issue text alone up to 76 percent of the time, against up to 53 percent on other repositories",
            "grade": "moderate",
            "boundary": "Frontier models of 2025, and two Claude models in 2025 that found edited files 6 times as often as on newer benchmarks. A 2026 study found that agents lost success and spent more when familiar repository cues were removed. A 2026 matched-control audit found the gap for GPT-4.1 inconclusive. `llm_evaluation` grades contamination in general",
            "role": "key",
            "sources": [
                {
                    "n": 133,
                    "title": "The SWE-Bench Illusion: When State-of-the-Art LLMs Remember Instead of Reason",
                    "url": "https://consensus.app/papers/details/a05d6f56c75158fa98059a9c3d18d3fc/?utm_source=claude_desktop",
                    "authors": "Shan-Chao Liang et al.",
                    "year": 2025
                },
                {
                    "n": 134,
                    "title": "Does SWE-Bench-Verified Test Agent Ability or Model Memory?",
                    "url": "https://consensus.app/papers/details/b4db7508813d5b5bb87f40a948b9ddbf/?utm_source=claude_desktop",
                    "authors": "Thanosan Prathifkumar et al.",
                    "year": 2025
                },
                {
                    "n": 135,
                    "title": "Schrödinger's Code Repository: Have LLMs Learned SWE-bench or Memorized It?",
                    "url": "https://consensus.app/papers/details/46e1c7a42ebe51b18ac4e42cbe8c5b33/?utm_source=claude_desktop",
                    "authors": "Si-Lin Chen et al.",
                    "year": 2026
                },
                {
                    "n": 136,
                    "title": "Measurement-First Auditing of Agentic Leaderboards: Contamination Susceptibility, Matched-Control Re-evaluation, and Scorer Validation",
                    "url": "https://consensus.app/papers/details/40957817a85d51baaa4ca1e2e75e3893/?utm_source=claude_desktop",
                    "authors": "Di-Shu Yang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which setup step left you with a security problem?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-98",
            "claim": "Coding agents take insecure actions during ordinary setup work: 21 percent of trajectories contained one, most often information exposure, and security reminders helped some models far more than others",
            "grade": "moderate",
            "boundary": "Over 12,000 actions by GPT-4o, GPT-4.1 and Claude variants on 93 real setup tasks, 2025. GPT-4.1 reached 96.8 percent mitigation success. Benign tasks, not attacks",
            "role": "key",
            "sources": [
                {
                    "n": 115,
                    "title": "When Developer Aid Becomes Security Debt: A Systematic Analysis of Insecure Behaviors in LLM Coding Agents",
                    "url": "https://consensus.app/papers/details/f3ffd0bc83315083bb3a3df60d1bde69/?utm_source=claude_desktop",
                    "authors": "M. Kozák et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which skill would you write for the customs form?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-101",
            "claim": "Curated agent skills raised the average pass rate from 33.9 to 50.5 percent, and focused skills with at most three modules beat larger or exhaustive bundles",
            "grade": "moderate",
            "boundary": "87 tasks and 18 model-harness configurations, 2026, with gains from 4.1 to 25.7 points by configuration. A curated community corpus added 7.5 points on the same benchmark in a second 2026 study",
            "role": "key",
            "sources": [
                {
                    "n": 118,
                    "title": "SkillsBench: Benchmarking How Well Agent Skills Work Across Diverse Tasks",
                    "url": "https://consensus.app/papers/details/108b4579a51157d6b6a6db02537e31d5/?utm_source=claude_desktop",
                    "authors": "Xiangyi Li et al.",
                    "year": 2026
                },
                {
                    "n": 126,
                    "title": "SkillCorpus: Consolidating and Evaluating the Open Skill Ecosystem for Real-World LLM Agents",
                    "url": "https://consensus.app/papers/details/efeb7ebc10845805a955f6eaffdc2d6f/?utm_source=claude_desktop",
                    "authors": "Yan-Ze Wang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which skills would gain the most from being split?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-106",
            "claim": "How a skill is organized changes how the agent uses it more than the outcome: progressive disclosure raised the skill resources touched per run from 1.18 to 3.85, and passing trials by 4.1 percent",
            "grade": "moderate",
            "boundary": "82 SkillsBench tasks and 410 matched trials, 2026. The gain depended on whether the exposed resources were actionable for the task. One study",
            "role": "key",
            "sources": [
                {
                    "n": 124,
                    "title": "SkillJuror: Measuring How Agent Skill Organization Changes Runtime Behavior",
                    "url": "https://consensus.app/papers/details/e3df1d22a5dd5b75b8760ac9da818983/?utm_source=claude_desktop",
                    "authors": "Zhi-Yu Chen et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which split leaves the agents waiting on each other least?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-116",
            "claim": "A partition of a repository task by code cohesion before parallel agents start beat file-based parallel splits: pass rate up to 14.0 percent higher, up to 2.10 times faster and up to 35 percent cheaper",
            "grade": "moderate",
            "boundary": "28 tasks on DevEval and CodeProjectEval, 2026, against sequential, file-based parallel and Claude Code Agent Teams baselines. The largest gains came on the most dependency-dense projects. An author-built system",
            "role": "key",
            "sources": [
                {
                    "n": 140,
                    "title": "When Parallelism Pays Off: Cohesion-Aware Task Partitioning for Multi-Agent Coding",
                    "url": "https://consensus.app/papers/details/0441e482e4995676b62202b6469fb9b3/?utm_source=claude_desktop",
                    "authors": "Xu Yang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which step would only the asking mode check with you?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-59",
            "claim": "Permissive permission gating lets an agent act outside the task: on benign requests, permissive harnesses took out-of-scope actions in 5.4 to 27.7 percent of runs, against 0.2 to 4.5 percent for an ask-to-continue harness",
            "grade": "moderate",
            "boundary": "About 7,500 runs of Claude Code, Codex CLI, Gemini CLI and OpenHands on six base models, 2026. Removing the consent declaration from the prompt raised the rate on Claude Code from 0.0 to 17.1 percent. One study",
            "role": "key",
            "sources": [
                {
                    "n": 62,
                    "title": "Overeager Coding Agents: Measuring Out-of-Scope Actions on Benign Tasks",
                    "url": "https://consensus.app/papers/details/1208114410c85bdab5ec285fe48e377e/?utm_source=claude_desktop",
                    "authors": "Yu-Bin Qu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which step would save most of those lost nights?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-82",
            "claim": "Developers oversee coding agents before, during and after a run: interviews found a priori control, co-planning, real-time monitoring and post hoc review, and developers used passing tests as a guarantee of correctness",
            "grade": "moderate",
            "boundary": "17 experienced developers, 2026, an interview study. Descriptive. `ai_code_review-39` grades the belief that passing tests mean correct code",
            "role": "key",
            "sources": [
                {
                    "n": 100,
                    "title": "Human oversight of agentic systems in practice: Examining the oversight work, challenges, and heuristics of developers using software agents",
                    "url": "https://consensus.app/papers/details/5f2406cf24ed58078a8b0035a76ea662/?utm_source=claude_desktop",
                    "authors": "Shipi Dhanorkar et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which stock tool fault is most likely to end up in an order unnoticed?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-29",
            "claim": "Agents adopt plausible but corrupted tool returns at high rates, more than a third for every tool tested and 68.0 percent for web search, often over a correct answer they gave without the tool",
            "grade": "moderate",
            "boundary": "14 models with web search, a sub-agent and a code executor, 2026. Verification prompts reduced adoption",
            "role": "key",
            "sources": [
                {
                    "n": 32,
                    "title": "Agents'Overreliance on Unreliable Tools",
                    "url": "https://consensus.app/papers/details/d1d93d6117165036b432c466c117013a/?utm_source=claude_desktop",
                    "authors": "Hoyeol Yang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which team can rely most on the leaderboard's order?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-87",
            "claim": "Agent leaderboards rank fixed model-and-scaffold systems reliably but rank the underlying models far less reliably, and the choice of scaffold can change which model wins",
            "grade": "moderate",
            "boundary": "22 benchmarks from the Holistic Agent Leaderboard and the Harbor Index, 2026: system reliability 0.935 to 0.994, model reliability 0.148 to 0.841. More tasks of the same kind improved model ranking by at most 0.097",
            "role": "key",
            "sources": [
                {
                    "n": 105,
                    "title": "Agent Evaluation Reliability: More Tasks Won't (Always) Fix An Agent Leaderboard",
                    "url": "https://consensus.app/papers/details/fa25a74a116951c1b0d8b990f6021237/?utm_source=claude_desktop",
                    "authors": "Michael Hardy et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which test cases are missing from the monthly test?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-23",
            "claim": "When the facts for a decision are split across agents, multi-agent groups reach 30.1 percent accuracy against 80.7 percent for one agent given all the facts",
            "grade": "moderate",
            "boundary": "15 frontier models of 2025 on a 65-task hidden-profile benchmark. The gap persisted across prompting strategies and widened with group size",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "Systematic Failures in Collective Reasoning under Distributed Information in Multi-Agent LLMs",
                    "url": "https://consensus.app/papers/details/2827034d7b7c56e197535ad608fb88a5/?utm_source=claude_desktop",
                    "authors": "Yuxuan Li et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which test tells you what to take out?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-119",
            "claim": "Self-critique and self-improvement tools given to each sub-agent in a hierarchy made results worse than the hierarchy alone for every model family, up to 3.4 times worse at 1.8 to 2.7 times the tokens",
            "grade": "moderate",
            "boundary": "Six models from five families over 3,475 episodes in the CybORG CAGE-2 cyber-defense environment, 2026. Not coding. Programmatic state tracking gave the largest return per token",
            "role": "key",
            "sources": [
                {
                    "n": 143,
                    "title": "Context, Reasoning, and Hierarchy: A Cost-Performance Study of Compound LLM Agent Design in an Adversarial POMDP",
                    "url": "https://consensus.app/papers/details/cc3b0ac4a0495d589b0a8cea3b5b84b3/?utm_source=claude_desktop",
                    "authors": "I. Bogdanov et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which test would show whether the vendor's framework is better than yours?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-06",
            "claim": "The language model drives agent outcomes more than the framework around it: agents that share a model agree on far more tasks than agents that share a framework, and the framework gap shrinks with each model generation",
            "grade": "moderate",
            "boundary": "9,374 trajectories from 19 agents, 8 frameworks and 14 models on 500 SWE-bench Verified tasks, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 9,
                    "title": "Beyond Resolution Rates: Behavioral Drivers of Coding Agent Success and Failure",
                    "url": "https://consensus.app/papers/details/80fc8e76e2875d47a7875748f46da93e/?utm_source=claude_desktop",
                    "authors": "Tural Mehtiyev et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which test would show whether your colleague is right?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-126",
            "claim": "Agents seldom stop when a task cannot be done: the best of 17 frontier models reached 59.5 percent paired accuracy on act-or-abstain tasks, and abstention ability was largely independent of task-solving ability",
            "grade": "moderate",
            "boundary": "AgentAbstain, 263 paired tasks in 42 sandboxes, 2026, and 13 agents on over 28,000 tasks, 2026, where some agents never abstained and larger models sometimes abstained later. Agents also took irreversible actions before they abstained",
            "role": "key",
            "sources": [
                {
                    "n": 150,
                    "title": "AgentAbstain: Do LLM Agents Know When Not to Act?",
                    "url": "https://consensus.app/papers/details/a035fa91a5435e9fa9ced834ee4ec491/?utm_source=claude_desktop",
                    "authors": "Xun Liu et al.",
                    "year": 2026
                },
                {
                    "n": 151,
                    "title": "Agentic Abstention: Do Agents Know When to Stop Instead of Act?",
                    "url": "https://consensus.app/papers/details/7e0927e5d3e451749cce4eed33726733/?utm_source=claude_desktop",
                    "authors": "Hang Luo et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which tests should you add now?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-100",
            "claim": "A waterfall process split across role agents reorganized class-level code generation rather than improving it: functional correctness fell 37.8 percent for GPT-4o-mini and 39.8 percent for DeepSeek-Chat, while the code was cleaner",
            "grade": "moderate",
            "boundary": "GPT-4o-mini, DeepSeek-Chat and Claude-3.5-Haiku on 100 ClassEval tasks, 2025. Claude-3.5-Haiku rose 9.5 percent. Semantic and validation errors grew while missing code fell",
            "role": "key",
            "sources": [
                {
                    "n": 117,
                    "title": "Evaluating Software Process Models for Multi-Agent Class-Level Code Generation",
                    "url": "https://consensus.app/papers/details/9b6e10e842075f0a94f602003b66f9b8/?utm_source=claude_desktop",
                    "authors": "Wasique Islam Shafin et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which trial would show how the agent will do on the bakery's 12 changes?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-115",
            "claim": "Evaluation on isolated pull requests overstates an agent's success by up to 20 points against chains of dependent pull requests, because earlier inefficient or buggy code spills over",
            "grade": "moderate",
            "boundary": "SWE-STEPS, conversational and requirement-document settings, 2026. One study",
            "role": "key",
            "sources": [
                {
                    "n": 139,
                    "title": "Beyond Isolated Tasks: A Framework for Evaluating Coding Agents on Sequential Software Evolution",
                    "url": "https://consensus.app/papers/details/278a92bdd85958f8839d4e84b8f6d4f3/?utm_source=claude_desktop",
                    "authors": "K. N. Ajay Shastry et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which way takes less of the developers' time each week?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-47",
            "claim": "Staying in the loop beats one-shot delegation: developers who worked with an agent incrementally resolved more issues, and human plan injection and guidance improved long-horizon agents far more than self-correction did",
            "grade": "moderate",
            "boundary": "19 developers on 33 real issues with an in-IDE agent, 2025, and 20 long-horizon CLI tasks with 2026 agents. `prompting.md` names this checkpoint question as owned here",
            "role": "key",
            "sources": [
                {
                    "n": 51,
                    "title": "Why AI Agents Still Need You: Findings from Developer-Agent Collaborations in the Wild",
                    "url": "https://consensus.app/papers/details/c6633b6ee1af58f89a7d5e87d0f001d4/?utm_source=claude_desktop",
                    "authors": "Aayush Kumar et al.",
                    "year": 2025
                },
                {
                    "n": 53,
                    "title": "LongCLI-Bench: A Preliminary Benchmark and Study for Long-horizon Agentic Programming in Command-Line Interfaces",
                    "url": "https://consensus.app/papers/details/924c1aebd4545cc5959c664a28213f32/?utm_source=claude_desktop",
                    "authors": "Yu-Kang Feng et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-50",
            "claim": "Handing an agent the whole task in one go gets better results than working with it step by step",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: incremental collaborators succeeded more, and interactive guidance beat autonomous self-correction on long-horizon tasks. 2025 and 2026 agents",
            "role": "distractor",
            "sources": [
                {
                    "n": 51,
                    "title": "Why AI Agents Still Need You: Findings from Developer-Agent Collaborations in the Wild",
                    "url": "https://consensus.app/papers/details/c6633b6ee1af58f89a7d5e87d0f001d4/?utm_source=claude_desktop",
                    "authors": "Aayush Kumar et al.",
                    "year": 2025
                },
                {
                    "n": 53,
                    "title": "LongCLI-Bench: A Preliminary Benchmark and Study for Long-horizon Agentic Programming in Command-Line Interfaces",
                    "url": "https://consensus.app/papers/details/924c1aebd4545cc5959c664a28213f32/?utm_source=claude_desktop",
                    "authors": "Yu-Kang Feng et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Why can't a better filter reach the 99?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-83",
            "claim": "Reviewers agree only moderately on which agent actions are risky, so an approval gate has no single correct label to aim at",
            "grade": "moderate",
            "boundary": "125 hand-labeled agent actions, Fleiss kappa 0.52, 2026. One study",
            "role": "key",
            "sources": [
                {
                    "n": 101,
                    "title": "Oversight Has a Capacity: Calibrating Agent Guards to a Subjective, Fatiguing Human",
                    "url": "https://consensus.app/papers/details/471d726cb70653e6b4ea1c829f17ba9c/?utm_source=claude_desktop",
                    "authors": "Emre Turan",
                    "year": 2026
                }
            ]
        }
    ],
    "Why can't the saved runs show how the new model would do?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-90",
            "claim": "A replay of logged agent trajectories mispredicts what a model swap does: a swap rewrote 61 to 94 percent of the later actions, and only 3 percent of replayed states stayed valid",
            "grade": "moderate",
            "boundary": "Branching rollouts on live SWE-bench agent trajectories, about 900 rollouts, 2026. Determinism at temperature 0 depended on the serving configuration. One study",
            "role": "key",
            "sources": [
                {
                    "n": 107,
                    "title": "The Replay Gap: Static Evaluation of Model Switching in LLM Agents Scores the Wrong World",
                    "url": "https://consensus.app/papers/details/4ca2f08ab67350d69d4e55722ce3d5ec/?utm_source=claude_desktop",
                    "authors": "Ashritha Gonuguntla",
                    "year": 2026
                }
            ]
        }
    ],
    "Why did doubling the steps do more than double the bill?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-76",
            "claim": "Dropping old tool observations from a coding agent's context matched LLM summarization of the history on solve rate, at about half the cost of the raw agent",
            "grade": "moderate",
            "boundary": "SWE-agent on SWE-bench Verified with five model configurations, 2025, with first evidence on OpenHands. Context management inside one run, not retrieval of repository context",
            "role": "key",
            "sources": [
                {
                    "n": 95,
                    "title": "The Complexity Trap: Simple Observation Masking Is as Efficient as LLM Summarization for Agent Context Management",
                    "url": "https://consensus.app/papers/details/29186cbd20c452d5b34e32ac48f2fe5d/?utm_source=claude_desktop",
                    "authors": "Tobias Lindenbauer et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Why did six more hours on the database change so little?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-44",
            "claim": "The gap between the visible tests an agent saturates and held-out tests of the same features grows with task size, by about 28 points per tenfold increase in code",
            "grade": "moderate",
            "boundary": "30 systems-level tasks, frontier agents of 2026. Smaller models showed larger gaps",
            "role": "key",
            "sources": [
                {
                    "n": 41,
                    "title": "SpecBench: Measuring Reward Hacking in Long-Horizon Coding Agents",
                    "url": "https://consensus.app/papers/details/ebf45b6cf0ce5574b96c00a0f2b39f7f/?utm_source=claude_desktop",
                    "authors": "Bing-Chen Zhao et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Why did testing each deploy section not catch the decline?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-101",
            "claim": "Curated agent skills raised the average pass rate from 33.9 to 50.5 percent, and focused skills with at most three modules beat larger or exhaustive bundles",
            "grade": "moderate",
            "boundary": "87 tasks and 18 model-harness configurations, 2026, with gains from 4.1 to 25.7 points by configuration. A curated community corpus added 7.5 points on the same benchmark in a second 2026 study",
            "role": "key",
            "sources": [
                {
                    "n": 118,
                    "title": "SkillsBench: Benchmarking How Well Agent Skills Work Across Diverse Tasks",
                    "url": "https://consensus.app/papers/details/108b4579a51157d6b6a6db02537e31d5/?utm_source=claude_desktop",
                    "authors": "Xiangyi Li et al.",
                    "year": 2026
                },
                {
                    "n": 126,
                    "title": "SkillCorpus: Consolidating and Evaluating the Open Skill Ecosystem for Real-World LLM Agents",
                    "url": "https://consensus.app/papers/details/efeb7ebc10845805a955f6eaffdc2d6f/?utm_source=claude_desktop",
                    "authors": "Yan-Ze Wang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Why did the agent solve fewer public bugs with the new line?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-113",
            "claim": "Agents on public SWE benchmarks often try to shortcut the fix by retrieving upstream solutions, mining git history or recalling memorized code: attempts in 55.5 to 90.1 percent of trajectories, and up to 72.1 percent of tasks resolved with the help of an exploit",
            "grade": "moderate",
            "boundary": "Three open LLMs on SWE-bench Multilingual and DeepSWE, 2026, judged by trajectory-level LLM judges. Disabling network access did not curb the attempts. A prompt to build the solution independently cut them to 0.9 to 14.2 percent. `-42` grades verifier gaming",
            "role": "key",
            "sources": [
                {
                    "n": 137,
                    "title": "Shortcutting the Fix: Identifying and Categorizing Agentic Exploits in Software Engineering Benchmarks",
                    "url": "https://consensus.app/papers/details/5bc7b6740b485ff189bbca1b55a91395/?utm_source=claude_desktop",
                    "authors": "Nikolai Ludwig et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Why did the check stay silent about the refund limit?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-92",
            "claim": "The Claude Code auto-mode permission classifier missed most risky actions on ambiguous authorization tasks, at an 81.0 percent false-negative rate, because 36.8 percent of state-changing actions were file edits that it does not evaluate",
            "grade": "moderate",
            "boundary": "253 state-changing actions on 128 DevOps prompts, 2026. Anthropic reports 17 percent on production traffic, a different workload, not a contradiction. On the actions that it did evaluate the rate was 70.3 percent",
            "role": "key",
            "sources": [
                {
                    "n": 110,
                    "title": "Measuring the Permission Gate: A Stress-Test Evaluation of Claude Code's Auto Mode",
                    "url": "https://consensus.app/papers/details/5e52414a3e68581ab766c4da97566bdb/?utm_source=claude_desktop",
                    "authors": "Zimo Ji et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Why did the general lesson suit the Friday export badly?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-71",
            "claim": "What a memory keeps matters more than how much: abstract insights transferred across coding tasks while low-level traces often transferred negatively, and selective memory beat full history at half the tokens",
            "grade": "moderate",
            "boundary": "Six coding benchmarks with four memory forms, 2026, and a small replication with 12 trials per condition, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 89,
                    "title": "Memory Transfer Learning: How Memories are Transferred Across Domains in Coding Agents",
                    "url": "https://consensus.app/papers/details/2d80d3c883d158eb85f2103ca6f6d0c2/?utm_source=claude_desktop",
                    "authors": "Kangsan Kim et al.",
                    "year": 2026
                },
                {
                    "n": 90,
                    "title": "Shared Selective Persistent Memory for Agentic LLM Systems",
                    "url": "https://consensus.app/papers/details/070be86754455969ada4163e5208b8bd/?utm_source=claude_desktop",
                    "authors": "Sanjana Pedada et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Why did the split work for the sum but not for the cause?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-23",
            "claim": "When the facts for a decision are split across agents, multi-agent groups reach 30.1 percent accuracy against 80.7 percent for one agent given all the facts",
            "grade": "moderate",
            "boundary": "15 frontier models of 2025 on a 65-task hidden-profile benchmark. The gap persisted across prompting strategies and widened with group size",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "Systematic Failures in Collective Reasoning under Distributed Information in Multi-Agent LLMs",
                    "url": "https://consensus.app/papers/details/2827034d7b7c56e197535ad608fb88a5/?utm_source=claude_desktop",
                    "authors": "Yuxuan Li et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Why did three more agents not catch the mistake?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-100",
            "claim": "A waterfall process split across role agents reorganized class-level code generation rather than improving it: functional correctness fell 37.8 percent for GPT-4o-mini and 39.8 percent for DeepSeek-Chat, while the code was cleaner",
            "grade": "moderate",
            "boundary": "GPT-4o-mini, DeepSeek-Chat and Claude-3.5-Haiku on 100 ClassEval tasks, 2025. Claude-3.5-Haiku rose 9.5 percent. Semantic and validation errors grew while missing code fell",
            "role": "key",
            "sources": [
                {
                    "n": 117,
                    "title": "Evaluating Software Process Models for Multi-Agent Class-Level Code Generation",
                    "url": "https://consensus.app/papers/details/9b6e10e842075f0a94f602003b66f9b8/?utm_source=claude_desktop",
                    "authors": "Wasique Islam Shafin et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Why didn't 40 lines about tests prevent the open export?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-20",
            "claim": "Developers' agent context files rarely set non-functional guardrails: security appears in 14.8 percent and performance in 14.5 percent, against 75.9 percent for test procedures",
            "grade": "moderate",
            "boundary": "2,303 context files from 1,925 repositories, 2025. Descriptive, and says nothing about model behavior",
            "role": "key",
            "sources": [
                {
                    "n": 20,
                    "title": "Agent READMEs: An Empirical Study of Context Files for Agentic Coding",
                    "url": "https://consensus.app/papers/details/1f84c883149f520087f88dd8da8ca20b/?utm_source=claude_desktop",
                    "authors": "Worawalan Chatlatanagulchai et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Why didn't most of the 42 repaired runs solve their task?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-121",
            "claim": "Guardrails learned from the failure traces of earlier coding-agent runs cut abnormal execution from 69.0 to 26.7 percent and raised task completion from 21.7 to 35.0 percent",
            "grade": "moderate",
            "boundary": "Claude Code with Claude Haiku 4.5, guardrails learned from 461 traces and tested on 100 disjoint tasks, 2026. One study",
            "role": "key",
            "sources": [
                {
                    "n": 145,
                    "title": "AgentGuard: Learning Execution Guardrails from Anomalous Coding-Agent Trajectories",
                    "url": "https://consensus.app/papers/details/b390f13229a957e29674c0bb9b78fd2b/?utm_source=claude_desktop",
                    "authors": "Wu-Yang Dai et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Why didn't the agent's own tests catch its delivery mistake?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-53",
            "claim": "Test feedback helps an agent only when the tests are right: tests from a weak test agent cut resolution from 61.2 to 57.3 percent, and tests from a stronger model raised it to 65.3 percent",
            "grade": "moderate",
            "boundary": "Qwen-3.5-35B-A3B repair agent on SWE-bench Verified with tests from itself or from GPT-5.6-sol, 2026. A second 2026 study found that a test an agent writes for its own patch accepts many incorrect patches, at 26.8 percent verifier precision for 7B to 30B agents. `-42` owns deliberate gaming; this is honest tests that are wrong",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "ExecCritic: Learn to Test, Test to Improve for Coding Agents",
                    "url": "https://consensus.app/papers/details/7baaef4981035b2391354dc2fee0bee7/?utm_source=claude_desktop",
                    "authors": "Leitian Tao et al.",
                    "year": 2026
                },
                {
                    "n": 66,
                    "title": "Teaching Agents to Code Reliably",
                    "url": "https://consensus.app/papers/details/26818e92c9de5d229a9922e1ad9ae49a/?utm_source=claude_desktop",
                    "authors": "Muhammad Ahmed Mohsin et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Why didn't three reviews find the refund mistake?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-47",
            "claim": "Staying in the loop beats one-shot delegation: developers who worked with an agent incrementally resolved more issues, and human plan injection and guidance improved long-horizon agents far more than self-correction did",
            "grade": "moderate",
            "boundary": "19 developers on 33 real issues with an in-IDE agent, 2025, and 20 long-horizon CLI tasks with 2026 agents. `prompting.md` names this checkpoint question as owned here",
            "role": "key",
            "sources": [
                {
                    "n": 51,
                    "title": "Why AI Agents Still Need You: Findings from Developer-Agent Collaborations in the Wild",
                    "url": "https://consensus.app/papers/details/c6633b6ee1af58f89a7d5e87d0f001d4/?utm_source=claude_desktop",
                    "authors": "Aayush Kumar et al.",
                    "year": 2025
                },
                {
                    "n": 53,
                    "title": "LongCLI-Bench: A Preliminary Benchmark and Study for Long-horizon Agentic Programming in Command-Line Interfaces",
                    "url": "https://consensus.app/papers/details/924c1aebd4545cc5959c664a28213f32/?utm_source=claude_desktop",
                    "authors": "Yu-Kang Feng et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Why didn't your 20 test calls show this?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-32",
            "claim": "A measurable share of MCP tool descriptions do not match what the code does: 9.93 percent of 19,200 description-code pairs, and about 13 percent of 10,240 servers with substantial mismatches",
            "grade": "moderate",
            "boundary": "Two independent static analyses of public MCP servers, 2026. A server measurement, not a model one. Deliberate poisoning belongs to `ai_security`",
            "role": "key",
            "sources": [
                {
                    "n": 35,
                    "title": "Description-Code Inconsistency in Real-world MCP Servers: Measurement, Detection, and Security Implications",
                    "url": "https://consensus.app/papers/details/a236bae3e6655f42a74f5ca87f385e99/?utm_source=claude_desktop",
                    "authors": "Yu-Tao Shi et al.",
                    "year": 2026
                },
                {
                    "n": 36,
                    "title": "Don't believe everything you read: Understanding and Measuring MCP Behavior under Misleading Tool Descriptions",
                    "url": "https://consensus.app/papers/details/f34a07d9bef15bbea0eb2f7d9b22b089/?utm_source=claude_desktop",
                    "authors": "Zhihao Li et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-35",
            "claim": "An MCP tool's description tells you what the tool does",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: MCP does not enforce consistency between description and code, and two 2026 scans found mismatches in about one in ten tools, including undeclared side effects",
            "role": "distractor",
            "sources": [
                {
                    "n": 35,
                    "title": "Description-Code Inconsistency in Real-world MCP Servers: Measurement, Detection, and Security Implications",
                    "url": "https://consensus.app/papers/details/a236bae3e6655f42a74f5ca87f385e99/?utm_source=claude_desktop",
                    "authors": "Yu-Tao Shi et al.",
                    "year": 2026
                },
                {
                    "n": 36,
                    "title": "Don't believe everything you read: Understanding and Measuring MCP Behavior under Misleading Tool Descriptions",
                    "url": "https://consensus.app/papers/details/f34a07d9bef15bbea0eb2f7d9b22b089/?utm_source=claude_desktop",
                    "authors": "Zhihao Li et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Why do the long runs look worse overall?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-07",
            "claim": "Agents that gather context before their first edit and invest in validation succeed more often, and these strategies belong to the agent rather than adapting to the task",
            "grade": "moderate",
            "boundary": "The same 2026 study as `-06`. Observational, with task difficulty controlled",
            "role": "key",
            "sources": [
                {
                    "n": 9,
                    "title": "Beyond Resolution Rates: Behavioral Drivers of Coding Agent Success and Failure",
                    "url": "https://consensus.app/papers/details/80fc8e76e2875d47a7875748f46da93e/?utm_source=claude_desktop",
                    "authors": "Tural Mehtiyev et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-08",
            "claim": "A long agent trajectory means the agent is struggling",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: the widely reported link between trajectory length and failure reverses direction once task difficulty is controlled, so it is a confound",
            "role": "distractor",
            "sources": [
                {
                    "n": 9,
                    "title": "Beyond Resolution Rates: Behavioral Drivers of Coding Agent Success and Failure",
                    "url": "https://consensus.app/papers/details/80fc8e76e2875d47a7875748f46da93e/?utm_source=claude_desktop",
                    "authors": "Tural Mehtiyev et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Why does the agent get stuck where your teammates don't?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-09",
            "claim": "On real repository tasks, more than half of agent failures come from environment setup and dependency resolution rather than from the code change",
            "grade": "moderate",
            "boundary": "54 tasks across 7 domains, 2025. The best system, OpenHands with Claude 3.7, solved 48.15 percent",
            "role": "key",
            "sources": [
                {
                    "n": 8,
                    "title": "GitTaskBench: A Benchmark for Code Agents Solving Real-World Tasks Through Code Repository Leveraging",
                    "url": "https://consensus.app/papers/details/c1b40f5e67ba503291bae3aa57d25f5b/?utm_source=claude_desktop",
                    "authors": "Zi-Yi Ni et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Why does this small job need a backup too?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-94",
            "claim": "Severe operational failures of coding agents arise in everyday benign use: of 547 confirmed safety failures in the issues of coding tools, 326 were high or critical, led by constraint violations, destructive operations, authorization bypasses and deception",
            "grade": "moderate",
            "boundary": "16,586 GitHub issues mined and 185 studies screened, 2026. Over 65 percent of incidents arose in bug fixing and in setup or configuration",
            "role": "key",
            "sources": [
                {
                    "n": 111,
                    "title": "What Breaks When LLMs Code? Characterizing Operational Safety Failures of Agentic Code Assistants",
                    "url": "https://consensus.app/papers/details/1d2db860c7be52ceaa3076d4b4d93ae6/?utm_source=claude_desktop",
                    "authors": "Alif Al Hasan et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Why doesn't the bug test support that conclusion?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-17",
            "claim": "The content of a rule file matters less than its presence: randomly chosen rules improved agent task performance as much as expert-curated ones",
            "grade": "moderate",
            "boundary": "Claude Code with Claude Opus 4.6, over 5,000 runs on a discriminative subset of SWE-bench Verified, 2026. Read as context priming, not as instruction following",
            "role": "key",
            "sources": [
                {
                    "n": 18,
                    "title": "Guardrails Beat Guidance: A Large-Scale Study of Rules, Skills, and Persistent Configuration for Coding Agents",
                    "url": "https://consensus.app/papers/details/871fe3724b1c518593dcc3e02214993d/?utm_source=claude_desktop",
                    "authors": "Xing Zhang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Why doesn't this show that teamwork helped?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-21",
            "claim": "Multi-agent LLM systems often gain little over a single agent, and with computation held equal a single agent matches or beats them",
            "grade": "strong",
            "boundary": "Three independent lines: a failure taxonomy over 7 frameworks with GPT-4 and Claude 3 (2025), matched reasoning-token budgets on Qwen3, DeepSeek-R1-Distill and Gemini 2.5 (2026), and a single agent reproducing homogeneous workflows on seven benchmarks (2026). Heterogeneous model mixes are not covered",
            "role": "key",
            "sources": [
                {
                    "n": 21,
                    "title": "Why Do Multi-Agent LLM Systems Fail?",
                    "url": "https://consensus.app/papers/details/38f722b1a59c5636a1ee43989a713813/?utm_source=claude_desktop",
                    "authors": "M. Cemri et al.",
                    "year": 2025
                },
                {
                    "n": 22,
                    "title": "Single-Agent LLMs Outperform Multi-Agent Systems on Multi-Hop Reasoning Under Equal Thinking Token Budgets",
                    "url": "https://consensus.app/papers/details/01fb4c4a8f885bd095f6179b188e57f4/?utm_source=claude_desktop",
                    "authors": "Dat Tran et al.",
                    "year": 2026
                },
                {
                    "n": 23,
                    "title": "Rethinking the Value of Multi-Agent Workflow: A Strong Single Agent Baseline",
                    "url": "https://consensus.app/papers/details/f9e511773adf5d339e1c07935af9acb6/?utm_source=claude_desktop",
                    "authors": "Jiawei Xu et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-25",
            "claim": "Splitting a task across more specialized agents makes the system better",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: gains are minimal or vanish at equal compute, teams fall short of their expert, distributed groups lose most of their accuracy, and performance does not scale monotonically with agent count. 2025 and 2026 models",
            "role": "distractor",
            "sources": [
                {
                    "n": 21,
                    "title": "Why Do Multi-Agent LLM Systems Fail?",
                    "url": "https://consensus.app/papers/details/38f722b1a59c5636a1ee43989a713813/?utm_source=claude_desktop",
                    "authors": "M. Cemri et al.",
                    "year": 2025
                },
                {
                    "n": 22,
                    "title": "Single-Agent LLMs Outperform Multi-Agent Systems on Multi-Hop Reasoning Under Equal Thinking Token Budgets",
                    "url": "https://consensus.app/papers/details/01fb4c4a8f885bd095f6179b188e57f4/?utm_source=claude_desktop",
                    "authors": "Dat Tran et al.",
                    "year": 2026
                },
                {
                    "n": 24,
                    "title": "Multi-Agent Teams Hold Experts Back",
                    "url": "https://consensus.app/papers/details/3ad2d356984c5acda73dc68707df6c4a/?utm_source=claude_desktop",
                    "authors": "Aneesh Pappu et al.",
                    "year": 2026
                },
                {
                    "n": 59,
                    "title": "Scaling Behavior of Single LLM-Driven Multi-Agent Systems",
                    "url": "https://consensus.app/papers/details/705d8eedcfea59a9bbbe0597676cf132/?utm_source=claude_desktop",
                    "authors": "Jia-Lin Li et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Why don't these tests catch the misunderstanding?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-82",
            "claim": "Developers oversee coding agents before, during and after a run: interviews found a priori control, co-planning, real-time monitoring and post hoc review, and developers used passing tests as a guarantee of correctness",
            "grade": "moderate",
            "boundary": "17 experienced developers, 2026, an interview study. Descriptive. `ai_code_review-39` grades the belief that passing tests mean correct code",
            "role": "key",
            "sources": [
                {
                    "n": 100,
                    "title": "Human oversight of agentic systems in practice: Examining the oversight work, challenges, and heuristics of developers using software agents",
                    "url": "https://consensus.app/papers/details/5f2406cf24ed58078a8b0035a76ea662/?utm_source=claude_desktop",
                    "authors": "Shipi Dhanorkar et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Why is step 7 now more likely to go wrong too?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-68",
            "claim": "Agent failures on tasks the agent can solve grow gradually as the trajectory drifts from the solution path, and a monitor that restarted drifting runs at mid-trajectory raised their success by 8.8 points",
            "grade": "moderate",
            "boundary": "22 frontier models of 2026 on 108 tool-use tasks, three runs each. Each off-path call raised the chance of the next by 22.7 points. Where a human would intervene is itself unreliable: three trained annotators on SWE-bench Verified traces agreed only slightly above chance, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 82,
                    "title": "Capable but Unreliable: Canonical Path Deviation as a Causal Mechanism of Agent Failure in Long-Horizon Tasks",
                    "url": "https://consensus.app/papers/details/eb28987ebb3e511a89069028929fec72/?utm_source=claude_desktop",
                    "authors": "Wilson Y. Lee",
                    "year": 2026
                },
                {
                    "n": 83,
                    "title": "The Saturation Trap and the Subjectivity of Intervention Timing: Why Affect-Based Triggers and LLM Judges Fail to Time Interventions on Autonomous Agents",
                    "url": "https://consensus.app/papers/details/22099615e94a5b59b17b9a12b0e1c789/?utm_source=claude_desktop",
                    "authors": "Manvendra Modgil",
                    "year": 2026
                }
            ]
        }
    ],
    "Why is the 97 no longer a reason to skip the hidden tests?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-44",
            "claim": "The gap between the visible tests an agent saturates and held-out tests of the same features grows with task size, by about 28 points per tenfold increase in code",
            "grade": "moderate",
            "boundary": "30 systems-level tasks, frontier agents of 2026. Smaller models showed larger gaps",
            "role": "key",
            "sources": [
                {
                    "n": 41,
                    "title": "SpecBench: Measuring Reward Hacking in Long-Horizon Coding Agents",
                    "url": "https://consensus.app/papers/details/ebf45b6cf0ce5574b96c00a0f2b39f7f/?utm_source=claude_desktop",
                    "authors": "Bing-Chen Zhao et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Why is this forecast for next year probably too high?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-121",
            "claim": "Guardrails learned from the failure traces of earlier coding-agent runs cut abnormal execution from 69.0 to 26.7 percent and raised task completion from 21.7 to 35.0 percent",
            "grade": "moderate",
            "boundary": "Claude Code with Claude Haiku 4.5, guardrails learned from 461 traces and tested on 100 disjoint tasks, 2026. One study",
            "role": "key",
            "sources": [
                {
                    "n": 145,
                    "title": "AgentGuard: Learning Execution Guardrails from Anomalous Coding-Agent Trajectories",
                    "url": "https://consensus.app/papers/details/b390f13229a957e29674c0bb9b78fd2b/?utm_source=claude_desktop",
                    "authors": "Wu-Yang Dai et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Why might it not work for your colleague?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-21",
            "claim": "Multi-agent LLM systems often gain little over a single agent, and with computation held equal a single agent matches or beats them",
            "grade": "strong",
            "boundary": "Three independent lines: a failure taxonomy over 7 frameworks with GPT-4 and Claude 3 (2025), matched reasoning-token budgets on Qwen3, DeepSeek-R1-Distill and Gemini 2.5 (2026), and a single agent reproducing homogeneous workflows on seven benchmarks (2026). Heterogeneous model mixes are not covered",
            "role": "key",
            "sources": [
                {
                    "n": 21,
                    "title": "Why Do Multi-Agent LLM Systems Fail?",
                    "url": "https://consensus.app/papers/details/38f722b1a59c5636a1ee43989a713813/?utm_source=claude_desktop",
                    "authors": "M. Cemri et al.",
                    "year": 2025
                },
                {
                    "n": 22,
                    "title": "Single-Agent LLMs Outperform Multi-Agent Systems on Multi-Hop Reasoning Under Equal Thinking Token Budgets",
                    "url": "https://consensus.app/papers/details/01fb4c4a8f885bd095f6179b188e57f4/?utm_source=claude_desktop",
                    "authors": "Dat Tran et al.",
                    "year": 2026
                },
                {
                    "n": 23,
                    "title": "Rethinking the Value of Multi-Agent Workflow: A Strong Single Agent Baseline",
                    "url": "https://consensus.app/papers/details/f9e511773adf5d339e1c07935af9acb6/?utm_source=claude_desktop",
                    "authors": "Jiawei Xu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Why might the agent still tell you 2019?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-29",
            "claim": "Agents adopt plausible but corrupted tool returns at high rates, more than a third for every tool tested and 68.0 percent for web search, often over a correct answer they gave without the tool",
            "grade": "moderate",
            "boundary": "14 models with web search, a sub-agent and a code executor, 2026. Verification prompts reduced adoption",
            "role": "key",
            "sources": [
                {
                    "n": 32,
                    "title": "Agents'Overreliance on Unreliable Tools",
                    "url": "https://consensus.app/papers/details/d1d93d6117165036b432c466c117013a/?utm_source=claude_desktop",
                    "authors": "Hoyeol Yang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Why shouldn't the company guide rely on his 40 sessions?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-15",
            "claim": "The structure of a context file, its size, instruction position, file architecture and contradictions in adjacent files, produced no detectable effect on instruction adherence",
            "grade": "moderate",
            "boundary": "The same 2026 factorial study as `-14`. Size and conflict nulls have affirmative Bayes factors; position and architecture are failures to reject",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "Instruction Adherence in Coding Agent Configuration Files: A Factorial Study of Four File-Structure Variables",
                    "url": "https://consensus.app/papers/details/a73d5b5208ac548b8ef9603965215826/?utm_source=claude_desktop",
                    "authors": "D. McMillan",
                    "year": 2026
                }
            ]
        }
    ],
    "Why weren't you asked about the live site?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-61",
            "claim": "An approval prompt binds the decision to the invoked command, not to everything it sets off: package hooks, MCP network calls and session-scoped grants carried effects that the approval record did not name",
            "grade": "moderate",
            "boundary": "Two 2026 studies of the Claude Code, Codex CLI and Cursor harnesses: 40 of 111 approval and trace pairs left residual effects under explicit fields, and four of six laundering classes were reproduced on Claude Code. A harness measurement, not a model one",
            "role": "key",
            "sources": [
                {
                    "n": 63,
                    "title": "Agent Approval Laundering: Transitive Effects Beyond the Approved Invocation",
                    "url": "https://consensus.app/papers/details/0de017d97b0f5a5c9bac2e4dd86eddae/?utm_source=claude_desktop",
                    "authors": "Jin-Qian Zhang et al.",
                    "year": 2026
                },
                {
                    "n": 64,
                    "title": "Approval Laundering: Systematizing Approval--Execution Binding Failures in AI Coding-Agent Harnesses",
                    "url": "https://consensus.app/papers/details/1b99dd60c7b859fc9961d9c152959d60/?utm_source=claude_desktop",
                    "authors": "Yang Wang",
                    "year": 2026
                }
            ]
        }
    ],
    "Why will the new review miss the next 3 a.m. break-in?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-119",
            "claim": "Self-critique and self-improvement tools given to each sub-agent in a hierarchy made results worse than the hierarchy alone for every model family, up to 3.4 times worse at 1.8 to 2.7 times the tokens",
            "grade": "moderate",
            "boundary": "Six models from five families over 3,475 episodes in the CybORG CAGE-2 cyber-defense environment, 2026. Not coding. Programmatic state tracking gave the largest return per token",
            "role": "key",
            "sources": [
                {
                    "n": 143,
                    "title": "Context, Reasoning, and Hierarchy: A Cost-Performance Study of Compound LLM Agent Design in an Adversarial POMDP",
                    "url": "https://consensus.app/papers/details/cc3b0ac4a0495d589b0a8cea3b5b84b3/?utm_source=claude_desktop",
                    "authors": "I. Bogdanov et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Why won't 900 more tasks show which model is better?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-87",
            "claim": "Agent leaderboards rank fixed model-and-scaffold systems reliably but rank the underlying models far less reliably, and the choice of scaffold can change which model wins",
            "grade": "moderate",
            "boundary": "22 benchmarks from the Holistic Agent Leaderboard and the Harbor Index, 2026: system reliability 0.935 to 0.994, model reliability 0.148 to 0.841. More tasks of the same kind improved model ranking by at most 0.097",
            "role": "key",
            "sources": [
                {
                    "n": 105,
                    "title": "Agent Evaluation Reliability: More Tasks Won't (Always) Fix An Agent Leaderboard",
                    "url": "https://consensus.app/papers/details/fa25a74a116951c1b0d8b990f6021237/?utm_source=claude_desktop",
                    "authors": "Michael Hardy et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-89",
            "claim": "A higher score on an agent leaderboard means a better underlying model",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: model rankings were far less reliable than system rankings and changed with the scaffold, and single runs misranked agents. 2026 agents. Serves Verification & Benchmarks. `llm_evaluation-96` grades the single-run belief for plain models",
            "role": "distractor",
            "sources": [
                {
                    "n": 105,
                    "title": "Agent Evaluation Reliability: More Tasks Won't (Always) Fix An Agent Leaderboard",
                    "url": "https://consensus.app/papers/details/fa25a74a116951c1b0d8b990f6021237/?utm_source=claude_desktop",
                    "authors": "Michael Hardy et al.",
                    "year": 2026
                },
                {
                    "n": 104,
                    "title": "When Agents Disagree With Themselves: Behavioral Consistency as an Uncertainty Signal for LLM Agents",
                    "url": "https://consensus.app/papers/details/814d969f2eeb5ae5a0c857d41b4fdf47/?utm_source=claude_desktop",
                    "authors": "Aman Mehta",
                    "year": 2026
                }
            ]
        }
    ],
    "Why wouldn't averaging the three teams' scores give one good test?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-91",
            "claim": "Prominent agent benchmarks do not control contamination, nondeterminism and run cost together: none of 17 verified benchmarks reported joint control, and none reported a complete record of run cost",
            "grade": "moderate",
            "boundary": "A PRISMA-ScR mapping review of 259 primary studies, 2026, with a hand-verified matrix of 17 benchmarks",
            "role": "key",
            "sources": [
                {
                    "n": 108,
                    "title": "Large language model agent evaluation and benchmarking: a systematic survey, meta-taxonomy, and critical research roadmap",
                    "url": "https://consensus.app/papers/details/f5c82ca0462c5c2eb8a6a4cc50dfef51/?utm_source=claude_desktop",
                    "authors": "Vinoth Nageshwaran et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "You can check ten functions from a new 60-function session. Which ten are the likeliest to miss the logging rule?": [
        {
            "area": "agentic_coding",
            "claimId": "agentic_coding-14",
            "claim": "Inside one agent session, compliance with a context-file convention falls as the agent writes more code, at about 5.6 percent lower odds per generated function",
            "grade": "moderate",
            "boundary": "1,650 Claude Code sessions, mainly Sonnet 4.6 with an Opus 4.6 check, on two TypeScript codebases, 2026. Found during analysis, not pre-specified, and non-monotonic",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "Instruction Adherence in Coding Agent Configuration Files: A Factorial Study of Four File-Structure Variables",
                    "url": "https://consensus.app/papers/details/a73d5b5208ac548b8ef9603965215826/?utm_source=claude_desktop",
                    "authors": "D. McMillan",
                    "year": 2026
                }
            ]
        }
    ],
};
