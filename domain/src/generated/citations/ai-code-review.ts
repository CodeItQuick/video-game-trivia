// GENERATED FILE - DO NOT EDIT.
// Produced by domain/scripts/generate-citations.mjs from docs/research/practice/.
// To change a claim, a grade or a source, edit the ledger and regenerate:
//     npm run generate:citations
// Area: ai_code_review

import type { PracticeCitation } from '../practice-citations.js';

export const citations: Readonly<Record<string, PracticeCitation[]>> = {
    "About how often was such a verdict right?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-110",
            "claim": "LLM reviewers judge whether generated code is correct only about two times in three, and worse without the problem description",
            "grade": "moderate",
            "boundary": "GPT-4o at 68.5 and Gemini 2.0 Flash at 63.9 percent on 492 generated code blocks in 2025 in [147], and ChatGPT struggling to comment as a human reviewer would in [148]",
            "role": "key",
            "sources": [
                {
                    "n": 147,
                    "title": "Evaluating Large Language Models for Code Review",
                    "url": "https://consensus.app/papers/details/09f8e107509e51dc82feae1ecb3d3eb8/?utm_source=claude_desktop",
                    "authors": "Umut Cihan et al.",
                    "year": 2025
                },
                {
                    "n": 148,
                    "title": "Code Review Automation: Strengths and Weaknesses of the State of the Art",
                    "url": "https://consensus.app/papers/details/d70e13fc3ee754f885719f813151f94d/?utm_source=claude_desktop",
                    "authors": "Rosalia Tufano et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-45",
            "claim": "An AI code reviewer raises review quality",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Reviewers found no more high-severity issues, faster agent-era reviews did not improve quality, and agent-only review carried mostly low-signal comments",
            "role": "distractor",
            "sources": [
                {
                    "n": 24,
                    "title": "Deep Learning-based Code Reviews: A Paradigm Shift or a Double-Edged Sword?",
                    "url": "https://consensus.app/papers/details/b561c8db574750a5a722f6e5a728eba8/?utm_source=claude_desktop",
                    "authors": "Rosalia Tufano et al.",
                    "year": 2024
                },
                {
                    "n": 45,
                    "title": "From Human-Centric to Agentic Code Review: The Impact of Different Generations of Generative AI Technology on Review Quality",
                    "url": "https://consensus.app/papers/details/0c5713cf5098570090acf403fd262bc3/?utm_source=claude_desktop",
                    "authors": "Su-Zhen Zhong et al.",
                    "year": 2026
                },
                {
                    "n": 48,
                    "title": "From Industry Claims to Empirical Reality: An Empirical Study of Code Review Agents in Pull Requests",
                    "url": "https://consensus.app/papers/details/266cd832fc69555683dfb09fc87e42d3/?utm_source=claude_desktop",
                    "authors": "Kowshik Chowdhury et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "About what share of the reported bugs were real?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-49",
            "claim": "Defect reports from LLM reviewers carry many false alarms: about half of the bugs that Copilot review raised in two projects were confirmed, and an adversarial pipeline discarded about 80 percent of model-proposed defects",
            "grade": "moderate",
            "boundary": "Copilot code review on two professional space projects in 2026 in [68], a 31-day campaign with 2026 frontier models in [67], and [85], where mainstream 2024 LLMs detected poorly whether an issue was present at all",
            "role": "key",
            "sources": [
                {
                    "n": 67,
                    "title": "Refute-or-Promote: An Adversarial Stage-Gated Multi-Agent Review Methodology for High-Precision LLM-Assisted Defect Discovery",
                    "url": "https://consensus.app/papers/details/7cdcee2d88ac5b40b2045305f853ddd8/?utm_source=claude_desktop",
                    "authors": "Abhinav Agarwal",
                    "year": 2026
                },
                {
                    "n": 68,
                    "title": "An Empirical Assessment of Copilot’s Defect Prediction Capabilities in Code Reviews",
                    "url": "https://consensus.app/papers/details/0d793702f6df55ceba52255634b7030e/?utm_source=claude_desktop",
                    "authors": "Charis Dimopoulou et al.",
                    "year": 2026
                },
                {
                    "n": 85,
                    "title": "Fine-Tuning Large Language Models to Improve Accuracy and Comprehensibility of Automated Code Review",
                    "url": "https://consensus.app/papers/details/802e850ad2575bc4bec4f8440724b2e0/?utm_source=claude_desktop",
                    "authors": "Yong-Da Yu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Are they equally safe to deploy?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-90",
            "claim": "Correct solutions from the same model to the same task can differ widely in memory behavior at runtime, and the spread grows with sampling temperature even as pass rates rise",
            "grade": "moderate",
            "boundary": "Several 2025-26 models on BigOBench and CodeContests, one study",
            "role": "key",
            "sources": [
                {
                    "n": 121,
                    "title": "Correctness isn’t Efficiency: Runtime Memory Divergence in LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/377a1acb61735da98a122ee14253bb10/?utm_source=claude_desktop",
                    "authors": "P. Rajput et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Compared with experienced developers' pull requests, what happens?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-57",
            "claim": "AI-assisted pull requests from less experienced developers are larger, draw 4.52 times more review comments, are accepted 31 percent less often and stay open 5.16 times longer than those from experienced developers",
            "grade": "moderate",
            "boundary": "22,953 pull requests from 1,719 AIDev contributors, 2025 agents, one study",
            "role": "key",
            "sources": [
                {
                    "n": 78,
                    "title": "Novice Developers Produce Larger Review Overhead for Project Maintainers while Vibe Coding",
                    "url": "https://consensus.app/papers/details/8a50e905c9d9570e892aff0f0866d4aa/?utm_source=claude_desktop",
                    "authors": "Syed Ammar Asdaque et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Did pull requests close faster on average?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-27",
            "claim": "In one industrial deployment, 73.8 percent of LLM review comments were resolved, yet the average pull request closure time rose from 5 hours 52 minutes to 8 hours 20 minutes",
            "grade": "moderate",
            "boundary": "4,335 pull requests in three projects at one company, a 2024 tool built on Qodo PR Agent. The trend varied by project",
            "role": "key",
            "sources": [
                {
                    "n": 44,
                    "title": "Automated Code Review in Practice",
                    "url": "https://consensus.app/papers/details/8002ff6cc16d5147b5be4c140c43edb0/?utm_source=claude_desktop",
                    "authors": "Umut Cihan et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How accurate were judgments of the wrong ones?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-19",
            "claim": "Programmers judge incorrect LLM-generated assertions far worse than correct ones, 49 against 74 percent accuracy, with the same confidence in both",
            "grade": "moderate",
            "boundary": "A controlled experiment with 86 Python programmers and a think-aloud follow-up, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 29,
                    "title": "Programmers Are Poor and Overconfident Judges of LLM-Generated Assertions",
                    "url": "https://consensus.app/papers/details/18591069ad8055949e678e74b6d7f4d1/?utm_source=claude_desktop",
                    "authors": "Zhanna Kaufman et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How accurately did they judge the wrong ones?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-19",
            "claim": "Programmers judge incorrect LLM-generated assertions far worse than correct ones, 49 against 74 percent accuracy, with the same confidence in both",
            "grade": "moderate",
            "boundary": "A controlled experiment with 86 Python programmers and a think-aloud follow-up, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 29,
                    "title": "Programmers Are Poor and Overconfident Judges of LLM-Generated Assertions",
                    "url": "https://consensus.app/papers/details/18591069ad8055949e678e74b6d7f4d1/?utm_source=claude_desktop",
                    "authors": "Zhanna Kaufman et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How common is that revert cause?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-100",
            "claim": "Agent changes are reverted mostly for unintended side effects and overengineering rather than for plain functional errors: 22.3, 22.1 and 17.7 percent of 500 reverting commits",
            "grade": "moderate",
            "boundary": "500 manually analyzed reverting commits from five 2025 agents, one study",
            "role": "key",
            "sources": [
                {
                    "n": 132,
                    "title": "When AI Code Doesn’t Stick: An Empirical Study on Reverted Changes Introduced by AI Coding Agents",
                    "url": "https://consensus.app/papers/details/ec1903459026515eb40370d85ec929fe/?utm_source=claude_desktop",
                    "authors": "Issam Oukhay et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did adoption of AI suggestions compare with human ones?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-29",
            "claim": "Suggestions from AI reviewers are adopted at a significantly lower rate than human reviewers' suggestions, over half of the unadopted ones are incorrect or fixed another way, and adopted ones add more complexity and size",
            "grade": "moderate",
            "boundary": "278,790 review conversations across 300 projects in [46]. Incorrect suggestions are also the leading reason that agent comments stay unresolved in [43], 2025 agents",
            "role": "key",
            "sources": [
                {
                    "n": 43,
                    "title": "\"Go Home Copilot, You're Drunk\": Understanding Developer Responses to Agent-Generated Code Review Comments",
                    "url": "https://consensus.app/papers/details/72a6dedc3c345f2cbf86171257a5460a/?utm_source=claude_desktop",
                    "authors": "Shamse Tasnim Cynthia et al.",
                    "year": 2026
                },
                {
                    "n": 46,
                    "title": "Human-AI Synergy in Agentic Code Review",
                    "url": "https://consensus.app/papers/details/72bec0f3dd0d5b31ad37bbebb81739ee/?utm_source=claude_desktop",
                    "authors": "Su-Zhen Zhong et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-46",
            "claim": "Code review agents can handle most pull requests without human involvement",
            "grade": "folklore",
            "boundary": "An industry claim of 80 percent, quoted in [48] and contradicted there by a 23-point lower merge rate and low-signal feedback. [46] finds AI suggestions adopted less and wrong more often than human ones",
            "role": "distractor",
            "sources": [
                {
                    "n": 46,
                    "title": "Human-AI Synergy in Agentic Code Review",
                    "url": "https://consensus.app/papers/details/72bec0f3dd0d5b31ad37bbebb81739ee/?utm_source=claude_desktop",
                    "authors": "Su-Zhen Zhong et al.",
                    "year": 2026
                },
                {
                    "n": 48,
                    "title": "From Industry Claims to Empirical Reality: An Empirical Study of Code Review Agents in Pull Requests",
                    "url": "https://consensus.app/papers/details/266cd832fc69555683dfb09fc87e42d3/?utm_source=claude_desktop",
                    "authors": "Kowshik Chowdhury et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did confidence track accuracy in a 2026 experiment?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-19",
            "claim": "Programmers judge incorrect LLM-generated assertions far worse than correct ones, 49 against 74 percent accuracy, with the same confidence in both",
            "grade": "moderate",
            "boundary": "A controlled experiment with 86 Python programmers and a think-aloud follow-up, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 29,
                    "title": "Programmers Are Poor and Overconfident Judges of LLM-Generated Assertions",
                    "url": "https://consensus.app/papers/details/18591069ad8055949e678e74b6d7f4d1/?utm_source=claude_desktop",
                    "authors": "Zhanna Kaufman et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did correctness change from easy to hard problems?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-62",
            "claim": "The correctness of generated code falls steeply with task difficulty: Copilot's suggestions were accepted on 89.3 percent of easy LeetCode problems against 43.4 percent of hard ones",
            "grade": "strong",
            "boundary": "Copilot on 2,033 LeetCode problems in four languages in 2024-25 in [87], ChatGPT (GPT-3.5) on 4,066 programs in 2023 in [86], and five completion tools on 65,325 suggestions in 2026 in [88]. Competitive problems, not repository tasks",
            "role": "key",
            "sources": [
                {
                    "n": 86,
                    "title": "Refining ChatGPT-Generated Code: Characterizing and Mitigating Code Quality Issues",
                    "url": "https://consensus.app/papers/details/355494740f485f46b9a4f1724fb1273e/?utm_source=claude_desktop",
                    "authors": "Yue Liu et al.",
                    "year": 2023
                },
                {
                    "n": 87,
                    "title": "Assessing and Analyzing the Correctness of GitHub Copilot’s Code Suggestions",
                    "url": "https://consensus.app/papers/details/92528dc3656c50c19468eb7f99219a4f/?utm_source=claude_desktop",
                    "authors": "Ran Mo et al.",
                    "year": 2025
                },
                {
                    "n": 88,
                    "title": "A Multi-Dimensional Quality Evaluation of Code Generated by LLM-Based Tools across Multiple Programming Languages",
                    "url": "https://consensus.app/papers/details/3f15bf39ff0957eab5bf3de6be76c792/?utm_source=claude_desktop",
                    "authors": "Rui-Meng Li et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did generated code fare against expert solutions?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-88",
            "claim": "Generated code that passes its tests often runs far slower than an expert solution: GPT-4 code averaged 3.12 times the canonical execution time, and the most efficient model reached about 62 percent of expert efficiency",
            "grade": "strong",
            "boundary": "42 models in 2024 in [115], 30 models against expert reference solutions in 2024 in [117], and multi-language models up to Qwen3 in 2025 in [116]. Competitive problems",
            "role": "key",
            "sources": [
                {
                    "n": 115,
                    "title": "EffiBench: Benchmarking the Efficiency of Automatically Generated Code",
                    "url": "https://consensus.app/papers/details/57a583dd020850f0b9ff439822767012/?utm_source=claude_desktop",
                    "authors": "Dong Huang et al.",
                    "year": 2024
                },
                {
                    "n": 116,
                    "title": "EffiBench-X: A Multi-Language Benchmark for Measuring Efficiency of LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/0bf8c3a151a05e07b1caf0c2179e2d84/?utm_source=claude_desktop",
                    "authors": "Yuhao Qing et al.",
                    "year": 2025
                },
                {
                    "n": 117,
                    "title": "How Efficient is LLM-Generated Code? A Rigorous & High-Standard Benchmark",
                    "url": "https://consensus.app/papers/details/787e2e61ae055c53a5152d8487d09bfb/?utm_source=claude_desktop",
                    "authors": "Rui-Zhong Qiu et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-89",
            "claim": "LLM-generated code is less efficient than human-written code",
            "grade": "contested",
            "boundary": "Slower than expert canonical solutions in [115] and [116], yet faster on average than typical human submissions in [118] and [119]. The human baseline decides. Serves Generated Code Defects",
            "role": "distractor",
            "sources": [
                {
                    "n": 115,
                    "title": "EffiBench: Benchmarking the Efficiency of Automatically Generated Code",
                    "url": "https://consensus.app/papers/details/57a583dd020850f0b9ff439822767012/?utm_source=claude_desktop",
                    "authors": "Dong Huang et al.",
                    "year": 2024
                },
                {
                    "n": 116,
                    "title": "EffiBench-X: A Multi-Language Benchmark for Measuring Efficiency of LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/0bf8c3a151a05e07b1caf0c2179e2d84/?utm_source=claude_desktop",
                    "authors": "Yuhao Qing et al.",
                    "year": 2025
                },
                {
                    "n": 118,
                    "title": "A Performance Study of LLM-Generated Code on Leetcode",
                    "url": "https://consensus.app/papers/details/3d2ea3d930005267bdc2c5d52e1dd5e3/?utm_source=claude_desktop",
                    "authors": "Tristan Coignion et al.",
                    "year": 2024
                },
                {
                    "n": 119,
                    "title": "Runtime and Memory Performance of Human-Written and LLM-Generated Code: An Empirical Study",
                    "url": "https://consensus.app/papers/details/b41503bcdfc55c70947abffc9e8c67f2/?utm_source=claude_desktop",
                    "authors": "M. Krishna et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did LLM optimizations compare with human ones?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-91",
            "claim": "On real performance work, LLM optimizations are volatile and lag human developers, because the models struggle to find the hotspot, and merged agent performance fixes often did not deliver",
            "grade": "moderate",
            "boundary": "65 performance tasks from open-source Java projects with JMH benchmarks in 2025 in [120], and re-executed agent performance fixes in 2026 in [56]",
            "role": "key",
            "sources": [
                {
                    "n": 56,
                    "title": "Merged, Not Measured: An Empirical Study of Performance Issues Fixed by Coding Agents",
                    "url": "https://consensus.app/papers/details/9a571a92be545a16a34224ca1a573132/?utm_source=claude_desktop",
                    "authors": "Zhen-Yu Qi et al.",
                    "year": 2026
                },
                {
                    "n": 120,
                    "title": "Do AI Models Dream of Faster Code? An Empirical Study on LLM-Proposed Performance Improvements in Real-World Software",
                    "url": "https://consensus.app/papers/details/8baab2fdc946599fbf14f86d9065559a/?utm_source=claude_desktop",
                    "authors": "Lirong Yi et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How did most of the wrong programs actually fail?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-63",
            "claim": "Most incorrect generated programs run and return a wrong answer rather than failing to build: of 4,066 ChatGPT programs, 1,082 gave wrong output and 177 failed to compile or crashed",
            "grade": "moderate",
            "boundary": "ChatGPT (GPT-3.5) in 2023 on 2,033 tasks in Java and Python in [86]. [4] finds the errors of six 2023-24 models non-trivial and spread over several lines",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "Towards Understanding the Characteristics of Code Generation Errors Made by Large Language Models",
                    "url": "https://consensus.app/papers/details/934bb5890b5451f185d9949951f9da2f/?utm_source=claude_desktop",
                    "authors": "Zhijie Wang et al.",
                    "year": 2024
                },
                {
                    "n": 86,
                    "title": "Refining ChatGPT-Generated Code: Characterizing and Mitigating Code Quality Issues",
                    "url": "https://consensus.app/papers/details/355494740f485f46b9a4f1724fb1273e/?utm_source=claude_desktop",
                    "authors": "Yue Liu et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How did one model do on real bug-fix diffs?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-115",
            "claim": "AI review quality collapses as the diff grows, and synthetic bugs overstate it: F1 fell from 0.657 on diffs under 10 lines to 0.043 on diffs over 150, and the best model scored 0.847 on injected bugs against 0.066 on real ones",
            "grade": "moderate",
            "boundary": "Five 2026 models including Claude Sonnet 4.6 and GPT-5.4 mini on 150 samples, one study confirmed on a third-party benchmark. Recall on performance bugs was near zero",
            "role": "key",
            "sources": [
                {
                    "n": 156,
                    "title": "Bigger Isn't Always Better: A Comparative Evaluation of LLMs for Automated Code Review",
                    "url": "https://consensus.app/papers/details/75c0e4bb336656eb8cb56ac84f8891e8/?utm_source=claude_desktop",
                    "authors": "Shivam Kumar et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did one model's F1 change on real bug-fix diffs?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-115",
            "claim": "AI review quality collapses as the diff grows, and synthetic bugs overstate it: F1 fell from 0.657 on diffs under 10 lines to 0.043 on diffs over 150, and the best model scored 0.847 on injected bugs against 0.066 on real ones",
            "grade": "moderate",
            "boundary": "Five 2026 models including Claude Sonnet 4.6 and GPT-5.4 mini on 150 samples, one study confirmed on a third-party benchmark. Recall on performance bugs was near zero",
            "role": "key",
            "sources": [
                {
                    "n": 156,
                    "title": "Bigger Isn't Always Better: A Comparative Evaluation of LLMs for Automated Code Review",
                    "url": "https://consensus.app/papers/details/75c0e4bb336656eb8cb56ac84f8891e8/?utm_source=claude_desktop",
                    "authors": "Shivam Kumar et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did reviewer sentiment compare with human pull requests?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-07",
            "claim": "Agent-authored pull requests miss reuse opportunities and carry more redundancy than human ones, while reviewers react to them with more neutral or positive sentiment",
            "grade": "moderate",
            "boundary": "One mining study on the AIDev dataset of 2025 agents. The sentiment gap is the finding a reviewer can act on",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "More Code, Less Reuse: Investigation on Code Quality and Reviewer Sentiment towards AI-generated Pull Requests",
                    "url": "https://consensus.app/papers/details/78689d2069d658c084912ec2dc0024ec/?utm_source=claude_desktop",
                    "authors": "Hao Huang et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-78",
            "claim": "A tidy, plausible AI-generated change needs less review",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Agent pull requests carried more redundancy while reviewers reacted more positively, and repeat reviewers approved more and commented less while the pull requests did not get easier. Serves Human Review",
            "role": "distractor",
            "sources": [
                {
                    "n": 10,
                    "title": "More Code, Less Reuse: Investigation on Code Quality and Reviewer Sentiment towards AI-generated Pull Requests",
                    "url": "https://consensus.app/papers/details/78689d2069d658c084912ec2dc0024ec/?utm_source=claude_desktop",
                    "authors": "Hao Huang et al.",
                    "year": 2026
                },
                {
                    "n": 79,
                    "title": "Habituation at the Gate: Rising Approval and Declining Scrutiny in Human Review of AI Agent Code",
                    "url": "https://consensus.app/papers/details/78f883481e46588492f7719b59914ff4/?utm_source=claude_desktop",
                    "authors": "Hao-Ran Yu et al.",
                    "year": 2026
                },
                {
                    "n": 80,
                    "title": "On Autopilot? An Empirical Study of Human–AI Teaming and Review Practices in Open Source",
                    "url": "https://consensus.app/papers/details/45f84a8e467a549e887719284fba374d/?utm_source=claude_desktop",
                    "authors": "Haoyu Gao et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did reviewer sentiment toward them compare with human ones?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-07",
            "claim": "Agent-authored pull requests miss reuse opportunities and carry more redundancy than human ones, while reviewers react to them with more neutral or positive sentiment",
            "grade": "moderate",
            "boundary": "One mining study on the AIDev dataset of 2025 agents. The sentiment gap is the finding a reviewer can act on",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "More Code, Less Reuse: Investigation on Code Quality and Reviewer Sentiment towards AI-generated Pull Requests",
                    "url": "https://consensus.app/papers/details/78689d2069d658c084912ec2dc0024ec/?utm_source=claude_desktop",
                    "authors": "Hao Huang et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-42",
            "claim": "Reviewers scrutinize code harder once they know that it is AI-generated",
            "grade": "contested",
            "boundary": "Regraded from folklore in pass 6. The provenance label had no effect on acceptance in [27], reviewers were more positive toward agent pull requests in [10], and model code drew less visual attention in [25]. Yet awareness raised search and performance in [122], and the label raised fixation time without raising thoroughness in [123]. The outcome measured decides. Serves Human Review",
            "role": "distractor",
            "sources": [
                {
                    "n": 10,
                    "title": "More Code, Less Reuse: Investigation on Code Quality and Reviewer Sentiment towards AI-generated Pull Requests",
                    "url": "https://consensus.app/papers/details/78689d2069d658c084912ec2dc0024ec/?utm_source=claude_desktop",
                    "authors": "Hao Huang et al.",
                    "year": 2026
                },
                {
                    "n": 25,
                    "title": "How Readable is Model-generated Code? Examining Readability and Visual Inspection of GitHub Copilot",
                    "url": "https://consensus.app/papers/details/e134a5c9e1c65269bbc1569b4c6c42e1/?utm_source=claude_desktop",
                    "authors": "Naser S. Al Madi",
                    "year": 2022
                },
                {
                    "n": 27,
                    "title": "The Effect of Complexity and Provenance on Code Review Decisions: Evidence from a Controlled Experiment",
                    "url": "https://consensus.app/papers/details/de38bd7fac6b503da30eb6185c0d7d95/?utm_source=claude_desktop",
                    "authors": "Neha Singh et al.",
                    "year": 2026
                },
                {
                    "n": 122,
                    "title": "A Study on Developer Behaviors for Validating and Repairing LLM-Generated Code Using Eye Tracking and IDE Actions",
                    "url": "https://consensus.app/papers/details/f6cfc3e3c7de556e961b8a0fcb9dcfae/?utm_source=claude_desktop",
                    "authors": "Ningzhi Tang et al.",
                    "year": 2024
                },
                {
                    "n": 123,
                    "title": "Same Scrutiny, More Time: Eye Tracking Insights into Reviewing LLM-Labelled Code",
                    "url": "https://consensus.app/papers/details/6b16c9169c1c5925b222de223b3f5a49/?utm_source=claude_desktop",
                    "authors": "Ranim Khojah et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did reviewers feel about them?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-07",
            "claim": "Agent-authored pull requests miss reuse opportunities and carry more redundancy than human ones, while reviewers react to them with more neutral or positive sentiment",
            "grade": "moderate",
            "boundary": "One mining study on the AIDev dataset of 2025 agents. The sentiment gap is the finding a reviewer can act on",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "More Code, Less Reuse: Investigation on Code Quality and Reviewer Sentiment towards AI-generated Pull Requests",
                    "url": "https://consensus.app/papers/details/78689d2069d658c084912ec2dc0024ec/?utm_source=claude_desktop",
                    "authors": "Hao Huang et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-78",
            "claim": "A tidy, plausible AI-generated change needs less review",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Agent pull requests carried more redundancy while reviewers reacted more positively, and repeat reviewers approved more and commented less while the pull requests did not get easier. Serves Human Review",
            "role": "distractor",
            "sources": [
                {
                    "n": 10,
                    "title": "More Code, Less Reuse: Investigation on Code Quality and Reviewer Sentiment towards AI-generated Pull Requests",
                    "url": "https://consensus.app/papers/details/78689d2069d658c084912ec2dc0024ec/?utm_source=claude_desktop",
                    "authors": "Hao Huang et al.",
                    "year": 2026
                },
                {
                    "n": 79,
                    "title": "Habituation at the Gate: Rising Approval and Declining Scrutiny in Human Review of AI Agent Code",
                    "url": "https://consensus.app/papers/details/78f883481e46588492f7719b59914ff4/?utm_source=claude_desktop",
                    "authors": "Hao-Ran Yu et al.",
                    "year": 2026
                },
                {
                    "n": 80,
                    "title": "On Autopilot? An Empirical Study of Human–AI Teaming and Review Practices in Open Source",
                    "url": "https://consensus.app/papers/details/45f84a8e467a549e887719284fba374d/?utm_source=claude_desktop",
                    "authors": "Haoyu Gao et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did reviews of agent pull requests differ in tone?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-116",
            "claim": "Reviews of agent pull requests are more analytic and less social than reviews of human ones, and draw proportionally more bot comments",
            "grade": "moderate",
            "boundary": "40,214 pull requests across 2,807 repositories, five 2025 agents, one study",
            "role": "key",
            "sources": [
                {
                    "n": 54,
                    "title": "When Code Authors Are Agents: A Large-Scale Study of Human–Agent Collaboration in Pull Requests",
                    "url": "https://consensus.app/papers/details/be085b70b769565abf699a14428b62d1/?utm_source=claude_desktop",
                    "authors": "A. Njoku et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did reviews of agent pull requests differ?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-116",
            "claim": "Reviews of agent pull requests are more analytic and less social than reviews of human ones, and draw proportionally more bot comments",
            "grade": "moderate",
            "boundary": "40,214 pull requests across 2,807 repositories, five 2025 agents, one study",
            "role": "key",
            "sources": [
                {
                    "n": 54,
                    "title": "When Code Authors Are Agents: A Large-Scale Study of Human–Agent Collaboration in Pull Requests",
                    "url": "https://consensus.app/papers/details/be085b70b769565abf699a14428b62d1/?utm_source=claude_desktop",
                    "authors": "A. Njoku et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did security-related agent pull requests fare?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-53",
            "claim": "Agent pull requests that touch security merge less often and wait longer for review than other agent pull requests, and their rejection tracks complexity and verbosity rather than the security topic",
            "grade": "moderate",
            "boundary": "1,293 confirmed security-related pull requests of 33,000 in AIDev, 2025 agents, one study. The outcome is the review and the merge, not a vulnerability",
            "role": "key",
            "sources": [
                {
                    "n": 74,
                    "title": "Security in the Age of AI Teammates: An Empirical Study of Agentic Pull Requests on GitHub",
                    "url": "https://consensus.app/papers/details/7a96f667b78051bd9623ffc5013f17a6/?utm_source=claude_desktop",
                    "authors": "Mohammed Latif Siddiq et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did similar pull requests fare on GitHub?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-53",
            "claim": "Agent pull requests that touch security merge less often and wait longer for review than other agent pull requests, and their rejection tracks complexity and verbosity rather than the security topic",
            "grade": "moderate",
            "boundary": "1,293 confirmed security-related pull requests of 33,000 in AIDev, 2025 agents, one study. The outcome is the review and the merge, not a vulnerability",
            "role": "key",
            "sources": [
                {
                    "n": 74,
                    "title": "Security in the Age of AI Teammates: An Empirical Study of Agentic Pull Requests on GitHub",
                    "url": "https://consensus.app/papers/details/7a96f667b78051bd9623ffc5013f17a6/?utm_source=claude_desktop",
                    "authors": "Mohammed Latif Siddiq et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did such pull requests fare in review?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-94",
            "claim": "Agent pull request descriptions sometimes claim changes the diff does not contain, and such pull requests are accepted far less often: 28.3 against 80.0 percent, and 3.5 times slower to merge",
            "grade": "moderate",
            "boundary": "23,247 agentic pull requests from five 2025 agents, one study. 1.7 percent showed high inconsistency, and unimplemented claims were 45.4 percent of those",
            "role": "key",
            "sources": [
                {
                    "n": 126,
                    "title": "Analyzing Message-Code Inconsistency in AI Coding Agent-Authored Pull Requests",
                    "url": "https://consensus.app/papers/details/2e0f5c13aa0a52f389a7d329c85e0a2e/?utm_source=claude_desktop",
                    "authors": "Jing-Zhi Gong et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did the agent-only merge rate compare?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-31",
            "claim": "Pull requests reviewed only by code review agents merged at 45.2 percent against 68.37 percent for human-only review, and 12 of 13 agents had an average signal ratio below 60 percent",
            "grade": "moderate",
            "boundary": "3,109 AIDev pull requests from 2025 agents. Selection into agent-only review is not random L3: outside AIDev, one enterprise in [81] saw merge and revert rates hold steady as automated review overtook human review, and [82] finds that agent review and merge trends flip under equally defensible analysis choices.",
            "role": "key",
            "sources": [
                {
                    "n": 48,
                    "title": "From Industry Claims to Empirical Reality: An Empirical Study of Code Review Agents in Pull Requests",
                    "url": "https://consensus.app/papers/details/266cd832fc69555683dfb09fc87e42d3/?utm_source=claude_desktop",
                    "authors": "Kowshik Chowdhury et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-46",
            "claim": "Code review agents can handle most pull requests without human involvement",
            "grade": "folklore",
            "boundary": "An industry claim of 80 percent, quoted in [48] and contradicted there by a 23-point lower merge rate and low-signal feedback. [46] finds AI suggestions adopted less and wrong more often than human ones",
            "role": "distractor",
            "sources": [
                {
                    "n": 46,
                    "title": "Human-AI Synergy in Agentic Code Review",
                    "url": "https://consensus.app/papers/details/72bec0f3dd0d5b31ad37bbebb81739ee/?utm_source=claude_desktop",
                    "authors": "Su-Zhen Zhong et al.",
                    "year": 2026
                },
                {
                    "n": 48,
                    "title": "From Industry Claims to Empirical Reality: An Empirical Study of Code Review Agents in Pull Requests",
                    "url": "https://consensus.app/papers/details/266cd832fc69555683dfb09fc87e42d3/?utm_source=claude_desktop",
                    "authors": "Kowshik Chowdhury et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did the AI label change acceptance?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-18",
            "claim": "Labelling a suggested revision as AI-generated rather than human-written did not change how often reviewers accepted it",
            "grade": "moderate",
            "boundary": "The same 385-participant experiment as `-17`. The label was varied with correctness held fixed",
            "role": "key",
            "sources": [
                {
                    "n": 27,
                    "title": "The Effect of Complexity and Provenance on Code Review Decisions: Evidence from a Controlled Experiment",
                    "url": "https://consensus.app/papers/details/de38bd7fac6b503da30eb6185c0d7d95/?utm_source=claude_desktop",
                    "authors": "Neha Singh et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-42",
            "claim": "Reviewers scrutinize code harder once they know that it is AI-generated",
            "grade": "contested",
            "boundary": "Regraded from folklore in pass 6. The provenance label had no effect on acceptance in [27], reviewers were more positive toward agent pull requests in [10], and model code drew less visual attention in [25]. Yet awareness raised search and performance in [122], and the label raised fixation time without raising thoroughness in [123]. The outcome measured decides. Serves Human Review",
            "role": "distractor",
            "sources": [
                {
                    "n": 10,
                    "title": "More Code, Less Reuse: Investigation on Code Quality and Reviewer Sentiment towards AI-generated Pull Requests",
                    "url": "https://consensus.app/papers/details/78689d2069d658c084912ec2dc0024ec/?utm_source=claude_desktop",
                    "authors": "Hao Huang et al.",
                    "year": 2026
                },
                {
                    "n": 25,
                    "title": "How Readable is Model-generated Code? Examining Readability and Visual Inspection of GitHub Copilot",
                    "url": "https://consensus.app/papers/details/e134a5c9e1c65269bbc1569b4c6c42e1/?utm_source=claude_desktop",
                    "authors": "Naser S. Al Madi",
                    "year": 2022
                },
                {
                    "n": 27,
                    "title": "The Effect of Complexity and Provenance on Code Review Decisions: Evidence from a Controlled Experiment",
                    "url": "https://consensus.app/papers/details/de38bd7fac6b503da30eb6185c0d7d95/?utm_source=claude_desktop",
                    "authors": "Neha Singh et al.",
                    "year": 2026
                },
                {
                    "n": 122,
                    "title": "A Study on Developer Behaviors for Validating and Repairing LLM-Generated Code Using Eye Tracking and IDE Actions",
                    "url": "https://consensus.app/papers/details/f6cfc3e3c7de556e961b8a0fcb9dcfae/?utm_source=claude_desktop",
                    "authors": "Ningzhi Tang et al.",
                    "year": 2024
                },
                {
                    "n": 123,
                    "title": "Same Scrutiny, More Time: Eye Tracking Insights into Reviewing LLM-Labelled Code",
                    "url": "https://consensus.app/papers/details/6b16c9169c1c5925b222de223b3f5a49/?utm_source=claude_desktop",
                    "authors": "Ranim Khojah et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did the generated code compare?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-88",
            "claim": "Generated code that passes its tests often runs far slower than an expert solution: GPT-4 code averaged 3.12 times the canonical execution time, and the most efficient model reached about 62 percent of expert efficiency",
            "grade": "strong",
            "boundary": "42 models in 2024 in [115], 30 models against expert reference solutions in 2024 in [117], and multi-language models up to Qwen3 in 2025 in [116]. Competitive problems",
            "role": "key",
            "sources": [
                {
                    "n": 115,
                    "title": "EffiBench: Benchmarking the Efficiency of Automatically Generated Code",
                    "url": "https://consensus.app/papers/details/57a583dd020850f0b9ff439822767012/?utm_source=claude_desktop",
                    "authors": "Dong Huang et al.",
                    "year": 2024
                },
                {
                    "n": 116,
                    "title": "EffiBench-X: A Multi-Language Benchmark for Measuring Efficiency of LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/0bf8c3a151a05e07b1caf0c2179e2d84/?utm_source=claude_desktop",
                    "authors": "Yuhao Qing et al.",
                    "year": 2025
                },
                {
                    "n": 117,
                    "title": "How Efficient is LLM-Generated Code? A Rigorous & High-Standard Benchmark",
                    "url": "https://consensus.app/papers/details/787e2e61ae055c53a5152d8487d09bfb/?utm_source=claude_desktop",
                    "authors": "Rui-Zhong Qiu et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-89",
            "claim": "LLM-generated code is less efficient than human-written code",
            "grade": "contested",
            "boundary": "Slower than expert canonical solutions in [115] and [116], yet faster on average than typical human submissions in [118] and [119]. The human baseline decides. Serves Generated Code Defects",
            "role": "distractor",
            "sources": [
                {
                    "n": 115,
                    "title": "EffiBench: Benchmarking the Efficiency of Automatically Generated Code",
                    "url": "https://consensus.app/papers/details/57a583dd020850f0b9ff439822767012/?utm_source=claude_desktop",
                    "authors": "Dong Huang et al.",
                    "year": 2024
                },
                {
                    "n": 116,
                    "title": "EffiBench-X: A Multi-Language Benchmark for Measuring Efficiency of LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/0bf8c3a151a05e07b1caf0c2179e2d84/?utm_source=claude_desktop",
                    "authors": "Yuhao Qing et al.",
                    "year": 2025
                },
                {
                    "n": 118,
                    "title": "A Performance Study of LLM-Generated Code on Leetcode",
                    "url": "https://consensus.app/papers/details/3d2ea3d930005267bdc2c5d52e1dd5e3/?utm_source=claude_desktop",
                    "authors": "Tristan Coignion et al.",
                    "year": 2024
                },
                {
                    "n": 119,
                    "title": "Runtime and Memory Performance of Human-Written and LLM-Generated Code: An Empirical Study",
                    "url": "https://consensus.app/papers/details/b41503bcdfc55c70947abffc9e8c67f2/?utm_source=claude_desktop",
                    "authors": "M. Krishna et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did the tests do on the unseen functions?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-70",
            "claim": "On real-world functions whose tests have not leaked into training data, LLM-generated tests are far weaker than on common benchmarks: about 41 percent accurate with a 40 percent mutation score across 12 models",
            "grade": "moderate",
            "boundary": "12 models in 2025 on 3,909 Python functions, against 91.79 percent accuracy on TestEval. One benchmark study",
            "role": "key",
            "sources": [
                {
                    "n": 99,
                    "title": "Benchmarking LLMs for Unit Test Generation from Real-World Functions",
                    "url": "https://consensus.app/papers/details/35889c705c4d57d0a8e727c6f155ff68/?utm_source=claude_desktop",
                    "authors": "Dong Huang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How did their approvals change?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-58",
            "claim": "Repeat reviewers approve agent pull requests more often and leave fewer inline comments as they gain experience with them, while the pull requests do not get smaller",
            "grade": "moderate",
            "boundary": "400 reviewers and 11,429 reviews over seven months in AIDev, 2025 agents, one within-reviewer preprint. Approval rose from 30.1 to 36.8 percent while human pull request approval fell",
            "role": "key",
            "sources": [
                {
                    "n": 79,
                    "title": "Habituation at the Gate: Rising Approval and Declining Scrutiny in Human Review of AI Agent Code",
                    "url": "https://consensus.app/papers/details/78f883481e46588492f7719b59914ff4/?utm_source=claude_desktop",
                    "authors": "Hao-Ran Yu et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-79",
            "claim": "Reviewers calibrate their trust in agent pull requests as their experience with them grows",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Rising approval, fewer inline comments and longer queue times fit habituation under workload better than calibration. Serves Human Review",
            "role": "distractor",
            "sources": [
                {
                    "n": 79,
                    "title": "Habituation at the Gate: Rising Approval and Declining Scrutiny in Human Review of AI Agent Code",
                    "url": "https://consensus.app/papers/details/78f883481e46588492f7719b59914ff4/?utm_source=claude_desktop",
                    "authors": "Hao-Ran Yu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did their merge rate compare with human-reviewed ones?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-31",
            "claim": "Pull requests reviewed only by code review agents merged at 45.2 percent against 68.37 percent for human-only review, and 12 of 13 agents had an average signal ratio below 60 percent",
            "grade": "moderate",
            "boundary": "3,109 AIDev pull requests from 2025 agents. Selection into agent-only review is not random L3: outside AIDev, one enterprise in [81] saw merge and revert rates hold steady as automated review overtook human review, and [82] finds that agent review and merge trends flip under equally defensible analysis choices.",
            "role": "key",
            "sources": [
                {
                    "n": 48,
                    "title": "From Industry Claims to Empirical Reality: An Empirical Study of Code Review Agents in Pull Requests",
                    "url": "https://consensus.app/papers/details/266cd832fc69555683dfb09fc87e42d3/?utm_source=claude_desktop",
                    "authors": "Kowshik Chowdhury et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-46",
            "claim": "Code review agents can handle most pull requests without human involvement",
            "grade": "folklore",
            "boundary": "An industry claim of 80 percent, quoted in [48] and contradicted there by a 23-point lower merge rate and low-signal feedback. [46] finds AI suggestions adopted less and wrong more often than human ones",
            "role": "distractor",
            "sources": [
                {
                    "n": 46,
                    "title": "Human-AI Synergy in Agentic Code Review",
                    "url": "https://consensus.app/papers/details/72bec0f3dd0d5b31ad37bbebb81739ee/?utm_source=claude_desktop",
                    "authors": "Su-Zhen Zhong et al.",
                    "year": 2026
                },
                {
                    "n": 48,
                    "title": "From Industry Claims to Empirical Reality: An Empirical Study of Code Review Agents in Pull Requests",
                    "url": "https://consensus.app/papers/details/266cd832fc69555683dfb09fc87e42d3/?utm_source=claude_desktop",
                    "authors": "Kowshik Chowdhury et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did their pull requests compare with experienced developers'?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-57",
            "claim": "AI-assisted pull requests from less experienced developers are larger, draw 4.52 times more review comments, are accepted 31 percent less often and stay open 5.16 times longer than those from experienced developers",
            "grade": "moderate",
            "boundary": "22,953 pull requests from 1,719 AIDev contributors, 2025 agents, one study",
            "role": "key",
            "sources": [
                {
                    "n": 78,
                    "title": "Novice Developers Produce Larger Review Overhead for Project Maintainers while Vibe Coding",
                    "url": "https://consensus.app/papers/details/8a50e905c9d9570e892aff0f0866d4aa/?utm_source=claude_desktop",
                    "authors": "Syed Ammar Asdaque et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did their recall compare with the human reviewers?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-114",
            "claim": "AI reviewers find a minority of the issues that human reviewers flag: eight frontier models found 15 to 31 percent on real pull requests, and adding more repository context made them worse",
            "grade": "moderate",
            "boundary": "350 annotated pull requests and eight frontier models in 2026 in [154], and 1,000 verified pull requests where mainstream review tools and LLMs underperformed in 2025 in [155]",
            "role": "key",
            "sources": [
                {
                    "n": 154,
                    "title": "SWE-PRBench: Benchmarking AI Code Review Quality Against Pull Request Feedback",
                    "url": "https://consensus.app/papers/details/8b3f6cfa5fff5a7f85705d589e2cb551/?utm_source=claude_desktop",
                    "authors": "Deepak Kumar",
                    "year": 2026
                },
                {
                    "n": 155,
                    "title": "SWR-Bench: Assessing LLM Performance in Real-World Code Review Comment Generation",
                    "url": "https://consensus.app/papers/details/19f5736ddd5955c394526ab917b7184e/?utm_source=claude_desktop",
                    "authors": "Zheng-Ran Zeng et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-45",
            "claim": "An AI code reviewer raises review quality",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Reviewers found no more high-severity issues, faster agent-era reviews did not improve quality, and agent-only review carried mostly low-signal comments",
            "role": "distractor",
            "sources": [
                {
                    "n": 24,
                    "title": "Deep Learning-based Code Reviews: A Paradigm Shift or a Double-Edged Sword?",
                    "url": "https://consensus.app/papers/details/b561c8db574750a5a722f6e5a728eba8/?utm_source=claude_desktop",
                    "authors": "Rosalia Tufano et al.",
                    "year": 2024
                },
                {
                    "n": 45,
                    "title": "From Human-Centric to Agentic Code Review: The Impact of Different Generations of Generative AI Technology on Review Quality",
                    "url": "https://consensus.app/papers/details/0c5713cf5098570090acf403fd262bc3/?utm_source=claude_desktop",
                    "authors": "Su-Zhen Zhong et al.",
                    "year": 2026
                },
                {
                    "n": 48,
                    "title": "From Industry Claims to Empirical Reality: An Empirical Study of Code Review Agents in Pull Requests",
                    "url": "https://consensus.app/papers/details/266cd832fc69555683dfb09fc87e42d3/?utm_source=claude_desktop",
                    "authors": "Kowshik Chowdhury et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did their reliance change?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-85",
            "claim": "Showing people an AI's weaknesses early, by having them debug it first, lowered their reliance across the board instead of calibrating it",
            "grade": "moderate",
            "boundary": "234 participants on a non-code prediction task in 2024, one study",
            "role": "key",
            "sources": [
                {
                    "n": 110,
                    "title": "To Err Is AI! Debugging as an Intervention to Facilitate Appropriate Reliance on AI Systems",
                    "url": "https://consensus.app/papers/details/de1bb8d91e5d527797ad2c3382d3f9f2/?utm_source=claude_desktop",
                    "authors": "Gaole He et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How did their review rounds differ for AI code?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-30",
            "claim": "Human reviewers give feedback that AI reviewers do not, on understanding, testing and knowledge transfer, and exchange 11.8 percent more rounds when reviewing AI-generated code",
            "grade": "moderate",
            "boundary": "[46] across 300 projects, and the review themes of 19,450 comments on agent pull requests in [47], 2025 agents",
            "role": "key",
            "sources": [
                {
                    "n": 46,
                    "title": "Human-AI Synergy in Agentic Code Review",
                    "url": "https://consensus.app/papers/details/72bec0f3dd0d5b31ad37bbebb81739ee/?utm_source=claude_desktop",
                    "authors": "Su-Zhen Zhong et al.",
                    "year": 2026
                },
                {
                    "n": 47,
                    "title": "Understanding Dominant Themes in Reviewing Agentic AI-authored Code",
                    "url": "https://consensus.app/papers/details/d138654ed306551da90033c76e87bdbf/?utm_source=claude_desktop",
                    "authors": "Md. Asif Haider et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-46",
            "claim": "Code review agents can handle most pull requests without human involvement",
            "grade": "folklore",
            "boundary": "An industry claim of 80 percent, quoted in [48] and contradicted there by a 23-point lower merge rate and low-signal feedback. [46] finds AI suggestions adopted less and wrong more often than human ones",
            "role": "distractor",
            "sources": [
                {
                    "n": 46,
                    "title": "Human-AI Synergy in Agentic Code Review",
                    "url": "https://consensus.app/papers/details/72bec0f3dd0d5b31ad37bbebb81739ee/?utm_source=claude_desktop",
                    "authors": "Su-Zhen Zhong et al.",
                    "year": 2026
                },
                {
                    "n": 48,
                    "title": "From Industry Claims to Empirical Reality: An Empirical Study of Code Review Agents in Pull Requests",
                    "url": "https://consensus.app/papers/details/266cd832fc69555683dfb09fc87e42d3/?utm_source=claude_desktop",
                    "authors": "Kowshik Chowdhury et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How do most wrong generated programs fail?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-63",
            "claim": "Most incorrect generated programs run and return a wrong answer rather than failing to build: of 4,066 ChatGPT programs, 1,082 gave wrong output and 177 failed to compile or crashed",
            "grade": "moderate",
            "boundary": "ChatGPT (GPT-3.5) in 2023 on 2,033 tasks in Java and Python in [86]. [4] finds the errors of six 2023-24 models non-trivial and spread over several lines",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "Towards Understanding the Characteristics of Code Generation Errors Made by Large Language Models",
                    "url": "https://consensus.app/papers/details/934bb5890b5451f185d9949951f9da2f/?utm_source=claude_desktop",
                    "authors": "Zhijie Wang et al.",
                    "year": 2024
                },
                {
                    "n": 86,
                    "title": "Refining ChatGPT-Generated Code: Characterizing and Mitigating Code Quality Issues",
                    "url": "https://consensus.app/papers/details/355494740f485f46b9a4f1724fb1273e/?utm_source=claude_desktop",
                    "authors": "Yue Liu et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How do such agent pull requests usually fare?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-53",
            "claim": "Agent pull requests that touch security merge less often and wait longer for review than other agent pull requests, and their rejection tracks complexity and verbosity rather than the security topic",
            "grade": "moderate",
            "boundary": "1,293 confirmed security-related pull requests of 33,000 in AIDev, 2025 agents, one study. The outcome is the review and the merge, not a vulnerability",
            "role": "key",
            "sources": [
                {
                    "n": 74,
                    "title": "Security in the Age of AI Teammates: An Empirical Study of Agentic Pull Requests on GitHub",
                    "url": "https://consensus.app/papers/details/7a96f667b78051bd9623ffc5013f17a6/?utm_source=claude_desktop",
                    "authors": "Mohammed Latif Siddiq et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How does the complexity affect your chance of accepting it?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-17",
            "claim": "Higher code complexity raises the rate at which reviewers accept incorrect suggested revisions",
            "grade": "moderate",
            "boundary": "A between-subjects experiment with 385 participants in 2026 in [27]. A systematic review of 40 studies in [28] ties automation bias to verification complexity outside software L3: no study returned a moderator by reviewer experience. The 385-participant experiment did not vary it, so the finding holds across its sample only.",
            "role": "key",
            "sources": [
                {
                    "n": 27,
                    "title": "The Effect of Complexity and Provenance on Code Review Decisions: Evidence from a Controlled Experiment",
                    "url": "https://consensus.app/papers/details/de38bd7fac6b503da30eb6185c0d7d95/?utm_source=claude_desktop",
                    "authors": "Neha Singh et al.",
                    "year": 2026
                },
                {
                    "n": 28,
                    "title": "Automation bias and verification complexity: a systematic review",
                    "url": "https://consensus.app/papers/details/b0aec7525d9b564d8dbbd0a9dd206fd9/?utm_source=claude_desktop",
                    "authors": "D. Lyell et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "How far did GPT-5.2 close the summary gap?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-76",
            "claim": "LLM summaries of code describe what the code seems meant to do rather than what it does: GPT-4 summaries missed injected behavior changes on about half of real programs, and accuracy fell with complexity",
            "grade": "moderate",
            "boundary": "624 mutation and summary evaluations in 2026. GPT-4 reached 49.3 percent on real programs and 17.3 percent on multi-threaded ones, and GPT-5.2 reached 85.3 percent. The gap narrows with the generation and does not close",
            "role": "key",
            "sources": [
                {
                    "n": 92,
                    "title": "Using Mutation-Analysis to Examine an LLM's Ability to Summarize Code",
                    "url": "https://consensus.app/papers/details/8f5bffd05f4958c8aa5915cde803d98c/?utm_source=claude_desktop",
                    "authors": "Lara Khatib et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-43",
            "claim": "An AI explanation of generated code helps a reviewer judge whether it is correct",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Explanations gave no accuracy benefit, poor ones raised confidence, and full explanations raised trust without raising agreement",
            "role": "distractor",
            "sources": [
                {
                    "n": 29,
                    "title": "Programmers Are Poor and Overconfident Judges of LLM-Generated Assertions",
                    "url": "https://consensus.app/papers/details/18591069ad8055949e678e74b6d7f4d1/?utm_source=claude_desktop",
                    "authors": "Zhanna Kaufman et al.",
                    "year": 2026
                },
                {
                    "n": 30,
                    "title": "Evaluating the Impact of Explainable AI on Trust in AI-Assisted Code Review",
                    "url": "https://consensus.app/papers/details/c257fb0af1e952e484a9e2e73a637871/?utm_source=claude_desktop",
                    "authors": "Zhen-Han Gao et al.",
                    "year": 2026
                },
                {
                    "n": 31,
                    "title": "Exploring automation bias in human–AI collaboration: a review and implications for explainable AI",
                    "url": "https://consensus.app/papers/details/c15457f004325789909055df8acbdd9d/?utm_source=claude_desktop",
                    "authors": "Giuseppe Romeo et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How large did revert rates vary across agents?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-99",
            "claim": "How often agent changes are reverted depends on the agent: reverting commits appeared in 0.7 percent of Codex pull requests and 7.6 percent of Copilot ones, and one study put Codex below the human revert rate and Devin above it",
            "grade": "moderate",
            "boundary": "33,580 AIDev pull requests in [132] and 37,623 provenance-labelled pull requests in [133], 2025 agents. The two studies count reverts differently",
            "role": "key",
            "sources": [
                {
                    "n": 132,
                    "title": "When AI Code Doesn’t Stick: An Empirical Study on Reverted Changes Introduced by AI Coding Agents",
                    "url": "https://consensus.app/papers/details/ec1903459026515eb40370d85ec929fe/?utm_source=claude_desktop",
                    "authors": "Issam Oukhay et al.",
                    "year": 2026
                },
                {
                    "n": 133,
                    "title": "Not All Agents Are Equal: Code Quality and Post-Merge Maintenance Across Five Autonomous Coding Agents in the Wild",
                    "url": "https://consensus.app/papers/details/1f4d21ffe9f45d0ea1f56b2bd246aceb/?utm_source=claude_desktop",
                    "authors": "Obada Kraishan",
                    "year": 2026
                }
            ]
        }
    ],
    "How many agents averaged above 60 percent signal?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-31",
            "claim": "Pull requests reviewed only by code review agents merged at 45.2 percent against 68.37 percent for human-only review, and 12 of 13 agents had an average signal ratio below 60 percent",
            "grade": "moderate",
            "boundary": "3,109 AIDev pull requests from 2025 agents. Selection into agent-only review is not random L3: outside AIDev, one enterprise in [81] saw merge and revert rates hold steady as automated review overtook human review, and [82] finds that agent review and merge trends flip under equally defensible analysis choices.",
            "role": "key",
            "sources": [
                {
                    "n": 48,
                    "title": "From Industry Claims to Empirical Reality: An Empirical Study of Code Review Agents in Pull Requests",
                    "url": "https://consensus.app/papers/details/266cd832fc69555683dfb09fc87e42d3/?utm_source=claude_desktop",
                    "authors": "Kowshik Chowdhury et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-46",
            "claim": "Code review agents can handle most pull requests without human involvement",
            "grade": "folklore",
            "boundary": "An industry claim of 80 percent, quoted in [48] and contradicted there by a 23-point lower merge rate and low-signal feedback. [46] finds AI suggestions adopted less and wrong more often than human ones",
            "role": "distractor",
            "sources": [
                {
                    "n": 46,
                    "title": "Human-AI Synergy in Agentic Code Review",
                    "url": "https://consensus.app/papers/details/72bec0f3dd0d5b31ad37bbebb81739ee/?utm_source=claude_desktop",
                    "authors": "Su-Zhen Zhong et al.",
                    "year": 2026
                },
                {
                    "n": 48,
                    "title": "From Industry Claims to Empirical Reality: An Empirical Study of Code Review Agents in Pull Requests",
                    "url": "https://consensus.app/papers/details/266cd832fc69555683dfb09fc87e42d3/?utm_source=claude_desktop",
                    "authors": "Kowshik Chowdhury et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How many merged ones went in without any changes?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-52",
            "claim": "A merged agent pull request often still needed human work: 45.1 percent of merged Claude Code pull requests required further changes, and 15.4 percent of merged agentic pull requests needed explicit reviewer feedback or commits",
            "grade": "moderate",
            "boundary": "567 Claude Code pull requests in 157 projects in 2025 in [73], and 9,799 human-reviewed agentic pull requests from 2025 agents in [55]",
            "role": "key",
            "sources": [
                {
                    "n": 55,
                    "title": "Why Are Agentic Pull Requests Merged or Rejected? An Empirical Study",
                    "url": "https://consensus.app/papers/details/166b021eb3d55864a6e40907d2f90dcd/?utm_source=claude_desktop",
                    "authors": "Sien Reeve Ordonez Peralta et al.",
                    "year": 2026
                },
                {
                    "n": 73,
                    "title": "On the Use of Agentic Coding: An Empirical Study of Pull Requests on GitHub",
                    "url": "https://consensus.app/papers/details/4e69ad3f723e50b98ad34aa0131a2a41/?utm_source=claude_desktop",
                    "authors": "Miku Watanabe et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-47",
            "claim": "A merged AI-generated pull request shows that its code is correct",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Merge tracks the repository's history with the agent, not the content of the fix, and integration follows contextual fit and maintainer trust",
            "role": "distractor",
            "sources": [
                {
                    "n": 34,
                    "title": "PatchTrack: A comprehensive analysis of ChatGPT’s influence on pull request outcomes",
                    "url": "https://consensus.app/papers/details/3707ff3439af551eadb753de1afa66ac/?utm_source=claude_desktop",
                    "authors": "Daniel Ogenrwot et al.",
                    "year": 2026
                },
                {
                    "n": 55,
                    "title": "Why Are Agentic Pull Requests Merged or Rejected? An Empirical Study",
                    "url": "https://consensus.app/papers/details/166b021eb3d55864a6e40907d2f90dcd/?utm_source=claude_desktop",
                    "authors": "Sien Reeve Ordonez Peralta et al.",
                    "year": 2026
                },
                {
                    "n": 56,
                    "title": "Merged, Not Measured: An Empirical Study of Performance Issues Fixed by Coding Agents",
                    "url": "https://consensus.app/papers/details/9a571a92be545a16a34224ca1a573132/?utm_source=claude_desktop",
                    "authors": "Zhen-Yu Qi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How many more high-severity issues did humans then catch?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-15",
            "claim": "Starting from an LLM review anchors human reviewers on the flagged locations: they found more low-severity issues, no more high-severity ones, saved no time and gained no confidence",
            "grade": "moderate",
            "boundary": "A controlled experiment with 29 professional developers and over 50 hours of recorded reviews, with an LLM reviewer of 2024 L3: a field experiment with RAG-based upfront reviews in [64] found the preference for the AI-led review varied with codebase familiarity and review risk. No study returned an agent-era reviewer that reads the whole repository, so the anchoring finding stands for 2024 LLM reviewers.",
            "role": "key",
            "sources": [
                {
                    "n": 24,
                    "title": "Deep Learning-based Code Reviews: A Paradigm Shift or a Double-Edged Sword?",
                    "url": "https://consensus.app/papers/details/b561c8db574750a5a722f6e5a728eba8/?utm_source=claude_desktop",
                    "authors": "Rosalia Tufano et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-45",
            "claim": "An AI code reviewer raises review quality",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Reviewers found no more high-severity issues, faster agent-era reviews did not improve quality, and agent-only review carried mostly low-signal comments",
            "role": "distractor",
            "sources": [
                {
                    "n": 24,
                    "title": "Deep Learning-based Code Reviews: A Paradigm Shift or a Double-Edged Sword?",
                    "url": "https://consensus.app/papers/details/b561c8db574750a5a722f6e5a728eba8/?utm_source=claude_desktop",
                    "authors": "Rosalia Tufano et al.",
                    "year": 2024
                },
                {
                    "n": 45,
                    "title": "From Human-Centric to Agentic Code Review: The Impact of Different Generations of Generative AI Technology on Review Quality",
                    "url": "https://consensus.app/papers/details/0c5713cf5098570090acf403fd262bc3/?utm_source=claude_desktop",
                    "authors": "Su-Zhen Zhong et al.",
                    "year": 2026
                },
                {
                    "n": 48,
                    "title": "From Industry Claims to Empirical Reality: An Empirical Study of Code Review Agents in Pull Requests",
                    "url": "https://consensus.app/papers/details/266cd832fc69555683dfb09fc87e42d3/?utm_source=claude_desktop",
                    "authors": "Kowshik Chowdhury et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How many raised coverage after Meta's filters?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-106",
            "claim": "Gating generated tests on build, repeatable pass and added coverage leaves a minority worth keeping: 75 percent built, 57 percent passed reliably and 25 percent raised coverage, and engineers accepted 73 percent of what survived",
            "grade": "moderate",
            "boundary": "TestGen-LLM on Instagram and Facebook code at Meta in 2024, one industrial deployment",
            "role": "key",
            "sources": [
                {
                    "n": 141,
                    "title": "Automated Unit Test Improvement using Large Language Models at Meta",
                    "url": "https://consensus.app/papers/details/642393a697ad5c70bd64ebaa5062520c/?utm_source=claude_desktop",
                    "authors": "N. Alshahwan et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How many test-passing patches had counterexamples?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-104",
            "claim": "Verification beyond tests finds errors in generated code that its tests passed: formal verification refuted about a quarter of test-passing agent patches on real issues, and caught subtle errors in generated GPU kernels that testing missed",
            "grade": "moderate",
            "boundary": "Claude Opus 4.8 on 500 SWE-bench Verified issues in 2026 in [139], and LLM-generated CUDA kernels in 2025 in [140]",
            "role": "key",
            "sources": [
                {
                    "n": 139,
                    "title": "SWE-Proof: Can Language Models Resolve Real-World Issues with Machine-Checked Proofs?",
                    "url": "https://consensus.app/papers/details/e3ee911f6169512083d3e7481f52858b/?utm_source=claude_desktop",
                    "authors": "George Ma et al.",
                    "year": 2026
                },
                {
                    "n": 140,
                    "title": "ProofWright: Towards Agentic Formal Verification of CUDA",
                    "url": "https://consensus.app/papers/details/ad2f52e0e03e5a8492baba77ba8c8689/?utm_source=claude_desktop",
                    "authors": "Bodhisatwa Chatterjee et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-39",
            "claim": "If AI-generated code passes its tests, it is correct",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Benchmark tests miss wrong code at scale, property tests fail solutions that unit tests pass, and tests written from faulty code agree with the fault",
            "role": "distractor",
            "sources": [
                {
                    "n": 11,
                    "title": "Is Your Code Generated by ChatGPT Really Correct? Rigorous Evaluation of Large Language Models for Code Generation",
                    "url": "https://consensus.app/papers/details/4010d665ed72563797a40ab2a89696c0/?utm_source=claude_desktop",
                    "authors": "Jiawei Liu et al.",
                    "year": 2023
                },
                {
                    "n": 13,
                    "title": "From Prompts to Properties: Rethinking LLM Code Generation with Property-Based Testing",
                    "url": "https://consensus.app/papers/details/718920c6b39e5d04993803805f09b3e0/?utm_source=claude_desktop",
                    "authors": "Dibyendu Brinto Bose",
                    "year": 2025
                },
                {
                    "n": 14,
                    "title": "Correct According to Whom? Auditing What LLM-Generated Tests Actually Check",
                    "url": "https://consensus.app/papers/details/da1d9ace89bc57f4b151aa90f2dee731/?utm_source=claude_desktop",
                    "authors": "Sarah Dagger",
                    "year": 2026
                },
                {
                    "n": 15,
                    "title": "On the risk of coding before testing: An empirical study on LLM-based test generation workflow",
                    "url": "https://consensus.app/papers/details/cb7075d56dc05da3817041e998e75762/?utm_source=claude_desktop",
                    "authors": "Michael Konstantinou et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How much did explanations help you judge correctly?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-20",
            "claim": "A natural-language explanation does not make AI output easier to judge: it gave no overall accuracy benefit, and a poor explanation raised confidence while it lowered accuracy",
            "grade": "moderate",
            "boundary": "Assertions in [29], 2026. In [30], 34 participants trusted fully explained AI reviews most without agreeing with them most. [31] reviews 35 studies on explanations and automation bias",
            "role": "key",
            "sources": [
                {
                    "n": 29,
                    "title": "Programmers Are Poor and Overconfident Judges of LLM-Generated Assertions",
                    "url": "https://consensus.app/papers/details/18591069ad8055949e678e74b6d7f4d1/?utm_source=claude_desktop",
                    "authors": "Zhanna Kaufman et al.",
                    "year": 2026
                },
                {
                    "n": 30,
                    "title": "Evaluating the Impact of Explainable AI on Trust in AI-Assisted Code Review",
                    "url": "https://consensus.app/papers/details/c257fb0af1e952e484a9e2e73a637871/?utm_source=claude_desktop",
                    "authors": "Zhen-Han Gao et al.",
                    "year": 2026
                },
                {
                    "n": 31,
                    "title": "Exploring automation bias in human–AI collaboration: a review and implications for explainable AI",
                    "url": "https://consensus.app/papers/details/c15457f004325789909055df8acbdd9d/?utm_source=claude_desktop",
                    "authors": "Giuseppe Romeo et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-43",
            "claim": "An AI explanation of generated code helps a reviewer judge whether it is correct",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Explanations gave no accuracy benefit, poor ones raised confidence, and full explanations raised trust without raising agreement",
            "role": "distractor",
            "sources": [
                {
                    "n": 29,
                    "title": "Programmers Are Poor and Overconfident Judges of LLM-Generated Assertions",
                    "url": "https://consensus.app/papers/details/18591069ad8055949e678e74b6d7f4d1/?utm_source=claude_desktop",
                    "authors": "Zhanna Kaufman et al.",
                    "year": 2026
                },
                {
                    "n": 30,
                    "title": "Evaluating the Impact of Explainable AI on Trust in AI-Assisted Code Review",
                    "url": "https://consensus.app/papers/details/c257fb0af1e952e484a9e2e73a637871/?utm_source=claude_desktop",
                    "authors": "Zhen-Han Gao et al.",
                    "year": 2026
                },
                {
                    "n": 31,
                    "title": "Exploring automation bias in human–AI collaboration: a review and implications for explainable AI",
                    "url": "https://consensus.app/papers/details/c15457f004325789909055df8acbdd9d/?utm_source=claude_desktop",
                    "authors": "Giuseppe Romeo et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How much did such specifications lift resolution?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-105",
            "claim": "A specification is only as useful as its author: a correct formal specification lifted resolution from 85 to 95 percent, while an agent that wrote its own gained nothing and only 56 percent of its specifications passed audit",
            "grade": "moderate",
            "boundary": "Claude Opus 4.8 on 500 real issues in 2026, one study. The usual failure was a specification that constrained only part of the behavior",
            "role": "key",
            "sources": [
                {
                    "n": 139,
                    "title": "SWE-Proof: Can Language Models Resolve Real-World Issues with Machine-Checked Proofs?",
                    "url": "https://consensus.app/papers/details/e3ee911f6169512083d3e7481f52858b/?utm_source=claude_desktop",
                    "authors": "George Ma et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How much likelier did agent merges need a fix?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-101",
            "claim": "Merged agent code needs corrective fixes more often than human code: verified follow-up fixes at 1.62 times the odds, and modestly higher corrective modification rates",
            "grade": "moderate",
            "boundary": "6,774 merged agent pull requests in [134], 182 repositories in [135] and over 200,000 code units in [136], 2025 agents. [136] finds agent code modified less overall, so the effect is in corrective work, and small",
            "role": "key",
            "sources": [
                {
                    "n": 134,
                    "title": "Who Finishes the Job? A Study of Follow-Up Fixes and Commit Authorship on AI Coding Agent Pull Requests",
                    "url": "https://consensus.app/papers/details/aec66124752d55c69f356cfd678d5807/?utm_source=claude_desktop",
                    "authors": "Wannita Takerngsaksiri et al.",
                    "year": 2026
                },
                {
                    "n": 135,
                    "title": "Do These Violent Delights Have Violent Ends? Measuring the Post-Merge Fate of Agentic Code",
                    "url": "https://consensus.app/papers/details/1cb432be23e352fa8522f59fa1a1774a/?utm_source=claude_desktop",
                    "authors": "Chun Xia et al.",
                    "year": 2026
                },
                {
                    "n": 136,
                    "title": "Will It Survive? Deciphering the Fate of AI-Generated Code in Open Source",
                    "url": "https://consensus.app/papers/details/0ce3eb086bd25709bafc8a2ff479bf99/?utm_source=claude_desktop",
                    "authors": "Musfiqur Rahman et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How much longer did such pull requests take to merge?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-94",
            "claim": "Agent pull request descriptions sometimes claim changes the diff does not contain, and such pull requests are accepted far less often: 28.3 against 80.0 percent, and 3.5 times slower to merge",
            "grade": "moderate",
            "boundary": "23,247 agentic pull requests from five 2025 agents, one study. 1.7 percent showed high inconsistency, and unimplemented claims were 45.4 percent of those",
            "role": "key",
            "sources": [
                {
                    "n": 126,
                    "title": "Analyzing Message-Code Inconsistency in AI Coding Agent-Authored Pull Requests",
                    "url": "https://consensus.app/papers/details/2e0f5c13aa0a52f389a7d329c85e0a2e/?utm_source=claude_desktop",
                    "authors": "Jing-Zhi Gong et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How much should that verdict count?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-110",
            "claim": "LLM reviewers judge whether generated code is correct only about two times in three, and worse without the problem description",
            "grade": "moderate",
            "boundary": "GPT-4o at 68.5 and Gemini 2.0 Flash at 63.9 percent on 492 generated code blocks in 2025 in [147], and ChatGPT struggling to comment as a human reviewer would in [148]",
            "role": "key",
            "sources": [
                {
                    "n": 147,
                    "title": "Evaluating Large Language Models for Code Review",
                    "url": "https://consensus.app/papers/details/09f8e107509e51dc82feae1ecb3d3eb8/?utm_source=claude_desktop",
                    "authors": "Umut Cihan et al.",
                    "year": 2025
                },
                {
                    "n": 148,
                    "title": "Code Review Automation: Strengths and Weaknesses of the State of the Art",
                    "url": "https://consensus.app/papers/details/d70e13fc3ee754f885719f813151f94d/?utm_source=claude_desktop",
                    "authors": "Rosalia Tufano et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How much should the score guide your choice?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-73",
            "claim": "When the code under test may already be buggy, the coverage and mutation scores of LLM-generated tests stop predicting whether the tests find the real bug",
            "grade": "moderate",
            "boundary": "A replication across many 2025-26 models in [104]. In a regression setting with bug-free code the same metrics stayed useful for comparing models",
            "role": "key",
            "sources": [
                {
                    "n": 104,
                    "title": "Do Coverage and Mutation Scores of LLM-Generated Test Suites Correlate with Their Effectiveness? (Replicability Study)",
                    "url": "https://consensus.app/papers/details/18aedbf185445f629061444f2855c0d3/?utm_source=claude_desktop",
                    "authors": "Jun-Da Zhao et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How much visual attention did the model code get?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-16",
            "claim": "Programmers give model-generated code less visual attention than human code, and about half of inline suggestions are never looked at",
            "grade": "moderate",
            "boundary": "Eye tracking on Copilot with 21 participants in 2022 in [25], and on 33 professional and student developers with an inline suggestion tool in a study published in 2026 in [26]. Two designs, one direction",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "How Readable is Model-generated Code? Examining Readability and Visual Inspection of GitHub Copilot",
                    "url": "https://consensus.app/papers/details/e134a5c9e1c65269bbc1569b4c6c42e1/?utm_source=claude_desktop",
                    "authors": "Naser S. Al Madi",
                    "year": 2022
                },
                {
                    "n": 26,
                    "title": "An Eye for AI: Eye-Tracking the Micro-Interruptions of GenAI Code Suggestions",
                    "url": "https://consensus.app/papers/details/84966fe3e6945b1fb415fd77648e48a7/?utm_source=claude_desktop",
                    "authors": "Tarek Alakmeh et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-41",
            "claim": "Developers read AI-generated code carefully before accepting it",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by eye tracking in two generations of tools: less attention to model code, and half of the suggestions never looked at",
            "role": "distractor",
            "sources": [
                {
                    "n": 25,
                    "title": "How Readable is Model-generated Code? Examining Readability and Visual Inspection of GitHub Copilot",
                    "url": "https://consensus.app/papers/details/e134a5c9e1c65269bbc1569b4c6c42e1/?utm_source=claude_desktop",
                    "authors": "Naser S. Al Madi",
                    "year": 2022
                },
                {
                    "n": 26,
                    "title": "An Eye for AI: Eye-Tracking the Micro-Interruptions of GenAI Code Suggestions",
                    "url": "https://consensus.app/papers/details/84966fe3e6945b1fb415fd77648e48a7/?utm_source=claude_desktop",
                    "authors": "Tarek Alakmeh et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How often did GPT-4 summaries miss an injected behavior change?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-76",
            "claim": "LLM summaries of code describe what the code seems meant to do rather than what it does: GPT-4 summaries missed injected behavior changes on about half of real programs, and accuracy fell with complexity",
            "grade": "moderate",
            "boundary": "624 mutation and summary evaluations in 2026. GPT-4 reached 49.3 percent on real programs and 17.3 percent on multi-threaded ones, and GPT-5.2 reached 85.3 percent. The gap narrows with the generation and does not close",
            "role": "key",
            "sources": [
                {
                    "n": 92,
                    "title": "Using Mutation-Analysis to Examine an LLM's Ability to Summarize Code",
                    "url": "https://consensus.app/papers/details/8f5bffd05f4958c8aa5915cde803d98c/?utm_source=claude_desktop",
                    "authors": "Lara Khatib et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How often did it reproduce the bug, against the fix?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-04",
            "claim": "Codex produced known single-statement bugs verbatim about twice as often as the known correct statement",
            "grade": "moderate",
            "boundary": "Codex and similar 2022 models on the ManySStuBs4J corpus of Java one-line bugs. It shows that a model can reproduce a familiar wrong line, not a rate for current tools",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "Large Language Models and Simple, Stupid Bugs",
                    "url": "https://consensus.app/papers/details/0da32abfd7d458fa86022b7c5d54790d/?utm_source=claude_desktop",
                    "authors": "Kevin Jesse et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How often did they understand the generated code correctly?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-93",
            "claim": "Beginning programmers judge LLM-generated code poorly: CS1 students understood the generated implementation on only 32.5 percent of tasks, and automation bias was one of the named barriers",
            "grade": "moderate",
            "boundary": "32 CS1 students on 160 tasks in 2025 in [124], and 120 beginners evaluating code from a 2023 model in [125]. Students, not professional reviewers",
            "role": "key",
            "sources": [
                {
                    "n": 124,
                    "title": "\"I Would Have Written My Code Differently\": Beginners Struggle to Understand LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/5a84eb0eab1c5a3baf17cc92adcae33b/?utm_source=claude_desktop",
                    "authors": "Yangtian Zi et al.",
                    "year": 2025
                },
                {
                    "n": 125,
                    "title": "How Beginning Programmers and Code LLMs (Mis)read Each Other",
                    "url": "https://consensus.app/papers/details/a9c70cabee965d588b487af42c2b6b65/?utm_source=claude_desktop",
                    "authors": "S. Nguyen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How often was its verdict right?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-110",
            "claim": "LLM reviewers judge whether generated code is correct only about two times in three, and worse without the problem description",
            "grade": "moderate",
            "boundary": "GPT-4o at 68.5 and Gemini 2.0 Flash at 63.9 percent on 492 generated code blocks in 2025 in [147], and ChatGPT struggling to comment as a human reviewer would in [148]",
            "role": "key",
            "sources": [
                {
                    "n": 147,
                    "title": "Evaluating Large Language Models for Code Review",
                    "url": "https://consensus.app/papers/details/09f8e107509e51dc82feae1ecb3d3eb8/?utm_source=claude_desktop",
                    "authors": "Umut Cihan et al.",
                    "year": 2025
                },
                {
                    "n": 148,
                    "title": "Code Review Automation: Strengths and Weaknesses of the State of the Art",
                    "url": "https://consensus.app/papers/details/d70e13fc3ee754f885719f813151f94d/?utm_source=claude_desktop",
                    "authors": "Rosalia Tufano et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-45",
            "claim": "An AI code reviewer raises review quality",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Reviewers found no more high-severity issues, faster agent-era reviews did not improve quality, and agent-only review carried mostly low-signal comments",
            "role": "distractor",
            "sources": [
                {
                    "n": 24,
                    "title": "Deep Learning-based Code Reviews: A Paradigm Shift or a Double-Edged Sword?",
                    "url": "https://consensus.app/papers/details/b561c8db574750a5a722f6e5a728eba8/?utm_source=claude_desktop",
                    "authors": "Rosalia Tufano et al.",
                    "year": 2024
                },
                {
                    "n": 45,
                    "title": "From Human-Centric to Agentic Code Review: The Impact of Different Generations of Generative AI Technology on Review Quality",
                    "url": "https://consensus.app/papers/details/0c5713cf5098570090acf403fd262bc3/?utm_source=claude_desktop",
                    "authors": "Su-Zhen Zhong et al.",
                    "year": 2026
                },
                {
                    "n": 48,
                    "title": "From Industry Claims to Empirical Reality: An Empirical Study of Code Review Agents in Pull Requests",
                    "url": "https://consensus.app/papers/details/266cd832fc69555683dfb09fc87e42d3/?utm_source=claude_desktop",
                    "authors": "Kowshik Chowdhury et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How should you plan to handle its reports?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-49",
            "claim": "Defect reports from LLM reviewers carry many false alarms: about half of the bugs that Copilot review raised in two projects were confirmed, and an adversarial pipeline discarded about 80 percent of model-proposed defects",
            "grade": "moderate",
            "boundary": "Copilot code review on two professional space projects in 2026 in [68], a 31-day campaign with 2026 frontier models in [67], and [85], where mainstream 2024 LLMs detected poorly whether an issue was present at all",
            "role": "key",
            "sources": [
                {
                    "n": 67,
                    "title": "Refute-or-Promote: An Adversarial Stage-Gated Multi-Agent Review Methodology for High-Precision LLM-Assisted Defect Discovery",
                    "url": "https://consensus.app/papers/details/7cdcee2d88ac5b40b2045305f853ddd8/?utm_source=claude_desktop",
                    "authors": "Abhinav Agarwal",
                    "year": 2026
                },
                {
                    "n": 68,
                    "title": "An Empirical Assessment of Copilot’s Defect Prediction Capabilities in Code Reviews",
                    "url": "https://consensus.app/papers/details/0d793702f6df55ceba52255634b7030e/?utm_source=claude_desktop",
                    "authors": "Charis Dimopoulou et al.",
                    "year": 2026
                },
                {
                    "n": 85,
                    "title": "Fine-Tuning Large Language Models to Improve Accuracy and Comprehensibility of Automated Code Review",
                    "url": "https://consensus.app/papers/details/802e850ad2575bc4bec4f8440724b2e0/?utm_source=claude_desktop",
                    "authors": "Yong-Da Yu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How should you weigh those numbers?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-96",
            "claim": "Industrial AI reviewers that filter their own comments for precision reached about 75 percent precision, changed code after 38.7 percent of comments, and cut human-written comments by about a third",
            "grade": "moderate",
            "boundary": "BitsAI-CR at ByteDance in 2025 in [128] and RovoDev at Atlassian over one year in 2026 in [129], both reported by the teams that built them",
            "role": "key",
            "sources": [
                {
                    "n": 128,
                    "title": "BitsAI-CR: Automated Code Review via LLM in Practice",
                    "url": "https://consensus.app/papers/details/6ef7a06c86135970aec41b0d13a3a82c/?utm_source=claude_desktop",
                    "authors": "Tao Sun et al.",
                    "year": 2025
                },
                {
                    "n": 129,
                    "title": "RovoDev Code Reviewer: A Large-Scale Online Evaluation of LLM-based Code Review Automation at Atlassian",
                    "url": "https://consensus.app/papers/details/32cc8723c55c5556b696be21e0057d94/?utm_source=claude_desktop",
                    "authors": "Kla Tantithamthavorn et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How typical is this of LLM-written code?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-05",
            "claim": "LLM-generated code has a different defect profile from human code: simpler and more repetitive, with more unused constructs and hardcoded debugging, where human code concentrates maintainability issues",
            "grade": "moderate",
            "boundary": "Over 500,000 samples in [7] and 787,562 function pairs in [8], ChatGPT, DeepSeek-Coder and Qwen-Coder, 2024-26. The two studies share authors, so they are not fully independent",
            "role": "key",
            "sources": [
                {
                    "n": 7,
                    "title": "Human-Written vs. AI-Generated Code: A Large-Scale Study of Defects, Vulnerabilities, and Complexity",
                    "url": "https://consensus.app/papers/details/aec2cec9c2125e6298f72e6d58a61148/?utm_source=claude_desktop",
                    "authors": "D. Cotroneo et al.",
                    "year": 2025
                },
                {
                    "n": 8,
                    "title": "What is the Difference Between Me and You? Benchmarking the Quality Gap Between Human-Written and AI-Generated Code",
                    "url": "https://consensus.app/papers/details/1a1442b14a885350a565b0ace6de368f/?utm_source=claude_desktop",
                    "authors": "Cristina Improta et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How useful is that list likely to be?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-14",
            "claim": "Open LLMs performed very poorly at finding errors in the C code they had just generated, yet fixed much of it once given failing tests or analyzer reports",
            "grade": "moderate",
            "boundary": "General-purpose open models in 2024. Consistent with `-10`. The detection result is the one that bears on self-review",
            "role": "key",
            "sources": [
                {
                    "n": 20,
                    "title": "Helping LLMs Improve Code Generation Using Feedback from Testing and Static Analysis",
                    "url": "https://consensus.app/papers/details/6ea70c4e7dd45c8583fe86efd7000f6e/?utm_source=claude_desktop",
                    "authors": "Greta Dolcetti et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-40",
            "claim": "Asking the same model to review its own code catches its mistakes",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Prompted self-correction without external feedback is not shown to work, models detect their own errors poorly, and a binary self-gate drifted into rubber-stamping while correctness fell",
            "role": "distractor",
            "sources": [
                {
                    "n": 18,
                    "title": "When Can LLMs Actually Correct Their Own Mistakes? A Critical Survey of Self-Correction of LLMs",
                    "url": "https://consensus.app/papers/details/0b4b3d8d456a561dba463d2c33d1cb35/?utm_source=claude_desktop",
                    "authors": "Ryo Kamoi et al.",
                    "year": 2024
                },
                {
                    "n": 20,
                    "title": "Helping LLMs Improve Code Generation Using Feedback from Testing and Static Analysis",
                    "url": "https://consensus.app/papers/details/6ea70c4e7dd45c8583fe86efd7000f6e/?utm_source=claude_desktop",
                    "authors": "Greta Dolcetti et al.",
                    "year": 2024
                },
                {
                    "n": 23,
                    "title": "When AI Reviews Its Own Code: Recursive Self-Training Collapse in Code LLMs",
                    "url": "https://consensus.app/papers/details/cd980c411cdc5e3a85618433cbe8e7b1/?utm_source=claude_desktop",
                    "authors": "Xin-Yuan Song et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How well can developers tell which is which?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-92",
            "claim": "Without a label, developers often fail to recognize that code came from an LLM, and a provenance label raised their attention and workload rather than the thoroughness of their review",
            "grade": "moderate",
            "boundary": "Eye tracking on 28 participants validating Copilot code in 2024 in [122], where awareness also raised performance and search, and a Wizard-of-Oz review study in 2026 in [123], where thoroughness did not change but fixation time rose",
            "role": "key",
            "sources": [
                {
                    "n": 122,
                    "title": "A Study on Developer Behaviors for Validating and Repairing LLM-Generated Code Using Eye Tracking and IDE Actions",
                    "url": "https://consensus.app/papers/details/f6cfc3e3c7de556e961b8a0fcb9dcfae/?utm_source=claude_desktop",
                    "authors": "Ningzhi Tang et al.",
                    "year": 2024
                },
                {
                    "n": 123,
                    "title": "Same Scrutiny, More Time: Eye Tracking Insights into Reviewing LLM-Labelled Code",
                    "url": "https://consensus.app/papers/details/6b16c9169c1c5925b222de223b3f5a49/?utm_source=claude_desktop",
                    "authors": "Ranim Khojah et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How well did beginners judge generated code in studies?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-93",
            "claim": "Beginning programmers judge LLM-generated code poorly: CS1 students understood the generated implementation on only 32.5 percent of tasks, and automation bias was one of the named barriers",
            "grade": "moderate",
            "boundary": "32 CS1 students on 160 tasks in 2025 in [124], and 120 beginners evaluating code from a 2023 model in [125]. Students, not professional reviewers",
            "role": "key",
            "sources": [
                {
                    "n": 124,
                    "title": "\"I Would Have Written My Code Differently\": Beginners Struggle to Understand LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/5a84eb0eab1c5a3baf17cc92adcae33b/?utm_source=claude_desktop",
                    "authors": "Yangtian Zi et al.",
                    "year": 2025
                },
                {
                    "n": 125,
                    "title": "How Beginning Programmers and Code LLMs (Mis)read Each Other",
                    "url": "https://consensus.app/papers/details/a9c70cabee965d588b487af42c2b6b65/?utm_source=claude_desktop",
                    "authors": "S. Nguyen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How well did it detect its own errors?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-14",
            "claim": "Open LLMs performed very poorly at finding errors in the C code they had just generated, yet fixed much of it once given failing tests or analyzer reports",
            "grade": "moderate",
            "boundary": "General-purpose open models in 2024. Consistent with `-10`. The detection result is the one that bears on self-review",
            "role": "key",
            "sources": [
                {
                    "n": 20,
                    "title": "Helping LLMs Improve Code Generation Using Feedback from Testing and Static Analysis",
                    "url": "https://consensus.app/papers/details/6ea70c4e7dd45c8583fe86efd7000f6e/?utm_source=claude_desktop",
                    "authors": "Greta Dolcetti et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-40",
            "claim": "Asking the same model to review its own code catches its mistakes",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Prompted self-correction without external feedback is not shown to work, models detect their own errors poorly, and a binary self-gate drifted into rubber-stamping while correctness fell",
            "role": "distractor",
            "sources": [
                {
                    "n": 18,
                    "title": "When Can LLMs Actually Correct Their Own Mistakes? A Critical Survey of Self-Correction of LLMs",
                    "url": "https://consensus.app/papers/details/0b4b3d8d456a561dba463d2c33d1cb35/?utm_source=claude_desktop",
                    "authors": "Ryo Kamoi et al.",
                    "year": 2024
                },
                {
                    "n": 20,
                    "title": "Helping LLMs Improve Code Generation Using Feedback from Testing and Static Analysis",
                    "url": "https://consensus.app/papers/details/6ea70c4e7dd45c8583fe86efd7000f6e/?utm_source=claude_desktop",
                    "authors": "Greta Dolcetti et al.",
                    "year": 2024
                },
                {
                    "n": 23,
                    "title": "When AI Reviews Its Own Code: Recursive Self-Training Collapse in Code LLMs",
                    "url": "https://consensus.app/papers/details/cd980c411cdc5e3a85618433cbe8e7b1/?utm_source=claude_desktop",
                    "authors": "Xin-Yuan Song et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How well did it find them?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-14",
            "claim": "Open LLMs performed very poorly at finding errors in the C code they had just generated, yet fixed much of it once given failing tests or analyzer reports",
            "grade": "moderate",
            "boundary": "General-purpose open models in 2024. Consistent with `-10`. The detection result is the one that bears on self-review",
            "role": "key",
            "sources": [
                {
                    "n": 20,
                    "title": "Helping LLMs Improve Code Generation Using Feedback from Testing and Static Analysis",
                    "url": "https://consensus.app/papers/details/6ea70c4e7dd45c8583fe86efd7000f6e/?utm_source=claude_desktop",
                    "authors": "Greta Dolcetti et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-40",
            "claim": "Asking the same model to review its own code catches its mistakes",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Prompted self-correction without external feedback is not shown to work, models detect their own errors poorly, and a binary self-gate drifted into rubber-stamping while correctness fell",
            "role": "distractor",
            "sources": [
                {
                    "n": 18,
                    "title": "When Can LLMs Actually Correct Their Own Mistakes? A Critical Survey of Self-Correction of LLMs",
                    "url": "https://consensus.app/papers/details/0b4b3d8d456a561dba463d2c33d1cb35/?utm_source=claude_desktop",
                    "authors": "Ryo Kamoi et al.",
                    "year": 2024
                },
                {
                    "n": 20,
                    "title": "Helping LLMs Improve Code Generation Using Feedback from Testing and Static Analysis",
                    "url": "https://consensus.app/papers/details/6ea70c4e7dd45c8583fe86efd7000f6e/?utm_source=claude_desktop",
                    "authors": "Greta Dolcetti et al.",
                    "year": 2024
                },
                {
                    "n": 23,
                    "title": "When AI Reviews Its Own Code: Recursive Self-Training Collapse in Code LLMs",
                    "url": "https://consensus.app/papers/details/cd980c411cdc5e3a85618433cbe8e7b1/?utm_source=claude_desktop",
                    "authors": "Xin-Yuan Song et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How well did open models detect their own errors?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-14",
            "claim": "Open LLMs performed very poorly at finding errors in the C code they had just generated, yet fixed much of it once given failing tests or analyzer reports",
            "grade": "moderate",
            "boundary": "General-purpose open models in 2024. Consistent with `-10`. The detection result is the one that bears on self-review",
            "role": "key",
            "sources": [
                {
                    "n": 20,
                    "title": "Helping LLMs Improve Code Generation Using Feedback from Testing and Static Analysis",
                    "url": "https://consensus.app/papers/details/6ea70c4e7dd45c8583fe86efd7000f6e/?utm_source=claude_desktop",
                    "authors": "Greta Dolcetti et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-40",
            "claim": "Asking the same model to review its own code catches its mistakes",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Prompted self-correction without external feedback is not shown to work, models detect their own errors poorly, and a binary self-gate drifted into rubber-stamping while correctness fell",
            "role": "distractor",
            "sources": [
                {
                    "n": 18,
                    "title": "When Can LLMs Actually Correct Their Own Mistakes? A Critical Survey of Self-Correction of LLMs",
                    "url": "https://consensus.app/papers/details/0b4b3d8d456a561dba463d2c33d1cb35/?utm_source=claude_desktop",
                    "authors": "Ryo Kamoi et al.",
                    "year": 2024
                },
                {
                    "n": 20,
                    "title": "Helping LLMs Improve Code Generation Using Feedback from Testing and Static Analysis",
                    "url": "https://consensus.app/papers/details/6ea70c4e7dd45c8583fe86efd7000f6e/?utm_source=claude_desktop",
                    "authors": "Greta Dolcetti et al.",
                    "year": 2024
                },
                {
                    "n": 23,
                    "title": "When AI Reviews Its Own Code: Recursive Self-Training Collapse in Code LLMs",
                    "url": "https://consensus.app/papers/details/cd980c411cdc5e3a85618433cbe8e7b1/?utm_source=claude_desktop",
                    "authors": "Xin-Yuan Song et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How well do beginners understand such code?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-93",
            "claim": "Beginning programmers judge LLM-generated code poorly: CS1 students understood the generated implementation on only 32.5 percent of tasks, and automation bias was one of the named barriers",
            "grade": "moderate",
            "boundary": "32 CS1 students on 160 tasks in 2025 in [124], and 120 beginners evaluating code from a 2023 model in [125]. Students, not professional reviewers",
            "role": "key",
            "sources": [
                {
                    "n": 124,
                    "title": "\"I Would Have Written My Code Differently\": Beginners Struggle to Understand LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/5a84eb0eab1c5a3baf17cc92adcae33b/?utm_source=claude_desktop",
                    "authors": "Yangtian Zi et al.",
                    "year": 2025
                },
                {
                    "n": 125,
                    "title": "How Beginning Programmers and Code LLMs (Mis)read Each Other",
                    "url": "https://consensus.app/papers/details/a9c70cabee965d588b487af42c2b6b65/?utm_source=claude_desktop",
                    "authors": "S. Nguyen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How well do those scores predict real bug detection here?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-73",
            "claim": "When the code under test may already be buggy, the coverage and mutation scores of LLM-generated tests stop predicting whether the tests find the real bug",
            "grade": "moderate",
            "boundary": "A replication across many 2025-26 models in [104]. In a regression setting with bug-free code the same metrics stayed useful for comparing models",
            "role": "key",
            "sources": [
                {
                    "n": 104,
                    "title": "Do Coverage and Mutation Scores of LLM-Generated Test Suites Correlate with Their Effectiveness? (Replicability Study)",
                    "url": "https://consensus.app/papers/details/18aedbf185445f629061444f2855c0d3/?utm_source=claude_desktop",
                    "authors": "Jun-Da Zhao et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How well does the loop repair logic mistakes?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-12",
            "claim": "Logic errors are the hardest class for a model to self-repair: about 45 percent of assertion failures were repaired, against much higher rates for syntax and name errors",
            "grade": "moderate",
            "boundary": "Seven 2025 models on HumanEval and MBPP, one preprint",
            "role": "key",
            "sources": [
                {
                    "n": 21,
                    "title": "How Many Tries Does It Take? Iterative Self-Repair in LLM Code Generation Across Model Scales and Benchmarks",
                    "url": "https://consensus.app/papers/details/d6ac6a8419005cef8321d69e1cede137/?utm_source=claude_desktop",
                    "authors": "Johin Johny Arimbur",
                    "year": 2026
                }
            ]
        }
    ],
    "How were most of those merged in a 2026 study?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-59",
            "claim": "AI-co-authored pull requests merge faster and with less feedback than human ones, and about 80 percent of those from contributors with no prior ownership merge without explicit review",
            "grade": "moderate",
            "boundary": "AIDev extended with code ownership in [80], consistent with [49], 2025 agents",
            "role": "key",
            "sources": [
                {
                    "n": 49,
                    "title": "These Aren't the Reviews You're Looking For How Humans Review AI-Generated Pull Requests",
                    "url": "https://consensus.app/papers/details/49dceaa4b73b5cbd85c0c8f4478cfb23/?utm_source=claude_desktop",
                    "authors": "Kacper Duma et al.",
                    "year": 2026
                },
                {
                    "n": 80,
                    "title": "On Autopilot? An Empirical Study of Human–AI Teaming and Review Practices in Open Source",
                    "url": "https://consensus.app/papers/details/45f84a8e467a549e887719284fba374d/?utm_source=claude_desktop",
                    "authors": "Haoyu Gao et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-78",
            "claim": "A tidy, plausible AI-generated change needs less review",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Agent pull requests carried more redundancy while reviewers reacted more positively, and repeat reviewers approved more and commented less while the pull requests did not get easier. Serves Human Review",
            "role": "distractor",
            "sources": [
                {
                    "n": 10,
                    "title": "More Code, Less Reuse: Investigation on Code Quality and Reviewer Sentiment towards AI-generated Pull Requests",
                    "url": "https://consensus.app/papers/details/78689d2069d658c084912ec2dc0024ec/?utm_source=claude_desktop",
                    "authors": "Hao Huang et al.",
                    "year": 2026
                },
                {
                    "n": 79,
                    "title": "Habituation at the Gate: Rising Approval and Declining Scrutiny in Human Review of AI Agent Code",
                    "url": "https://consensus.app/papers/details/78f883481e46588492f7719b59914ff4/?utm_source=claude_desktop",
                    "authors": "Hao-Ran Yu et al.",
                    "year": 2026
                },
                {
                    "n": 80,
                    "title": "On Autopilot? An Empirical Study of Human–AI Teaming and Review Practices in Open Source",
                    "url": "https://consensus.app/papers/details/45f84a8e467a549e887719284fba374d/?utm_source=claude_desktop",
                    "authors": "Haoyu Gao et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How were those pull requests usually merged?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-59",
            "claim": "AI-co-authored pull requests merge faster and with less feedback than human ones, and about 80 percent of those from contributors with no prior ownership merge without explicit review",
            "grade": "moderate",
            "boundary": "AIDev extended with code ownership in [80], consistent with [49], 2025 agents",
            "role": "key",
            "sources": [
                {
                    "n": 49,
                    "title": "These Aren't the Reviews You're Looking For How Humans Review AI-Generated Pull Requests",
                    "url": "https://consensus.app/papers/details/49dceaa4b73b5cbd85c0c8f4478cfb23/?utm_source=claude_desktop",
                    "authors": "Kacper Duma et al.",
                    "year": 2026
                },
                {
                    "n": 80,
                    "title": "On Autopilot? An Empirical Study of Human–AI Teaming and Review Practices in Open Source",
                    "url": "https://consensus.app/papers/details/45f84a8e467a549e887719284fba374d/?utm_source=claude_desktop",
                    "authors": "Haoyu Gao et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-78",
            "claim": "A tidy, plausible AI-generated change needs less review",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Agent pull requests carried more redundancy while reviewers reacted more positively, and repeat reviewers approved more and commented less while the pull requests did not get easier. Serves Human Review",
            "role": "distractor",
            "sources": [
                {
                    "n": 10,
                    "title": "More Code, Less Reuse: Investigation on Code Quality and Reviewer Sentiment towards AI-generated Pull Requests",
                    "url": "https://consensus.app/papers/details/78689d2069d658c084912ec2dc0024ec/?utm_source=claude_desktop",
                    "authors": "Hao Huang et al.",
                    "year": 2026
                },
                {
                    "n": 79,
                    "title": "Habituation at the Gate: Rising Approval and Declining Scrutiny in Human Review of AI Agent Code",
                    "url": "https://consensus.app/papers/details/78f883481e46588492f7719b59914ff4/?utm_source=claude_desktop",
                    "authors": "Hao-Ran Yu et al.",
                    "year": 2026
                },
                {
                    "n": 80,
                    "title": "On Autopilot? An Empirical Study of Human–AI Teaming and Review Practices in Open Source",
                    "url": "https://consensus.app/papers/details/45f84a8e467a549e887719284fba374d/?utm_source=claude_desktop",
                    "authors": "Haoyu Gao et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Is the score useful in that setting?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-73",
            "claim": "When the code under test may already be buggy, the coverage and mutation scores of LLM-generated tests stop predicting whether the tests find the real bug",
            "grade": "moderate",
            "boundary": "A replication across many 2025-26 models in [104]. In a regression setting with bug-free code the same metrics stayed useful for comparing models",
            "role": "key",
            "sources": [
                {
                    "n": 104,
                    "title": "Do Coverage and Mutation Scores of LLM-Generated Test Suites Correlate with Their Effectiveness? (Replicability Study)",
                    "url": "https://consensus.app/papers/details/18aedbf185445f629061444f2855c0d3/?utm_source=claude_desktop",
                    "authors": "Jun-Da Zhao et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Of suggestions they looked at, how many went unused?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-25",
            "claim": "Most inline AI suggestions go unused: over 75 percent of the suggestions a developer looks at are discarded",
            "grade": "moderate",
            "boundary": "Eye tracking on 33 professional and student developers with an inline suggestion tool in a study published in 2026 in [26]. A survey of 410 developers in [39] reports that initial suggestions are not accepted at a high rate",
            "role": "key",
            "sources": [
                {
                    "n": 26,
                    "title": "An Eye for AI: Eye-Tracking the Micro-Interruptions of GenAI Code Suggestions",
                    "url": "https://consensus.app/papers/details/84966fe3e6945b1fb415fd77648e48a7/?utm_source=claude_desktop",
                    "authors": "Tarek Alakmeh et al.",
                    "year": 2026
                },
                {
                    "n": 39,
                    "title": "A Large-Scale Survey on the Usability of AI Programming Assistants: Successes and Challenges",
                    "url": "https://consensus.app/papers/details/64fb4f3a5e665074b57a5567e0867304/?utm_source=claude_desktop",
                    "authors": "Jenny T Liang et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Roughly how many answers misused the API?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-112",
            "claim": "API misuse is common in generated code: 62 percent of GPT-4 answers to real Stack Overflow questions on 18 Java APIs misused the API, in ways that leak resources or crash",
            "grade": "moderate",
            "boundary": "GPT-4 and other 2023 models on 1,208 questions in [152], and 6,701 annotated misuses on three 2024-25 models in [5]. Distinct from an invented API, which `-02` grades",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "Identifying and Mitigating API Misuse in Large Language Models",
                    "url": "https://consensus.app/papers/details/3dab90de093d55ee8cc1b78fa355406f/?utm_source=claude_desktop",
                    "authors": "Terry Yue Zhuo et al.",
                    "year": 2025
                },
                {
                    "n": 152,
                    "title": "Can LLM Replace Stack Overflow? A Study on Robustness and Reliability of Large Language Model Code Generation",
                    "url": "https://consensus.app/papers/details/9c947284aba75239847ddb540bd43f55/?utm_source=claude_desktop",
                    "authors": "Li Zhong et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Roughly how many hit a textual merge conflict?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-103",
            "claim": "Agent pull requests run into textual merge conflicts often: 27.67 percent of 107,000 simulated merges conflicted",
            "grade": "moderate",
            "boundary": "142,000 agentic pull requests from 59,000 repositories, 2025-26 agents, one dataset study with deterministic merge simulation",
            "role": "key",
            "sources": [
                {
                    "n": 137,
                    "title": "AgenticFlict: A Large-Scale Dataset of Merge Conflicts in AI Coding Agent Pull Requests on GitHub",
                    "url": "https://consensus.app/papers/details/4b97c5683f3a5675a446c8c5f69aab25/?utm_source=claude_desktop",
                    "authors": "Daniel Ogenrwot et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Roughly how often did agent pull requests hit merge conflicts?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-103",
            "claim": "Agent pull requests run into textual merge conflicts often: 27.67 percent of 107,000 simulated merges conflicted",
            "grade": "moderate",
            "boundary": "142,000 agentic pull requests from 59,000 repositories, 2025-26 agents, one dataset study with deterministic merge simulation",
            "role": "key",
            "sources": [
                {
                    "n": 137,
                    "title": "AgenticFlict: A Large-Scale Dataset of Merge Conflicts in AI Coding Agent Pull Requests on GitHub",
                    "url": "https://consensus.app/papers/details/4b97c5683f3a5675a446c8c5f69aab25/?utm_source=claude_desktop",
                    "authors": "Daniel Ogenrwot et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Roughly what share did it pass?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-86",
            "claim": "On repository-level tasks, even frontier models solve a minority: GPT-4 passed 20.73 percent of EvoCodeBench, GPT-5 passed 37.57 percent of masked-file reconstructions with full context, and the best model passed 45.6 percent of class-level tasks",
            "grade": "strong",
            "boundary": "Ten 2024 models in [112], eight 2026 models in [113], and five frontier models on tasks from code contributed after January 2025 in [111]. Real repositories, not competition problems",
            "role": "key",
            "sources": [
                {
                    "n": 111,
                    "title": "ClassEval-Pro: A Cross-Domain Benchmark for Class-Level Code Generation",
                    "url": "https://consensus.app/papers/details/512c9ee7731e5c8189717fa3e21d427a/?utm_source=claude_desktop",
                    "authors": "Ye-Heng Chen et al.",
                    "year": 2026
                },
                {
                    "n": 112,
                    "title": "EvoCodeBench: An Evolving Code Generation Benchmark Aligned with Real-World Code Repositories",
                    "url": "https://consensus.app/papers/details/a264cb15d5385431b8676b51e6a84425/?utm_source=claude_desktop",
                    "authors": "Jia Li et al.",
                    "year": 2024
                },
                {
                    "n": 113,
                    "title": "ReCUBE: Evaluating Repository-Level Context Utilization in Code Generation",
                    "url": "https://consensus.app/papers/details/2b50d7dfeb7d5dd493e51b4f1a5617bc/?utm_source=claude_desktop",
                    "authors": "Jiseung Hong et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Roughly what share of drafted comments were accepted?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-95",
            "claim": "Generated review comments about refactoring are accepted far more often than comments about functionality, about 18 against 5 percent, and few generated comments are accepted overall",
            "grade": "moderate",
            "boundary": "RevMate at Mozilla and Ubisoft on 587 patch reviews in 2024, one study. 8.1 and 7.2 percent accepted overall, and accepted ones were as likely as human comments to lead to a revision",
            "role": "key",
            "sources": [
                {
                    "n": 127,
                    "title": "Impact of LLM-based Review Comment Generation in Practice: A Mixed Open-/Closed-source User Study",
                    "url": "https://consensus.app/papers/details/484ccf7e6e6450998813fc2d9c56704d/?utm_source=claude_desktop",
                    "authors": "Doriane Olewicki et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Roughly what share survived to the latest revision?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-06",
            "claim": "More than 15 percent of commits from every studied AI coding assistant introduced at least one static-analysis issue, mostly code smells, and 22.7 percent of the introduced issues survived to the latest revision",
            "grade": "moderate",
            "boundary": "302,600 verified AI-authored commits from 6,299 repositories and five assistants, 2024-26. The issues are analyser findings, not confirmed failures",
            "role": "key",
            "sources": [
                {
                    "n": 9,
                    "title": "Debt Behind the AI Boom: A Large-Scale Empirical Study of AI-Generated Code in the Wild",
                    "url": "https://consensus.app/papers/details/24c4f851daf157afa7c6cc0d689d94bf/?utm_source=claude_desktop",
                    "authors": "Yue Liu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What accuracy did similar tools reach on unleaked functions?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-70",
            "claim": "On real-world functions whose tests have not leaked into training data, LLM-generated tests are far weaker than on common benchmarks: about 41 percent accurate with a 40 percent mutation score across 12 models",
            "grade": "moderate",
            "boundary": "12 models in 2025 on 3,909 Python functions, against 91.79 percent accuracy on TestEval. One benchmark study",
            "role": "key",
            "sources": [
                {
                    "n": 99,
                    "title": "Benchmarking LLMs for Unit Test Generation from Real-World Functions",
                    "url": "https://consensus.app/papers/details/35889c705c4d57d0a8e727c6f155ff68/?utm_source=claude_desktop",
                    "authors": "Dong Huang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What barrier did the study name?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-93",
            "claim": "Beginning programmers judge LLM-generated code poorly: CS1 students understood the generated implementation on only 32.5 percent of tasks, and automation bias was one of the named barriers",
            "grade": "moderate",
            "boundary": "32 CS1 students on 160 tasks in 2025 in [124], and 120 beginners evaluating code from a 2023 model in [125]. Students, not professional reviewers",
            "role": "key",
            "sources": [
                {
                    "n": 124,
                    "title": "\"I Would Have Written My Code Differently\": Beginners Struggle to Understand LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/5a84eb0eab1c5a3baf17cc92adcae33b/?utm_source=claude_desktop",
                    "authors": "Yangtian Zi et al.",
                    "year": 2025
                },
                {
                    "n": 125,
                    "title": "How Beginning Programmers and Code LLMs (Mis)read Each Other",
                    "url": "https://consensus.app/papers/details/a9c70cabee965d588b487af42c2b6b65/?utm_source=claude_desktop",
                    "authors": "S. Nguyen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What can an LLM plus static analysis remove?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-97",
            "claim": "Combining an LLM with static analysis removed 94 to 98 percent of a static analyzer's false alarms in industry while keeping high recall, at seconds and cents per alarm",
            "grade": "moderate",
            "boundary": "433 alarms from an enterprise analyzer at Tencent in 2026, several 2025 models, one study. Each false alarm had cost 10 to 20 minutes of manual inspection. [158] reports 81 percent precision and 94.6 percent recall inspecting 9,547 static warnings with an LLM in 2024",
            "role": "key",
            "sources": [
                {
                    "n": 130,
                    "title": "Reducing False Positives in Static Bug Detection with LLMs: An Empirical Study in Industry",
                    "url": "https://consensus.app/papers/details/55adca2d59fc54fa81e92099ec30fcea/?utm_source=claude_desktop",
                    "authors": "Xue-Ying Du et al.",
                    "year": 2026
                },
                {
                    "n": 158,
                    "title": "Automatically Inspecting Thousands of Static Bug Warnings with Large Language Model: How Far Are We?",
                    "url": "https://consensus.app/papers/details/ed64cf158ac65df6a4e2a0ad0571cce9/?utm_source=claude_desktop",
                    "authors": "Cheng Wen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What can flag the expensive ones at creation?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-54",
            "claim": "Whether an agent pull request will merge can be predicted at creation from its description and metadata, and the small expensive tail of review effort from patch size and file types",
            "grade": "moderate",
            "boundary": "33,707 AIDev pull requests with a review-effort model at AUC 0.96 in [75], and acceptance models above F1 0.95 in [76], 2025 agents. Comment counts and time to merge were only modestly predictable in [76] [138] predicts merges at 82 percent accuracy from 31,284 pull requests, with agent identity adding almost nothing and repository context the strongest signal",
            "role": "key",
            "sources": [
                {
                    "n": 75,
                    "title": "Early-Stage Prediction of Review Effort in AI-Generated Pull Requests",
                    "url": "https://consensus.app/papers/details/e84d5d4756d85f26be578d807e5f971e/?utm_source=claude_desktop",
                    "authors": "Dao Sy Duy Minh et al.",
                    "year": 2026
                },
                {
                    "n": 76,
                    "title": "Predicting Acceptance and Review Effort in Human and Agent Pull Requests",
                    "url": "https://consensus.app/papers/details/19b1536b16af5b7e8f3a01461e100a22/?utm_source=claude_desktop",
                    "authors": "Kartik Ghanshyambhai Pansuriya et al.",
                    "year": 2026
                },
                {
                    "n": 138,
                    "title": "Does the Agent Matter? Predicting Merge Outcomes of AI-Authored Code",
                    "url": "https://consensus.app/papers/details/fe1bbf5bca2e59fe8b87b85855a2a292/?utm_source=claude_desktop",
                    "authors": "Niruthiha Selvanayagam",
                    "year": 2026
                }
            ]
        }
    ],
    "What can such a suite's mutation score look like?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-67",
            "claim": "LLM-generated unit tests reach high coverage with much lower mutation scores: about 80 percent coverage against about 35 percent mutation score, and one suite at 100 percent coverage killed 4 percent of mutants",
            "grade": "moderate",
            "boundary": "Several 2024-26 models in [95], [96] and [97]. The gap narrows with mutation feedback. `software_testing-50` grades the same gap for pre-LLM generators",
            "role": "key",
            "sources": [
                {
                    "n": 95,
                    "title": "Mutation-Guided Unit Test Generation With a Large Language Model",
                    "url": "https://consensus.app/papers/details/1294c8851429553fa813ae4994584a5f/?utm_source=claude_desktop",
                    "authors": "Guan-Cheng Wang et al.",
                    "year": 2025
                },
                {
                    "n": 96,
                    "title": "Beyond Coverage: Automatic Test Suite Augmentation for Enhanced Effectiveness using Large Language Models",
                    "url": "https://consensus.app/papers/details/d7e0e78332165c81ab894f666de58c18/?utm_source=claude_desktop",
                    "authors": "Ze-Yu Lu et al.",
                    "year": 2026
                },
                {
                    "n": 97,
                    "title": "GEM: A Framework for Strengthening LLM-Generated Unit Tests Using Mutation Feedback",
                    "url": "https://consensus.app/papers/details/ad306410f72e52458dcff5c7aad26749/?utm_source=claude_desktop",
                    "authors": "Arda Celik et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-68",
            "claim": "High coverage from AI-generated tests shows that the code is well tested",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. The studies name coverage as the metric the field over-weights, then measure suites with high coverage and low mutation scores. Serves Verification & Tests",
            "role": "distractor",
            "sources": [
                {
                    "n": 95,
                    "title": "Mutation-Guided Unit Test Generation With a Large Language Model",
                    "url": "https://consensus.app/papers/details/1294c8851429553fa813ae4994584a5f/?utm_source=claude_desktop",
                    "authors": "Guan-Cheng Wang et al.",
                    "year": 2025
                },
                {
                    "n": 96,
                    "title": "Beyond Coverage: Automatic Test Suite Augmentation for Enhanced Effectiveness using Large Language Models",
                    "url": "https://consensus.app/papers/details/d7e0e78332165c81ab894f666de58c18/?utm_source=claude_desktop",
                    "authors": "Ze-Yu Lu et al.",
                    "year": 2026
                },
                {
                    "n": 97,
                    "title": "GEM: A Framework for Strengthening LLM-Generated Unit Tests Using Mutation Feedback",
                    "url": "https://consensus.app/papers/details/ad306410f72e52458dcff5c7aad26749/?utm_source=claude_desktop",
                    "authors": "Arda Celik et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What causes most of those robustness gaps?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-111",
            "claim": "Generated code commonly omits input validation and error handling: 35.2 percent of outputs were less robust than human code, over 90 percent of those for a missing conditional check, and exception handling was often incomplete, wrong or a catch-all",
            "grade": "strong",
            "boundary": "Four code models on CoderEval in 2025 in [149], 86,726 failing samples from seven models in four languages in 2026 in [150], and 3,079 Java tasks in 2023 in [151]. The outcome is robustness, not a vulnerability count",
            "role": "key",
            "sources": [
                {
                    "n": 149,
                    "title": "Enhancing the Robustness of LLM-Generated Code: Empirical Study and Framework",
                    "url": "https://consensus.app/papers/details/5a4a6bd64f425f46ba0629d94fadb77d/?utm_source=claude_desktop",
                    "authors": "Zi-Ke Li et al.",
                    "year": 2025
                },
                {
                    "n": 150,
                    "title": "Unreliable in Practice? A Comprehensive Study of Errors in LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/20808ec705fe5755986a1673be2c8cc7/?utm_source=claude_desktop",
                    "authors": "Rodrigo Pato Nogueira et al.",
                    "year": 2026
                },
                {
                    "n": 151,
                    "title": "From Misuse to Mastery: Enhancing Code Generation with Knowledge-Driven AI Chaining",
                    "url": "https://consensus.app/papers/details/7b72b53c9cb751e598e41f8b6f49a257/?utm_source=claude_desktop",
                    "authors": "Xiaoxue Ren et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What caution did the two revert studies raise?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-99",
            "claim": "How often agent changes are reverted depends on the agent: reverting commits appeared in 0.7 percent of Codex pull requests and 7.6 percent of Copilot ones, and one study put Codex below the human revert rate and Devin above it",
            "grade": "moderate",
            "boundary": "33,580 AIDev pull requests in [132] and 37,623 provenance-labelled pull requests in [133], 2025 agents. The two studies count reverts differently",
            "role": "key",
            "sources": [
                {
                    "n": 132,
                    "title": "When AI Code Doesn’t Stick: An Empirical Study on Reverted Changes Introduced by AI Coding Agents",
                    "url": "https://consensus.app/papers/details/ec1903459026515eb40370d85ec929fe/?utm_source=claude_desktop",
                    "authors": "Issam Oukhay et al.",
                    "year": 2026
                },
                {
                    "n": 133,
                    "title": "Not All Agents Are Equal: Code Quality and Post-Merge Maintenance Across Five Autonomous Coding Agents in the Wild",
                    "url": "https://consensus.app/papers/details/1f4d21ffe9f45d0ea1f56b2bd246aceb/?utm_source=claude_desktop",
                    "authors": "Obada Kraishan",
                    "year": 2026
                }
            ]
        }
    ],
    "What changed for the informed group?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-92",
            "claim": "Without a label, developers often fail to recognize that code came from an LLM, and a provenance label raised their attention and workload rather than the thoroughness of their review",
            "grade": "moderate",
            "boundary": "Eye tracking on 28 participants validating Copilot code in 2024 in [122], where awareness also raised performance and search, and a Wizard-of-Oz review study in 2026 in [123], where thoroughness did not change but fixation time rose",
            "role": "key",
            "sources": [
                {
                    "n": 122,
                    "title": "A Study on Developer Behaviors for Validating and Repairing LLM-Generated Code Using Eye Tracking and IDE Actions",
                    "url": "https://consensus.app/papers/details/f6cfc3e3c7de556e961b8a0fcb9dcfae/?utm_source=claude_desktop",
                    "authors": "Ningzhi Tang et al.",
                    "year": 2024
                },
                {
                    "n": 123,
                    "title": "Same Scrutiny, More Time: Eye Tracking Insights into Reviewing LLM-Labelled Code",
                    "url": "https://consensus.app/papers/details/6b16c9169c1c5925b222de223b3f5a49/?utm_source=claude_desktop",
                    "authors": "Ranim Khojah et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-42",
            "claim": "Reviewers scrutinize code harder once they know that it is AI-generated",
            "grade": "contested",
            "boundary": "Regraded from folklore in pass 6. The provenance label had no effect on acceptance in [27], reviewers were more positive toward agent pull requests in [10], and model code drew less visual attention in [25]. Yet awareness raised search and performance in [122], and the label raised fixation time without raising thoroughness in [123]. The outcome measured decides. Serves Human Review",
            "role": "distractor",
            "sources": [
                {
                    "n": 10,
                    "title": "More Code, Less Reuse: Investigation on Code Quality and Reviewer Sentiment towards AI-generated Pull Requests",
                    "url": "https://consensus.app/papers/details/78689d2069d658c084912ec2dc0024ec/?utm_source=claude_desktop",
                    "authors": "Hao Huang et al.",
                    "year": 2026
                },
                {
                    "n": 25,
                    "title": "How Readable is Model-generated Code? Examining Readability and Visual Inspection of GitHub Copilot",
                    "url": "https://consensus.app/papers/details/e134a5c9e1c65269bbc1569b4c6c42e1/?utm_source=claude_desktop",
                    "authors": "Naser S. Al Madi",
                    "year": 2022
                },
                {
                    "n": 27,
                    "title": "The Effect of Complexity and Provenance on Code Review Decisions: Evidence from a Controlled Experiment",
                    "url": "https://consensus.app/papers/details/de38bd7fac6b503da30eb6185c0d7d95/?utm_source=claude_desktop",
                    "authors": "Neha Singh et al.",
                    "year": 2026
                },
                {
                    "n": 122,
                    "title": "A Study on Developer Behaviors for Validating and Repairing LLM-Generated Code Using Eye Tracking and IDE Actions",
                    "url": "https://consensus.app/papers/details/f6cfc3e3c7de556e961b8a0fcb9dcfae/?utm_source=claude_desktop",
                    "authors": "Ningzhi Tang et al.",
                    "year": 2024
                },
                {
                    "n": 123,
                    "title": "Same Scrutiny, More Time: Eye Tracking Insights into Reviewing LLM-Labelled Code",
                    "url": "https://consensus.app/papers/details/6b16c9169c1c5925b222de223b3f5a49/?utm_source=claude_desktop",
                    "authors": "Ranim Khojah et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What correction should repository-level evidence apply?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-86",
            "claim": "On repository-level tasks, even frontier models solve a minority: GPT-4 passed 20.73 percent of EvoCodeBench, GPT-5 passed 37.57 percent of masked-file reconstructions with full context, and the best model passed 45.6 percent of class-level tasks",
            "grade": "strong",
            "boundary": "Ten 2024 models in [112], eight 2026 models in [113], and five frontier models on tasks from code contributed after January 2025 in [111]. Real repositories, not competition problems",
            "role": "key",
            "sources": [
                {
                    "n": 111,
                    "title": "ClassEval-Pro: A Cross-Domain Benchmark for Class-Level Code Generation",
                    "url": "https://consensus.app/papers/details/512c9ee7731e5c8189717fa3e21d427a/?utm_source=claude_desktop",
                    "authors": "Ye-Heng Chen et al.",
                    "year": 2026
                },
                {
                    "n": 112,
                    "title": "EvoCodeBench: An Evolving Code Generation Benchmark Aligned with Real-World Code Repositories",
                    "url": "https://consensus.app/papers/details/a264cb15d5385431b8676b51e6a84425/?utm_source=claude_desktop",
                    "authors": "Jia Li et al.",
                    "year": 2024
                },
                {
                    "n": 113,
                    "title": "ReCUBE: Evaluating Repository-Level Context Utilization in Code Generation",
                    "url": "https://consensus.app/papers/details/2b50d7dfeb7d5dd493e51b4f1a5617bc/?utm_source=claude_desktop",
                    "authors": "Jiseung Hong et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What could still be wrong with the call?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-112",
            "claim": "API misuse is common in generated code: 62 percent of GPT-4 answers to real Stack Overflow questions on 18 Java APIs misused the API, in ways that leak resources or crash",
            "grade": "moderate",
            "boundary": "GPT-4 and other 2023 models on 1,208 questions in [152], and 6,701 annotated misuses on three 2024-25 models in [5]. Distinct from an invented API, which `-02` grades",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "Identifying and Mitigating API Misuse in Large Language Models",
                    "url": "https://consensus.app/papers/details/3dab90de093d55ee8cc1b78fa355406f/?utm_source=claude_desktop",
                    "authors": "Terry Yue Zhuo et al.",
                    "year": 2025
                },
                {
                    "n": 152,
                    "title": "Can LLM Replace Stack Overflow? A Study on Robustness and Reliability of Large Language Model Code Generation",
                    "url": "https://consensus.app/papers/details/9c947284aba75239847ddb540bd43f55/?utm_source=claude_desktop",
                    "authors": "Li Zhong et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What decides whether the reviewer model helps?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-48",
            "claim": "A second model reviewing generated code helps only in some pairings: a reviewer from another model family was not significantly better than the same model in a fresh session, and a weaker reviewer lowered a stronger model's pass rate",
            "grade": "moderate",
            "boundary": "900 review sessions with three 2026 reviewer models from two developers in [65], and Claude and Codex on 116 LiveCodeBench tasks in 2026 in [66]. Reviewer capability and model family are not separated",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "When Does a Second Model Help? Cross-Model Review in LLM Verification",
                    "url": "https://consensus.app/papers/details/7c2dd50cbbd6513d89512cd18764b555/?utm_source=claude_desktop",
                    "authors": "Taeui Song",
                    "year": 2026
                },
                {
                    "n": 66,
                    "title": "Cross-Model LLM Code Review: Should you use Claude to review Codex or vice versa?",
                    "url": "https://consensus.app/papers/details/60f6c7745deb5ff4a46c63097b49b332/?utm_source=claude_desktop",
                    "authors": "Zuo-Dong Xiang et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-77",
            "claim": "A second model from a different family catches what the first model missed",
            "grade": "contested",
            "boundary": "A different-family reviewer was not significantly better than a fresh same-model session in [65], though the two found partly different errors. Claude raised Codex drafts and Codex lowered Claude drafts in [66]. The reviewer's strength decides, as `-48` grades. Serves AI Reviewers",
            "role": "distractor",
            "sources": [
                {
                    "n": 65,
                    "title": "When Does a Second Model Help? Cross-Model Review in LLM Verification",
                    "url": "https://consensus.app/papers/details/7c2dd50cbbd6513d89512cd18764b555/?utm_source=claude_desktop",
                    "authors": "Taeui Song",
                    "year": 2026
                },
                {
                    "n": 66,
                    "title": "Cross-Model LLM Code Review: Should you use Claude to review Codex or vice versa?",
                    "url": "https://consensus.app/papers/details/60f6c7745deb5ff4a46c63097b49b332/?utm_source=claude_desktop",
                    "authors": "Zuo-Dong Xiang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did 80 times more tests do to them?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-08",
            "claim": "Benchmark tests overstate the correctness of LLM code: 80 times more tests cut pass rates by up to 28.9 percent and reordered the model ranking",
            "grade": "strong",
            "boundary": "26 models including GPT-4 in 2023 in [11]. [12] finds low branch coverage and mutation scores in the same benchmarks, and [13] finds property tests failing 18 to 23 percent of solutions on StarCoder and CodeLlama",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "Is Your Code Generated by ChatGPT Really Correct? Rigorous Evaluation of Large Language Models for Code Generation",
                    "url": "https://consensus.app/papers/details/4010d665ed72563797a40ab2a89696c0/?utm_source=claude_desktop",
                    "authors": "Jiawei Liu et al.",
                    "year": 2023
                },
                {
                    "n": 12,
                    "title": "Evaluating the Test Adequacy of Benchmarks for LLMs on Code Generation",
                    "url": "https://consensus.app/papers/details/e2231bf014fa55259f22adcb5eac6b2c/?utm_source=claude_desktop",
                    "authors": "Xiangyue Liu et al.",
                    "year": 2025
                },
                {
                    "n": 13,
                    "title": "From Prompts to Properties: Rethinking LLM Code Generation with Property-Based Testing",
                    "url": "https://consensus.app/papers/details/718920c6b39e5d04993803805f09b3e0/?utm_source=claude_desktop",
                    "authors": "Dibyendu Brinto Bose",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-39",
            "claim": "If AI-generated code passes its tests, it is correct",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Benchmark tests miss wrong code at scale, property tests fail solutions that unit tests pass, and tests written from faulty code agree with the fault",
            "role": "distractor",
            "sources": [
                {
                    "n": 11,
                    "title": "Is Your Code Generated by ChatGPT Really Correct? Rigorous Evaluation of Large Language Models for Code Generation",
                    "url": "https://consensus.app/papers/details/4010d665ed72563797a40ab2a89696c0/?utm_source=claude_desktop",
                    "authors": "Jiawei Liu et al.",
                    "year": 2023
                },
                {
                    "n": 13,
                    "title": "From Prompts to Properties: Rethinking LLM Code Generation with Property-Based Testing",
                    "url": "https://consensus.app/papers/details/718920c6b39e5d04993803805f09b3e0/?utm_source=claude_desktop",
                    "authors": "Dibyendu Brinto Bose",
                    "year": 2025
                },
                {
                    "n": 14,
                    "title": "Correct According to Whom? Auditing What LLM-Generated Tests Actually Check",
                    "url": "https://consensus.app/papers/details/da1d9ace89bc57f4b151aa90f2dee731/?utm_source=claude_desktop",
                    "authors": "Sarah Dagger",
                    "year": 2026
                },
                {
                    "n": 15,
                    "title": "On the risk of coding before testing: An empirical study on LLM-based test generation workflow",
                    "url": "https://consensus.app/papers/details/cb7075d56dc05da3817041e998e75762/?utm_source=claude_desktop",
                    "authors": "Michael Konstantinou et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 2023 study find this shading does?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-74",
            "claim": "Highlighting the tokens a programmer is likely to edit speeds the review of a code completion, while highlighting the tokens the model was least sure of gives no benefit",
            "grade": "moderate",
            "boundary": "A mixed-methods study with 30 programmers on a 2023 completion model, one study",
            "role": "key",
            "sources": [
                {
                    "n": 91,
                    "title": "Generation Probabilities Are Not Enough: Uncertainty Highlighting in AI Code Completions",
                    "url": "https://consensus.app/papers/details/6bd6efeeb73c5ea18e0aec1236b77a51/?utm_source=claude_desktop",
                    "authors": "Helena Vasconcelos et al.",
                    "year": 2023
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-75",
            "claim": "The model's own token probabilities show a reviewer where generated code is likely to be wrong",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. The technique was proposed and shipped, and highlighting by generation probability did no better than no highlighting. Serves Trust & Acceptance",
            "role": "distractor",
            "sources": [
                {
                    "n": 91,
                    "title": "Generation Probabilities Are Not Enough: Uncertainty Highlighting in AI Code Completions",
                    "url": "https://consensus.app/papers/details/6bd6efeeb73c5ea18e0aec1236b77a51/?utm_source=claude_desktop",
                    "authors": "Helena Vasconcelos et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did a 2024 experiment find this does?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-85",
            "claim": "Showing people an AI's weaknesses early, by having them debug it first, lowered their reliance across the board instead of calibrating it",
            "grade": "moderate",
            "boundary": "234 participants on a non-code prediction task in 2024, one study",
            "role": "key",
            "sources": [
                {
                    "n": 110,
                    "title": "To Err Is AI! Debugging as an Intervention to Facilitate Appropriate Reliance on AI Systems",
                    "url": "https://consensus.app/papers/details/de1bb8d91e5d527797ad2c3382d3f9f2/?utm_source=claude_desktop",
                    "authors": "Gaole He et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did a 2025 eye-tracking study find?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-16",
            "claim": "Programmers give model-generated code less visual attention than human code, and about half of inline suggestions are never looked at",
            "grade": "moderate",
            "boundary": "Eye tracking on Copilot with 21 participants in 2022 in [25], and on 33 professional and student developers with an inline suggestion tool in a study published in 2026 in [26]. Two designs, one direction",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "How Readable is Model-generated Code? Examining Readability and Visual Inspection of GitHub Copilot",
                    "url": "https://consensus.app/papers/details/e134a5c9e1c65269bbc1569b4c6c42e1/?utm_source=claude_desktop",
                    "authors": "Naser S. Al Madi",
                    "year": 2022
                },
                {
                    "n": 26,
                    "title": "An Eye for AI: Eye-Tracking the Micro-Interruptions of GenAI Code Suggestions",
                    "url": "https://consensus.app/papers/details/84966fe3e6945b1fb415fd77648e48a7/?utm_source=claude_desktop",
                    "authors": "Tarek Alakmeh et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-41",
            "claim": "Developers read AI-generated code carefully before accepting it",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by eye tracking in two generations of tools: less attention to model code, and half of the suggestions never looked at",
            "role": "distractor",
            "sources": [
                {
                    "n": 25,
                    "title": "How Readable is Model-generated Code? Examining Readability and Visual Inspection of GitHub Copilot",
                    "url": "https://consensus.app/papers/details/e134a5c9e1c65269bbc1569b4c6c42e1/?utm_source=claude_desktop",
                    "authors": "Naser S. Al Madi",
                    "year": 2022
                },
                {
                    "n": 26,
                    "title": "An Eye for AI: Eye-Tracking the Micro-Interruptions of GenAI Code Suggestions",
                    "url": "https://consensus.app/papers/details/84966fe3e6945b1fb415fd77648e48a7/?utm_source=claude_desktop",
                    "authors": "Tarek Alakmeh et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 2026 benchmark find?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-114",
            "claim": "AI reviewers find a minority of the issues that human reviewers flag: eight frontier models found 15 to 31 percent on real pull requests, and adding more repository context made them worse",
            "grade": "moderate",
            "boundary": "350 annotated pull requests and eight frontier models in 2026 in [154], and 1,000 verified pull requests where mainstream review tools and LLMs underperformed in 2025 in [155]",
            "role": "key",
            "sources": [
                {
                    "n": 154,
                    "title": "SWE-PRBench: Benchmarking AI Code Review Quality Against Pull Request Feedback",
                    "url": "https://consensus.app/papers/details/8b3f6cfa5fff5a7f85705d589e2cb551/?utm_source=claude_desktop",
                    "authors": "Deepak Kumar",
                    "year": 2026
                },
                {
                    "n": 155,
                    "title": "SWR-Bench: Assessing LLM Performance in Real-World Code Review Comment Generation",
                    "url": "https://consensus.app/papers/details/19f5736ddd5955c394526ab917b7184e/?utm_source=claude_desktop",
                    "authors": "Zheng-Ran Zeng et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-46",
            "claim": "Code review agents can handle most pull requests without human involvement",
            "grade": "folklore",
            "boundary": "An industry claim of 80 percent, quoted in [48] and contradicted there by a 23-point lower merge rate and low-signal feedback. [46] finds AI suggestions adopted less and wrong more often than human ones",
            "role": "distractor",
            "sources": [
                {
                    "n": 46,
                    "title": "Human-AI Synergy in Agentic Code Review",
                    "url": "https://consensus.app/papers/details/72bec0f3dd0d5b31ad37bbebb81739ee/?utm_source=claude_desktop",
                    "authors": "Su-Zhen Zhong et al.",
                    "year": 2026
                },
                {
                    "n": 48,
                    "title": "From Industry Claims to Empirical Reality: An Empirical Study of Code Review Agents in Pull Requests",
                    "url": "https://consensus.app/papers/details/266cd832fc69555683dfb09fc87e42d3/?utm_source=claude_desktop",
                    "authors": "Kowshik Chowdhury et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 2026 study associate with that?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-102",
            "claim": "Projects that review less pay more maintenance on agent code later: each 10-point rise in a project's no-review rate went with about 6 percent more agent maintenance burden",
            "grade": "moderate",
            "boundary": "182 repositories tracked after merge in 2026, 2025 agents, one study, association only",
            "role": "key",
            "sources": [
                {
                    "n": 135,
                    "title": "Do These Violent Delights Have Violent Ends? Measuring the Post-Merge Fate of Agentic Code",
                    "url": "https://consensus.app/papers/details/1cb432be23e352fa8522f59fa1a1774a/?utm_source=claude_desktop",
                    "authors": "Chun Xia et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 2026 study find about such merged fixes?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-91",
            "claim": "On real performance work, LLM optimizations are volatile and lag human developers, because the models struggle to find the hotspot, and merged agent performance fixes often did not deliver",
            "grade": "moderate",
            "boundary": "65 performance tasks from open-source Java projects with JMH benchmarks in 2025 in [120], and re-executed agent performance fixes in 2026 in [56]",
            "role": "key",
            "sources": [
                {
                    "n": 56,
                    "title": "Merged, Not Measured: An Empirical Study of Performance Issues Fixed by Coding Agents",
                    "url": "https://consensus.app/papers/details/9a571a92be545a16a34224ca1a573132/?utm_source=claude_desktop",
                    "authors": "Zhen-Yu Qi et al.",
                    "year": 2026
                },
                {
                    "n": 120,
                    "title": "Do AI Models Dream of Faster Code? An Empirical Study on LLM-Proposed Performance Improvements in Real-World Software",
                    "url": "https://consensus.app/papers/details/8baab2fdc946599fbf14f86d9065559a/?utm_source=claude_desktop",
                    "authors": "Lirong Yi et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did a 2026 study find behind that speed?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-59",
            "claim": "AI-co-authored pull requests merge faster and with less feedback than human ones, and about 80 percent of those from contributors with no prior ownership merge without explicit review",
            "grade": "moderate",
            "boundary": "AIDev extended with code ownership in [80], consistent with [49], 2025 agents",
            "role": "key",
            "sources": [
                {
                    "n": 49,
                    "title": "These Aren't the Reviews You're Looking For How Humans Review AI-Generated Pull Requests",
                    "url": "https://consensus.app/papers/details/49dceaa4b73b5cbd85c0c8f4478cfb23/?utm_source=claude_desktop",
                    "authors": "Kacper Duma et al.",
                    "year": 2026
                },
                {
                    "n": 80,
                    "title": "On Autopilot? An Empirical Study of Human–AI Teaming and Review Practices in Open Source",
                    "url": "https://consensus.app/papers/details/45f84a8e467a549e887719284fba374d/?utm_source=claude_desktop",
                    "authors": "Haoyu Gao et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-78",
            "claim": "A tidy, plausible AI-generated change needs less review",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Agent pull requests carried more redundancy while reviewers reacted more positively, and repeat reviewers approved more and commented less while the pull requests did not get easier. Serves Human Review",
            "role": "distractor",
            "sources": [
                {
                    "n": 10,
                    "title": "More Code, Less Reuse: Investigation on Code Quality and Reviewer Sentiment towards AI-generated Pull Requests",
                    "url": "https://consensus.app/papers/details/78689d2069d658c084912ec2dc0024ec/?utm_source=claude_desktop",
                    "authors": "Hao Huang et al.",
                    "year": 2026
                },
                {
                    "n": 79,
                    "title": "Habituation at the Gate: Rising Approval and Declining Scrutiny in Human Review of AI Agent Code",
                    "url": "https://consensus.app/papers/details/78f883481e46588492f7719b59914ff4/?utm_source=claude_desktop",
                    "authors": "Hao-Ran Yu et al.",
                    "year": 2026
                },
                {
                    "n": 80,
                    "title": "On Autopilot? An Empirical Study of Human–AI Teaming and Review Practices in Open Source",
                    "url": "https://consensus.app/papers/details/45f84a8e467a549e887719284fba374d/?utm_source=claude_desktop",
                    "authors": "Haoyu Gao et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 2026 study link description style to?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-117",
            "claim": "How an agent writes its pull request description is associated with how reviewers engage, how fast they respond and whether the pull request merges",
            "grade": "moderate",
            "boundary": "AIDev pull requests from five 2025 agents in [157], and the description-to-diff inconsistency study in [126]",
            "role": "key",
            "sources": [
                {
                    "n": 126,
                    "title": "Analyzing Message-Code Inconsistency in AI Coding Agent-Authored Pull Requests",
                    "url": "https://consensus.app/papers/details/2e0f5c13aa0a52f389a7d329c85e0a2e/?utm_source=claude_desktop",
                    "authors": "Jing-Zhi Gong et al.",
                    "year": 2026
                },
                {
                    "n": 157,
                    "title": "How AI Coding Agents Communicate: A Study of Pull Request Characteristics and Human Review Responses",
                    "url": "https://consensus.app/papers/details/811ca00aeb735ffb92674ce93355fcad/?utm_source=claude_desktop",
                    "authors": "Kanetaka Watanabe et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 2026 study link to skipping review?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-102",
            "claim": "Projects that review less pay more maintenance on agent code later: each 10-point rise in a project's no-review rate went with about 6 percent more agent maintenance burden",
            "grade": "moderate",
            "boundary": "182 repositories tracked after merge in 2026, 2025 agents, one study, association only",
            "role": "key",
            "sources": [
                {
                    "n": 135,
                    "title": "Do These Violent Delights Have Violent Ends? Measuring the Post-Merge Fate of Agentic Code",
                    "url": "https://consensus.app/papers/details/1cb432be23e352fa8522f59fa1a1774a/?utm_source=claude_desktop",
                    "authors": "Chun Xia et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-78",
            "claim": "A tidy, plausible AI-generated change needs less review",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Agent pull requests carried more redundancy while reviewers reacted more positively, and repeat reviewers approved more and commented less while the pull requests did not get easier. Serves Human Review",
            "role": "distractor",
            "sources": [
                {
                    "n": 10,
                    "title": "More Code, Less Reuse: Investigation on Code Quality and Reviewer Sentiment towards AI-generated Pull Requests",
                    "url": "https://consensus.app/papers/details/78689d2069d658c084912ec2dc0024ec/?utm_source=claude_desktop",
                    "authors": "Hao Huang et al.",
                    "year": 2026
                },
                {
                    "n": 79,
                    "title": "Habituation at the Gate: Rising Approval and Declining Scrutiny in Human Review of AI Agent Code",
                    "url": "https://consensus.app/papers/details/78f883481e46588492f7719b59914ff4/?utm_source=claude_desktop",
                    "authors": "Hao-Ran Yu et al.",
                    "year": 2026
                },
                {
                    "n": 80,
                    "title": "On Autopilot? An Empirical Study of Human–AI Teaming and Review Practices in Open Source",
                    "url": "https://consensus.app/papers/details/45f84a8e467a549e887719284fba374d/?utm_source=claude_desktop",
                    "authors": "Haoyu Gao et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a 216,300-test study blame most?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-71",
            "claim": "LLM-generated test suites often fail to compile because the model invents symbols, APIs and dependencies, at up to 86 percent of class-level suites, and suites that pass still carry wrong assertions and test smells",
            "grade": "moderate",
            "boundary": "GPT-3.5, GPT-4, Mistral 7B and Mixtral 8x7B on 216,300 tests in [100], and ChatGPT in 2024, where most execution failures came from incorrect assertions, in [101]",
            "role": "key",
            "sources": [
                {
                    "n": 100,
                    "title": "Prompt engineering in LLMs for automated unit test generation: A large-scale study",
                    "url": "https://consensus.app/papers/details/a6f9757d6cec5181a3cbcae56d0354c8/?utm_source=claude_desktop",
                    "authors": "Wendkûuni C. Ouédraogo et al.",
                    "year": 2026
                },
                {
                    "n": 101,
                    "title": "Evaluating and Improving ChatGPT for Unit Test Generation",
                    "url": "https://consensus.app/papers/details/5224ccc30a2458b3966b88f519330d29/?utm_source=claude_desktop",
                    "authors": "Zhi-Qiang Yuan et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did a 385-person experiment find for acceptance?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-18",
            "claim": "Labelling a suggested revision as AI-generated rather than human-written did not change how often reviewers accepted it",
            "grade": "moderate",
            "boundary": "The same 385-participant experiment as `-17`. The label was varied with correctness held fixed",
            "role": "key",
            "sources": [
                {
                    "n": 27,
                    "title": "The Effect of Complexity and Provenance on Code Review Decisions: Evidence from a Controlled Experiment",
                    "url": "https://consensus.app/papers/details/de38bd7fac6b503da30eb6185c0d7d95/?utm_source=claude_desktop",
                    "authors": "Neha Singh et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-42",
            "claim": "Reviewers scrutinize code harder once they know that it is AI-generated",
            "grade": "contested",
            "boundary": "Regraded from folklore in pass 6. The provenance label had no effect on acceptance in [27], reviewers were more positive toward agent pull requests in [10], and model code drew less visual attention in [25]. Yet awareness raised search and performance in [122], and the label raised fixation time without raising thoroughness in [123]. The outcome measured decides. Serves Human Review",
            "role": "distractor",
            "sources": [
                {
                    "n": 10,
                    "title": "More Code, Less Reuse: Investigation on Code Quality and Reviewer Sentiment towards AI-generated Pull Requests",
                    "url": "https://consensus.app/papers/details/78689d2069d658c084912ec2dc0024ec/?utm_source=claude_desktop",
                    "authors": "Hao Huang et al.",
                    "year": 2026
                },
                {
                    "n": 25,
                    "title": "How Readable is Model-generated Code? Examining Readability and Visual Inspection of GitHub Copilot",
                    "url": "https://consensus.app/papers/details/e134a5c9e1c65269bbc1569b4c6c42e1/?utm_source=claude_desktop",
                    "authors": "Naser S. Al Madi",
                    "year": 2022
                },
                {
                    "n": 27,
                    "title": "The Effect of Complexity and Provenance on Code Review Decisions: Evidence from a Controlled Experiment",
                    "url": "https://consensus.app/papers/details/de38bd7fac6b503da30eb6185c0d7d95/?utm_source=claude_desktop",
                    "authors": "Neha Singh et al.",
                    "year": 2026
                },
                {
                    "n": 122,
                    "title": "A Study on Developer Behaviors for Validating and Repairing LLM-Generated Code Using Eye Tracking and IDE Actions",
                    "url": "https://consensus.app/papers/details/f6cfc3e3c7de556e961b8a0fcb9dcfae/?utm_source=claude_desktop",
                    "authors": "Ningzhi Tang et al.",
                    "year": 2024
                },
                {
                    "n": 123,
                    "title": "Same Scrutiny, More Time: Eye Tracking Insights into Reviewing LLM-Labelled Code",
                    "url": "https://consensus.app/papers/details/6b16c9169c1c5925b222de223b3f5a49/?utm_source=claude_desktop",
                    "authors": "Ranim Khojah et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a Codex study find against that?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-04",
            "claim": "Codex produced known single-statement bugs verbatim about twice as often as the known correct statement",
            "grade": "moderate",
            "boundary": "Codex and similar 2022 models on the ManySStuBs4J corpus of Java one-line bugs. It shows that a model can reproduce a familiar wrong line, not a rate for current tools",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "Large Language Models and Simple, Stupid Bugs",
                    "url": "https://consensus.app/papers/details/0da32abfd7d458fa86022b7c5d54790d/?utm_source=claude_desktop",
                    "authors": "Kevin Jesse et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did a Codex study suggest about such familiar lines?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-04",
            "claim": "Codex produced known single-statement bugs verbatim about twice as often as the known correct statement",
            "grade": "moderate",
            "boundary": "Codex and similar 2022 models on the ManySStuBs4J corpus of Java one-line bugs. It shows that a model can reproduce a familiar wrong line, not a rate for current tools",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "Large Language Models and Simple, Stupid Bugs",
                    "url": "https://consensus.app/papers/details/0da32abfd7d458fa86022b7c5d54790d/?utm_source=claude_desktop",
                    "authors": "Kevin Jesse et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did a controlled experiment find for acceptance?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-18",
            "claim": "Labelling a suggested revision as AI-generated rather than human-written did not change how often reviewers accepted it",
            "grade": "moderate",
            "boundary": "The same 385-participant experiment as `-17`. The label was varied with correctness held fixed",
            "role": "key",
            "sources": [
                {
                    "n": 27,
                    "title": "The Effect of Complexity and Provenance on Code Review Decisions: Evidence from a Controlled Experiment",
                    "url": "https://consensus.app/papers/details/de38bd7fac6b503da30eb6185c0d7d95/?utm_source=claude_desktop",
                    "authors": "Neha Singh et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-42",
            "claim": "Reviewers scrutinize code harder once they know that it is AI-generated",
            "grade": "contested",
            "boundary": "Regraded from folklore in pass 6. The provenance label had no effect on acceptance in [27], reviewers were more positive toward agent pull requests in [10], and model code drew less visual attention in [25]. Yet awareness raised search and performance in [122], and the label raised fixation time without raising thoroughness in [123]. The outcome measured decides. Serves Human Review",
            "role": "distractor",
            "sources": [
                {
                    "n": 10,
                    "title": "More Code, Less Reuse: Investigation on Code Quality and Reviewer Sentiment towards AI-generated Pull Requests",
                    "url": "https://consensus.app/papers/details/78689d2069d658c084912ec2dc0024ec/?utm_source=claude_desktop",
                    "authors": "Hao Huang et al.",
                    "year": 2026
                },
                {
                    "n": 25,
                    "title": "How Readable is Model-generated Code? Examining Readability and Visual Inspection of GitHub Copilot",
                    "url": "https://consensus.app/papers/details/e134a5c9e1c65269bbc1569b4c6c42e1/?utm_source=claude_desktop",
                    "authors": "Naser S. Al Madi",
                    "year": 2022
                },
                {
                    "n": 27,
                    "title": "The Effect of Complexity and Provenance on Code Review Decisions: Evidence from a Controlled Experiment",
                    "url": "https://consensus.app/papers/details/de38bd7fac6b503da30eb6185c0d7d95/?utm_source=claude_desktop",
                    "authors": "Neha Singh et al.",
                    "year": 2026
                },
                {
                    "n": 122,
                    "title": "A Study on Developer Behaviors for Validating and Repairing LLM-Generated Code Using Eye Tracking and IDE Actions",
                    "url": "https://consensus.app/papers/details/f6cfc3e3c7de556e961b8a0fcb9dcfae/?utm_source=claude_desktop",
                    "authors": "Ningzhi Tang et al.",
                    "year": 2024
                },
                {
                    "n": 123,
                    "title": "Same Scrutiny, More Time: Eye Tracking Insights into Reviewing LLM-Labelled Code",
                    "url": "https://consensus.app/papers/details/6b16c9169c1c5925b222de223b3f5a49/?utm_source=claude_desktop",
                    "authors": "Ranim Khojah et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a controlled experiment find for high-severity issues?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-15",
            "claim": "Starting from an LLM review anchors human reviewers on the flagged locations: they found more low-severity issues, no more high-severity ones, saved no time and gained no confidence",
            "grade": "moderate",
            "boundary": "A controlled experiment with 29 professional developers and over 50 hours of recorded reviews, with an LLM reviewer of 2024 L3: a field experiment with RAG-based upfront reviews in [64] found the preference for the AI-led review varied with codebase familiarity and review risk. No study returned an agent-era reviewer that reads the whole repository, so the anchoring finding stands for 2024 LLM reviewers.",
            "role": "key",
            "sources": [
                {
                    "n": 24,
                    "title": "Deep Learning-based Code Reviews: A Paradigm Shift or a Double-Edged Sword?",
                    "url": "https://consensus.app/papers/details/b561c8db574750a5a722f6e5a728eba8/?utm_source=claude_desktop",
                    "authors": "Rosalia Tufano et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-45",
            "claim": "An AI code reviewer raises review quality",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Reviewers found no more high-severity issues, faster agent-era reviews did not improve quality, and agent-only review carried mostly low-signal comments",
            "role": "distractor",
            "sources": [
                {
                    "n": 24,
                    "title": "Deep Learning-based Code Reviews: A Paradigm Shift or a Double-Edged Sword?",
                    "url": "https://consensus.app/papers/details/b561c8db574750a5a722f6e5a728eba8/?utm_source=claude_desktop",
                    "authors": "Rosalia Tufano et al.",
                    "year": 2024
                },
                {
                    "n": 45,
                    "title": "From Human-Centric to Agentic Code Review: The Impact of Different Generations of Generative AI Technology on Review Quality",
                    "url": "https://consensus.app/papers/details/0c5713cf5098570090acf403fd262bc3/?utm_source=claude_desktop",
                    "authors": "Su-Zhen Zhong et al.",
                    "year": 2026
                },
                {
                    "n": 48,
                    "title": "From Industry Claims to Empirical Reality: An Empirical Study of Code Review Agents in Pull Requests",
                    "url": "https://consensus.app/papers/details/266cd832fc69555683dfb09fc87e42d3/?utm_source=claude_desktop",
                    "authors": "Kowshik Chowdhury et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a critical review warn about that?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-21",
            "claim": "Acceptance of an AI suggestion is a poor measure of its quality or of trust: when acceptance was used as the reward for showing suggestions, suggestion quality fell",
            "grade": "moderate",
            "boundary": "Copilot telemetry from 535 programmers in 2023 in [33], a critical review of trust research in [32], and 645 ChatGPT snippets whose integration followed contextual fit rather than correctness in [34]",
            "role": "key",
            "sources": [
                {
                    "n": 32,
                    "title": "On the Need to Rethink Trust in AI Assistants for Software Development: A Critical Review",
                    "url": "https://consensus.app/papers/details/46689a09c12c5ef283e143e5bd50e7ef/?utm_source=claude_desktop",
                    "authors": "Sebastian Baltes et al.",
                    "year": 2025
                },
                {
                    "n": 33,
                    "title": "When to Show a Suggestion? Integrating Human Feedback in AI-Assisted Programming",
                    "url": "https://consensus.app/papers/details/8228feabbfe75a21b2b6e96314041b33/?utm_source=claude_desktop",
                    "authors": "Hussein Mozannar et al.",
                    "year": 2023
                },
                {
                    "n": 34,
                    "title": "PatchTrack: A comprehensive analysis of ChatGPT’s influence on pull request outcomes",
                    "url": "https://consensus.app/papers/details/3707ff3439af551eadb753de1afa66ac/?utm_source=claude_desktop",
                    "authors": "Daniel Ogenrwot et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-44",
            "claim": "A high acceptance rate shows that AI suggestions are good",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Acceptance is not a trust or quality measure, and optimizing for it lowered quality",
            "role": "distractor",
            "sources": [
                {
                    "n": 32,
                    "title": "On the Need to Rethink Trust in AI Assistants for Software Development: A Critical Review",
                    "url": "https://consensus.app/papers/details/46689a09c12c5ef283e143e5bd50e7ef/?utm_source=claude_desktop",
                    "authors": "Sebastian Baltes et al.",
                    "year": 2025
                },
                {
                    "n": 33,
                    "title": "When to Show a Suggestion? Integrating Human Feedback in AI-Assisted Programming",
                    "url": "https://consensus.app/papers/details/8228feabbfe75a21b2b6e96314041b33/?utm_source=claude_desktop",
                    "authors": "Hussein Mozannar et al.",
                    "year": 2023
                },
                {
                    "n": 34,
                    "title": "PatchTrack: A comprehensive analysis of ChatGPT’s influence on pull request outcomes",
                    "url": "https://consensus.app/papers/details/3707ff3439af551eadb753de1afa66ac/?utm_source=claude_desktop",
                    "authors": "Daniel Ogenrwot et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a Meta trial find for review time?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-61",
            "claim": "Showing AI-suggested fixes to reviewers slowed reviews by over 5 percent in a randomized safety trial, and showing them only to authors removed the slowdown",
            "grade": "moderate",
            "boundary": "One randomized trial at Meta in 2025 with fine-tuned Llama models. Who sees the AI output decides its cost",
            "role": "key",
            "sources": [
                {
                    "n": 83,
                    "title": "AI-Assisted Fixes to Code Review Comments at Scale",
                    "url": "https://consensus.app/papers/details/96d70531cafe57b88a5eea9384dc1741/?utm_source=claude_desktop",
                    "authors": "C. Maddila et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did a mining study warn about such counts?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-32",
            "claim": "Most AI-generated pull requests receive no human review, and the reviews they do receive are dominated by AI agents",
            "grade": "moderate",
            "boundary": "Three analyses in [49], [50] and [51], all on the AIDev dataset of 2024-25 agents, so not independent samples. [50] finds 75.8 percent without a recorded human review L3: [80] confirms the pattern on AIDev with code ownership added, and [81] saw automated review overtake human review in one enterprise.",
            "role": "key",
            "sources": [
                {
                    "n": 49,
                    "title": "These Aren't the Reviews You're Looking For How Humans Review AI-Generated Pull Requests",
                    "url": "https://consensus.app/papers/details/49dceaa4b73b5cbd85c0c8f4478cfb23/?utm_source=claude_desktop",
                    "authors": "Kacper Duma et al.",
                    "year": 2026
                },
                {
                    "n": 50,
                    "title": "AI Coding Agents on GitHub: Repository Popularity as a Hidden Confounder in the Acceptance of 2.4 Million Agent-Authored Pull Requests",
                    "url": "https://consensus.app/papers/details/ffed8d03dcb153088b542c02483da239/?utm_source=claude_desktop",
                    "authors": "Perseus Bhavnagri",
                    "year": 2026
                },
                {
                    "n": 51,
                    "title": "Coding Agents in the Wild: Failure Modes and Rejection Patterns of AI-Generated Pull Requests",
                    "url": "https://consensus.app/papers/details/51f4b4122313536d83592f207d004050/?utm_source=claude_desktop",
                    "authors": "M. Hindi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a randomized trial at Meta find for reviewers?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-61",
            "claim": "Showing AI-suggested fixes to reviewers slowed reviews by over 5 percent in a randomized safety trial, and showing them only to authors removed the slowdown",
            "grade": "moderate",
            "boundary": "One randomized trial at Meta in 2025 with fine-tuned Llama models. Who sees the AI output decides its cost",
            "role": "key",
            "sources": [
                {
                    "n": 83,
                    "title": "AI-Assisted Fixes to Code Review Comments at Scale",
                    "url": "https://consensus.app/papers/details/96d70531cafe57b88a5eea9384dc1741/?utm_source=claude_desktop",
                    "authors": "C. Maddila et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did a study link fast accepting to?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-108",
            "claim": "Fast acceptance goes with less critical engagement: students who accepted completions more often did worse on attention checks, and longer dwell time went with better",
            "grade": "moderate",
            "boundary": "Students with a logged completion tool in 2026, one study, association only",
            "role": "key",
            "sources": [
                {
                    "n": 145,
                    "title": "To Tab or Not to Tab: Measuring Critical Engagement in AI Code Completion Tools Using Behavioral Signals and Attention Checks",
                    "url": "https://consensus.app/papers/details/9ae1a3935f785302a0de8dcff1e40a36/?utm_source=claude_desktop",
                    "authors": "J. Hutchison et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a study say best explained it?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-58",
            "claim": "Repeat reviewers approve agent pull requests more often and leave fewer inline comments as they gain experience with them, while the pull requests do not get smaller",
            "grade": "moderate",
            "boundary": "400 reviewers and 11,429 reviews over seven months in AIDev, 2025 agents, one within-reviewer preprint. Approval rose from 30.1 to 36.8 percent while human pull request approval fell",
            "role": "key",
            "sources": [
                {
                    "n": 79,
                    "title": "Habituation at the Gate: Rising Approval and Declining Scrutiny in Human Review of AI Agent Code",
                    "url": "https://consensus.app/papers/details/78f883481e46588492f7719b59914ff4/?utm_source=claude_desktop",
                    "authors": "Hao-Ran Yu et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-79",
            "claim": "Reviewers calibrate their trust in agent pull requests as their experience with them grows",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Rising approval, fewer inline comments and longer queue times fit habituation under workload better than calibration. Serves Human Review",
            "role": "distractor",
            "sources": [
                {
                    "n": 79,
                    "title": "Habituation at the Gate: Rising Approval and Declining Scrutiny in Human Review of AI Agent Code",
                    "url": "https://consensus.app/papers/details/78f883481e46588492f7719b59914ff4/?utm_source=claude_desktop",
                    "authors": "Hao-Ran Yu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a wrong summary do to bug detection?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-109",
            "claim": "An incorrect AI summary of code substantially worsens a developer's bug detection, even though correct summaries help with summarizing",
            "grade": "moderate",
            "boundary": "A controlled study with 47 participants on GitHub code in 2026, one study. Consistent with `-76` and `-20`",
            "role": "key",
            "sources": [
                {
                    "n": 146,
                    "title": "Sweat the Details: Exercise Breaks and AI Assistance in Code Summarization",
                    "url": "https://consensus.app/papers/details/2b98b5e1db2c5decbf734fe374909279/?utm_source=claude_desktop",
                    "authors": "Amy Wei et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did adding that request do?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-13",
            "claim": "LLMs asked whether code meets a natural-language requirement often misclassify correct code as defective, and prompts that require an explanation and a fix raise the misjudgment rate",
            "grade": "moderate",
            "boundary": "Widely used benchmarks and several 2025 models, one study",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "Are LLMs reliable code reviewers? systematic overcorrection in requirement conformance judgement",
                    "url": "https://consensus.app/papers/details/6579a711dddd547cb2961d22f08acd5b/?utm_source=claude_desktop",
                    "authors": "Haolin Jin et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did adopted AI suggestions add compared with human ones?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-29",
            "claim": "Suggestions from AI reviewers are adopted at a significantly lower rate than human reviewers' suggestions, over half of the unadopted ones are incorrect or fixed another way, and adopted ones add more complexity and size",
            "grade": "moderate",
            "boundary": "278,790 review conversations across 300 projects in [46]. Incorrect suggestions are also the leading reason that agent comments stay unresolved in [43], 2025 agents",
            "role": "key",
            "sources": [
                {
                    "n": 43,
                    "title": "\"Go Home Copilot, You're Drunk\": Understanding Developer Responses to Agent-Generated Code Review Comments",
                    "url": "https://consensus.app/papers/details/72a6dedc3c345f2cbf86171257a5460a/?utm_source=claude_desktop",
                    "authors": "Shamse Tasnim Cynthia et al.",
                    "year": 2026
                },
                {
                    "n": 46,
                    "title": "Human-AI Synergy in Agentic Code Review",
                    "url": "https://consensus.app/papers/details/72bec0f3dd0d5b31ad37bbebb81739ee/?utm_source=claude_desktop",
                    "authors": "Su-Zhen Zhong et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-46",
            "claim": "Code review agents can handle most pull requests without human involvement",
            "grade": "folklore",
            "boundary": "An industry claim of 80 percent, quoted in [48] and contradicted there by a 23-point lower merge rate and low-signal feedback. [46] finds AI suggestions adopted less and wrong more often than human ones",
            "role": "distractor",
            "sources": [
                {
                    "n": 46,
                    "title": "Human-AI Synergy in Agentic Code Review",
                    "url": "https://consensus.app/papers/details/72bec0f3dd0d5b31ad37bbebb81739ee/?utm_source=claude_desktop",
                    "authors": "Su-Zhen Zhong et al.",
                    "year": 2026
                },
                {
                    "n": 48,
                    "title": "From Industry Claims to Empirical Reality: An Empirical Study of Code Review Agents in Pull Requests",
                    "url": "https://consensus.app/papers/details/266cd832fc69555683dfb09fc87e42d3/?utm_source=claude_desktop",
                    "authors": "Kowshik Chowdhury et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did an experiment find for acceptance rates?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-18",
            "claim": "Labelling a suggested revision as AI-generated rather than human-written did not change how often reviewers accepted it",
            "grade": "moderate",
            "boundary": "The same 385-participant experiment as `-17`. The label was varied with correctness held fixed",
            "role": "key",
            "sources": [
                {
                    "n": 27,
                    "title": "The Effect of Complexity and Provenance on Code Review Decisions: Evidence from a Controlled Experiment",
                    "url": "https://consensus.app/papers/details/de38bd7fac6b503da30eb6185c0d7d95/?utm_source=claude_desktop",
                    "authors": "Neha Singh et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-42",
            "claim": "Reviewers scrutinize code harder once they know that it is AI-generated",
            "grade": "contested",
            "boundary": "Regraded from folklore in pass 6. The provenance label had no effect on acceptance in [27], reviewers were more positive toward agent pull requests in [10], and model code drew less visual attention in [25]. Yet awareness raised search and performance in [122], and the label raised fixation time without raising thoroughness in [123]. The outcome measured decides. Serves Human Review",
            "role": "distractor",
            "sources": [
                {
                    "n": 10,
                    "title": "More Code, Less Reuse: Investigation on Code Quality and Reviewer Sentiment towards AI-generated Pull Requests",
                    "url": "https://consensus.app/papers/details/78689d2069d658c084912ec2dc0024ec/?utm_source=claude_desktop",
                    "authors": "Hao Huang et al.",
                    "year": 2026
                },
                {
                    "n": 25,
                    "title": "How Readable is Model-generated Code? Examining Readability and Visual Inspection of GitHub Copilot",
                    "url": "https://consensus.app/papers/details/e134a5c9e1c65269bbc1569b4c6c42e1/?utm_source=claude_desktop",
                    "authors": "Naser S. Al Madi",
                    "year": 2022
                },
                {
                    "n": 27,
                    "title": "The Effect of Complexity and Provenance on Code Review Decisions: Evidence from a Controlled Experiment",
                    "url": "https://consensus.app/papers/details/de38bd7fac6b503da30eb6185c0d7d95/?utm_source=claude_desktop",
                    "authors": "Neha Singh et al.",
                    "year": 2026
                },
                {
                    "n": 122,
                    "title": "A Study on Developer Behaviors for Validating and Repairing LLM-Generated Code Using Eye Tracking and IDE Actions",
                    "url": "https://consensus.app/papers/details/f6cfc3e3c7de556e961b8a0fcb9dcfae/?utm_source=claude_desktop",
                    "authors": "Ningzhi Tang et al.",
                    "year": 2024
                },
                {
                    "n": 123,
                    "title": "Same Scrutiny, More Time: Eye Tracking Insights into Reviewing LLM-Labelled Code",
                    "url": "https://consensus.app/papers/details/6b16c9169c1c5925b222de223b3f5a49/?utm_source=claude_desktop",
                    "authors": "Ranim Khojah et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did analyses of the AIDev dataset find?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-32",
            "claim": "Most AI-generated pull requests receive no human review, and the reviews they do receive are dominated by AI agents",
            "grade": "moderate",
            "boundary": "Three analyses in [49], [50] and [51], all on the AIDev dataset of 2024-25 agents, so not independent samples. [50] finds 75.8 percent without a recorded human review L3: [80] confirms the pattern on AIDev with code ownership added, and [81] saw automated review overtake human review in one enterprise.",
            "role": "key",
            "sources": [
                {
                    "n": 49,
                    "title": "These Aren't the Reviews You're Looking For How Humans Review AI-Generated Pull Requests",
                    "url": "https://consensus.app/papers/details/49dceaa4b73b5cbd85c0c8f4478cfb23/?utm_source=claude_desktop",
                    "authors": "Kacper Duma et al.",
                    "year": 2026
                },
                {
                    "n": 50,
                    "title": "AI Coding Agents on GitHub: Repository Popularity as a Hidden Confounder in the Acceptance of 2.4 Million Agent-Authored Pull Requests",
                    "url": "https://consensus.app/papers/details/ffed8d03dcb153088b542c02483da239/?utm_source=claude_desktop",
                    "authors": "Perseus Bhavnagri",
                    "year": 2026
                },
                {
                    "n": 51,
                    "title": "Coding Agents in the Wild: Failure Modes and Rejection Patterns of AI-Generated Pull Requests",
                    "url": "https://consensus.app/papers/details/51f4b4122313536d83592f207d004050/?utm_source=claude_desktop",
                    "authors": "M. Hindi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did comments change in a 173-person experiment?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-83",
            "claim": "AI-generated comments attached to a code suggestion raise how much of the code programmers adopt, whatever their expertise",
            "grade": "moderate",
            "boundary": "173 programmers on function-level JavaScript tasks in 2025, with adoption measured by code similarity, one study",
            "role": "key",
            "sources": [
                {
                    "n": 108,
                    "title": "Do Comments and Expertise Still Matter? An Experiment on Programmers' Adoption of AI-Generated JavaScript Code",
                    "url": "https://consensus.app/papers/details/6739648fd79a5907bfa6e860a19c1b99/?utm_source=claude_desktop",
                    "authors": "Changwen Li et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did Copilot data show when acceptance drove decisions?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-21",
            "claim": "Acceptance of an AI suggestion is a poor measure of its quality or of trust: when acceptance was used as the reward for showing suggestions, suggestion quality fell",
            "grade": "moderate",
            "boundary": "Copilot telemetry from 535 programmers in 2023 in [33], a critical review of trust research in [32], and 645 ChatGPT snippets whose integration followed contextual fit rather than correctness in [34]",
            "role": "key",
            "sources": [
                {
                    "n": 32,
                    "title": "On the Need to Rethink Trust in AI Assistants for Software Development: A Critical Review",
                    "url": "https://consensus.app/papers/details/46689a09c12c5ef283e143e5bd50e7ef/?utm_source=claude_desktop",
                    "authors": "Sebastian Baltes et al.",
                    "year": 2025
                },
                {
                    "n": 33,
                    "title": "When to Show a Suggestion? Integrating Human Feedback in AI-Assisted Programming",
                    "url": "https://consensus.app/papers/details/8228feabbfe75a21b2b6e96314041b33/?utm_source=claude_desktop",
                    "authors": "Hussein Mozannar et al.",
                    "year": 2023
                },
                {
                    "n": 34,
                    "title": "PatchTrack: A comprehensive analysis of ChatGPT’s influence on pull request outcomes",
                    "url": "https://consensus.app/papers/details/3707ff3439af551eadb753de1afa66ac/?utm_source=claude_desktop",
                    "authors": "Daniel Ogenrwot et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-44",
            "claim": "A high acceptance rate shows that AI suggestions are good",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Acceptance is not a trust or quality measure, and optimizing for it lowered quality",
            "role": "distractor",
            "sources": [
                {
                    "n": 32,
                    "title": "On the Need to Rethink Trust in AI Assistants for Software Development: A Critical Review",
                    "url": "https://consensus.app/papers/details/46689a09c12c5ef283e143e5bd50e7ef/?utm_source=claude_desktop",
                    "authors": "Sebastian Baltes et al.",
                    "year": 2025
                },
                {
                    "n": 33,
                    "title": "When to Show a Suggestion? Integrating Human Feedback in AI-Assisted Programming",
                    "url": "https://consensus.app/papers/details/8228feabbfe75a21b2b6e96314041b33/?utm_source=claude_desktop",
                    "authors": "Hussein Mozannar et al.",
                    "year": 2023
                },
                {
                    "n": 34,
                    "title": "PatchTrack: A comprehensive analysis of ChatGPT’s influence on pull request outcomes",
                    "url": "https://consensus.app/papers/details/3707ff3439af551eadb753de1afa66ac/?utm_source=claude_desktop",
                    "authors": "Daniel Ogenrwot et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did denser test suites do to such rankings?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-08",
            "claim": "Benchmark tests overstate the correctness of LLM code: 80 times more tests cut pass rates by up to 28.9 percent and reordered the model ranking",
            "grade": "strong",
            "boundary": "26 models including GPT-4 in 2023 in [11]. [12] finds low branch coverage and mutation scores in the same benchmarks, and [13] finds property tests failing 18 to 23 percent of solutions on StarCoder and CodeLlama",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "Is Your Code Generated by ChatGPT Really Correct? Rigorous Evaluation of Large Language Models for Code Generation",
                    "url": "https://consensus.app/papers/details/4010d665ed72563797a40ab2a89696c0/?utm_source=claude_desktop",
                    "authors": "Jiawei Liu et al.",
                    "year": 2023
                },
                {
                    "n": 12,
                    "title": "Evaluating the Test Adequacy of Benchmarks for LLMs on Code Generation",
                    "url": "https://consensus.app/papers/details/e2231bf014fa55259f22adcb5eac6b2c/?utm_source=claude_desktop",
                    "authors": "Xiangyue Liu et al.",
                    "year": 2025
                },
                {
                    "n": 13,
                    "title": "From Prompts to Properties: Rethinking LLM Code Generation with Property-Based Testing",
                    "url": "https://consensus.app/papers/details/718920c6b39e5d04993803805f09b3e0/?utm_source=claude_desktop",
                    "authors": "Dibyendu Brinto Bose",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-39",
            "claim": "If AI-generated code passes its tests, it is correct",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Benchmark tests miss wrong code at scale, property tests fail solutions that unit tests pass, and tests written from faulty code agree with the fault",
            "role": "distractor",
            "sources": [
                {
                    "n": 11,
                    "title": "Is Your Code Generated by ChatGPT Really Correct? Rigorous Evaluation of Large Language Models for Code Generation",
                    "url": "https://consensus.app/papers/details/4010d665ed72563797a40ab2a89696c0/?utm_source=claude_desktop",
                    "authors": "Jiawei Liu et al.",
                    "year": 2023
                },
                {
                    "n": 13,
                    "title": "From Prompts to Properties: Rethinking LLM Code Generation with Property-Based Testing",
                    "url": "https://consensus.app/papers/details/718920c6b39e5d04993803805f09b3e0/?utm_source=claude_desktop",
                    "authors": "Dibyendu Brinto Bose",
                    "year": 2025
                },
                {
                    "n": 14,
                    "title": "Correct According to Whom? Auditing What LLM-Generated Tests Actually Check",
                    "url": "https://consensus.app/papers/details/da1d9ace89bc57f4b151aa90f2dee731/?utm_source=claude_desktop",
                    "authors": "Sarah Dagger",
                    "year": 2026
                },
                {
                    "n": 15,
                    "title": "On the risk of coding before testing: An empirical study on LLM-based test generation workflow",
                    "url": "https://consensus.app/papers/details/cb7075d56dc05da3817041e998e75762/?utm_source=claude_desktop",
                    "authors": "Michael Konstantinou et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did engineers report about LLM comments?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-50",
            "claim": "Engineers find LLM review feedback less emotionally costly than peer feedback, but its excess detail raises their cognitive load, and they adopt it only as far as they trust it and it has the context",
            "grade": "moderate",
            "boundary": "Interviews with 20 engineers about ChatGPT-4o reviews in two studies by the same authors in [70] and [71], 2025, so not independent. Self-report",
            "role": "key",
            "sources": [
                {
                    "n": 70,
                    "title": "Human and Machine: How Software Engineers Perceive and Engage with AI-Assisted Code Reviews Compared to Their Peers",
                    "url": "https://consensus.app/papers/details/386c4f9791895f4292bc853caa6825e7/?utm_source=claude_desktop",
                    "authors": "Adam Alami et al.",
                    "year": 2025
                },
                {
                    "n": 71,
                    "title": "Engagement in Code Review: Emotional, Behavioral, and Cognitive Dimensions in Peer vs. LLM Interactions",
                    "url": "https://consensus.app/papers/details/78b3579badea5aac980c332f58779cc2/?utm_source=claude_desktop",
                    "authors": "Adam Alami et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did experiments find about such designs?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-81",
            "claim": "Making people commit to their own judgment before they see the AI answer reduces overreliance more than an explanation does, and people rate those designs least favorably",
            "grade": "moderate",
            "boundary": "Non-code decision tasks, 199 participants in 2021 in [105] and two studies of 264 and 210 participants in 2025 in [106]. It speaks to how a review is set up, not to code specifically",
            "role": "key",
            "sources": [
                {
                    "n": 105,
                    "title": "To Trust or to Think",
                    "url": "https://consensus.app/papers/details/67a3fad12a305f21bfd17cbe33933b0a/?utm_source=claude_desktop",
                    "authors": "Maja Malaya et al.",
                    "year": 2021
                },
                {
                    "n": 106,
                    "title": "Cognitive Forcing for Better Decision-Making: Reducing Overreliance on AI Systems Through Partial Explanations",
                    "url": "https://consensus.app/papers/details/57acb4f311c95d2f854e97eeb32bc5a0/?utm_source=claude_desktop",
                    "authors": "S. de Jong et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did explanations do to judging accuracy?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-20",
            "claim": "A natural-language explanation does not make AI output easier to judge: it gave no overall accuracy benefit, and a poor explanation raised confidence while it lowered accuracy",
            "grade": "moderate",
            "boundary": "Assertions in [29], 2026. In [30], 34 participants trusted fully explained AI reviews most without agreeing with them most. [31] reviews 35 studies on explanations and automation bias",
            "role": "key",
            "sources": [
                {
                    "n": 29,
                    "title": "Programmers Are Poor and Overconfident Judges of LLM-Generated Assertions",
                    "url": "https://consensus.app/papers/details/18591069ad8055949e678e74b6d7f4d1/?utm_source=claude_desktop",
                    "authors": "Zhanna Kaufman et al.",
                    "year": 2026
                },
                {
                    "n": 30,
                    "title": "Evaluating the Impact of Explainable AI on Trust in AI-Assisted Code Review",
                    "url": "https://consensus.app/papers/details/c257fb0af1e952e484a9e2e73a637871/?utm_source=claude_desktop",
                    "authors": "Zhen-Han Gao et al.",
                    "year": 2026
                },
                {
                    "n": 31,
                    "title": "Exploring automation bias in human–AI collaboration: a review and implications for explainable AI",
                    "url": "https://consensus.app/papers/details/c15457f004325789909055df8acbdd9d/?utm_source=claude_desktop",
                    "authors": "Giuseppe Romeo et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-43",
            "claim": "An AI explanation of generated code helps a reviewer judge whether it is correct",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Explanations gave no accuracy benefit, poor ones raised confidence, and full explanations raised trust without raising agreement",
            "role": "distractor",
            "sources": [
                {
                    "n": 29,
                    "title": "Programmers Are Poor and Overconfident Judges of LLM-Generated Assertions",
                    "url": "https://consensus.app/papers/details/18591069ad8055949e678e74b6d7f4d1/?utm_source=claude_desktop",
                    "authors": "Zhanna Kaufman et al.",
                    "year": 2026
                },
                {
                    "n": 30,
                    "title": "Evaluating the Impact of Explainable AI on Trust in AI-Assisted Code Review",
                    "url": "https://consensus.app/papers/details/c257fb0af1e952e484a9e2e73a637871/?utm_source=claude_desktop",
                    "authors": "Zhen-Han Gao et al.",
                    "year": 2026
                },
                {
                    "n": 31,
                    "title": "Exploring automation bias in human–AI collaboration: a review and implications for explainable AI",
                    "url": "https://consensus.app/papers/details/c15457f004325789909055df8acbdd9d/?utm_source=claude_desktop",
                    "authors": "Giuseppe Romeo et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did eye tracking find about model-written code?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-16",
            "claim": "Programmers give model-generated code less visual attention than human code, and about half of inline suggestions are never looked at",
            "grade": "moderate",
            "boundary": "Eye tracking on Copilot with 21 participants in 2022 in [25], and on 33 professional and student developers with an inline suggestion tool in a study published in 2026 in [26]. Two designs, one direction",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "How Readable is Model-generated Code? Examining Readability and Visual Inspection of GitHub Copilot",
                    "url": "https://consensus.app/papers/details/e134a5c9e1c65269bbc1569b4c6c42e1/?utm_source=claude_desktop",
                    "authors": "Naser S. Al Madi",
                    "year": 2022
                },
                {
                    "n": 26,
                    "title": "An Eye for AI: Eye-Tracking the Micro-Interruptions of GenAI Code Suggestions",
                    "url": "https://consensus.app/papers/details/84966fe3e6945b1fb415fd77648e48a7/?utm_source=claude_desktop",
                    "authors": "Tarek Alakmeh et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-41",
            "claim": "Developers read AI-generated code carefully before accepting it",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by eye tracking in two generations of tools: less attention to model code, and half of the suggestions never looked at",
            "role": "distractor",
            "sources": [
                {
                    "n": 25,
                    "title": "How Readable is Model-generated Code? Examining Readability and Visual Inspection of GitHub Copilot",
                    "url": "https://consensus.app/papers/details/e134a5c9e1c65269bbc1569b4c6c42e1/?utm_source=claude_desktop",
                    "authors": "Naser S. Al Madi",
                    "year": 2022
                },
                {
                    "n": 26,
                    "title": "An Eye for AI: Eye-Tracking the Micro-Interruptions of GenAI Code Suggestions",
                    "url": "https://consensus.app/papers/details/84966fe3e6945b1fb415fd77648e48a7/?utm_source=claude_desktop",
                    "authors": "Tarek Alakmeh et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did eye tracking measure for viewed suggestions?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-25",
            "claim": "Most inline AI suggestions go unused: over 75 percent of the suggestions a developer looks at are discarded",
            "grade": "moderate",
            "boundary": "Eye tracking on 33 professional and student developers with an inline suggestion tool in a study published in 2026 in [26]. A survey of 410 developers in [39] reports that initial suggestions are not accepted at a high rate",
            "role": "key",
            "sources": [
                {
                    "n": 26,
                    "title": "An Eye for AI: Eye-Tracking the Micro-Interruptions of GenAI Code Suggestions",
                    "url": "https://consensus.app/papers/details/84966fe3e6945b1fb415fd77648e48a7/?utm_source=claude_desktop",
                    "authors": "Tarek Alakmeh et al.",
                    "year": 2026
                },
                {
                    "n": 39,
                    "title": "A Large-Scale Survey on the Usability of AI Programming Assistants: Successes and Challenges",
                    "url": "https://consensus.app/papers/details/64fb4f3a5e665074b57a5567e0867304/?utm_source=claude_desktop",
                    "authors": "Jenny T Liang et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did failing regenerated tests usually match?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-69",
            "claim": "Tests an LLM generates for changed code keep asserting the old behavior: under semantic-altering changes, over 99 percent of the failing new tests passed on the original program",
            "grade": "moderate",
            "boundary": "Eight models on 22,374 program variants in 2026, one study. Pass rates fell from 100 to 66 percent and branch coverage from 76 to 60 percent",
            "role": "key",
            "sources": [
                {
                    "n": 98,
                    "title": "Evaluating LLM-Based Test Generation Under Software Evolution",
                    "url": "https://consensus.app/papers/details/b6171aa6d1f159f7959a7804672d1a6b/?utm_source=claude_desktop",
                    "authors": "Sabaat Haroon et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did fast frequent acceptance go with in a study?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-108",
            "claim": "Fast acceptance goes with less critical engagement: students who accepted completions more often did worse on attention checks, and longer dwell time went with better",
            "grade": "moderate",
            "boundary": "Students with a logged completion tool in 2026, one study, association only",
            "role": "key",
            "sources": [
                {
                    "n": 145,
                    "title": "To Tab or Not to Tab: Measuring Critical Engagement in AI Code Completion Tools Using Behavioral Signals and Attention Checks",
                    "url": "https://consensus.app/papers/details/9ae1a3935f785302a0de8dcff1e40a36/?utm_source=claude_desktop",
                    "authors": "J. Hutchison et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did formal checks of passing agent patches find?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-104",
            "claim": "Verification beyond tests finds errors in generated code that its tests passed: formal verification refuted about a quarter of test-passing agent patches on real issues, and caught subtle errors in generated GPU kernels that testing missed",
            "grade": "moderate",
            "boundary": "Claude Opus 4.8 on 500 SWE-bench Verified issues in 2026 in [139], and LLM-generated CUDA kernels in 2025 in [140]",
            "role": "key",
            "sources": [
                {
                    "n": 139,
                    "title": "SWE-Proof: Can Language Models Resolve Real-World Issues with Machine-Checked Proofs?",
                    "url": "https://consensus.app/papers/details/e3ee911f6169512083d3e7481f52858b/?utm_source=claude_desktop",
                    "authors": "George Ma et al.",
                    "year": 2026
                },
                {
                    "n": 140,
                    "title": "ProofWright: Towards Agentic Formal Verification of CUDA",
                    "url": "https://consensus.app/papers/details/ad2f52e0e03e5a8492baba77ba8c8689/?utm_source=claude_desktop",
                    "authors": "Bodhisatwa Chatterjee et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-39",
            "claim": "If AI-generated code passes its tests, it is correct",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Benchmark tests miss wrong code at scale, property tests fail solutions that unit tests pass, and tests written from faulty code agree with the fault",
            "role": "distractor",
            "sources": [
                {
                    "n": 11,
                    "title": "Is Your Code Generated by ChatGPT Really Correct? Rigorous Evaluation of Large Language Models for Code Generation",
                    "url": "https://consensus.app/papers/details/4010d665ed72563797a40ab2a89696c0/?utm_source=claude_desktop",
                    "authors": "Jiawei Liu et al.",
                    "year": 2023
                },
                {
                    "n": 13,
                    "title": "From Prompts to Properties: Rethinking LLM Code Generation with Property-Based Testing",
                    "url": "https://consensus.app/papers/details/718920c6b39e5d04993803805f09b3e0/?utm_source=claude_desktop",
                    "authors": "Dibyendu Brinto Bose",
                    "year": 2025
                },
                {
                    "n": 14,
                    "title": "Correct According to Whom? Auditing What LLM-Generated Tests Actually Check",
                    "url": "https://consensus.app/papers/details/da1d9ace89bc57f4b151aa90f2dee731/?utm_source=claude_desktop",
                    "authors": "Sarah Dagger",
                    "year": 2026
                },
                {
                    "n": 15,
                    "title": "On the risk of coding before testing: An empirical study on LLM-based test generation workflow",
                    "url": "https://consensus.app/papers/details/cb7075d56dc05da3817041e998e75762/?utm_source=claude_desktop",
                    "authors": "Michael Konstantinou et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did formal verification find in such patches?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-104",
            "claim": "Verification beyond tests finds errors in generated code that its tests passed: formal verification refuted about a quarter of test-passing agent patches on real issues, and caught subtle errors in generated GPU kernels that testing missed",
            "grade": "moderate",
            "boundary": "Claude Opus 4.8 on 500 SWE-bench Verified issues in 2026 in [139], and LLM-generated CUDA kernels in 2025 in [140]",
            "role": "key",
            "sources": [
                {
                    "n": 139,
                    "title": "SWE-Proof: Can Language Models Resolve Real-World Issues with Machine-Checked Proofs?",
                    "url": "https://consensus.app/papers/details/e3ee911f6169512083d3e7481f52858b/?utm_source=claude_desktop",
                    "authors": "George Ma et al.",
                    "year": 2026
                },
                {
                    "n": 140,
                    "title": "ProofWright: Towards Agentic Formal Verification of CUDA",
                    "url": "https://consensus.app/papers/details/ad2f52e0e03e5a8492baba77ba8c8689/?utm_source=claude_desktop",
                    "authors": "Bodhisatwa Chatterjee et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-39",
            "claim": "If AI-generated code passes its tests, it is correct",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Benchmark tests miss wrong code at scale, property tests fail solutions that unit tests pass, and tests written from faulty code agree with the fault",
            "role": "distractor",
            "sources": [
                {
                    "n": 11,
                    "title": "Is Your Code Generated by ChatGPT Really Correct? Rigorous Evaluation of Large Language Models for Code Generation",
                    "url": "https://consensus.app/papers/details/4010d665ed72563797a40ab2a89696c0/?utm_source=claude_desktop",
                    "authors": "Jiawei Liu et al.",
                    "year": 2023
                },
                {
                    "n": 13,
                    "title": "From Prompts to Properties: Rethinking LLM Code Generation with Property-Based Testing",
                    "url": "https://consensus.app/papers/details/718920c6b39e5d04993803805f09b3e0/?utm_source=claude_desktop",
                    "authors": "Dibyendu Brinto Bose",
                    "year": 2025
                },
                {
                    "n": 14,
                    "title": "Correct According to Whom? Auditing What LLM-Generated Tests Actually Check",
                    "url": "https://consensus.app/papers/details/da1d9ace89bc57f4b151aa90f2dee731/?utm_source=claude_desktop",
                    "authors": "Sarah Dagger",
                    "year": 2026
                },
                {
                    "n": 15,
                    "title": "On the risk of coding before testing: An empirical study on LLM-based test generation workflow",
                    "url": "https://consensus.app/papers/details/cb7075d56dc05da3817041e998e75762/?utm_source=claude_desktop",
                    "authors": "Michael Konstantinou et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did GPT-4 summaries tend to describe?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-76",
            "claim": "LLM summaries of code describe what the code seems meant to do rather than what it does: GPT-4 summaries missed injected behavior changes on about half of real programs, and accuracy fell with complexity",
            "grade": "moderate",
            "boundary": "624 mutation and summary evaluations in 2026. GPT-4 reached 49.3 percent on real programs and 17.3 percent on multi-threaded ones, and GPT-5.2 reached 85.3 percent. The gap narrows with the generation and does not close",
            "role": "key",
            "sources": [
                {
                    "n": 92,
                    "title": "Using Mutation-Analysis to Examine an LLM's Ability to Summarize Code",
                    "url": "https://consensus.app/papers/details/8f5bffd05f4958c8aa5915cde803d98c/?utm_source=claude_desktop",
                    "authors": "Lara Khatib et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-43",
            "claim": "An AI explanation of generated code helps a reviewer judge whether it is correct",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Explanations gave no accuracy benefit, poor ones raised confidence, and full explanations raised trust without raising agreement",
            "role": "distractor",
            "sources": [
                {
                    "n": 29,
                    "title": "Programmers Are Poor and Overconfident Judges of LLM-Generated Assertions",
                    "url": "https://consensus.app/papers/details/18591069ad8055949e678e74b6d7f4d1/?utm_source=claude_desktop",
                    "authors": "Zhanna Kaufman et al.",
                    "year": 2026
                },
                {
                    "n": 30,
                    "title": "Evaluating the Impact of Explainable AI on Trust in AI-Assisted Code Review",
                    "url": "https://consensus.app/papers/details/c257fb0af1e952e484a9e2e73a637871/?utm_source=claude_desktop",
                    "authors": "Zhen-Han Gao et al.",
                    "year": 2026
                },
                {
                    "n": 31,
                    "title": "Exploring automation bias in human–AI collaboration: a review and implications for explainable AI",
                    "url": "https://consensus.app/papers/details/c15457f004325789909055df8acbdd9d/?utm_source=claude_desktop",
                    "authors": "Giuseppe Romeo et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did humans add that AI agents did not?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-30",
            "claim": "Human reviewers give feedback that AI reviewers do not, on understanding, testing and knowledge transfer, and exchange 11.8 percent more rounds when reviewing AI-generated code",
            "grade": "moderate",
            "boundary": "[46] across 300 projects, and the review themes of 19,450 comments on agent pull requests in [47], 2025 agents",
            "role": "key",
            "sources": [
                {
                    "n": 46,
                    "title": "Human-AI Synergy in Agentic Code Review",
                    "url": "https://consensus.app/papers/details/72bec0f3dd0d5b31ad37bbebb81739ee/?utm_source=claude_desktop",
                    "authors": "Su-Zhen Zhong et al.",
                    "year": 2026
                },
                {
                    "n": 47,
                    "title": "Understanding Dominant Themes in Reviewing Agentic AI-authored Code",
                    "url": "https://consensus.app/papers/details/d138654ed306551da90033c76e87bdbf/?utm_source=claude_desktop",
                    "authors": "Md. Asif Haider et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did incorrect summaries do in a 2026 study?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-109",
            "claim": "An incorrect AI summary of code substantially worsens a developer's bug detection, even though correct summaries help with summarizing",
            "grade": "moderate",
            "boundary": "A controlled study with 47 participants on GitHub code in 2026, one study. Consistent with `-76` and `-20`",
            "role": "key",
            "sources": [
                {
                    "n": 146,
                    "title": "Sweat the Details: Exercise Breaks and AI Assistance in Code Summarization",
                    "url": "https://consensus.app/papers/details/2b98b5e1db2c5decbf734fe374909279/?utm_source=claude_desktop",
                    "authors": "Amy Wei et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did live programming do to reliance?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-23",
            "claim": "Making AI code cheaper to validate by execution, through live runtime values or tests that clarify intent, reduces over- and under-reliance and improves correct evaluation",
            "grade": "moderate",
            "boundary": "17 participants with a 2023 assistant in [38], and 15 programmers plus four 2023 models in [37]",
            "role": "key",
            "sources": [
                {
                    "n": 37,
                    "title": "LLM-Based Test-Driven Interactive Code Generation: User Study and Empirical Evaluation",
                    "url": "https://consensus.app/papers/details/991b1050bb035e3eab62b3bb4413177d/?utm_source=claude_desktop",
                    "authors": "Sarah Fakhoury et al.",
                    "year": 2024
                },
                {
                    "n": 38,
                    "title": "Validating AI-Generated Code with Live Programming",
                    "url": "https://consensus.app/papers/details/247f0711a63250f9a29f597872ce015c/?utm_source=claude_desktop",
                    "authors": "Kasra Ferdowsi et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did LLM triage achieve at Tencent?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-97",
            "claim": "Combining an LLM with static analysis removed 94 to 98 percent of a static analyzer's false alarms in industry while keeping high recall, at seconds and cents per alarm",
            "grade": "moderate",
            "boundary": "433 alarms from an enterprise analyzer at Tencent in 2026, several 2025 models, one study. Each false alarm had cost 10 to 20 minutes of manual inspection. [158] reports 81 percent precision and 94.6 percent recall inspecting 9,547 static warnings with an LLM in 2024",
            "role": "key",
            "sources": [
                {
                    "n": 130,
                    "title": "Reducing False Positives in Static Bug Detection with LLMs: An Empirical Study in Industry",
                    "url": "https://consensus.app/papers/details/55adca2d59fc54fa81e92099ec30fcea/?utm_source=claude_desktop",
                    "authors": "Xue-Ying Du et al.",
                    "year": 2026
                },
                {
                    "n": 158,
                    "title": "Automatically Inspecting Thousands of Static Bug Warnings with Large Language Model: How Far Are We?",
                    "url": "https://consensus.app/papers/details/ed64cf158ac65df6a4e2a0ad0571cce9/?utm_source=claude_desktop",
                    "authors": "Cheng Wen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did LLM triage do at Tencent?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-97",
            "claim": "Combining an LLM with static analysis removed 94 to 98 percent of a static analyzer's false alarms in industry while keeping high recall, at seconds and cents per alarm",
            "grade": "moderate",
            "boundary": "433 alarms from an enterprise analyzer at Tencent in 2026, several 2025 models, one study. Each false alarm had cost 10 to 20 minutes of manual inspection. [158] reports 81 percent precision and 94.6 percent recall inspecting 9,547 static warnings with an LLM in 2024",
            "role": "key",
            "sources": [
                {
                    "n": 130,
                    "title": "Reducing False Positives in Static Bug Detection with LLMs: An Empirical Study in Industry",
                    "url": "https://consensus.app/papers/details/55adca2d59fc54fa81e92099ec30fcea/?utm_source=claude_desktop",
                    "authors": "Xue-Ying Du et al.",
                    "year": 2026
                },
                {
                    "n": 158,
                    "title": "Automatically Inspecting Thousands of Static Bug Warnings with Large Language Model: How Far Are We?",
                    "url": "https://consensus.app/papers/details/ed64cf158ac65df6a4e2a0ad0571cce9/?utm_source=claude_desktop",
                    "authors": "Cheng Wen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did Meta keep after filtering?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-106",
            "claim": "Gating generated tests on build, repeatable pass and added coverage leaves a minority worth keeping: 75 percent built, 57 percent passed reliably and 25 percent raised coverage, and engineers accepted 73 percent of what survived",
            "grade": "moderate",
            "boundary": "TestGen-LLM on Instagram and Facebook code at Meta in 2024, one industrial deployment",
            "role": "key",
            "sources": [
                {
                    "n": 141,
                    "title": "Automated Unit Test Improvement using Large Language Models at Meta",
                    "url": "https://consensus.app/papers/details/642393a697ad5c70bd64ebaa5062520c/?utm_source=claude_desktop",
                    "authors": "N. Alshahwan et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did more bot comments go with?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-113",
            "claim": "The more comments a review bot leaves on an agent pull request, the longer the pull request takes to resolve and the lower the average relevance of the comments",
            "grade": "moderate",
            "boundary": "7,416 reviewer-bot comments on 4,532 AIDev pull requests in 2026, one study, association only. Comment quality itself showed no link to the outcome",
            "role": "key",
            "sources": [
                {
                    "n": 153,
                    "title": "On the Footprints of Reviewer Bots' Feedback on Agentic Pull Requests in OSS GitHub Repositories",
                    "url": "https://consensus.app/papers/details/98c3e26884be58219b55fe7a114fc449/?utm_source=claude_desktop",
                    "authors": "Syeda Kaneez Fatima et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did mutation testing find in such suites?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-67",
            "claim": "LLM-generated unit tests reach high coverage with much lower mutation scores: about 80 percent coverage against about 35 percent mutation score, and one suite at 100 percent coverage killed 4 percent of mutants",
            "grade": "moderate",
            "boundary": "Several 2024-26 models in [95], [96] and [97]. The gap narrows with mutation feedback. `software_testing-50` grades the same gap for pre-LLM generators",
            "role": "key",
            "sources": [
                {
                    "n": 95,
                    "title": "Mutation-Guided Unit Test Generation With a Large Language Model",
                    "url": "https://consensus.app/papers/details/1294c8851429553fa813ae4994584a5f/?utm_source=claude_desktop",
                    "authors": "Guan-Cheng Wang et al.",
                    "year": 2025
                },
                {
                    "n": 96,
                    "title": "Beyond Coverage: Automatic Test Suite Augmentation for Enhanced Effectiveness using Large Language Models",
                    "url": "https://consensus.app/papers/details/d7e0e78332165c81ab894f666de58c18/?utm_source=claude_desktop",
                    "authors": "Ze-Yu Lu et al.",
                    "year": 2026
                },
                {
                    "n": 97,
                    "title": "GEM: A Framework for Strengthening LLM-Generated Unit Tests Using Mutation Feedback",
                    "url": "https://consensus.app/papers/details/ad306410f72e52458dcff5c7aad26749/?utm_source=claude_desktop",
                    "authors": "Arda Celik et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-68",
            "claim": "High coverage from AI-generated tests shows that the code is well tested",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. The studies name coverage as the metric the field over-weights, then measure suites with high coverage and low mutation scores. Serves Verification & Tests",
            "role": "distractor",
            "sources": [
                {
                    "n": 95,
                    "title": "Mutation-Guided Unit Test Generation With a Large Language Model",
                    "url": "https://consensus.app/papers/details/1294c8851429553fa813ae4994584a5f/?utm_source=claude_desktop",
                    "authors": "Guan-Cheng Wang et al.",
                    "year": 2025
                },
                {
                    "n": 96,
                    "title": "Beyond Coverage: Automatic Test Suite Augmentation for Enhanced Effectiveness using Large Language Models",
                    "url": "https://consensus.app/papers/details/d7e0e78332165c81ab894f666de58c18/?utm_source=claude_desktop",
                    "authors": "Ze-Yu Lu et al.",
                    "year": 2026
                },
                {
                    "n": 97,
                    "title": "GEM: A Framework for Strengthening LLM-Generated Unit Tests Using Mutation Feedback",
                    "url": "https://consensus.app/papers/details/ad306410f72e52458dcff5c7aad26749/?utm_source=claude_desktop",
                    "authors": "Arda Celik et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did one industrial rollout see?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-27",
            "claim": "In one industrial deployment, 73.8 percent of LLM review comments were resolved, yet the average pull request closure time rose from 5 hours 52 minutes to 8 hours 20 minutes",
            "grade": "moderate",
            "boundary": "4,335 pull requests in three projects at one company, a 2024 tool built on Qodo PR Agent. The trend varied by project",
            "role": "key",
            "sources": [
                {
                    "n": 44,
                    "title": "Automated Code Review in Practice",
                    "url": "https://consensus.app/papers/details/8002ff6cc16d5147b5be4c140c43edb0/?utm_source=claude_desktop",
                    "authors": "Umut Cihan et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did one study find beyond 150 lines?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-115",
            "claim": "AI review quality collapses as the diff grows, and synthetic bugs overstate it: F1 fell from 0.657 on diffs under 10 lines to 0.043 on diffs over 150, and the best model scored 0.847 on injected bugs against 0.066 on real ones",
            "grade": "moderate",
            "boundary": "Five 2026 models including Claude Sonnet 4.6 and GPT-5.4 mini on 150 samples, one study confirmed on a third-party benchmark. Recall on performance bugs was near zero",
            "role": "key",
            "sources": [
                {
                    "n": 156,
                    "title": "Bigger Isn't Always Better: A Comparative Evaluation of LLMs for Automated Code Review",
                    "url": "https://consensus.app/papers/details/75c0e4bb336656eb8cb56ac84f8891e8/?utm_source=claude_desktop",
                    "authors": "Shivam Kumar et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did poor explanations do in 2026 studies?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-20",
            "claim": "A natural-language explanation does not make AI output easier to judge: it gave no overall accuracy benefit, and a poor explanation raised confidence while it lowered accuracy",
            "grade": "moderate",
            "boundary": "Assertions in [29], 2026. In [30], 34 participants trusted fully explained AI reviews most without agreeing with them most. [31] reviews 35 studies on explanations and automation bias",
            "role": "key",
            "sources": [
                {
                    "n": 29,
                    "title": "Programmers Are Poor and Overconfident Judges of LLM-Generated Assertions",
                    "url": "https://consensus.app/papers/details/18591069ad8055949e678e74b6d7f4d1/?utm_source=claude_desktop",
                    "authors": "Zhanna Kaufman et al.",
                    "year": 2026
                },
                {
                    "n": 30,
                    "title": "Evaluating the Impact of Explainable AI on Trust in AI-Assisted Code Review",
                    "url": "https://consensus.app/papers/details/c257fb0af1e952e484a9e2e73a637871/?utm_source=claude_desktop",
                    "authors": "Zhen-Han Gao et al.",
                    "year": 2026
                },
                {
                    "n": 31,
                    "title": "Exploring automation bias in human–AI collaboration: a review and implications for explainable AI",
                    "url": "https://consensus.app/papers/details/c15457f004325789909055df8acbdd9d/?utm_source=claude_desktop",
                    "authors": "Giuseppe Romeo et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-43",
            "claim": "An AI explanation of generated code helps a reviewer judge whether it is correct",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Explanations gave no accuracy benefit, poor ones raised confidence, and full explanations raised trust without raising agreement",
            "role": "distractor",
            "sources": [
                {
                    "n": 29,
                    "title": "Programmers Are Poor and Overconfident Judges of LLM-Generated Assertions",
                    "url": "https://consensus.app/papers/details/18591069ad8055949e678e74b6d7f4d1/?utm_source=claude_desktop",
                    "authors": "Zhanna Kaufman et al.",
                    "year": 2026
                },
                {
                    "n": 30,
                    "title": "Evaluating the Impact of Explainable AI on Trust in AI-Assisted Code Review",
                    "url": "https://consensus.app/papers/details/c257fb0af1e952e484a9e2e73a637871/?utm_source=claude_desktop",
                    "authors": "Zhen-Han Gao et al.",
                    "year": 2026
                },
                {
                    "n": 31,
                    "title": "Exploring automation bias in human–AI collaboration: a review and implications for explainable AI",
                    "url": "https://consensus.app/papers/details/c15457f004325789909055df8acbdd9d/?utm_source=claude_desktop",
                    "authors": "Giuseppe Romeo et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did poor explanations do to accuracy?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-20",
            "claim": "A natural-language explanation does not make AI output easier to judge: it gave no overall accuracy benefit, and a poor explanation raised confidence while it lowered accuracy",
            "grade": "moderate",
            "boundary": "Assertions in [29], 2026. In [30], 34 participants trusted fully explained AI reviews most without agreeing with them most. [31] reviews 35 studies on explanations and automation bias",
            "role": "key",
            "sources": [
                {
                    "n": 29,
                    "title": "Programmers Are Poor and Overconfident Judges of LLM-Generated Assertions",
                    "url": "https://consensus.app/papers/details/18591069ad8055949e678e74b6d7f4d1/?utm_source=claude_desktop",
                    "authors": "Zhanna Kaufman et al.",
                    "year": 2026
                },
                {
                    "n": 30,
                    "title": "Evaluating the Impact of Explainable AI on Trust in AI-Assisted Code Review",
                    "url": "https://consensus.app/papers/details/c257fb0af1e952e484a9e2e73a637871/?utm_source=claude_desktop",
                    "authors": "Zhen-Han Gao et al.",
                    "year": 2026
                },
                {
                    "n": 31,
                    "title": "Exploring automation bias in human–AI collaboration: a review and implications for explainable AI",
                    "url": "https://consensus.app/papers/details/c15457f004325789909055df8acbdd9d/?utm_source=claude_desktop",
                    "authors": "Giuseppe Romeo et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-43",
            "claim": "An AI explanation of generated code helps a reviewer judge whether it is correct",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Explanations gave no accuracy benefit, poor ones raised confidence, and full explanations raised trust without raising agreement",
            "role": "distractor",
            "sources": [
                {
                    "n": 29,
                    "title": "Programmers Are Poor and Overconfident Judges of LLM-Generated Assertions",
                    "url": "https://consensus.app/papers/details/18591069ad8055949e678e74b6d7f4d1/?utm_source=claude_desktop",
                    "authors": "Zhanna Kaufman et al.",
                    "year": 2026
                },
                {
                    "n": 30,
                    "title": "Evaluating the Impact of Explainable AI on Trust in AI-Assisted Code Review",
                    "url": "https://consensus.app/papers/details/c257fb0af1e952e484a9e2e73a637871/?utm_source=claude_desktop",
                    "authors": "Zhen-Han Gao et al.",
                    "year": 2026
                },
                {
                    "n": 31,
                    "title": "Exploring automation bias in human–AI collaboration: a review and implications for explainable AI",
                    "url": "https://consensus.app/papers/details/c15457f004325789909055df8acbdd9d/?utm_source=claude_desktop",
                    "authors": "Giuseppe Romeo et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did profiling of such solutions show?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-90",
            "claim": "Correct solutions from the same model to the same task can differ widely in memory behavior at runtime, and the spread grows with sampling temperature even as pass rates rise",
            "grade": "moderate",
            "boundary": "Several 2025-26 models on BigOBench and CodeContests, one study",
            "role": "key",
            "sources": [
                {
                    "n": 121,
                    "title": "Correctness isn’t Efficiency: Runtime Memory Divergence in LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/377a1acb61735da98a122ee14253bb10/?utm_source=claude_desktop",
                    "authors": "P. Rajput et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did rejection taxonomies find most often?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-35",
            "claim": "Rejected agent pull requests fail in repetitive, predictable ways: mostly incomplete implementation, specification mismatch and inadequate tests",
            "grade": "moderate",
            "boundary": "1,779 rejected PRs in [57], 306 rejected fixes in [58] and 12,433 agent PRs in [51], 2025 agents",
            "role": "key",
            "sources": [
                {
                    "n": 51,
                    "title": "Coding Agents in the Wild: Failure Modes and Rejection Patterns of AI-Generated Pull Requests",
                    "url": "https://consensus.app/papers/details/51f4b4122313536d83592f207d004050/?utm_source=claude_desktop",
                    "authors": "M. Hindi et al.",
                    "year": 2026
                },
                {
                    "n": 57,
                    "title": "Do AI-Generated Pull Requests Get Rejected More? (Yes but Why?)",
                    "url": "https://consensus.app/papers/details/c5edc6f944385b359f482f10e95bf44d/?utm_source=claude_desktop",
                    "authors": "Yi-Ru Wang et al.",
                    "year": 2026
                },
                {
                    "n": 58,
                    "title": "Understanding the Rejection of Fixes Generated by Agentic Pull Requests - Insights from the AIDev Dataset",
                    "url": "https://consensus.app/papers/details/494e2eabc0d95b3e9412dbf6e9d8ace2/?utm_source=claude_desktop",
                    "authors": "Mahmoud Abujadallah et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did revert studies find across agents?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-99",
            "claim": "How often agent changes are reverted depends on the agent: reverting commits appeared in 0.7 percent of Codex pull requests and 7.6 percent of Copilot ones, and one study put Codex below the human revert rate and Devin above it",
            "grade": "moderate",
            "boundary": "33,580 AIDev pull requests in [132] and 37,623 provenance-labelled pull requests in [133], 2025 agents. The two studies count reverts differently",
            "role": "key",
            "sources": [
                {
                    "n": 132,
                    "title": "When AI Code Doesn’t Stick: An Empirical Study on Reverted Changes Introduced by AI Coding Agents",
                    "url": "https://consensus.app/papers/details/ec1903459026515eb40370d85ec929fe/?utm_source=claude_desktop",
                    "authors": "Issam Oukhay et al.",
                    "year": 2026
                },
                {
                    "n": 133,
                    "title": "Not All Agents Are Equal: Code Quality and Post-Merge Maintenance Across Five Autonomous Coding Agents in the Wild",
                    "url": "https://consensus.app/papers/details/1f4d21ffe9f45d0ea1f56b2bd246aceb/?utm_source=claude_desktop",
                    "authors": "Obada Kraishan",
                    "year": 2026
                }
            ]
        }
    ],
    "What did review latency do for such agent pull requests?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-53",
            "claim": "Agent pull requests that touch security merge less often and wait longer for review than other agent pull requests, and their rejection tracks complexity and verbosity rather than the security topic",
            "grade": "moderate",
            "boundary": "1,293 confirmed security-related pull requests of 33,000 in AIDev, 2025 agents, one study. The outcome is the review and the merge, not a vulnerability",
            "role": "key",
            "sources": [
                {
                    "n": 74,
                    "title": "Security in the Age of AI Teammates: An Empirical Study of Agentic Pull Requests on GitHub",
                    "url": "https://consensus.app/papers/details/7a96f667b78051bd9623ffc5013f17a6/?utm_source=claude_desktop",
                    "authors": "Mohammed Latif Siddiq et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did self-written specifications add to resolution?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-105",
            "claim": "A specification is only as useful as its author: a correct formal specification lifted resolution from 85 to 95 percent, while an agent that wrote its own gained nothing and only 56 percent of its specifications passed audit",
            "grade": "moderate",
            "boundary": "Claude Opus 4.8 on 500 real issues in 2026, one study. The usual failure was a specification that constrained only part of the behavior",
            "role": "key",
            "sources": [
                {
                    "n": 139,
                    "title": "SWE-Proof: Can Language Models Resolve Real-World Issues with Machine-Checked Proofs?",
                    "url": "https://consensus.app/papers/details/e3ee911f6169512083d3e7481f52858b/?utm_source=claude_desktop",
                    "authors": "George Ma et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did self-written specifications add?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-105",
            "claim": "A specification is only as useful as its author: a correct formal specification lifted resolution from 85 to 95 percent, while an agent that wrote its own gained nothing and only 56 percent of its specifications passed audit",
            "grade": "moderate",
            "boundary": "Claude Opus 4.8 on 500 real issues in 2026, one study. The usual failure was a specification that constrained only part of the behavior",
            "role": "key",
            "sources": [
                {
                    "n": 139,
                    "title": "SWE-Proof: Can Language Models Resolve Real-World Issues with Machine-Checked Proofs?",
                    "url": "https://consensus.app/papers/details/e3ee911f6169512083d3e7481f52858b/?utm_source=claude_desktop",
                    "authors": "George Ma et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did studies find about merged ones?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-52",
            "claim": "A merged agent pull request often still needed human work: 45.1 percent of merged Claude Code pull requests required further changes, and 15.4 percent of merged agentic pull requests needed explicit reviewer feedback or commits",
            "grade": "moderate",
            "boundary": "567 Claude Code pull requests in 157 projects in 2025 in [73], and 9,799 human-reviewed agentic pull requests from 2025 agents in [55]",
            "role": "key",
            "sources": [
                {
                    "n": 55,
                    "title": "Why Are Agentic Pull Requests Merged or Rejected? An Empirical Study",
                    "url": "https://consensus.app/papers/details/166b021eb3d55864a6e40907d2f90dcd/?utm_source=claude_desktop",
                    "authors": "Sien Reeve Ordonez Peralta et al.",
                    "year": 2026
                },
                {
                    "n": 73,
                    "title": "On the Use of Agentic Coding: An Empirical Study of Pull Requests on GitHub",
                    "url": "https://consensus.app/papers/details/4e69ad3f723e50b98ad34aa0131a2a41/?utm_source=claude_desktop",
                    "authors": "Miku Watanabe et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-47",
            "claim": "A merged AI-generated pull request shows that its code is correct",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Merge tracks the repository's history with the agent, not the content of the fix, and integration follows contextual fit and maintainer trust",
            "role": "distractor",
            "sources": [
                {
                    "n": 34,
                    "title": "PatchTrack: A comprehensive analysis of ChatGPT’s influence on pull request outcomes",
                    "url": "https://consensus.app/papers/details/3707ff3439af551eadb753de1afa66ac/?utm_source=claude_desktop",
                    "authors": "Daniel Ogenrwot et al.",
                    "year": 2026
                },
                {
                    "n": 55,
                    "title": "Why Are Agentic Pull Requests Merged or Rejected? An Empirical Study",
                    "url": "https://consensus.app/papers/details/166b021eb3d55864a6e40907d2f90dcd/?utm_source=claude_desktop",
                    "authors": "Sien Reeve Ordonez Peralta et al.",
                    "year": 2026
                },
                {
                    "n": 56,
                    "title": "Merged, Not Measured: An Empirical Study of Performance Issues Fixed by Coding Agents",
                    "url": "https://consensus.app/papers/details/9a571a92be545a16a34224ca1a573132/?utm_source=claude_desktop",
                    "authors": "Zhen-Yu Qi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did such debugging do to reliance in 2024?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-85",
            "claim": "Showing people an AI's weaknesses early, by having them debug it first, lowered their reliance across the board instead of calibrating it",
            "grade": "moderate",
            "boundary": "234 participants on a non-code prediction task in 2024, one study",
            "role": "key",
            "sources": [
                {
                    "n": 110,
                    "title": "To Err Is AI! Debugging as an Intervention to Facilitate Appropriate Reliance on AI Systems",
                    "url": "https://consensus.app/papers/details/de1bb8d91e5d527797ad2c3382d3f9f2/?utm_source=claude_desktop",
                    "authors": "Gaole He et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did such filters show about acceptance?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-107",
            "claim": "Whether a developer accepts a completion is predictable from their behavior and history before the code exists: a filter that never saw the code nearly doubled acceptance, from 18.4 to 34.2 percent",
            "grade": "moderate",
            "boundary": "Four months of naturalistic use in [142], 66,329 industrial interactions in [143] and a two-month deployment in [144], 2025-26 completion models. Consistent with `-21`, acceptance tracks the developer as much as the code",
            "role": "key",
            "sources": [
                {
                    "n": 142,
                    "title": "Pre-Filtering Code Suggestions using Developer Behavioral Telemetry to Optimize LLM-Assisted Programming",
                    "url": "https://consensus.app/papers/details/af7dbf06f6505ae698c8ee774435ac3c/?utm_source=claude_desktop",
                    "authors": "Mohammad Nour Al Awad et al.",
                    "year": 2025
                },
                {
                    "n": 143,
                    "title": "Predicting Developer Acceptance of AI-Generated Code Suggestions",
                    "url": "https://consensus.app/papers/details/221f988de4195adfbae0d5e448c632c2/?utm_source=claude_desktop",
                    "authors": "Jing Jiang et al.",
                    "year": 2026
                },
                {
                    "n": 144,
                    "title": "Optimizing LLM Code Suggestions: Feedback-Driven Timing with Lightweight State Bounds",
                    "url": "https://consensus.app/papers/details/7b309e76853c5001ada3613d74d6b861/?utm_source=claude_desktop",
                    "authors": "Mohammad Nour Al Awad et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-44",
            "claim": "A high acceptance rate shows that AI suggestions are good",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Acceptance is not a trust or quality measure, and optimizing for it lowered quality",
            "role": "distractor",
            "sources": [
                {
                    "n": 32,
                    "title": "On the Need to Rethink Trust in AI Assistants for Software Development: A Critical Review",
                    "url": "https://consensus.app/papers/details/46689a09c12c5ef283e143e5bd50e7ef/?utm_source=claude_desktop",
                    "authors": "Sebastian Baltes et al.",
                    "year": 2025
                },
                {
                    "n": 33,
                    "title": "When to Show a Suggestion? Integrating Human Feedback in AI-Assisted Programming",
                    "url": "https://consensus.app/papers/details/8228feabbfe75a21b2b6e96314041b33/?utm_source=claude_desktop",
                    "authors": "Hussein Mozannar et al.",
                    "year": 2023
                },
                {
                    "n": 34,
                    "title": "PatchTrack: A comprehensive analysis of ChatGPT’s influence on pull request outcomes",
                    "url": "https://consensus.app/papers/details/3707ff3439af551eadb753de1afa66ac/?utm_source=claude_desktop",
                    "authors": "Daniel Ogenrwot et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did surveyed reviewers say this does?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-51",
            "claim": "Reviewers judge an AI-authored change by whether a human stays accountable for it, through bounded scope, a stated rationale, validation beyond CI and an owner after merge, and LLM review removes the reciprocity of peer accountability",
            "grade": "moderate",
            "boundary": "16 interviews and focus groups in 2025 in [69], and a survey of 239 practitioners in 2026 in [72]. Self-report, not observed behavior",
            "role": "key",
            "sources": [
                {
                    "n": 69,
                    "title": "Accountability in Code Review: The Role of Intrinsic Drivers and the Impact of LLMs",
                    "url": "https://consensus.app/papers/details/7df668b1743f56cc8daf231fe4341430/?utm_source=claude_desktop",
                    "authors": "Adam Alami et al.",
                    "year": 2025
                },
                {
                    "n": 72,
                    "title": "Who Pays the Review Cost? Triage, Fairness, and Accountability in AI-authored Pull Requests",
                    "url": "https://consensus.app/papers/details/88245d83dc2f526ba000c7a7a8797804/?utm_source=claude_desktop",
                    "authors": "Md Shamimur Rahman et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did surveyed reviewers want each one to carry?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-51",
            "claim": "Reviewers judge an AI-authored change by whether a human stays accountable for it, through bounded scope, a stated rationale, validation beyond CI and an owner after merge, and LLM review removes the reciprocity of peer accountability",
            "grade": "moderate",
            "boundary": "16 interviews and focus groups in 2025 in [69], and a survey of 239 practitioners in 2026 in [72]. Self-report, not observed behavior",
            "role": "key",
            "sources": [
                {
                    "n": 69,
                    "title": "Accountability in Code Review: The Role of Intrinsic Drivers and the Impact of LLMs",
                    "url": "https://consensus.app/papers/details/7df668b1743f56cc8daf231fe4341430/?utm_source=claude_desktop",
                    "authors": "Adam Alami et al.",
                    "year": 2025
                },
                {
                    "n": 72,
                    "title": "Who Pays the Review Cost? Triage, Fairness, and Accountability in AI-authored Pull Requests",
                    "url": "https://consensus.app/papers/details/88245d83dc2f526ba000c7a7a8797804/?utm_source=claude_desktop",
                    "authors": "Md Shamimur Rahman et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did ten rounds of such feedback achieve with GPT-4o?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-66",
            "claim": "Feeding static-analysis findings back to the model sharply cuts the analyzer warnings in its code: GPT-4o readability violations fell from over 80 to 11 percent and reliability warnings from over 50 to 11 percent in ten rounds",
            "grade": "moderate",
            "boundary": "GPT-4o on PythonSecurityEval in 2025 in [90], and open models fixing much of their C code from analyzer reports in 2024 in [20]. Analyzer findings, not confirmed failures",
            "role": "key",
            "sources": [
                {
                    "n": 20,
                    "title": "Helping LLMs Improve Code Generation Using Feedback from Testing and Static Analysis",
                    "url": "https://consensus.app/papers/details/6ea70c4e7dd45c8583fe86efd7000f6e/?utm_source=claude_desktop",
                    "authors": "Greta Dolcetti et al.",
                    "year": 2024
                },
                {
                    "n": 90,
                    "title": "Static Analysis as a Feedback Loop: Enhancing LLM-Generated Code Beyond Correctness",
                    "url": "https://consensus.app/papers/details/ef7b1566317c530883bf58872d1df269/?utm_source=claude_desktop",
                    "authors": "Scott Blyth et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did ten such rounds do to readability violations?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-66",
            "claim": "Feeding static-analysis findings back to the model sharply cuts the analyzer warnings in its code: GPT-4o readability violations fell from over 80 to 11 percent and reliability warnings from over 50 to 11 percent in ten rounds",
            "grade": "moderate",
            "boundary": "GPT-4o on PythonSecurityEval in 2025 in [90], and open models fixing much of their C code from analyzer reports in 2024 in [20]. Analyzer findings, not confirmed failures",
            "role": "key",
            "sources": [
                {
                    "n": 20,
                    "title": "Helping LLMs Improve Code Generation Using Feedback from Testing and Static Analysis",
                    "url": "https://consensus.app/papers/details/6ea70c4e7dd45c8583fe86efd7000f6e/?utm_source=claude_desktop",
                    "authors": "Greta Dolcetti et al.",
                    "year": 2024
                },
                {
                    "n": 90,
                    "title": "Static Analysis as a Feedback Loop: Enhancing LLM-Generated Code Beyond Correctness",
                    "url": "https://consensus.app/papers/details/ef7b1566317c530883bf58872d1df269/?utm_source=claude_desktop",
                    "authors": "Scott Blyth et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did that do to misjudgments of correct code?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-13",
            "claim": "LLMs asked whether code meets a natural-language requirement often misclassify correct code as defective, and prompts that require an explanation and a fix raise the misjudgment rate",
            "grade": "moderate",
            "boundary": "Widely used benchmarks and several 2025 models, one study",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "Are LLMs reliable code reviewers? systematic overcorrection in requirement conformance judgement",
                    "url": "https://consensus.app/papers/details/6579a711dddd547cb2961d22f08acd5b/?utm_source=claude_desktop",
                    "authors": "Haolin Jin et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did that feedback do?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-72",
            "claim": "Feeding surviving mutants back to the model makes its generated tests catch more faults: up to 28 percent more faulty snippets were detected, and engineers at Meta accepted 73 percent of mutation-guided tests",
            "grade": "moderate",
            "boundary": "Codex-era and 2025 models in [102] and [95], and an industrial deployment on 10,795 Kotlin classes in 2025 in [103]",
            "role": "key",
            "sources": [
                {
                    "n": 95,
                    "title": "Mutation-Guided Unit Test Generation With a Large Language Model",
                    "url": "https://consensus.app/papers/details/1294c8851429553fa813ae4994584a5f/?utm_source=claude_desktop",
                    "authors": "Guan-Cheng Wang et al.",
                    "year": 2025
                },
                {
                    "n": 102,
                    "title": "Effective Test Generation Using Pre-trained Large Language Models and Mutation Testing",
                    "url": "https://consensus.app/papers/details/1b503a28fcfc5f448ba8fe96e8543460/?utm_source=claude_desktop",
                    "authors": "Arghavan Moradi Dakhel et al.",
                    "year": 2023
                },
                {
                    "n": 103,
                    "title": "Mutation-Guided LLM-based Test Generation at Meta",
                    "url": "https://consensus.app/papers/details/56fb7d542b9c58cb83ba3a12c69261d0/?utm_source=claude_desktop",
                    "authors": "Mark Harman et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did that filtering make possible?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-96",
            "claim": "Industrial AI reviewers that filter their own comments for precision reached about 75 percent precision, changed code after 38.7 percent of comments, and cut human-written comments by about a third",
            "grade": "moderate",
            "boundary": "BitsAI-CR at ByteDance in 2025 in [128] and RovoDev at Atlassian over one year in 2026 in [129], both reported by the teams that built them",
            "role": "key",
            "sources": [
                {
                    "n": 128,
                    "title": "BitsAI-CR: Automated Code Review via LLM in Practice",
                    "url": "https://consensus.app/papers/details/6ef7a06c86135970aec41b0d13a3a82c/?utm_source=claude_desktop",
                    "authors": "Tao Sun et al.",
                    "year": 2025
                },
                {
                    "n": 129,
                    "title": "RovoDev Code Reviewer: A Large-Scale Online Evaluation of LLM-based Code Review Automation at Atlassian",
                    "url": "https://consensus.app/papers/details/32cc8723c55c5556b696be21e0057d94/?utm_source=claude_desktop",
                    "authors": "Kla Tantithamthavorn et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did that requirement do in a 2025 study?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-38",
            "claim": "Reviewers who are skeptical of AI catch its errors more reliably, and requiring a correction for each flagged error made people accept more incorrect suggestions",
            "grade": "moderate",
            "boundary": "2,784 participants on an annotation task, not code, 2025. It speaks to who reviews and how the review is set up",
            "role": "key",
            "sources": [
                {
                    "n": 63,
                    "title": "Bias in the Loop: How Humans Evaluate AI-Generated Suggestions",
                    "url": "https://consensus.app/papers/details/30ea9cdb30c05a549f230f5b3b8cd97b/?utm_source=claude_desktop",
                    "authors": "Jacob Beck et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did the comments change?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-83",
            "claim": "AI-generated comments attached to a code suggestion raise how much of the code programmers adopt, whatever their expertise",
            "grade": "moderate",
            "boundary": "173 programmers on function-level JavaScript tasks in 2025, with adoption measured by code similarity, one study",
            "role": "key",
            "sources": [
                {
                    "n": 108,
                    "title": "Do Comments and Expertise Still Matter? An Experiment on Programmers' Adoption of AI-Generated JavaScript Code",
                    "url": "https://consensus.app/papers/details/6739648fd79a5907bfa6e860a19c1b99/?utm_source=claude_desktop",
                    "authors": "Changwen Li et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did the LLM sessions disrupt?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-51",
            "claim": "Reviewers judge an AI-authored change by whether a human stays accountable for it, through bounded scope, a stated rationale, validation beyond CI and an owner after merge, and LLM review removes the reciprocity of peer accountability",
            "grade": "moderate",
            "boundary": "16 interviews and focus groups in 2025 in [69], and a survey of 239 practitioners in 2026 in [72]. Self-report, not observed behavior",
            "role": "key",
            "sources": [
                {
                    "n": 69,
                    "title": "Accountability in Code Review: The Role of Intrinsic Drivers and the Impact of LLMs",
                    "url": "https://consensus.app/papers/details/7df668b1743f56cc8daf231fe4341430/?utm_source=claude_desktop",
                    "authors": "Adam Alami et al.",
                    "year": 2025
                },
                {
                    "n": 72,
                    "title": "Who Pays the Review Cost? Triage, Fairness, and Accountability in AI-authored Pull Requests",
                    "url": "https://consensus.app/papers/details/88245d83dc2f526ba000c7a7a8797804/?utm_source=claude_desktop",
                    "authors": "Md Shamimur Rahman et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did the study's authors conclude?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-07",
            "claim": "Agent-authored pull requests miss reuse opportunities and carry more redundancy than human ones, while reviewers react to them with more neutral or positive sentiment",
            "grade": "moderate",
            "boundary": "One mining study on the AIDev dataset of 2025 agents. The sentiment gap is the finding a reviewer can act on",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "More Code, Less Reuse: Investigation on Code Quality and Reviewer Sentiment towards AI-generated Pull Requests",
                    "url": "https://consensus.app/papers/details/78689d2069d658c084912ec2dc0024ec/?utm_source=claude_desktop",
                    "authors": "Hao Huang et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-78",
            "claim": "A tidy, plausible AI-generated change needs less review",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Agent pull requests carried more redundancy while reviewers reacted more positively, and repeat reviewers approved more and commented less while the pull requests did not get easier. Serves Human Review",
            "role": "distractor",
            "sources": [
                {
                    "n": 10,
                    "title": "More Code, Less Reuse: Investigation on Code Quality and Reviewer Sentiment towards AI-generated Pull Requests",
                    "url": "https://consensus.app/papers/details/78689d2069d658c084912ec2dc0024ec/?utm_source=claude_desktop",
                    "authors": "Hao Huang et al.",
                    "year": 2026
                },
                {
                    "n": 79,
                    "title": "Habituation at the Gate: Rising Approval and Declining Scrutiny in Human Review of AI Agent Code",
                    "url": "https://consensus.app/papers/details/78f883481e46588492f7719b59914ff4/?utm_source=claude_desktop",
                    "authors": "Hao-Ran Yu et al.",
                    "year": 2026
                },
                {
                    "n": 80,
                    "title": "On Autopilot? An Empirical Study of Human–AI Teaming and Review Practices in Open Source",
                    "url": "https://consensus.app/papers/details/45f84a8e467a549e887719284fba374d/?utm_source=claude_desktop",
                    "authors": "Haoyu Gao et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did the unlabelled group notice?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-92",
            "claim": "Without a label, developers often fail to recognize that code came from an LLM, and a provenance label raised their attention and workload rather than the thoroughness of their review",
            "grade": "moderate",
            "boundary": "Eye tracking on 28 participants validating Copilot code in 2024 in [122], where awareness also raised performance and search, and a Wizard-of-Oz review study in 2026 in [123], where thoroughness did not change but fixation time rose",
            "role": "key",
            "sources": [
                {
                    "n": 122,
                    "title": "A Study on Developer Behaviors for Validating and Repairing LLM-Generated Code Using Eye Tracking and IDE Actions",
                    "url": "https://consensus.app/papers/details/f6cfc3e3c7de556e961b8a0fcb9dcfae/?utm_source=claude_desktop",
                    "authors": "Ningzhi Tang et al.",
                    "year": 2024
                },
                {
                    "n": 123,
                    "title": "Same Scrutiny, More Time: Eye Tracking Insights into Reviewing LLM-Labelled Code",
                    "url": "https://consensus.app/papers/details/6b16c9169c1c5925b222de223b3f5a49/?utm_source=claude_desktop",
                    "authors": "Ranim Khojah et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-42",
            "claim": "Reviewers scrutinize code harder once they know that it is AI-generated",
            "grade": "contested",
            "boundary": "Regraded from folklore in pass 6. The provenance label had no effect on acceptance in [27], reviewers were more positive toward agent pull requests in [10], and model code drew less visual attention in [25]. Yet awareness raised search and performance in [122], and the label raised fixation time without raising thoroughness in [123]. The outcome measured decides. Serves Human Review",
            "role": "distractor",
            "sources": [
                {
                    "n": 10,
                    "title": "More Code, Less Reuse: Investigation on Code Quality and Reviewer Sentiment towards AI-generated Pull Requests",
                    "url": "https://consensus.app/papers/details/78689d2069d658c084912ec2dc0024ec/?utm_source=claude_desktop",
                    "authors": "Hao Huang et al.",
                    "year": 2026
                },
                {
                    "n": 25,
                    "title": "How Readable is Model-generated Code? Examining Readability and Visual Inspection of GitHub Copilot",
                    "url": "https://consensus.app/papers/details/e134a5c9e1c65269bbc1569b4c6c42e1/?utm_source=claude_desktop",
                    "authors": "Naser S. Al Madi",
                    "year": 2022
                },
                {
                    "n": 27,
                    "title": "The Effect of Complexity and Provenance on Code Review Decisions: Evidence from a Controlled Experiment",
                    "url": "https://consensus.app/papers/details/de38bd7fac6b503da30eb6185c0d7d95/?utm_source=claude_desktop",
                    "authors": "Neha Singh et al.",
                    "year": 2026
                },
                {
                    "n": 122,
                    "title": "A Study on Developer Behaviors for Validating and Repairing LLM-Generated Code Using Eye Tracking and IDE Actions",
                    "url": "https://consensus.app/papers/details/f6cfc3e3c7de556e961b8a0fcb9dcfae/?utm_source=claude_desktop",
                    "authors": "Ningzhi Tang et al.",
                    "year": 2024
                },
                {
                    "n": 123,
                    "title": "Same Scrutiny, More Time: Eye Tracking Insights into Reviewing LLM-Labelled Code",
                    "url": "https://consensus.app/papers/details/6b16c9169c1c5925b222de223b3f5a49/?utm_source=claude_desktop",
                    "authors": "Ranim Khojah et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did these filtered reviewers report?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-96",
            "claim": "Industrial AI reviewers that filter their own comments for precision reached about 75 percent precision, changed code after 38.7 percent of comments, and cut human-written comments by about a third",
            "grade": "moderate",
            "boundary": "BitsAI-CR at ByteDance in 2025 in [128] and RovoDev at Atlassian over one year in 2026 in [129], both reported by the teams that built them",
            "role": "key",
            "sources": [
                {
                    "n": 128,
                    "title": "BitsAI-CR: Automated Code Review via LLM in Practice",
                    "url": "https://consensus.app/papers/details/6ef7a06c86135970aec41b0d13a3a82c/?utm_source=claude_desktop",
                    "authors": "Tao Sun et al.",
                    "year": 2025
                },
                {
                    "n": 129,
                    "title": "RovoDev Code Reviewer: A Large-Scale Online Evaluation of LLM-based Code Review Automation at Atlassian",
                    "url": "https://consensus.app/papers/details/32cc8723c55c5556b696be21e0057d94/?utm_source=claude_desktop",
                    "authors": "Kla Tantithamthavorn et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did this do to their reliance?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-85",
            "claim": "Showing people an AI's weaknesses early, by having them debug it first, lowered their reliance across the board instead of calibrating it",
            "grade": "moderate",
            "boundary": "234 participants on a non-code prediction task in 2024, one study",
            "role": "key",
            "sources": [
                {
                    "n": 110,
                    "title": "To Err Is AI! Debugging as an Intervention to Facilitate Appropriate Reliance on AI Systems",
                    "url": "https://consensus.app/papers/details/de1bb8d91e5d527797ad2c3382d3f9f2/?utm_source=claude_desktop",
                    "authors": "Gaole He et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did two eye-tracking studies find?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-16",
            "claim": "Programmers give model-generated code less visual attention than human code, and about half of inline suggestions are never looked at",
            "grade": "moderate",
            "boundary": "Eye tracking on Copilot with 21 participants in 2022 in [25], and on 33 professional and student developers with an inline suggestion tool in a study published in 2026 in [26]. Two designs, one direction",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "How Readable is Model-generated Code? Examining Readability and Visual Inspection of GitHub Copilot",
                    "url": "https://consensus.app/papers/details/e134a5c9e1c65269bbc1569b4c6c42e1/?utm_source=claude_desktop",
                    "authors": "Naser S. Al Madi",
                    "year": 2022
                },
                {
                    "n": 26,
                    "title": "An Eye for AI: Eye-Tracking the Micro-Interruptions of GenAI Code Suggestions",
                    "url": "https://consensus.app/papers/details/84966fe3e6945b1fb415fd77648e48a7/?utm_source=claude_desktop",
                    "authors": "Tarek Alakmeh et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-41",
            "claim": "Developers read AI-generated code carefully before accepting it",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by eye tracking in two generations of tools: less attention to model code, and half of the suggestions never looked at",
            "role": "distractor",
            "sources": [
                {
                    "n": 25,
                    "title": "How Readable is Model-generated Code? Examining Readability and Visual Inspection of GitHub Copilot",
                    "url": "https://consensus.app/papers/details/e134a5c9e1c65269bbc1569b4c6c42e1/?utm_source=claude_desktop",
                    "authors": "Naser S. Al Madi",
                    "year": 2022
                },
                {
                    "n": 26,
                    "title": "An Eye for AI: Eye-Tracking the Micro-Interruptions of GenAI Code Suggestions",
                    "url": "https://consensus.app/papers/details/84966fe3e6945b1fb415fd77648e48a7/?utm_source=claude_desktop",
                    "authors": "Tarek Alakmeh et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did two studies conclude about revert rates?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-99",
            "claim": "How often agent changes are reverted depends on the agent: reverting commits appeared in 0.7 percent of Codex pull requests and 7.6 percent of Copilot ones, and one study put Codex below the human revert rate and Devin above it",
            "grade": "moderate",
            "boundary": "33,580 AIDev pull requests in [132] and 37,623 provenance-labelled pull requests in [133], 2025 agents. The two studies count reverts differently",
            "role": "key",
            "sources": [
                {
                    "n": 132,
                    "title": "When AI Code Doesn’t Stick: An Empirical Study on Reverted Changes Introduced by AI Coding Agents",
                    "url": "https://consensus.app/papers/details/ec1903459026515eb40370d85ec929fe/?utm_source=claude_desktop",
                    "authors": "Issam Oukhay et al.",
                    "year": 2026
                },
                {
                    "n": 133,
                    "title": "Not All Agents Are Equal: Code Quality and Post-Merge Maintenance Across Five Autonomous Coding Agents in the Wild",
                    "url": "https://consensus.app/papers/details/1f4d21ffe9f45d0ea1f56b2bd246aceb/?utm_source=claude_desktop",
                    "authors": "Obada Kraishan",
                    "year": 2026
                }
            ]
        }
    ],
    "What do developers do with most suggestions they view?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-25",
            "claim": "Most inline AI suggestions go unused: over 75 percent of the suggestions a developer looks at are discarded",
            "grade": "moderate",
            "boundary": "Eye tracking on 33 professional and student developers with an inline suggestion tool in a study published in 2026 in [26]. A survey of 410 developers in [39] reports that initial suggestions are not accepted at a high rate",
            "role": "key",
            "sources": [
                {
                    "n": 26,
                    "title": "An Eye for AI: Eye-Tracking the Micro-Interruptions of GenAI Code Suggestions",
                    "url": "https://consensus.app/papers/details/84966fe3e6945b1fb415fd77648e48a7/?utm_source=claude_desktop",
                    "authors": "Tarek Alakmeh et al.",
                    "year": 2026
                },
                {
                    "n": 39,
                    "title": "A Large-Scale Survey on the Usability of AI Programming Assistants: Successes and Challenges",
                    "url": "https://consensus.app/papers/details/64fb4f3a5e665074b57a5567e0867304/?utm_source=claude_desktop",
                    "authors": "Jenny T Liang et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What do engineers report LLM comments cost less of?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-50",
            "claim": "Engineers find LLM review feedback less emotionally costly than peer feedback, but its excess detail raises their cognitive load, and they adopt it only as far as they trust it and it has the context",
            "grade": "moderate",
            "boundary": "Interviews with 20 engineers about ChatGPT-4o reviews in two studies by the same authors in [70] and [71], 2025, so not independent. Self-report",
            "role": "key",
            "sources": [
                {
                    "n": 70,
                    "title": "Human and Machine: How Software Engineers Perceive and Engage with AI-Assisted Code Reviews Compared to Their Peers",
                    "url": "https://consensus.app/papers/details/386c4f9791895f4292bc853caa6825e7/?utm_source=claude_desktop",
                    "authors": "Adam Alami et al.",
                    "year": 2025
                },
                {
                    "n": 71,
                    "title": "Engagement in Code Review: Emotional, Behavioral, and Cognitive Dimensions in Peer vs. LLM Interactions",
                    "url": "https://consensus.app/papers/details/78b3579badea5aac980c332f58779cc2/?utm_source=claude_desktop",
                    "authors": "Adam Alami et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What do most AI-generated pull requests actually receive?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-32",
            "claim": "Most AI-generated pull requests receive no human review, and the reviews they do receive are dominated by AI agents",
            "grade": "moderate",
            "boundary": "Three analyses in [49], [50] and [51], all on the AIDev dataset of 2024-25 agents, so not independent samples. [50] finds 75.8 percent without a recorded human review L3: [80] confirms the pattern on AIDev with code ownership added, and [81] saw automated review overtake human review in one enterprise.",
            "role": "key",
            "sources": [
                {
                    "n": 49,
                    "title": "These Aren't the Reviews You're Looking For How Humans Review AI-Generated Pull Requests",
                    "url": "https://consensus.app/papers/details/49dceaa4b73b5cbd85c0c8f4478cfb23/?utm_source=claude_desktop",
                    "authors": "Kacper Duma et al.",
                    "year": 2026
                },
                {
                    "n": 50,
                    "title": "AI Coding Agents on GitHub: Repository Popularity as a Hidden Confounder in the Acceptance of 2.4 Million Agent-Authored Pull Requests",
                    "url": "https://consensus.app/papers/details/ffed8d03dcb153088b542c02483da239/?utm_source=claude_desktop",
                    "authors": "Perseus Bhavnagri",
                    "year": 2026
                },
                {
                    "n": 51,
                    "title": "Coding Agents in the Wild: Failure Modes and Rejection Patterns of AI-Generated Pull Requests",
                    "url": "https://consensus.app/papers/details/51f4b4122313536d83592f207d004050/?utm_source=claude_desktop",
                    "authors": "M. Hindi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What do most rejected agent pull requests contain?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-118",
            "claim": "Most rejected agent pull requests are closed without any inline reviewer feedback, 84.2 percent in one study, and missing reviewer engagement is itself a named rejection pattern",
            "grade": "moderate",
            "boundary": "12,433 AIDev pull requests in [51] and 600 analyzed rejections in [53], 2025 agents",
            "role": "key",
            "sources": [
                {
                    "n": 51,
                    "title": "Coding Agents in the Wild: Failure Modes and Rejection Patterns of AI-Generated Pull Requests",
                    "url": "https://consensus.app/papers/details/51f4b4122313536d83592f207d004050/?utm_source=claude_desktop",
                    "authors": "M. Hindi et al.",
                    "year": 2026
                },
                {
                    "n": 53,
                    "title": "Where Do AI Coding Agents Fail? An Empirical Study of Failed Agentic Pull Requests in GitHub",
                    "url": "https://consensus.app/papers/details/53381ddba9175a3bbd994695892e0535/?utm_source=claude_desktop",
                    "authors": "Ramtin Ehsani et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-80",
            "claim": "Maintainers reject agent pull requests because an AI wrote them",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Rejections follow incomplete implementation, inadequate tests and workflow constraints, and surveyed reviewers said AI authorship was not a categorical rejection signal. Serves Pull Request Outcomes",
            "role": "distractor",
            "sources": [
                {
                    "n": 55,
                    "title": "Why Are Agentic Pull Requests Merged or Rejected? An Empirical Study",
                    "url": "https://consensus.app/papers/details/166b021eb3d55864a6e40907d2f90dcd/?utm_source=claude_desktop",
                    "authors": "Sien Reeve Ordonez Peralta et al.",
                    "year": 2026
                },
                {
                    "n": 57,
                    "title": "Do AI-Generated Pull Requests Get Rejected More? (Yes but Why?)",
                    "url": "https://consensus.app/papers/details/c5edc6f944385b359f482f10e95bf44d/?utm_source=claude_desktop",
                    "authors": "Yi-Ru Wang et al.",
                    "year": 2026
                },
                {
                    "n": 72,
                    "title": "Who Pays the Review Cost? Triage, Fairness, and Accountability in AI-authored Pull Requests",
                    "url": "https://consensus.app/papers/details/88245d83dc2f526ba000c7a7a8797804/?utm_source=claude_desktop",
                    "authors": "Md Shamimur Rahman et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What do the generated tests tend to do?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-09",
            "claim": "Tests that an LLM writes for faulty code inherit the fault, so the code and its tests agree on the wrong behavior",
            "grade": "strong",
            "boundary": "Fault detection fell from 25 to 14 percent when tests followed faulty code in agentic workflows in [15]. Real-world bug detection fell 47 percent across 11 models in [16]. Five techniques and Claude Code produced incorrect or incomplete suites in [14], 2025-26",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "Correct According to Whom? Auditing What LLM-Generated Tests Actually Check",
                    "url": "https://consensus.app/papers/details/da1d9ace89bc57f4b151aa90f2dee731/?utm_source=claude_desktop",
                    "authors": "Sarah Dagger",
                    "year": 2026
                },
                {
                    "n": 15,
                    "title": "On the risk of coding before testing: An empirical study on LLM-based test generation workflow",
                    "url": "https://consensus.app/papers/details/cb7075d56dc05da3817041e998e75762/?utm_source=claude_desktop",
                    "authors": "Michael Konstantinou et al.",
                    "year": 2026
                },
                {
                    "n": 16,
                    "title": "Measuring the Influence of Incorrect Code on Test Generation",
                    "url": "https://consensus.app/papers/details/b9177535ccdc500689b6f55c05cb2ca8/?utm_source=claude_desktop",
                    "authors": "Dong Huang et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-39",
            "claim": "If AI-generated code passes its tests, it is correct",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Benchmark tests miss wrong code at scale, property tests fail solutions that unit tests pass, and tests written from faulty code agree with the fault",
            "role": "distractor",
            "sources": [
                {
                    "n": 11,
                    "title": "Is Your Code Generated by ChatGPT Really Correct? Rigorous Evaluation of Large Language Models for Code Generation",
                    "url": "https://consensus.app/papers/details/4010d665ed72563797a40ab2a89696c0/?utm_source=claude_desktop",
                    "authors": "Jiawei Liu et al.",
                    "year": 2023
                },
                {
                    "n": 13,
                    "title": "From Prompts to Properties: Rethinking LLM Code Generation with Property-Based Testing",
                    "url": "https://consensus.app/papers/details/718920c6b39e5d04993803805f09b3e0/?utm_source=claude_desktop",
                    "authors": "Dibyendu Brinto Bose",
                    "year": 2025
                },
                {
                    "n": 14,
                    "title": "Correct According to Whom? Auditing What LLM-Generated Tests Actually Check",
                    "url": "https://consensus.app/papers/details/da1d9ace89bc57f4b151aa90f2dee731/?utm_source=claude_desktop",
                    "authors": "Sarah Dagger",
                    "year": 2026
                },
                {
                    "n": 15,
                    "title": "On the risk of coding before testing: An empirical study on LLM-based test generation workflow",
                    "url": "https://consensus.app/papers/details/cb7075d56dc05da3817041e998e75762/?utm_source=claude_desktop",
                    "authors": "Michael Konstantinou et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What do the tests usually do with the bug?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-09",
            "claim": "Tests that an LLM writes for faulty code inherit the fault, so the code and its tests agree on the wrong behavior",
            "grade": "strong",
            "boundary": "Fault detection fell from 25 to 14 percent when tests followed faulty code in agentic workflows in [15]. Real-world bug detection fell 47 percent across 11 models in [16]. Five techniques and Claude Code produced incorrect or incomplete suites in [14], 2025-26",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "Correct According to Whom? Auditing What LLM-Generated Tests Actually Check",
                    "url": "https://consensus.app/papers/details/da1d9ace89bc57f4b151aa90f2dee731/?utm_source=claude_desktop",
                    "authors": "Sarah Dagger",
                    "year": 2026
                },
                {
                    "n": 15,
                    "title": "On the risk of coding before testing: An empirical study on LLM-based test generation workflow",
                    "url": "https://consensus.app/papers/details/cb7075d56dc05da3817041e998e75762/?utm_source=claude_desktop",
                    "authors": "Michael Konstantinou et al.",
                    "year": 2026
                },
                {
                    "n": 16,
                    "title": "Measuring the Influence of Incorrect Code on Test Generation",
                    "url": "https://consensus.app/papers/details/b9177535ccdc500689b6f55c05cb2ca8/?utm_source=claude_desktop",
                    "authors": "Dong Huang et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-39",
            "claim": "If AI-generated code passes its tests, it is correct",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Benchmark tests miss wrong code at scale, property tests fail solutions that unit tests pass, and tests written from faulty code agree with the fault",
            "role": "distractor",
            "sources": [
                {
                    "n": 11,
                    "title": "Is Your Code Generated by ChatGPT Really Correct? Rigorous Evaluation of Large Language Models for Code Generation",
                    "url": "https://consensus.app/papers/details/4010d665ed72563797a40ab2a89696c0/?utm_source=claude_desktop",
                    "authors": "Jiawei Liu et al.",
                    "year": 2023
                },
                {
                    "n": 13,
                    "title": "From Prompts to Properties: Rethinking LLM Code Generation with Property-Based Testing",
                    "url": "https://consensus.app/papers/details/718920c6b39e5d04993803805f09b3e0/?utm_source=claude_desktop",
                    "authors": "Dibyendu Brinto Bose",
                    "year": 2025
                },
                {
                    "n": 14,
                    "title": "Correct According to Whom? Auditing What LLM-Generated Tests Actually Check",
                    "url": "https://consensus.app/papers/details/da1d9ace89bc57f4b151aa90f2dee731/?utm_source=claude_desktop",
                    "authors": "Sarah Dagger",
                    "year": 2026
                },
                {
                    "n": 15,
                    "title": "On the risk of coding before testing: An empirical study on LLM-based test generation workflow",
                    "url": "https://consensus.app/papers/details/cb7075d56dc05da3817041e998e75762/?utm_source=claude_desktop",
                    "authors": "Michael Konstantinou et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What do these signals do to its merge odds?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-36",
            "claim": "Small agent pull requests with engaged, quick reviewers are more likely to integrate, and large change sizes lower the odds of a merge",
            "grade": "moderate",
            "boundary": "Logistic regression in [59], association rules in [60] and 33,000 PRs in [53], 2025 agents on AIDev L3: outside AIDev, one enterprise in [81] saw merge and revert rates hold steady as automated review overtook human review, and [82] finds that agent review and merge trends flip under equally defensible analysis choices.",
            "role": "key",
            "sources": [
                {
                    "n": 53,
                    "title": "Where Do AI Coding Agents Fail? An Empirical Study of Failed Agentic Pull Requests in GitHub",
                    "url": "https://consensus.app/papers/details/53381ddba9175a3bbd994695892e0535/?utm_source=claude_desktop",
                    "authors": "Ramtin Ehsani et al.",
                    "year": 2026
                },
                {
                    "n": 59,
                    "title": "When AI Teammates Meet Code Review: Collaboration Signals Shaping the Integration of Agent-Authored Pull Requests",
                    "url": "https://consensus.app/papers/details/00e7fbfb4a6452e083d487713c91383a/?utm_source=claude_desktop",
                    "authors": "Costain Nachuma et al.",
                    "year": 2026
                },
                {
                    "n": 60,
                    "title": "Why and When Agentic Pull Requests are (not) Accepted: An Exploratory Study",
                    "url": "https://consensus.app/papers/details/70a810418c705862939a22a582514cb5/?utm_source=claude_desktop",
                    "authors": "M. Strauß et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What do you do first about that call?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-02",
            "claim": "LLMs hallucinate in code: they invent objects, APIs and facts that conflict with the project or the real library, and this is an error class of its own beside logic errors",
            "grade": "strong",
            "boundary": "A thematic taxonomy across several 2023-24 models in [3], 6,701 annotated API misuses on StarCoder-7B, Qwen2.5-Coder-7B and Copilot (2024-25) in [5], and the hallucinated-object pattern in [1]",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Bugs in large language models generated code: an empirical study",
                    "url": "https://consensus.app/papers/details/24b7261ba90a5e2db5576a1d1b601fb7/?utm_source=claude_desktop",
                    "authors": "Florian Tambon et al.",
                    "year": 2024
                },
                {
                    "n": 3,
                    "title": "Beyond Functional Correctness: Exploring Hallucinations in LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/8aee4e1a3b9858628b43b096418e7e3b/?utm_source=claude_desktop",
                    "authors": "Fang Liu et al.",
                    "year": 2024
                },
                {
                    "n": 5,
                    "title": "Identifying and Mitigating API Misuse in Large Language Models",
                    "url": "https://consensus.app/papers/details/3dab90de093d55ee8cc1b78fa355406f/?utm_source=claude_desktop",
                    "authors": "Terry Yue Zhuo et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does acceptance rate measure poorly?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-21",
            "claim": "Acceptance of an AI suggestion is a poor measure of its quality or of trust: when acceptance was used as the reward for showing suggestions, suggestion quality fell",
            "grade": "moderate",
            "boundary": "Copilot telemetry from 535 programmers in 2023 in [33], a critical review of trust research in [32], and 645 ChatGPT snippets whose integration followed contextual fit rather than correctness in [34]",
            "role": "key",
            "sources": [
                {
                    "n": 32,
                    "title": "On the Need to Rethink Trust in AI Assistants for Software Development: A Critical Review",
                    "url": "https://consensus.app/papers/details/46689a09c12c5ef283e143e5bd50e7ef/?utm_source=claude_desktop",
                    "authors": "Sebastian Baltes et al.",
                    "year": 2025
                },
                {
                    "n": 33,
                    "title": "When to Show a Suggestion? Integrating Human Feedback in AI-Assisted Programming",
                    "url": "https://consensus.app/papers/details/8228feabbfe75a21b2b6e96314041b33/?utm_source=claude_desktop",
                    "authors": "Hussein Mozannar et al.",
                    "year": 2023
                },
                {
                    "n": 34,
                    "title": "PatchTrack: A comprehensive analysis of ChatGPT’s influence on pull request outcomes",
                    "url": "https://consensus.app/papers/details/3707ff3439af551eadb753de1afa66ac/?utm_source=claude_desktop",
                    "authors": "Daniel Ogenrwot et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-44",
            "claim": "A high acceptance rate shows that AI suggestions are good",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Acceptance is not a trust or quality measure, and optimizing for it lowered quality",
            "role": "distractor",
            "sources": [
                {
                    "n": 32,
                    "title": "On the Need to Rethink Trust in AI Assistants for Software Development: A Critical Review",
                    "url": "https://consensus.app/papers/details/46689a09c12c5ef283e143e5bd50e7ef/?utm_source=claude_desktop",
                    "authors": "Sebastian Baltes et al.",
                    "year": 2025
                },
                {
                    "n": 33,
                    "title": "When to Show a Suggestion? Integrating Human Feedback in AI-Assisted Programming",
                    "url": "https://consensus.app/papers/details/8228feabbfe75a21b2b6e96314041b33/?utm_source=claude_desktop",
                    "authors": "Hussein Mozannar et al.",
                    "year": 2023
                },
                {
                    "n": 34,
                    "title": "PatchTrack: A comprehensive analysis of ChatGPT’s influence on pull request outcomes",
                    "url": "https://consensus.app/papers/details/3707ff3439af551eadb753de1afa66ac/?utm_source=claude_desktop",
                    "authors": "Daniel Ogenrwot et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does evidence say about such failures?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-03",
            "claim": "Incorrect LLM code is usually a non-trivial error spread across several lines and locations, not a one-token slip, which makes it hard to locate",
            "grade": "moderate",
            "boundary": "Six 2023-24 models on HumanEval in [4]. [2] adds that generated code is shorter yet more complex than canonical solutions. Benchmark tasks, not repositories",
            "role": "key",
            "sources": [
                {
                    "n": 2,
                    "title": "What is wrong with your code generated by large language models? An extensive study",
                    "url": "https://consensus.app/papers/details/562cf8c1f92058efb258d37b211d3e08/?utm_source=claude_desktop",
                    "authors": "Shi-Han Dou et al.",
                    "year": 2024
                },
                {
                    "n": 4,
                    "title": "Towards Understanding the Characteristics of Code Generation Errors Made by Large Language Models",
                    "url": "https://consensus.app/papers/details/934bb5890b5451f185d9949951f9da2f/?utm_source=claude_desktop",
                    "authors": "Zhijie Wang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does eye-tracking evidence say about that assumption?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-16",
            "claim": "Programmers give model-generated code less visual attention than human code, and about half of inline suggestions are never looked at",
            "grade": "moderate",
            "boundary": "Eye tracking on Copilot with 21 participants in 2022 in [25], and on 33 professional and student developers with an inline suggestion tool in a study published in 2026 in [26]. Two designs, one direction",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "How Readable is Model-generated Code? Examining Readability and Visual Inspection of GitHub Copilot",
                    "url": "https://consensus.app/papers/details/e134a5c9e1c65269bbc1569b4c6c42e1/?utm_source=claude_desktop",
                    "authors": "Naser S. Al Madi",
                    "year": 2022
                },
                {
                    "n": 26,
                    "title": "An Eye for AI: Eye-Tracking the Micro-Interruptions of GenAI Code Suggestions",
                    "url": "https://consensus.app/papers/details/84966fe3e6945b1fb415fd77648e48a7/?utm_source=claude_desktop",
                    "authors": "Tarek Alakmeh et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-41",
            "claim": "Developers read AI-generated code carefully before accepting it",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by eye tracking in two generations of tools: less attention to model code, and half of the suggestions never looked at",
            "role": "distractor",
            "sources": [
                {
                    "n": 25,
                    "title": "How Readable is Model-generated Code? Examining Readability and Visual Inspection of GitHub Copilot",
                    "url": "https://consensus.app/papers/details/e134a5c9e1c65269bbc1569b4c6c42e1/?utm_source=claude_desktop",
                    "authors": "Naser S. Al Madi",
                    "year": 2022
                },
                {
                    "n": 26,
                    "title": "An Eye for AI: Eye-Tracking the Micro-Interruptions of GenAI Code Suggestions",
                    "url": "https://consensus.app/papers/details/84966fe3e6945b1fb415fd77648e48a7/?utm_source=claude_desktop",
                    "authors": "Tarek Alakmeh et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does incorrect LLM code usually contain instead?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-03",
            "claim": "Incorrect LLM code is usually a non-trivial error spread across several lines and locations, not a one-token slip, which makes it hard to locate",
            "grade": "moderate",
            "boundary": "Six 2023-24 models on HumanEval in [4]. [2] adds that generated code is shorter yet more complex than canonical solutions. Benchmark tasks, not repositories",
            "role": "key",
            "sources": [
                {
                    "n": 2,
                    "title": "What is wrong with your code generated by large language models? An extensive study",
                    "url": "https://consensus.app/papers/details/562cf8c1f92058efb258d37b211d3e08/?utm_source=claude_desktop",
                    "authors": "Shi-Han Dou et al.",
                    "year": 2024
                },
                {
                    "n": 4,
                    "title": "Towards Understanding the Characteristics of Code Generation Errors Made by Large Language Models",
                    "url": "https://consensus.app/papers/details/934bb5890b5451f185d9949951f9da2f/?utm_source=claude_desktop",
                    "authors": "Zhijie Wang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does it mostly use to predict?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-107",
            "claim": "Whether a developer accepts a completion is predictable from their behavior and history before the code exists: a filter that never saw the code nearly doubled acceptance, from 18.4 to 34.2 percent",
            "grade": "moderate",
            "boundary": "Four months of naturalistic use in [142], 66,329 industrial interactions in [143] and a two-month deployment in [144], 2025-26 completion models. Consistent with `-21`, acceptance tracks the developer as much as the code",
            "role": "key",
            "sources": [
                {
                    "n": 142,
                    "title": "Pre-Filtering Code Suggestions using Developer Behavioral Telemetry to Optimize LLM-Assisted Programming",
                    "url": "https://consensus.app/papers/details/af7dbf06f6505ae698c8ee774435ac3c/?utm_source=claude_desktop",
                    "authors": "Mohammad Nour Al Awad et al.",
                    "year": 2025
                },
                {
                    "n": 143,
                    "title": "Predicting Developer Acceptance of AI-Generated Code Suggestions",
                    "url": "https://consensus.app/papers/details/221f988de4195adfbae0d5e448c632c2/?utm_source=claude_desktop",
                    "authors": "Jing Jiang et al.",
                    "year": 2026
                },
                {
                    "n": 144,
                    "title": "Optimizing LLM Code Suggestions: Feedback-Driven Timing with Lightweight State Bounds",
                    "url": "https://consensus.app/papers/details/7b309e76853c5001ada3613d74d6b861/?utm_source=claude_desktop",
                    "authors": "Mohammad Nour Al Awad et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-44",
            "claim": "A high acceptance rate shows that AI suggestions are good",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Acceptance is not a trust or quality measure, and optimizing for it lowered quality",
            "role": "distractor",
            "sources": [
                {
                    "n": 32,
                    "title": "On the Need to Rethink Trust in AI Assistants for Software Development: A Critical Review",
                    "url": "https://consensus.app/papers/details/46689a09c12c5ef283e143e5bd50e7ef/?utm_source=claude_desktop",
                    "authors": "Sebastian Baltes et al.",
                    "year": 2025
                },
                {
                    "n": 33,
                    "title": "When to Show a Suggestion? Integrating Human Feedback in AI-Assisted Programming",
                    "url": "https://consensus.app/papers/details/8228feabbfe75a21b2b6e96314041b33/?utm_source=claude_desktop",
                    "authors": "Hussein Mozannar et al.",
                    "year": 2023
                },
                {
                    "n": 34,
                    "title": "PatchTrack: A comprehensive analysis of ChatGPT’s influence on pull request outcomes",
                    "url": "https://consensus.app/papers/details/3707ff3439af551eadb753de1afa66ac/?utm_source=claude_desktop",
                    "authors": "Daniel Ogenrwot et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does its success imply about acceptance?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-107",
            "claim": "Whether a developer accepts a completion is predictable from their behavior and history before the code exists: a filter that never saw the code nearly doubled acceptance, from 18.4 to 34.2 percent",
            "grade": "moderate",
            "boundary": "Four months of naturalistic use in [142], 66,329 industrial interactions in [143] and a two-month deployment in [144], 2025-26 completion models. Consistent with `-21`, acceptance tracks the developer as much as the code",
            "role": "key",
            "sources": [
                {
                    "n": 142,
                    "title": "Pre-Filtering Code Suggestions using Developer Behavioral Telemetry to Optimize LLM-Assisted Programming",
                    "url": "https://consensus.app/papers/details/af7dbf06f6505ae698c8ee774435ac3c/?utm_source=claude_desktop",
                    "authors": "Mohammad Nour Al Awad et al.",
                    "year": 2025
                },
                {
                    "n": 143,
                    "title": "Predicting Developer Acceptance of AI-Generated Code Suggestions",
                    "url": "https://consensus.app/papers/details/221f988de4195adfbae0d5e448c632c2/?utm_source=claude_desktop",
                    "authors": "Jing Jiang et al.",
                    "year": 2026
                },
                {
                    "n": 144,
                    "title": "Optimizing LLM Code Suggestions: Feedback-Driven Timing with Lightweight State Bounds",
                    "url": "https://consensus.app/papers/details/7b309e76853c5001ada3613d74d6b861/?utm_source=claude_desktop",
                    "authors": "Mohammad Nour Al Awad et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-44",
            "claim": "A high acceptance rate shows that AI suggestions are good",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Acceptance is not a trust or quality measure, and optimizing for it lowered quality",
            "role": "distractor",
            "sources": [
                {
                    "n": 32,
                    "title": "On the Need to Rethink Trust in AI Assistants for Software Development: A Critical Review",
                    "url": "https://consensus.app/papers/details/46689a09c12c5ef283e143e5bd50e7ef/?utm_source=claude_desktop",
                    "authors": "Sebastian Baltes et al.",
                    "year": 2025
                },
                {
                    "n": 33,
                    "title": "When to Show a Suggestion? Integrating Human Feedback in AI-Assisted Programming",
                    "url": "https://consensus.app/papers/details/8228feabbfe75a21b2b6e96314041b33/?utm_source=claude_desktop",
                    "authors": "Hussein Mozannar et al.",
                    "year": 2023
                },
                {
                    "n": 34,
                    "title": "PatchTrack: A comprehensive analysis of ChatGPT’s influence on pull request outcomes",
                    "url": "https://consensus.app/papers/details/3707ff3439af551eadb753de1afa66ac/?utm_source=claude_desktop",
                    "authors": "Daniel Ogenrwot et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does requesting the explanation and fix do to accuracy?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-13",
            "claim": "LLMs asked whether code meets a natural-language requirement often misclassify correct code as defective, and prompts that require an explanation and a fix raise the misjudgment rate",
            "grade": "moderate",
            "boundary": "Widely used benchmarks and several 2025 models, one study",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "Are LLMs reliable code reviewers? systematic overcorrection in requirement conformance judgement",
                    "url": "https://consensus.app/papers/details/6579a711dddd547cb2961d22f08acd5b/?utm_source=claude_desktop",
                    "authors": "Haolin Jin et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does that difference mostly reflect?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-34",
            "claim": "A merge outcome does not measure whether agent code is correct: only 35.7 percent of rejections were clear agent failures, repository popularity moved the merge rate from 91.58 to 60.05 percent, and merged fixes often did not deliver",
            "grade": "moderate",
            "boundary": "9,799 human-reviewed PRs in [55], 2.7 million PRs in [50], and re-executed performance fixes in [56], 2025 agents",
            "role": "key",
            "sources": [
                {
                    "n": 50,
                    "title": "AI Coding Agents on GitHub: Repository Popularity as a Hidden Confounder in the Acceptance of 2.4 Million Agent-Authored Pull Requests",
                    "url": "https://consensus.app/papers/details/ffed8d03dcb153088b542c02483da239/?utm_source=claude_desktop",
                    "authors": "Perseus Bhavnagri",
                    "year": 2026
                },
                {
                    "n": 55,
                    "title": "Why Are Agentic Pull Requests Merged or Rejected? An Empirical Study",
                    "url": "https://consensus.app/papers/details/166b021eb3d55864a6e40907d2f90dcd/?utm_source=claude_desktop",
                    "authors": "Sien Reeve Ordonez Peralta et al.",
                    "year": 2026
                },
                {
                    "n": 56,
                    "title": "Merged, Not Measured: An Empirical Study of Performance Issues Fixed by Coding Agents",
                    "url": "https://consensus.app/papers/details/9a571a92be545a16a34224ca1a573132/?utm_source=claude_desktop",
                    "authors": "Zhen-Yu Qi et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-47",
            "claim": "A merged AI-generated pull request shows that its code is correct",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Merge tracks the repository's history with the agent, not the content of the fix, and integration follows contextual fit and maintainer trust",
            "role": "distractor",
            "sources": [
                {
                    "n": 34,
                    "title": "PatchTrack: A comprehensive analysis of ChatGPT’s influence on pull request outcomes",
                    "url": "https://consensus.app/papers/details/3707ff3439af551eadb753de1afa66ac/?utm_source=claude_desktop",
                    "authors": "Daniel Ogenrwot et al.",
                    "year": 2026
                },
                {
                    "n": 55,
                    "title": "Why Are Agentic Pull Requests Merged or Rejected? An Empirical Study",
                    "url": "https://consensus.app/papers/details/166b021eb3d55864a6e40907d2f90dcd/?utm_source=claude_desktop",
                    "authors": "Sien Reeve Ordonez Peralta et al.",
                    "year": 2026
                },
                {
                    "n": 56,
                    "title": "Merged, Not Measured: An Empirical Study of Performance Issues Fixed by Coding Agents",
                    "url": "https://consensus.app/papers/details/9a571a92be545a16a34224ca1a573132/?utm_source=claude_desktop",
                    "authors": "Zhen-Yu Qi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does that feedback tend to do?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-72",
            "claim": "Feeding surviving mutants back to the model makes its generated tests catch more faults: up to 28 percent more faulty snippets were detected, and engineers at Meta accepted 73 percent of mutation-guided tests",
            "grade": "moderate",
            "boundary": "Codex-era and 2025 models in [102] and [95], and an industrial deployment on 10,795 Kotlin classes in 2025 in [103]",
            "role": "key",
            "sources": [
                {
                    "n": 95,
                    "title": "Mutation-Guided Unit Test Generation With a Large Language Model",
                    "url": "https://consensus.app/papers/details/1294c8851429553fa813ae4994584a5f/?utm_source=claude_desktop",
                    "authors": "Guan-Cheng Wang et al.",
                    "year": 2025
                },
                {
                    "n": 102,
                    "title": "Effective Test Generation Using Pre-trained Large Language Models and Mutation Testing",
                    "url": "https://consensus.app/papers/details/1b503a28fcfc5f448ba8fe96e8543460/?utm_source=claude_desktop",
                    "authors": "Arghavan Moradi Dakhel et al.",
                    "year": 2023
                },
                {
                    "n": 103,
                    "title": "Mutation-Guided LLM-based Test Generation at Meta",
                    "url": "https://consensus.app/papers/details/56fb7d542b9c58cb83ba3a12c69261d0/?utm_source=claude_desktop",
                    "authors": "Mark Harman et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does that miss for your codebase?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-64",
            "claim": "Generated code fails far more often when the task depends on code outside the single class or function, and bugs on real projects are distributed differently from bugs on benchmarks",
            "grade": "moderate",
            "boundary": "Copilot, Tabnine, ChatGPT and Bard on 100 real Java methods in 2024 in [89], and a real-world benchmark for nine 2023-24 models in [2]",
            "role": "key",
            "sources": [
                {
                    "n": 2,
                    "title": "What is wrong with your code generated by large language models? An extensive study",
                    "url": "https://consensus.app/papers/details/562cf8c1f92058efb258d37b211d3e08/?utm_source=claude_desktop",
                    "authors": "Shi-Han Dou et al.",
                    "year": 2024
                },
                {
                    "n": 89,
                    "title": "Generating Java Methods: An Empirical Assessment of Four AI-Based Code Assistants",
                    "url": "https://consensus.app/papers/details/05430a428b0c5b91a299ca3ac90ec4c9/?utm_source=claude_desktop",
                    "authors": "Vincenzo Corso et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does that step reliably add?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-10",
            "claim": "Prompted self-correction without external feedback does not reliably improve LLM output, while self-repair driven by reliable external feedback such as test results does",
            "grade": "strong",
            "boundary": "A critical survey in [18], GPT-3.5 and GPT-4 on APPS in 2023 in [19], and seven 2025 models (Llama 3 and 4, Qwen3, Gemini 2.5) gaining 4.9 to 30 points from execution errors in [21]",
            "role": "key",
            "sources": [
                {
                    "n": 18,
                    "title": "When Can LLMs Actually Correct Their Own Mistakes? A Critical Survey of Self-Correction of LLMs",
                    "url": "https://consensus.app/papers/details/0b4b3d8d456a561dba463d2c33d1cb35/?utm_source=claude_desktop",
                    "authors": "Ryo Kamoi et al.",
                    "year": 2024
                },
                {
                    "n": 19,
                    "title": "Demystifying GPT Self-Repair for Code Generation",
                    "url": "https://consensus.app/papers/details/14e0a4deba8351b18a2da6b1ae70dc79/?utm_source=claude_desktop",
                    "authors": "Theo X. Olausson et al.",
                    "year": 2023
                },
                {
                    "n": 21,
                    "title": "How Many Tries Does It Take? Iterative Self-Repair in LLM Code Generation Across Model Scales and Benchmarks",
                    "url": "https://consensus.app/papers/details/d6ac6a8419005cef8321d69e1cede137/?utm_source=claude_desktop",
                    "authors": "Johin Johny Arimbur",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-40",
            "claim": "Asking the same model to review its own code catches its mistakes",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Prompted self-correction without external feedback is not shown to work, models detect their own errors poorly, and a binary self-gate drifted into rubber-stamping while correctness fell",
            "role": "distractor",
            "sources": [
                {
                    "n": 18,
                    "title": "When Can LLMs Actually Correct Their Own Mistakes? A Critical Survey of Self-Correction of LLMs",
                    "url": "https://consensus.app/papers/details/0b4b3d8d456a561dba463d2c33d1cb35/?utm_source=claude_desktop",
                    "authors": "Ryo Kamoi et al.",
                    "year": 2024
                },
                {
                    "n": 20,
                    "title": "Helping LLMs Improve Code Generation Using Feedback from Testing and Static Analysis",
                    "url": "https://consensus.app/papers/details/6ea70c4e7dd45c8583fe86efd7000f6e/?utm_source=claude_desktop",
                    "authors": "Greta Dolcetti et al.",
                    "year": 2024
                },
                {
                    "n": 23,
                    "title": "When AI Reviews Its Own Code: Recursive Self-Training Collapse in Code LLMs",
                    "url": "https://consensus.app/papers/details/cd980c411cdc5e3a85618433cbe8e7b1/?utm_source=claude_desktop",
                    "authors": "Xin-Yuan Song et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does that tell you about acceptance rates?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-107",
            "claim": "Whether a developer accepts a completion is predictable from their behavior and history before the code exists: a filter that never saw the code nearly doubled acceptance, from 18.4 to 34.2 percent",
            "grade": "moderate",
            "boundary": "Four months of naturalistic use in [142], 66,329 industrial interactions in [143] and a two-month deployment in [144], 2025-26 completion models. Consistent with `-21`, acceptance tracks the developer as much as the code",
            "role": "key",
            "sources": [
                {
                    "n": 142,
                    "title": "Pre-Filtering Code Suggestions using Developer Behavioral Telemetry to Optimize LLM-Assisted Programming",
                    "url": "https://consensus.app/papers/details/af7dbf06f6505ae698c8ee774435ac3c/?utm_source=claude_desktop",
                    "authors": "Mohammad Nour Al Awad et al.",
                    "year": 2025
                },
                {
                    "n": 143,
                    "title": "Predicting Developer Acceptance of AI-Generated Code Suggestions",
                    "url": "https://consensus.app/papers/details/221f988de4195adfbae0d5e448c632c2/?utm_source=claude_desktop",
                    "authors": "Jing Jiang et al.",
                    "year": 2026
                },
                {
                    "n": 144,
                    "title": "Optimizing LLM Code Suggestions: Feedback-Driven Timing with Lightweight State Bounds",
                    "url": "https://consensus.app/papers/details/7b309e76853c5001ada3613d74d6b861/?utm_source=claude_desktop",
                    "authors": "Mohammad Nour Al Awad et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-44",
            "claim": "A high acceptance rate shows that AI suggestions are good",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Acceptance is not a trust or quality measure, and optimizing for it lowered quality",
            "role": "distractor",
            "sources": [
                {
                    "n": 32,
                    "title": "On the Need to Rethink Trust in AI Assistants for Software Development: A Critical Review",
                    "url": "https://consensus.app/papers/details/46689a09c12c5ef283e143e5bd50e7ef/?utm_source=claude_desktop",
                    "authors": "Sebastian Baltes et al.",
                    "year": 2025
                },
                {
                    "n": 33,
                    "title": "When to Show a Suggestion? Integrating Human Feedback in AI-Assisted Programming",
                    "url": "https://consensus.app/papers/details/8228feabbfe75a21b2b6e96314041b33/?utm_source=claude_desktop",
                    "authors": "Hussein Mozannar et al.",
                    "year": 2023
                },
                {
                    "n": 34,
                    "title": "PatchTrack: A comprehensive analysis of ChatGPT’s influence on pull request outcomes",
                    "url": "https://consensus.app/papers/details/3707ff3439af551eadb753de1afa66ac/?utm_source=claude_desktop",
                    "authors": "Daniel Ogenrwot et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does the clean run tell you about correctness?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-63",
            "claim": "Most incorrect generated programs run and return a wrong answer rather than failing to build: of 4,066 ChatGPT programs, 1,082 gave wrong output and 177 failed to compile or crashed",
            "grade": "moderate",
            "boundary": "ChatGPT (GPT-3.5) in 2023 on 2,033 tasks in Java and Python in [86]. [4] finds the errors of six 2023-24 models non-trivial and spread over several lines",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "Towards Understanding the Characteristics of Code Generation Errors Made by Large Language Models",
                    "url": "https://consensus.app/papers/details/934bb5890b5451f185d9949951f9da2f/?utm_source=claude_desktop",
                    "authors": "Zhijie Wang et al.",
                    "year": 2024
                },
                {
                    "n": 86,
                    "title": "Refining ChatGPT-Generated Code: Characterizing and Mitigating Code Quality Issues",
                    "url": "https://consensus.app/papers/details/355494740f485f46b9a4f1724fb1273e/?utm_source=claude_desktop",
                    "authors": "Yue Liu et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What does the evidence predict for user satisfaction?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-81",
            "claim": "Making people commit to their own judgment before they see the AI answer reduces overreliance more than an explanation does, and people rate those designs least favorably",
            "grade": "moderate",
            "boundary": "Non-code decision tasks, 199 participants in 2021 in [105] and two studies of 264 and 210 participants in 2025 in [106]. It speaks to how a review is set up, not to code specifically",
            "role": "key",
            "sources": [
                {
                    "n": 105,
                    "title": "To Trust or to Think",
                    "url": "https://consensus.app/papers/details/67a3fad12a305f21bfd17cbe33933b0a/?utm_source=claude_desktop",
                    "authors": "Maja Malaya et al.",
                    "year": 2021
                },
                {
                    "n": 106,
                    "title": "Cognitive Forcing for Better Decision-Making: Reducing Overreliance on AI Systems Through Partial Explanations",
                    "url": "https://consensus.app/papers/details/57acb4f311c95d2f854e97eeb32bc5a0/?utm_source=claude_desktop",
                    "authors": "S. de Jong et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does the evidence say about such methods?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-64",
            "claim": "Generated code fails far more often when the task depends on code outside the single class or function, and bugs on real projects are distributed differently from bugs on benchmarks",
            "grade": "moderate",
            "boundary": "Copilot, Tabnine, ChatGPT and Bard on 100 real Java methods in 2024 in [89], and a real-world benchmark for nine 2023-24 models in [2]",
            "role": "key",
            "sources": [
                {
                    "n": 2,
                    "title": "What is wrong with your code generated by large language models? An extensive study",
                    "url": "https://consensus.app/papers/details/562cf8c1f92058efb258d37b211d3e08/?utm_source=claude_desktop",
                    "authors": "Shi-Han Dou et al.",
                    "year": 2024
                },
                {
                    "n": 89,
                    "title": "Generating Java Methods: An Empirical Assessment of Four AI-Based Code Assistants",
                    "url": "https://consensus.app/papers/details/05430a428b0c5b91a299ca3ac90ec4c9/?utm_source=claude_desktop",
                    "authors": "Vincenzo Corso et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does the evidence say about these bugs?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-03",
            "claim": "Incorrect LLM code is usually a non-trivial error spread across several lines and locations, not a one-token slip, which makes it hard to locate",
            "grade": "moderate",
            "boundary": "Six 2023-24 models on HumanEval in [4]. [2] adds that generated code is shorter yet more complex than canonical solutions. Benchmark tasks, not repositories",
            "role": "key",
            "sources": [
                {
                    "n": 2,
                    "title": "What is wrong with your code generated by large language models? An extensive study",
                    "url": "https://consensus.app/papers/details/562cf8c1f92058efb258d37b211d3e08/?utm_source=claude_desktop",
                    "authors": "Shi-Han Dou et al.",
                    "year": 2024
                },
                {
                    "n": 4,
                    "title": "Towards Understanding the Characteristics of Code Generation Errors Made by Large Language Models",
                    "url": "https://consensus.app/papers/details/934bb5890b5451f185d9949951f9da2f/?utm_source=claude_desktop",
                    "authors": "Zhijie Wang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does the evidence say labels change?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-92",
            "claim": "Without a label, developers often fail to recognize that code came from an LLM, and a provenance label raised their attention and workload rather than the thoroughness of their review",
            "grade": "moderate",
            "boundary": "Eye tracking on 28 participants validating Copilot code in 2024 in [122], where awareness also raised performance and search, and a Wizard-of-Oz review study in 2026 in [123], where thoroughness did not change but fixation time rose",
            "role": "key",
            "sources": [
                {
                    "n": 122,
                    "title": "A Study on Developer Behaviors for Validating and Repairing LLM-Generated Code Using Eye Tracking and IDE Actions",
                    "url": "https://consensus.app/papers/details/f6cfc3e3c7de556e961b8a0fcb9dcfae/?utm_source=claude_desktop",
                    "authors": "Ningzhi Tang et al.",
                    "year": 2024
                },
                {
                    "n": 123,
                    "title": "Same Scrutiny, More Time: Eye Tracking Insights into Reviewing LLM-Labelled Code",
                    "url": "https://consensus.app/papers/details/6b16c9169c1c5925b222de223b3f5a49/?utm_source=claude_desktop",
                    "authors": "Ranim Khojah et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-42",
            "claim": "Reviewers scrutinize code harder once they know that it is AI-generated",
            "grade": "contested",
            "boundary": "Regraded from folklore in pass 6. The provenance label had no effect on acceptance in [27], reviewers were more positive toward agent pull requests in [10], and model code drew less visual attention in [25]. Yet awareness raised search and performance in [122], and the label raised fixation time without raising thoroughness in [123]. The outcome measured decides. Serves Human Review",
            "role": "distractor",
            "sources": [
                {
                    "n": 10,
                    "title": "More Code, Less Reuse: Investigation on Code Quality and Reviewer Sentiment towards AI-generated Pull Requests",
                    "url": "https://consensus.app/papers/details/78689d2069d658c084912ec2dc0024ec/?utm_source=claude_desktop",
                    "authors": "Hao Huang et al.",
                    "year": 2026
                },
                {
                    "n": 25,
                    "title": "How Readable is Model-generated Code? Examining Readability and Visual Inspection of GitHub Copilot",
                    "url": "https://consensus.app/papers/details/e134a5c9e1c65269bbc1569b4c6c42e1/?utm_source=claude_desktop",
                    "authors": "Naser S. Al Madi",
                    "year": 2022
                },
                {
                    "n": 27,
                    "title": "The Effect of Complexity and Provenance on Code Review Decisions: Evidence from a Controlled Experiment",
                    "url": "https://consensus.app/papers/details/de38bd7fac6b503da30eb6185c0d7d95/?utm_source=claude_desktop",
                    "authors": "Neha Singh et al.",
                    "year": 2026
                },
                {
                    "n": 122,
                    "title": "A Study on Developer Behaviors for Validating and Repairing LLM-Generated Code Using Eye Tracking and IDE Actions",
                    "url": "https://consensus.app/papers/details/f6cfc3e3c7de556e961b8a0fcb9dcfae/?utm_source=claude_desktop",
                    "authors": "Ningzhi Tang et al.",
                    "year": 2024
                },
                {
                    "n": 123,
                    "title": "Same Scrutiny, More Time: Eye Tracking Insights into Reviewing LLM-Labelled Code",
                    "url": "https://consensus.app/papers/details/6b16c9169c1c5925b222de223b3f5a49/?utm_source=claude_desktop",
                    "authors": "Ranim Khojah et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does the evidence say they will struggle with?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-93",
            "claim": "Beginning programmers judge LLM-generated code poorly: CS1 students understood the generated implementation on only 32.5 percent of tasks, and automation bias was one of the named barriers",
            "grade": "moderate",
            "boundary": "32 CS1 students on 160 tasks in 2025 in [124], and 120 beginners evaluating code from a 2023 model in [125]. Students, not professional reviewers",
            "role": "key",
            "sources": [
                {
                    "n": 124,
                    "title": "\"I Would Have Written My Code Differently\": Beginners Struggle to Understand LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/5a84eb0eab1c5a3baf17cc92adcae33b/?utm_source=claude_desktop",
                    "authors": "Yangtian Zi et al.",
                    "year": 2025
                },
                {
                    "n": 125,
                    "title": "How Beginning Programmers and Code LLMs (Mis)read Each Other",
                    "url": "https://consensus.app/papers/details/a9c70cabee965d588b487af42c2b6b65/?utm_source=claude_desktop",
                    "authors": "S. Nguyen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What does the research say this reliably achieves?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-10",
            "claim": "Prompted self-correction without external feedback does not reliably improve LLM output, while self-repair driven by reliable external feedback such as test results does",
            "grade": "strong",
            "boundary": "A critical survey in [18], GPT-3.5 and GPT-4 on APPS in 2023 in [19], and seven 2025 models (Llama 3 and 4, Qwen3, Gemini 2.5) gaining 4.9 to 30 points from execution errors in [21]",
            "role": "key",
            "sources": [
                {
                    "n": 18,
                    "title": "When Can LLMs Actually Correct Their Own Mistakes? A Critical Survey of Self-Correction of LLMs",
                    "url": "https://consensus.app/papers/details/0b4b3d8d456a561dba463d2c33d1cb35/?utm_source=claude_desktop",
                    "authors": "Ryo Kamoi et al.",
                    "year": 2024
                },
                {
                    "n": 19,
                    "title": "Demystifying GPT Self-Repair for Code Generation",
                    "url": "https://consensus.app/papers/details/14e0a4deba8351b18a2da6b1ae70dc79/?utm_source=claude_desktop",
                    "authors": "Theo X. Olausson et al.",
                    "year": 2023
                },
                {
                    "n": 21,
                    "title": "How Many Tries Does It Take? Iterative Self-Repair in LLM Code Generation Across Model Scales and Benchmarks",
                    "url": "https://consensus.app/papers/details/d6ac6a8419005cef8321d69e1cede137/?utm_source=claude_desktop",
                    "authors": "Johin Johny Arimbur",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-40",
            "claim": "Asking the same model to review its own code catches its mistakes",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Prompted self-correction without external feedback is not shown to work, models detect their own errors poorly, and a binary self-gate drifted into rubber-stamping while correctness fell",
            "role": "distractor",
            "sources": [
                {
                    "n": 18,
                    "title": "When Can LLMs Actually Correct Their Own Mistakes? A Critical Survey of Self-Correction of LLMs",
                    "url": "https://consensus.app/papers/details/0b4b3d8d456a561dba463d2c33d1cb35/?utm_source=claude_desktop",
                    "authors": "Ryo Kamoi et al.",
                    "year": 2024
                },
                {
                    "n": 20,
                    "title": "Helping LLMs Improve Code Generation Using Feedback from Testing and Static Analysis",
                    "url": "https://consensus.app/papers/details/6ea70c4e7dd45c8583fe86efd7000f6e/?utm_source=claude_desktop",
                    "authors": "Greta Dolcetti et al.",
                    "year": 2024
                },
                {
                    "n": 23,
                    "title": "When AI Reviews Its Own Code: Recursive Self-Training Collapse in Code LLMs",
                    "url": "https://consensus.app/papers/details/cd980c411cdc5e3a85618433cbe8e7b1/?utm_source=claude_desktop",
                    "authors": "Xin-Yuan Song et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does this pattern illustrate?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-07",
            "claim": "Agent-authored pull requests miss reuse opportunities and carry more redundancy than human ones, while reviewers react to them with more neutral or positive sentiment",
            "grade": "moderate",
            "boundary": "One mining study on the AIDev dataset of 2025 agents. The sentiment gap is the finding a reviewer can act on",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "More Code, Less Reuse: Investigation on Code Quality and Reviewer Sentiment towards AI-generated Pull Requests",
                    "url": "https://consensus.app/papers/details/78689d2069d658c084912ec2dc0024ec/?utm_source=claude_desktop",
                    "authors": "Hao Huang et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-78",
            "claim": "A tidy, plausible AI-generated change needs less review",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Agent pull requests carried more redundancy while reviewers reacted more positively, and repeat reviewers approved more and commented less while the pull requests did not get easier. Serves Human Review",
            "role": "distractor",
            "sources": [
                {
                    "n": 10,
                    "title": "More Code, Less Reuse: Investigation on Code Quality and Reviewer Sentiment towards AI-generated Pull Requests",
                    "url": "https://consensus.app/papers/details/78689d2069d658c084912ec2dc0024ec/?utm_source=claude_desktop",
                    "authors": "Hao Huang et al.",
                    "year": 2026
                },
                {
                    "n": 79,
                    "title": "Habituation at the Gate: Rising Approval and Declining Scrutiny in Human Review of AI Agent Code",
                    "url": "https://consensus.app/papers/details/78f883481e46588492f7719b59914ff4/?utm_source=claude_desktop",
                    "authors": "Hao-Ran Yu et al.",
                    "year": 2026
                },
                {
                    "n": 80,
                    "title": "On Autopilot? An Empirical Study of Human–AI Teaming and Review Practices in Open Source",
                    "url": "https://consensus.app/papers/details/45f84a8e467a549e887719284fba374d/?utm_source=claude_desktop",
                    "authors": "Haoyu Gao et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does this self-review step reliably achieve?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-10",
            "claim": "Prompted self-correction without external feedback does not reliably improve LLM output, while self-repair driven by reliable external feedback such as test results does",
            "grade": "strong",
            "boundary": "A critical survey in [18], GPT-3.5 and GPT-4 on APPS in 2023 in [19], and seven 2025 models (Llama 3 and 4, Qwen3, Gemini 2.5) gaining 4.9 to 30 points from execution errors in [21]",
            "role": "key",
            "sources": [
                {
                    "n": 18,
                    "title": "When Can LLMs Actually Correct Their Own Mistakes? A Critical Survey of Self-Correction of LLMs",
                    "url": "https://consensus.app/papers/details/0b4b3d8d456a561dba463d2c33d1cb35/?utm_source=claude_desktop",
                    "authors": "Ryo Kamoi et al.",
                    "year": 2024
                },
                {
                    "n": 19,
                    "title": "Demystifying GPT Self-Repair for Code Generation",
                    "url": "https://consensus.app/papers/details/14e0a4deba8351b18a2da6b1ae70dc79/?utm_source=claude_desktop",
                    "authors": "Theo X. Olausson et al.",
                    "year": 2023
                },
                {
                    "n": 21,
                    "title": "How Many Tries Does It Take? Iterative Self-Repair in LLM Code Generation Across Model Scales and Benchmarks",
                    "url": "https://consensus.app/papers/details/d6ac6a8419005cef8321d69e1cede137/?utm_source=claude_desktop",
                    "authors": "Johin Johny Arimbur",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-40",
            "claim": "Asking the same model to review its own code catches its mistakes",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Prompted self-correction without external feedback is not shown to work, models detect their own errors poorly, and a binary self-gate drifted into rubber-stamping while correctness fell",
            "role": "distractor",
            "sources": [
                {
                    "n": 18,
                    "title": "When Can LLMs Actually Correct Their Own Mistakes? A Critical Survey of Self-Correction of LLMs",
                    "url": "https://consensus.app/papers/details/0b4b3d8d456a561dba463d2c33d1cb35/?utm_source=claude_desktop",
                    "authors": "Ryo Kamoi et al.",
                    "year": 2024
                },
                {
                    "n": 20,
                    "title": "Helping LLMs Improve Code Generation Using Feedback from Testing and Static Analysis",
                    "url": "https://consensus.app/papers/details/6ea70c4e7dd45c8583fe86efd7000f6e/?utm_source=claude_desktop",
                    "authors": "Greta Dolcetti et al.",
                    "year": 2024
                },
                {
                    "n": 23,
                    "title": "When AI Reviews Its Own Code: Recursive Self-Training Collapse in Code LLMs",
                    "url": "https://consensus.app/papers/details/cd980c411cdc5e3a85618433cbe8e7b1/?utm_source=claude_desktop",
                    "authors": "Xin-Yuan Song et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What else commonly gets agent changes reverted?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-100",
            "claim": "Agent changes are reverted mostly for unintended side effects and overengineering rather than for plain functional errors: 22.3, 22.1 and 17.7 percent of 500 reverting commits",
            "grade": "moderate",
            "boundary": "500 manually analyzed reverting commits from five 2025 agents, one study",
            "role": "key",
            "sources": [
                {
                    "n": 132,
                    "title": "When AI Code Doesn’t Stick: An Empirical Study on Reverted Changes Introduced by AI Coding Agents",
                    "url": "https://consensus.app/papers/details/ec1903459026515eb40370d85ec929fe/?utm_source=claude_desktop",
                    "authors": "Issam Oukhay et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What else do those labels reflect?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-98",
            "claim": "Whether developers act on a review bot's comment reflects workflow pressure as much as the comment's quality, so resolution rates are a noisy measure of usefulness",
            "grade": "moderate",
            "boundary": "2,604 labelled bot comments at Beko in 2026, with LLM judges agreeing with the labels only 0.44 to 0.62 of the time, one study and a director interview",
            "role": "key",
            "sources": [
                {
                    "n": 131,
                    "title": "Understanding the Limits of Automated Evaluation for Code Review Bots in Practice",
                    "url": "https://consensus.app/papers/details/77addf2abf2d56b48c8b5c02f3492c5c/?utm_source=claude_desktop",
                    "authors": "Veli Karakaya et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What else rose with temperature in a 2026 study?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-90",
            "claim": "Correct solutions from the same model to the same task can differ widely in memory behavior at runtime, and the spread grows with sampling temperature even as pass rates rise",
            "grade": "moderate",
            "boundary": "Several 2025-26 models on BigOBench and CodeContests, one study",
            "role": "key",
            "sources": [
                {
                    "n": 121,
                    "title": "Correctness isn’t Efficiency: Runtime Memory Divergence in LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/377a1acb61735da98a122ee14253bb10/?utm_source=claude_desktop",
                    "authors": "P. Rajput et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What error did LLMs often make here?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-13",
            "claim": "LLMs asked whether code meets a natural-language requirement often misclassify correct code as defective, and prompts that require an explanation and a fix raise the misjudgment rate",
            "grade": "moderate",
            "boundary": "Widely used benchmarks and several 2025 models, one study",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "Are LLMs reliable code reviewers? systematic overcorrection in requirement conformance judgement",
                    "url": "https://consensus.app/papers/details/6579a711dddd547cb2961d22f08acd5b/?utm_source=claude_desktop",
                    "authors": "Haolin Jin et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What fails most often before any test runs?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-71",
            "claim": "LLM-generated test suites often fail to compile because the model invents symbols, APIs and dependencies, at up to 86 percent of class-level suites, and suites that pass still carry wrong assertions and test smells",
            "grade": "moderate",
            "boundary": "GPT-3.5, GPT-4, Mistral 7B and Mixtral 8x7B on 216,300 tests in [100], and ChatGPT in 2024, where most execution failures came from incorrect assertions, in [101]",
            "role": "key",
            "sources": [
                {
                    "n": 100,
                    "title": "Prompt engineering in LLMs for automated unit test generation: A large-scale study",
                    "url": "https://consensus.app/papers/details/a6f9757d6cec5181a3cbcae56d0354c8/?utm_source=claude_desktop",
                    "authors": "Wendkûuni C. Ouédraogo et al.",
                    "year": 2026
                },
                {
                    "n": 101,
                    "title": "Evaluating and Improving ChatGPT for Unit Test Generation",
                    "url": "https://consensus.app/papers/details/5224ccc30a2458b3966b88f519330d29/?utm_source=claude_desktop",
                    "authors": "Zhi-Qiang Yuan et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What feedback do most closures give you?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-118",
            "claim": "Most rejected agent pull requests are closed without any inline reviewer feedback, 84.2 percent in one study, and missing reviewer engagement is itself a named rejection pattern",
            "grade": "moderate",
            "boundary": "12,433 AIDev pull requests in [51] and 600 analyzed rejections in [53], 2025 agents",
            "role": "key",
            "sources": [
                {
                    "n": 51,
                    "title": "Coding Agents in the Wild: Failure Modes and Rejection Patterns of AI-Generated Pull Requests",
                    "url": "https://consensus.app/papers/details/51f4b4122313536d83592f207d004050/?utm_source=claude_desktop",
                    "authors": "M. Hindi et al.",
                    "year": 2026
                },
                {
                    "n": 53,
                    "title": "Where Do AI Coding Agents Fail? An Empirical Study of Failed Agentic Pull Requests in GitHub",
                    "url": "https://consensus.app/papers/details/53381ddba9175a3bbd994695892e0535/?utm_source=claude_desktop",
                    "authors": "Ramtin Ehsani et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-80",
            "claim": "Maintainers reject agent pull requests because an AI wrote them",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Rejections follow incomplete implementation, inadequate tests and workflow constraints, and surveyed reviewers said AI authorship was not a categorical rejection signal. Serves Pull Request Outcomes",
            "role": "distractor",
            "sources": [
                {
                    "n": 55,
                    "title": "Why Are Agentic Pull Requests Merged or Rejected? An Empirical Study",
                    "url": "https://consensus.app/papers/details/166b021eb3d55864a6e40907d2f90dcd/?utm_source=claude_desktop",
                    "authors": "Sien Reeve Ordonez Peralta et al.",
                    "year": 2026
                },
                {
                    "n": 57,
                    "title": "Do AI-Generated Pull Requests Get Rejected More? (Yes but Why?)",
                    "url": "https://consensus.app/papers/details/c5edc6f944385b359f482f10e95bf44d/?utm_source=claude_desktop",
                    "authors": "Yi-Ru Wang et al.",
                    "year": 2026
                },
                {
                    "n": 72,
                    "title": "Who Pays the Review Cost? Triage, Fairness, and Accountability in AI-authored Pull Requests",
                    "url": "https://consensus.app/papers/details/88245d83dc2f526ba000c7a7a8797804/?utm_source=claude_desktop",
                    "authors": "Md Shamimur Rahman et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What gap did studies find beside such coverage?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-67",
            "claim": "LLM-generated unit tests reach high coverage with much lower mutation scores: about 80 percent coverage against about 35 percent mutation score, and one suite at 100 percent coverage killed 4 percent of mutants",
            "grade": "moderate",
            "boundary": "Several 2024-26 models in [95], [96] and [97]. The gap narrows with mutation feedback. `software_testing-50` grades the same gap for pre-LLM generators",
            "role": "key",
            "sources": [
                {
                    "n": 95,
                    "title": "Mutation-Guided Unit Test Generation With a Large Language Model",
                    "url": "https://consensus.app/papers/details/1294c8851429553fa813ae4994584a5f/?utm_source=claude_desktop",
                    "authors": "Guan-Cheng Wang et al.",
                    "year": 2025
                },
                {
                    "n": 96,
                    "title": "Beyond Coverage: Automatic Test Suite Augmentation for Enhanced Effectiveness using Large Language Models",
                    "url": "https://consensus.app/papers/details/d7e0e78332165c81ab894f666de58c18/?utm_source=claude_desktop",
                    "authors": "Ze-Yu Lu et al.",
                    "year": 2026
                },
                {
                    "n": 97,
                    "title": "GEM: A Framework for Strengthening LLM-Generated Unit Tests Using Mutation Feedback",
                    "url": "https://consensus.app/papers/details/ad306410f72e52458dcff5c7aad26749/?utm_source=claude_desktop",
                    "authors": "Arda Celik et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-68",
            "claim": "High coverage from AI-generated tests shows that the code is well tested",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. The studies name coverage as the metric the field over-weights, then measure suites with high coverage and low mutation scores. Serves Verification & Tests",
            "role": "distractor",
            "sources": [
                {
                    "n": 95,
                    "title": "Mutation-Guided Unit Test Generation With a Large Language Model",
                    "url": "https://consensus.app/papers/details/1294c8851429553fa813ae4994584a5f/?utm_source=claude_desktop",
                    "authors": "Guan-Cheng Wang et al.",
                    "year": 2025
                },
                {
                    "n": 96,
                    "title": "Beyond Coverage: Automatic Test Suite Augmentation for Enhanced Effectiveness using Large Language Models",
                    "url": "https://consensus.app/papers/details/d7e0e78332165c81ab894f666de58c18/?utm_source=claude_desktop",
                    "authors": "Ze-Yu Lu et al.",
                    "year": 2026
                },
                {
                    "n": 97,
                    "title": "GEM: A Framework for Strengthening LLM-Generated Unit Tests Using Mutation Feedback",
                    "url": "https://consensus.app/papers/details/ad306410f72e52458dcff5c7aad26749/?utm_source=claude_desktop",
                    "authors": "Arda Celik et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What happened more often to agent-only reviewed pull requests?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-31",
            "claim": "Pull requests reviewed only by code review agents merged at 45.2 percent against 68.37 percent for human-only review, and 12 of 13 agents had an average signal ratio below 60 percent",
            "grade": "moderate",
            "boundary": "3,109 AIDev pull requests from 2025 agents. Selection into agent-only review is not random L3: outside AIDev, one enterprise in [81] saw merge and revert rates hold steady as automated review overtook human review, and [82] finds that agent review and merge trends flip under equally defensible analysis choices.",
            "role": "key",
            "sources": [
                {
                    "n": 48,
                    "title": "From Industry Claims to Empirical Reality: An Empirical Study of Code Review Agents in Pull Requests",
                    "url": "https://consensus.app/papers/details/266cd832fc69555683dfb09fc87e42d3/?utm_source=claude_desktop",
                    "authors": "Kowshik Chowdhury et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-46",
            "claim": "Code review agents can handle most pull requests without human involvement",
            "grade": "folklore",
            "boundary": "An industry claim of 80 percent, quoted in [48] and contradicted there by a 23-point lower merge rate and low-signal feedback. [46] finds AI suggestions adopted less and wrong more often than human ones",
            "role": "distractor",
            "sources": [
                {
                    "n": 46,
                    "title": "Human-AI Synergy in Agentic Code Review",
                    "url": "https://consensus.app/papers/details/72bec0f3dd0d5b31ad37bbebb81739ee/?utm_source=claude_desktop",
                    "authors": "Su-Zhen Zhong et al.",
                    "year": 2026
                },
                {
                    "n": 48,
                    "title": "From Industry Claims to Empirical Reality: An Empirical Study of Code Review Agents in Pull Requests",
                    "url": "https://consensus.app/papers/details/266cd832fc69555683dfb09fc87e42d3/?utm_source=claude_desktop",
                    "authors": "Kowshik Chowdhury et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What happened on real functions free of leakage?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-70",
            "claim": "On real-world functions whose tests have not leaked into training data, LLM-generated tests are far weaker than on common benchmarks: about 41 percent accurate with a 40 percent mutation score across 12 models",
            "grade": "moderate",
            "boundary": "12 models in 2025 on 3,909 Python functions, against 91.79 percent accuracy on TestEval. One benchmark study",
            "role": "key",
            "sources": [
                {
                    "n": 99,
                    "title": "Benchmarking LLMs for Unit Test Generation from Real-World Functions",
                    "url": "https://consensus.app/papers/details/35889c705c4d57d0a8e727c6f155ff68/?utm_source=claude_desktop",
                    "authors": "Dong Huang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What happened to AI review quality on large diffs?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-115",
            "claim": "AI review quality collapses as the diff grows, and synthetic bugs overstate it: F1 fell from 0.657 on diffs under 10 lines to 0.043 on diffs over 150, and the best model scored 0.847 on injected bugs against 0.066 on real ones",
            "grade": "moderate",
            "boundary": "Five 2026 models including Claude Sonnet 4.6 and GPT-5.4 mini on 150 samples, one study confirmed on a third-party benchmark. Recall on performance bugs was near zero",
            "role": "key",
            "sources": [
                {
                    "n": 156,
                    "title": "Bigger Isn't Always Better: A Comparative Evaluation of LLMs for Automated Code Review",
                    "url": "https://consensus.app/papers/details/75c0e4bb336656eb8cb56ac84f8891e8/?utm_source=claude_desktop",
                    "authors": "Shivam Kumar et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What happened to average closure time in that deployment?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-27",
            "claim": "In one industrial deployment, 73.8 percent of LLM review comments were resolved, yet the average pull request closure time rose from 5 hours 52 minutes to 8 hours 20 minutes",
            "grade": "moderate",
            "boundary": "4,335 pull requests in three projects at one company, a 2024 tool built on Qodo PR Agent. The trend varied by project",
            "role": "key",
            "sources": [
                {
                    "n": 44,
                    "title": "Automated Code Review in Practice",
                    "url": "https://consensus.app/papers/details/8002ff6cc16d5147b5be4c140c43edb0/?utm_source=claude_desktop",
                    "authors": "Umut Cihan et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What happened to average closure time?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-27",
            "claim": "In one industrial deployment, 73.8 percent of LLM review comments were resolved, yet the average pull request closure time rose from 5 hours 52 minutes to 8 hours 20 minutes",
            "grade": "moderate",
            "boundary": "4,335 pull requests in three projects at one company, a 2024 tool built on Qodo PR Agent. The trend varied by project",
            "role": "key",
            "sources": [
                {
                    "n": 44,
                    "title": "Automated Code Review in Practice",
                    "url": "https://consensus.app/papers/details/8002ff6cc16d5147b5be4c140c43edb0/?utm_source=claude_desktop",
                    "authors": "Umut Cihan et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What happened to each reviewer's load when that worked?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-60",
            "claim": "Under an enterprise mandate, AI adoption doubled merged pull requests per engineer, roughly doubled each reviewer's load and moved most review to automation, while merge and revert rates held steady",
            "grade": "moderate",
            "boundary": "802 developers and 196,212 pull requests at one company, 2024-26, mixed model generations, staggered difference-in-differences, one study. The one agent pull request result outside open source",
            "role": "key",
            "sources": [
                {
                    "n": 81,
                    "title": "AI Writes Faster Than Humans Can Review: A Longitudinal Study of an Enterprise 2x Mandate",
                    "url": "https://consensus.app/papers/details/7142827966565cd3a51286f62c24a992/?utm_source=claude_desktop",
                    "authors": "Hao He et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What happened to how well they evaluated the code?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-23",
            "claim": "Making AI code cheaper to validate by execution, through live runtime values or tests that clarify intent, reduces over- and under-reliance and improves correct evaluation",
            "grade": "moderate",
            "boundary": "17 participants with a 2023 assistant in [38], and 15 programmers plus four 2023 models in [37]",
            "role": "key",
            "sources": [
                {
                    "n": 37,
                    "title": "LLM-Based Test-Driven Interactive Code Generation: User Study and Empirical Evaluation",
                    "url": "https://consensus.app/papers/details/991b1050bb035e3eab62b3bb4413177d/?utm_source=claude_desktop",
                    "authors": "Sarah Fakhoury et al.",
                    "year": 2024
                },
                {
                    "n": 38,
                    "title": "Validating AI-Generated Code with Live Programming",
                    "url": "https://consensus.app/papers/details/247f0711a63250f9a29f597872ce015c/?utm_source=claude_desktop",
                    "authors": "Kasra Ferdowsi et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What happened to interpretation time for well-timed ones?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-84",
            "claim": "When a suggestion arrives decides whether it is used: proactive suggestions at workflow boundaries drew 52 percent engagement, mid-task ones were dismissed 62 percent of the time, and hiding suggestions likely to be rejected saves verification time",
            "grade": "moderate",
            "boundary": "229 proactive interventions for 15 developers in a production IDE in 2026 in [109], and Copilot telemetry from 535 programmers in 2023 in [33]",
            "role": "key",
            "sources": [
                {
                    "n": 33,
                    "title": "When to Show a Suggestion? Integrating Human Feedback in AI-Assisted Programming",
                    "url": "https://consensus.app/papers/details/8228feabbfe75a21b2b6e96314041b33/?utm_source=claude_desktop",
                    "authors": "Hussein Mozannar et al.",
                    "year": 2023
                },
                {
                    "n": 109,
                    "title": "Developer Interaction Patterns with Proactive AI: A Five-Day Field Study",
                    "url": "https://consensus.app/papers/details/0daf70b227b5501fadd79da0ab13bd9d/?utm_source=claude_desktop",
                    "authors": "Nadine Kuo et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What happened to maintainers' review load in a 2026 study?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-57",
            "claim": "AI-assisted pull requests from less experienced developers are larger, draw 4.52 times more review comments, are accepted 31 percent less often and stay open 5.16 times longer than those from experienced developers",
            "grade": "moderate",
            "boundary": "22,953 pull requests from 1,719 AIDev contributors, 2025 agents, one study",
            "role": "key",
            "sources": [
                {
                    "n": 78,
                    "title": "Novice Developers Produce Larger Review Overhead for Project Maintainers while Vibe Coding",
                    "url": "https://consensus.app/papers/details/8a50e905c9d9570e892aff0f0866d4aa/?utm_source=claude_desktop",
                    "authors": "Syed Ammar Asdaque et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What happened to merge and revert rates?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-60",
            "claim": "Under an enterprise mandate, AI adoption doubled merged pull requests per engineer, roughly doubled each reviewer's load and moved most review to automation, while merge and revert rates held steady",
            "grade": "moderate",
            "boundary": "802 developers and 196,212 pull requests at one company, 2024-26, mixed model generations, staggered difference-in-differences, one study. The one agent pull request result outside open source",
            "role": "key",
            "sources": [
                {
                    "n": 81,
                    "title": "AI Writes Faster Than Humans Can Review: A Longitudinal Study of an Enterprise 2x Mandate",
                    "url": "https://consensus.app/papers/details/7142827966565cd3a51286f62c24a992/?utm_source=claude_desktop",
                    "authors": "Hao He et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What happened to mid-edit suggestions in a field study?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-84",
            "claim": "When a suggestion arrives decides whether it is used: proactive suggestions at workflow boundaries drew 52 percent engagement, mid-task ones were dismissed 62 percent of the time, and hiding suggestions likely to be rejected saves verification time",
            "grade": "moderate",
            "boundary": "229 proactive interventions for 15 developers in a production IDE in 2026 in [109], and Copilot telemetry from 535 programmers in 2023 in [33]",
            "role": "key",
            "sources": [
                {
                    "n": 33,
                    "title": "When to Show a Suggestion? Integrating Human Feedback in AI-Assisted Programming",
                    "url": "https://consensus.app/papers/details/8228feabbfe75a21b2b6e96314041b33/?utm_source=claude_desktop",
                    "authors": "Hussein Mozannar et al.",
                    "year": 2023
                },
                {
                    "n": 109,
                    "title": "Developer Interaction Patterns with Proactive AI: A Five-Day Field Study",
                    "url": "https://consensus.app/papers/details/0daf70b227b5501fadd79da0ab13bd9d/?utm_source=claude_desktop",
                    "authors": "Nadine Kuo et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What happened to most suggestions they looked at?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-25",
            "claim": "Most inline AI suggestions go unused: over 75 percent of the suggestions a developer looks at are discarded",
            "grade": "moderate",
            "boundary": "Eye tracking on 33 professional and student developers with an inline suggestion tool in a study published in 2026 in [26]. A survey of 410 developers in [39] reports that initial suggestions are not accepted at a high rate",
            "role": "key",
            "sources": [
                {
                    "n": 26,
                    "title": "An Eye for AI: Eye-Tracking the Micro-Interruptions of GenAI Code Suggestions",
                    "url": "https://consensus.app/papers/details/84966fe3e6945b1fb415fd77648e48a7/?utm_source=claude_desktop",
                    "authors": "Tarek Alakmeh et al.",
                    "year": 2026
                },
                {
                    "n": 39,
                    "title": "A Large-Scale Survey on the Usability of AI Programming Assistants: Successes and Challenges",
                    "url": "https://consensus.app/papers/details/64fb4f3a5e665074b57a5567e0867304/?utm_source=claude_desktop",
                    "authors": "Jenny T Liang et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What happened to revert rates there?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-60",
            "claim": "Under an enterprise mandate, AI adoption doubled merged pull requests per engineer, roughly doubled each reviewer's load and moved most review to automation, while merge and revert rates held steady",
            "grade": "moderate",
            "boundary": "802 developers and 196,212 pull requests at one company, 2024-26, mixed model generations, staggered difference-in-differences, one study. The one agent pull request result outside open source",
            "role": "key",
            "sources": [
                {
                    "n": 81,
                    "title": "AI Writes Faster Than Humans Can Review: A Longitudinal Study of an Enterprise 2x Mandate",
                    "url": "https://consensus.app/papers/details/7142827966565cd3a51286f62c24a992/?utm_source=claude_desktop",
                    "authors": "Hao He et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What happened to review in that enterprise?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-60",
            "claim": "Under an enterprise mandate, AI adoption doubled merged pull requests per engineer, roughly doubled each reviewer's load and moved most review to automation, while merge and revert rates held steady",
            "grade": "moderate",
            "boundary": "802 developers and 196,212 pull requests at one company, 2024-26, mixed model generations, staggered difference-in-differences, one study. The one agent pull request result outside open source",
            "role": "key",
            "sources": [
                {
                    "n": 81,
                    "title": "AI Writes Faster Than Humans Can Review: A Longitudinal Study of an Enterprise 2x Mandate",
                    "url": "https://consensus.app/papers/details/7142827966565cd3a51286f62c24a992/?utm_source=claude_desktop",
                    "authors": "Hao He et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What happened to review time?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-61",
            "claim": "Showing AI-suggested fixes to reviewers slowed reviews by over 5 percent in a randomized safety trial, and showing them only to authors removed the slowdown",
            "grade": "moderate",
            "boundary": "One randomized trial at Meta in 2025 with fine-tuned Llama models. Who sees the AI output decides its cost",
            "role": "key",
            "sources": [
                {
                    "n": 83,
                    "title": "AI-Assisted Fixes to Code Review Comments at Scale",
                    "url": "https://consensus.app/papers/details/96d70531cafe57b88a5eea9384dc1741/?utm_source=claude_desktop",
                    "authors": "C. Maddila et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What happened to suggestion quality in Copilot data?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-21",
            "claim": "Acceptance of an AI suggestion is a poor measure of its quality or of trust: when acceptance was used as the reward for showing suggestions, suggestion quality fell",
            "grade": "moderate",
            "boundary": "Copilot telemetry from 535 programmers in 2023 in [33], a critical review of trust research in [32], and 645 ChatGPT snippets whose integration followed contextual fit rather than correctness in [34]",
            "role": "key",
            "sources": [
                {
                    "n": 32,
                    "title": "On the Need to Rethink Trust in AI Assistants for Software Development: A Critical Review",
                    "url": "https://consensus.app/papers/details/46689a09c12c5ef283e143e5bd50e7ef/?utm_source=claude_desktop",
                    "authors": "Sebastian Baltes et al.",
                    "year": 2025
                },
                {
                    "n": 33,
                    "title": "When to Show a Suggestion? Integrating Human Feedback in AI-Assisted Programming",
                    "url": "https://consensus.app/papers/details/8228feabbfe75a21b2b6e96314041b33/?utm_source=claude_desktop",
                    "authors": "Hussein Mozannar et al.",
                    "year": 2023
                },
                {
                    "n": 34,
                    "title": "PatchTrack: A comprehensive analysis of ChatGPT’s influence on pull request outcomes",
                    "url": "https://consensus.app/papers/details/3707ff3439af551eadb753de1afa66ac/?utm_source=claude_desktop",
                    "authors": "Daniel Ogenrwot et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-44",
            "claim": "A high acceptance rate shows that AI suggestions are good",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Acceptance is not a trust or quality measure, and optimizing for it lowered quality",
            "role": "distractor",
            "sources": [
                {
                    "n": 32,
                    "title": "On the Need to Rethink Trust in AI Assistants for Software Development: A Critical Review",
                    "url": "https://consensus.app/papers/details/46689a09c12c5ef283e143e5bd50e7ef/?utm_source=claude_desktop",
                    "authors": "Sebastian Baltes et al.",
                    "year": 2025
                },
                {
                    "n": 33,
                    "title": "When to Show a Suggestion? Integrating Human Feedback in AI-Assisted Programming",
                    "url": "https://consensus.app/papers/details/8228feabbfe75a21b2b6e96314041b33/?utm_source=claude_desktop",
                    "authors": "Hussein Mozannar et al.",
                    "year": 2023
                },
                {
                    "n": 34,
                    "title": "PatchTrack: A comprehensive analysis of ChatGPT’s influence on pull request outcomes",
                    "url": "https://consensus.app/papers/details/3707ff3439af551eadb753de1afa66ac/?utm_source=claude_desktop",
                    "authors": "Daniel Ogenrwot et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What happened to the measured pass rates?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-08",
            "claim": "Benchmark tests overstate the correctness of LLM code: 80 times more tests cut pass rates by up to 28.9 percent and reordered the model ranking",
            "grade": "strong",
            "boundary": "26 models including GPT-4 in 2023 in [11]. [12] finds low branch coverage and mutation scores in the same benchmarks, and [13] finds property tests failing 18 to 23 percent of solutions on StarCoder and CodeLlama",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "Is Your Code Generated by ChatGPT Really Correct? Rigorous Evaluation of Large Language Models for Code Generation",
                    "url": "https://consensus.app/papers/details/4010d665ed72563797a40ab2a89696c0/?utm_source=claude_desktop",
                    "authors": "Jiawei Liu et al.",
                    "year": 2023
                },
                {
                    "n": 12,
                    "title": "Evaluating the Test Adequacy of Benchmarks for LLMs on Code Generation",
                    "url": "https://consensus.app/papers/details/e2231bf014fa55259f22adcb5eac6b2c/?utm_source=claude_desktop",
                    "authors": "Xiangyue Liu et al.",
                    "year": 2025
                },
                {
                    "n": 13,
                    "title": "From Prompts to Properties: Rethinking LLM Code Generation with Property-Based Testing",
                    "url": "https://consensus.app/papers/details/718920c6b39e5d04993803805f09b3e0/?utm_source=claude_desktop",
                    "authors": "Dibyendu Brinto Bose",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-39",
            "claim": "If AI-generated code passes its tests, it is correct",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Benchmark tests miss wrong code at scale, property tests fail solutions that unit tests pass, and tests written from faulty code agree with the fault",
            "role": "distractor",
            "sources": [
                {
                    "n": 11,
                    "title": "Is Your Code Generated by ChatGPT Really Correct? Rigorous Evaluation of Large Language Models for Code Generation",
                    "url": "https://consensus.app/papers/details/4010d665ed72563797a40ab2a89696c0/?utm_source=claude_desktop",
                    "authors": "Jiawei Liu et al.",
                    "year": 2023
                },
                {
                    "n": 13,
                    "title": "From Prompts to Properties: Rethinking LLM Code Generation with Property-Based Testing",
                    "url": "https://consensus.app/papers/details/718920c6b39e5d04993803805f09b3e0/?utm_source=claude_desktop",
                    "authors": "Dibyendu Brinto Bose",
                    "year": 2025
                },
                {
                    "n": 14,
                    "title": "Correct According to Whom? Auditing What LLM-Generated Tests Actually Check",
                    "url": "https://consensus.app/papers/details/da1d9ace89bc57f4b151aa90f2dee731/?utm_source=claude_desktop",
                    "authors": "Sarah Dagger",
                    "year": 2026
                },
                {
                    "n": 15,
                    "title": "On the risk of coding before testing: An empirical study on LLM-based test generation workflow",
                    "url": "https://consensus.app/papers/details/cb7075d56dc05da3817041e998e75762/?utm_source=claude_desktop",
                    "authors": "Michael Konstantinou et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What happened when acceptance became the display reward?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-21",
            "claim": "Acceptance of an AI suggestion is a poor measure of its quality or of trust: when acceptance was used as the reward for showing suggestions, suggestion quality fell",
            "grade": "moderate",
            "boundary": "Copilot telemetry from 535 programmers in 2023 in [33], a critical review of trust research in [32], and 645 ChatGPT snippets whose integration followed contextual fit rather than correctness in [34]",
            "role": "key",
            "sources": [
                {
                    "n": 32,
                    "title": "On the Need to Rethink Trust in AI Assistants for Software Development: A Critical Review",
                    "url": "https://consensus.app/papers/details/46689a09c12c5ef283e143e5bd50e7ef/?utm_source=claude_desktop",
                    "authors": "Sebastian Baltes et al.",
                    "year": 2025
                },
                {
                    "n": 33,
                    "title": "When to Show a Suggestion? Integrating Human Feedback in AI-Assisted Programming",
                    "url": "https://consensus.app/papers/details/8228feabbfe75a21b2b6e96314041b33/?utm_source=claude_desktop",
                    "authors": "Hussein Mozannar et al.",
                    "year": 2023
                },
                {
                    "n": 34,
                    "title": "PatchTrack: A comprehensive analysis of ChatGPT’s influence on pull request outcomes",
                    "url": "https://consensus.app/papers/details/3707ff3439af551eadb753de1afa66ac/?utm_source=claude_desktop",
                    "authors": "Daniel Ogenrwot et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-44",
            "claim": "A high acceptance rate shows that AI suggestions are good",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Acceptance is not a trust or quality measure, and optimizing for it lowered quality",
            "role": "distractor",
            "sources": [
                {
                    "n": 32,
                    "title": "On the Need to Rethink Trust in AI Assistants for Software Development: A Critical Review",
                    "url": "https://consensus.app/papers/details/46689a09c12c5ef283e143e5bd50e7ef/?utm_source=claude_desktop",
                    "authors": "Sebastian Baltes et al.",
                    "year": 2025
                },
                {
                    "n": 33,
                    "title": "When to Show a Suggestion? Integrating Human Feedback in AI-Assisted Programming",
                    "url": "https://consensus.app/papers/details/8228feabbfe75a21b2b6e96314041b33/?utm_source=claude_desktop",
                    "authors": "Hussein Mozannar et al.",
                    "year": 2023
                },
                {
                    "n": 34,
                    "title": "PatchTrack: A comprehensive analysis of ChatGPT’s influence on pull request outcomes",
                    "url": "https://consensus.app/papers/details/3707ff3439af551eadb753de1afa66ac/?utm_source=claude_desktop",
                    "authors": "Daniel Ogenrwot et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What happens to its accuracy?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-110",
            "claim": "LLM reviewers judge whether generated code is correct only about two times in three, and worse without the problem description",
            "grade": "moderate",
            "boundary": "GPT-4o at 68.5 and Gemini 2.0 Flash at 63.9 percent on 492 generated code blocks in 2025 in [147], and ChatGPT struggling to comment as a human reviewer would in [148]",
            "role": "key",
            "sources": [
                {
                    "n": 147,
                    "title": "Evaluating Large Language Models for Code Review",
                    "url": "https://consensus.app/papers/details/09f8e107509e51dc82feae1ecb3d3eb8/?utm_source=claude_desktop",
                    "authors": "Umut Cihan et al.",
                    "year": 2025
                },
                {
                    "n": 148,
                    "title": "Code Review Automation: Strengths and Weaknesses of the State of the Art",
                    "url": "https://consensus.app/papers/details/d70e13fc3ee754f885719f813151f94d/?utm_source=claude_desktop",
                    "authors": "Rosalia Tufano et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What happens to your chance of spotting the bug?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-109",
            "claim": "An incorrect AI summary of code substantially worsens a developer's bug detection, even though correct summaries help with summarizing",
            "grade": "moderate",
            "boundary": "A controlled study with 47 participants on GitHub code in 2026, one study. Consistent with `-76` and `-20`",
            "role": "key",
            "sources": [
                {
                    "n": 146,
                    "title": "Sweat the Details: Exercise Breaks and AI Assistance in Code Summarization",
                    "url": "https://consensus.app/papers/details/2b98b5e1db2c5decbf734fe374909279/?utm_source=claude_desktop",
                    "authors": "Amy Wei et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What is the likeliest explanation?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-02",
            "claim": "LLMs hallucinate in code: they invent objects, APIs and facts that conflict with the project or the real library, and this is an error class of its own beside logic errors",
            "grade": "strong",
            "boundary": "A thematic taxonomy across several 2023-24 models in [3], 6,701 annotated API misuses on StarCoder-7B, Qwen2.5-Coder-7B and Copilot (2024-25) in [5], and the hallucinated-object pattern in [1]",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Bugs in large language models generated code: an empirical study",
                    "url": "https://consensus.app/papers/details/24b7261ba90a5e2db5576a1d1b601fb7/?utm_source=claude_desktop",
                    "authors": "Florian Tambon et al.",
                    "year": 2024
                },
                {
                    "n": 3,
                    "title": "Beyond Functional Correctness: Exploring Hallucinations in LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/8aee4e1a3b9858628b43b096418e7e3b/?utm_source=claude_desktop",
                    "authors": "Fang Liu et al.",
                    "year": 2024
                },
                {
                    "n": 5,
                    "title": "Identifying and Mitigating API Misuse in Large Language Models",
                    "url": "https://consensus.app/papers/details/3dab90de093d55ee8cc1b78fa355406f/?utm_source=claude_desktop",
                    "authors": "Terry Yue Zhuo et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What is the most common first problem?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-71",
            "claim": "LLM-generated test suites often fail to compile because the model invents symbols, APIs and dependencies, at up to 86 percent of class-level suites, and suites that pass still carry wrong assertions and test smells",
            "grade": "moderate",
            "boundary": "GPT-3.5, GPT-4, Mistral 7B and Mixtral 8x7B on 216,300 tests in [100], and ChatGPT in 2024, where most execution failures came from incorrect assertions, in [101]",
            "role": "key",
            "sources": [
                {
                    "n": 100,
                    "title": "Prompt engineering in LLMs for automated unit test generation: A large-scale study",
                    "url": "https://consensus.app/papers/details/a6f9757d6cec5181a3cbcae56d0354c8/?utm_source=claude_desktop",
                    "authors": "Wendkûuni C. Ouédraogo et al.",
                    "year": 2026
                },
                {
                    "n": 101,
                    "title": "Evaluating and Improving ChatGPT for Unit Test Generation",
                    "url": "https://consensus.app/papers/details/5224ccc30a2458b3966b88f519330d29/?utm_source=claude_desktop",
                    "authors": "Zhi-Qiang Yuan et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What is the most common reason in large studies?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-29",
            "claim": "Suggestions from AI reviewers are adopted at a significantly lower rate than human reviewers' suggestions, over half of the unadopted ones are incorrect or fixed another way, and adopted ones add more complexity and size",
            "grade": "moderate",
            "boundary": "278,790 review conversations across 300 projects in [46]. Incorrect suggestions are also the leading reason that agent comments stay unresolved in [43], 2025 agents",
            "role": "key",
            "sources": [
                {
                    "n": 43,
                    "title": "\"Go Home Copilot, You're Drunk\": Understanding Developer Responses to Agent-Generated Code Review Comments",
                    "url": "https://consensus.app/papers/details/72a6dedc3c345f2cbf86171257a5460a/?utm_source=claude_desktop",
                    "authors": "Shamse Tasnim Cynthia et al.",
                    "year": 2026
                },
                {
                    "n": 46,
                    "title": "Human-AI Synergy in Agentic Code Review",
                    "url": "https://consensus.app/papers/details/72bec0f3dd0d5b31ad37bbebb81739ee/?utm_source=claude_desktop",
                    "authors": "Su-Zhen Zhong et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-46",
            "claim": "Code review agents can handle most pull requests without human involvement",
            "grade": "folklore",
            "boundary": "An industry claim of 80 percent, quoted in [48] and contradicted there by a 23-point lower merge rate and low-signal feedback. [46] finds AI suggestions adopted less and wrong more often than human ones",
            "role": "distractor",
            "sources": [
                {
                    "n": 46,
                    "title": "Human-AI Synergy in Agentic Code Review",
                    "url": "https://consensus.app/papers/details/72bec0f3dd0d5b31ad37bbebb81739ee/?utm_source=claude_desktop",
                    "authors": "Su-Zhen Zhong et al.",
                    "year": 2026
                },
                {
                    "n": 48,
                    "title": "From Industry Claims to Empirical Reality: An Empirical Study of Code Review Agents in Pull Requests",
                    "url": "https://consensus.app/papers/details/266cd832fc69555683dfb09fc87e42d3/?utm_source=claude_desktop",
                    "authors": "Kowshik Chowdhury et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What is the most effective next step?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-66",
            "claim": "Feeding static-analysis findings back to the model sharply cuts the analyzer warnings in its code: GPT-4o readability violations fell from over 80 to 11 percent and reliability warnings from over 50 to 11 percent in ten rounds",
            "grade": "moderate",
            "boundary": "GPT-4o on PythonSecurityEval in 2025 in [90], and open models fixing much of their C code from analyzer reports in 2024 in [20]. Analyzer findings, not confirmed failures",
            "role": "key",
            "sources": [
                {
                    "n": 20,
                    "title": "Helping LLMs Improve Code Generation Using Feedback from Testing and Static Analysis",
                    "url": "https://consensus.app/papers/details/6ea70c4e7dd45c8583fe86efd7000f6e/?utm_source=claude_desktop",
                    "authors": "Greta Dolcetti et al.",
                    "year": 2024
                },
                {
                    "n": 90,
                    "title": "Static Analysis as a Feedback Loop: Enhancing LLM-Generated Code Beyond Correctness",
                    "url": "https://consensus.app/papers/details/ef7b1566317c530883bf58872d1df269/?utm_source=claude_desktop",
                    "authors": "Scott Blyth et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What kind of failure does it miss most?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-63",
            "claim": "Most incorrect generated programs run and return a wrong answer rather than failing to build: of 4,066 ChatGPT programs, 1,082 gave wrong output and 177 failed to compile or crashed",
            "grade": "moderate",
            "boundary": "ChatGPT (GPT-3.5) in 2023 on 2,033 tasks in Java and Python in [86]. [4] finds the errors of six 2023-24 models non-trivial and spread over several lines",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "Towards Understanding the Characteristics of Code Generation Errors Made by Large Language Models",
                    "url": "https://consensus.app/papers/details/934bb5890b5451f185d9949951f9da2f/?utm_source=claude_desktop",
                    "authors": "Zhijie Wang et al.",
                    "year": 2024
                },
                {
                    "n": 86,
                    "title": "Refining ChatGPT-Generated Code: Characterizing and Mitigating Code Quality Issues",
                    "url": "https://consensus.app/papers/details/355494740f485f46b9a4f1724fb1273e/?utm_source=claude_desktop",
                    "authors": "Yue Liu et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What kind of review talk tends to shrink?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-116",
            "claim": "Reviews of agent pull requests are more analytic and less social than reviews of human ones, and draw proportionally more bot comments",
            "grade": "moderate",
            "boundary": "40,214 pull requests across 2,807 repositories, five 2025 agents, one study",
            "role": "key",
            "sources": [
                {
                    "n": 54,
                    "title": "When Code Authors Are Agents: A Large-Scale Study of Human–Agent Collaboration in Pull Requests",
                    "url": "https://consensus.app/papers/details/be085b70b769565abf699a14428b62d1/?utm_source=claude_desktop",
                    "authors": "A. Njoku et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What limits that measure?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-98",
            "claim": "Whether developers act on a review bot's comment reflects workflow pressure as much as the comment's quality, so resolution rates are a noisy measure of usefulness",
            "grade": "moderate",
            "boundary": "2,604 labelled bot comments at Beko in 2026, with LLM judges agreeing with the labels only 0.44 to 0.62 of the time, one study and a director interview",
            "role": "key",
            "sources": [
                {
                    "n": 131,
                    "title": "Understanding the Limits of Automated Evaluation for Code Review Bots in Practice",
                    "url": "https://consensus.app/papers/details/77addf2abf2d56b48c8b5c02f3492c5c/?utm_source=claude_desktop",
                    "authors": "Veli Karakaya et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What might that review do to correctness?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-48",
            "claim": "A second model reviewing generated code helps only in some pairings: a reviewer from another model family was not significantly better than the same model in a fresh session, and a weaker reviewer lowered a stronger model's pass rate",
            "grade": "moderate",
            "boundary": "900 review sessions with three 2026 reviewer models from two developers in [65], and Claude and Codex on 116 LiveCodeBench tasks in 2026 in [66]. Reviewer capability and model family are not separated",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "When Does a Second Model Help? Cross-Model Review in LLM Verification",
                    "url": "https://consensus.app/papers/details/7c2dd50cbbd6513d89512cd18764b555/?utm_source=claude_desktop",
                    "authors": "Taeui Song",
                    "year": 2026
                },
                {
                    "n": 66,
                    "title": "Cross-Model LLM Code Review: Should you use Claude to review Codex or vice versa?",
                    "url": "https://consensus.app/papers/details/60f6c7745deb5ff4a46c63097b49b332/?utm_source=claude_desktop",
                    "authors": "Zuo-Dong Xiang et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-77",
            "claim": "A second model from a different family catches what the first model missed",
            "grade": "contested",
            "boundary": "A different-family reviewer was not significantly better than a fresh same-model session in [65], though the two found partly different errors. Claude raised Codex drafts and Codex lowered Claude drafts in [66]. The reviewer's strength decides, as `-48` grades. Serves AI Reviewers",
            "role": "distractor",
            "sources": [
                {
                    "n": 65,
                    "title": "When Does a Second Model Help? Cross-Model Review in LLM Verification",
                    "url": "https://consensus.app/papers/details/7c2dd50cbbd6513d89512cd18764b555/?utm_source=claude_desktop",
                    "authors": "Taeui Song",
                    "year": 2026
                },
                {
                    "n": 66,
                    "title": "Cross-Model LLM Code Review: Should you use Claude to review Codex or vice versa?",
                    "url": "https://consensus.app/papers/details/60f6c7745deb5ff4a46c63097b49b332/?utm_source=claude_desktop",
                    "authors": "Zuo-Dong Xiang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What most likely caused these build errors?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-71",
            "claim": "LLM-generated test suites often fail to compile because the model invents symbols, APIs and dependencies, at up to 86 percent of class-level suites, and suites that pass still carry wrong assertions and test smells",
            "grade": "moderate",
            "boundary": "GPT-3.5, GPT-4, Mistral 7B and Mixtral 8x7B on 216,300 tests in [100], and ChatGPT in 2024, where most execution failures came from incorrect assertions, in [101]",
            "role": "key",
            "sources": [
                {
                    "n": 100,
                    "title": "Prompt engineering in LLMs for automated unit test generation: A large-scale study",
                    "url": "https://consensus.app/papers/details/a6f9757d6cec5181a3cbcae56d0354c8/?utm_source=claude_desktop",
                    "authors": "Wendkûuni C. Ouédraogo et al.",
                    "year": 2026
                },
                {
                    "n": 101,
                    "title": "Evaluating and Improving ChatGPT for Unit Test Generation",
                    "url": "https://consensus.app/papers/details/5224ccc30a2458b3966b88f519330d29/?utm_source=claude_desktop",
                    "authors": "Zhi-Qiang Yuan et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What moved agent merge rates from 92 to 60 percent?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-34",
            "claim": "A merge outcome does not measure whether agent code is correct: only 35.7 percent of rejections were clear agent failures, repository popularity moved the merge rate from 91.58 to 60.05 percent, and merged fixes often did not deliver",
            "grade": "moderate",
            "boundary": "9,799 human-reviewed PRs in [55], 2.7 million PRs in [50], and re-executed performance fixes in [56], 2025 agents",
            "role": "key",
            "sources": [
                {
                    "n": 50,
                    "title": "AI Coding Agents on GitHub: Repository Popularity as a Hidden Confounder in the Acceptance of 2.4 Million Agent-Authored Pull Requests",
                    "url": "https://consensus.app/papers/details/ffed8d03dcb153088b542c02483da239/?utm_source=claude_desktop",
                    "authors": "Perseus Bhavnagri",
                    "year": 2026
                },
                {
                    "n": 55,
                    "title": "Why Are Agentic Pull Requests Merged or Rejected? An Empirical Study",
                    "url": "https://consensus.app/papers/details/166b021eb3d55864a6e40907d2f90dcd/?utm_source=claude_desktop",
                    "authors": "Sien Reeve Ordonez Peralta et al.",
                    "year": 2026
                },
                {
                    "n": 56,
                    "title": "Merged, Not Measured: An Empirical Study of Performance Issues Fixed by Coding Agents",
                    "url": "https://consensus.app/papers/details/9a571a92be545a16a34224ca1a573132/?utm_source=claude_desktop",
                    "authors": "Zhen-Yu Qi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What must an explanation do to reduce overreliance?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-82",
            "claim": "Overreliance on an AI answer falls when checking the answer becomes cheaper, and rises as the task gets harder, so an explanation helps only when it cuts the cost of verification",
            "grade": "moderate",
            "boundary": "Five maze-task studies with 731 participants in 2022, a simulated AI, one paper. Consistent with `-23` on code",
            "role": "key",
            "sources": [
                {
                    "n": 107,
                    "title": "Explanations Can Reduce Overreliance on AI Systems During Decision-Making",
                    "url": "https://consensus.app/papers/details/5759c2c93f8e59a3a6f1313c1b768659/?utm_source=claude_desktop",
                    "authors": "Helena Vasconcelos et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What must that check be independent of?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-09",
            "claim": "Tests that an LLM writes for faulty code inherit the fault, so the code and its tests agree on the wrong behavior",
            "grade": "strong",
            "boundary": "Fault detection fell from 25 to 14 percent when tests followed faulty code in agentic workflows in [15]. Real-world bug detection fell 47 percent across 11 models in [16]. Five techniques and Claude Code produced incorrect or incomplete suites in [14], 2025-26",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "Correct According to Whom? Auditing What LLM-Generated Tests Actually Check",
                    "url": "https://consensus.app/papers/details/da1d9ace89bc57f4b151aa90f2dee731/?utm_source=claude_desktop",
                    "authors": "Sarah Dagger",
                    "year": 2026
                },
                {
                    "n": 15,
                    "title": "On the risk of coding before testing: An empirical study on LLM-based test generation workflow",
                    "url": "https://consensus.app/papers/details/cb7075d56dc05da3817041e998e75762/?utm_source=claude_desktop",
                    "authors": "Michael Konstantinou et al.",
                    "year": 2026
                },
                {
                    "n": 16,
                    "title": "Measuring the Influence of Incorrect Code on Test Generation",
                    "url": "https://consensus.app/papers/details/b9177535ccdc500689b6f55c05cb2ca8/?utm_source=claude_desktop",
                    "authors": "Dong Huang et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-39",
            "claim": "If AI-generated code passes its tests, it is correct",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Benchmark tests miss wrong code at scale, property tests fail solutions that unit tests pass, and tests written from faulty code agree with the fault",
            "role": "distractor",
            "sources": [
                {
                    "n": 11,
                    "title": "Is Your Code Generated by ChatGPT Really Correct? Rigorous Evaluation of Large Language Models for Code Generation",
                    "url": "https://consensus.app/papers/details/4010d665ed72563797a40ab2a89696c0/?utm_source=claude_desktop",
                    "authors": "Jiawei Liu et al.",
                    "year": 2023
                },
                {
                    "n": 13,
                    "title": "From Prompts to Properties: Rethinking LLM Code Generation with Property-Based Testing",
                    "url": "https://consensus.app/papers/details/718920c6b39e5d04993803805f09b3e0/?utm_source=claude_desktop",
                    "authors": "Dibyendu Brinto Bose",
                    "year": 2025
                },
                {
                    "n": 14,
                    "title": "Correct According to Whom? Auditing What LLM-Generated Tests Actually Check",
                    "url": "https://consensus.app/papers/details/da1d9ace89bc57f4b151aa90f2dee731/?utm_source=claude_desktop",
                    "authors": "Sarah Dagger",
                    "year": 2026
                },
                {
                    "n": 15,
                    "title": "On the risk of coding before testing: An empirical study on LLM-based test generation workflow",
                    "url": "https://consensus.app/papers/details/cb7075d56dc05da3817041e998e75762/?utm_source=claude_desktop",
                    "authors": "Michael Konstantinou et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What often happens next in such pull requests?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-55",
            "claim": "Agent pull requests are often abandoned during review iteration: 28.3 percent merge at once, while many stall when the feedback is subjective, and agent-only reviewed pull requests are abandoned more often",
            "grade": "moderate",
            "boundary": "AIDev, 2025 agents, in [75] and [48]",
            "role": "key",
            "sources": [
                {
                    "n": 48,
                    "title": "From Industry Claims to Empirical Reality: An Empirical Study of Code Review Agents in Pull Requests",
                    "url": "https://consensus.app/papers/details/266cd832fc69555683dfb09fc87e42d3/?utm_source=claude_desktop",
                    "authors": "Kowshik Chowdhury et al.",
                    "year": 2026
                },
                {
                    "n": 75,
                    "title": "Early-Stage Prediction of Review Effort in AI-Generated Pull Requests",
                    "url": "https://consensus.app/papers/details/e84d5d4756d85f26be578d807e5f971e/?utm_source=claude_desktop",
                    "authors": "Dao Sy Duy Minh et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What often happens to such pull requests?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-55",
            "claim": "Agent pull requests are often abandoned during review iteration: 28.3 percent merge at once, while many stall when the feedback is subjective, and agent-only reviewed pull requests are abandoned more often",
            "grade": "moderate",
            "boundary": "AIDev, 2025 agents, in [75] and [48]",
            "role": "key",
            "sources": [
                {
                    "n": 48,
                    "title": "From Industry Claims to Empirical Reality: An Empirical Study of Code Review Agents in Pull Requests",
                    "url": "https://consensus.app/papers/details/266cd832fc69555683dfb09fc87e42d3/?utm_source=claude_desktop",
                    "authors": "Kowshik Chowdhury et al.",
                    "year": 2026
                },
                {
                    "n": 75,
                    "title": "Early-Stage Prediction of Review Effort in AI-Generated Pull Requests",
                    "url": "https://consensus.app/papers/details/e84d5d4756d85f26be578d807e5f971e/?utm_source=claude_desktop",
                    "authors": "Dao Sy Duy Minh et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What precision did one such reviewer report?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-96",
            "claim": "Industrial AI reviewers that filter their own comments for precision reached about 75 percent precision, changed code after 38.7 percent of comments, and cut human-written comments by about a third",
            "grade": "moderate",
            "boundary": "BitsAI-CR at ByteDance in 2025 in [128] and RovoDev at Atlassian over one year in 2026 in [129], both reported by the teams that built them",
            "role": "key",
            "sources": [
                {
                    "n": 128,
                    "title": "BitsAI-CR: Automated Code Review via LLM in Practice",
                    "url": "https://consensus.app/papers/details/6ef7a06c86135970aec41b0d13a3a82c/?utm_source=claude_desktop",
                    "authors": "Tao Sun et al.",
                    "year": 2025
                },
                {
                    "n": 129,
                    "title": "RovoDev Code Reviewer: A Large-Scale Online Evaluation of LLM-based Code Review Automation at Atlassian",
                    "url": "https://consensus.app/papers/details/32cc8723c55c5556b696be21e0057d94/?utm_source=claude_desktop",
                    "authors": "Kla Tantithamthavorn et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What predicted acceptance well at creation time?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-54",
            "claim": "Whether an agent pull request will merge can be predicted at creation from its description and metadata, and the small expensive tail of review effort from patch size and file types",
            "grade": "moderate",
            "boundary": "33,707 AIDev pull requests with a review-effort model at AUC 0.96 in [75], and acceptance models above F1 0.95 in [76], 2025 agents. Comment counts and time to merge were only modestly predictable in [76] [138] predicts merges at 82 percent accuracy from 31,284 pull requests, with agent identity adding almost nothing and repository context the strongest signal",
            "role": "key",
            "sources": [
                {
                    "n": 75,
                    "title": "Early-Stage Prediction of Review Effort in AI-Generated Pull Requests",
                    "url": "https://consensus.app/papers/details/e84d5d4756d85f26be578d807e5f971e/?utm_source=claude_desktop",
                    "authors": "Dao Sy Duy Minh et al.",
                    "year": 2026
                },
                {
                    "n": 76,
                    "title": "Predicting Acceptance and Review Effort in Human and Agent Pull Requests",
                    "url": "https://consensus.app/papers/details/19b1536b16af5b7e8f3a01461e100a22/?utm_source=claude_desktop",
                    "authors": "Kartik Ghanshyambhai Pansuriya et al.",
                    "year": 2026
                },
                {
                    "n": 138,
                    "title": "Does the Agent Matter? Predicting Merge Outcomes of AI-Authored Code",
                    "url": "https://consensus.app/papers/details/fe1bbf5bca2e59fe8b87b85855a2a292/?utm_source=claude_desktop",
                    "authors": "Niruthiha Selvanayagam",
                    "year": 2026
                }
            ]
        }
    ],
    "What problem is common for such pull requests?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-103",
            "claim": "Agent pull requests run into textual merge conflicts often: 27.67 percent of 107,000 simulated merges conflicted",
            "grade": "moderate",
            "boundary": "142,000 agentic pull requests from 59,000 repositories, 2025-26 agents, one dataset study with deterministic merge simulation",
            "role": "key",
            "sources": [
                {
                    "n": 137,
                    "title": "AgenticFlict: A Large-Scale Dataset of Merge Conflicts in AI Coding Agent Pull Requests on GitHub",
                    "url": "https://consensus.app/papers/details/4b97c5683f3a5675a446c8c5f69aab25/?utm_source=claude_desktop",
                    "authors": "Daniel Ogenrwot et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What reason would that note most likely give?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-35",
            "claim": "Rejected agent pull requests fail in repetitive, predictable ways: mostly incomplete implementation, specification mismatch and inadequate tests",
            "grade": "moderate",
            "boundary": "1,779 rejected PRs in [57], 306 rejected fixes in [58] and 12,433 agent PRs in [51], 2025 agents",
            "role": "key",
            "sources": [
                {
                    "n": 51,
                    "title": "Coding Agents in the Wild: Failure Modes and Rejection Patterns of AI-Generated Pull Requests",
                    "url": "https://consensus.app/papers/details/51f4b4122313536d83592f207d004050/?utm_source=claude_desktop",
                    "authors": "M. Hindi et al.",
                    "year": 2026
                },
                {
                    "n": 57,
                    "title": "Do AI-Generated Pull Requests Get Rejected More? (Yes but Why?)",
                    "url": "https://consensus.app/papers/details/c5edc6f944385b359f482f10e95bf44d/?utm_source=claude_desktop",
                    "authors": "Yi-Ru Wang et al.",
                    "year": 2026
                },
                {
                    "n": 58,
                    "title": "Understanding the Rejection of Fixes Generated by Agentic Pull Requests - Insights from the AIDev Dataset",
                    "url": "https://consensus.app/papers/details/494e2eabc0d95b3e9412dbf6e9d8ace2/?utm_source=claude_desktop",
                    "authors": "Mahmoud Abujadallah et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What rises with LLM feedback?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-50",
            "claim": "Engineers find LLM review feedback less emotionally costly than peer feedback, but its excess detail raises their cognitive load, and they adopt it only as far as they trust it and it has the context",
            "grade": "moderate",
            "boundary": "Interviews with 20 engineers about ChatGPT-4o reviews in two studies by the same authors in [70] and [71], 2025, so not independent. Self-report",
            "role": "key",
            "sources": [
                {
                    "n": 70,
                    "title": "Human and Machine: How Software Engineers Perceive and Engage with AI-Assisted Code Reviews Compared to Their Peers",
                    "url": "https://consensus.app/papers/details/386c4f9791895f4292bc853caa6825e7/?utm_source=claude_desktop",
                    "authors": "Adam Alami et al.",
                    "year": 2025
                },
                {
                    "n": 71,
                    "title": "Engagement in Code Review: Emotional, Behavioral, and Cognitive Dimensions in Peer vs. LLM Interactions",
                    "url": "https://consensus.app/papers/details/78b3579badea5aac980c332f58779cc2/?utm_source=claude_desktop",
                    "authors": "Adam Alami et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What risk did a 2025 study identify?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-11",
            "claim": "Self-repair is limited by the quality of its feedback: feedback from a stronger model or an expert human unlocked gains that the model's own feedback did not, and self-generated tests bias the repair",
            "grade": "moderate",
            "boundary": "GPT-3.5 and GPT-4 in 2023 in [19]. [17] finds that self-generated tests introduce bias on self-contained Python tasks, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "Revisit Self-Debugging with Self-Generated Tests for Code Generation",
                    "url": "https://consensus.app/papers/details/ea06ff86225e55d68f507cc348fbdde0/?utm_source=claude_desktop",
                    "authors": "Xiancai Chen et al.",
                    "year": 2025
                },
                {
                    "n": 19,
                    "title": "Demystifying GPT Self-Repair for Code Generation",
                    "url": "https://consensus.app/papers/details/14e0a4deba8351b18a2da6b1ae70dc79/?utm_source=claude_desktop",
                    "authors": "Theo X. Olausson et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What risk did a 2026 study expose?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-69",
            "claim": "Tests an LLM generates for changed code keep asserting the old behavior: under semantic-altering changes, over 99 percent of the failing new tests passed on the original program",
            "grade": "moderate",
            "boundary": "Eight models on 22,374 program variants in 2026, one study. Pass rates fell from 100 to 66 percent and branch coverage from 76 to 60 percent",
            "role": "key",
            "sources": [
                {
                    "n": 98,
                    "title": "Evaluating LLM-Based Test Generation Under Software Evolution",
                    "url": "https://consensus.app/papers/details/b6171aa6d1f159f7959a7804672d1a6b/?utm_source=claude_desktop",
                    "authors": "Sabaat Haroon et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-39",
            "claim": "If AI-generated code passes its tests, it is correct",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Benchmark tests miss wrong code at scale, property tests fail solutions that unit tests pass, and tests written from faulty code agree with the fault",
            "role": "distractor",
            "sources": [
                {
                    "n": 11,
                    "title": "Is Your Code Generated by ChatGPT Really Correct? Rigorous Evaluation of Large Language Models for Code Generation",
                    "url": "https://consensus.app/papers/details/4010d665ed72563797a40ab2a89696c0/?utm_source=claude_desktop",
                    "authors": "Jiawei Liu et al.",
                    "year": 2023
                },
                {
                    "n": 13,
                    "title": "From Prompts to Properties: Rethinking LLM Code Generation with Property-Based Testing",
                    "url": "https://consensus.app/papers/details/718920c6b39e5d04993803805f09b3e0/?utm_source=claude_desktop",
                    "authors": "Dibyendu Brinto Bose",
                    "year": 2025
                },
                {
                    "n": 14,
                    "title": "Correct According to Whom? Auditing What LLM-Generated Tests Actually Check",
                    "url": "https://consensus.app/papers/details/da1d9ace89bc57f4b151aa90f2dee731/?utm_source=claude_desktop",
                    "authors": "Sarah Dagger",
                    "year": 2026
                },
                {
                    "n": 15,
                    "title": "On the risk of coding before testing: An empirical study on LLM-based test generation workflow",
                    "url": "https://consensus.app/papers/details/cb7075d56dc05da3817041e998e75762/?utm_source=claude_desktop",
                    "authors": "Michael Konstantinou et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What risk do such comments carry?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-83",
            "claim": "AI-generated comments attached to a code suggestion raise how much of the code programmers adopt, whatever their expertise",
            "grade": "moderate",
            "boundary": "173 programmers on function-level JavaScript tasks in 2025, with adoption measured by code similarity, one study",
            "role": "key",
            "sources": [
                {
                    "n": 108,
                    "title": "Do Comments and Expertise Still Matter? An Experiment on Programmers' Adoption of AI-Generated JavaScript Code",
                    "url": "https://consensus.app/papers/details/6739648fd79a5907bfa6e860a19c1b99/?utm_source=claude_desktop",
                    "authors": "Changwen Li et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What risk does long exposure create?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-58",
            "claim": "Repeat reviewers approve agent pull requests more often and leave fewer inline comments as they gain experience with them, while the pull requests do not get smaller",
            "grade": "moderate",
            "boundary": "400 reviewers and 11,429 reviews over seven months in AIDev, 2025 agents, one within-reviewer preprint. Approval rose from 30.1 to 36.8 percent while human pull request approval fell",
            "role": "key",
            "sources": [
                {
                    "n": 79,
                    "title": "Habituation at the Gate: Rising Approval and Declining Scrutiny in Human Review of AI Agent Code",
                    "url": "https://consensus.app/papers/details/78f883481e46588492f7719b59914ff4/?utm_source=claude_desktop",
                    "authors": "Hao-Ran Yu et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-79",
            "claim": "Reviewers calibrate their trust in agent pull requests as their experience with them grows",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Rising approval, fewer inline comments and longer queue times fit habituation under workload better than calibration. Serves Human Review",
            "role": "distractor",
            "sources": [
                {
                    "n": 79,
                    "title": "Habituation at the Gate: Rising Approval and Declining Scrutiny in Human Review of AI Agent Code",
                    "url": "https://consensus.app/papers/details/78f883481e46588492f7719b59914ff4/?utm_source=claude_desktop",
                    "authors": "Hao-Ran Yu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What risk does this ignore?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-90",
            "claim": "Correct solutions from the same model to the same task can differ widely in memory behavior at runtime, and the spread grows with sampling temperature even as pass rates rise",
            "grade": "moderate",
            "boundary": "Several 2025-26 models on BigOBench and CodeContests, one study",
            "role": "key",
            "sources": [
                {
                    "n": 121,
                    "title": "Correctness isn’t Efficiency: Runtime Memory Divergence in LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/377a1acb61735da98a122ee14253bb10/?utm_source=claude_desktop",
                    "authors": "P. Rajput et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What share of accepted suggestions did developers keep?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-22",
            "claim": "Developers revise trust decisions after accepting a suggestion and keep about half, and their acceptance depends on the suggestion, their own expertise in the language and the file they are in",
            "grade": "moderate",
            "boundary": "Survey and observation with 29 and 10 developers in [35], and mixed methods on 2023 code completion in [36]",
            "role": "key",
            "sources": [
                {
                    "n": 35,
                    "title": "Trust Dynamics in AI-Assisted Development: Definitions, Factors, and Implications",
                    "url": "https://consensus.app/papers/details/ded8d4328fcc52ac8660f129e5fbf6e6/?utm_source=claude_desktop",
                    "authors": "Sadra Sabouri et al.",
                    "year": 2025
                },
                {
                    "n": 36,
                    "title": "Identifying the Factors That Influence Trust in AI Code Completion",
                    "url": "https://consensus.app/papers/details/59c30b6a1dec52849090860774e52eba/?utm_source=claude_desktop",
                    "authors": "Adam Brown et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What share of generated tests cleared all three gates?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-106",
            "claim": "Gating generated tests on build, repeatable pass and added coverage leaves a minority worth keeping: 75 percent built, 57 percent passed reliably and 25 percent raised coverage, and engineers accepted 73 percent of what survived",
            "grade": "moderate",
            "boundary": "TestGen-LLM on Instagram and Facebook code at Meta in 2024, one industrial deployment",
            "role": "key",
            "sources": [
                {
                    "n": 141,
                    "title": "Automated Unit Test Improvement using Large Language Models at Meta",
                    "url": "https://consensus.app/papers/details/642393a697ad5c70bd64ebaa5062520c/?utm_source=claude_desktop",
                    "authors": "N. Alshahwan et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What share of human-flagged issues did top models find?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-114",
            "claim": "AI reviewers find a minority of the issues that human reviewers flag: eight frontier models found 15 to 31 percent on real pull requests, and adding more repository context made them worse",
            "grade": "moderate",
            "boundary": "350 annotated pull requests and eight frontier models in 2026 in [154], and 1,000 verified pull requests where mainstream review tools and LLMs underperformed in 2025 in [155]",
            "role": "key",
            "sources": [
                {
                    "n": 154,
                    "title": "SWE-PRBench: Benchmarking AI Code Review Quality Against Pull Request Feedback",
                    "url": "https://consensus.app/papers/details/8b3f6cfa5fff5a7f85705d589e2cb551/?utm_source=claude_desktop",
                    "authors": "Deepak Kumar",
                    "year": 2026
                },
                {
                    "n": 155,
                    "title": "SWR-Bench: Assessing LLM Performance in Real-World Code Review Comment Generation",
                    "url": "https://consensus.app/papers/details/19f5736ddd5955c394526ab917b7184e/?utm_source=claude_desktop",
                    "authors": "Zheng-Ran Zeng et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-46",
            "claim": "Code review agents can handle most pull requests without human involvement",
            "grade": "folklore",
            "boundary": "An industry claim of 80 percent, quoted in [48] and contradicted there by a 23-point lower merge rate and low-signal feedback. [46] finds AI suggestions adopted less and wrong more often than human ones",
            "role": "distractor",
            "sources": [
                {
                    "n": 46,
                    "title": "Human-AI Synergy in Agentic Code Review",
                    "url": "https://consensus.app/papers/details/72bec0f3dd0d5b31ad37bbebb81739ee/?utm_source=claude_desktop",
                    "authors": "Su-Zhen Zhong et al.",
                    "year": 2026
                },
                {
                    "n": 48,
                    "title": "From Industry Claims to Empirical Reality: An Empirical Study of Code Review Agents in Pull Requests",
                    "url": "https://consensus.app/papers/details/266cd832fc69555683dfb09fc87e42d3/?utm_source=claude_desktop",
                    "authors": "Kowshik Chowdhury et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What share of merged Claude Code ones needed human changes?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-52",
            "claim": "A merged agent pull request often still needed human work: 45.1 percent of merged Claude Code pull requests required further changes, and 15.4 percent of merged agentic pull requests needed explicit reviewer feedback or commits",
            "grade": "moderate",
            "boundary": "567 Claude Code pull requests in 157 projects in 2025 in [73], and 9,799 human-reviewed agentic pull requests from 2025 agents in [55]",
            "role": "key",
            "sources": [
                {
                    "n": 55,
                    "title": "Why Are Agentic Pull Requests Merged or Rejected? An Empirical Study",
                    "url": "https://consensus.app/papers/details/166b021eb3d55864a6e40907d2f90dcd/?utm_source=claude_desktop",
                    "authors": "Sien Reeve Ordonez Peralta et al.",
                    "year": 2026
                },
                {
                    "n": 73,
                    "title": "On the Use of Agentic Coding: An Empirical Study of Pull Requests on GitHub",
                    "url": "https://consensus.app/papers/details/4e69ad3f723e50b98ad34aa0131a2a41/?utm_source=claude_desktop",
                    "authors": "Miku Watanabe et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-47",
            "claim": "A merged AI-generated pull request shows that its code is correct",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Merge tracks the repository's history with the agent, not the content of the fix, and integration follows contextual fit and maintainer trust",
            "role": "distractor",
            "sources": [
                {
                    "n": 34,
                    "title": "PatchTrack: A comprehensive analysis of ChatGPT’s influence on pull request outcomes",
                    "url": "https://consensus.app/papers/details/3707ff3439af551eadb753de1afa66ac/?utm_source=claude_desktop",
                    "authors": "Daniel Ogenrwot et al.",
                    "year": 2026
                },
                {
                    "n": 55,
                    "title": "Why Are Agentic Pull Requests Merged or Rejected? An Empirical Study",
                    "url": "https://consensus.app/papers/details/166b021eb3d55864a6e40907d2f90dcd/?utm_source=claude_desktop",
                    "authors": "Sien Reeve Ordonez Peralta et al.",
                    "year": 2026
                },
                {
                    "n": 56,
                    "title": "Merged, Not Measured: An Empirical Study of Performance Issues Fixed by Coding Agents",
                    "url": "https://consensus.app/papers/details/9a571a92be545a16a34224ca1a573132/?utm_source=claude_desktop",
                    "authors": "Zhen-Yu Qi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What share of merged ones still needed more changes?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-52",
            "claim": "A merged agent pull request often still needed human work: 45.1 percent of merged Claude Code pull requests required further changes, and 15.4 percent of merged agentic pull requests needed explicit reviewer feedback or commits",
            "grade": "moderate",
            "boundary": "567 Claude Code pull requests in 157 projects in 2025 in [73], and 9,799 human-reviewed agentic pull requests from 2025 agents in [55]",
            "role": "key",
            "sources": [
                {
                    "n": 55,
                    "title": "Why Are Agentic Pull Requests Merged or Rejected? An Empirical Study",
                    "url": "https://consensus.app/papers/details/166b021eb3d55864a6e40907d2f90dcd/?utm_source=claude_desktop",
                    "authors": "Sien Reeve Ordonez Peralta et al.",
                    "year": 2026
                },
                {
                    "n": 73,
                    "title": "On the Use of Agentic Coding: An Empirical Study of Pull Requests on GitHub",
                    "url": "https://consensus.app/papers/details/4e69ad3f723e50b98ad34aa0131a2a41/?utm_source=claude_desktop",
                    "authors": "Miku Watanabe et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-47",
            "claim": "A merged AI-generated pull request shows that its code is correct",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Merge tracks the repository's history with the agent, not the content of the fix, and integration follows contextual fit and maintainer trust",
            "role": "distractor",
            "sources": [
                {
                    "n": 34,
                    "title": "PatchTrack: A comprehensive analysis of ChatGPT’s influence on pull request outcomes",
                    "url": "https://consensus.app/papers/details/3707ff3439af551eadb753de1afa66ac/?utm_source=claude_desktop",
                    "authors": "Daniel Ogenrwot et al.",
                    "year": 2026
                },
                {
                    "n": 55,
                    "title": "Why Are Agentic Pull Requests Merged or Rejected? An Empirical Study",
                    "url": "https://consensus.app/papers/details/166b021eb3d55864a6e40907d2f90dcd/?utm_source=claude_desktop",
                    "authors": "Sien Reeve Ordonez Peralta et al.",
                    "year": 2026
                },
                {
                    "n": 56,
                    "title": "Merged, Not Measured: An Empirical Study of Performance Issues Fixed by Coding Agents",
                    "url": "https://consensus.app/papers/details/9a571a92be545a16a34224ca1a573132/?utm_source=claude_desktop",
                    "authors": "Zhen-Yu Qi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What share of proposals did it discard?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-49",
            "claim": "Defect reports from LLM reviewers carry many false alarms: about half of the bugs that Copilot review raised in two projects were confirmed, and an adversarial pipeline discarded about 80 percent of model-proposed defects",
            "grade": "moderate",
            "boundary": "Copilot code review on two professional space projects in 2026 in [68], a 31-day campaign with 2026 frontier models in [67], and [85], where mainstream 2024 LLMs detected poorly whether an issue was present at all",
            "role": "key",
            "sources": [
                {
                    "n": 67,
                    "title": "Refute-or-Promote: An Adversarial Stage-Gated Multi-Agent Review Methodology for High-Precision LLM-Assisted Defect Discovery",
                    "url": "https://consensus.app/papers/details/7cdcee2d88ac5b40b2045305f853ddd8/?utm_source=claude_desktop",
                    "authors": "Abhinav Agarwal",
                    "year": 2026
                },
                {
                    "n": 68,
                    "title": "An Empirical Assessment of Copilot’s Defect Prediction Capabilities in Code Reviews",
                    "url": "https://consensus.app/papers/details/0d793702f6df55ceba52255634b7030e/?utm_source=claude_desktop",
                    "authors": "Charis Dimopoulou et al.",
                    "year": 2026
                },
                {
                    "n": 85,
                    "title": "Fine-Tuning Large Language Models to Improve Accuracy and Comprehensibility of Automated Code Review",
                    "url": "https://consensus.app/papers/details/802e850ad2575bc4bec4f8440724b2e0/?utm_source=claude_desktop",
                    "authors": "Yong-Da Yu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What share of rejections were clear agent failures?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-34",
            "claim": "A merge outcome does not measure whether agent code is correct: only 35.7 percent of rejections were clear agent failures, repository popularity moved the merge rate from 91.58 to 60.05 percent, and merged fixes often did not deliver",
            "grade": "moderate",
            "boundary": "9,799 human-reviewed PRs in [55], 2.7 million PRs in [50], and re-executed performance fixes in [56], 2025 agents",
            "role": "key",
            "sources": [
                {
                    "n": 50,
                    "title": "AI Coding Agents on GitHub: Repository Popularity as a Hidden Confounder in the Acceptance of 2.4 Million Agent-Authored Pull Requests",
                    "url": "https://consensus.app/papers/details/ffed8d03dcb153088b542c02483da239/?utm_source=claude_desktop",
                    "authors": "Perseus Bhavnagri",
                    "year": 2026
                },
                {
                    "n": 55,
                    "title": "Why Are Agentic Pull Requests Merged or Rejected? An Empirical Study",
                    "url": "https://consensus.app/papers/details/166b021eb3d55864a6e40907d2f90dcd/?utm_source=claude_desktop",
                    "authors": "Sien Reeve Ordonez Peralta et al.",
                    "year": 2026
                },
                {
                    "n": 56,
                    "title": "Merged, Not Measured: An Empirical Study of Performance Issues Fixed by Coding Agents",
                    "url": "https://consensus.app/papers/details/9a571a92be545a16a34224ca1a573132/?utm_source=claude_desktop",
                    "authors": "Zhen-Yu Qi et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-47",
            "claim": "A merged AI-generated pull request shows that its code is correct",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Merge tracks the repository's history with the agent, not the content of the fix, and integration follows contextual fit and maintainer trust",
            "role": "distractor",
            "sources": [
                {
                    "n": 34,
                    "title": "PatchTrack: A comprehensive analysis of ChatGPT’s influence on pull request outcomes",
                    "url": "https://consensus.app/papers/details/3707ff3439af551eadb753de1afa66ac/?utm_source=claude_desktop",
                    "authors": "Daniel Ogenrwot et al.",
                    "year": 2026
                },
                {
                    "n": 55,
                    "title": "Why Are Agentic Pull Requests Merged or Rejected? An Empirical Study",
                    "url": "https://consensus.app/papers/details/166b021eb3d55864a6e40907d2f90dcd/?utm_source=claude_desktop",
                    "authors": "Sien Reeve Ordonez Peralta et al.",
                    "year": 2026
                },
                {
                    "n": 56,
                    "title": "Merged, Not Measured: An Empirical Study of Performance Issues Fixed by Coding Agents",
                    "url": "https://consensus.app/papers/details/9a571a92be545a16a34224ca1a573132/?utm_source=claude_desktop",
                    "authors": "Zhen-Yu Qi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What share of repository tasks did they solve?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-86",
            "claim": "On repository-level tasks, even frontier models solve a minority: GPT-4 passed 20.73 percent of EvoCodeBench, GPT-5 passed 37.57 percent of masked-file reconstructions with full context, and the best model passed 45.6 percent of class-level tasks",
            "grade": "strong",
            "boundary": "Ten 2024 models in [112], eight 2026 models in [113], and five frontier models on tasks from code contributed after January 2025 in [111]. Real repositories, not competition problems",
            "role": "key",
            "sources": [
                {
                    "n": 111,
                    "title": "ClassEval-Pro: A Cross-Domain Benchmark for Class-Level Code Generation",
                    "url": "https://consensus.app/papers/details/512c9ee7731e5c8189717fa3e21d427a/?utm_source=claude_desktop",
                    "authors": "Ye-Heng Chen et al.",
                    "year": 2026
                },
                {
                    "n": 112,
                    "title": "EvoCodeBench: An Evolving Code Generation Benchmark Aligned with Real-World Code Repositories",
                    "url": "https://consensus.app/papers/details/a264cb15d5385431b8676b51e6a84425/?utm_source=claude_desktop",
                    "authors": "Jia Li et al.",
                    "year": 2024
                },
                {
                    "n": 113,
                    "title": "ReCUBE: Evaluating Repository-Level Context Utilization in Code Generation",
                    "url": "https://consensus.app/papers/details/2b50d7dfeb7d5dd493e51b4f1a5617bc/?utm_source=claude_desktop",
                    "authors": "Jiseung Hong et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What share of the human-flagged issues did models find?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-114",
            "claim": "AI reviewers find a minority of the issues that human reviewers flag: eight frontier models found 15 to 31 percent on real pull requests, and adding more repository context made them worse",
            "grade": "moderate",
            "boundary": "350 annotated pull requests and eight frontier models in 2026 in [154], and 1,000 verified pull requests where mainstream review tools and LLMs underperformed in 2025 in [155]",
            "role": "key",
            "sources": [
                {
                    "n": 154,
                    "title": "SWE-PRBench: Benchmarking AI Code Review Quality Against Pull Request Feedback",
                    "url": "https://consensus.app/papers/details/8b3f6cfa5fff5a7f85705d589e2cb551/?utm_source=claude_desktop",
                    "authors": "Deepak Kumar",
                    "year": 2026
                },
                {
                    "n": 155,
                    "title": "SWR-Bench: Assessing LLM Performance in Real-World Code Review Comment Generation",
                    "url": "https://consensus.app/papers/details/19f5736ddd5955c394526ab917b7184e/?utm_source=claude_desktop",
                    "authors": "Zheng-Ran Zeng et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-46",
            "claim": "Code review agents can handle most pull requests without human involvement",
            "grade": "folklore",
            "boundary": "An industry claim of 80 percent, quoted in [48] and contradicted there by a 23-point lower merge rate and low-signal feedback. [46] finds AI suggestions adopted less and wrong more often than human ones",
            "role": "distractor",
            "sources": [
                {
                    "n": 46,
                    "title": "Human-AI Synergy in Agentic Code Review",
                    "url": "https://consensus.app/papers/details/72bec0f3dd0d5b31ad37bbebb81739ee/?utm_source=claude_desktop",
                    "authors": "Su-Zhen Zhong et al.",
                    "year": 2026
                },
                {
                    "n": 48,
                    "title": "From Industry Claims to Empirical Reality: An Empirical Study of Code Review Agents in Pull Requests",
                    "url": "https://consensus.app/papers/details/266cd832fc69555683dfb09fc87e42d3/?utm_source=claude_desktop",
                    "authors": "Kowshik Chowdhury et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What share passed reliably at Meta?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-106",
            "claim": "Gating generated tests on build, repeatable pass and added coverage leaves a minority worth keeping: 75 percent built, 57 percent passed reliably and 25 percent raised coverage, and engineers accepted 73 percent of what survived",
            "grade": "moderate",
            "boundary": "TestGen-LLM on Instagram and Facebook code at Meta in 2024, one industrial deployment",
            "role": "key",
            "sources": [
                {
                    "n": 141,
                    "title": "Automated Unit Test Improvement using Large Language Models at Meta",
                    "url": "https://consensus.app/papers/details/642393a697ad5c70bd64ebaa5062520c/?utm_source=claude_desktop",
                    "authors": "N. Alshahwan et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What share should you expect to be real?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-49",
            "claim": "Defect reports from LLM reviewers carry many false alarms: about half of the bugs that Copilot review raised in two projects were confirmed, and an adversarial pipeline discarded about 80 percent of model-proposed defects",
            "grade": "moderate",
            "boundary": "Copilot code review on two professional space projects in 2026 in [68], a 31-day campaign with 2026 frontier models in [67], and [85], where mainstream 2024 LLMs detected poorly whether an issue was present at all",
            "role": "key",
            "sources": [
                {
                    "n": 67,
                    "title": "Refute-or-Promote: An Adversarial Stage-Gated Multi-Agent Review Methodology for High-Precision LLM-Assisted Defect Discovery",
                    "url": "https://consensus.app/papers/details/7cdcee2d88ac5b40b2045305f853ddd8/?utm_source=claude_desktop",
                    "authors": "Abhinav Agarwal",
                    "year": 2026
                },
                {
                    "n": 68,
                    "title": "An Empirical Assessment of Copilot’s Defect Prediction Capabilities in Code Reviews",
                    "url": "https://consensus.app/papers/details/0d793702f6df55ceba52255634b7030e/?utm_source=claude_desktop",
                    "authors": "Charis Dimopoulou et al.",
                    "year": 2026
                },
                {
                    "n": 85,
                    "title": "Fine-Tuning Large Language Models to Improve Accuracy and Comprehensibility of Automated Code Review",
                    "url": "https://consensus.app/papers/details/802e850ad2575bc4bec4f8440724b2e0/?utm_source=claude_desktop",
                    "authors": "Yong-Da Yu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What share survived to the latest revision?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-06",
            "claim": "More than 15 percent of commits from every studied AI coding assistant introduced at least one static-analysis issue, mostly code smells, and 22.7 percent of the introduced issues survived to the latest revision",
            "grade": "moderate",
            "boundary": "302,600 verified AI-authored commits from 6,299 repositories and five assistants, 2024-26. The issues are analyser findings, not confirmed failures",
            "role": "key",
            "sources": [
                {
                    "n": 9,
                    "title": "Debt Behind the AI Boom: A Large-Scale Empirical Study of AI-Generated Code in the Wild",
                    "url": "https://consensus.app/papers/details/24c4f851daf157afa7c6cc0d689d94bf/?utm_source=claude_desktop",
                    "authors": "Yue Liu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What share would formal verification still refute?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-104",
            "claim": "Verification beyond tests finds errors in generated code that its tests passed: formal verification refuted about a quarter of test-passing agent patches on real issues, and caught subtle errors in generated GPU kernels that testing missed",
            "grade": "moderate",
            "boundary": "Claude Opus 4.8 on 500 SWE-bench Verified issues in 2026 in [139], and LLM-generated CUDA kernels in 2025 in [140]",
            "role": "key",
            "sources": [
                {
                    "n": 139,
                    "title": "SWE-Proof: Can Language Models Resolve Real-World Issues with Machine-Checked Proofs?",
                    "url": "https://consensus.app/papers/details/e3ee911f6169512083d3e7481f52858b/?utm_source=claude_desktop",
                    "authors": "George Ma et al.",
                    "year": 2026
                },
                {
                    "n": 140,
                    "title": "ProofWright: Towards Agentic Formal Verification of CUDA",
                    "url": "https://consensus.app/papers/details/ad2f52e0e03e5a8492baba77ba8c8689/?utm_source=claude_desktop",
                    "authors": "Bodhisatwa Chatterjee et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-39",
            "claim": "If AI-generated code passes its tests, it is correct",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Benchmark tests miss wrong code at scale, property tests fail solutions that unit tests pass, and tests written from faulty code agree with the fault",
            "role": "distractor",
            "sources": [
                {
                    "n": 11,
                    "title": "Is Your Code Generated by ChatGPT Really Correct? Rigorous Evaluation of Large Language Models for Code Generation",
                    "url": "https://consensus.app/papers/details/4010d665ed72563797a40ab2a89696c0/?utm_source=claude_desktop",
                    "authors": "Jiawei Liu et al.",
                    "year": 2023
                },
                {
                    "n": 13,
                    "title": "From Prompts to Properties: Rethinking LLM Code Generation with Property-Based Testing",
                    "url": "https://consensus.app/papers/details/718920c6b39e5d04993803805f09b3e0/?utm_source=claude_desktop",
                    "authors": "Dibyendu Brinto Bose",
                    "year": 2025
                },
                {
                    "n": 14,
                    "title": "Correct According to Whom? Auditing What LLM-Generated Tests Actually Check",
                    "url": "https://consensus.app/papers/details/da1d9ace89bc57f4b151aa90f2dee731/?utm_source=claude_desktop",
                    "authors": "Sarah Dagger",
                    "year": 2026
                },
                {
                    "n": 15,
                    "title": "On the risk of coding before testing: An empirical study on LLM-based test generation workflow",
                    "url": "https://consensus.app/papers/details/cb7075d56dc05da3817041e998e75762/?utm_source=claude_desktop",
                    "authors": "Michael Konstantinou et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should it report beside coverage?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-67",
            "claim": "LLM-generated unit tests reach high coverage with much lower mutation scores: about 80 percent coverage against about 35 percent mutation score, and one suite at 100 percent coverage killed 4 percent of mutants",
            "grade": "moderate",
            "boundary": "Several 2024-26 models in [95], [96] and [97]. The gap narrows with mutation feedback. `software_testing-50` grades the same gap for pre-LLM generators",
            "role": "key",
            "sources": [
                {
                    "n": 95,
                    "title": "Mutation-Guided Unit Test Generation With a Large Language Model",
                    "url": "https://consensus.app/papers/details/1294c8851429553fa813ae4994584a5f/?utm_source=claude_desktop",
                    "authors": "Guan-Cheng Wang et al.",
                    "year": 2025
                },
                {
                    "n": 96,
                    "title": "Beyond Coverage: Automatic Test Suite Augmentation for Enhanced Effectiveness using Large Language Models",
                    "url": "https://consensus.app/papers/details/d7e0e78332165c81ab894f666de58c18/?utm_source=claude_desktop",
                    "authors": "Ze-Yu Lu et al.",
                    "year": 2026
                },
                {
                    "n": 97,
                    "title": "GEM: A Framework for Strengthening LLM-Generated Unit Tests Using Mutation Feedback",
                    "url": "https://consensus.app/papers/details/ad306410f72e52458dcff5c7aad26749/?utm_source=claude_desktop",
                    "authors": "Arda Celik et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-68",
            "claim": "High coverage from AI-generated tests shows that the code is well tested",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. The studies name coverage as the metric the field over-weights, then measure suites with high coverage and low mutation scores. Serves Verification & Tests",
            "role": "distractor",
            "sources": [
                {
                    "n": 95,
                    "title": "Mutation-Guided Unit Test Generation With a Large Language Model",
                    "url": "https://consensus.app/papers/details/1294c8851429553fa813ae4994584a5f/?utm_source=claude_desktop",
                    "authors": "Guan-Cheng Wang et al.",
                    "year": 2025
                },
                {
                    "n": 96,
                    "title": "Beyond Coverage: Automatic Test Suite Augmentation for Enhanced Effectiveness using Large Language Models",
                    "url": "https://consensus.app/papers/details/d7e0e78332165c81ab894f666de58c18/?utm_source=claude_desktop",
                    "authors": "Ze-Yu Lu et al.",
                    "year": 2026
                },
                {
                    "n": 97,
                    "title": "GEM: A Framework for Strengthening LLM-Generated Unit Tests Using Mutation Feedback",
                    "url": "https://consensus.app/papers/details/ad306410f72e52458dcff5c7aad26749/?utm_source=claude_desktop",
                    "authors": "Arda Celik et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should you assume about its efficiency?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-88",
            "claim": "Generated code that passes its tests often runs far slower than an expert solution: GPT-4 code averaged 3.12 times the canonical execution time, and the most efficient model reached about 62 percent of expert efficiency",
            "grade": "strong",
            "boundary": "42 models in 2024 in [115], 30 models against expert reference solutions in 2024 in [117], and multi-language models up to Qwen3 in 2025 in [116]. Competitive problems",
            "role": "key",
            "sources": [
                {
                    "n": 115,
                    "title": "EffiBench: Benchmarking the Efficiency of Automatically Generated Code",
                    "url": "https://consensus.app/papers/details/57a583dd020850f0b9ff439822767012/?utm_source=claude_desktop",
                    "authors": "Dong Huang et al.",
                    "year": 2024
                },
                {
                    "n": 116,
                    "title": "EffiBench-X: A Multi-Language Benchmark for Measuring Efficiency of LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/0bf8c3a151a05e07b1caf0c2179e2d84/?utm_source=claude_desktop",
                    "authors": "Yuhao Qing et al.",
                    "year": 2025
                },
                {
                    "n": 117,
                    "title": "How Efficient is LLM-Generated Code? A Rigorous & High-Standard Benchmark",
                    "url": "https://consensus.app/papers/details/787e2e61ae055c53a5152d8487d09bfb/?utm_source=claude_desktop",
                    "authors": "Rui-Zhong Qiu et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-89",
            "claim": "LLM-generated code is less efficient than human-written code",
            "grade": "contested",
            "boundary": "Slower than expert canonical solutions in [115] and [116], yet faster on average than typical human submissions in [118] and [119]. The human baseline decides. Serves Generated Code Defects",
            "role": "distractor",
            "sources": [
                {
                    "n": 115,
                    "title": "EffiBench: Benchmarking the Efficiency of Automatically Generated Code",
                    "url": "https://consensus.app/papers/details/57a583dd020850f0b9ff439822767012/?utm_source=claude_desktop",
                    "authors": "Dong Huang et al.",
                    "year": 2024
                },
                {
                    "n": 116,
                    "title": "EffiBench-X: A Multi-Language Benchmark for Measuring Efficiency of LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/0bf8c3a151a05e07b1caf0c2179e2d84/?utm_source=claude_desktop",
                    "authors": "Yuhao Qing et al.",
                    "year": 2025
                },
                {
                    "n": 118,
                    "title": "A Performance Study of LLM-Generated Code on Leetcode",
                    "url": "https://consensus.app/papers/details/3d2ea3d930005267bdc2c5d52e1dd5e3/?utm_source=claude_desktop",
                    "authors": "Tristan Coignion et al.",
                    "year": 2024
                },
                {
                    "n": 119,
                    "title": "Runtime and Memory Performance of Human-Written and LLM-Generated Code: An Empirical Study",
                    "url": "https://consensus.app/papers/details/b41503bcdfc55c70947abffc9e8c67f2/?utm_source=claude_desktop",
                    "authors": "M. Krishna et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should you check before ranking them?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-34",
            "claim": "A merge outcome does not measure whether agent code is correct: only 35.7 percent of rejections were clear agent failures, repository popularity moved the merge rate from 91.58 to 60.05 percent, and merged fixes often did not deliver",
            "grade": "moderate",
            "boundary": "9,799 human-reviewed PRs in [55], 2.7 million PRs in [50], and re-executed performance fixes in [56], 2025 agents",
            "role": "key",
            "sources": [
                {
                    "n": 50,
                    "title": "AI Coding Agents on GitHub: Repository Popularity as a Hidden Confounder in the Acceptance of 2.4 Million Agent-Authored Pull Requests",
                    "url": "https://consensus.app/papers/details/ffed8d03dcb153088b542c02483da239/?utm_source=claude_desktop",
                    "authors": "Perseus Bhavnagri",
                    "year": 2026
                },
                {
                    "n": 55,
                    "title": "Why Are Agentic Pull Requests Merged or Rejected? An Empirical Study",
                    "url": "https://consensus.app/papers/details/166b021eb3d55864a6e40907d2f90dcd/?utm_source=claude_desktop",
                    "authors": "Sien Reeve Ordonez Peralta et al.",
                    "year": 2026
                },
                {
                    "n": 56,
                    "title": "Merged, Not Measured: An Empirical Study of Performance Issues Fixed by Coding Agents",
                    "url": "https://consensus.app/papers/details/9a571a92be545a16a34224ca1a573132/?utm_source=claude_desktop",
                    "authors": "Zhen-Yu Qi et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-47",
            "claim": "A merged AI-generated pull request shows that its code is correct",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Merge tracks the repository's history with the agent, not the content of the fix, and integration follows contextual fit and maintainer trust",
            "role": "distractor",
            "sources": [
                {
                    "n": 34,
                    "title": "PatchTrack: A comprehensive analysis of ChatGPT’s influence on pull request outcomes",
                    "url": "https://consensus.app/papers/details/3707ff3439af551eadb753de1afa66ac/?utm_source=claude_desktop",
                    "authors": "Daniel Ogenrwot et al.",
                    "year": 2026
                },
                {
                    "n": 55,
                    "title": "Why Are Agentic Pull Requests Merged or Rejected? An Empirical Study",
                    "url": "https://consensus.app/papers/details/166b021eb3d55864a6e40907d2f90dcd/?utm_source=claude_desktop",
                    "authors": "Sien Reeve Ordonez Peralta et al.",
                    "year": 2026
                },
                {
                    "n": 56,
                    "title": "Merged, Not Measured: An Empirical Study of Performance Issues Fixed by Coding Agents",
                    "url": "https://consensus.app/papers/details/9a571a92be545a16a34224ca1a573132/?utm_source=claude_desktop",
                    "authors": "Zhen-Yu Qi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should you check in those tests?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-69",
            "claim": "Tests an LLM generates for changed code keep asserting the old behavior: under semantic-altering changes, over 99 percent of the failing new tests passed on the original program",
            "grade": "moderate",
            "boundary": "Eight models on 22,374 program variants in 2026, one study. Pass rates fell from 100 to 66 percent and branch coverage from 76 to 60 percent",
            "role": "key",
            "sources": [
                {
                    "n": 98,
                    "title": "Evaluating LLM-Based Test Generation Under Software Evolution",
                    "url": "https://consensus.app/papers/details/b6171aa6d1f159f7959a7804672d1a6b/?utm_source=claude_desktop",
                    "authors": "Sabaat Haroon et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should you conclude for your own repositories?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-99",
            "claim": "How often agent changes are reverted depends on the agent: reverting commits appeared in 0.7 percent of Codex pull requests and 7.6 percent of Copilot ones, and one study put Codex below the human revert rate and Devin above it",
            "grade": "moderate",
            "boundary": "33,580 AIDev pull requests in [132] and 37,623 provenance-labelled pull requests in [133], 2025 agents. The two studies count reverts differently",
            "role": "key",
            "sources": [
                {
                    "n": 132,
                    "title": "When AI Code Doesn’t Stick: An Empirical Study on Reverted Changes Introduced by AI Coding Agents",
                    "url": "https://consensus.app/papers/details/ec1903459026515eb40370d85ec929fe/?utm_source=claude_desktop",
                    "authors": "Issam Oukhay et al.",
                    "year": 2026
                },
                {
                    "n": 133,
                    "title": "Not All Agents Are Equal: Code Quality and Post-Merge Maintenance Across Five Autonomous Coding Agents in the Wild",
                    "url": "https://consensus.app/papers/details/1f4d21ffe9f45d0ea1f56b2bd246aceb/?utm_source=claude_desktop",
                    "authors": "Obada Kraishan",
                    "year": 2026
                }
            ]
        }
    ],
    "What should you do with that list?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-72",
            "claim": "Feeding surviving mutants back to the model makes its generated tests catch more faults: up to 28 percent more faulty snippets were detected, and engineers at Meta accepted 73 percent of mutation-guided tests",
            "grade": "moderate",
            "boundary": "Codex-era and 2025 models in [102] and [95], and an industrial deployment on 10,795 Kotlin classes in 2025 in [103]",
            "role": "key",
            "sources": [
                {
                    "n": 95,
                    "title": "Mutation-Guided Unit Test Generation With a Large Language Model",
                    "url": "https://consensus.app/papers/details/1294c8851429553fa813ae4994584a5f/?utm_source=claude_desktop",
                    "authors": "Guan-Cheng Wang et al.",
                    "year": 2025
                },
                {
                    "n": 102,
                    "title": "Effective Test Generation Using Pre-trained Large Language Models and Mutation Testing",
                    "url": "https://consensus.app/papers/details/1b503a28fcfc5f448ba8fe96e8543460/?utm_source=claude_desktop",
                    "authors": "Arghavan Moradi Dakhel et al.",
                    "year": 2023
                },
                {
                    "n": 103,
                    "title": "Mutation-Guided LLM-based Test Generation at Meta",
                    "url": "https://consensus.app/papers/details/56fb7d542b9c58cb83ba3a12c69261d0/?utm_source=claude_desktop",
                    "authors": "Mark Harman et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What should you expect from its accuracy?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-62",
            "claim": "The correctness of generated code falls steeply with task difficulty: Copilot's suggestions were accepted on 89.3 percent of easy LeetCode problems against 43.4 percent of hard ones",
            "grade": "strong",
            "boundary": "Copilot on 2,033 LeetCode problems in four languages in 2024-25 in [87], ChatGPT (GPT-3.5) on 4,066 programs in 2023 in [86], and five completion tools on 65,325 suggestions in 2026 in [88]. Competitive problems, not repository tasks",
            "role": "key",
            "sources": [
                {
                    "n": 86,
                    "title": "Refining ChatGPT-Generated Code: Characterizing and Mitigating Code Quality Issues",
                    "url": "https://consensus.app/papers/details/355494740f485f46b9a4f1724fb1273e/?utm_source=claude_desktop",
                    "authors": "Yue Liu et al.",
                    "year": 2023
                },
                {
                    "n": 87,
                    "title": "Assessing and Analyzing the Correctness of GitHub Copilot’s Code Suggestions",
                    "url": "https://consensus.app/papers/details/92528dc3656c50c19468eb7f99219a4f/?utm_source=claude_desktop",
                    "authors": "Ran Mo et al.",
                    "year": 2025
                },
                {
                    "n": 88,
                    "title": "A Multi-Dimensional Quality Evaluation of Code Generated by LLM-Based Tools across Multiple Programming Languages",
                    "url": "https://consensus.app/papers/details/3f15bf39ff0957eab5bf3de6be76c792/?utm_source=claude_desktop",
                    "authors": "Rui-Meng Li et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should you expect from the tests?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-70",
            "claim": "On real-world functions whose tests have not leaked into training data, LLM-generated tests are far weaker than on common benchmarks: about 41 percent accurate with a 40 percent mutation score across 12 models",
            "grade": "moderate",
            "boundary": "12 models in 2025 on 3,909 Python functions, against 91.79 percent accuracy on TestEval. One benchmark study",
            "role": "key",
            "sources": [
                {
                    "n": 99,
                    "title": "Benchmarking LLMs for Unit Test Generation from Real-World Functions",
                    "url": "https://consensus.app/papers/details/35889c705c4d57d0a8e727c6f155ff68/?utm_source=claude_desktop",
                    "authors": "Dong Huang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What should you expect on repository-level tasks?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-86",
            "claim": "On repository-level tasks, even frontier models solve a minority: GPT-4 passed 20.73 percent of EvoCodeBench, GPT-5 passed 37.57 percent of masked-file reconstructions with full context, and the best model passed 45.6 percent of class-level tasks",
            "grade": "strong",
            "boundary": "Ten 2024 models in [112], eight 2026 models in [113], and five frontier models on tasks from code contributed after January 2025 in [111]. Real repositories, not competition problems",
            "role": "key",
            "sources": [
                {
                    "n": 111,
                    "title": "ClassEval-Pro: A Cross-Domain Benchmark for Class-Level Code Generation",
                    "url": "https://consensus.app/papers/details/512c9ee7731e5c8189717fa3e21d427a/?utm_source=claude_desktop",
                    "authors": "Ye-Heng Chen et al.",
                    "year": 2026
                },
                {
                    "n": 112,
                    "title": "EvoCodeBench: An Evolving Code Generation Benchmark Aligned with Real-World Code Repositories",
                    "url": "https://consensus.app/papers/details/a264cb15d5385431b8676b51e6a84425/?utm_source=claude_desktop",
                    "authors": "Jia Li et al.",
                    "year": 2024
                },
                {
                    "n": 113,
                    "title": "ReCUBE: Evaluating Repository-Level Context Utilization in Code Generation",
                    "url": "https://consensus.app/papers/details/2b50d7dfeb7d5dd493e51b4f1a5617bc/?utm_source=claude_desktop",
                    "authors": "Jiseung Hong et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should you verify before approving?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-94",
            "claim": "Agent pull request descriptions sometimes claim changes the diff does not contain, and such pull requests are accepted far less often: 28.3 against 80.0 percent, and 3.5 times slower to merge",
            "grade": "moderate",
            "boundary": "23,247 agentic pull requests from five 2025 agents, one study. 1.7 percent showed high inconsistency, and unimplemented claims were 45.4 percent of those",
            "role": "key",
            "sources": [
                {
                    "n": 126,
                    "title": "Analyzing Message-Code Inconsistency in AI Coding Agent-Authored Pull Requests",
                    "url": "https://consensus.app/papers/details/2e0f5c13aa0a52f389a7d329c85e0a2e/?utm_source=claude_desktop",
                    "authors": "Jing-Zhi Gong et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What should your policy require before merge?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-91",
            "claim": "On real performance work, LLM optimizations are volatile and lag human developers, because the models struggle to find the hotspot, and merged agent performance fixes often did not deliver",
            "grade": "moderate",
            "boundary": "65 performance tasks from open-source Java projects with JMH benchmarks in 2025 in [120], and re-executed agent performance fixes in 2026 in [56]",
            "role": "key",
            "sources": [
                {
                    "n": 56,
                    "title": "Merged, Not Measured: An Empirical Study of Performance Issues Fixed by Coding Agents",
                    "url": "https://consensus.app/papers/details/9a571a92be545a16a34224ca1a573132/?utm_source=claude_desktop",
                    "authors": "Zhen-Yu Qi et al.",
                    "year": 2026
                },
                {
                    "n": 120,
                    "title": "Do AI Models Dream of Faster Code? An Empirical Study on LLM-Proposed Performance Improvements in Real-World Software",
                    "url": "https://consensus.app/papers/details/8baab2fdc946599fbf14f86d9065559a/?utm_source=claude_desktop",
                    "authors": "Lirong Yi et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What stays stable across generations, per bug taxonomies?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-01",
            "claim": "Bugs in LLM-generated code fall into recurring patterns that differ from human bugs: misreading the prompt, missing corner cases, hallucinated objects, wrong attributes and incomplete generation",
            "grade": "strong",
            "boundary": "Codex, CodeGen and PanGu-Coder (2022-era) in [1], three closed and six open 2023-24 models in [2], six 2023-24 models on HumanEval in [4]. The categories recur across generations. Their frequencies do not",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Bugs in large language models generated code: an empirical study",
                    "url": "https://consensus.app/papers/details/24b7261ba90a5e2db5576a1d1b601fb7/?utm_source=claude_desktop",
                    "authors": "Florian Tambon et al.",
                    "year": 2024
                },
                {
                    "n": 2,
                    "title": "What is wrong with your code generated by large language models? An extensive study",
                    "url": "https://consensus.app/papers/details/562cf8c1f92058efb258d37b211d3e08/?utm_source=claude_desktop",
                    "authors": "Shi-Han Dou et al.",
                    "year": 2024
                },
                {
                    "n": 4,
                    "title": "Towards Understanding the Characteristics of Code Generation Errors Made by Large Language Models",
                    "url": "https://consensus.app/papers/details/934bb5890b5451f185d9949951f9da2f/?utm_source=claude_desktop",
                    "authors": "Zhijie Wang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What tends to come with that many bot comments?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-113",
            "claim": "The more comments a review bot leaves on an agent pull request, the longer the pull request takes to resolve and the lower the average relevance of the comments",
            "grade": "moderate",
            "boundary": "7,416 reviewer-bot comments on 4,532 AIDev pull requests in 2026, one study, association only. Comment quality itself showed no link to the outcome",
            "role": "key",
            "sources": [
                {
                    "n": 153,
                    "title": "On the Footprints of Reviewer Bots' Feedback on Agentic Pull Requests in OSS GitHub Repositories",
                    "url": "https://consensus.app/papers/details/98c3e26884be58219b55fe7a114fc449/?utm_source=claude_desktop",
                    "authors": "Syeda Kaneez Fatima et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What tends to happen to their inline comments?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-58",
            "claim": "Repeat reviewers approve agent pull requests more often and leave fewer inline comments as they gain experience with them, while the pull requests do not get smaller",
            "grade": "moderate",
            "boundary": "400 reviewers and 11,429 reviews over seven months in AIDev, 2025 agents, one within-reviewer preprint. Approval rose from 30.1 to 36.8 percent while human pull request approval fell",
            "role": "key",
            "sources": [
                {
                    "n": 79,
                    "title": "Habituation at the Gate: Rising Approval and Declining Scrutiny in Human Review of AI Agent Code",
                    "url": "https://consensus.app/papers/details/78f883481e46588492f7719b59914ff4/?utm_source=claude_desktop",
                    "authors": "Hao-Ran Yu et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-79",
            "claim": "Reviewers calibrate their trust in agent pull requests as their experience with them grows",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Rising approval, fewer inline comments and longer queue times fit habituation under workload better than calibration. Serves Human Review",
            "role": "distractor",
            "sources": [
                {
                    "n": 79,
                    "title": "Habituation at the Gate: Rising Approval and Declining Scrutiny in Human Review of AI Agent Code",
                    "url": "https://consensus.app/papers/details/78f883481e46588492f7719b59914ff4/?utm_source=claude_desktop",
                    "authors": "Hao-Ran Yu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What tends to rise for the engineers?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-50",
            "claim": "Engineers find LLM review feedback less emotionally costly than peer feedback, but its excess detail raises their cognitive load, and they adopt it only as far as they trust it and it has the context",
            "grade": "moderate",
            "boundary": "Interviews with 20 engineers about ChatGPT-4o reviews in two studies by the same authors in [70] and [71], 2025, so not independent. Self-report",
            "role": "key",
            "sources": [
                {
                    "n": 70,
                    "title": "Human and Machine: How Software Engineers Perceive and Engage with AI-Assisted Code Reviews Compared to Their Peers",
                    "url": "https://consensus.app/papers/details/386c4f9791895f4292bc853caa6825e7/?utm_source=claude_desktop",
                    "authors": "Adam Alami et al.",
                    "year": 2025
                },
                {
                    "n": 71,
                    "title": "Engagement in Code Review: Emotional, Behavioral, and Cognitive Dimensions in Peer vs. LLM Interactions",
                    "url": "https://consensus.app/papers/details/78b3579badea5aac980c332f58779cc2/?utm_source=claude_desktop",
                    "authors": "Adam Alami et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What tracked their rejection most?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-53",
            "claim": "Agent pull requests that touch security merge less often and wait longer for review than other agent pull requests, and their rejection tracks complexity and verbosity rather than the security topic",
            "grade": "moderate",
            "boundary": "1,293 confirmed security-related pull requests of 33,000 in AIDev, 2025 agents, one study. The outcome is the review and the merge, not a vulnerability",
            "role": "key",
            "sources": [
                {
                    "n": 74,
                    "title": "Security in the Age of AI Teammates: An Empirical Study of Agentic Pull Requests on GitHub",
                    "url": "https://consensus.app/papers/details/7a96f667b78051bd9623ffc5013f17a6/?utm_source=claude_desktop",
                    "authors": "Mohammed Latif Siddiq et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What usually explains the speed?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-59",
            "claim": "AI-co-authored pull requests merge faster and with less feedback than human ones, and about 80 percent of those from contributors with no prior ownership merge without explicit review",
            "grade": "moderate",
            "boundary": "AIDev extended with code ownership in [80], consistent with [49], 2025 agents",
            "role": "key",
            "sources": [
                {
                    "n": 49,
                    "title": "These Aren't the Reviews You're Looking For How Humans Review AI-Generated Pull Requests",
                    "url": "https://consensus.app/papers/details/49dceaa4b73b5cbd85c0c8f4478cfb23/?utm_source=claude_desktop",
                    "authors": "Kacper Duma et al.",
                    "year": 2026
                },
                {
                    "n": 80,
                    "title": "On Autopilot? An Empirical Study of Human–AI Teaming and Review Practices in Open Source",
                    "url": "https://consensus.app/papers/details/45f84a8e467a549e887719284fba374d/?utm_source=claude_desktop",
                    "authors": "Haoyu Gao et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-78",
            "claim": "A tidy, plausible AI-generated change needs less review",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Agent pull requests carried more redundancy while reviewers reacted more positively, and repeat reviewers approved more and commented less while the pull requests did not get easier. Serves Human Review",
            "role": "distractor",
            "sources": [
                {
                    "n": 10,
                    "title": "More Code, Less Reuse: Investigation on Code Quality and Reviewer Sentiment towards AI-generated Pull Requests",
                    "url": "https://consensus.app/papers/details/78689d2069d658c084912ec2dc0024ec/?utm_source=claude_desktop",
                    "authors": "Hao Huang et al.",
                    "year": 2026
                },
                {
                    "n": 79,
                    "title": "Habituation at the Gate: Rising Approval and Declining Scrutiny in Human Review of AI Agent Code",
                    "url": "https://consensus.app/papers/details/78f883481e46588492f7719b59914ff4/?utm_source=claude_desktop",
                    "authors": "Hao-Ran Yu et al.",
                    "year": 2026
                },
                {
                    "n": 80,
                    "title": "On Autopilot? An Empirical Study of Human–AI Teaming and Review Practices in Open Source",
                    "url": "https://consensus.app/papers/details/45f84a8e467a549e887719284fba374d/?utm_source=claude_desktop",
                    "authors": "Haoyu Gao et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What was the most common mismatch type in such cases?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-94",
            "claim": "Agent pull request descriptions sometimes claim changes the diff does not contain, and such pull requests are accepted far less often: 28.3 against 80.0 percent, and 3.5 times slower to merge",
            "grade": "moderate",
            "boundary": "23,247 agentic pull requests from five 2025 agents, one study. 1.7 percent showed high inconsistency, and unimplemented claims were 45.4 percent of those",
            "role": "key",
            "sources": [
                {
                    "n": 126,
                    "title": "Analyzing Message-Code Inconsistency in AI Coding Agent-Authored Pull Requests",
                    "url": "https://consensus.app/papers/details/2e0f5c13aa0a52f389a7d329c85e0a2e/?utm_source=claude_desktop",
                    "authors": "Jing-Zhi Gong et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What was the usual failure in those specifications?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-105",
            "claim": "A specification is only as useful as its author: a correct formal specification lifted resolution from 85 to 95 percent, while an agent that wrote its own gained nothing and only 56 percent of its specifications passed audit",
            "grade": "moderate",
            "boundary": "Claude Opus 4.8 on 500 real issues in 2026, one study. The usual failure was a specification that constrained only part of the behavior",
            "role": "key",
            "sources": [
                {
                    "n": 139,
                    "title": "SWE-Proof: Can Language Models Resolve Real-World Issues with Machine-Checked Proofs?",
                    "url": "https://consensus.app/papers/details/e3ee911f6169512083d3e7481f52858b/?utm_source=claude_desktop",
                    "authors": "George Ma et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What went with a higher no-review rate?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-102",
            "claim": "Projects that review less pay more maintenance on agent code later: each 10-point rise in a project's no-review rate went with about 6 percent more agent maintenance burden",
            "grade": "moderate",
            "boundary": "182 repositories tracked after merge in 2026, 2025 agents, one study, association only",
            "role": "key",
            "sources": [
                {
                    "n": 135,
                    "title": "Do These Violent Delights Have Violent Ends? Measuring the Post-Merge Fate of Agentic Code",
                    "url": "https://consensus.app/papers/details/1cb432be23e352fa8522f59fa1a1774a/?utm_source=claude_desktop",
                    "authors": "Chun Xia et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-78",
            "claim": "A tidy, plausible AI-generated change needs less review",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Agent pull requests carried more redundancy while reviewers reacted more positively, and repeat reviewers approved more and commented less while the pull requests did not get easier. Serves Human Review",
            "role": "distractor",
            "sources": [
                {
                    "n": 10,
                    "title": "More Code, Less Reuse: Investigation on Code Quality and Reviewer Sentiment towards AI-generated Pull Requests",
                    "url": "https://consensus.app/papers/details/78689d2069d658c084912ec2dc0024ec/?utm_source=claude_desktop",
                    "authors": "Hao Huang et al.",
                    "year": 2026
                },
                {
                    "n": 79,
                    "title": "Habituation at the Gate: Rising Approval and Declining Scrutiny in Human Review of AI Agent Code",
                    "url": "https://consensus.app/papers/details/78f883481e46588492f7719b59914ff4/?utm_source=claude_desktop",
                    "authors": "Hao-Ran Yu et al.",
                    "year": 2026
                },
                {
                    "n": 80,
                    "title": "On Autopilot? An Empirical Study of Human–AI Teaming and Review Practices in Open Source",
                    "url": "https://consensus.app/papers/details/45f84a8e467a549e887719284fba374d/?utm_source=claude_desktop",
                    "authors": "Haoyu Gao et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What were description styles associated with?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-117",
            "claim": "How an agent writes its pull request description is associated with how reviewers engage, how fast they respond and whether the pull request merges",
            "grade": "moderate",
            "boundary": "AIDev pull requests from five 2025 agents in [157], and the description-to-diff inconsistency study in [126]",
            "role": "key",
            "sources": [
                {
                    "n": 126,
                    "title": "Analyzing Message-Code Inconsistency in AI Coding Agent-Authored Pull Requests",
                    "url": "https://consensus.app/papers/details/2e0f5c13aa0a52f389a7d329c85e0a2e/?utm_source=claude_desktop",
                    "authors": "Jing-Zhi Gong et al.",
                    "year": 2026
                },
                {
                    "n": 157,
                    "title": "How AI Coding Agents Communicate: A Study of Pull Request Characteristics and Human Review Responses",
                    "url": "https://consensus.app/papers/details/811ca00aeb735ffb92674ce93355fcad/?utm_source=claude_desktop",
                    "authors": "Kanetaka Watanabe et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What will its summary most likely describe?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-76",
            "claim": "LLM summaries of code describe what the code seems meant to do rather than what it does: GPT-4 summaries missed injected behavior changes on about half of real programs, and accuracy fell with complexity",
            "grade": "moderate",
            "boundary": "624 mutation and summary evaluations in 2026. GPT-4 reached 49.3 percent on real programs and 17.3 percent on multi-threaded ones, and GPT-5.2 reached 85.3 percent. The gap narrows with the generation and does not close",
            "role": "key",
            "sources": [
                {
                    "n": 92,
                    "title": "Using Mutation-Analysis to Examine an LLM's Ability to Summarize Code",
                    "url": "https://consensus.app/papers/details/8f5bffd05f4958c8aa5915cde803d98c/?utm_source=claude_desktop",
                    "authors": "Lara Khatib et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What will most rejected pull requests tell you directly?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-118",
            "claim": "Most rejected agent pull requests are closed without any inline reviewer feedback, 84.2 percent in one study, and missing reviewer engagement is itself a named rejection pattern",
            "grade": "moderate",
            "boundary": "12,433 AIDev pull requests in [51] and 600 analyzed rejections in [53], 2025 agents",
            "role": "key",
            "sources": [
                {
                    "n": 51,
                    "title": "Coding Agents in the Wild: Failure Modes and Rejection Patterns of AI-Generated Pull Requests",
                    "url": "https://consensus.app/papers/details/51f4b4122313536d83592f207d004050/?utm_source=claude_desktop",
                    "authors": "M. Hindi et al.",
                    "year": 2026
                },
                {
                    "n": 53,
                    "title": "Where Do AI Coding Agents Fail? An Empirical Study of Failed Agentic Pull Requests in GitHub",
                    "url": "https://consensus.app/papers/details/53381ddba9175a3bbd994695892e0535/?utm_source=claude_desktop",
                    "authors": "Ramtin Ehsani et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-80",
            "claim": "Maintainers reject agent pull requests because an AI wrote them",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Rejections follow incomplete implementation, inadequate tests and workflow constraints, and surveyed reviewers said AI authorship was not a categorical rejection signal. Serves Pull Request Outcomes",
            "role": "distractor",
            "sources": [
                {
                    "n": 55,
                    "title": "Why Are Agentic Pull Requests Merged or Rejected? An Empirical Study",
                    "url": "https://consensus.app/papers/details/166b021eb3d55864a6e40907d2f90dcd/?utm_source=claude_desktop",
                    "authors": "Sien Reeve Ordonez Peralta et al.",
                    "year": 2026
                },
                {
                    "n": 57,
                    "title": "Do AI-Generated Pull Requests Get Rejected More? (Yes but Why?)",
                    "url": "https://consensus.app/papers/details/c5edc6f944385b359f482f10e95bf44d/?utm_source=claude_desktop",
                    "authors": "Yi-Ru Wang et al.",
                    "year": 2026
                },
                {
                    "n": 72,
                    "title": "Who Pays the Review Cost? Triage, Fairness, and Accountability in AI-authored Pull Requests",
                    "url": "https://consensus.app/papers/details/88245d83dc2f526ba000c7a7a8797804/?utm_source=claude_desktop",
                    "authors": "Md Shamimur Rahman et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What will you most likely find?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-118",
            "claim": "Most rejected agent pull requests are closed without any inline reviewer feedback, 84.2 percent in one study, and missing reviewer engagement is itself a named rejection pattern",
            "grade": "moderate",
            "boundary": "12,433 AIDev pull requests in [51] and 600 analyzed rejections in [53], 2025 agents",
            "role": "key",
            "sources": [
                {
                    "n": 51,
                    "title": "Coding Agents in the Wild: Failure Modes and Rejection Patterns of AI-Generated Pull Requests",
                    "url": "https://consensus.app/papers/details/51f4b4122313536d83592f207d004050/?utm_source=claude_desktop",
                    "authors": "M. Hindi et al.",
                    "year": 2026
                },
                {
                    "n": 53,
                    "title": "Where Do AI Coding Agents Fail? An Empirical Study of Failed Agentic Pull Requests in GitHub",
                    "url": "https://consensus.app/papers/details/53381ddba9175a3bbd994695892e0535/?utm_source=claude_desktop",
                    "authors": "Ramtin Ehsani et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-80",
            "claim": "Maintainers reject agent pull requests because an AI wrote them",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Rejections follow incomplete implementation, inadequate tests and workflow constraints, and surveyed reviewers said AI authorship was not a categorical rejection signal. Serves Pull Request Outcomes",
            "role": "distractor",
            "sources": [
                {
                    "n": 55,
                    "title": "Why Are Agentic Pull Requests Merged or Rejected? An Empirical Study",
                    "url": "https://consensus.app/papers/details/166b021eb3d55864a6e40907d2f90dcd/?utm_source=claude_desktop",
                    "authors": "Sien Reeve Ordonez Peralta et al.",
                    "year": 2026
                },
                {
                    "n": 57,
                    "title": "Do AI-Generated Pull Requests Get Rejected More? (Yes but Why?)",
                    "url": "https://consensus.app/papers/details/c5edc6f944385b359f482f10e95bf44d/?utm_source=claude_desktop",
                    "authors": "Yi-Ru Wang et al.",
                    "year": 2026
                },
                {
                    "n": 72,
                    "title": "Who Pays the Review Cost? Triage, Fairness, and Accountability in AI-authored Pull Requests",
                    "url": "https://consensus.app/papers/details/88245d83dc2f526ba000c7a7a8797804/?utm_source=claude_desktop",
                    "authors": "Md Shamimur Rahman et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What would many more tests likely show?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-08",
            "claim": "Benchmark tests overstate the correctness of LLM code: 80 times more tests cut pass rates by up to 28.9 percent and reordered the model ranking",
            "grade": "strong",
            "boundary": "26 models including GPT-4 in 2023 in [11]. [12] finds low branch coverage and mutation scores in the same benchmarks, and [13] finds property tests failing 18 to 23 percent of solutions on StarCoder and CodeLlama",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "Is Your Code Generated by ChatGPT Really Correct? Rigorous Evaluation of Large Language Models for Code Generation",
                    "url": "https://consensus.app/papers/details/4010d665ed72563797a40ab2a89696c0/?utm_source=claude_desktop",
                    "authors": "Jiawei Liu et al.",
                    "year": 2023
                },
                {
                    "n": 12,
                    "title": "Evaluating the Test Adequacy of Benchmarks for LLMs on Code Generation",
                    "url": "https://consensus.app/papers/details/e2231bf014fa55259f22adcb5eac6b2c/?utm_source=claude_desktop",
                    "authors": "Xiangyue Liu et al.",
                    "year": 2025
                },
                {
                    "n": 13,
                    "title": "From Prompts to Properties: Rethinking LLM Code Generation with Property-Based Testing",
                    "url": "https://consensus.app/papers/details/718920c6b39e5d04993803805f09b3e0/?utm_source=claude_desktop",
                    "authors": "Dibyendu Brinto Bose",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-39",
            "claim": "If AI-generated code passes its tests, it is correct",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Benchmark tests miss wrong code at scale, property tests fail solutions that unit tests pass, and tests written from faulty code agree with the fault",
            "role": "distractor",
            "sources": [
                {
                    "n": 11,
                    "title": "Is Your Code Generated by ChatGPT Really Correct? Rigorous Evaluation of Large Language Models for Code Generation",
                    "url": "https://consensus.app/papers/details/4010d665ed72563797a40ab2a89696c0/?utm_source=claude_desktop",
                    "authors": "Jiawei Liu et al.",
                    "year": 2023
                },
                {
                    "n": 13,
                    "title": "From Prompts to Properties: Rethinking LLM Code Generation with Property-Based Testing",
                    "url": "https://consensus.app/papers/details/718920c6b39e5d04993803805f09b3e0/?utm_source=claude_desktop",
                    "authors": "Dibyendu Brinto Bose",
                    "year": 2025
                },
                {
                    "n": 14,
                    "title": "Correct According to Whom? Auditing What LLM-Generated Tests Actually Check",
                    "url": "https://consensus.app/papers/details/da1d9ace89bc57f4b151aa90f2dee731/?utm_source=claude_desktop",
                    "authors": "Sarah Dagger",
                    "year": 2026
                },
                {
                    "n": 15,
                    "title": "On the risk of coding before testing: An empirical study on LLM-based test generation workflow",
                    "url": "https://consensus.app/papers/details/cb7075d56dc05da3817041e998e75762/?utm_source=claude_desktop",
                    "authors": "Michael Konstantinou et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "When did a second model help in 2026 studies?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-48",
            "claim": "A second model reviewing generated code helps only in some pairings: a reviewer from another model family was not significantly better than the same model in a fresh session, and a weaker reviewer lowered a stronger model's pass rate",
            "grade": "moderate",
            "boundary": "900 review sessions with three 2026 reviewer models from two developers in [65], and Claude and Codex on 116 LiveCodeBench tasks in 2026 in [66]. Reviewer capability and model family are not separated",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "When Does a Second Model Help? Cross-Model Review in LLM Verification",
                    "url": "https://consensus.app/papers/details/7c2dd50cbbd6513d89512cd18764b555/?utm_source=claude_desktop",
                    "authors": "Taeui Song",
                    "year": 2026
                },
                {
                    "n": 66,
                    "title": "Cross-Model LLM Code Review: Should you use Claude to review Codex or vice versa?",
                    "url": "https://consensus.app/papers/details/60f6c7745deb5ff4a46c63097b49b332/?utm_source=claude_desktop",
                    "authors": "Zuo-Dong Xiang et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-77",
            "claim": "A second model from a different family catches what the first model missed",
            "grade": "contested",
            "boundary": "A different-family reviewer was not significantly better than a fresh same-model session in [65], though the two found partly different errors. Claude raised Codex drafts and Codex lowered Claude drafts in [66]. The reviewer's strength decides, as `-48` grades. Serves AI Reviewers",
            "role": "distractor",
            "sources": [
                {
                    "n": 65,
                    "title": "When Does a Second Model Help? Cross-Model Review in LLM Verification",
                    "url": "https://consensus.app/papers/details/7c2dd50cbbd6513d89512cd18764b555/?utm_source=claude_desktop",
                    "authors": "Taeui Song",
                    "year": 2026
                },
                {
                    "n": 66,
                    "title": "Cross-Model LLM Code Review: Should you use Claude to review Codex or vice versa?",
                    "url": "https://consensus.app/papers/details/60f6c7745deb5ff4a46c63097b49b332/?utm_source=claude_desktop",
                    "authors": "Zuo-Dong Xiang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "When did explanations actually reduce overreliance?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-82",
            "claim": "Overreliance on an AI answer falls when checking the answer becomes cheaper, and rises as the task gets harder, so an explanation helps only when it cuts the cost of verification",
            "grade": "moderate",
            "boundary": "Five maze-task studies with 731 participants in 2022, a simulated AI, one paper. Consistent with `-23` on code",
            "role": "key",
            "sources": [
                {
                    "n": 107,
                    "title": "Explanations Can Reduce Overreliance on AI Systems During Decision-Making",
                    "url": "https://consensus.app/papers/details/5759c2c93f8e59a3a6f1313c1b768659/?utm_source=claude_desktop",
                    "authors": "Helena Vasconcelos et al.",
                    "year": 2022
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-43",
            "claim": "An AI explanation of generated code helps a reviewer judge whether it is correct",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Explanations gave no accuracy benefit, poor ones raised confidence, and full explanations raised trust without raising agreement",
            "role": "distractor",
            "sources": [
                {
                    "n": 29,
                    "title": "Programmers Are Poor and Overconfident Judges of LLM-Generated Assertions",
                    "url": "https://consensus.app/papers/details/18591069ad8055949e678e74b6d7f4d1/?utm_source=claude_desktop",
                    "authors": "Zhanna Kaufman et al.",
                    "year": 2026
                },
                {
                    "n": 30,
                    "title": "Evaluating the Impact of Explainable AI on Trust in AI-Assisted Code Review",
                    "url": "https://consensus.app/papers/details/c257fb0af1e952e484a9e2e73a637871/?utm_source=claude_desktop",
                    "authors": "Zhen-Han Gao et al.",
                    "year": 2026
                },
                {
                    "n": 31,
                    "title": "Exploring automation bias in human–AI collaboration: a review and implications for explainable AI",
                    "url": "https://consensus.app/papers/details/c15457f004325789909055df8acbdd9d/?utm_source=claude_desktop",
                    "authors": "Giuseppe Romeo et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "When does that abandonment most often happen?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-55",
            "claim": "Agent pull requests are often abandoned during review iteration: 28.3 percent merge at once, while many stall when the feedback is subjective, and agent-only reviewed pull requests are abandoned more often",
            "grade": "moderate",
            "boundary": "AIDev, 2025 agents, in [75] and [48]",
            "role": "key",
            "sources": [
                {
                    "n": 48,
                    "title": "From Industry Claims to Empirical Reality: An Empirical Study of Code Review Agents in Pull Requests",
                    "url": "https://consensus.app/papers/details/266cd832fc69555683dfb09fc87e42d3/?utm_source=claude_desktop",
                    "authors": "Kowshik Chowdhury et al.",
                    "year": 2026
                },
                {
                    "n": 75,
                    "title": "Early-Stage Prediction of Review Effort in AI-Generated Pull Requests",
                    "url": "https://consensus.app/papers/details/e84d5d4756d85f26be578d807e5f971e/?utm_source=claude_desktop",
                    "authors": "Dao Sy Duy Minh et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "When the summary is wrong, what happens?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-109",
            "claim": "An incorrect AI summary of code substantially worsens a developer's bug detection, even though correct summaries help with summarizing",
            "grade": "moderate",
            "boundary": "A controlled study with 47 participants on GitHub code in 2026, one study. Consistent with `-76` and `-20`",
            "role": "key",
            "sources": [
                {
                    "n": 146,
                    "title": "Sweat the Details: Exercise Breaks and AI Assistance in Code Summarization",
                    "url": "https://consensus.app/papers/details/2b98b5e1db2c5decbf734fe374909279/?utm_source=claude_desktop",
                    "authors": "Amy Wei et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "When were suggestions engaged with most in a field study?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-84",
            "claim": "When a suggestion arrives decides whether it is used: proactive suggestions at workflow boundaries drew 52 percent engagement, mid-task ones were dismissed 62 percent of the time, and hiding suggestions likely to be rejected saves verification time",
            "grade": "moderate",
            "boundary": "229 proactive interventions for 15 developers in a production IDE in 2026 in [109], and Copilot telemetry from 535 programmers in 2023 in [33]",
            "role": "key",
            "sources": [
                {
                    "n": 33,
                    "title": "When to Show a Suggestion? Integrating Human Feedback in AI-Assisted Programming",
                    "url": "https://consensus.app/papers/details/8228feabbfe75a21b2b6e96314041b33/?utm_source=claude_desktop",
                    "authors": "Hussein Mozannar et al.",
                    "year": 2023
                },
                {
                    "n": 109,
                    "title": "Developer Interaction Patterns with Proactive AI: A Five-Day Field Study",
                    "url": "https://consensus.app/papers/details/0daf70b227b5501fadd79da0ab13bd9d/?utm_source=claude_desktop",
                    "authors": "Nadine Kuo et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Where are reviewers least accurate?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-19",
            "claim": "Programmers judge incorrect LLM-generated assertions far worse than correct ones, 49 against 74 percent accuracy, with the same confidence in both",
            "grade": "moderate",
            "boundary": "A controlled experiment with 86 Python programmers and a think-aloud follow-up, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 29,
                    "title": "Programmers Are Poor and Overconfident Judges of LLM-Generated Assertions",
                    "url": "https://consensus.app/papers/details/18591069ad8055949e678e74b6d7f4d1/?utm_source=claude_desktop",
                    "authors": "Zhanna Kaufman et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-41",
            "claim": "Developers read AI-generated code carefully before accepting it",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by eye tracking in two generations of tools: less attention to model code, and half of the suggestions never looked at",
            "role": "distractor",
            "sources": [
                {
                    "n": 25,
                    "title": "How Readable is Model-generated Code? Examining Readability and Visual Inspection of GitHub Copilot",
                    "url": "https://consensus.app/papers/details/e134a5c9e1c65269bbc1569b4c6c42e1/?utm_source=claude_desktop",
                    "authors": "Naser S. Al Madi",
                    "year": 2022
                },
                {
                    "n": 26,
                    "title": "An Eye for AI: Eye-Tracking the Micro-Interruptions of GenAI Code Suggestions",
                    "url": "https://consensus.app/papers/details/84966fe3e6945b1fb415fd77648e48a7/?utm_source=claude_desktop",
                    "authors": "Tarek Alakmeh et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Where are reviewers likelier to accept the wrong revision?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-17",
            "claim": "Higher code complexity raises the rate at which reviewers accept incorrect suggested revisions",
            "grade": "moderate",
            "boundary": "A between-subjects experiment with 385 participants in 2026 in [27]. A systematic review of 40 studies in [28] ties automation bias to verification complexity outside software L3: no study returned a moderator by reviewer experience. The 385-participant experiment did not vary it, so the finding holds across its sample only.",
            "role": "key",
            "sources": [
                {
                    "n": 27,
                    "title": "The Effect of Complexity and Provenance on Code Review Decisions: Evidence from a Controlled Experiment",
                    "url": "https://consensus.app/papers/details/de38bd7fac6b503da30eb6185c0d7d95/?utm_source=claude_desktop",
                    "authors": "Neha Singh et al.",
                    "year": 2026
                },
                {
                    "n": 28,
                    "title": "Automation bias and verification complexity: a systematic review",
                    "url": "https://consensus.app/papers/details/b0aec7525d9b564d8dbbd0a9dd206fd9/?utm_source=claude_desktop",
                    "authors": "D. Lyell et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "Where did LLMs struggle most in real performance tasks?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-91",
            "claim": "On real performance work, LLM optimizations are volatile and lag human developers, because the models struggle to find the hotspot, and merged agent performance fixes often did not deliver",
            "grade": "moderate",
            "boundary": "65 performance tasks from open-source Java projects with JMH benchmarks in 2025 in [120], and re-executed agent performance fixes in 2026 in [56]",
            "role": "key",
            "sources": [
                {
                    "n": 56,
                    "title": "Merged, Not Measured: An Empirical Study of Performance Issues Fixed by Coding Agents",
                    "url": "https://consensus.app/papers/details/9a571a92be545a16a34224ca1a573132/?utm_source=claude_desktop",
                    "authors": "Zhen-Yu Qi et al.",
                    "year": 2026
                },
                {
                    "n": 120,
                    "title": "Do AI Models Dream of Faster Code? An Empirical Study on LLM-Proposed Performance Improvements in Real-World Software",
                    "url": "https://consensus.app/papers/details/8baab2fdc946599fbf14f86d9065559a/?utm_source=claude_desktop",
                    "authors": "Lirong Yi et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Where did the assistants fail most?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-64",
            "claim": "Generated code fails far more often when the task depends on code outside the single class or function, and bugs on real projects are distributed differently from bugs on benchmarks",
            "grade": "moderate",
            "boundary": "Copilot, Tabnine, ChatGPT and Bard on 100 real Java methods in 2024 in [89], and a real-world benchmark for nine 2023-24 models in [2]",
            "role": "key",
            "sources": [
                {
                    "n": 2,
                    "title": "What is wrong with your code generated by large language models? An extensive study",
                    "url": "https://consensus.app/papers/details/562cf8c1f92058efb258d37b211d3e08/?utm_source=claude_desktop",
                    "authors": "Shi-Han Dou et al.",
                    "year": 2024
                },
                {
                    "n": 89,
                    "title": "Generating Java Methods: An Empirical Assessment of Four AI-Based Code Assistants",
                    "url": "https://consensus.app/papers/details/05430a428b0c5b91a299ca3ac90ec4c9/?utm_source=claude_desktop",
                    "authors": "Vincenzo Corso et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Where did the new tests point in a 2026 study?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-69",
            "claim": "Tests an LLM generates for changed code keep asserting the old behavior: under semantic-altering changes, over 99 percent of the failing new tests passed on the original program",
            "grade": "moderate",
            "boundary": "Eight models on 22,374 program variants in 2026, one study. Pass rates fell from 100 to 66 percent and branch coverage from 76 to 60 percent",
            "role": "key",
            "sources": [
                {
                    "n": 98,
                    "title": "Evaluating LLM-Based Test Generation Under Software Evolution",
                    "url": "https://consensus.app/papers/details/b6171aa6d1f159f7959a7804672d1a6b/?utm_source=claude_desktop",
                    "authors": "Sabaat Haroon et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Where do agent pull requests most often stall?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-55",
            "claim": "Agent pull requests are often abandoned during review iteration: 28.3 percent merge at once, while many stall when the feedback is subjective, and agent-only reviewed pull requests are abandoned more often",
            "grade": "moderate",
            "boundary": "AIDev, 2025 agents, in [75] and [48]",
            "role": "key",
            "sources": [
                {
                    "n": 48,
                    "title": "From Industry Claims to Empirical Reality: An Empirical Study of Code Review Agents in Pull Requests",
                    "url": "https://consensus.app/papers/details/266cd832fc69555683dfb09fc87e42d3/?utm_source=claude_desktop",
                    "authors": "Kowshik Chowdhury et al.",
                    "year": 2026
                },
                {
                    "n": 75,
                    "title": "Early-Stage Prediction of Review Effort in AI-Generated Pull Requests",
                    "url": "https://consensus.app/papers/details/e84d5d4756d85f26be578d807e5f971e/?utm_source=claude_desktop",
                    "authors": "Dao Sy Duy Minh et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Where do errors in LLM code usually sit?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-03",
            "claim": "Incorrect LLM code is usually a non-trivial error spread across several lines and locations, not a one-token slip, which makes it hard to locate",
            "grade": "moderate",
            "boundary": "Six 2023-24 models on HumanEval in [4]. [2] adds that generated code is shorter yet more complex than canonical solutions. Benchmark tasks, not repositories",
            "role": "key",
            "sources": [
                {
                    "n": 2,
                    "title": "What is wrong with your code generated by large language models? An extensive study",
                    "url": "https://consensus.app/papers/details/562cf8c1f92058efb258d37b211d3e08/?utm_source=claude_desktop",
                    "authors": "Shi-Han Dou et al.",
                    "year": 2024
                },
                {
                    "n": 4,
                    "title": "Towards Understanding the Characteristics of Code Generation Errors Made by Large Language Models",
                    "url": "https://consensus.app/papers/details/934bb5890b5451f185d9949951f9da2f/?utm_source=claude_desktop",
                    "authors": "Zhijie Wang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Where do such robustness gaps mostly come from?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-111",
            "claim": "Generated code commonly omits input validation and error handling: 35.2 percent of outputs were less robust than human code, over 90 percent of those for a missing conditional check, and exception handling was often incomplete, wrong or a catch-all",
            "grade": "strong",
            "boundary": "Four code models on CoderEval in 2025 in [149], 86,726 failing samples from seven models in four languages in 2026 in [150], and 3,079 Java tasks in 2023 in [151]. The outcome is robustness, not a vulnerability count",
            "role": "key",
            "sources": [
                {
                    "n": 149,
                    "title": "Enhancing the Robustness of LLM-Generated Code: Empirical Study and Framework",
                    "url": "https://consensus.app/papers/details/5a4a6bd64f425f46ba0629d94fadb77d/?utm_source=claude_desktop",
                    "authors": "Zi-Ke Li et al.",
                    "year": 2025
                },
                {
                    "n": 150,
                    "title": "Unreliable in Practice? A Comprehensive Study of Errors in LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/20808ec705fe5755986a1673be2c8cc7/?utm_source=claude_desktop",
                    "authors": "Rodrigo Pato Nogueira et al.",
                    "year": 2026
                },
                {
                    "n": 151,
                    "title": "From Misuse to Mastery: Enhancing Code Generation with Knowledge-Driven AI Chaining",
                    "url": "https://consensus.app/papers/details/7b72b53c9cb751e598e41f8b6f49a257/?utm_source=claude_desktop",
                    "authors": "Xiaoxue Ren et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Where does the human reviewer then tend to look?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-15",
            "claim": "Starting from an LLM review anchors human reviewers on the flagged locations: they found more low-severity issues, no more high-severity ones, saved no time and gained no confidence",
            "grade": "moderate",
            "boundary": "A controlled experiment with 29 professional developers and over 50 hours of recorded reviews, with an LLM reviewer of 2024 L3: a field experiment with RAG-based upfront reviews in [64] found the preference for the AI-led review varied with codebase familiarity and review risk. No study returned an agent-era reviewer that reads the whole repository, so the anchoring finding stands for 2024 LLM reviewers.",
            "role": "key",
            "sources": [
                {
                    "n": 24,
                    "title": "Deep Learning-based Code Reviews: A Paradigm Shift or a Double-Edged Sword?",
                    "url": "https://consensus.app/papers/details/b561c8db574750a5a722f6e5a728eba8/?utm_source=claude_desktop",
                    "authors": "Rosalia Tufano et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Where does the human tend to look next?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-15",
            "claim": "Starting from an LLM review anchors human reviewers on the flagged locations: they found more low-severity issues, no more high-severity ones, saved no time and gained no confidence",
            "grade": "moderate",
            "boundary": "A controlled experiment with 29 professional developers and over 50 hours of recorded reviews, with an LLM reviewer of 2024 L3: a field experiment with RAG-based upfront reviews in [64] found the preference for the AI-led review varied with codebase familiarity and review risk. No study returned an agent-era reviewer that reads the whole repository, so the anchoring finding stands for 2024 LLM reviewers.",
            "role": "key",
            "sources": [
                {
                    "n": 24,
                    "title": "Deep Learning-based Code Reviews: A Paradigm Shift or a Double-Edged Sword?",
                    "url": "https://consensus.app/papers/details/b561c8db574750a5a722f6e5a728eba8/?utm_source=claude_desktop",
                    "authors": "Rosalia Tufano et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-45",
            "claim": "An AI code reviewer raises review quality",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Reviewers found no more high-severity issues, faster agent-era reviews did not improve quality, and agent-only review carried mostly low-signal comments",
            "role": "distractor",
            "sources": [
                {
                    "n": 24,
                    "title": "Deep Learning-based Code Reviews: A Paradigm Shift or a Double-Edged Sword?",
                    "url": "https://consensus.app/papers/details/b561c8db574750a5a722f6e5a728eba8/?utm_source=claude_desktop",
                    "authors": "Rosalia Tufano et al.",
                    "year": 2024
                },
                {
                    "n": 45,
                    "title": "From Human-Centric to Agentic Code Review: The Impact of Different Generations of Generative AI Technology on Review Quality",
                    "url": "https://consensus.app/papers/details/0c5713cf5098570090acf403fd262bc3/?utm_source=claude_desktop",
                    "authors": "Su-Zhen Zhong et al.",
                    "year": 2026
                },
                {
                    "n": 48,
                    "title": "From Industry Claims to Empirical Reality: An Empirical Study of Code Review Agents in Pull Requests",
                    "url": "https://consensus.app/papers/details/266cd832fc69555683dfb09fc87e42d3/?utm_source=claude_desktop",
                    "authors": "Kowshik Chowdhury et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Where should most of the hour go?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-62",
            "claim": "The correctness of generated code falls steeply with task difficulty: Copilot's suggestions were accepted on 89.3 percent of easy LeetCode problems against 43.4 percent of hard ones",
            "grade": "strong",
            "boundary": "Copilot on 2,033 LeetCode problems in four languages in 2024-25 in [87], ChatGPT (GPT-3.5) on 4,066 programs in 2023 in [86], and five completion tools on 65,325 suggestions in 2026 in [88]. Competitive problems, not repository tasks",
            "role": "key",
            "sources": [
                {
                    "n": 86,
                    "title": "Refining ChatGPT-Generated Code: Characterizing and Mitigating Code Quality Issues",
                    "url": "https://consensus.app/papers/details/355494740f485f46b9a4f1724fb1273e/?utm_source=claude_desktop",
                    "authors": "Yue Liu et al.",
                    "year": 2023
                },
                {
                    "n": 87,
                    "title": "Assessing and Analyzing the Correctness of GitHub Copilot’s Code Suggestions",
                    "url": "https://consensus.app/papers/details/92528dc3656c50c19468eb7f99219a4f/?utm_source=claude_desktop",
                    "authors": "Ran Mo et al.",
                    "year": 2025
                },
                {
                    "n": 88,
                    "title": "A Multi-Dimensional Quality Evaluation of Code Generated by LLM-Based Tools across Multiple Programming Languages",
                    "url": "https://consensus.app/papers/details/3f15bf39ff0957eab5bf3de6be76c792/?utm_source=claude_desktop",
                    "authors": "Rui-Meng Li et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Where should review effort concentrate?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-64",
            "claim": "Generated code fails far more often when the task depends on code outside the single class or function, and bugs on real projects are distributed differently from bugs on benchmarks",
            "grade": "moderate",
            "boundary": "Copilot, Tabnine, ChatGPT and Bard on 100 real Java methods in 2024 in [89], and a real-world benchmark for nine 2023-24 models in [2]",
            "role": "key",
            "sources": [
                {
                    "n": 2,
                    "title": "What is wrong with your code generated by large language models? An extensive study",
                    "url": "https://consensus.app/papers/details/562cf8c1f92058efb258d37b211d3e08/?utm_source=claude_desktop",
                    "authors": "Shi-Han Dou et al.",
                    "year": 2024
                },
                {
                    "n": 89,
                    "title": "Generating Java Methods: An Empirical Assessment of Four AI-Based Code Assistants",
                    "url": "https://consensus.app/papers/details/05430a428b0c5b91a299ca3ac90ec4c9/?utm_source=claude_desktop",
                    "authors": "Vincenzo Corso et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which better prevents accepting wrong answers?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-82",
            "claim": "Overreliance on an AI answer falls when checking the answer becomes cheaper, and rises as the task gets harder, so an explanation helps only when it cuts the cost of verification",
            "grade": "moderate",
            "boundary": "Five maze-task studies with 731 participants in 2022, a simulated AI, one paper. Consistent with `-23` on code",
            "role": "key",
            "sources": [
                {
                    "n": 107,
                    "title": "Explanations Can Reduce Overreliance on AI Systems During Decision-Making",
                    "url": "https://consensus.app/papers/details/5759c2c93f8e59a3a6f1313c1b768659/?utm_source=claude_desktop",
                    "authors": "Helena Vasconcelos et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "Which bug class do generated functions most often hide?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-01",
            "claim": "Bugs in LLM-generated code fall into recurring patterns that differ from human bugs: misreading the prompt, missing corner cases, hallucinated objects, wrong attributes and incomplete generation",
            "grade": "strong",
            "boundary": "Codex, CodeGen and PanGu-Coder (2022-era) in [1], three closed and six open 2023-24 models in [2], six 2023-24 models on HumanEval in [4]. The categories recur across generations. Their frequencies do not",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Bugs in large language models generated code: an empirical study",
                    "url": "https://consensus.app/papers/details/24b7261ba90a5e2db5576a1d1b601fb7/?utm_source=claude_desktop",
                    "authors": "Florian Tambon et al.",
                    "year": 2024
                },
                {
                    "n": 2,
                    "title": "What is wrong with your code generated by large language models? An extensive study",
                    "url": "https://consensus.app/papers/details/562cf8c1f92058efb258d37b211d3e08/?utm_source=claude_desktop",
                    "authors": "Shi-Han Dou et al.",
                    "year": 2024
                },
                {
                    "n": 4,
                    "title": "Towards Understanding the Characteristics of Code Generation Errors Made by Large Language Models",
                    "url": "https://consensus.app/papers/details/934bb5890b5451f185d9949951f9da2f/?utm_source=claude_desktop",
                    "authors": "Zhijie Wang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which bug pattern from LLM taxonomies is this?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-01",
            "claim": "Bugs in LLM-generated code fall into recurring patterns that differ from human bugs: misreading the prompt, missing corner cases, hallucinated objects, wrong attributes and incomplete generation",
            "grade": "strong",
            "boundary": "Codex, CodeGen and PanGu-Coder (2022-era) in [1], three closed and six open 2023-24 models in [2], six 2023-24 models on HumanEval in [4]. The categories recur across generations. Their frequencies do not",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Bugs in large language models generated code: an empirical study",
                    "url": "https://consensus.app/papers/details/24b7261ba90a5e2db5576a1d1b601fb7/?utm_source=claude_desktop",
                    "authors": "Florian Tambon et al.",
                    "year": 2024
                },
                {
                    "n": 2,
                    "title": "What is wrong with your code generated by large language models? An extensive study",
                    "url": "https://consensus.app/papers/details/562cf8c1f92058efb258d37b211d3e08/?utm_source=claude_desktop",
                    "authors": "Shi-Han Dou et al.",
                    "year": 2024
                },
                {
                    "n": 4,
                    "title": "Towards Understanding the Characteristics of Code Generation Errors Made by Large Language Models",
                    "url": "https://consensus.app/papers/details/934bb5890b5451f185d9949951f9da2f/?utm_source=claude_desktop",
                    "authors": "Zhijie Wang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which causes led the list?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-100",
            "claim": "Agent changes are reverted mostly for unintended side effects and overengineering rather than for plain functional errors: 22.3, 22.1 and 17.7 percent of 500 reverting commits",
            "grade": "moderate",
            "boundary": "500 manually analyzed reverting commits from five 2025 agents, one study",
            "role": "key",
            "sources": [
                {
                    "n": 132,
                    "title": "When AI Code Doesn’t Stick: An Empirical Study on Reverted Changes Introduced by AI Coding Agents",
                    "url": "https://consensus.app/papers/details/ec1903459026515eb40370d85ec929fe/?utm_source=claude_desktop",
                    "authors": "Issam Oukhay et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which change does the evidence support?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-23",
            "claim": "Making AI code cheaper to validate by execution, through live runtime values or tests that clarify intent, reduces over- and under-reliance and improves correct evaluation",
            "grade": "moderate",
            "boundary": "17 participants with a 2023 assistant in [38], and 15 programmers plus four 2023 models in [37]",
            "role": "key",
            "sources": [
                {
                    "n": 37,
                    "title": "LLM-Based Test-Driven Interactive Code Generation: User Study and Empirical Evaluation",
                    "url": "https://consensus.app/papers/details/991b1050bb035e3eab62b3bb4413177d/?utm_source=claude_desktop",
                    "authors": "Sarah Fakhoury et al.",
                    "year": 2024
                },
                {
                    "n": 38,
                    "title": "Validating AI-Generated Code with Live Programming",
                    "url": "https://consensus.app/papers/details/247f0711a63250f9a29f597872ce015c/?utm_source=claude_desktop",
                    "authors": "Kasra Ferdowsi et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which change has industrial evidence behind it?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-72",
            "claim": "Feeding surviving mutants back to the model makes its generated tests catch more faults: up to 28 percent more faulty snippets were detected, and engineers at Meta accepted 73 percent of mutation-guided tests",
            "grade": "moderate",
            "boundary": "Codex-era and 2025 models in [102] and [95], and an industrial deployment on 10,795 Kotlin classes in 2025 in [103]",
            "role": "key",
            "sources": [
                {
                    "n": 95,
                    "title": "Mutation-Guided Unit Test Generation With a Large Language Model",
                    "url": "https://consensus.app/papers/details/1294c8851429553fa813ae4994584a5f/?utm_source=claude_desktop",
                    "authors": "Guan-Cheng Wang et al.",
                    "year": 2025
                },
                {
                    "n": 102,
                    "title": "Effective Test Generation Using Pre-trained Large Language Models and Mutation Testing",
                    "url": "https://consensus.app/papers/details/1b503a28fcfc5f448ba8fe96e8543460/?utm_source=claude_desktop",
                    "authors": "Arghavan Moradi Dakhel et al.",
                    "year": 2023
                },
                {
                    "n": 103,
                    "title": "Mutation-Guided LLM-based Test Generation at Meta",
                    "url": "https://consensus.app/papers/details/56fb7d542b9c58cb83ba3a12c69261d0/?utm_source=claude_desktop",
                    "authors": "Mark Harman et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which change reduced both kinds of misplaced reliance?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-23",
            "claim": "Making AI code cheaper to validate by execution, through live runtime values or tests that clarify intent, reduces over- and under-reliance and improves correct evaluation",
            "grade": "moderate",
            "boundary": "17 participants with a 2023 assistant in [38], and 15 programmers plus four 2023 models in [37]",
            "role": "key",
            "sources": [
                {
                    "n": 37,
                    "title": "LLM-Based Test-Driven Interactive Code Generation: User Study and Empirical Evaluation",
                    "url": "https://consensus.app/papers/details/991b1050bb035e3eab62b3bb4413177d/?utm_source=claude_desktop",
                    "authors": "Sarah Fakhoury et al.",
                    "year": 2024
                },
                {
                    "n": 38,
                    "title": "Validating AI-Generated Code with Live Programming",
                    "url": "https://consensus.app/papers/details/247f0711a63250f9a29f597872ce015c/?utm_source=claude_desktop",
                    "authors": "Kasra Ferdowsi et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which change to its comments should help most?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-26",
            "claim": "Whether an AI review comment leads to a code change depends on its form: concise comments carrying an inline code suggestion are acted on, and long, complex ones are not",
            "grade": "moderate",
            "boundary": "22,000 comments from 16 review actions in [42], and 54,791 comments from five 2025 agents in [43]",
            "role": "key",
            "sources": [
                {
                    "n": 42,
                    "title": "Does AI Code Review Lead to Code Changes? A Case Study of GitHub Actions",
                    "url": "https://consensus.app/papers/details/3f3a523ce65e51ee9239f124a740e40d/?utm_source=claude_desktop",
                    "authors": "Kexin Sun et al.",
                    "year": 2025
                },
                {
                    "n": 43,
                    "title": "\"Go Home Copilot, You're Drunk\": Understanding Developer Responses to Agent-Generated Code Review Comments",
                    "url": "https://consensus.app/papers/details/72a6dedc3c345f2cbf86171257a5460a/?utm_source=claude_desktop",
                    "authors": "Shamse Tasnim Cynthia et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which change would most improve repair?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-11",
            "claim": "Self-repair is limited by the quality of its feedback: feedback from a stronger model or an expert human unlocked gains that the model's own feedback did not, and self-generated tests bias the repair",
            "grade": "moderate",
            "boundary": "GPT-3.5 and GPT-4 in 2023 in [19]. [17] finds that self-generated tests introduce bias on self-contained Python tasks, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "Revisit Self-Debugging with Self-Generated Tests for Code Generation",
                    "url": "https://consensus.app/papers/details/ea06ff86225e55d68f507cc348fbdde0/?utm_source=claude_desktop",
                    "authors": "Xiancai Chen et al.",
                    "year": 2025
                },
                {
                    "n": 19,
                    "title": "Demystifying GPT Self-Repair for Code Generation",
                    "url": "https://consensus.app/papers/details/14e0a4deba8351b18a2da6b1ae70dc79/?utm_source=claude_desktop",
                    "authors": "Theo X. Olausson et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which check deserves a mandatory line?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-111",
            "claim": "Generated code commonly omits input validation and error handling: 35.2 percent of outputs were less robust than human code, over 90 percent of those for a missing conditional check, and exception handling was often incomplete, wrong or a catch-all",
            "grade": "strong",
            "boundary": "Four code models on CoderEval in 2025 in [149], 86,726 failing samples from seven models in four languages in 2026 in [150], and 3,079 Java tasks in 2023 in [151]. The outcome is robustness, not a vulnerability count",
            "role": "key",
            "sources": [
                {
                    "n": 149,
                    "title": "Enhancing the Robustness of LLM-Generated Code: Empirical Study and Framework",
                    "url": "https://consensus.app/papers/details/5a4a6bd64f425f46ba0629d94fadb77d/?utm_source=claude_desktop",
                    "authors": "Zi-Ke Li et al.",
                    "year": 2025
                },
                {
                    "n": 150,
                    "title": "Unreliable in Practice? A Comprehensive Study of Errors in LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/20808ec705fe5755986a1673be2c8cc7/?utm_source=claude_desktop",
                    "authors": "Rodrigo Pato Nogueira et al.",
                    "year": 2026
                },
                {
                    "n": 151,
                    "title": "From Misuse to Mastery: Enhancing Code Generation with Knowledge-Driven AI Chaining",
                    "url": "https://consensus.app/papers/details/7b72b53c9cb751e598e41f8b6f49a257/?utm_source=claude_desktop",
                    "authors": "Xiaoxue Ren et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which choice best calibrates your trust?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-23",
            "claim": "Making AI code cheaper to validate by execution, through live runtime values or tests that clarify intent, reduces over- and under-reliance and improves correct evaluation",
            "grade": "moderate",
            "boundary": "17 participants with a 2023 assistant in [38], and 15 programmers plus four 2023 models in [37]",
            "role": "key",
            "sources": [
                {
                    "n": 37,
                    "title": "LLM-Based Test-Driven Interactive Code Generation: User Study and Empirical Evaluation",
                    "url": "https://consensus.app/papers/details/991b1050bb035e3eab62b3bb4413177d/?utm_source=claude_desktop",
                    "authors": "Sarah Fakhoury et al.",
                    "year": 2024
                },
                {
                    "n": 38,
                    "title": "Validating AI-Generated Code with Live Programming",
                    "url": "https://consensus.app/papers/details/247f0711a63250f9a29f597872ce015c/?utm_source=claude_desktop",
                    "authors": "Kasra Ferdowsi et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which class does this miss?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-02",
            "claim": "LLMs hallucinate in code: they invent objects, APIs and facts that conflict with the project or the real library, and this is an error class of its own beside logic errors",
            "grade": "strong",
            "boundary": "A thematic taxonomy across several 2023-24 models in [3], 6,701 annotated API misuses on StarCoder-7B, Qwen2.5-Coder-7B and Copilot (2024-25) in [5], and the hallucinated-object pattern in [1]",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Bugs in large language models generated code: an empirical study",
                    "url": "https://consensus.app/papers/details/24b7261ba90a5e2db5576a1d1b601fb7/?utm_source=claude_desktop",
                    "authors": "Florian Tambon et al.",
                    "year": 2024
                },
                {
                    "n": 3,
                    "title": "Beyond Functional Correctness: Exploring Hallucinations in LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/8aee4e1a3b9858628b43b096418e7e3b/?utm_source=claude_desktop",
                    "authors": "Fang Liu et al.",
                    "year": 2024
                },
                {
                    "n": 5,
                    "title": "Identifying and Mitigating API Misuse in Large Language Models",
                    "url": "https://consensus.app/papers/details/3dab90de093d55ee8cc1b78fa355406f/?utm_source=claude_desktop",
                    "authors": "Terry Yue Zhuo et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which comment feature best predicts a developer acting?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-26",
            "claim": "Whether an AI review comment leads to a code change depends on its form: concise comments carrying an inline code suggestion are acted on, and long, complex ones are not",
            "grade": "moderate",
            "boundary": "22,000 comments from 16 review actions in [42], and 54,791 comments from five 2025 agents in [43]",
            "role": "key",
            "sources": [
                {
                    "n": 42,
                    "title": "Does AI Code Review Lead to Code Changes? A Case Study of GitHub Actions",
                    "url": "https://consensus.app/papers/details/3f3a523ce65e51ee9239f124a740e40d/?utm_source=claude_desktop",
                    "authors": "Kexin Sun et al.",
                    "year": 2025
                },
                {
                    "n": 43,
                    "title": "\"Go Home Copilot, You're Drunk\": Understanding Developer Responses to Agent-Generated Code Review Comments",
                    "url": "https://consensus.app/papers/details/72a6dedc3c345f2cbf86171257a5460a/?utm_source=claude_desktop",
                    "authors": "Shamse Tasnim Cynthia et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which comment type did reviewers accept most?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-95",
            "claim": "Generated review comments about refactoring are accepted far more often than comments about functionality, about 18 against 5 percent, and few generated comments are accepted overall",
            "grade": "moderate",
            "boundary": "RevMate at Mozilla and Ubisoft on 587 patch reviews in 2024, one study. 8.1 and 7.2 percent accepted overall, and accepted ones were as likely as human comments to lead to a revision",
            "role": "key",
            "sources": [
                {
                    "n": 127,
                    "title": "Impact of LLM-based Review Comment Generation in Practice: A Mixed Open-/Closed-source User Study",
                    "url": "https://consensus.app/papers/details/484ccf7e6e6450998813fc2d9c56704d/?utm_source=claude_desktop",
                    "authors": "Doriane Olewicki et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which comments were least often accepted?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-95",
            "claim": "Generated review comments about refactoring are accepted far more often than comments about functionality, about 18 against 5 percent, and few generated comments are accepted overall",
            "grade": "moderate",
            "boundary": "RevMate at Mozilla and Ubisoft on 587 patch reviews in 2024, one study. 8.1 and 7.2 percent accepted overall, and accepted ones were as likely as human comments to lead to a revision",
            "role": "key",
            "sources": [
                {
                    "n": 127,
                    "title": "Impact of LLM-based Review Comment Generation in Practice: A Mixed Open-/Closed-source User Study",
                    "url": "https://consensus.app/papers/details/484ccf7e6e6450998813fc2d9c56704d/?utm_source=claude_desktop",
                    "authors": "Doriane Olewicki et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which condition did they want met?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-51",
            "claim": "Reviewers judge an AI-authored change by whether a human stays accountable for it, through bounded scope, a stated rationale, validation beyond CI and an owner after merge, and LLM review removes the reciprocity of peer accountability",
            "grade": "moderate",
            "boundary": "16 interviews and focus groups in 2025 in [69], and a survey of 239 practitioners in 2026 in [72]. Self-report, not observed behavior",
            "role": "key",
            "sources": [
                {
                    "n": 69,
                    "title": "Accountability in Code Review: The Role of Intrinsic Drivers and the Impact of LLMs",
                    "url": "https://consensus.app/papers/details/7df668b1743f56cc8daf231fe4341430/?utm_source=claude_desktop",
                    "authors": "Adam Alami et al.",
                    "year": 2025
                },
                {
                    "n": 72,
                    "title": "Who Pays the Review Cost? Triage, Fairness, and Accountability in AI-authored Pull Requests",
                    "url": "https://consensus.app/papers/details/88245d83dc2f526ba000c7a7a8797804/?utm_source=claude_desktop",
                    "authors": "Md Shamimur Rahman et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which configuration leads to more code changes?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-26",
            "claim": "Whether an AI review comment leads to a code change depends on its form: concise comments carrying an inline code suggestion are acted on, and long, complex ones are not",
            "grade": "moderate",
            "boundary": "22,000 comments from 16 review actions in [42], and 54,791 comments from five 2025 agents in [43]",
            "role": "key",
            "sources": [
                {
                    "n": 42,
                    "title": "Does AI Code Review Lead to Code Changes? A Case Study of GitHub Actions",
                    "url": "https://consensus.app/papers/details/3f3a523ce65e51ee9239f124a740e40d/?utm_source=claude_desktop",
                    "authors": "Kexin Sun et al.",
                    "year": 2025
                },
                {
                    "n": 43,
                    "title": "\"Go Home Copilot, You're Drunk\": Understanding Developer Responses to Agent-Generated Code Review Comments",
                    "url": "https://consensus.app/papers/details/72a6dedc3c345f2cbf86171257a5460a/?utm_source=claude_desktop",
                    "authors": "Shamse Tasnim Cynthia et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which contribution did agents lack?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-30",
            "claim": "Human reviewers give feedback that AI reviewers do not, on understanding, testing and knowledge transfer, and exchange 11.8 percent more rounds when reviewing AI-generated code",
            "grade": "moderate",
            "boundary": "[46] across 300 projects, and the review themes of 19,450 comments on agent pull requests in [47], 2025 agents",
            "role": "key",
            "sources": [
                {
                    "n": 46,
                    "title": "Human-AI Synergy in Agentic Code Review",
                    "url": "https://consensus.app/papers/details/72bec0f3dd0d5b31ad37bbebb81739ee/?utm_source=claude_desktop",
                    "authors": "Su-Zhen Zhong et al.",
                    "year": 2026
                },
                {
                    "n": 47,
                    "title": "Understanding Dominant Themes in Reviewing Agentic AI-authored Code",
                    "url": "https://consensus.app/papers/details/d138654ed306551da90033c76e87bdbf/?utm_source=claude_desktop",
                    "authors": "Md. Asif Haider et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-46",
            "claim": "Code review agents can handle most pull requests without human involvement",
            "grade": "folklore",
            "boundary": "An industry claim of 80 percent, quoted in [48] and contradicted there by a 23-point lower merge rate and low-signal feedback. [46] finds AI suggestions adopted less and wrong more often than human ones",
            "role": "distractor",
            "sources": [
                {
                    "n": 46,
                    "title": "Human-AI Synergy in Agentic Code Review",
                    "url": "https://consensus.app/papers/details/72bec0f3dd0d5b31ad37bbebb81739ee/?utm_source=claude_desktop",
                    "authors": "Su-Zhen Zhong et al.",
                    "year": 2026
                },
                {
                    "n": 48,
                    "title": "From Industry Claims to Empirical Reality: An Empirical Study of Code Review Agents in Pull Requests",
                    "url": "https://consensus.app/papers/details/266cd832fc69555683dfb09fc87e42d3/?utm_source=claude_desktop",
                    "authors": "Kowshik Chowdhury et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which defect class is this?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-112",
            "claim": "API misuse is common in generated code: 62 percent of GPT-4 answers to real Stack Overflow questions on 18 Java APIs misused the API, in ways that leak resources or crash",
            "grade": "moderate",
            "boundary": "GPT-4 and other 2023 models on 1,208 questions in [152], and 6,701 annotated misuses on three 2024-25 models in [5]. Distinct from an invented API, which `-02` grades",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "Identifying and Mitigating API Misuse in Large Language Models",
                    "url": "https://consensus.app/papers/details/3dab90de093d55ee8cc1b78fa355406f/?utm_source=claude_desktop",
                    "authors": "Terry Yue Zhuo et al.",
                    "year": 2025
                },
                {
                    "n": 152,
                    "title": "Can LLM Replace Stack Overflow? A Study on Robustness and Reliability of Large Language Model Code Generation",
                    "url": "https://consensus.app/papers/details/9c947284aba75239847ddb540bd43f55/?utm_source=claude_desktop",
                    "authors": "Li Zhong et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which defect class should you still check?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-112",
            "claim": "API misuse is common in generated code: 62 percent of GPT-4 answers to real Stack Overflow questions on 18 Java APIs misused the API, in ways that leak resources or crash",
            "grade": "moderate",
            "boundary": "GPT-4 and other 2023 models on 1,208 questions in [152], and 6,701 annotated misuses on three 2024-25 models in [5]. Distinct from an invented API, which `-02` grades",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "Identifying and Mitigating API Misuse in Large Language Models",
                    "url": "https://consensus.app/papers/details/3dab90de093d55ee8cc1b78fa355406f/?utm_source=claude_desktop",
                    "authors": "Terry Yue Zhuo et al.",
                    "year": 2025
                },
                {
                    "n": 152,
                    "title": "Can LLM Replace Stack Overflow? A Study on Robustness and Reliability of Large Language Model Code Generation",
                    "url": "https://consensus.app/papers/details/9c947284aba75239847ddb540bd43f55/?utm_source=claude_desktop",
                    "authors": "Li Zhong et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which defect does this match for LLM code?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-05",
            "claim": "LLM-generated code has a different defect profile from human code: simpler and more repetitive, with more unused constructs and hardcoded debugging, where human code concentrates maintainability issues",
            "grade": "moderate",
            "boundary": "Over 500,000 samples in [7] and 787,562 function pairs in [8], ChatGPT, DeepSeek-Coder and Qwen-Coder, 2024-26. The two studies share authors, so they are not fully independent",
            "role": "key",
            "sources": [
                {
                    "n": 7,
                    "title": "Human-Written vs. AI-Generated Code: A Large-Scale Study of Defects, Vulnerabilities, and Complexity",
                    "url": "https://consensus.app/papers/details/aec2cec9c2125e6298f72e6d58a61148/?utm_source=claude_desktop",
                    "authors": "D. Cotroneo et al.",
                    "year": 2025
                },
                {
                    "n": 8,
                    "title": "What is the Difference Between Me and You? Benchmarking the Quality Gap Between Human-Written and AI-Generated Code",
                    "url": "https://consensus.app/papers/details/1a1442b14a885350a565b0ace6de368f/?utm_source=claude_desktop",
                    "authors": "Cristina Improta et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which design reduced overreliance most?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-81",
            "claim": "Making people commit to their own judgment before they see the AI answer reduces overreliance more than an explanation does, and people rate those designs least favorably",
            "grade": "moderate",
            "boundary": "Non-code decision tasks, 199 participants in 2021 in [105] and two studies of 264 and 210 participants in 2025 in [106]. It speaks to how a review is set up, not to code specifically",
            "role": "key",
            "sources": [
                {
                    "n": 105,
                    "title": "To Trust or to Think",
                    "url": "https://consensus.app/papers/details/67a3fad12a305f21bfd17cbe33933b0a/?utm_source=claude_desktop",
                    "authors": "Maja Malaya et al.",
                    "year": 2021
                },
                {
                    "n": 106,
                    "title": "Cognitive Forcing for Better Decision-Making: Reducing Overreliance on AI Systems Through Partial Explanations",
                    "url": "https://consensus.app/papers/details/57acb4f311c95d2f854e97eeb32bc5a0/?utm_source=claude_desktop",
                    "authors": "S. de Jong et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which did it produce more often?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-04",
            "claim": "Codex produced known single-statement bugs verbatim about twice as often as the known correct statement",
            "grade": "moderate",
            "boundary": "Codex and similar 2022 models on the ManySStuBs4J corpus of Java one-line bugs. It shows that a model can reproduce a familiar wrong line, not a rate for current tools",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "Large Language Models and Simple, Stupid Bugs",
                    "url": "https://consensus.app/papers/details/0da32abfd7d458fa86022b7c5d54790d/?utm_source=claude_desktop",
                    "authors": "Kevin Jesse et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which error family is this?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-87",
            "claim": "Class- and repository-level generation fails mostly through logic errors and dependency errors such as undefined variables and missing members: 56.2 and 38.0 percent of 500 annotated class-level failures",
            "grade": "moderate",
            "boundary": "Five frontier models in 2026 in [111], and CodeGPT, CodeT5 and CodeLlama on 671 repositories in 2024 in [114]",
            "role": "key",
            "sources": [
                {
                    "n": 111,
                    "title": "ClassEval-Pro: A Cross-Domain Benchmark for Class-Level Code Generation",
                    "url": "https://consensus.app/papers/details/512c9ee7731e5c8189717fa3e21d427a/?utm_source=claude_desktop",
                    "authors": "Ye-Heng Chen et al.",
                    "year": 2026
                },
                {
                    "n": 114,
                    "title": "Teaching Code LLMs to Use Autocompletion Tools in Repository-Level Code Generation",
                    "url": "https://consensus.app/papers/details/8423baea01f75fbc80ec340dacf4246b/?utm_source=claude_desktop",
                    "authors": "Chong Wang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which error type is hardest to repair this way?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-12",
            "claim": "Logic errors are the hardest class for a model to self-repair: about 45 percent of assertion failures were repaired, against much higher rates for syntax and name errors",
            "grade": "moderate",
            "boundary": "Seven 2025 models on HumanEval and MBPP, one preprint",
            "role": "key",
            "sources": [
                {
                    "n": 21,
                    "title": "How Many Tries Does It Take? Iterative Self-Repair in LLM Code Generation Across Model Scales and Benchmarks",
                    "url": "https://consensus.app/papers/details/d6ac6a8419005cef8321d69e1cede137/?utm_source=claude_desktop",
                    "authors": "Johin Johny Arimbur",
                    "year": 2026
                }
            ]
        }
    ],
    "Which error type is likely left?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-12",
            "claim": "Logic errors are the hardest class for a model to self-repair: about 45 percent of assertion failures were repaired, against much higher rates for syntax and name errors",
            "grade": "moderate",
            "boundary": "Seven 2025 models on HumanEval and MBPP, one preprint",
            "role": "key",
            "sources": [
                {
                    "n": 21,
                    "title": "How Many Tries Does It Take? Iterative Self-Repair in LLM Code Generation Across Model Scales and Benchmarks",
                    "url": "https://consensus.app/papers/details/d6ac6a8419005cef8321d69e1cede137/?utm_source=claude_desktop",
                    "authors": "Johin Johny Arimbur",
                    "year": 2026
                }
            ]
        }
    ],
    "Which errors stay hardest to repair?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-12",
            "claim": "Logic errors are the hardest class for a model to self-repair: about 45 percent of assertion failures were repaired, against much higher rates for syntax and name errors",
            "grade": "moderate",
            "boundary": "Seven 2025 models on HumanEval and MBPP, one preprint",
            "role": "key",
            "sources": [
                {
                    "n": 21,
                    "title": "How Many Tries Does It Take? Iterative Self-Repair in LLM Code Generation Across Model Scales and Benchmarks",
                    "url": "https://consensus.app/papers/details/d6ac6a8419005cef8321d69e1cede137/?utm_source=claude_desktop",
                    "authors": "Johin Johny Arimbur",
                    "year": 2026
                }
            ]
        }
    ],
    "Which factor best predicted catching errors?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-38",
            "claim": "Reviewers who are skeptical of AI catch its errors more reliably, and requiring a correction for each flagged error made people accept more incorrect suggestions",
            "grade": "moderate",
            "boundary": "2,784 participants on an annotation task, not code, 2025. It speaks to who reviews and how the review is set up",
            "role": "key",
            "sources": [
                {
                    "n": 63,
                    "title": "Bias in the Loop: How Humans Evaluate AI-Generated Suggestions",
                    "url": "https://consensus.app/papers/details/30ea9cdb30c05a549f230f5b3b8cd97b/?utm_source=claude_desktop",
                    "authors": "Jacob Beck et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which factor showed no effect on wrong acceptances?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-18",
            "claim": "Labelling a suggested revision as AI-generated rather than human-written did not change how often reviewers accepted it",
            "grade": "moderate",
            "boundary": "The same 385-participant experiment as `-17`. The label was varied with correctness held fixed",
            "role": "key",
            "sources": [
                {
                    "n": 27,
                    "title": "The Effect of Complexity and Provenance on Code Review Decisions: Evidence from a Controlled Experiment",
                    "url": "https://consensus.app/papers/details/de38bd7fac6b503da30eb6185c0d7d95/?utm_source=claude_desktop",
                    "authors": "Neha Singh et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-42",
            "claim": "Reviewers scrutinize code harder once they know that it is AI-generated",
            "grade": "contested",
            "boundary": "Regraded from folklore in pass 6. The provenance label had no effect on acceptance in [27], reviewers were more positive toward agent pull requests in [10], and model code drew less visual attention in [25]. Yet awareness raised search and performance in [122], and the label raised fixation time without raising thoroughness in [123]. The outcome measured decides. Serves Human Review",
            "role": "distractor",
            "sources": [
                {
                    "n": 10,
                    "title": "More Code, Less Reuse: Investigation on Code Quality and Reviewer Sentiment towards AI-generated Pull Requests",
                    "url": "https://consensus.app/papers/details/78689d2069d658c084912ec2dc0024ec/?utm_source=claude_desktop",
                    "authors": "Hao Huang et al.",
                    "year": 2026
                },
                {
                    "n": 25,
                    "title": "How Readable is Model-generated Code? Examining Readability and Visual Inspection of GitHub Copilot",
                    "url": "https://consensus.app/papers/details/e134a5c9e1c65269bbc1569b4c6c42e1/?utm_source=claude_desktop",
                    "authors": "Naser S. Al Madi",
                    "year": 2022
                },
                {
                    "n": 27,
                    "title": "The Effect of Complexity and Provenance on Code Review Decisions: Evidence from a Controlled Experiment",
                    "url": "https://consensus.app/papers/details/de38bd7fac6b503da30eb6185c0d7d95/?utm_source=claude_desktop",
                    "authors": "Neha Singh et al.",
                    "year": 2026
                },
                {
                    "n": 122,
                    "title": "A Study on Developer Behaviors for Validating and Repairing LLM-Generated Code Using Eye Tracking and IDE Actions",
                    "url": "https://consensus.app/papers/details/f6cfc3e3c7de556e961b8a0fcb9dcfae/?utm_source=claude_desktop",
                    "authors": "Ningzhi Tang et al.",
                    "year": 2024
                },
                {
                    "n": 123,
                    "title": "Same Scrutiny, More Time: Eye Tracking Insights into Reviewing LLM-Labelled Code",
                    "url": "https://consensus.app/papers/details/6b16c9169c1c5925b222de223b3f5a49/?utm_source=claude_desktop",
                    "authors": "Ranim Khojah et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which failure dominates their visible rejections?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-35",
            "claim": "Rejected agent pull requests fail in repetitive, predictable ways: mostly incomplete implementation, specification mismatch and inadequate tests",
            "grade": "moderate",
            "boundary": "1,779 rejected PRs in [57], 306 rejected fixes in [58] and 12,433 agent PRs in [51], 2025 agents",
            "role": "key",
            "sources": [
                {
                    "n": 51,
                    "title": "Coding Agents in the Wild: Failure Modes and Rejection Patterns of AI-Generated Pull Requests",
                    "url": "https://consensus.app/papers/details/51f4b4122313536d83592f207d004050/?utm_source=claude_desktop",
                    "authors": "M. Hindi et al.",
                    "year": 2026
                },
                {
                    "n": 57,
                    "title": "Do AI-Generated Pull Requests Get Rejected More? (Yes but Why?)",
                    "url": "https://consensus.app/papers/details/c5edc6f944385b359f482f10e95bf44d/?utm_source=claude_desktop",
                    "authors": "Yi-Ru Wang et al.",
                    "year": 2026
                },
                {
                    "n": 58,
                    "title": "Understanding the Rejection of Fixes Generated by Agentic Pull Requests - Insights from the AIDev Dataset",
                    "url": "https://consensus.app/papers/details/494e2eabc0d95b3e9412dbf6e9d8ace2/?utm_source=claude_desktop",
                    "authors": "Mahmoud Abujadallah et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which failure should the gate check first?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-35",
            "claim": "Rejected agent pull requests fail in repetitive, predictable ways: mostly incomplete implementation, specification mismatch and inadequate tests",
            "grade": "moderate",
            "boundary": "1,779 rejected PRs in [57], 306 rejected fixes in [58] and 12,433 agent PRs in [51], 2025 agents",
            "role": "key",
            "sources": [
                {
                    "n": 51,
                    "title": "Coding Agents in the Wild: Failure Modes and Rejection Patterns of AI-Generated Pull Requests",
                    "url": "https://consensus.app/papers/details/51f4b4122313536d83592f207d004050/?utm_source=claude_desktop",
                    "authors": "M. Hindi et al.",
                    "year": 2026
                },
                {
                    "n": 57,
                    "title": "Do AI-Generated Pull Requests Get Rejected More? (Yes but Why?)",
                    "url": "https://consensus.app/papers/details/c5edc6f944385b359f482f10e95bf44d/?utm_source=claude_desktop",
                    "authors": "Yi-Ru Wang et al.",
                    "year": 2026
                },
                {
                    "n": 58,
                    "title": "Understanding the Rejection of Fixes Generated by Agentic Pull Requests - Insights from the AIDev Dataset",
                    "url": "https://consensus.app/papers/details/494e2eabc0d95b3e9412dbf6e9d8ace2/?utm_source=claude_desktop",
                    "authors": "Mahmoud Abujadallah et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which failure type dominated such classes?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-87",
            "claim": "Class- and repository-level generation fails mostly through logic errors and dependency errors such as undefined variables and missing members: 56.2 and 38.0 percent of 500 annotated class-level failures",
            "grade": "moderate",
            "boundary": "Five frontier models in 2026 in [111], and CodeGPT, CodeT5 and CodeLlama on 671 repositories in 2024 in [114]",
            "role": "key",
            "sources": [
                {
                    "n": 111,
                    "title": "ClassEval-Pro: A Cross-Domain Benchmark for Class-Level Code Generation",
                    "url": "https://consensus.app/papers/details/512c9ee7731e5c8189717fa3e21d427a/?utm_source=claude_desktop",
                    "authors": "Ye-Heng Chen et al.",
                    "year": 2026
                },
                {
                    "n": 114,
                    "title": "Teaching Code LLMs to Use Autocompletion Tools in Repository-Level Code Generation",
                    "url": "https://consensus.app/papers/details/8423baea01f75fbc80ec340dacf4246b/?utm_source=claude_desktop",
                    "authors": "Chong Wang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which failures should the guidance target first?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-87",
            "claim": "Class- and repository-level generation fails mostly through logic errors and dependency errors such as undefined variables and missing members: 56.2 and 38.0 percent of 500 annotated class-level failures",
            "grade": "moderate",
            "boundary": "Five frontier models in 2026 in [111], and CodeGPT, CodeT5 and CodeLlama on 671 repositories in 2024 in [114]",
            "role": "key",
            "sources": [
                {
                    "n": 111,
                    "title": "ClassEval-Pro: A Cross-Domain Benchmark for Class-Level Code Generation",
                    "url": "https://consensus.app/papers/details/512c9ee7731e5c8189717fa3e21d427a/?utm_source=claude_desktop",
                    "authors": "Ye-Heng Chen et al.",
                    "year": 2026
                },
                {
                    "n": 114,
                    "title": "Teaching Code LLMs to Use Autocompletion Tools in Repository-Level Code Generation",
                    "url": "https://consensus.app/papers/details/8423baea01f75fbc80ec340dacf4246b/?utm_source=claude_desktop",
                    "authors": "Chong Wang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which feature does the evidence favor?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-82",
            "claim": "Overreliance on an AI answer falls when checking the answer becomes cheaper, and rises as the task gets harder, so an explanation helps only when it cuts the cost of verification",
            "grade": "moderate",
            "boundary": "Five maze-task studies with 731 participants in 2022, a simulated AI, one paper. Consistent with `-23` on code",
            "role": "key",
            "sources": [
                {
                    "n": 107,
                    "title": "Explanations Can Reduce Overreliance on AI Systems During Decision-Making",
                    "url": "https://consensus.app/papers/details/5759c2c93f8e59a3a6f1313c1b768659/?utm_source=claude_desktop",
                    "authors": "Helena Vasconcelos et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "Which feedback did humans supply that AI agents did not?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-30",
            "claim": "Human reviewers give feedback that AI reviewers do not, on understanding, testing and knowledge transfer, and exchange 11.8 percent more rounds when reviewing AI-generated code",
            "grade": "moderate",
            "boundary": "[46] across 300 projects, and the review themes of 19,450 comments on agent pull requests in [47], 2025 agents",
            "role": "key",
            "sources": [
                {
                    "n": 46,
                    "title": "Human-AI Synergy in Agentic Code Review",
                    "url": "https://consensus.app/papers/details/72bec0f3dd0d5b31ad37bbebb81739ee/?utm_source=claude_desktop",
                    "authors": "Su-Zhen Zhong et al.",
                    "year": 2026
                },
                {
                    "n": 47,
                    "title": "Understanding Dominant Themes in Reviewing Agentic AI-authored Code",
                    "url": "https://consensus.app/papers/details/d138654ed306551da90033c76e87bdbf/?utm_source=claude_desktop",
                    "authors": "Md. Asif Haider et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which feedback source unlocked the largest gains?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-11",
            "claim": "Self-repair is limited by the quality of its feedback: feedback from a stronger model or an expert human unlocked gains that the model's own feedback did not, and self-generated tests bias the repair",
            "grade": "moderate",
            "boundary": "GPT-3.5 and GPT-4 in 2023 in [19]. [17] finds that self-generated tests introduce bias on self-contained Python tasks, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "Revisit Self-Debugging with Self-Generated Tests for Code Generation",
                    "url": "https://consensus.app/papers/details/ea06ff86225e55d68f507cc348fbdde0/?utm_source=claude_desktop",
                    "authors": "Xiancai Chen et al.",
                    "year": 2025
                },
                {
                    "n": 19,
                    "title": "Demystifying GPT Self-Repair for Code Generation",
                    "url": "https://consensus.app/papers/details/14e0a4deba8351b18a2da6b1ae70dc79/?utm_source=claude_desktop",
                    "authors": "Theo X. Olausson et al.",
                    "year": 2023
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-40",
            "claim": "Asking the same model to review its own code catches its mistakes",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Prompted self-correction without external feedback is not shown to work, models detect their own errors poorly, and a binary self-gate drifted into rubber-stamping while correctness fell",
            "role": "distractor",
            "sources": [
                {
                    "n": 18,
                    "title": "When Can LLMs Actually Correct Their Own Mistakes? A Critical Survey of Self-Correction of LLMs",
                    "url": "https://consensus.app/papers/details/0b4b3d8d456a561dba463d2c33d1cb35/?utm_source=claude_desktop",
                    "authors": "Ryo Kamoi et al.",
                    "year": 2024
                },
                {
                    "n": 20,
                    "title": "Helping LLMs Improve Code Generation Using Feedback from Testing and Static Analysis",
                    "url": "https://consensus.app/papers/details/6ea70c4e7dd45c8583fe86efd7000f6e/?utm_source=claude_desktop",
                    "authors": "Greta Dolcetti et al.",
                    "year": 2024
                },
                {
                    "n": 23,
                    "title": "When AI Reviews Its Own Code: Recursive Self-Training Collapse in Code LLMs",
                    "url": "https://consensus.app/papers/details/cd980c411cdc5e3a85618433cbe8e7b1/?utm_source=claude_desktop",
                    "authors": "Xin-Yuan Song et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which feedback unlocked gains its own feedback did not?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-11",
            "claim": "Self-repair is limited by the quality of its feedback: feedback from a stronger model or an expert human unlocked gains that the model's own feedback did not, and self-generated tests bias the repair",
            "grade": "moderate",
            "boundary": "GPT-3.5 and GPT-4 in 2023 in [19]. [17] finds that self-generated tests introduce bias on self-contained Python tasks, 2025",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "Revisit Self-Debugging with Self-Generated Tests for Code Generation",
                    "url": "https://consensus.app/papers/details/ea06ff86225e55d68f507cc348fbdde0/?utm_source=claude_desktop",
                    "authors": "Xiancai Chen et al.",
                    "year": 2025
                },
                {
                    "n": 19,
                    "title": "Demystifying GPT Self-Repair for Code Generation",
                    "url": "https://consensus.app/papers/details/14e0a4deba8351b18a2da6b1ae70dc79/?utm_source=claude_desktop",
                    "authors": "Theo X. Olausson et al.",
                    "year": 2023
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-40",
            "claim": "Asking the same model to review its own code catches its mistakes",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Prompted self-correction without external feedback is not shown to work, models detect their own errors poorly, and a binary self-gate drifted into rubber-stamping while correctness fell",
            "role": "distractor",
            "sources": [
                {
                    "n": 18,
                    "title": "When Can LLMs Actually Correct Their Own Mistakes? A Critical Survey of Self-Correction of LLMs",
                    "url": "https://consensus.app/papers/details/0b4b3d8d456a561dba463d2c33d1cb35/?utm_source=claude_desktop",
                    "authors": "Ryo Kamoi et al.",
                    "year": 2024
                },
                {
                    "n": 20,
                    "title": "Helping LLMs Improve Code Generation Using Feedback from Testing and Static Analysis",
                    "url": "https://consensus.app/papers/details/6ea70c4e7dd45c8583fe86efd7000f6e/?utm_source=claude_desktop",
                    "authors": "Greta Dolcetti et al.",
                    "year": 2024
                },
                {
                    "n": 23,
                    "title": "When AI Reviews Its Own Code: Recursive Self-Training Collapse in Code LLMs",
                    "url": "https://consensus.app/papers/details/cd980c411cdc5e3a85618433cbe8e7b1/?utm_source=claude_desktop",
                    "authors": "Xin-Yuan Song et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which feedback would disappear first?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-30",
            "claim": "Human reviewers give feedback that AI reviewers do not, on understanding, testing and knowledge transfer, and exchange 11.8 percent more rounds when reviewing AI-generated code",
            "grade": "moderate",
            "boundary": "[46] across 300 projects, and the review themes of 19,450 comments on agent pull requests in [47], 2025 agents",
            "role": "key",
            "sources": [
                {
                    "n": 46,
                    "title": "Human-AI Synergy in Agentic Code Review",
                    "url": "https://consensus.app/papers/details/72bec0f3dd0d5b31ad37bbebb81739ee/?utm_source=claude_desktop",
                    "authors": "Su-Zhen Zhong et al.",
                    "year": 2026
                },
                {
                    "n": 47,
                    "title": "Understanding Dominant Themes in Reviewing Agentic AI-authored Code",
                    "url": "https://consensus.app/papers/details/d138654ed306551da90033c76e87bdbf/?utm_source=claude_desktop",
                    "authors": "Md. Asif Haider et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-46",
            "claim": "Code review agents can handle most pull requests without human involvement",
            "grade": "folklore",
            "boundary": "An industry claim of 80 percent, quoted in [48] and contradicted there by a 23-point lower merge rate and low-signal feedback. [46] finds AI suggestions adopted less and wrong more often than human ones",
            "role": "distractor",
            "sources": [
                {
                    "n": 46,
                    "title": "Human-AI Synergy in Agentic Code Review",
                    "url": "https://consensus.app/papers/details/72bec0f3dd0d5b31ad37bbebb81739ee/?utm_source=claude_desktop",
                    "authors": "Su-Zhen Zhong et al.",
                    "year": 2026
                },
                {
                    "n": 48,
                    "title": "From Industry Claims to Empirical Reality: An Empirical Study of Code Review Agents in Pull Requests",
                    "url": "https://consensus.app/papers/details/266cd832fc69555683dfb09fc87e42d3/?utm_source=claude_desktop",
                    "authors": "Kowshik Chowdhury et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which finding fits that report?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-06",
            "claim": "More than 15 percent of commits from every studied AI coding assistant introduced at least one static-analysis issue, mostly code smells, and 22.7 percent of the introduced issues survived to the latest revision",
            "grade": "moderate",
            "boundary": "302,600 verified AI-authored commits from 6,299 repositories and five assistants, 2024-26. The issues are analyser findings, not confirmed failures",
            "role": "key",
            "sources": [
                {
                    "n": 9,
                    "title": "Debt Behind the AI Boom: A Large-Scale Empirical Study of AI-Generated Code in the Wild",
                    "url": "https://consensus.app/papers/details/24c4f851daf157afa7c6cc0d689d94bf/?utm_source=claude_desktop",
                    "authors": "Yue Liu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which gap do generated functions most often have?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-111",
            "claim": "Generated code commonly omits input validation and error handling: 35.2 percent of outputs were less robust than human code, over 90 percent of those for a missing conditional check, and exception handling was often incomplete, wrong or a catch-all",
            "grade": "strong",
            "boundary": "Four code models on CoderEval in 2025 in [149], 86,726 failing samples from seven models in four languages in 2026 in [150], and 3,079 Java tasks in 2023 in [151]. The outcome is robustness, not a vulnerability count",
            "role": "key",
            "sources": [
                {
                    "n": 149,
                    "title": "Enhancing the Robustness of LLM-Generated Code: Empirical Study and Framework",
                    "url": "https://consensus.app/papers/details/5a4a6bd64f425f46ba0629d94fadb77d/?utm_source=claude_desktop",
                    "authors": "Zi-Ke Li et al.",
                    "year": 2025
                },
                {
                    "n": 150,
                    "title": "Unreliable in Practice? A Comprehensive Study of Errors in LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/20808ec705fe5755986a1673be2c8cc7/?utm_source=claude_desktop",
                    "authors": "Rodrigo Pato Nogueira et al.",
                    "year": 2026
                },
                {
                    "n": 151,
                    "title": "From Misuse to Mastery: Enhancing Code Generation with Knowledge-Driven AI Chaining",
                    "url": "https://consensus.app/papers/details/7b72b53c9cb751e598e41f8b6f49a257/?utm_source=claude_desktop",
                    "authors": "Xiaoxue Ren et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which gate does the efficiency evidence support?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-88",
            "claim": "Generated code that passes its tests often runs far slower than an expert solution: GPT-4 code averaged 3.12 times the canonical execution time, and the most efficient model reached about 62 percent of expert efficiency",
            "grade": "strong",
            "boundary": "42 models in 2024 in [115], 30 models against expert reference solutions in 2024 in [117], and multi-language models up to Qwen3 in 2025 in [116]. Competitive problems",
            "role": "key",
            "sources": [
                {
                    "n": 115,
                    "title": "EffiBench: Benchmarking the Efficiency of Automatically Generated Code",
                    "url": "https://consensus.app/papers/details/57a583dd020850f0b9ff439822767012/?utm_source=claude_desktop",
                    "authors": "Dong Huang et al.",
                    "year": 2024
                },
                {
                    "n": 116,
                    "title": "EffiBench-X: A Multi-Language Benchmark for Measuring Efficiency of LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/0bf8c3a151a05e07b1caf0c2179e2d84/?utm_source=claude_desktop",
                    "authors": "Yuhao Qing et al.",
                    "year": 2025
                },
                {
                    "n": 117,
                    "title": "How Efficient is LLM-Generated Code? A Rigorous & High-Standard Benchmark",
                    "url": "https://consensus.app/papers/details/787e2e61ae055c53a5152d8487d09bfb/?utm_source=claude_desktop",
                    "authors": "Rui-Zhong Qiu et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-89",
            "claim": "LLM-generated code is less efficient than human-written code",
            "grade": "contested",
            "boundary": "Slower than expert canonical solutions in [115] and [116], yet faster on average than typical human submissions in [118] and [119]. The human baseline decides. Serves Generated Code Defects",
            "role": "distractor",
            "sources": [
                {
                    "n": 115,
                    "title": "EffiBench: Benchmarking the Efficiency of Automatically Generated Code",
                    "url": "https://consensus.app/papers/details/57a583dd020850f0b9ff439822767012/?utm_source=claude_desktop",
                    "authors": "Dong Huang et al.",
                    "year": 2024
                },
                {
                    "n": 116,
                    "title": "EffiBench-X: A Multi-Language Benchmark for Measuring Efficiency of LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/0bf8c3a151a05e07b1caf0c2179e2d84/?utm_source=claude_desktop",
                    "authors": "Yuhao Qing et al.",
                    "year": 2025
                },
                {
                    "n": 118,
                    "title": "A Performance Study of LLM-Generated Code on Leetcode",
                    "url": "https://consensus.app/papers/details/3d2ea3d930005267bdc2c5d52e1dd5e3/?utm_source=claude_desktop",
                    "authors": "Tristan Coignion et al.",
                    "year": 2024
                },
                {
                    "n": 119,
                    "title": "Runtime and Memory Performance of Human-Written and LLM-Generated Code: An Empirical Study",
                    "url": "https://consensus.app/papers/details/b41503bcdfc55c70947abffc9e8c67f2/?utm_source=claude_desktop",
                    "authors": "M. Krishna et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which gate does the self-correction evidence support?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-10",
            "claim": "Prompted self-correction without external feedback does not reliably improve LLM output, while self-repair driven by reliable external feedback such as test results does",
            "grade": "strong",
            "boundary": "A critical survey in [18], GPT-3.5 and GPT-4 on APPS in 2023 in [19], and seven 2025 models (Llama 3 and 4, Qwen3, Gemini 2.5) gaining 4.9 to 30 points from execution errors in [21]",
            "role": "key",
            "sources": [
                {
                    "n": 18,
                    "title": "When Can LLMs Actually Correct Their Own Mistakes? A Critical Survey of Self-Correction of LLMs",
                    "url": "https://consensus.app/papers/details/0b4b3d8d456a561dba463d2c33d1cb35/?utm_source=claude_desktop",
                    "authors": "Ryo Kamoi et al.",
                    "year": 2024
                },
                {
                    "n": 19,
                    "title": "Demystifying GPT Self-Repair for Code Generation",
                    "url": "https://consensus.app/papers/details/14e0a4deba8351b18a2da6b1ae70dc79/?utm_source=claude_desktop",
                    "authors": "Theo X. Olausson et al.",
                    "year": 2023
                },
                {
                    "n": 21,
                    "title": "How Many Tries Does It Take? Iterative Self-Repair in LLM Code Generation Across Model Scales and Benchmarks",
                    "url": "https://consensus.app/papers/details/d6ac6a8419005cef8321d69e1cede137/?utm_source=claude_desktop",
                    "authors": "Johin Johny Arimbur",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-40",
            "claim": "Asking the same model to review its own code catches its mistakes",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Prompted self-correction without external feedback is not shown to work, models detect their own errors poorly, and a binary self-gate drifted into rubber-stamping while correctness fell",
            "role": "distractor",
            "sources": [
                {
                    "n": 18,
                    "title": "When Can LLMs Actually Correct Their Own Mistakes? A Critical Survey of Self-Correction of LLMs",
                    "url": "https://consensus.app/papers/details/0b4b3d8d456a561dba463d2c33d1cb35/?utm_source=claude_desktop",
                    "authors": "Ryo Kamoi et al.",
                    "year": 2024
                },
                {
                    "n": 20,
                    "title": "Helping LLMs Improve Code Generation Using Feedback from Testing and Static Analysis",
                    "url": "https://consensus.app/papers/details/6ea70c4e7dd45c8583fe86efd7000f6e/?utm_source=claude_desktop",
                    "authors": "Greta Dolcetti et al.",
                    "year": 2024
                },
                {
                    "n": 23,
                    "title": "When AI Reviews Its Own Code: Recursive Self-Training Collapse in Code LLMs",
                    "url": "https://consensus.app/papers/details/cd980c411cdc5e3a85618433cbe8e7b1/?utm_source=claude_desktop",
                    "authors": "Xin-Yuan Song et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which highlighting actually helped them?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-74",
            "claim": "Highlighting the tokens a programmer is likely to edit speeds the review of a code completion, while highlighting the tokens the model was least sure of gives no benefit",
            "grade": "moderate",
            "boundary": "A mixed-methods study with 30 programmers on a 2023 completion model, one study",
            "role": "key",
            "sources": [
                {
                    "n": 91,
                    "title": "Generation Probabilities Are Not Enough: Uncertainty Highlighting in AI Code Completions",
                    "url": "https://consensus.app/papers/details/6bd6efeeb73c5ea18e0aec1236b77a51/?utm_source=claude_desktop",
                    "authors": "Helena Vasconcelos et al.",
                    "year": 2023
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-75",
            "claim": "The model's own token probabilities show a reviewer where generated code is likely to be wrong",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. The technique was proposed and shipped, and highlighting by generation probability did no better than no highlighting. Serves Trust & Acceptance",
            "role": "distractor",
            "sources": [
                {
                    "n": 91,
                    "title": "Generation Probabilities Are Not Enough: Uncertainty Highlighting in AI Code Completions",
                    "url": "https://consensus.app/papers/details/6bd6efeeb73c5ea18e0aec1236b77a51/?utm_source=claude_desktop",
                    "authors": "Helena Vasconcelos et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which highlights sped up programmers in 2023?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-74",
            "claim": "Highlighting the tokens a programmer is likely to edit speeds the review of a code completion, while highlighting the tokens the model was least sure of gives no benefit",
            "grade": "moderate",
            "boundary": "A mixed-methods study with 30 programmers on a 2023 completion model, one study",
            "role": "key",
            "sources": [
                {
                    "n": 91,
                    "title": "Generation Probabilities Are Not Enough: Uncertainty Highlighting in AI Code Completions",
                    "url": "https://consensus.app/papers/details/6bd6efeeb73c5ea18e0aec1236b77a51/?utm_source=claude_desktop",
                    "authors": "Helena Vasconcelos et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which input cuts the warnings more?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-66",
            "claim": "Feeding static-analysis findings back to the model sharply cuts the analyzer warnings in its code: GPT-4o readability violations fell from over 80 to 11 percent and reliability warnings from over 50 to 11 percent in ten rounds",
            "grade": "moderate",
            "boundary": "GPT-4o on PythonSecurityEval in 2025 in [90], and open models fixing much of their C code from analyzer reports in 2024 in [20]. Analyzer findings, not confirmed failures",
            "role": "key",
            "sources": [
                {
                    "n": 20,
                    "title": "Helping LLMs Improve Code Generation Using Feedback from Testing and Static Analysis",
                    "url": "https://consensus.app/papers/details/6ea70c4e7dd45c8583fe86efd7000f6e/?utm_source=claude_desktop",
                    "authors": "Greta Dolcetti et al.",
                    "year": 2024
                },
                {
                    "n": 90,
                    "title": "Static Analysis as a Feedback Loop: Enhancing LLM-Generated Code Beyond Correctness",
                    "url": "https://consensus.app/papers/details/ef7b1566317c530883bf58872d1df269/?utm_source=claude_desktop",
                    "authors": "Scott Blyth et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-40",
            "claim": "Asking the same model to review its own code catches its mistakes",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Prompted self-correction without external feedback is not shown to work, models detect their own errors poorly, and a binary self-gate drifted into rubber-stamping while correctness fell",
            "role": "distractor",
            "sources": [
                {
                    "n": 18,
                    "title": "When Can LLMs Actually Correct Their Own Mistakes? A Critical Survey of Self-Correction of LLMs",
                    "url": "https://consensus.app/papers/details/0b4b3d8d456a561dba463d2c33d1cb35/?utm_source=claude_desktop",
                    "authors": "Ryo Kamoi et al.",
                    "year": 2024
                },
                {
                    "n": 20,
                    "title": "Helping LLMs Improve Code Generation Using Feedback from Testing and Static Analysis",
                    "url": "https://consensus.app/papers/details/6ea70c4e7dd45c8583fe86efd7000f6e/?utm_source=claude_desktop",
                    "authors": "Greta Dolcetti et al.",
                    "year": 2024
                },
                {
                    "n": 23,
                    "title": "When AI Reviews Its Own Code: Recursive Self-Training Collapse in Code LLMs",
                    "url": "https://consensus.app/papers/details/cd980c411cdc5e3a85618433cbe8e7b1/?utm_source=claude_desktop",
                    "authors": "Xin-Yuan Song et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which is more likely to slip through review?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-17",
            "claim": "Higher code complexity raises the rate at which reviewers accept incorrect suggested revisions",
            "grade": "moderate",
            "boundary": "A between-subjects experiment with 385 participants in 2026 in [27]. A systematic review of 40 studies in [28] ties automation bias to verification complexity outside software L3: no study returned a moderator by reviewer experience. The 385-participant experiment did not vary it, so the finding holds across its sample only.",
            "role": "key",
            "sources": [
                {
                    "n": 27,
                    "title": "The Effect of Complexity and Provenance on Code Review Decisions: Evidence from a Controlled Experiment",
                    "url": "https://consensus.app/papers/details/de38bd7fac6b503da30eb6185c0d7d95/?utm_source=claude_desktop",
                    "authors": "Neha Singh et al.",
                    "year": 2026
                },
                {
                    "n": 28,
                    "title": "Automation bias and verification complexity: a systematic review",
                    "url": "https://consensus.app/papers/details/b0aec7525d9b564d8dbbd0a9dd206fd9/?utm_source=claude_desktop",
                    "authors": "D. Lyell et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "Which issue does it underweight for LLM code?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-05",
            "claim": "LLM-generated code has a different defect profile from human code: simpler and more repetitive, with more unused constructs and hardcoded debugging, where human code concentrates maintainability issues",
            "grade": "moderate",
            "boundary": "Over 500,000 samples in [7] and 787,562 function pairs in [8], ChatGPT, DeepSeek-Coder and Qwen-Coder, 2024-26. The two studies share authors, so they are not fully independent",
            "role": "key",
            "sources": [
                {
                    "n": 7,
                    "title": "Human-Written vs. AI-Generated Code: A Large-Scale Study of Defects, Vulnerabilities, and Complexity",
                    "url": "https://consensus.app/papers/details/aec2cec9c2125e6298f72e6d58a61148/?utm_source=claude_desktop",
                    "authors": "D. Cotroneo et al.",
                    "year": 2025
                },
                {
                    "n": 8,
                    "title": "What is the Difference Between Me and You? Benchmarking the Quality Gap Between Human-Written and AI-Generated Code",
                    "url": "https://consensus.app/papers/details/1a1442b14a885350a565b0ace6de368f/?utm_source=claude_desktop",
                    "authors": "Cristina Improta et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which issue was more typical of the LLM samples?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-05",
            "claim": "LLM-generated code has a different defect profile from human code: simpler and more repetitive, with more unused constructs and hardcoded debugging, where human code concentrates maintainability issues",
            "grade": "moderate",
            "boundary": "Over 500,000 samples in [7] and 787,562 function pairs in [8], ChatGPT, DeepSeek-Coder and Qwen-Coder, 2024-26. The two studies share authors, so they are not fully independent",
            "role": "key",
            "sources": [
                {
                    "n": 7,
                    "title": "Human-Written vs. AI-Generated Code: A Large-Scale Study of Defects, Vulnerabilities, and Complexity",
                    "url": "https://consensus.app/papers/details/aec2cec9c2125e6298f72e6d58a61148/?utm_source=claude_desktop",
                    "authors": "D. Cotroneo et al.",
                    "year": 2025
                },
                {
                    "n": 8,
                    "title": "What is the Difference Between Me and You? Benchmarking the Quality Gap Between Human-Written and AI-Generated Code",
                    "url": "https://consensus.app/papers/details/1a1442b14a885350a565b0ace6de368f/?utm_source=claude_desktop",
                    "authors": "Cristina Improta et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which item addresses a top rejection cause?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-35",
            "claim": "Rejected agent pull requests fail in repetitive, predictable ways: mostly incomplete implementation, specification mismatch and inadequate tests",
            "grade": "moderate",
            "boundary": "1,779 rejected PRs in [57], 306 rejected fixes in [58] and 12,433 agent PRs in [51], 2025 agents",
            "role": "key",
            "sources": [
                {
                    "n": 51,
                    "title": "Coding Agents in the Wild: Failure Modes and Rejection Patterns of AI-Generated Pull Requests",
                    "url": "https://consensus.app/papers/details/51f4b4122313536d83592f207d004050/?utm_source=claude_desktop",
                    "authors": "M. Hindi et al.",
                    "year": 2026
                },
                {
                    "n": 57,
                    "title": "Do AI-Generated Pull Requests Get Rejected More? (Yes but Why?)",
                    "url": "https://consensus.app/papers/details/c5edc6f944385b359f482f10e95bf44d/?utm_source=claude_desktop",
                    "authors": "Yi-Ru Wang et al.",
                    "year": 2026
                },
                {
                    "n": 58,
                    "title": "Understanding the Rejection of Fixes Generated by Agentic Pull Requests - Insights from the AIDev Dataset",
                    "url": "https://consensus.app/papers/details/494e2eabc0d95b3e9412dbf6e9d8ace2/?utm_source=claude_desktop",
                    "authors": "Mahmoud Abujadallah et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which kind did reviewers accept less often in a study?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-95",
            "claim": "Generated review comments about refactoring are accepted far more often than comments about functionality, about 18 against 5 percent, and few generated comments are accepted overall",
            "grade": "moderate",
            "boundary": "RevMate at Mozilla and Ubisoft on 587 patch reviews in 2024, one study. 8.1 and 7.2 percent accepted overall, and accepted ones were as likely as human comments to lead to a revision",
            "role": "key",
            "sources": [
                {
                    "n": 127,
                    "title": "Impact of LLM-based Review Comment Generation in Practice: A Mixed Open-/Closed-source User Study",
                    "url": "https://consensus.app/papers/details/484ccf7e6e6450998813fc2d9c56704d/?utm_source=claude_desktop",
                    "authors": "Doriane Olewicki et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which kind do developers act on more?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-26",
            "claim": "Whether an AI review comment leads to a code change depends on its form: concise comments carrying an inline code suggestion are acted on, and long, complex ones are not",
            "grade": "moderate",
            "boundary": "22,000 comments from 16 review actions in [42], and 54,791 comments from five 2025 agents in [43]",
            "role": "key",
            "sources": [
                {
                    "n": 42,
                    "title": "Does AI Code Review Lead to Code Changes? A Case Study of GitHub Actions",
                    "url": "https://consensus.app/papers/details/3f3a523ce65e51ee9239f124a740e40d/?utm_source=claude_desktop",
                    "authors": "Kexin Sun et al.",
                    "year": 2025
                },
                {
                    "n": 43,
                    "title": "\"Go Home Copilot, You're Drunk\": Understanding Developer Responses to Agent-Generated Code Review Comments",
                    "url": "https://consensus.app/papers/details/72a6dedc3c345f2cbf86171257a5460a/?utm_source=claude_desktop",
                    "authors": "Shamse Tasnim Cynthia et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which kind draws more bot comments?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-116",
            "claim": "Reviews of agent pull requests are more analytic and less social than reviews of human ones, and draw proportionally more bot comments",
            "grade": "moderate",
            "boundary": "40,214 pull requests across 2,807 repositories, five 2025 agents, one study",
            "role": "key",
            "sources": [
                {
                    "n": 54,
                    "title": "When Code Authors Are Agents: A Large-Scale Study of Human–Agent Collaboration in Pull Requests",
                    "url": "https://consensus.app/papers/details/be085b70b769565abf699a14428b62d1/?utm_source=claude_desktop",
                    "authors": "A. Njoku et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which metric should you not lean on here?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-73",
            "claim": "When the code under test may already be buggy, the coverage and mutation scores of LLM-generated tests stop predicting whether the tests find the real bug",
            "grade": "moderate",
            "boundary": "A replication across many 2025-26 models in [104]. In a regression setting with bug-free code the same metrics stayed useful for comparing models",
            "role": "key",
            "sources": [
                {
                    "n": 104,
                    "title": "Do Coverage and Mutation Scores of LLM-Generated Test Suites Correlate with Their Effectiveness? (Replicability Study)",
                    "url": "https://consensus.app/papers/details/18aedbf185445f629061444f2855c0d3/?utm_source=claude_desktop",
                    "authors": "Jun-Da Zhao et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which number do you need first to test this statement?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-06",
            "claim": "More than 15 percent of commits from every studied AI coding assistant introduced at least one static-analysis issue, mostly code smells, and 22.7 percent of the introduced issues survived to the latest revision",
            "grade": "moderate",
            "boundary": "302,600 verified AI-authored commits from 6,299 repositories and five assistants, 2024-26. The issues are analyser findings, not confirmed failures",
            "role": "key",
            "sources": [
                {
                    "n": 9,
                    "title": "Debt Behind the AI Boom: A Large-Scale Empirical Study of AI-Generated Code in the Wild",
                    "url": "https://consensus.app/papers/details/24c4f851daf157afa7c6cc0d689d94bf/?utm_source=claude_desktop",
                    "authors": "Yue Liu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which number does your colleague still need to support this conclusion?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-103",
            "claim": "Agent pull requests run into textual merge conflicts often: 27.67 percent of 107,000 simulated merges conflicted",
            "grade": "moderate",
            "boundary": "142,000 agentic pull requests from 59,000 repositories, 2025-26 agents, one dataset study with deterministic merge simulation",
            "role": "key",
            "sources": [
                {
                    "n": 137,
                    "title": "AgenticFlict: A Large-Scale Dataset of Merge Conflicts in AI Coding Agent Pull Requests on GitHub",
                    "url": "https://consensus.app/papers/details/4b97c5683f3a5675a446c8c5f69aab25/?utm_source=claude_desktop",
                    "authors": "Daniel Ogenrwot et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which one carries more later maintenance on agent code?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-102",
            "claim": "Projects that review less pay more maintenance on agent code later: each 10-point rise in a project's no-review rate went with about 6 percent more agent maintenance burden",
            "grade": "moderate",
            "boundary": "182 repositories tracked after merge in 2026, 2025 agents, one study, association only",
            "role": "key",
            "sources": [
                {
                    "n": 135,
                    "title": "Do These Violent Delights Have Violent Ends? Measuring the Post-Merge Fate of Agentic Code",
                    "url": "https://consensus.app/papers/details/1cb432be23e352fa8522f59fa1a1774a/?utm_source=claude_desktop",
                    "authors": "Chun Xia et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which one is likelier to integrate?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-36",
            "claim": "Small agent pull requests with engaged, quick reviewers are more likely to integrate, and large change sizes lower the odds of a merge",
            "grade": "moderate",
            "boundary": "Logistic regression in [59], association rules in [60] and 33,000 PRs in [53], 2025 agents on AIDev L3: outside AIDev, one enterprise in [81] saw merge and revert rates hold steady as automated review overtook human review, and [82] finds that agent review and merge trends flip under equally defensible analysis choices.",
            "role": "key",
            "sources": [
                {
                    "n": 53,
                    "title": "Where Do AI Coding Agents Fail? An Empirical Study of Failed Agentic Pull Requests in GitHub",
                    "url": "https://consensus.app/papers/details/53381ddba9175a3bbd994695892e0535/?utm_source=claude_desktop",
                    "authors": "Ramtin Ehsani et al.",
                    "year": 2026
                },
                {
                    "n": 59,
                    "title": "When AI Teammates Meet Code Review: Collaboration Signals Shaping the Integration of Agent-Authored Pull Requests",
                    "url": "https://consensus.app/papers/details/00e7fbfb4a6452e083d487713c91383a/?utm_source=claude_desktop",
                    "authors": "Costain Nachuma et al.",
                    "year": 2026
                },
                {
                    "n": 60,
                    "title": "Why and When Agentic Pull Requests are (not) Accepted: An Exploratory Study",
                    "url": "https://consensus.app/papers/details/70a810418c705862939a22a582514cb5/?utm_source=claude_desktop",
                    "authors": "M. Strauß et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which one needs the closer review?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-62",
            "claim": "The correctness of generated code falls steeply with task difficulty: Copilot's suggestions were accepted on 89.3 percent of easy LeetCode problems against 43.4 percent of hard ones",
            "grade": "strong",
            "boundary": "Copilot on 2,033 LeetCode problems in four languages in 2024-25 in [87], ChatGPT (GPT-3.5) on 4,066 programs in 2023 in [86], and five completion tools on 65,325 suggestions in 2026 in [88]. Competitive problems, not repository tasks",
            "role": "key",
            "sources": [
                {
                    "n": 86,
                    "title": "Refining ChatGPT-Generated Code: Characterizing and Mitigating Code Quality Issues",
                    "url": "https://consensus.app/papers/details/355494740f485f46b9a4f1724fb1273e/?utm_source=claude_desktop",
                    "authors": "Yue Liu et al.",
                    "year": 2023
                },
                {
                    "n": 87,
                    "title": "Assessing and Analyzing the Correctness of GitHub Copilot’s Code Suggestions",
                    "url": "https://consensus.app/papers/details/92528dc3656c50c19468eb7f99219a4f/?utm_source=claude_desktop",
                    "authors": "Ran Mo et al.",
                    "year": 2025
                },
                {
                    "n": 88,
                    "title": "A Multi-Dimensional Quality Evaluation of Code Generated by LLM-Based Tools across Multiple Programming Languages",
                    "url": "https://consensus.app/papers/details/3f15bf39ff0957eab5bf3de6be76c792/?utm_source=claude_desktop",
                    "authors": "Rui-Meng Li et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which one will programmers adopt more of?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-83",
            "claim": "AI-generated comments attached to a code suggestion raise how much of the code programmers adopt, whatever their expertise",
            "grade": "moderate",
            "boundary": "173 programmers on function-level JavaScript tasks in 2025, with adoption measured by code similarity, one study",
            "role": "key",
            "sources": [
                {
                    "n": 108,
                    "title": "Do Comments and Expertise Still Matter? An Experiment on Programmers' Adoption of AI-Generated JavaScript Code",
                    "url": "https://consensus.app/papers/details/6739648fd79a5907bfa6e860a19c1b99/?utm_source=claude_desktop",
                    "authors": "Changwen Li et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which ones attract verified follow-up fixes more often?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-101",
            "claim": "Merged agent code needs corrective fixes more often than human code: verified follow-up fixes at 1.62 times the odds, and modestly higher corrective modification rates",
            "grade": "moderate",
            "boundary": "6,774 merged agent pull requests in [134], 182 repositories in [135] and over 200,000 code units in [136], 2025 agents. [136] finds agent code modified less overall, so the effect is in corrective work, and small",
            "role": "key",
            "sources": [
                {
                    "n": 134,
                    "title": "Who Finishes the Job? A Study of Follow-Up Fixes and Commit Authorship on AI Coding Agent Pull Requests",
                    "url": "https://consensus.app/papers/details/aec66124752d55c69f356cfd678d5807/?utm_source=claude_desktop",
                    "authors": "Wannita Takerngsaksiri et al.",
                    "year": 2026
                },
                {
                    "n": 135,
                    "title": "Do These Violent Delights Have Violent Ends? Measuring the Post-Merge Fate of Agentic Code",
                    "url": "https://consensus.app/papers/details/1cb432be23e352fa8522f59fa1a1774a/?utm_source=claude_desktop",
                    "authors": "Chun Xia et al.",
                    "year": 2026
                },
                {
                    "n": 136,
                    "title": "Will It Survive? Deciphering the Fate of AI-Generated Code in Open Source",
                    "url": "https://consensus.app/papers/details/0ce3eb086bd25709bafc8a2ff479bf99/?utm_source=claude_desktop",
                    "authors": "Musfiqur Rahman et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which ones need verified fixes more often afterward?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-101",
            "claim": "Merged agent code needs corrective fixes more often than human code: verified follow-up fixes at 1.62 times the odds, and modestly higher corrective modification rates",
            "grade": "moderate",
            "boundary": "6,774 merged agent pull requests in [134], 182 repositories in [135] and over 200,000 code units in [136], 2025 agents. [136] finds agent code modified less overall, so the effect is in corrective work, and small",
            "role": "key",
            "sources": [
                {
                    "n": 134,
                    "title": "Who Finishes the Job? A Study of Follow-Up Fixes and Commit Authorship on AI Coding Agent Pull Requests",
                    "url": "https://consensus.app/papers/details/aec66124752d55c69f356cfd678d5807/?utm_source=claude_desktop",
                    "authors": "Wannita Takerngsaksiri et al.",
                    "year": 2026
                },
                {
                    "n": 135,
                    "title": "Do These Violent Delights Have Violent Ends? Measuring the Post-Merge Fate of Agentic Code",
                    "url": "https://consensus.app/papers/details/1cb432be23e352fa8522f59fa1a1774a/?utm_source=claude_desktop",
                    "authors": "Chun Xia et al.",
                    "year": 2026
                },
                {
                    "n": 136,
                    "title": "Will It Survive? Deciphering the Fate of AI-Generated Code in Open Source",
                    "url": "https://consensus.app/papers/details/0ce3eb086bd25709bafc8a2ff479bf99/?utm_source=claude_desktop",
                    "authors": "Musfiqur Rahman et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which order reduced overreliance in experiments?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-81",
            "claim": "Making people commit to their own judgment before they see the AI answer reduces overreliance more than an explanation does, and people rate those designs least favorably",
            "grade": "moderate",
            "boundary": "Non-code decision tasks, 199 participants in 2021 in [105] and two studies of 264 and 210 participants in 2025 in [106]. It speaks to how a review is set up, not to code specifically",
            "role": "key",
            "sources": [
                {
                    "n": 105,
                    "title": "To Trust or to Think",
                    "url": "https://consensus.app/papers/details/67a3fad12a305f21bfd17cbe33933b0a/?utm_source=claude_desktop",
                    "authors": "Maja Malaya et al.",
                    "year": 2021
                },
                {
                    "n": 106,
                    "title": "Cognitive Forcing for Better Decision-Making: Reducing Overreliance on AI Systems Through Partial Explanations",
                    "url": "https://consensus.app/papers/details/57acb4f311c95d2f854e97eeb32bc5a0/?utm_source=claude_desktop",
                    "authors": "S. de Jong et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which outcome was linked to that style?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-117",
            "claim": "How an agent writes its pull request description is associated with how reviewers engage, how fast they respond and whether the pull request merges",
            "grade": "moderate",
            "boundary": "AIDev pull requests from five 2025 agents in [157], and the description-to-diff inconsistency study in [126]",
            "role": "key",
            "sources": [
                {
                    "n": 126,
                    "title": "Analyzing Message-Code Inconsistency in AI Coding Agent-Authored Pull Requests",
                    "url": "https://consensus.app/papers/details/2e0f5c13aa0a52f389a7d329c85e0a2e/?utm_source=claude_desktop",
                    "authors": "Jing-Zhi Gong et al.",
                    "year": 2026
                },
                {
                    "n": 157,
                    "title": "How AI Coding Agents Communicate: A Study of Pull Request Characteristics and Human Review Responses",
                    "url": "https://consensus.app/papers/details/811ca00aeb735ffb92674ce93355fcad/?utm_source=claude_desktop",
                    "authors": "Kanetaka Watanabe et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which part of their review stayed the same?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-92",
            "claim": "Without a label, developers often fail to recognize that code came from an LLM, and a provenance label raised their attention and workload rather than the thoroughness of their review",
            "grade": "moderate",
            "boundary": "Eye tracking on 28 participants validating Copilot code in 2024 in [122], where awareness also raised performance and search, and a Wizard-of-Oz review study in 2026 in [123], where thoroughness did not change but fixation time rose",
            "role": "key",
            "sources": [
                {
                    "n": 122,
                    "title": "A Study on Developer Behaviors for Validating and Repairing LLM-Generated Code Using Eye Tracking and IDE Actions",
                    "url": "https://consensus.app/papers/details/f6cfc3e3c7de556e961b8a0fcb9dcfae/?utm_source=claude_desktop",
                    "authors": "Ningzhi Tang et al.",
                    "year": 2024
                },
                {
                    "n": 123,
                    "title": "Same Scrutiny, More Time: Eye Tracking Insights into Reviewing LLM-Labelled Code",
                    "url": "https://consensus.app/papers/details/6b16c9169c1c5925b222de223b3f5a49/?utm_source=claude_desktop",
                    "authors": "Ranim Khojah et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which pattern recurs across model generations?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-01",
            "claim": "Bugs in LLM-generated code fall into recurring patterns that differ from human bugs: misreading the prompt, missing corner cases, hallucinated objects, wrong attributes and incomplete generation",
            "grade": "strong",
            "boundary": "Codex, CodeGen and PanGu-Coder (2022-era) in [1], three closed and six open 2023-24 models in [2], six 2023-24 models on HumanEval in [4]. The categories recur across generations. Their frequencies do not",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Bugs in large language models generated code: an empirical study",
                    "url": "https://consensus.app/papers/details/24b7261ba90a5e2db5576a1d1b601fb7/?utm_source=claude_desktop",
                    "authors": "Florian Tambon et al.",
                    "year": 2024
                },
                {
                    "n": 2,
                    "title": "What is wrong with your code generated by large language models? An extensive study",
                    "url": "https://consensus.app/papers/details/562cf8c1f92058efb258d37b211d3e08/?utm_source=claude_desktop",
                    "authors": "Shi-Han Dou et al.",
                    "year": 2024
                },
                {
                    "n": 4,
                    "title": "Towards Understanding the Characteristics of Code Generation Errors Made by Large Language Models",
                    "url": "https://consensus.app/papers/details/934bb5890b5451f185d9949951f9da2f/?utm_source=claude_desktop",
                    "authors": "Zhijie Wang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which pattern went with better attention-check scores?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-108",
            "claim": "Fast acceptance goes with less critical engagement: students who accepted completions more often did worse on attention checks, and longer dwell time went with better",
            "grade": "moderate",
            "boundary": "Students with a logged completion tool in 2026, one study, association only",
            "role": "key",
            "sources": [
                {
                    "n": 145,
                    "title": "To Tab or Not to Tab: Measuring Critical Engagement in AI Code Completion Tools Using Behavioral Signals and Attention Checks",
                    "url": "https://consensus.app/papers/details/9ae1a3935f785302a0de8dcff1e40a36/?utm_source=claude_desktop",
                    "authors": "J. Hutchison et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which property made explanations reduce overreliance?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-82",
            "claim": "Overreliance on an AI answer falls when checking the answer becomes cheaper, and rises as the task gets harder, so an explanation helps only when it cuts the cost of verification",
            "grade": "moderate",
            "boundary": "Five maze-task studies with 731 participants in 2022, a simulated AI, one paper. Consistent with `-23` on code",
            "role": "key",
            "sources": [
                {
                    "n": 107,
                    "title": "Explanations Can Reduce Overreliance on AI Systems During Decision-Making",
                    "url": "https://consensus.app/papers/details/5759c2c93f8e59a3a6f1313c1b768659/?utm_source=claude_desktop",
                    "authors": "Helena Vasconcelos et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "Which property most raises acceptance of wrong suggestions?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-17",
            "claim": "Higher code complexity raises the rate at which reviewers accept incorrect suggested revisions",
            "grade": "moderate",
            "boundary": "A between-subjects experiment with 385 participants in 2026 in [27]. A systematic review of 40 studies in [28] ties automation bias to verification complexity outside software L3: no study returned a moderator by reviewer experience. The 385-participant experiment did not vary it, so the finding holds across its sample only.",
            "role": "key",
            "sources": [
                {
                    "n": 27,
                    "title": "The Effect of Complexity and Provenance on Code Review Decisions: Evidence from a Controlled Experiment",
                    "url": "https://consensus.app/papers/details/de38bd7fac6b503da30eb6185c0d7d95/?utm_source=claude_desktop",
                    "authors": "Neha Singh et al.",
                    "year": 2026
                },
                {
                    "n": 28,
                    "title": "Automation bias and verification complexity: a systematic review",
                    "url": "https://consensus.app/papers/details/b0aec7525d9b564d8dbbd0a9dd206fd9/?utm_source=claude_desktop",
                    "authors": "D. Lyell et al.",
                    "year": 2017
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-42",
            "claim": "Reviewers scrutinize code harder once they know that it is AI-generated",
            "grade": "contested",
            "boundary": "Regraded from folklore in pass 6. The provenance label had no effect on acceptance in [27], reviewers were more positive toward agent pull requests in [10], and model code drew less visual attention in [25]. Yet awareness raised search and performance in [122], and the label raised fixation time without raising thoroughness in [123]. The outcome measured decides. Serves Human Review",
            "role": "distractor",
            "sources": [
                {
                    "n": 10,
                    "title": "More Code, Less Reuse: Investigation on Code Quality and Reviewer Sentiment towards AI-generated Pull Requests",
                    "url": "https://consensus.app/papers/details/78689d2069d658c084912ec2dc0024ec/?utm_source=claude_desktop",
                    "authors": "Hao Huang et al.",
                    "year": 2026
                },
                {
                    "n": 25,
                    "title": "How Readable is Model-generated Code? Examining Readability and Visual Inspection of GitHub Copilot",
                    "url": "https://consensus.app/papers/details/e134a5c9e1c65269bbc1569b4c6c42e1/?utm_source=claude_desktop",
                    "authors": "Naser S. Al Madi",
                    "year": 2022
                },
                {
                    "n": 27,
                    "title": "The Effect of Complexity and Provenance on Code Review Decisions: Evidence from a Controlled Experiment",
                    "url": "https://consensus.app/papers/details/de38bd7fac6b503da30eb6185c0d7d95/?utm_source=claude_desktop",
                    "authors": "Neha Singh et al.",
                    "year": 2026
                },
                {
                    "n": 122,
                    "title": "A Study on Developer Behaviors for Validating and Repairing LLM-Generated Code Using Eye Tracking and IDE Actions",
                    "url": "https://consensus.app/papers/details/f6cfc3e3c7de556e961b8a0fcb9dcfae/?utm_source=claude_desktop",
                    "authors": "Ningzhi Tang et al.",
                    "year": 2024
                },
                {
                    "n": 123,
                    "title": "Same Scrutiny, More Time: Eye Tracking Insights into Reviewing LLM-Labelled Code",
                    "url": "https://consensus.app/papers/details/6b16c9169c1c5925b222de223b3f5a49/?utm_source=claude_desktop",
                    "authors": "Ranim Khojah et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which pull request profile is most likely to integrate?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-36",
            "claim": "Small agent pull requests with engaged, quick reviewers are more likely to integrate, and large change sizes lower the odds of a merge",
            "grade": "moderate",
            "boundary": "Logistic regression in [59], association rules in [60] and 33,000 PRs in [53], 2025 agents on AIDev L3: outside AIDev, one enterprise in [81] saw merge and revert rates hold steady as automated review overtook human review, and [82] finds that agent review and merge trends flip under equally defensible analysis choices.",
            "role": "key",
            "sources": [
                {
                    "n": 53,
                    "title": "Where Do AI Coding Agents Fail? An Empirical Study of Failed Agentic Pull Requests in GitHub",
                    "url": "https://consensus.app/papers/details/53381ddba9175a3bbd994695892e0535/?utm_source=claude_desktop",
                    "authors": "Ramtin Ehsani et al.",
                    "year": 2026
                },
                {
                    "n": 59,
                    "title": "When AI Teammates Meet Code Review: Collaboration Signals Shaping the Integration of Agent-Authored Pull Requests",
                    "url": "https://consensus.app/papers/details/00e7fbfb4a6452e083d487713c91383a/?utm_source=claude_desktop",
                    "authors": "Costain Nachuma et al.",
                    "year": 2026
                },
                {
                    "n": 60,
                    "title": "Why and When Agentic Pull Requests are (not) Accepted: An Exploratory Study",
                    "url": "https://consensus.app/papers/details/70a810418c705862939a22a582514cb5/?utm_source=claude_desktop",
                    "authors": "M. Strauß et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which revert cause does this match?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-100",
            "claim": "Agent changes are reverted mostly for unintended side effects and overengineering rather than for plain functional errors: 22.3, 22.1 and 17.7 percent of 500 reverting commits",
            "grade": "moderate",
            "boundary": "500 manually analyzed reverting commits from five 2025 agents, one study",
            "role": "key",
            "sources": [
                {
                    "n": 132,
                    "title": "When AI Code Doesn’t Stick: An Empirical Study on Reverted Changes Introduced by AI Coding Agents",
                    "url": "https://consensus.app/papers/details/ec1903459026515eb40370d85ec929fe/?utm_source=claude_desktop",
                    "authors": "Issam Oukhay et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which reviewers caught AI errors most reliably?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-38",
            "claim": "Reviewers who are skeptical of AI catch its errors more reliably, and requiring a correction for each flagged error made people accept more incorrect suggestions",
            "grade": "moderate",
            "boundary": "2,784 participants on an annotation task, not code, 2025. It speaks to who reviews and how the review is set up",
            "role": "key",
            "sources": [
                {
                    "n": 63,
                    "title": "Bias in the Loop: How Humans Evaluate AI-Generated Suggestions",
                    "url": "https://consensus.app/papers/details/30ea9cdb30c05a549f230f5b3b8cd97b/?utm_source=claude_desktop",
                    "authors": "Jacob Beck et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which separate class do studies say it misses?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-02",
            "claim": "LLMs hallucinate in code: they invent objects, APIs and facts that conflict with the project or the real library, and this is an error class of its own beside logic errors",
            "grade": "strong",
            "boundary": "A thematic taxonomy across several 2023-24 models in [3], 6,701 annotated API misuses on StarCoder-7B, Qwen2.5-Coder-7B and Copilot (2024-25) in [5], and the hallucinated-object pattern in [1]",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Bugs in large language models generated code: an empirical study",
                    "url": "https://consensus.app/papers/details/24b7261ba90a5e2db5576a1d1b601fb7/?utm_source=claude_desktop",
                    "authors": "Florian Tambon et al.",
                    "year": 2024
                },
                {
                    "n": 3,
                    "title": "Beyond Functional Correctness: Exploring Hallucinations in LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/8aee4e1a3b9858628b43b096418e7e3b/?utm_source=claude_desktop",
                    "authors": "Fang Liu et al.",
                    "year": 2024
                },
                {
                    "n": 5,
                    "title": "Identifying and Mitigating API Misuse in Large Language Models",
                    "url": "https://consensus.app/papers/details/3dab90de093d55ee8cc1b78fa355406f/?utm_source=claude_desktop",
                    "authors": "Terry Yue Zhuo et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which setting fits the evidence?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-113",
            "claim": "The more comments a review bot leaves on an agent pull request, the longer the pull request takes to resolve and the lower the average relevance of the comments",
            "grade": "moderate",
            "boundary": "7,416 reviewer-bot comments on 4,532 AIDev pull requests in 2026, one study, association only. Comment quality itself showed no link to the outcome",
            "role": "key",
            "sources": [
                {
                    "n": 153,
                    "title": "On the Footprints of Reviewer Bots' Feedback on Agentic Pull Requests in OSS GitHub Repositories",
                    "url": "https://consensus.app/papers/details/98c3e26884be58219b55fe7a114fc449/?utm_source=claude_desktop",
                    "authors": "Syeda Kaneez Fatima et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which shape merges more often?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-36",
            "claim": "Small agent pull requests with engaged, quick reviewers are more likely to integrate, and large change sizes lower the odds of a merge",
            "grade": "moderate",
            "boundary": "Logistic regression in [59], association rules in [60] and 33,000 PRs in [53], 2025 agents on AIDev L3: outside AIDev, one enterprise in [81] saw merge and revert rates hold steady as automated review overtook human review, and [82] finds that agent review and merge trends flip under equally defensible analysis choices.",
            "role": "key",
            "sources": [
                {
                    "n": 53,
                    "title": "Where Do AI Coding Agents Fail? An Empirical Study of Failed Agentic Pull Requests in GitHub",
                    "url": "https://consensus.app/papers/details/53381ddba9175a3bbd994695892e0535/?utm_source=claude_desktop",
                    "authors": "Ramtin Ehsani et al.",
                    "year": 2026
                },
                {
                    "n": 59,
                    "title": "When AI Teammates Meet Code Review: Collaboration Signals Shaping the Integration of Agent-Authored Pull Requests",
                    "url": "https://consensus.app/papers/details/00e7fbfb4a6452e083d487713c91383a/?utm_source=claude_desktop",
                    "authors": "Costain Nachuma et al.",
                    "year": 2026
                },
                {
                    "n": 60,
                    "title": "Why and When Agentic Pull Requests are (not) Accepted: An Exploratory Study",
                    "url": "https://consensus.app/papers/details/70a810418c705862939a22a582514cb5/?utm_source=claude_desktop",
                    "authors": "M. Strauß et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which shape most raises the odds of integration?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-36",
            "claim": "Small agent pull requests with engaged, quick reviewers are more likely to integrate, and large change sizes lower the odds of a merge",
            "grade": "moderate",
            "boundary": "Logistic regression in [59], association rules in [60] and 33,000 PRs in [53], 2025 agents on AIDev L3: outside AIDev, one enterprise in [81] saw merge and revert rates hold steady as automated review overtook human review, and [82] finds that agent review and merge trends flip under equally defensible analysis choices.",
            "role": "key",
            "sources": [
                {
                    "n": 53,
                    "title": "Where Do AI Coding Agents Fail? An Empirical Study of Failed Agentic Pull Requests in GitHub",
                    "url": "https://consensus.app/papers/details/53381ddba9175a3bbd994695892e0535/?utm_source=claude_desktop",
                    "authors": "Ramtin Ehsani et al.",
                    "year": 2026
                },
                {
                    "n": 59,
                    "title": "When AI Teammates Meet Code Review: Collaboration Signals Shaping the Integration of Agent-Authored Pull Requests",
                    "url": "https://consensus.app/papers/details/00e7fbfb4a6452e083d487713c91383a/?utm_source=claude_desktop",
                    "authors": "Costain Nachuma et al.",
                    "year": 2026
                },
                {
                    "n": 60,
                    "title": "Why and When Agentic Pull Requests are (not) Accepted: An Exploratory Study",
                    "url": "https://consensus.app/papers/details/70a810418c705862939a22a582514cb5/?utm_source=claude_desktop",
                    "authors": "M. Strauß et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which signal helps predict that?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-54",
            "claim": "Whether an agent pull request will merge can be predicted at creation from its description and metadata, and the small expensive tail of review effort from patch size and file types",
            "grade": "moderate",
            "boundary": "33,707 AIDev pull requests with a review-effort model at AUC 0.96 in [75], and acceptance models above F1 0.95 in [76], 2025 agents. Comment counts and time to merge were only modestly predictable in [76] [138] predicts merges at 82 percent accuracy from 31,284 pull requests, with agent identity adding almost nothing and repository context the strongest signal",
            "role": "key",
            "sources": [
                {
                    "n": 75,
                    "title": "Early-Stage Prediction of Review Effort in AI-Generated Pull Requests",
                    "url": "https://consensus.app/papers/details/e84d5d4756d85f26be578d807e5f971e/?utm_source=claude_desktop",
                    "authors": "Dao Sy Duy Minh et al.",
                    "year": 2026
                },
                {
                    "n": 76,
                    "title": "Predicting Acceptance and Review Effort in Human and Agent Pull Requests",
                    "url": "https://consensus.app/papers/details/19b1536b16af5b7e8f3a01461e100a22/?utm_source=claude_desktop",
                    "authors": "Kartik Ghanshyambhai Pansuriya et al.",
                    "year": 2026
                },
                {
                    "n": 138,
                    "title": "Does the Agent Matter? Predicting Merge Outcomes of AI-Authored Code",
                    "url": "https://consensus.app/papers/details/fe1bbf5bca2e59fe8b87b85855a2a292/?utm_source=claude_desktop",
                    "authors": "Niruthiha Selvanayagam",
                    "year": 2026
                }
            ]
        }
    ],
    "Which signal mattered least for predicting merges?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-54",
            "claim": "Whether an agent pull request will merge can be predicted at creation from its description and metadata, and the small expensive tail of review effort from patch size and file types",
            "grade": "moderate",
            "boundary": "33,707 AIDev pull requests with a review-effort model at AUC 0.96 in [75], and acceptance models above F1 0.95 in [76], 2025 agents. Comment counts and time to merge were only modestly predictable in [76] [138] predicts merges at 82 percent accuracy from 31,284 pull requests, with agent identity adding almost nothing and repository context the strongest signal",
            "role": "key",
            "sources": [
                {
                    "n": 75,
                    "title": "Early-Stage Prediction of Review Effort in AI-Generated Pull Requests",
                    "url": "https://consensus.app/papers/details/e84d5d4756d85f26be578d807e5f971e/?utm_source=claude_desktop",
                    "authors": "Dao Sy Duy Minh et al.",
                    "year": 2026
                },
                {
                    "n": 76,
                    "title": "Predicting Acceptance and Review Effort in Human and Agent Pull Requests",
                    "url": "https://consensus.app/papers/details/19b1536b16af5b7e8f3a01461e100a22/?utm_source=claude_desktop",
                    "authors": "Kartik Ghanshyambhai Pansuriya et al.",
                    "year": 2026
                },
                {
                    "n": 138,
                    "title": "Does the Agent Matter? Predicting Merge Outcomes of AI-Authored Code",
                    "url": "https://consensus.app/papers/details/fe1bbf5bca2e59fe8b87b85855a2a292/?utm_source=claude_desktop",
                    "authors": "Niruthiha Selvanayagam",
                    "year": 2026
                }
            ]
        }
    ],
    "Which signal should drive the highlight?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-74",
            "claim": "Highlighting the tokens a programmer is likely to edit speeds the review of a code completion, while highlighting the tokens the model was least sure of gives no benefit",
            "grade": "moderate",
            "boundary": "A mixed-methods study with 30 programmers on a 2023 completion model, one study",
            "role": "key",
            "sources": [
                {
                    "n": 91,
                    "title": "Generation Probabilities Are Not Enough: Uncertainty Highlighting in AI Code Completions",
                    "url": "https://consensus.app/papers/details/6bd6efeeb73c5ea18e0aec1236b77a51/?utm_source=claude_desktop",
                    "authors": "Helena Vasconcelos et al.",
                    "year": 2023
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-75",
            "claim": "The model's own token probabilities show a reviewer where generated code is likely to be wrong",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. The technique was proposed and shipped, and highlighting by generation probability did no better than no highlighting. Serves Trust & Acceptance",
            "role": "distractor",
            "sources": [
                {
                    "n": 91,
                    "title": "Generation Probabilities Are Not Enough: Uncertainty Highlighting in AI Code Completions",
                    "url": "https://consensus.app/papers/details/6bd6efeeb73c5ea18e0aec1236b77a51/?utm_source=claude_desktop",
                    "authors": "Helena Vasconcelos et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which skill does the evidence say matters most?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-25",
            "claim": "Most inline AI suggestions go unused: over 75 percent of the suggestions a developer looks at are discarded",
            "grade": "moderate",
            "boundary": "Eye tracking on 33 professional and student developers with an inline suggestion tool in a study published in 2026 in [26]. A survey of 410 developers in [39] reports that initial suggestions are not accepted at a high rate",
            "role": "key",
            "sources": [
                {
                    "n": 26,
                    "title": "An Eye for AI: Eye-Tracking the Micro-Interruptions of GenAI Code Suggestions",
                    "url": "https://consensus.app/papers/details/84966fe3e6945b1fb415fd77648e48a7/?utm_source=claude_desktop",
                    "authors": "Tarek Alakmeh et al.",
                    "year": 2026
                },
                {
                    "n": 39,
                    "title": "A Large-Scale Survey on the Usability of AI Programming Assistants: Successes and Challenges",
                    "url": "https://consensus.app/papers/details/64fb4f3a5e665074b57a5567e0867304/?utm_source=claude_desktop",
                    "authors": "Jenny T Liang et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which step does the self-correction evidence back?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-10",
            "claim": "Prompted self-correction without external feedback does not reliably improve LLM output, while self-repair driven by reliable external feedback such as test results does",
            "grade": "strong",
            "boundary": "A critical survey in [18], GPT-3.5 and GPT-4 on APPS in 2023 in [19], and seven 2025 models (Llama 3 and 4, Qwen3, Gemini 2.5) gaining 4.9 to 30 points from execution errors in [21]",
            "role": "key",
            "sources": [
                {
                    "n": 18,
                    "title": "When Can LLMs Actually Correct Their Own Mistakes? A Critical Survey of Self-Correction of LLMs",
                    "url": "https://consensus.app/papers/details/0b4b3d8d456a561dba463d2c33d1cb35/?utm_source=claude_desktop",
                    "authors": "Ryo Kamoi et al.",
                    "year": 2024
                },
                {
                    "n": 19,
                    "title": "Demystifying GPT Self-Repair for Code Generation",
                    "url": "https://consensus.app/papers/details/14e0a4deba8351b18a2da6b1ae70dc79/?utm_source=claude_desktop",
                    "authors": "Theo X. Olausson et al.",
                    "year": 2023
                },
                {
                    "n": 21,
                    "title": "How Many Tries Does It Take? Iterative Self-Repair in LLM Code Generation Across Model Scales and Benchmarks",
                    "url": "https://consensus.app/papers/details/d6ac6a8419005cef8321d69e1cede137/?utm_source=claude_desktop",
                    "authors": "Johin Johny Arimbur",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-40",
            "claim": "Asking the same model to review its own code catches its mistakes",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Prompted self-correction without external feedback is not shown to work, models detect their own errors poorly, and a binary self-gate drifted into rubber-stamping while correctness fell",
            "role": "distractor",
            "sources": [
                {
                    "n": 18,
                    "title": "When Can LLMs Actually Correct Their Own Mistakes? A Critical Survey of Self-Correction of LLMs",
                    "url": "https://consensus.app/papers/details/0b4b3d8d456a561dba463d2c33d1cb35/?utm_source=claude_desktop",
                    "authors": "Ryo Kamoi et al.",
                    "year": 2024
                },
                {
                    "n": 20,
                    "title": "Helping LLMs Improve Code Generation Using Feedback from Testing and Static Analysis",
                    "url": "https://consensus.app/papers/details/6ea70c4e7dd45c8583fe86efd7000f6e/?utm_source=claude_desktop",
                    "authors": "Greta Dolcetti et al.",
                    "year": 2024
                },
                {
                    "n": 23,
                    "title": "When AI Reviews Its Own Code: Recursive Self-Training Collapse in Code LLMs",
                    "url": "https://consensus.app/papers/details/cd980c411cdc5e3a85618433cbe8e7b1/?utm_source=claude_desktop",
                    "authors": "Xin-Yuan Song et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which students did better on the attention checks?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-108",
            "claim": "Fast acceptance goes with less critical engagement: students who accepted completions more often did worse on attention checks, and longer dwell time went with better",
            "grade": "moderate",
            "boundary": "Students with a logged completion tool in 2026, one study, association only",
            "role": "key",
            "sources": [
                {
                    "n": 145,
                    "title": "To Tab or Not to Tab: Measuring Critical Engagement in AI Code Completion Tools Using Behavioral Signals and Attention Checks",
                    "url": "https://consensus.app/papers/details/9ae1a3935f785302a0de8dcff1e40a36/?utm_source=claude_desktop",
                    "authors": "J. Hutchison et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which suggestions did developers engage with more?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-84",
            "claim": "When a suggestion arrives decides whether it is used: proactive suggestions at workflow boundaries drew 52 percent engagement, mid-task ones were dismissed 62 percent of the time, and hiding suggestions likely to be rejected saves verification time",
            "grade": "moderate",
            "boundary": "229 proactive interventions for 15 developers in a production IDE in 2026 in [109], and Copilot telemetry from 535 programmers in 2023 in [33]",
            "role": "key",
            "sources": [
                {
                    "n": 33,
                    "title": "When to Show a Suggestion? Integrating Human Feedback in AI-Assisted Programming",
                    "url": "https://consensus.app/papers/details/8228feabbfe75a21b2b6e96314041b33/?utm_source=claude_desktop",
                    "authors": "Hussein Mozannar et al.",
                    "year": 2023
                },
                {
                    "n": 109,
                    "title": "Developer Interaction Patterns with Proactive AI: A Five-Day Field Study",
                    "url": "https://consensus.app/papers/details/0daf70b227b5501fadd79da0ab13bd9d/?utm_source=claude_desktop",
                    "authors": "Nadine Kuo et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which task type merges best for agents?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-33",
            "claim": "Agent-authored pull requests merge less often than human ones in the same repositories, worst on bug-fix and performance tasks and best on documentation and CI",
            "grade": "moderate",
            "boundary": "Codex, Copilot, Cursor, Claude Code and Devin, 2025, in [52], [53] and [54]. All three use AIDev L3: outside AIDev, one enterprise in [81] saw merge and revert rates hold steady as automated review overtook human review, and [82] finds that agent review and merge trends flip under equally defensible analysis choices.",
            "role": "key",
            "sources": [
                {
                    "n": 52,
                    "title": "Bug-Fixing in the Age of AI: Human vs. Agentic Pull Requests",
                    "url": "https://consensus.app/papers/details/bf7478c478f651f0bccabc0519af4b85/?utm_source=claude_desktop",
                    "authors": "R. Domingues et al.",
                    "year": 2026
                },
                {
                    "n": 53,
                    "title": "Where Do AI Coding Agents Fail? An Empirical Study of Failed Agentic Pull Requests in GitHub",
                    "url": "https://consensus.app/papers/details/53381ddba9175a3bbd994695892e0535/?utm_source=claude_desktop",
                    "authors": "Ramtin Ehsani et al.",
                    "year": 2026
                },
                {
                    "n": 54,
                    "title": "When Code Authors Are Agents: A Large-Scale Study of Human–Agent Collaboration in Pull Requests",
                    "url": "https://consensus.app/papers/details/be085b70b769565abf699a14428b62d1/?utm_source=claude_desktop",
                    "authors": "A. Njoku et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which two error types dominated?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-87",
            "claim": "Class- and repository-level generation fails mostly through logic errors and dependency errors such as undefined variables and missing members: 56.2 and 38.0 percent of 500 annotated class-level failures",
            "grade": "moderate",
            "boundary": "Five frontier models in 2026 in [111], and CodeGPT, CodeT5 and CodeLlama on 671 repositories in 2024 in [114]",
            "role": "key",
            "sources": [
                {
                    "n": 111,
                    "title": "ClassEval-Pro: A Cross-Domain Benchmark for Class-Level Code Generation",
                    "url": "https://consensus.app/papers/details/512c9ee7731e5c8189717fa3e21d427a/?utm_source=claude_desktop",
                    "authors": "Ye-Heng Chen et al.",
                    "year": 2026
                },
                {
                    "n": 114,
                    "title": "Teaching Code LLMs to Use Autocompletion Tools in Repository-Level Code Generation",
                    "url": "https://consensus.app/papers/details/8423baea01f75fbc80ec340dacf4246b/?utm_source=claude_desktop",
                    "authors": "Chong Wang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which version earned the most trust?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-20",
            "claim": "A natural-language explanation does not make AI output easier to judge: it gave no overall accuracy benefit, and a poor explanation raised confidence while it lowered accuracy",
            "grade": "moderate",
            "boundary": "Assertions in [29], 2026. In [30], 34 participants trusted fully explained AI reviews most without agreeing with them most. [31] reviews 35 studies on explanations and automation bias",
            "role": "key",
            "sources": [
                {
                    "n": 29,
                    "title": "Programmers Are Poor and Overconfident Judges of LLM-Generated Assertions",
                    "url": "https://consensus.app/papers/details/18591069ad8055949e678e74b6d7f4d1/?utm_source=claude_desktop",
                    "authors": "Zhanna Kaufman et al.",
                    "year": 2026
                },
                {
                    "n": 30,
                    "title": "Evaluating the Impact of Explainable AI on Trust in AI-Assisted Code Review",
                    "url": "https://consensus.app/papers/details/c257fb0af1e952e484a9e2e73a637871/?utm_source=claude_desktop",
                    "authors": "Zhen-Han Gao et al.",
                    "year": 2026
                },
                {
                    "n": 31,
                    "title": "Exploring automation bias in human–AI collaboration: a review and implications for explainable AI",
                    "url": "https://consensus.app/papers/details/c15457f004325789909055df8acbdd9d/?utm_source=claude_desktop",
                    "authors": "Giuseppe Romeo et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-43",
            "claim": "An AI explanation of generated code helps a reviewer judge whether it is correct",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Explanations gave no accuracy benefit, poor ones raised confidence, and full explanations raised trust without raising agreement",
            "role": "distractor",
            "sources": [
                {
                    "n": 29,
                    "title": "Programmers Are Poor and Overconfident Judges of LLM-Generated Assertions",
                    "url": "https://consensus.app/papers/details/18591069ad8055949e678e74b6d7f4d1/?utm_source=claude_desktop",
                    "authors": "Zhanna Kaufman et al.",
                    "year": 2026
                },
                {
                    "n": 30,
                    "title": "Evaluating the Impact of Explainable AI on Trust in AI-Assisted Code Review",
                    "url": "https://consensus.app/papers/details/c257fb0af1e952e484a9e2e73a637871/?utm_source=claude_desktop",
                    "authors": "Zhen-Han Gao et al.",
                    "year": 2026
                },
                {
                    "n": 31,
                    "title": "Exploring automation bias in human–AI collaboration: a review and implications for explainable AI",
                    "url": "https://consensus.app/papers/details/c15457f004325789909055df8acbdd9d/?utm_source=claude_desktop",
                    "authors": "Giuseppe Romeo et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which weakness does this most likely show?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-111",
            "claim": "Generated code commonly omits input validation and error handling: 35.2 percent of outputs were less robust than human code, over 90 percent of those for a missing conditional check, and exception handling was often incomplete, wrong or a catch-all",
            "grade": "strong",
            "boundary": "Four code models on CoderEval in 2025 in [149], 86,726 failing samples from seven models in four languages in 2026 in [150], and 3,079 Java tasks in 2023 in [151]. The outcome is robustness, not a vulnerability count",
            "role": "key",
            "sources": [
                {
                    "n": 149,
                    "title": "Enhancing the Robustness of LLM-Generated Code: Empirical Study and Framework",
                    "url": "https://consensus.app/papers/details/5a4a6bd64f425f46ba0629d94fadb77d/?utm_source=claude_desktop",
                    "authors": "Zi-Ke Li et al.",
                    "year": 2025
                },
                {
                    "n": 150,
                    "title": "Unreliable in Practice? A Comprehensive Study of Errors in LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/20808ec705fe5755986a1673be2c8cc7/?utm_source=claude_desktop",
                    "authors": "Rodrigo Pato Nogueira et al.",
                    "year": 2026
                },
                {
                    "n": 151,
                    "title": "From Misuse to Mastery: Enhancing Code Generation with Knowledge-Driven AI Chaining",
                    "url": "https://consensus.app/papers/details/7b72b53c9cb751e598e41f8b6f49a257/?utm_source=claude_desktop",
                    "authors": "Xiaoxue Ren et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which wrong suggestion is likelier to be accepted?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-17",
            "claim": "Higher code complexity raises the rate at which reviewers accept incorrect suggested revisions",
            "grade": "moderate",
            "boundary": "A between-subjects experiment with 385 participants in 2026 in [27]. A systematic review of 40 studies in [28] ties automation bias to verification complexity outside software L3: no study returned a moderator by reviewer experience. The 385-participant experiment did not vary it, so the finding holds across its sample only.",
            "role": "key",
            "sources": [
                {
                    "n": 27,
                    "title": "The Effect of Complexity and Provenance on Code Review Decisions: Evidence from a Controlled Experiment",
                    "url": "https://consensus.app/papers/details/de38bd7fac6b503da30eb6185c0d7d95/?utm_source=claude_desktop",
                    "authors": "Neha Singh et al.",
                    "year": 2026
                },
                {
                    "n": 28,
                    "title": "Automation bias and verification complexity: a systematic review",
                    "url": "https://consensus.app/papers/details/b0aec7525d9b564d8dbbd0a9dd206fd9/?utm_source=claude_desktop",
                    "authors": "D. Lyell et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "Who caught the AI's errors more reliably?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-38",
            "claim": "Reviewers who are skeptical of AI catch its errors more reliably, and requiring a correction for each flagged error made people accept more incorrect suggestions",
            "grade": "moderate",
            "boundary": "2,784 participants on an annotation task, not code, 2025. It speaks to who reviews and how the review is set up",
            "role": "key",
            "sources": [
                {
                    "n": 63,
                    "title": "Bias in the Loop: How Humans Evaluate AI-Generated Suggestions",
                    "url": "https://consensus.app/papers/details/30ea9cdb30c05a549f230f5b3b8cd97b/?utm_source=claude_desktop",
                    "authors": "Jacob Beck et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Who is likelier to catch the AI's mistakes?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-38",
            "claim": "Reviewers who are skeptical of AI catch its errors more reliably, and requiring a correction for each flagged error made people accept more incorrect suggestions",
            "grade": "moderate",
            "boundary": "2,784 participants on an annotation task, not code, 2025. It speaks to who reviews and how the review is set up",
            "role": "key",
            "sources": [
                {
                    "n": 63,
                    "title": "Bias in the Loop: How Humans Evaluate AI-Generated Suggestions",
                    "url": "https://consensus.app/papers/details/30ea9cdb30c05a549f230f5b3b8cd97b/?utm_source=claude_desktop",
                    "authors": "Jacob Beck et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Who left most of those reviews?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-32",
            "claim": "Most AI-generated pull requests receive no human review, and the reviews they do receive are dominated by AI agents",
            "grade": "moderate",
            "boundary": "Three analyses in [49], [50] and [51], all on the AIDev dataset of 2024-25 agents, so not independent samples. [50] finds 75.8 percent without a recorded human review L3: [80] confirms the pattern on AIDev with code ownership added, and [81] saw automated review overtake human review in one enterprise.",
            "role": "key",
            "sources": [
                {
                    "n": 49,
                    "title": "These Aren't the Reviews You're Looking For How Humans Review AI-Generated Pull Requests",
                    "url": "https://consensus.app/papers/details/49dceaa4b73b5cbd85c0c8f4478cfb23/?utm_source=claude_desktop",
                    "authors": "Kacper Duma et al.",
                    "year": 2026
                },
                {
                    "n": 50,
                    "title": "AI Coding Agents on GitHub: Repository Popularity as a Hidden Confounder in the Acceptance of 2.4 Million Agent-Authored Pull Requests",
                    "url": "https://consensus.app/papers/details/ffed8d03dcb153088b542c02483da239/?utm_source=claude_desktop",
                    "authors": "Perseus Bhavnagri",
                    "year": 2026
                },
                {
                    "n": 51,
                    "title": "Coding Agents in the Wild: Failure Modes and Rejection Patterns of AI-Generated Pull Requests",
                    "url": "https://consensus.app/papers/details/51f4b4122313536d83592f207d004050/?utm_source=claude_desktop",
                    "authors": "M. Hindi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Who most often writes that fix?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-101",
            "claim": "Merged agent code needs corrective fixes more often than human code: verified follow-up fixes at 1.62 times the odds, and modestly higher corrective modification rates",
            "grade": "moderate",
            "boundary": "6,774 merged agent pull requests in [134], 182 repositories in [135] and over 200,000 code units in [136], 2025 agents. [136] finds agent code modified less overall, so the effect is in corrective work, and small",
            "role": "key",
            "sources": [
                {
                    "n": 134,
                    "title": "Who Finishes the Job? A Study of Follow-Up Fixes and Commit Authorship on AI Coding Agent Pull Requests",
                    "url": "https://consensus.app/papers/details/aec66124752d55c69f356cfd678d5807/?utm_source=claude_desktop",
                    "authors": "Wannita Takerngsaksiri et al.",
                    "year": 2026
                },
                {
                    "n": 135,
                    "title": "Do These Violent Delights Have Violent Ends? Measuring the Post-Merge Fate of Agentic Code",
                    "url": "https://consensus.app/papers/details/1cb432be23e352fa8522f59fa1a1774a/?utm_source=claude_desktop",
                    "authors": "Chun Xia et al.",
                    "year": 2026
                },
                {
                    "n": 136,
                    "title": "Will It Survive? Deciphering the Fate of AI-Generated Code in Open Source",
                    "url": "https://consensus.app/papers/details/0ce3eb086bd25709bafc8a2ff479bf99/?utm_source=claude_desktop",
                    "authors": "Musfiqur Rahman et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Who mostly reviews those pull requests?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-32",
            "claim": "Most AI-generated pull requests receive no human review, and the reviews they do receive are dominated by AI agents",
            "grade": "moderate",
            "boundary": "Three analyses in [49], [50] and [51], all on the AIDev dataset of 2024-25 agents, so not independent samples. [50] finds 75.8 percent without a recorded human review L3: [80] confirms the pattern on AIDev with code ownership added, and [81] saw automated review overtake human review in one enterprise.",
            "role": "key",
            "sources": [
                {
                    "n": 49,
                    "title": "These Aren't the Reviews You're Looking For How Humans Review AI-Generated Pull Requests",
                    "url": "https://consensus.app/papers/details/49dceaa4b73b5cbd85c0c8f4478cfb23/?utm_source=claude_desktop",
                    "authors": "Kacper Duma et al.",
                    "year": 2026
                },
                {
                    "n": 50,
                    "title": "AI Coding Agents on GitHub: Repository Popularity as a Hidden Confounder in the Acceptance of 2.4 Million Agent-Authored Pull Requests",
                    "url": "https://consensus.app/papers/details/ffed8d03dcb153088b542c02483da239/?utm_source=claude_desktop",
                    "authors": "Perseus Bhavnagri",
                    "year": 2026
                },
                {
                    "n": 51,
                    "title": "Coding Agents in the Wild: Failure Modes and Rejection Patterns of AI-Generated Pull Requests",
                    "url": "https://consensus.app/papers/details/51f4b4122313536d83592f207d004050/?utm_source=claude_desktop",
                    "authors": "M. Hindi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Whose pull requests are larger?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-57",
            "claim": "AI-assisted pull requests from less experienced developers are larger, draw 4.52 times more review comments, are accepted 31 percent less often and stay open 5.16 times longer than those from experienced developers",
            "grade": "moderate",
            "boundary": "22,953 pull requests from 1,719 AIDev contributors, 2025 agents, one study",
            "role": "key",
            "sources": [
                {
                    "n": 78,
                    "title": "Novice Developers Produce Larger Review Overhead for Project Maintainers while Vibe Coding",
                    "url": "https://consensus.app/papers/details/8a50e905c9d9570e892aff0f0866d4aa/?utm_source=claude_desktop",
                    "authors": "Syed Ammar Asdaque et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Why are the passing tests weak evidence here?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-02",
            "claim": "LLMs hallucinate in code: they invent objects, APIs and facts that conflict with the project or the real library, and this is an error class of its own beside logic errors",
            "grade": "strong",
            "boundary": "A thematic taxonomy across several 2023-24 models in [3], 6,701 annotated API misuses on StarCoder-7B, Qwen2.5-Coder-7B and Copilot (2024-25) in [5], and the hallucinated-object pattern in [1]",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Bugs in large language models generated code: an empirical study",
                    "url": "https://consensus.app/papers/details/24b7261ba90a5e2db5576a1d1b601fb7/?utm_source=claude_desktop",
                    "authors": "Florian Tambon et al.",
                    "year": 2024
                },
                {
                    "n": 3,
                    "title": "Beyond Functional Correctness: Exploring Hallucinations in LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/8aee4e1a3b9858628b43b096418e7e3b/?utm_source=claude_desktop",
                    "authors": "Fang Liu et al.",
                    "year": 2024
                },
                {
                    "n": 5,
                    "title": "Identifying and Mitigating API Misuse in Large Language Models",
                    "url": "https://consensus.app/papers/details/3dab90de093d55ee8cc1b78fa355406f/?utm_source=claude_desktop",
                    "authors": "Terry Yue Zhuo et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Why does description style matter?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-117",
            "claim": "How an agent writes its pull request description is associated with how reviewers engage, how fast they respond and whether the pull request merges",
            "grade": "moderate",
            "boundary": "AIDev pull requests from five 2025 agents in [157], and the description-to-diff inconsistency study in [126]",
            "role": "key",
            "sources": [
                {
                    "n": 126,
                    "title": "Analyzing Message-Code Inconsistency in AI Coding Agent-Authored Pull Requests",
                    "url": "https://consensus.app/papers/details/2e0f5c13aa0a52f389a7d329c85e0a2e/?utm_source=claude_desktop",
                    "authors": "Jing-Zhi Gong et al.",
                    "year": 2026
                },
                {
                    "n": 157,
                    "title": "How AI Coding Agents Communicate: A Study of Pull Request Characteristics and Human Review Responses",
                    "url": "https://consensus.app/papers/details/811ca00aeb735ffb92674ce93355fcad/?utm_source=claude_desktop",
                    "authors": "Kanetaka Watanabe et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Why is green CI weak evidence here?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-09",
            "claim": "Tests that an LLM writes for faulty code inherit the fault, so the code and its tests agree on the wrong behavior",
            "grade": "strong",
            "boundary": "Fault detection fell from 25 to 14 percent when tests followed faulty code in agentic workflows in [15]. Real-world bug detection fell 47 percent across 11 models in [16]. Five techniques and Claude Code produced incorrect or incomplete suites in [14], 2025-26",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "Correct According to Whom? Auditing What LLM-Generated Tests Actually Check",
                    "url": "https://consensus.app/papers/details/da1d9ace89bc57f4b151aa90f2dee731/?utm_source=claude_desktop",
                    "authors": "Sarah Dagger",
                    "year": 2026
                },
                {
                    "n": 15,
                    "title": "On the risk of coding before testing: An empirical study on LLM-based test generation workflow",
                    "url": "https://consensus.app/papers/details/cb7075d56dc05da3817041e998e75762/?utm_source=claude_desktop",
                    "authors": "Michael Konstantinou et al.",
                    "year": 2026
                },
                {
                    "n": 16,
                    "title": "Measuring the Influence of Incorrect Code on Test Generation",
                    "url": "https://consensus.app/papers/details/b9177535ccdc500689b6f55c05cb2ca8/?utm_source=claude_desktop",
                    "authors": "Dong Huang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Why is that a weak measure of usefulness?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-98",
            "claim": "Whether developers act on a review bot's comment reflects workflow pressure as much as the comment's quality, so resolution rates are a noisy measure of usefulness",
            "grade": "moderate",
            "boundary": "2,604 labelled bot comments at Beko in 2026, with LLM judges agreeing with the labels only 0.44 to 0.62 of the time, one study and a director interview",
            "role": "key",
            "sources": [
                {
                    "n": 131,
                    "title": "Understanding the Limits of Automated Evaluation for Code Review Bots in Practice",
                    "url": "https://consensus.app/papers/details/77addf2abf2d56b48c8b5c02f3492c5c/?utm_source=claude_desktop",
                    "authors": "Veli Karakaya et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Why is that target a weak quality gate?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-67",
            "claim": "LLM-generated unit tests reach high coverage with much lower mutation scores: about 80 percent coverage against about 35 percent mutation score, and one suite at 100 percent coverage killed 4 percent of mutants",
            "grade": "moderate",
            "boundary": "Several 2024-26 models in [95], [96] and [97]. The gap narrows with mutation feedback. `software_testing-50` grades the same gap for pre-LLM generators",
            "role": "key",
            "sources": [
                {
                    "n": 95,
                    "title": "Mutation-Guided Unit Test Generation With a Large Language Model",
                    "url": "https://consensus.app/papers/details/1294c8851429553fa813ae4994584a5f/?utm_source=claude_desktop",
                    "authors": "Guan-Cheng Wang et al.",
                    "year": 2025
                },
                {
                    "n": 96,
                    "title": "Beyond Coverage: Automatic Test Suite Augmentation for Enhanced Effectiveness using Large Language Models",
                    "url": "https://consensus.app/papers/details/d7e0e78332165c81ab894f666de58c18/?utm_source=claude_desktop",
                    "authors": "Ze-Yu Lu et al.",
                    "year": 2026
                },
                {
                    "n": 97,
                    "title": "GEM: A Framework for Strengthening LLM-Generated Unit Tests Using Mutation Feedback",
                    "url": "https://consensus.app/papers/details/ad306410f72e52458dcff5c7aad26749/?utm_source=claude_desktop",
                    "authors": "Arda Celik et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-68",
            "claim": "High coverage from AI-generated tests shows that the code is well tested",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. The studies name coverage as the metric the field over-weights, then measure suites with high coverage and low mutation scores. Serves Verification & Tests",
            "role": "distractor",
            "sources": [
                {
                    "n": 95,
                    "title": "Mutation-Guided Unit Test Generation With a Large Language Model",
                    "url": "https://consensus.app/papers/details/1294c8851429553fa813ae4994584a5f/?utm_source=claude_desktop",
                    "authors": "Guan-Cheng Wang et al.",
                    "year": 2025
                },
                {
                    "n": 96,
                    "title": "Beyond Coverage: Automatic Test Suite Augmentation for Enhanced Effectiveness using Large Language Models",
                    "url": "https://consensus.app/papers/details/d7e0e78332165c81ab894f666de58c18/?utm_source=claude_desktop",
                    "authors": "Ze-Yu Lu et al.",
                    "year": 2026
                },
                {
                    "n": 97,
                    "title": "GEM: A Framework for Strengthening LLM-Generated Unit Tests Using Mutation Feedback",
                    "url": "https://consensus.app/papers/details/ad306410f72e52458dcff5c7aad26749/?utm_source=claude_desktop",
                    "authors": "Arda Celik et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Why is the green result weak evidence?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-09",
            "claim": "Tests that an LLM writes for faulty code inherit the fault, so the code and its tests agree on the wrong behavior",
            "grade": "strong",
            "boundary": "Fault detection fell from 25 to 14 percent when tests followed faulty code in agentic workflows in [15]. Real-world bug detection fell 47 percent across 11 models in [16]. Five techniques and Claude Code produced incorrect or incomplete suites in [14], 2025-26",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "Correct According to Whom? Auditing What LLM-Generated Tests Actually Check",
                    "url": "https://consensus.app/papers/details/da1d9ace89bc57f4b151aa90f2dee731/?utm_source=claude_desktop",
                    "authors": "Sarah Dagger",
                    "year": 2026
                },
                {
                    "n": 15,
                    "title": "On the risk of coding before testing: An empirical study on LLM-based test generation workflow",
                    "url": "https://consensus.app/papers/details/cb7075d56dc05da3817041e998e75762/?utm_source=claude_desktop",
                    "authors": "Michael Konstantinou et al.",
                    "year": 2026
                },
                {
                    "n": 16,
                    "title": "Measuring the Influence of Incorrect Code on Test Generation",
                    "url": "https://consensus.app/papers/details/b9177535ccdc500689b6f55c05cb2ca8/?utm_source=claude_desktop",
                    "authors": "Dong Huang et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-39",
            "claim": "If AI-generated code passes its tests, it is correct",
            "grade": "folklore",
            "boundary": "Searched for and contradicted. Benchmark tests miss wrong code at scale, property tests fail solutions that unit tests pass, and tests written from faulty code agree with the fault",
            "role": "distractor",
            "sources": [
                {
                    "n": 11,
                    "title": "Is Your Code Generated by ChatGPT Really Correct? Rigorous Evaluation of Large Language Models for Code Generation",
                    "url": "https://consensus.app/papers/details/4010d665ed72563797a40ab2a89696c0/?utm_source=claude_desktop",
                    "authors": "Jiawei Liu et al.",
                    "year": 2023
                },
                {
                    "n": 13,
                    "title": "From Prompts to Properties: Rethinking LLM Code Generation with Property-Based Testing",
                    "url": "https://consensus.app/papers/details/718920c6b39e5d04993803805f09b3e0/?utm_source=claude_desktop",
                    "authors": "Dibyendu Brinto Bose",
                    "year": 2025
                },
                {
                    "n": 14,
                    "title": "Correct According to Whom? Auditing What LLM-Generated Tests Actually Check",
                    "url": "https://consensus.app/papers/details/da1d9ace89bc57f4b151aa90f2dee731/?utm_source=claude_desktop",
                    "authors": "Sarah Dagger",
                    "year": 2026
                },
                {
                    "n": 15,
                    "title": "On the risk of coding before testing: An empirical study on LLM-based test generation workflow",
                    "url": "https://consensus.app/papers/details/cb7075d56dc05da3817041e998e75762/?utm_source=claude_desktop",
                    "authors": "Michael Konstantinou et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Why were most unadopted AI suggestions dropped?": [
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-29",
            "claim": "Suggestions from AI reviewers are adopted at a significantly lower rate than human reviewers' suggestions, over half of the unadopted ones are incorrect or fixed another way, and adopted ones add more complexity and size",
            "grade": "moderate",
            "boundary": "278,790 review conversations across 300 projects in [46]. Incorrect suggestions are also the leading reason that agent comments stay unresolved in [43], 2025 agents",
            "role": "key",
            "sources": [
                {
                    "n": 43,
                    "title": "\"Go Home Copilot, You're Drunk\": Understanding Developer Responses to Agent-Generated Code Review Comments",
                    "url": "https://consensus.app/papers/details/72a6dedc3c345f2cbf86171257a5460a/?utm_source=claude_desktop",
                    "authors": "Shamse Tasnim Cynthia et al.",
                    "year": 2026
                },
                {
                    "n": 46,
                    "title": "Human-AI Synergy in Agentic Code Review",
                    "url": "https://consensus.app/papers/details/72bec0f3dd0d5b31ad37bbebb81739ee/?utm_source=claude_desktop",
                    "authors": "Su-Zhen Zhong et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "ai_code_review",
            "claimId": "ai_code_review-46",
            "claim": "Code review agents can handle most pull requests without human involvement",
            "grade": "folklore",
            "boundary": "An industry claim of 80 percent, quoted in [48] and contradicted there by a 23-point lower merge rate and low-signal feedback. [46] finds AI suggestions adopted less and wrong more often than human ones",
            "role": "distractor",
            "sources": [
                {
                    "n": 46,
                    "title": "Human-AI Synergy in Agentic Code Review",
                    "url": "https://consensus.app/papers/details/72bec0f3dd0d5b31ad37bbebb81739ee/?utm_source=claude_desktop",
                    "authors": "Su-Zhen Zhong et al.",
                    "year": 2026
                },
                {
                    "n": 48,
                    "title": "From Industry Claims to Empirical Reality: An Empirical Study of Code Review Agents in Pull Requests",
                    "url": "https://consensus.app/papers/details/266cd832fc69555683dfb09fc87e42d3/?utm_source=claude_desktop",
                    "authors": "Kowshik Chowdhury et al.",
                    "year": 2026
                }
            ]
        }
    ],
};
