// GENERATED FILE - DO NOT EDIT.
// Produced by domain/scripts/generate-citations.mjs from docs/research/practice/.
// To change a claim, a grade or a source, edit the ledger and regenerate:
//     npm run generate:citations
// Area: vibe_coding

import type { PracticeCitation } from '../practice-citations.js';

export const citations: Readonly<Record<string, PracticeCitation[]>> = {
    "About how far behind the humans was GPT-4o?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-35",
            "claim": "Even with deployment abstracted away, an LLM built and deployed working code for 71.47 percent of real prompts from non-technical users, against 88.99 percent for humans",
            "grade": "moderate",
            "boundary": "One 2025 study with GPT-4o on a function-as-a-service platform. An existing LLM app platform reached 14.55 percent on the same prompts",
            "role": "key",
            "sources": [
                {
                    "n": 32,
                    "title": "LLM4FaaS: No-Code Application Development using LLMs and FaaS",
                    "url": "https://consensus.app/papers/details/ce8cdfdc82b851378b339011375d796f/?utm_source=claude_desktop",
                    "authors": "Minghe Wang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "About what share did it solve first time?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-90",
            "claim": "On small, well-specified exercises, a person who rewords the request or gives feedback recovers most first-attempt failures: Copilot solved about half of 166 CS1 problems first time and 60 percent of the rest after natural-language changes, and ChatGPT went from 75.5 to 97.3 percent of 184 bioinformatics exercises within seven attempts",
            "grade": "moderate",
            "boundary": "Codex-based Copilot in 2022 and ChatGPT in 2023, with the researchers, not novices, writing the feedback. Bounds the folklore `-26`: the gain holds for small exercises, not for whole apps or complex web tasks (`-25`)",
            "role": "key",
            "sources": [
                {
                    "n": 112,
                    "title": "Conversing with Copilot: Exploring Prompt Engineering for Solving CS1 Problems Using Natural Language",
                    "url": "https://consensus.app/papers/details/bf41633b79075a9db98028d97f152bde/?utm_source=claude_desktop",
                    "authors": "Paul Denny et al.",
                    "year": 2022
                },
                {
                    "n": 113,
                    "title": "Evaluating a large language model's ability to solve programming exercises from an introductory bioinformatics course",
                    "url": "https://consensus.app/papers/details/7d25030ee65d5c30b0bc1ea0db068f2a/?utm_source=claude_desktop",
                    "authors": "Stephen R. Piccolo et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Across how many experiments did that pattern appear?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-29",
            "claim": "Human-led instruction beats AI-led instruction in vibe coding: AI-provided instructions often collapsed performance, and hybrids did best when humans gave the instructions and the AI evaluated",
            "grade": "moderate",
            "boundary": "20 experiments with 737 participants, 2026. Models not named in the abstract",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "Why Human Guidance Matters in Collaborative Vibe Coding",
                    "url": "https://consensus.app/papers/details/f7c0f092b8285251879b219ac919dc8b/?utm_source=claude_desktop",
                    "authors": "Haoyu Hu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Besides review, which time plan for the developers fits the work that the agent will most likely deliver?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-17",
            "claim": "Implementing a feature in an existing repository from a pure natural-language request is hard: the best agent and model pairing succeeded on 29.94 percent of tasks",
            "grade": "moderate",
            "boundary": "FeatBench, two agent frameworks with four leading models of 2025, with pass-to-pass tests guarding against regressions",
            "role": "key",
            "sources": [
                {
                    "n": 15,
                    "title": "FeatBench: Evaluating Coding Agents on Feature Implementation for Vibe Coding",
                    "url": "https://consensus.app/papers/details/c71080e4ca49567ab301358e8d69fad8/?utm_source=claude_desktop",
                    "authors": "Haoru Chen et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Besides the code, what did the analysts check?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-72",
            "claim": "People checking an AI-generated data analysis check the data as much as the code: they compare results with values they already know and inspect intermediate tables, and experienced analysts plan their checks systematically",
            "grade": "moderate",
            "boundary": "A 2024 qualitative study of 22 analysts with Code Interpreter output of 2023, and a 2024 formative study of 8 users of ChatGPT data analysis. Small qualitative samples",
            "role": "key",
            "sources": [
                {
                    "n": 70,
                    "title": "How Do Analysts Understand and Verify AI-Assisted Data Analyses?",
                    "url": "https://consensus.app/papers/details/f3df739ec09057f58dd79464de7dd8df/?utm_source=claude_desktop",
                    "authors": "Ken Gu et al.",
                    "year": 2023
                },
                {
                    "n": 68,
                    "title": "WaitGPT: Monitoring and Steering Conversational LLM Agent in Data Analysis with On-the-Fly Code Visualization",
                    "url": "https://consensus.app/papers/details/643565c558af5c2b9faac3494983c313/?utm_source=claude_desktop",
                    "authors": "Liwenhan Xie et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "For which app do you plan more work for the team before production?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-52",
            "claim": "Taking vibe-coded software toward production moves the effort from writing code to stating and auditing constraints the generator leaves out, such as tenant isolation, background processing and integration",
            "grade": "moderate",
            "boundary": "A 2026 experience report from one full-stack team on two systems, and the 2025 product team interviews. Small samples, and access control as a vulnerability belongs to `security`",
            "role": "key",
            "sources": [
                {
                    "n": 45,
                    "title": "Context Before Code: An Experience Report on Vibe Coding in Practice",
                    "url": "https://consensus.app/papers/details/e3aaea2584f953e59631d857b4c4d751/?utm_source=claude_desktop",
                    "authors": "Md Nasir Uddin Shuvo et al.",
                    "year": 2026
                },
                {
                    "n": 44,
                    "title": "Vibe Coding in Product Teams: Reconfiguring AI-Assisted Workflows, Prototyping, and Collaboration",
                    "url": "https://consensus.app/papers/details/6d214776eb2f5e12bfb853b2c1a5a47f/?utm_source=claude_desktop",
                    "authors": "Jie Li et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "For which failed request does the trial best support a reworded second attempt?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-90",
            "claim": "On small, well-specified exercises, a person who rewords the request or gives feedback recovers most first-attempt failures: Copilot solved about half of 166 CS1 problems first time and 60 percent of the rest after natural-language changes, and ChatGPT went from 75.5 to 97.3 percent of 184 bioinformatics exercises within seven attempts",
            "grade": "moderate",
            "boundary": "Codex-based Copilot in 2022 and ChatGPT in 2023, with the researchers, not novices, writing the feedback. Bounds the folklore `-26`: the gain holds for small exercises, not for whole apps or complex web tasks (`-25`)",
            "role": "key",
            "sources": [
                {
                    "n": 112,
                    "title": "Conversing with Copilot: Exploring Prompt Engineering for Solving CS1 Problems Using Natural Language",
                    "url": "https://consensus.app/papers/details/bf41633b79075a9db98028d97f152bde/?utm_source=claude_desktop",
                    "authors": "Paul Denny et al.",
                    "year": 2022
                },
                {
                    "n": 113,
                    "title": "Evaluating a large language model's ability to solve programming exercises from an introductory bioinformatics course",
                    "url": "https://consensus.app/papers/details/7d25030ee65d5c30b0bc1ea0db068f2a/?utm_source=claude_desktop",
                    "authors": "Stephen R. Piccolo et al.",
                    "year": 2023
                }
            ]
        },
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-26",
            "claim": "When the AI is stuck, re-prompting until it works will get there",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: repeated prompts often restate an earlier intent, regeneration is experienced as rolling the dice, unhelpful responses drive abandonment, and models degrade when they extend their own code. 2024 to 2026",
            "role": "distractor",
            "sources": [
                {
                    "n": 1,
                    "title": "Building Software by Rolling the Dice: A Qualitative Study of Vibe Coding",
                    "url": "https://consensus.app/papers/details/aad4dd3f2067533d93212a1f064e7f86/?utm_source=claude_desktop",
                    "authors": "Yi-Hung Chou et al.",
                    "year": 2025
                },
                {
                    "n": 28,
                    "title": "\"Should I Give Up Now?\" Investigating LLM Pitfalls in Software Engineering",
                    "url": "https://consensus.app/papers/details/dad08bb768795753ac27d8ee13ddb109/?utm_source=claude_desktop",
                    "authors": "Jiessie Tie et al.",
                    "year": 2024
                },
                {
                    "n": 14,
                    "title": "ViBench: A Benchmark on Vibe Coding",
                    "url": "https://consensus.app/papers/details/4a04e957c78c590fa70438e5f521660f/?utm_source=claude_desktop",
                    "authors": "P. Zhong et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "For which fault does the helper most need to ask the student a question?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-82",
            "claim": "Novices who ask an AI for debugging help mostly send short requests with little context: many debugging queries gave no description of the problem or the intended behavior, and ChatGPT users wrote brief zero-shot prompts and rarely refined them",
            "grade": "moderate",
            "boundary": "More than 2,500 queries from 52 students to an LLM teaching assistant over a 2023 semester, GPT-3.5 era, and a 2025 lab study of 20 introductory students with ChatGPT. Students on course tasks, not builders of whole apps",
            "role": "key",
            "sources": [
                {
                    "n": 98,
                    "title": "Patterns of Student Help-Seeking When Using a Large Language Model-Powered Programming Assistant",
                    "url": "https://consensus.app/papers/details/800c3bd08370555a9b77ad822afb541f/?utm_source=claude_desktop",
                    "authors": "Brad Sheese et al.",
                    "year": 2023
                },
                {
                    "n": 99,
                    "title": "Outcomes, Perceptions, and Interaction Strategies of Novice Programmers Studying with ChatGPT",
                    "url": "https://consensus.app/papers/details/f06a52424bda5915ad8c5d3aec31e5e1/?utm_source=claude_desktop",
                    "authors": "Jacob Penney et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "For which of the four projects do the published studies give the least support?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-09",
            "claim": "The evidence for vibe coding is strongest for prototypes and user-interface work and weakest for production, data-intensive and safety-critical use, where maintainability evidence remains limited",
            "grade": "moderate",
            "boundary": "A multivocal review of 28 peer-reviewed and 19 grey sources to October 2025, and a 2026 mixed-methods study of 85 surveyed users and 39 interviews. Describes where evidence exists, not a measured failure rate",
            "role": "key",
            "sources": [
                {
                    "n": 12,
                    "title": "Vibe Coding in Software Development: A Multivocal Literature Review",
                    "url": "https://consensus.app/papers/details/772ef77321155db0a9f76a22319e4ac5/?utm_source=claude_desktop",
                    "authors": "Shahbaz Siddeeq et al.",
                    "year": 2026
                },
                {
                    "n": 17,
                    "title": "From Throw-Away to Takeaway: How GenAI and Vibe Coding Accelerate Prototyping Across Technical Skill Levels",
                    "url": "https://consensus.app/papers/details/d61fd0859c28525f9aa4ebd266222457/?utm_source=claude_desktop",
                    "authors": "Charlotte Kobiella et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "For which of the four tasks do you request other evidence, because the published studies cover it least?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-09",
            "claim": "The evidence for vibe coding is strongest for prototypes and user-interface work and weakest for production, data-intensive and safety-critical use, where maintainability evidence remains limited",
            "grade": "moderate",
            "boundary": "A multivocal review of 28 peer-reviewed and 19 grey sources to October 2025, and a 2026 mixed-methods study of 85 surveyed users and 39 interviews. Describes where evidence exists, not a measured failure rate",
            "role": "key",
            "sources": [
                {
                    "n": 12,
                    "title": "Vibe Coding in Software Development: A Multivocal Literature Review",
                    "url": "https://consensus.app/papers/details/772ef77321155db0a9f76a22319e4ac5/?utm_source=claude_desktop",
                    "authors": "Shahbaz Siddeeq et al.",
                    "year": 2026
                },
                {
                    "n": 17,
                    "title": "From Throw-Away to Takeaway: How GenAI and Vibe Coding Accelerate Prototyping Across Technical Skill Levels",
                    "url": "https://consensus.app/papers/details/d61fd0859c28525f9aa4ebd266222457/?utm_source=claude_desktop",
                    "authors": "Charlotte Kobiella et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "For which possible problem do you reserve the most time in the two weeks?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-44",
            "claim": "Agents asked to build a website tend to generate the frontend only, and fancy visual effects mask missing data processing and storage",
            "grade": "moderate",
            "boundary": "FullStack-Bench with frontend, backend and database tests, 2026, and six app builder platforms in 2026. Models of 2026",
            "role": "key",
            "sources": [
                {
                    "n": 41,
                    "title": "FullStack-Agent: Enhancing Agentic Full-Stack Web Coding via Development-Oriented Testing and Repository Back-Translation",
                    "url": "https://consensus.app/papers/details/2e87a7752c1d51e4945b0707cb6b8b31/?utm_source=claude_desktop",
                    "authors": "Zi-Mu Lu et al.",
                    "year": 2026
                },
                {
                    "n": 11,
                    "title": "SWE-WebDevBench: Evaluating Coding Agent Application Platforms as Virtual Software Agencies",
                    "url": "https://consensus.app/papers/details/35cdab80e1cc59319da599551403d2d2/?utm_source=claude_desktop",
                    "authors": "Siddhant Saxena et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "For which project does this test say the least about how it will work in daily use?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-37",
            "claim": "Generated projects pass basic functionality and fail on system design, the data layer and resource management",
            "grade": "moderate",
            "boundary": "ProjDevBench with six agents in 2026, and the 2026 backend constraint study naming data-layer defects the leading root cause",
            "role": "key",
            "sources": [
                {
                    "n": 24,
                    "title": "ProjDevBench: Benchmarking AI Coding Agents on End-to-End Project Development",
                    "url": "https://consensus.app/papers/details/fdc535bca5e45ff0bb25077c6bf6aaf9/?utm_source=claude_desktop",
                    "authors": "Peng-Rui Lu et al.",
                    "year": 2026
                },
                {
                    "n": 25,
                    "title": "Constraint Decay: The Fragility of LLM Agents in Backend Code Generation",
                    "url": "https://consensus.app/papers/details/3fc44ce403e255d69c38aba9dd9aee20/?utm_source=claude_desktop",
                    "authors": "Francesco Dente et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "For which state of the other 18 workflows do you plan the two weeks?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-13",
            "claim": "Building a whole working application from a specification remains unreliable for frontier models: the best of 16 reached 61.8 percent of held-out workflows, Claude Opus 4.6 built a fully correct app first time in 46 percent of tasks, and project-level acceptance ran from 27.38 to 55 percent",
            "grade": "strong",
            "boundary": "Four independent 2026 benchmarks: Vibe Code Bench with 16 frontier models, ViBench with Opus 4.6 and GPT-5.2 leading, ProjDevBench with six agents, and RepoZero",
            "role": "key",
            "sources": [
                {
                    "n": 13,
                    "title": "Vibe Code Bench: Evaluating AI Models on End-to-End Web Application Development",
                    "url": "https://consensus.app/papers/details/3a5167cbba275188ab1f07f6421ce910/?utm_source=claude_desktop",
                    "authors": "H. Tran et al.",
                    "year": 2026
                },
                {
                    "n": 14,
                    "title": "ViBench: A Benchmark on Vibe Coding",
                    "url": "https://consensus.app/papers/details/4a04e957c78c590fa70438e5f521660f/?utm_source=claude_desktop",
                    "authors": "P. Zhong et al.",
                    "year": 2026
                },
                {
                    "n": 24,
                    "title": "ProjDevBench: Benchmarking AI Coding Agents on End-to-End Project Development",
                    "url": "https://consensus.app/papers/details/fdc535bca5e45ff0bb25077c6bf6aaf9/?utm_source=claude_desktop",
                    "authors": "Peng-Rui Lu et al.",
                    "year": 2026
                },
                {
                    "n": 26,
                    "title": "RepoZero: Can LLMs Generate a Code Repository from Scratch?",
                    "url": "https://consensus.app/papers/details/17c1d5bf96785e89b4df9fbdc74da0e1/?utm_source=claude_desktop",
                    "authors": "Zhao-Xi Zhang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "For which wish does the teacher most need a technical person?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-10",
            "claim": "Non-technical users can build high-fidelity throw-away prototypes by vibe coding, but deployment and long-term maintenance stay dependent on technical expertise",
            "grade": "moderate",
            "boundary": "A 2026 survey of 85 users with 39 interviews, a 2025 hackathon, and a 2026 first-person account from a health educator. Cloud development environments of 2025 to 2026",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "From Throw-Away to Takeaway: How GenAI and Vibe Coding Accelerate Prototyping Across Technical Skill Levels",
                    "url": "https://consensus.app/papers/details/d61fd0859c28525f9aa4ebd266222457/?utm_source=claude_desktop",
                    "authors": "Charlotte Kobiella et al.",
                    "year": 2026
                },
                {
                    "n": 8,
                    "title": "\"Can you feel the vibes?\": An exploration of novice programmer engagement with vibe coding",
                    "url": "https://consensus.app/papers/details/baba1c37f6d85104ab0638e53b81e480/?utm_source=claude_desktop",
                    "authors": "Kiev Gama et al.",
                    "year": 2025
                },
                {
                    "n": 23,
                    "title": "When end users can build: AI-assisted application development and the new accountability gap in digital health",
                    "url": "https://consensus.app/papers/details/34f30ad83a065b71be43d16148760387/?utm_source=claude_desktop",
                    "authors": "Bo Xie",
                    "year": 2026
                }
            ]
        }
    ],
    "For which work do you reserve most of this week?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-41",
            "claim": "Building a working website from scratch failed most functional tests for the leading 2025 pairings: the best agent and model passed 27.8 percent of test cases, and Claude 3.7 Sonnet solved 25.1 percent of sequential project tasks first time",
            "grade": "moderate",
            "boundary": "WebGen-Bench with Bolt.diy on DeepSeek-R1, and Web-Bench with 50 projects of 20 tasks each, both 2025. `-13` holds the 2026 frontier rates",
            "role": "key",
            "sources": [
                {
                    "n": 37,
                    "title": "WebGen-Bench: Evaluating LLMs on Generating Interactive and Functional Websites from Scratch",
                    "url": "https://consensus.app/papers/details/a2fbf35f70a65cb78bda1d81b4a3498c/?utm_source=claude_desktop",
                    "authors": "Zi-Mu Lu et al.",
                    "year": 2025
                },
                {
                    "n": 38,
                    "title": "Web-Bench: A LLM Code Benchmark Based on Web Standards and Frameworks",
                    "url": "https://consensus.app/papers/details/6016510a9c6f5304905a328ba1cb296b/?utm_source=claude_desktop",
                    "authors": "Kai Xu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How did editing directly affect their next attempt?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-61",
            "claim": "Learners who meet a runnable bug in generated code tend to edit the code directly and succeed more often next attempt, while a wrong program caused by the prompt leads them to refine the prompt",
            "grade": "moderate",
            "boundary": "2,636 sessions from 917 introductory students in a 2026 prompt-centered course with injected bugs. Models not named",
            "role": "key",
            "sources": [
                {
                    "n": 54,
                    "title": "When AI Is Wrong on Purpose: How Students Respond to Buggy GenAI Code",
                    "url": "https://consensus.app/papers/details/34820a39cddd538381316e7fc5518377/?utm_source=claude_desktop",
                    "authors": "K. Riegel et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did most of them describe what they built?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-08",
            "claim": "Vibe coders themselves mostly judge the result fast but flawed: motivated by speed, they report reliability and maintainability concerns about what they built",
            "grade": "moderate",
            "boundary": "Practitioner accounts from 2025 in a grey literature review, and a multivocal review of 47 sources to October 2025. Self-report, not measurement",
            "role": "key",
            "sources": [
                {
                    "n": 3,
                    "title": "Vibe Coding in Practice: Motivations, Challenges, and a Future Outlook – a Grey Literature Review",
                    "url": "https://consensus.app/papers/details/25d1309b513b50aa90096f0d39d217ed/?utm_source=claude_desktop",
                    "authors": "Ahmed Fawzy et al.",
                    "year": 2025
                },
                {
                    "n": 12,
                    "title": "Vibe Coding in Software Development: A Multivocal Literature Review",
                    "url": "https://consensus.app/papers/details/772ef77321155db0a9f76a22319e4ac5/?utm_source=claude_desktop",
                    "authors": "Shahbaz Siddeeq et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How did the Chinese requests change first-try success?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-69",
            "claim": "Writing the request in a language other than English costs accuracy, and the cost shrinks with current commercial models: Chinese instructions cut pass@1 by at least 13 percent across nine code models, while GPT-5, Gemini 2.5 Pro and DeepSeek V3.2 showed only a slight English advantage",
            "grade": "moderate",
            "boundary": "Function-level benchmarks: nine code models in 2024, three reasoning models on HumanEval-XL in 2026, and a 2026 Verilog benchmark where open-source models lost up to 23.9 percent and commercial models stayed near parity. A 2024 study found non-native English speaking students could solve problems by prompting in their own language but struggled to name programming terms",
            "role": "key",
            "sources": [
                {
                    "n": 84,
                    "title": "Exploring Multi-Lingual Bias of Large Code Models in Code Generation",
                    "url": "https://consensus.app/papers/details/c2d1caf41e8657689cf10de6c5afc97b/?utm_source=claude_desktop",
                    "authors": "Chao-Zheng Wang et al.",
                    "year": 2024
                },
                {
                    "n": 85,
                    "title": "English or Spanish Prompts: Effect of Language Prompt on LLM Code Generation Quality",
                    "url": "https://consensus.app/papers/details/7a7109f3733c5399a5663852d49327cf/?utm_source=claude_desktop",
                    "authors": "Jose Antonio Mora-Monge et al.",
                    "year": 2026
                },
                {
                    "n": 86,
                    "title": "Understanding and Mitigating Multilingual Bias in LLM-Driven Verilog Code Generation via Hard-Example In-Context Learning",
                    "url": "https://consensus.app/papers/details/ab1e35ba74935f71b6788bb0a5c5ce75/?utm_source=claude_desktop",
                    "authors": "Guang Yang",
                    "year": 2026
                },
                {
                    "n": 87,
                    "title": "Breaking the Programming Language Barrier: Multilingual Prompting to Empower Non-Native English Learners",
                    "url": "https://consensus.app/papers/details/75800c72394d59369a78612447fa9869/?utm_source=claude_desktop",
                    "authors": "J. Prather et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How do you answer the manager about the button?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-88",
            "claim": "When a generated program is wrong, novices add detail to the request instead of starting over or reading the code: beginners kept extending a failing prompt even when a fresh one would have worked better, and students whose prompts failed clarified their intent instead of tracing the code or the failing tests",
            "grade": "moderate",
            "boundary": "120 beginning coders with a code model of 2023, whose prompting did not improve during the study, and more than 900 CS1 students with GPT-4o mini in 2026. `-61` holds the choice between editing and re-prompting by bug source",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "How Beginning Programmers and Code LLMs (Mis)read Each Other",
                    "url": "https://consensus.app/papers/details/a9c70cabee965d588b487af42c2b6b65/?utm_source=claude_desktop",
                    "authors": "S. Nguyen et al.",
                    "year": 2024
                },
                {
                    "n": 108,
                    "title": "Understanding Student Perceptions, Mistakes, and Debugging Approaches when Solving Natural Language Programming Tasks",
                    "url": "https://consensus.app/papers/details/6dc5b18b8caf5840b21076403f948d05/?utm_source=claude_desktop",
                    "authors": "K. Riegel et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How do you answer the proposal of your colleague about the two checks?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-21",
            "claim": "People who cannot program cannot reliably verify AI-generated code: business users warned that the AI errs still missed critical flaws, many needing no technical knowledge, and step-by-step reformatting helped only partly",
            "grade": "moderate",
            "boundary": "A 2025 survey study of marketing and sales professionals, with consistent results for beginners judging generated code and editing prompts in 2024 and 2025",
            "role": "key",
            "sources": [
                {
                    "n": 20,
                    "title": "Non-programmers Assessing AI-Generated Code: A Case Study of Business Users Analyzing Data",
                    "url": "https://consensus.app/papers/details/c6df620bacce5373b04ae98724bee5df/?utm_source=claude_desktop",
                    "authors": "Yuvraj Virk et al.",
                    "year": 2025
                },
                {
                    "n": 18,
                    "title": "``I Would Have Written My Code Differently': Beginners Struggle to Understand LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/5a84eb0eab1c5a3baf17cc92adcae33b/?utm_source=claude_desktop",
                    "authors": "Yangtian Zi et al.",
                    "year": 2025
                },
                {
                    "n": 19,
                    "title": "How Beginning Programmers and Code LLMs (Mis)read Each Other",
                    "url": "https://consensus.app/papers/details/a9c70cabee965d588b487af42c2b6b65/?utm_source=claude_desktop",
                    "authors": "S. Nguyen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How do you divide the two jobs to get the closest match to the picture?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-29",
            "claim": "Human-led instruction beats AI-led instruction in vibe coding: AI-provided instructions often collapsed performance, and hybrids did best when humans gave the instructions and the AI evaluated",
            "grade": "moderate",
            "boundary": "20 experiments with 737 participants, 2026. Models not named in the abstract",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "Why Human Guidance Matters in Collaborative Vibe Coding",
                    "url": "https://consensus.app/papers/details/f7c0f092b8285251879b219ac919dc8b/?utm_source=claude_desktop",
                    "authors": "Haoyu Hu et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-30",
            "claim": "An AI can direct a vibe coding build as well as a person can",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by a 20-experiment controlled framework in 2026, where AI-led instruction often ended in performance collapse",
            "role": "distractor",
            "sources": [
                {
                    "n": 10,
                    "title": "Why Human Guidance Matters in Collaborative Vibe Coding",
                    "url": "https://consensus.app/papers/details/f7c0f092b8285251879b219ac919dc8b/?utm_source=claude_desktop",
                    "authors": "Haoyu Hu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How do you explain these edits to the teacher?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-24",
            "claim": "Builders move from prompting to manual editing as tasks get harder, and most of those edits are short last-mile repairs, often a single line",
            "grade": "moderate",
            "boundary": "13,305 interactions from 355 introductory students in 2025, and a 2025 framework analysis naming the decision of when to edit by hand as a core vibe coding skill",
            "role": "key",
            "sources": [
                {
                    "n": 27,
                    "title": "Interleaving Natural Language Prompting with Code Editing for Solving Programming Tasks with Generative AI Models",
                    "url": "https://consensus.app/papers/details/2ff41de42cac5be2bb749a7750fa8cbf/?utm_source=claude_desktop",
                    "authors": "Victor-Alexandru Pădurean et al.",
                    "year": 2025
                },
                {
                    "n": 2,
                    "title": "Vibe coding: programming through conversation with artificial intelligence",
                    "url": "https://consensus.app/papers/details/cfcc0e2049045418a3d16e9ae06a7317/?utm_source=claude_desktop",
                    "authors": "Advait Sarkar et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How do you judge the claim about the two lost trials?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-81",
            "claim": "A model's general coding rank does not carry over to specialized frameworks: top general-domain models did not consistently lead across 12 application domains, and the best coding agent, Claude Code, reached 34.2 percent on domain-specific project tasks",
            "grade": "moderate",
            "boundary": "DomainCodeBench with ten LLMs, published 2024 to 2026, and KOCO-BENCH in 2026 with Gemini 2.5 Pro among the models. Complements `-64`, which holds the general-benchmark belief",
            "role": "key",
            "sources": [
                {
                    "n": 94,
                    "title": "Top General Performance = Top Domain Performance? DomainCodeBench: A Multi-domain Code Generation Benchmark",
                    "url": "https://consensus.app/papers/details/767b114f192b524dab690a9eb8610e0c/?utm_source=claude_desktop",
                    "authors": "De-Wu Zheng et al.",
                    "year": 2024
                },
                {
                    "n": 95,
                    "title": "KOCO-BENCH: Can Large Language Models Leverage Domain Knowledge in Software Development?",
                    "url": "https://consensus.app/papers/details/7cccb619b737518b87eb9e17f21434ae/?utm_source=claude_desktop",
                    "authors": "Xue Jiang et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-64",
            "claim": "A model that leads the coding benchmarks will build a working app from a prompt",
            "grade": "folklore",
            "boundary": "Searched for and contradicted, Whole-App Generation: model cards treat a few coding benchmark scores as broad capability, yet in 2025 and 2026 GPT-5.4 solved 25 percent of long-horizon evolution tasks against 72.8 percent for GPT-5.2 on SWE-Bench Verified, open-weight models competitive on SWE-bench failed end-to-end apps, and no model passed 45 percent functional score on application-level generation",
            "role": "distractor",
            "sources": [
                {
                    "n": 64,
                    "title": "Don't Claim Benchmark-Oriented Optimization Improves General Coding Capability -- Diverse Evaluation Is Required",
                    "url": "https://consensus.app/papers/details/de088767574e56dca616aff904a0b6c1/?utm_source=claude_desktop",
                    "authors": "Egor Shibaev et al.",
                    "year": 2026
                },
                {
                    "n": 65,
                    "title": "SWE-EVO: Benchmarking Coding Agents in Long-Horizon Software Evolution Scenarios",
                    "url": "https://consensus.app/papers/details/92c126e510075c859dbc2069ced642f4/?utm_source=claude_desktop",
                    "authors": "Minh-Tin Thai et al.",
                    "year": 2025
                },
                {
                    "n": 14,
                    "title": "ViBench: A Benchmark on Vibe Coding",
                    "url": "https://consensus.app/papers/details/4a04e957c78c590fa70438e5f521660f/?utm_source=claude_desktop",
                    "authors": "P. Zhong et al.",
                    "year": 2026
                },
                {
                    "n": 40,
                    "title": "Toward Functional and Non-Functional Evaluation of Application-Level Code Generation",
                    "url": "https://consensus.app/papers/details/4035b46f5abf54c88c87240a3625f21a/?utm_source=claude_desktop",
                    "authors": "Ru-Wei Pan et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How do you judge the expectation of the teacher?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-84",
            "claim": "General AI familiarity does not predict success with LLM tools, but knowing how the models work does: knowledge of AI technology predicted prompt quality where overall AI literacy did not, and the students who best understood the models used them most deliberately and scored highest",
            "grade": "moderate",
            "boundary": "Three small studies: 45 students with ChatGPT on non-coding tasks in 2024, 36 non-major students analyzing data with an LLM in 2025, and a 2026 randomized pilot of 33 master's students in data analytics, a preprint. `prompting-134` holds prompt skill predicting output quality",
            "role": "key",
            "sources": [
                {
                    "n": 101,
                    "title": "AI literacy and its implications for prompt engineering strategies",
                    "url": "https://consensus.app/papers/details/84d3b4d4233e5e00b2a8e03421c0aa05/?utm_source=claude_desktop",
                    "authors": "Nils Knoth et al.",
                    "year": 2024
                },
                {
                    "n": 83,
                    "title": "Not Everyone Wins with LLMs: Behavioral Patterns and Pedagogical Implications in AI-assisted Data Analysis",
                    "url": "https://consensus.app/papers/details/8386ae7cd0745801b1ecb6acc597b559/?utm_source=claude_desktop",
                    "authors": "Qianou Ma et al.",
                    "year": 2025
                },
                {
                    "n": 102,
                    "title": "AI literacy over tool design: a mixed-methods study of scaffolded versus unrestricted generative AI in programming education",
                    "url": "https://consensus.app/papers/details/5c26b14c15525aa8bcba6563b40fa237/?utm_source=claude_desktop",
                    "authors": "Sepinoud Azimi",
                    "year": 2026
                }
            ]
        }
    ],
    "How do you judge the forecast of your colleague for the cheaper model?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-62",
            "claim": "The model tier decides much of a whole-app outcome: across 13 frontier models in 2026, whole-repository pass@1 ran from 11.7 to 67.7 percent, and in 2025 paid models built 11 to 14 of 16 requested functions where free ones built 0 to 4",
            "grade": "moderate",
            "boundary": "E2E-SWE with 13 models in 2026, ViBench in 2026 where no open-weight model passed 12 percent first time, and a 2025 non-technical prompting study with Gemini Pro and GPT-5",
            "role": "key",
            "sources": [
                {
                    "n": 63,
                    "title": "E2E-SWE: Benchmarking LLMs on Building Working Codebases from Scratch",
                    "url": "https://consensus.app/papers/details/2a308ca639705fd986f4eee52ba2c44f/?utm_source=claude_desktop",
                    "authors": "Hantian Ding et al.",
                    "year": 2026
                },
                {
                    "n": 14,
                    "title": "ViBench: A Benchmark on Vibe Coding",
                    "url": "https://consensus.app/papers/details/4a04e957c78c590fa70438e5f521660f/?utm_source=claude_desktop",
                    "authors": "P. Zhong et al.",
                    "year": 2026
                },
                {
                    "n": 56,
                    "title": "Using Natural Language Prompts With AI Models for Low-Cost Assistive Software Design: Exploratory Comparative Evaluation",
                    "url": "https://consensus.app/papers/details/bdcfa580ae935c37baf65a1b56d84751/?utm_source=claude_desktop",
                    "authors": "F. Bañuls-Lapuerta et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How do you judge the forecast of your colleague for the interactive parts?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-96",
            "claim": "Turning a screenshot or mockup into a web page fails mostly on the visual elements themselves, and interaction fails more than layout: models omit, distort and misplace elements, and generate interactive behavior worse than the static page",
            "grade": "moderate",
            "boundary": "Design2Code, 484 real web pages with GPT-4V, GPT-4o, Gemini and Claude models of 2024, where judges found GPT-4V pages fit to replace the original in 49 percent of cases. A 2024 study of GPT-4o element omission, distortion and misarrangement. Interaction2Code, 127 pages and 374 interactions in 2025. FullFront, the whole front-end workflow in 2025",
            "role": "key",
            "sources": [
                {
                    "n": 122,
                    "title": "Design2Code: Benchmarking Multimodal Code Generation for Automated Front-End Engineering",
                    "url": "https://consensus.app/papers/details/79079355427d5500aef608a22ac85acc/?utm_source=claude_desktop",
                    "authors": "Chenglei Si et al.",
                    "year": 2024
                },
                {
                    "n": 123,
                    "title": "Automatically Generating UI Code from Screenshot: A Divide-and-Conquer-Based Approach",
                    "url": "https://consensus.app/papers/details/ddddbf864cb55a76b95d39356f1a51a4/?utm_source=claude_desktop",
                    "authors": "Yuxuan Wan et al.",
                    "year": 2024
                },
                {
                    "n": 124,
                    "title": "Interaction2Code: Benchmarking MLLM-based Interactive Webpage Code Generation from Interactive Prototyping",
                    "url": "https://consensus.app/papers/details/1c154525b4f952a0a35ffee0f7ecf6b4/?utm_source=claude_desktop",
                    "authors": "Jingyu Xiao et al.",
                    "year": 2024
                },
                {
                    "n": 125,
                    "title": "FullFront: Benchmarking MLLMs Across the Full Front-End Engineering Workflow",
                    "url": "https://consensus.app/papers/details/6a777680ebaf50efbad3c3ce53cc1425/?utm_source=claude_desktop",
                    "authors": "Hao-Yu Sun et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How do you judge the plan to choose the app model by price?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-43",
            "claim": "Near-saturated function-level scores do not carry over to whole applications: no model of 16 exceeded a 45 percent functional score on application-level generation",
            "grade": "moderate",
            "boundary": "RAL-Bench with 16 frontier models in 2026, zero-shot, and Web-Bench in 2025 against a HumanEval Pass@1 of 99.4 percent",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "Toward Functional and Non-Functional Evaluation of Application-Level Code Generation",
                    "url": "https://consensus.app/papers/details/4035b46f5abf54c88c87240a3625f21a/?utm_source=claude_desktop",
                    "authors": "Ru-Wei Pan et al.",
                    "year": 2026
                },
                {
                    "n": 38,
                    "title": "Web-Bench: A LLM Code Benchmark Based on Web Standards and Frameworks",
                    "url": "https://consensus.app/papers/details/6016510a9c6f5304905a328ba1cb296b/?utm_source=claude_desktop",
                    "authors": "Kai Xu et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-64",
            "claim": "A model that leads the coding benchmarks will build a working app from a prompt",
            "grade": "folklore",
            "boundary": "Searched for and contradicted, Whole-App Generation: model cards treat a few coding benchmark scores as broad capability, yet in 2025 and 2026 GPT-5.4 solved 25 percent of long-horizon evolution tasks against 72.8 percent for GPT-5.2 on SWE-Bench Verified, open-weight models competitive on SWE-bench failed end-to-end apps, and no model passed 45 percent functional score on application-level generation",
            "role": "distractor",
            "sources": [
                {
                    "n": 64,
                    "title": "Don't Claim Benchmark-Oriented Optimization Improves General Coding Capability -- Diverse Evaluation Is Required",
                    "url": "https://consensus.app/papers/details/de088767574e56dca616aff904a0b6c1/?utm_source=claude_desktop",
                    "authors": "Egor Shibaev et al.",
                    "year": 2026
                },
                {
                    "n": 65,
                    "title": "SWE-EVO: Benchmarking Coding Agents in Long-Horizon Software Evolution Scenarios",
                    "url": "https://consensus.app/papers/details/92c126e510075c859dbc2069ced642f4/?utm_source=claude_desktop",
                    "authors": "Minh-Tin Thai et al.",
                    "year": 2025
                },
                {
                    "n": 14,
                    "title": "ViBench: A Benchmark on Vibe Coding",
                    "url": "https://consensus.app/papers/details/4a04e957c78c590fa70438e5f521660f/?utm_source=claude_desktop",
                    "authors": "P. Zhong et al.",
                    "year": 2026
                },
                {
                    "n": 40,
                    "title": "Toward Functional and Non-Functional Evaluation of Application-Level Code Generation",
                    "url": "https://consensus.app/papers/details/4035b46f5abf54c88c87240a3625f21a/?utm_source=claude_desktop",
                    "authors": "Ru-Wei Pan et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How do you judge the plan to close the gap between the teams?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-94",
            "claim": "In teams that build with generative AI, how the team works decides the result more than technical expertise or access to AI: hackathon success depended on team structure and communication, not computational expertise, and strong teamwork beat AI access in team experiments",
            "grade": "moderate",
            "boundary": "A four-week student hackathon in 2025, a 2026 multi-institution study with team experiments of 47 students, and ten design teams of 40 students in 2026, where the technically stronger teams used AI for technical support. Models mostly not named. Teams, not solo builders",
            "role": "key",
            "sources": [
                {
                    "n": 118,
                    "title": "The role of generative AI in collaborative problem-solving of authentic challenges",
                    "url": "https://consensus.app/papers/details/f33e3b63f9ea542090a9c3c3dfff4b79/?utm_source=claude_desktop",
                    "authors": "Nancy W. Y. Law et al.",
                    "year": 2025
                },
                {
                    "n": 119,
                    "title": "Managing generative AI as organizational change: evidence from a multi-institutional study in education",
                    "url": "https://consensus.app/papers/details/8c0957b838785706ab3a73178f138152/?utm_source=claude_desktop",
                    "authors": "Tilia Stingl de Vasconcelos Guedes et al.",
                    "year": 2026
                },
                {
                    "n": 120,
                    "title": "Triadic Human–AI Collaboration in Technical Implementation for Creative Design: Cognitive Load, Team Workload, and Performance Analysis",
                    "url": "https://consensus.app/papers/details/a30b248306fa5eb5b32ccda92a075f4b/?utm_source=claude_desktop",
                    "authors": "Qian-Hui Wei et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How do you judge the reason that the teacher gives?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-87",
            "claim": "Beginners cannot reliably describe in words a program that they could write: 120 beginning coders struggled to write and edit working prompts for problems at their own skill level, and the most common failure of more than 900 CS1 students was leaving out key details",
            "grade": "moderate",
            "boundary": "A 2024 controlled study with a code model of 2023 on 48 problems, and a 2026 course with GPT-4o mini. Programming students, not non-programmers, whose vocabulary barrier is `-38`",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "How Beginning Programmers and Code LLMs (Mis)read Each Other",
                    "url": "https://consensus.app/papers/details/a9c70cabee965d588b487af42c2b6b65/?utm_source=claude_desktop",
                    "authors": "S. Nguyen et al.",
                    "year": 2024
                },
                {
                    "n": 108,
                    "title": "Understanding Student Perceptions, Mistakes, and Debugging Approaches when Solving Natural Language Programming Tasks",
                    "url": "https://consensus.app/papers/details/6dc5b18b8caf5840b21076403f948d05/?utm_source=claude_desktop",
                    "authors": "K. Riegel et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How do you judge this loop for the goal of the lab?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-74",
            "claim": "Generated code that runs can still be scientifically wrong: LAMMPS input scripts from eight LLMs passed the parser 91 percent of the time, yet only 1 of 80 scripts for the most complex prompt was fully correct",
            "grade": "moderate",
            "boundary": "One 2026 molecular dynamics evaluation of eight state-of-the-art models, a 2025 benchmark of open-source LLMs writing scientific analysis code that found frequent failures and misleading results, and a 2026 chart study in which many failures showed only after rendering. Domain-specific scientific code",
            "role": "key",
            "sources": [
                {
                    "n": 77,
                    "title": "Evaluating LLM-generated code for domain-specific languages: molecular dynamics with LAMMPS",
                    "url": "https://consensus.app/papers/details/3de8fe41aa605c18acfb634ec3724470/?utm_source=claude_desktop",
                    "authors": "Ethan W. Holbrook et al.",
                    "year": 2026
                },
                {
                    "n": 78,
                    "title": "Toward Automated and Trustworthy Scientific Analysis and Visualization with LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/95ee7fe6177159c3824afb8dc30e0db8/?utm_source=claude_desktop",
                    "authors": "Apu Kumar Chakroborti et al.",
                    "year": 2025
                },
                {
                    "n": 79,
                    "title": "Generating Statistical Charts with Validation-Driven LLM Workflows",
                    "url": "https://consensus.app/papers/details/ed746e3eca2852f181d7c61b2dfe5886/?utm_source=claude_desktop",
                    "authors": "Pavlin G. Poličar et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How do you read the 14 of 20 as an estimate for the framework of your company?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-42",
            "claim": "Generated backends fail more in less popular or convention-heavy frameworks than in minimal ones",
            "grade": "moderate",
            "boundary": "BaxBench, 392 backend tasks in 2025 with OpenAI o1 best at 62 percent correct, and the 2026 constraint study in eight frameworks. BaxBench's exploit rates belong to `security`",
            "role": "key",
            "sources": [
                {
                    "n": 39,
                    "title": "BaxBench: Can LLMs Generate Correct and Secure Backends?",
                    "url": "https://consensus.app/papers/details/046eb2c4cf59547aacae99126b39b877/?utm_source=claude_desktop",
                    "authors": "Mark Vero et al.",
                    "year": 2025
                },
                {
                    "n": 25,
                    "title": "Constraint Decay: The Fragility of LLM Agents in Backend Code Generation",
                    "url": "https://consensus.app/papers/details/3fc44ce403e255d69c38aba9dd9aee20/?utm_source=claude_desktop",
                    "authors": "Francesco Dente et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How does the planned 80 percent most likely compare with the real pass rate?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-16",
            "claim": "Extending a stable reference codebase is easier for a model than building the same application from zero",
            "grade": "moderate",
            "boundary": "The same 2026 ViBench study as `-15`",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "ViBench: A Benchmark on Vibe Coding",
                    "url": "https://consensus.app/papers/details/4a04e957c78c590fa70438e5f521660f/?utm_source=claude_desktop",
                    "authors": "P. Zhong et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How does the repair request of the advanced student most likely differ from the other request?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-02",
            "claim": "Non-coders, novices and professional developers perceive the quality of vibe-coded software similarly, but their capacity to evaluate, debug and verify it differs with experience",
            "grade": "moderate",
            "boundary": "A 2026 survey of 162 vibe coders, and a 2025 think-aloud study in which advanced students gave far more codebase context than introductory students on Replit",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "From Prompting to Verification: How Experience Shapes Vibe Coding Practices",
                    "url": "https://consensus.app/papers/details/1944aa7fef815a65a0fd1ae510ba7d84/?utm_source=claude_desktop",
                    "authors": "Ahmed Fawzy et al.",
                    "year": 2026
                },
                {
                    "n": 6,
                    "title": "Exploring Student-AI Interactions in Vibe Coding",
                    "url": "https://consensus.app/papers/details/1a7812dc8619577b979db9a616691042/?utm_source=claude_desktop",
                    "authors": "Francis Geng et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How does the second doctor find wrong doses that these 78 tests accept?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-19",
            "claim": "The most consequential defects in deployed AI-built tools are silent: plausible but incomplete or incorrect outputs, not crashes",
            "grade": "moderate",
            "boundary": "Two 2026 single-case reports. A clinician-built app passed all 78 automated cases and scored 92 on usability, yet independent review corrected 17 expected results and found a privacy breach. A research catalog built with a coding agent failed silently. Models not named",
            "role": "key",
            "sources": [
                {
                    "n": 21,
                    "title": "Clinician-led, AI-assisted clinical software development: multi-domain verification of a deployed ePROM application.",
                    "url": "https://consensus.app/papers/details/901e5c8cd2215893a3bb439aa5059b3e/?utm_source=claude_desktop",
                    "authors": "A. Munuera et al.",
                    "year": 2026
                },
                {
                    "n": 22,
                    "title": "Building a research-software catalog with a coding agent: from hackathon prototype to public deployment",
                    "url": "https://consensus.app/papers/details/72f2cef22cdd579b86c41d34852cee6f/?utm_source=claude_desktop",
                    "authors": "Kazuyoshi Yoshimi et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-20",
            "claim": "If the users like the app and its tests pass, the app is correct",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: high usability scores and a fully passing automated suite coexisted with wrong clinical results, accessibility failures and a broken privacy claim, and the worst agent-built failures produced plausible outputs. 2026 case reports",
            "role": "distractor",
            "sources": [
                {
                    "n": 21,
                    "title": "Clinician-led, AI-assisted clinical software development: multi-domain verification of a deployed ePROM application.",
                    "url": "https://consensus.app/papers/details/901e5c8cd2215893a3bb439aa5059b3e/?utm_source=claude_desktop",
                    "authors": "A. Munuera et al.",
                    "year": 2026
                },
                {
                    "n": 22,
                    "title": "Building a research-software catalog with a coding agent: from hackathon prototype to public deployment",
                    "url": "https://consensus.app/papers/details/72f2cef22cdd579b86c41d34852cee6f/?utm_source=claude_desktop",
                    "authors": "Kazuyoshi Yoshimi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How good are the three quick repairs as a reason for this promise?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-23",
            "claim": "Fixing a vibe-coded app by prompting alone is a roll of the dice, and debugging pulls the builder back into programming concepts and manual practice",
            "grade": "moderate",
            "boundary": "A 2025 grounded-theory study, a 2025 framework analysis of 8 hours of sessions, and a 2025 case of a non-programmer building a 3D simulator with Cursor. Models not named",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Building Software by Rolling the Dice: A Qualitative Study of Vibe Coding",
                    "url": "https://consensus.app/papers/details/aad4dd3f2067533d93212a1f064e7f86/?utm_source=claude_desktop",
                    "authors": "Yi-Hung Chou et al.",
                    "year": 2025
                },
                {
                    "n": 2,
                    "title": "Vibe coding: programming through conversation with artificial intelligence",
                    "url": "https://consensus.app/papers/details/cfcc0e2049045418a3d16e9ae06a7317/?utm_source=claude_desktop",
                    "authors": "Advait Sarkar et al.",
                    "year": 2025
                },
                {
                    "n": 4,
                    "title": "Vibe Coding in Practice: Building a Driving Simulator Without Expert Programming Skills",
                    "url": "https://consensus.app/papers/details/df7bdee7ec015e42b4d1f7eda00bcb97/?utm_source=claude_desktop",
                    "authors": "Margarida Fortes-Ferreira et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-59",
            "claim": "Each round of asking the AI to find and fix bugs leaves the code better than before",
            "grade": "folklore",
            "boundary": "Searched for and contradicted, Iteration & Repair: fixes are applied by builders without comprehension and checks delegated to the AI in 2025 accounts, while blind iterative fixing in 2026 damaged correct code and cycled, and revision without failure detail rarely repaired",
            "role": "distractor",
            "sources": [
                {
                    "n": 3,
                    "title": "Vibe Coding in Practice: Motivations, Challenges, and a Future Outlook – a Grey Literature Review",
                    "url": "https://consensus.app/papers/details/25d1309b513b50aa90096f0d39d217ed/?utm_source=claude_desktop",
                    "authors": "Ahmed Fawzy et al.",
                    "year": 2025
                },
                {
                    "n": 58,
                    "title": "If It's Not Buggy, Don't Fix It: On the Dynamics of Iterative Bug-fixing with LLMs",
                    "url": "https://consensus.app/papers/details/5b7074f9b50d5e36b59d8abb4a13152f/?utm_source=claude_desktop",
                    "authors": "Xietao Wang-Lin et al.",
                    "year": 2026
                },
                {
                    "n": 59,
                    "title": "Inducing Code Change in LLM Self-Debugging: Effects on Program Repair",
                    "url": "https://consensus.app/papers/details/c93dbee03a875d88a5b895f125b81374/?utm_source=claude_desktop",
                    "authors": "Jindae Kim",
                    "year": 2026
                }
            ]
        }
    ],
    "How many models exceeded a 45 percent functional score?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-43",
            "claim": "Near-saturated function-level scores do not carry over to whole applications: no model of 16 exceeded a 45 percent functional score on application-level generation",
            "grade": "moderate",
            "boundary": "RAL-Bench with 16 frontier models in 2026, zero-shot, and Web-Bench in 2025 against a HumanEval Pass@1 of 99.4 percent",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "Toward Functional and Non-Functional Evaluation of Application-Level Code Generation",
                    "url": "https://consensus.app/papers/details/4035b46f5abf54c88c87240a3625f21a/?utm_source=claude_desktop",
                    "authors": "Ru-Wei Pan et al.",
                    "year": 2026
                },
                {
                    "n": 38,
                    "title": "Web-Bench: A LLM Code Benchmark Based on Web Standards and Frameworks",
                    "url": "https://consensus.app/papers/details/6016510a9c6f5304905a328ba1cb296b/?utm_source=claude_desktop",
                    "authors": "Kai Xu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How much shorter do you expect a session to become?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-07",
            "claim": "Much of a vibe coding session is waiting and repetition: builders spent over 20 percent of session time waiting for the model, and for some participants nearly 40 percent of prompts repeated an earlier intent",
            "grade": "moderate",
            "boundary": "One 2025 grounded-theory study of 7 live-streamed sessions and 254 prompts. Small sample, and the tools are those streamers chose in 2025",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Building Software by Rolling the Dice: A Qualitative Study of Vibe Coding",
                    "url": "https://consensus.app/papers/details/aad4dd3f2067533d93212a1f064e7f86/?utm_source=claude_desktop",
                    "authors": "Yi-Hung Chou et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How much time do you plan for the repairs of the second class, compared with the first?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-27",
            "claim": "An LLM's plain-language explanation of an error makes novices feel the error is clearer without making them fix it faster: GPT-4 explanations beat compiler messages in 1 of 6 tasks",
            "grade": "moderate",
            "boundary": "A 2024 within-subjects study of 106 students with GPT-4, and a 2026 crowdsourced study of 103 participants in which perceived gains did not reach objective debugging performance",
            "role": "key",
            "sources": [
                {
                    "n": 30,
                    "title": "Not the Silver Bullet: LLM-enhanced Programming Error Messages are Ineffective in Practice",
                    "url": "https://consensus.app/papers/details/f11d7917f8695359b5b87557d5ca6427/?utm_source=claude_desktop",
                    "authors": "Eddie Antonio Santos et al.",
                    "year": 2024
                },
                {
                    "n": 31,
                    "title": "Beyond the Traceback: Using LLMs for Adaptive Explanations of Programming Errors",
                    "url": "https://consensus.app/papers/details/2a1528a32d8059c5bf45ad879e98c35a/?utm_source=claude_desktop",
                    "authors": "Alexandru-Radu Moraru et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-28",
            "claim": "Asking the AI to explain an error in plain language is enough for a novice to fix it",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by two controlled studies, 2024 with GPT-4 and 2026: explanations felt better and did not reliably speed up repair",
            "role": "distractor",
            "sources": [
                {
                    "n": 30,
                    "title": "Not the Silver Bullet: LLM-enhanced Programming Error Messages are Ineffective in Practice",
                    "url": "https://consensus.app/papers/details/f11d7917f8695359b5b87557d5ca6427/?utm_source=claude_desktop",
                    "authors": "Eddie Antonio Santos et al.",
                    "year": 2024
                },
                {
                    "n": 31,
                    "title": "Beyond the Traceback: Using LLMs for Adaptive Explanations of Programming Errors",
                    "url": "https://consensus.app/papers/details/2a1528a32d8059c5bf45ad879e98c35a/?utm_source=claude_desktop",
                    "authors": "Alexandru-Radu Moraru et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How often did they judge the pages fit?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-96",
            "claim": "Turning a screenshot or mockup into a web page fails mostly on the visual elements themselves, and interaction fails more than layout: models omit, distort and misplace elements, and generate interactive behavior worse than the static page",
            "grade": "moderate",
            "boundary": "Design2Code, 484 real web pages with GPT-4V, GPT-4o, Gemini and Claude models of 2024, where judges found GPT-4V pages fit to replace the original in 49 percent of cases. A 2024 study of GPT-4o element omission, distortion and misarrangement. Interaction2Code, 127 pages and 374 interactions in 2025. FullFront, the whole front-end workflow in 2025",
            "role": "key",
            "sources": [
                {
                    "n": 122,
                    "title": "Design2Code: Benchmarking Multimodal Code Generation for Automated Front-End Engineering",
                    "url": "https://consensus.app/papers/details/79079355427d5500aef608a22ac85acc/?utm_source=claude_desktop",
                    "authors": "Chenglei Si et al.",
                    "year": 2024
                },
                {
                    "n": 123,
                    "title": "Automatically Generating UI Code from Screenshot: A Divide-and-Conquer-Based Approach",
                    "url": "https://consensus.app/papers/details/ddddbf864cb55a76b95d39356f1a51a4/?utm_source=claude_desktop",
                    "authors": "Yuxuan Wan et al.",
                    "year": 2024
                },
                {
                    "n": 124,
                    "title": "Interaction2Code: Benchmarking MLLM-based Interactive Webpage Code Generation from Interactive Prototyping",
                    "url": "https://consensus.app/papers/details/1c154525b4f952a0a35ffee0f7ecf6b4/?utm_source=claude_desktop",
                    "authors": "Jingyu Xiao et al.",
                    "year": 2024
                },
                {
                    "n": 125,
                    "title": "FullFront: Benchmarking MLLMs Across the Full Front-End Engineering Workflow",
                    "url": "https://consensus.app/papers/details/6a777680ebaf50efbad3c3ce53cc1425/?utm_source=claude_desktop",
                    "authors": "Hao-Yu Sun et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How often was the best model correct?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-42",
            "claim": "Generated backends fail more in less popular or convention-heavy frameworks than in minimal ones",
            "grade": "moderate",
            "boundary": "BaxBench, 392 backend tasks in 2025 with OpenAI o1 best at 62 percent correct, and the 2026 constraint study in eight frameworks. BaxBench's exploit rates belong to `security`",
            "role": "key",
            "sources": [
                {
                    "n": 39,
                    "title": "BaxBench: Can LLMs Generate Correct and Secure Backends?",
                    "url": "https://consensus.app/papers/details/046eb2c4cf59547aacae99126b39b877/?utm_source=claude_desktop",
                    "authors": "Mark Vero et al.",
                    "year": 2025
                },
                {
                    "n": 25,
                    "title": "Constraint Decay: The Fragility of LLM Agents in Backend Code Generation",
                    "url": "https://consensus.app/papers/details/3fc44ce403e255d69c38aba9dd9aee20/?utm_source=claude_desktop",
                    "authors": "Francesco Dente et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How reliable do you expect the results of the whole model to be, compared with the small sheets?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-99",
            "claim": "Agents that build a whole spreadsheet model from a request fall short of professional modeling standards, and the result degrades once the model chains more than a few calculations",
            "grade": "moderate",
            "boundary": "WorkstreamBench, 18 agents on end-to-end finance spreadsheet tasks in 2026. A 2026 study of GPT models on small problem statements and the Wall task, with inconsistent models. A 2025 evaluation of ChatGPT on spreadsheet modeling assessments",
            "role": "key",
            "sources": [
                {
                    "n": 132,
                    "title": "WorkstreamBench: Evaluating LLM Agents on End-to-End Spreadsheet Tasks in Finance",
                    "url": "https://consensus.app/papers/details/c0a114b7f03d56bc97bfba4301dcfe6c/?utm_source=claude_desktop",
                    "authors": "Thomson Yen et al.",
                    "year": 2026
                },
                {
                    "n": 133,
                    "title": "Spreadsheet Modeling Experiments Using GPTs on Small Problem Statements and the Wall Task",
                    "url": "https://consensus.app/papers/details/3ca4d7db45fc5f3191d9806e2c2ec8c3/?utm_source=claude_desktop",
                    "authors": "Thomas A. Grossman et al.",
                    "year": 2026
                },
                {
                    "n": 134,
                    "title": "ChatGPT's Performance Evaluation in Spreadsheets Modelling to Inform Assessments Redesign",
                    "url": "https://consensus.app/papers/details/bae47a646fab58f3bf31b1e0b4ddc9fa/?utm_source=claude_desktop",
                    "authors": "Michelle Cheong",
                    "year": 2025
                }
            ]
        }
    ],
    "How well did the function-level score carry over?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-43",
            "claim": "Near-saturated function-level scores do not carry over to whole applications: no model of 16 exceeded a 45 percent functional score on application-level generation",
            "grade": "moderate",
            "boundary": "RAL-Bench with 16 frontier models in 2026, zero-shot, and Web-Bench in 2025 against a HumanEval Pass@1 of 99.4 percent",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "Toward Functional and Non-Functional Evaluation of Application-Level Code Generation",
                    "url": "https://consensus.app/papers/details/4035b46f5abf54c88c87240a3625f21a/?utm_source=claude_desktop",
                    "authors": "Ru-Wei Pan et al.",
                    "year": 2026
                },
                {
                    "n": 38,
                    "title": "Web-Bench: A LLM Code Benchmark Based on Web Standards and Frameworks",
                    "url": "https://consensus.app/papers/details/6016510a9c6f5304905a328ba1cb296b/?utm_source=claude_desktop",
                    "authors": "Kai Xu et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-64",
            "claim": "A model that leads the coding benchmarks will build a working app from a prompt",
            "grade": "folklore",
            "boundary": "Searched for and contradicted, Whole-App Generation: model cards treat a few coding benchmark scores as broad capability, yet in 2025 and 2026 GPT-5.4 solved 25 percent of long-horizon evolution tasks against 72.8 percent for GPT-5.2 on SWE-Bench Verified, open-weight models competitive on SWE-bench failed end-to-end apps, and no model passed 45 percent functional score on application-level generation",
            "role": "distractor",
            "sources": [
                {
                    "n": 64,
                    "title": "Don't Claim Benchmark-Oriented Optimization Improves General Coding Capability -- Diverse Evaluation Is Required",
                    "url": "https://consensus.app/papers/details/de088767574e56dca616aff904a0b6c1/?utm_source=claude_desktop",
                    "authors": "Egor Shibaev et al.",
                    "year": 2026
                },
                {
                    "n": 65,
                    "title": "SWE-EVO: Benchmarking Coding Agents in Long-Horizon Software Evolution Scenarios",
                    "url": "https://consensus.app/papers/details/92c126e510075c859dbc2069ced642f4/?utm_source=claude_desktop",
                    "authors": "Minh-Tin Thai et al.",
                    "year": 2025
                },
                {
                    "n": 14,
                    "title": "ViBench: A Benchmark on Vibe Coding",
                    "url": "https://consensus.app/papers/details/4a04e957c78c590fa70438e5f521660f/?utm_source=claude_desktop",
                    "authors": "P. Zhong et al.",
                    "year": 2026
                },
                {
                    "n": 40,
                    "title": "Toward Functional and Non-Functional Evaluation of Application-Level Code Generation",
                    "url": "https://consensus.app/papers/details/4035b46f5abf54c88c87240a3625f21a/?utm_source=claude_desktop",
                    "authors": "Ru-Wei Pan et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How well does the benchmark score describe the monthly features of your app?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-15",
            "claim": "Errors compound when a model extends code it generated itself: seven of nine models degraded in the Vibe-on-Vibe setting, with complete failure rates rising sharply",
            "grade": "moderate",
            "boundary": "ViBench, nine models including Claude Opus 4.6 and GPT-5.2, 105 artifacts, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "ViBench: A Benchmark on Vibe Coding",
                    "url": "https://consensus.app/papers/details/4a04e957c78c590fa70438e5f521660f/?utm_source=claude_desktop",
                    "authors": "P. Zhong et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "How will the two groups most likely compare when they look for wrong queries?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-101",
            "claim": "How a generated database query is shown decides how many errors non-experts catch: with interactive step-by-step explanations, accuracy rose from 48 to 85 percent, against 56 and 67 percent for two earlier correction methods, with no significant gap by expertise",
            "grade": "moderate",
            "boundary": "SQLucid, a 2024 user study with text-to-SQL models of that year. A 2024 study of 26 participants that found existing error-handling mechanisms of limited help, and a 2023 study of 24 participants with editable step explanations. Research prototypes. `-71` holds data analysis, and `-75` holds checks on concrete inputs",
            "role": "key",
            "sources": [
                {
                    "n": 138,
                    "title": "SQLucid: Grounding Natural Language Database Queries with Interactive Explanations",
                    "url": "https://consensus.app/papers/details/c5c21bedf43e572bb6809fa1d6659dc6/?utm_source=claude_desktop",
                    "authors": "Yuan Tian et al.",
                    "year": 2024
                },
                {
                    "n": 139,
                    "title": "Insights into Natural Language Database Query Errors: from Attention Misalignment to User Handling Strategies",
                    "url": "https://consensus.app/papers/details/38f5225188535e22807ecffe03a0776f/?utm_source=claude_desktop",
                    "authors": "Zheng Ning et al.",
                    "year": 2024
                },
                {
                    "n": 140,
                    "title": "Interactive Text-to-SQL Generation via Editable Step-by-Step Explanations",
                    "url": "https://consensus.app/papers/details/3e0a1390b24251a88ef5bcaa4df6e3a0/?utm_source=claude_desktop",
                    "authors": "Yuan Tian et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "In which language do you ask the developers to write their requests to the older model?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-69",
            "claim": "Writing the request in a language other than English costs accuracy, and the cost shrinks with current commercial models: Chinese instructions cut pass@1 by at least 13 percent across nine code models, while GPT-5, Gemini 2.5 Pro and DeepSeek V3.2 showed only a slight English advantage",
            "grade": "moderate",
            "boundary": "Function-level benchmarks: nine code models in 2024, three reasoning models on HumanEval-XL in 2026, and a 2026 Verilog benchmark where open-source models lost up to 23.9 percent and commercial models stayed near parity. A 2024 study found non-native English speaking students could solve problems by prompting in their own language but struggled to name programming terms",
            "role": "key",
            "sources": [
                {
                    "n": 84,
                    "title": "Exploring Multi-Lingual Bias of Large Code Models in Code Generation",
                    "url": "https://consensus.app/papers/details/c2d1caf41e8657689cf10de6c5afc97b/?utm_source=claude_desktop",
                    "authors": "Chao-Zheng Wang et al.",
                    "year": 2024
                },
                {
                    "n": 85,
                    "title": "English or Spanish Prompts: Effect of Language Prompt on LLM Code Generation Quality",
                    "url": "https://consensus.app/papers/details/7a7109f3733c5399a5663852d49327cf/?utm_source=claude_desktop",
                    "authors": "Jose Antonio Mora-Monge et al.",
                    "year": 2026
                },
                {
                    "n": 86,
                    "title": "Understanding and Mitigating Multilingual Bias in LLM-Driven Verilog Code Generation via Hard-Example In-Context Learning",
                    "url": "https://consensus.app/papers/details/ab1e35ba74935f71b6788bb0a5c5ce75/?utm_source=claude_desktop",
                    "authors": "Guang Yang",
                    "year": 2026
                },
                {
                    "n": 87,
                    "title": "Breaking the Programming Language Barrier: Multilingual Prompting to Empower Non-Native English Learners",
                    "url": "https://consensus.app/papers/details/75800c72394d59369a78612447fa9869/?utm_source=claude_desktop",
                    "authors": "J. Prather et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "On which part of the work do you spend most of your help for the shop owners?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-67",
            "claim": "Novices in an AI full-site generator finish onboarding but fail more as the work moves to customization: task completion fell to 67 and then 33 percent",
            "grade": "moderate",
            "boundary": "Twelve novices with Wix ADI and eye tracking in 2025, with a 2026 mixed-methods study finding non-technical users blocked past prototyping",
            "role": "key",
            "sources": [
                {
                    "n": 55,
                    "title": "Do Novices Struggle with AI Web Design? An Eye-Tracking Study of Full-Site Generation Tools",
                    "url": "https://consensus.app/papers/details/7bdd47ea170452fb9f9b0aea96a4c304/?utm_source=claude_desktop",
                    "authors": "Chen Chu et al.",
                    "year": 2025
                },
                {
                    "n": 17,
                    "title": "From Throw-Away to Takeaway: How GenAI and Vibe Coding Accelerate Prototyping Across Technical Skill Levels",
                    "url": "https://consensus.app/papers/details/d61fd0859c28525f9aa4ebd266222457/?utm_source=claude_desktop",
                    "authors": "Charlotte Kobiella et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-66",
            "claim": "An AI app builder takes a non-technical user from an idea to a deployed product that the user maintains",
            "grade": "folklore",
            "boundary": "Searched for and contradicted, Prototype to Production: builders market creation for everyone, yet in 2025 and 2026 non-technical users stalled at deployment and upkeep, product teams kept vibe coding to prototypes, and novices' task completion fell as tasks moved past onboarding",
            "role": "distractor",
            "sources": [
                {
                    "n": 17,
                    "title": "From Throw-Away to Takeaway: How GenAI and Vibe Coding Accelerate Prototyping Across Technical Skill Levels",
                    "url": "https://consensus.app/papers/details/d61fd0859c28525f9aa4ebd266222457/?utm_source=claude_desktop",
                    "authors": "Charlotte Kobiella et al.",
                    "year": 2026
                },
                {
                    "n": 44,
                    "title": "Vibe Coding in Product Teams: Reconfiguring AI-Assisted Workflows, Prototyping, and Collaboration",
                    "url": "https://consensus.app/papers/details/6d214776eb2f5e12bfb853b2c1a5a47f/?utm_source=claude_desktop",
                    "authors": "Jie Li et al.",
                    "year": 2025
                },
                {
                    "n": 55,
                    "title": "Do Novices Struggle with AI Web Design? An Eye-Tracking Study of Full-Site Generation Tools",
                    "url": "https://consensus.app/papers/details/7bdd47ea170452fb9f9b0aea96a4c304/?utm_source=claude_desktop",
                    "authors": "Chen Chu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "To which of the four projects does the benchmark result apply most directly?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-16",
            "claim": "Extending a stable reference codebase is easier for a model than building the same application from zero",
            "grade": "moderate",
            "boundary": "The same 2026 ViBench study as `-15`",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "ViBench: A Benchmark on Vibe Coding",
                    "url": "https://consensus.app/papers/details/4a04e957c78c590fa70438e5f521660f/?utm_source=claude_desktop",
                    "authors": "P. Zhong et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "To which students does the teacher give the tip about errors?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-47",
            "claim": "Students building a frontend through an LLM alone were more likely to end with runnable code when their queries asked it to fix errors, regardless of prior knowledge",
            "grade": "moderate",
            "boundary": "One 2025 study of students restricted to LLM-written code on a frontend framework. Models not compared. One study only",
            "role": "key",
            "sources": [
                {
                    "n": 36,
                    "title": "Impact of Developer Queries on the Effectiveness of Conversational Large Language Models in Programming",
                    "url": "https://consensus.app/papers/details/73ef308660bf5299b35e8f60b746b5fe/?utm_source=claude_desktop",
                    "authors": "Viktor Taneski et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What can the biologist realistically have at the end of the day?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-31",
            "claim": "Domain experts with little or no coding experience can build working single-purpose tools quickly: an omics analysis platform in under 10 minutes and four prompts, and a clinical inventory app meeting all eight requirements in about 13 hours",
            "grade": "moderate",
            "boundary": "2026 case reports written by the builders, one with Claude Code on Claude Sonnet 4.6. Self-evaluated, narrow scope, and silent on long-term upkeep",
            "role": "key",
            "sources": [
                {
                    "n": 29,
                    "title": "Vibe Coding Omics Data Analysis Applications",
                    "url": "https://consensus.app/papers/details/bb8adcea86e1510ebdfbd942c06debac/?utm_source=claude_desktop",
                    "authors": "Jesse G. Meyer",
                    "year": 2026
                },
                {
                    "n": 16,
                    "title": "AI‐assisted software development for brachytherapy seed inventory management",
                    "url": "https://consensus.app/papers/details/64e604ffba9b52889fbc25460edae9cc/?utm_source=claude_desktop",
                    "authors": "Tong-He Wang et al.",
                    "year": 2026
                },
                {
                    "n": 23,
                    "title": "When end users can build: AI-assisted application development and the new accountability gap in digital health",
                    "url": "https://consensus.app/papers/details/34f30ad83a065b71be43d16148760387/?utm_source=claude_desktop",
                    "authors": "Bo Xie",
                    "year": 2026
                }
            ]
        }
    ],
    "What can the manager conclude from this log about the team?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-33",
            "claim": "Vibe coding in practice is an iterative loop of generation, evaluation and revision, not a single prompt",
            "grade": "moderate",
            "boundary": "A multivocal review of 47 sources to October 2025 and two 2025 qualitative studies of recorded sessions",
            "role": "key",
            "sources": [
                {
                    "n": 12,
                    "title": "Vibe Coding in Software Development: A Multivocal Literature Review",
                    "url": "https://consensus.app/papers/details/772ef77321155db0a9f76a22319e4ac5/?utm_source=claude_desktop",
                    "authors": "Shahbaz Siddeeq et al.",
                    "year": 2026
                },
                {
                    "n": 2,
                    "title": "Vibe coding: programming through conversation with artificial intelligence",
                    "url": "https://consensus.app/papers/details/cfcc0e2049045418a3d16e9ae06a7317/?utm_source=claude_desktop",
                    "authors": "Advait Sarkar et al.",
                    "year": 2025
                },
                {
                    "n": 1,
                    "title": "Building Software by Rolling the Dice: A Qualitative Study of Vibe Coding",
                    "url": "https://consensus.app/papers/details/aad4dd3f2067533d93212a1f064e7f86/?utm_source=claude_desktop",
                    "authors": "Yi-Hung Chou et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-34",
            "claim": "Vibe coding means one prompt that produces the finished app",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: the review names one-shot prompting as the common framing and finds an iterative loop in the evidence, and recorded sessions show cycles of prompting, testing and repair. 2025",
            "role": "distractor",
            "sources": [
                {
                    "n": 12,
                    "title": "Vibe Coding in Software Development: A Multivocal Literature Review",
                    "url": "https://consensus.app/papers/details/772ef77321155db0a9f76a22319e4ac5/?utm_source=claude_desktop",
                    "authors": "Shahbaz Siddeeq et al.",
                    "year": 2026
                },
                {
                    "n": 2,
                    "title": "Vibe coding: programming through conversation with artificial intelligence",
                    "url": "https://consensus.app/papers/details/cfcc0e2049045418a3d16e9ae06a7317/?utm_source=claude_desktop",
                    "authors": "Advait Sarkar et al.",
                    "year": 2025
                },
                {
                    "n": 1,
                    "title": "Building Software by Rolling the Dice: A Qualitative Study of Vibe Coding",
                    "url": "https://consensus.app/papers/details/aad4dd3f2067533d93212a1f064e7f86/?utm_source=claude_desktop",
                    "authors": "Yi-Hung Chou et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What can the manager take from these three studies for her own developers?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-01",
            "claim": "Vibe coding is a spectrum of practice, not one practice: some builders rely on the AI almost entirely without inspecting code, while others read and adapt what it generates",
            "grade": "moderate",
            "boundary": "Three qualitative studies of 2025 sessions, videos, interviews and forum posts. The models behind the tools are not named in the abstracts",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Building Software by Rolling the Dice: A Qualitative Study of Vibe Coding",
                    "url": "https://consensus.app/papers/details/aad4dd3f2067533d93212a1f064e7f86/?utm_source=claude_desktop",
                    "authors": "Yi-Hung Chou et al.",
                    "year": 2025
                },
                {
                    "n": 2,
                    "title": "Vibe coding: programming through conversation with artificial intelligence",
                    "url": "https://consensus.app/papers/details/cfcc0e2049045418a3d16e9ae06a7317/?utm_source=claude_desktop",
                    "authors": "Advait Sarkar et al.",
                    "year": 2025
                },
                {
                    "n": 9,
                    "title": "Good Vibrations? A Qualitative Study of Co-Creation, Communication, Flow, and Trust in Vibe Coding",
                    "url": "https://consensus.app/papers/details/7e2e4a87462858b8827307f23b5cddf1/?utm_source=claude_desktop",
                    "authors": "V. Pimenova et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did a 2025 case study find debugging demanded?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-04",
            "claim": "Programming knowledge still predicts vibe coding success: both writing skill and computer-science achievement predicted performance, and CS achievement stayed significant after controlling for general cognitive skills",
            "grade": "moderate",
            "boundary": "A preregistered 2026 study of 100 tertiary students in a vibe coding environment that mirrors commercial tools. A 2025 case study found that debugging demanded a foundation in programming concepts",
            "role": "key",
            "sources": [
                {
                    "n": 7,
                    "title": "Computer Science Achievement and Writing Skills Predict Vibe Coding Proficiency",
                    "url": "https://consensus.app/papers/details/3c7395bc45cc5874a8d2ce5eceeb2e5a/?utm_source=claude_desktop",
                    "authors": "S. Thorgeirsson et al.",
                    "year": 2026
                },
                {
                    "n": 4,
                    "title": "Vibe Coding in Practice: Building a Driving Simulator Without Expert Programming Skills",
                    "url": "https://consensus.app/papers/details/df7bdee7ec015e42b4d1f7eda00bcb97/?utm_source=claude_desktop",
                    "authors": "Margarida Fortes-Ferreira et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-05",
            "claim": "Vibe coding removes the need for programming knowledge",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: CS achievement predicts vibe coding performance, debugging needs programming concepts, expertise is redistributed rather than eliminated, and the capacity to verify stays experience-dependent. 2025 and 2026 tools",
            "role": "distractor",
            "sources": [
                {
                    "n": 7,
                    "title": "Computer Science Achievement and Writing Skills Predict Vibe Coding Proficiency",
                    "url": "https://consensus.app/papers/details/3c7395bc45cc5874a8d2ce5eceeb2e5a/?utm_source=claude_desktop",
                    "authors": "S. Thorgeirsson et al.",
                    "year": 2026
                },
                {
                    "n": 4,
                    "title": "Vibe Coding in Practice: Building a Driving Simulator Without Expert Programming Skills",
                    "url": "https://consensus.app/papers/details/df7bdee7ec015e42b4d1f7eda00bcb97/?utm_source=claude_desktop",
                    "authors": "Margarida Fortes-Ferreira et al.",
                    "year": 2025
                },
                {
                    "n": 2,
                    "title": "Vibe coding: programming through conversation with artificial intelligence",
                    "url": "https://consensus.app/papers/details/cfcc0e2049045418a3d16e9ae06a7317/?utm_source=claude_desktop",
                    "authors": "Advait Sarkar et al.",
                    "year": 2025
                },
                {
                    "n": 5,
                    "title": "From Prompting to Verification: How Experience Shapes Vibe Coding Practices",
                    "url": "https://consensus.app/papers/details/1944aa7fef815a65a0fd1ae510ba7d84/?utm_source=claude_desktop",
                    "authors": "Ahmed Fawzy et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did a typical builder most likely do before the tick?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-06",
            "claim": "Vibe coders mostly verify by running the app: quality assurance is often skipped, outputs are kept unmodified, or checks are delegated back to the AI, and builders rarely analyze or edit the code",
            "grade": "moderate",
            "boundary": "A 2025 grey literature review of 101 practitioner sources, a 2025 Replit think-aloud study with students, and a 2025 hackathon observing limited engagement with engineering practice. Models not named",
            "role": "key",
            "sources": [
                {
                    "n": 3,
                    "title": "Vibe Coding in Practice: Motivations, Challenges, and a Future Outlook – a Grey Literature Review",
                    "url": "https://consensus.app/papers/details/25d1309b513b50aa90096f0d39d217ed/?utm_source=claude_desktop",
                    "authors": "Ahmed Fawzy et al.",
                    "year": 2025
                },
                {
                    "n": 6,
                    "title": "Exploring Student-AI Interactions in Vibe Coding",
                    "url": "https://consensus.app/papers/details/1a7812dc8619577b979db9a616691042/?utm_source=claude_desktop",
                    "authors": "Francis Geng et al.",
                    "year": 2025
                },
                {
                    "n": 8,
                    "title": "\"Can you feel the vibes?\": An exploration of novice programmer engagement with vibe coding",
                    "url": "https://consensus.app/papers/details/baba1c37f6d85104ab0638e53b81e480/?utm_source=claude_desktop",
                    "authors": "Kiev Gama et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did spotting many of those flaws require?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-21",
            "claim": "People who cannot program cannot reliably verify AI-generated code: business users warned that the AI errs still missed critical flaws, many needing no technical knowledge, and step-by-step reformatting helped only partly",
            "grade": "moderate",
            "boundary": "A 2025 survey study of marketing and sales professionals, with consistent results for beginners judging generated code and editing prompts in 2024 and 2025",
            "role": "key",
            "sources": [
                {
                    "n": 20,
                    "title": "Non-programmers Assessing AI-Generated Code: A Case Study of Business Users Analyzing Data",
                    "url": "https://consensus.app/papers/details/c6df620bacce5373b04ae98724bee5df/?utm_source=claude_desktop",
                    "authors": "Yuvraj Virk et al.",
                    "year": 2025
                },
                {
                    "n": 18,
                    "title": "``I Would Have Written My Code Differently': Beginners Struggle to Understand LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/5a84eb0eab1c5a3baf17cc92adcae33b/?utm_source=claude_desktop",
                    "authors": "Yangtian Zi et al.",
                    "year": 2025
                },
                {
                    "n": 19,
                    "title": "How Beginning Programmers and Code LLMs (Mis)read Each Other",
                    "url": "https://consensus.app/papers/details/a9c70cabee965d588b487af42c2b6b65/?utm_source=claude_desktop",
                    "authors": "S. Nguyen et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-54",
            "claim": "A builder who knows that AI-generated code is often wrong will catch its errors",
            "grade": "folklore",
            "boundary": "Searched for and contradicted, Checking Unread Code: business users repeatedly warned that the AI errs still missed critical flaws in 2025, and a 2026 survey of 162 vibe coders found risk awareness spread across all groups while the capacity to verify stayed experience-dependent",
            "role": "distractor",
            "sources": [
                {
                    "n": 20,
                    "title": "Non-programmers Assessing AI-Generated Code: A Case Study of Business Users Analyzing Data",
                    "url": "https://consensus.app/papers/details/c6df620bacce5373b04ae98724bee5df/?utm_source=claude_desktop",
                    "authors": "Yuvraj Virk et al.",
                    "year": 2025
                },
                {
                    "n": 5,
                    "title": "From Prompting to Verification: How Experience Shapes Vibe Coding Practices",
                    "url": "https://consensus.app/papers/details/1944aa7fef815a65a0fd1ae510ba7d84/?utm_source=claude_desktop",
                    "authors": "Ahmed Fawzy et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did the computational thinking score predict?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-68",
            "claim": "The ability to break a task into parts predicts success when building with an LLM: a computational thinking score predicted who could develop software with ChatGPT, and learners without programming knowledge could not turn a task into requests the model could act on",
            "grade": "moderate",
            "boundary": "A 2023 experiment with ChatGPT of that year, which its authors call limited, a 2024 quasi-experiment with 50 learners and ChatGPT, and a 2025 study of 36 non-major students in which technical expertise, not AI familiarity or communication skill, predicted success. Complements `-04`",
            "role": "key",
            "sources": [
                {
                    "n": 81,
                    "title": "What Skills Do You Need When Developing Software Using ChatGPT? (Discussion Paper)",
                    "url": "https://consensus.app/papers/details/d3e5547234e652b69afe8dbcec5a56c4/?utm_source=claude_desktop",
                    "authors": "J. Jeuring et al.",
                    "year": 2023
                },
                {
                    "n": 82,
                    "title": "What factors will affect the effectiveness of using ChatGPT to solve programming problems? A quasi-experimental study",
                    "url": "https://consensus.app/papers/details/ae482df6163557ad89cfc7fbedbbeff1/?utm_source=claude_desktop",
                    "authors": "Y. Jing et al.",
                    "year": 2024
                },
                {
                    "n": 83,
                    "title": "Not Everyone Wins with LLMs: Behavioral Patterns and Pedagogical Implications in AI-assisted Data Analysis",
                    "url": "https://consensus.app/papers/details/8386ae7cd0745801b1ecb6acc597b559/?utm_source=claude_desktop",
                    "authors": "Qianou Ma et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did the polished user interfaces often hide?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-12",
            "claim": "AI app builder platforms produce polished user interfaces over absent or broken backends, and none scored above 60 percent on engineering quality",
            "grade": "moderate",
            "boundary": "Six platforms, three domains and 18 evaluation cells in 2026, with concurrency handling as low as 6 percent. The authors call it descriptive of the sample. The same study's security scores belong to `security`",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "SWE-WebDevBench: Evaluating Coding Agent Application Platforms as Virtual Software Agencies",
                    "url": "https://consensus.app/papers/details/35cdab80e1cc59319da599551403d2d2/?utm_source=claude_desktop",
                    "authors": "Siddhant Saxena et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-11",
            "claim": "A vibe-coded app that works in the demo is close to production ready",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: app builder platforms showed a steep production-readiness cliff, the best frontier models built fully working apps under two thirds of the time, and deployed builder-made tools carried defects that only an independent audit found. 2025 and 2026 tools",
            "role": "distractor",
            "sources": [
                {
                    "n": 11,
                    "title": "SWE-WebDevBench: Evaluating Coding Agent Application Platforms as Virtual Software Agencies",
                    "url": "https://consensus.app/papers/details/35cdab80e1cc59319da599551403d2d2/?utm_source=claude_desktop",
                    "authors": "Siddhant Saxena et al.",
                    "year": 2026
                },
                {
                    "n": 13,
                    "title": "Vibe Code Bench: Evaluating AI Models on End-to-End Web Application Development",
                    "url": "https://consensus.app/papers/details/3a5167cbba275188ab1f07f6421ce910/?utm_source=claude_desktop",
                    "authors": "H. Tran et al.",
                    "year": 2026
                },
                {
                    "n": 21,
                    "title": "Clinician-led, AI-assisted clinical software development: multi-domain verification of a deployed ePROM application.",
                    "url": "https://consensus.app/papers/details/901e5c8cd2215893a3bb439aa5059b3e/?utm_source=claude_desktop",
                    "authors": "A. Munuera et al.",
                    "year": 2026
                },
                {
                    "n": 22,
                    "title": "Building a research-software catalog with a coding agent: from hackathon prototype to public deployment",
                    "url": "https://consensus.app/papers/details/72f2cef22cdd579b86c41d34852cee6f/?utm_source=claude_desktop",
                    "authors": "Kazuyoshi Yoshimi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did their confidence in the check track?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-53",
            "claim": "People who code with AI mostly check its output by running it: automated tests and review by another person are rare, and confidence in the check tracks confidence in the tool and in oneself, not the strategy used",
            "grade": "moderate",
            "boundary": "527 accounts from a 2025 survey of researchers who write code, with a 2025 grey literature review of skipped testing. Tools of 2025, models not named",
            "role": "key",
            "sources": [
                {
                    "n": 51,
                    "title": "How Researchers Use and Verify AI Coding Assistants: Tasks and Validation Practices in Scientific Programming",
                    "url": "https://consensus.app/papers/details/569a14b1a80d5226a37d0c6b4770abb9/?utm_source=claude_desktop",
                    "authors": "Gabrielle O'Brien et al.",
                    "year": 2026
                },
                {
                    "n": 3,
                    "title": "Vibe Coding in Practice: Motivations, Challenges, and a Future Outlook – a Grey Literature Review",
                    "url": "https://consensus.app/papers/details/25d1309b513b50aa90096f0d39d217ed/?utm_source=claude_desktop",
                    "authors": "Ahmed Fawzy et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did those developers usually do with the steps?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-102",
            "claim": "Developers without accessibility training rarely ask an AI coding assistant for accessible code, and they skip the manual steps it suggests, such as replacing placeholder alt text",
            "grade": "moderate",
            "boundary": "GitHub Copilot, a 2024 formative study of 16 developers and a 2025 controlled study of 20 novice developers, both by one research group. Gives a cause for `-77`",
            "role": "key",
            "sources": [
                {
                    "n": 141,
                    "title": "CodeA11y: Making AI Coding Assistants Useful for Accessible Web Development",
                    "url": "https://consensus.app/papers/details/ccb26af067a5538c95cdfd19ad53486b/?utm_source=claude_desktop",
                    "authors": "Peya Mowar et al.",
                    "year": 2025
                },
                {
                    "n": 142,
                    "title": "Tab to Autocomplete: The Effects of AI Coding Assistants on Web Accessibility",
                    "url": "https://consensus.app/papers/details/467810d5c6a95bc387a82a41568e0a0d/?utm_source=claude_desktop",
                    "authors": "Peya Mowar et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did those students struggle with?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-69",
            "claim": "Writing the request in a language other than English costs accuracy, and the cost shrinks with current commercial models: Chinese instructions cut pass@1 by at least 13 percent across nine code models, while GPT-5, Gemini 2.5 Pro and DeepSeek V3.2 showed only a slight English advantage",
            "grade": "moderate",
            "boundary": "Function-level benchmarks: nine code models in 2024, three reasoning models on HumanEval-XL in 2026, and a 2026 Verilog benchmark where open-source models lost up to 23.9 percent and commercial models stayed near parity. A 2024 study found non-native English speaking students could solve problems by prompting in their own language but struggled to name programming terms",
            "role": "key",
            "sources": [
                {
                    "n": 84,
                    "title": "Exploring Multi-Lingual Bias of Large Code Models in Code Generation",
                    "url": "https://consensus.app/papers/details/c2d1caf41e8657689cf10de6c5afc97b/?utm_source=claude_desktop",
                    "authors": "Chao-Zheng Wang et al.",
                    "year": 2024
                },
                {
                    "n": 85,
                    "title": "English or Spanish Prompts: Effect of Language Prompt on LLM Code Generation Quality",
                    "url": "https://consensus.app/papers/details/7a7109f3733c5399a5663852d49327cf/?utm_source=claude_desktop",
                    "authors": "Jose Antonio Mora-Monge et al.",
                    "year": 2026
                },
                {
                    "n": 86,
                    "title": "Understanding and Mitigating Multilingual Bias in LLM-Driven Verilog Code Generation via Hard-Example In-Context Learning",
                    "url": "https://consensus.app/papers/details/ab1e35ba74935f71b6788bb0a5c5ce75/?utm_source=claude_desktop",
                    "authors": "Guang Yang",
                    "year": 2026
                },
                {
                    "n": 87,
                    "title": "Breaking the Programming Language Barrier: Multilingual Prompting to Empower Non-Native English Learners",
                    "url": "https://consensus.app/papers/details/75800c72394d59369a78612447fa9869/?utm_source=claude_desktop",
                    "authors": "J. Prather et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did those visual tests do for issue detection?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-75",
            "claim": "Checking behavior on concrete inputs lets people judge programs they cannot read: non-programmers choosing between the outputs of candidate SQL programs on chosen inputs matched expert annotators at 75 percent accuracy",
            "grade": "moderate",
            "boundary": "A 2022 text-to-SQL study with Codex candidates, and a 2025 study of 18 users in which tests generated from prompt constraints and shown visually improved detection of issues in LLM data-wrangling scripts",
            "role": "key",
            "sources": [
                {
                    "n": 80,
                    "title": "Non-Programmers Can Label Programs Indirectly via Active Examples: A Case Study with Text-to-SQL",
                    "url": "https://consensus.app/papers/details/534314a818b45f41b3ca6c2210610cd0/?utm_source=claude_desktop",
                    "authors": "Ruiqi Zhong et al.",
                    "year": 2022
                },
                {
                    "n": 69,
                    "title": "ViseGPT: Towards Better Alignment of LLM-generated Data Wrangling Scripts and User Prompts",
                    "url": "https://consensus.app/papers/details/7d759f0b06f75f4a9543daba9dc6f122/?utm_source=claude_desktop",
                    "authors": "Jiajun Zhu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What do her interruptions most likely show about her work with the agent?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-39",
            "claim": "Experienced professional developers mostly do not vibe code with agents: they keep control of design and implementation, and use their expertise to steer the agent",
            "grade": "moderate",
            "boundary": "Field observations of 13 and a survey of 99 experienced developers using agents in 2025, with a 2025 interview study placing developers on a continuum from delegation to co-creation. Models not named",
            "role": "key",
            "sources": [
                {
                    "n": 35,
                    "title": "Professional Software Developers Don't Vibe, They Control: AI Agent Use for Coding in 2025",
                    "url": "https://consensus.app/papers/details/3a21d97df568534c9106225b8b75e8c4/?utm_source=claude_desktop",
                    "authors": "R. Huang et al.",
                    "year": 2025
                },
                {
                    "n": 9,
                    "title": "Good Vibrations? A Qualitative Study of Co-Creation, Communication, Flow, and Trust in Vibe Coding",
                    "url": "https://consensus.app/papers/details/7e2e4a87462858b8827307f23b5cddf1/?utm_source=claude_desktop",
                    "authors": "V. Pimenova et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What do studies of beginners from 2024 and 2025 predict that most of them do?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-89",
            "claim": "Novices given a task that the AI cannot solve outright fall into a loop of submitting the wrong generated code and asking the AI to fix it, instead of diagnosing the fault",
            "grade": "moderate",
            "boundary": "37 students with ChatGPT in 2025 on a task it could not solve directly, 30 novices with GPT-4o in 2024 who relied on repeated prompting instead of independent debugging, and 2025 engineering students who could not find and fix bugs in generated MATLAB code. The learning outcomes of these studies belong to `ai_workflow`",
            "role": "key",
            "sources": [
                {
                    "n": 109,
                    "title": "How Do Programming Students Use Generative AI?",
                    "url": "https://consensus.app/papers/details/bab41c82b96b5aaa8c77064372ab56c4/?utm_source=claude_desktop",
                    "authors": "Christian Rahe et al.",
                    "year": 2025
                },
                {
                    "n": 110,
                    "title": "Efficiency or Understanding? Novice Programmers' Problem-Solving With and Without ChatGPT",
                    "url": "https://consensus.app/papers/details/788f9d5efb7452379b08d6254094008b/?utm_source=claude_desktop",
                    "authors": "May Marie P. Talandron-Felipe",
                    "year": 2025
                },
                {
                    "n": 111,
                    "title": "Engineering Students' Experiences With ChatGPT to Generate Code for Disciplinary Programming",
                    "url": "https://consensus.app/papers/details/55cf2b58cc675a439252156694374fd9/?utm_source=claude_desktop",
                    "authors": "Camilo Vieira et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What do the 12 prompts most likely show?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-92",
            "claim": "Most prompting in a vibe coding session is repair, not new features: 61 percent of students' prompts on Replit were debugging requests, and in IDE chat sessions modification and debugging persisted across consecutive turns once the opening turns had framed the task",
            "grade": "moderate",
            "boundary": "19 students thinking aloud on Replit in 2025, and 11,579 Cursor and GitHub Copilot sessions from 2025 to 2026. Models not named",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "Exploring Student-AI Interactions in Vibe Coding",
                    "url": "https://consensus.app/papers/details/1a7812dc8619577b979db9a616691042/?utm_source=claude_desktop",
                    "authors": "Francis Geng et al.",
                    "year": 2025
                },
                {
                    "n": 47,
                    "title": "Programming by Chat: A Large-Scale Behavioral Analysis of 11,579 Real-World AI-Assisted IDE Sessions",
                    "url": "https://consensus.app/papers/details/be53f8f1a48755b5b6f553e577e118d1/?utm_source=claude_desktop",
                    "authors": "Ningzhi Tang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What do the review counts say about the conclusion of the manager?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-02",
            "claim": "Non-coders, novices and professional developers perceive the quality of vibe-coded software similarly, but their capacity to evaluate, debug and verify it differs with experience",
            "grade": "moderate",
            "boundary": "A 2026 survey of 162 vibe coders, and a 2025 think-aloud study in which advanced students gave far more codebase context than introductory students on Replit",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "From Prompting to Verification: How Experience Shapes Vibe Coding Practices",
                    "url": "https://consensus.app/papers/details/1944aa7fef815a65a0fd1ae510ba7d84/?utm_source=claude_desktop",
                    "authors": "Ahmed Fawzy et al.",
                    "year": 2026
                },
                {
                    "n": 6,
                    "title": "Exploring Student-AI Interactions in Vibe Coding",
                    "url": "https://consensus.app/papers/details/1a7812dc8619577b979db9a616691042/?utm_source=claude_desktop",
                    "authors": "Francis Geng et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What do the two results together support?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-81",
            "claim": "A model's general coding rank does not carry over to specialized frameworks: top general-domain models did not consistently lead across 12 application domains, and the best coding agent, Claude Code, reached 34.2 percent on domain-specific project tasks",
            "grade": "moderate",
            "boundary": "DomainCodeBench with ten LLMs, published 2024 to 2026, and KOCO-BENCH in 2026 with Gemini 2.5 Pro among the models. Complements `-64`, which holds the general-benchmark belief",
            "role": "key",
            "sources": [
                {
                    "n": 94,
                    "title": "Top General Performance = Top Domain Performance? DomainCodeBench: A Multi-domain Code Generation Benchmark",
                    "url": "https://consensus.app/papers/details/767b114f192b524dab690a9eb8610e0c/?utm_source=claude_desktop",
                    "authors": "De-Wu Zheng et al.",
                    "year": 2024
                },
                {
                    "n": 95,
                    "title": "KOCO-BENCH: Can Large Language Models Leverage Domain Knowledge in Software Development?",
                    "url": "https://consensus.app/papers/details/7cccb619b737518b87eb9e17f21434ae/?utm_source=claude_desktop",
                    "authors": "Xue Jiang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What do these repairs most likely demand from the founder now?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-23",
            "claim": "Fixing a vibe-coded app by prompting alone is a roll of the dice, and debugging pulls the builder back into programming concepts and manual practice",
            "grade": "moderate",
            "boundary": "A 2025 grounded-theory study, a 2025 framework analysis of 8 hours of sessions, and a 2025 case of a non-programmer building a 3D simulator with Cursor. Models not named",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Building Software by Rolling the Dice: A Qualitative Study of Vibe Coding",
                    "url": "https://consensus.app/papers/details/aad4dd3f2067533d93212a1f064e7f86/?utm_source=claude_desktop",
                    "authors": "Yi-Hung Chou et al.",
                    "year": 2025
                },
                {
                    "n": 2,
                    "title": "Vibe coding: programming through conversation with artificial intelligence",
                    "url": "https://consensus.app/papers/details/cfcc0e2049045418a3d16e9ae06a7317/?utm_source=claude_desktop",
                    "authors": "Advait Sarkar et al.",
                    "year": 2025
                },
                {
                    "n": 4,
                    "title": "Vibe Coding in Practice: Building a Driving Simulator Without Expert Programming Skills",
                    "url": "https://consensus.app/papers/details/df7bdee7ec015e42b4d1f7eda00bcb97/?utm_source=claude_desktop",
                    "authors": "Margarida Fortes-Ferreira et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What do these two results say about the choice between model A and model B?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-96",
            "claim": "Turning a screenshot or mockup into a web page fails mostly on the visual elements themselves, and interaction fails more than layout: models omit, distort and misplace elements, and generate interactive behavior worse than the static page",
            "grade": "moderate",
            "boundary": "Design2Code, 484 real web pages with GPT-4V, GPT-4o, Gemini and Claude models of 2024, where judges found GPT-4V pages fit to replace the original in 49 percent of cases. A 2024 study of GPT-4o element omission, distortion and misarrangement. Interaction2Code, 127 pages and 374 interactions in 2025. FullFront, the whole front-end workflow in 2025",
            "role": "key",
            "sources": [
                {
                    "n": 122,
                    "title": "Design2Code: Benchmarking Multimodal Code Generation for Automated Front-End Engineering",
                    "url": "https://consensus.app/papers/details/79079355427d5500aef608a22ac85acc/?utm_source=claude_desktop",
                    "authors": "Chenglei Si et al.",
                    "year": 2024
                },
                {
                    "n": 123,
                    "title": "Automatically Generating UI Code from Screenshot: A Divide-and-Conquer-Based Approach",
                    "url": "https://consensus.app/papers/details/ddddbf864cb55a76b95d39356f1a51a4/?utm_source=claude_desktop",
                    "authors": "Yuxuan Wan et al.",
                    "year": 2024
                },
                {
                    "n": 124,
                    "title": "Interaction2Code: Benchmarking MLLM-based Interactive Webpage Code Generation from Interactive Prototyping",
                    "url": "https://consensus.app/papers/details/1c154525b4f952a0a35ffee0f7ecf6b4/?utm_source=claude_desktop",
                    "authors": "Jingyu Xiao et al.",
                    "year": 2024
                },
                {
                    "n": 125,
                    "title": "FullFront: Benchmarking MLLMs Across the Full Front-End Engineering Workflow",
                    "url": "https://consensus.app/papers/details/6a777680ebaf50efbad3c3ce53cc1425/?utm_source=claude_desktop",
                    "authors": "Hao-Yu Sun et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What do you advise about the sentence in the prompts?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-78",
            "claim": "Asking for accessibility in the prompt does not make a generated site accessible: with ChatGPT and Claude it reduced violations but semantic barriers persisted, and across five AI design tools it did not improve compliance",
            "grade": "moderate",
            "boundary": "Two 2025 evaluations against WCAG 2.1, of chat models and of AI design tools of that year",
            "role": "key",
            "sources": [
                {
                    "n": 72,
                    "title": "When LLM-Generated Code Perpetuates User Interface Accessibility Barriers, How Can We Break the Cycle?",
                    "url": "https://consensus.app/papers/details/1687986cdbbf5bbb89b6ecc1055caeaf/?utm_source=claude_desktop",
                    "authors": "Alexandra E. Gurita et al.",
                    "year": 2025
                },
                {
                    "n": 73,
                    "title": "Insights and Implications of Evaluating Accessibility Compliance in AI-Generated Web Interfaces",
                    "url": "https://consensus.app/papers/details/ea679cdb2c045717a213857e7890976d/?utm_source=claude_desktop",
                    "authors": "Alexandra E. Gurita et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What do you answer to the teacher about the rule for explanations?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-50",
            "claim": "Builders who let the AI write freely produce code that works as well as scaffolded builders' code, but most of them cannot maintain it without the AI: 77 percent failed a maintenance task during an AI blackout, against 39 percent with an explanation gate",
            "grade": "moderate",
            "boundary": "A 2026 between-subjects experiment with 78 AI-native learners, Cursor on Claude 3.5 Sonnet, with a 2026 mixed-methods study finding non-technical users blocked at maintenance. Short tasks, not months of upkeep",
            "role": "key",
            "sources": [
                {
                    "n": 33,
                    "title": "Mitigating \"Epistemic Debt\" in Generative AI-Scaffolded Novice Programming using Metacognitive Scripts",
                    "url": "https://consensus.app/papers/details/cf176f7b162851d890159c644d769a47/?utm_source=claude_desktop",
                    "authors": "Sreecharan Sankaranarayanan",
                    "year": 2026
                },
                {
                    "n": 17,
                    "title": "From Throw-Away to Takeaway: How GenAI and Vibe Coding Accelerate Prototyping Across Technical Skill Levels",
                    "url": "https://consensus.app/papers/details/d61fd0859c28525f9aa4ebd266222457/?utm_source=claude_desktop",
                    "authors": "Charlotte Kobiella et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What do you change first to make this comparison of models fair?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-36",
            "claim": "Whether a generated app counts as working depends on who checks: pairwise step-level agreement between evaluators ranged from 31.8 to 93.6 percent, and only a purpose-built evaluator reached 99 percent agreement with human experts",
            "grade": "moderate",
            "boundary": "Two 2026 end-to-end web application benchmarks with frontier models",
            "role": "key",
            "sources": [
                {
                    "n": 13,
                    "title": "Vibe Code Bench: Evaluating AI Models on End-to-End Web Application Development",
                    "url": "https://consensus.app/papers/details/3a5167cbba275188ab1f07f6421ce910/?utm_source=claude_desktop",
                    "authors": "H. Tran et al.",
                    "year": 2026
                },
                {
                    "n": 14,
                    "title": "ViBench: A Benchmark on Vibe Coding",
                    "url": "https://consensus.app/papers/details/4a04e957c78c590fa70438e5f521660f/?utm_source=claude_desktop",
                    "authors": "P. Zhong et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What do you conclude from the 700 and the 600 solved tasks?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-95",
            "claim": "Of the two skills that predict vibe coding performance, programming knowledge outweighs writing: CS achievement correlated at r = .39 and writing skill at r = .29, with CS adding about twice the unique variance, and prompts written at a higher English proficiency gave more correct code with every model tested",
            "grade": "moderate",
            "boundary": "The preregistered 2026 study of 100 tertiary students behind `-04`, and a 2025 study that rewrote 164 HumanEval prompts at CEFR levels across several models. Extends `-04` with the order of the effects. `-69` holds prompts in other languages",
            "role": "key",
            "sources": [
                {
                    "n": 7,
                    "title": "Computer Science Achievement and Writing Skills Predict Vibe Coding Proficiency",
                    "url": "https://consensus.app/papers/details/3c7395bc45cc5874a8d2ce5eceeb2e5a/?utm_source=claude_desktop",
                    "authors": "S. Thorgeirsson et al.",
                    "year": 2026
                },
                {
                    "n": 121,
                    "title": "How Natural Language Proficiency Shapes Generative AI Code for Software Engineering Tasks",
                    "url": "https://consensus.app/papers/details/ca978ed32cf35966854d0fcff87a7e07/?utm_source=claude_desktop",
                    "authors": "Ruksit Rojpaisarnkit et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What do you decide about the accessibility scan for the Android app?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-103",
            "claim": "Generated native Android screens carry accessibility faults too, and the layout toolkit matters: across 702 issues in four studies, Jetpack Compose screens were more accessible than screens built with other layout methods",
            "grade": "moderate",
            "boundary": "One 2026 paper with four studies of seven mobile UI types, with ChatGPT, Sabiá and GitHub Copilot. The same paper found that explicit requests for accessibility often added problems, which agrees with `-78`",
            "role": "key",
            "sources": [
                {
                    "n": 143,
                    "title": "Designing for all? Accessibility of native android interfaces from large language models",
                    "url": "https://consensus.app/papers/details/c5c756ddf00b5fae90ca086d71ccb948/?utm_source=claude_desktop",
                    "authors": "Daniel Mesquita Feijó Rabelo et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What do you do about the model that your team uses?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-81",
            "claim": "A model's general coding rank does not carry over to specialized frameworks: top general-domain models did not consistently lead across 12 application domains, and the best coding agent, Claude Code, reached 34.2 percent on domain-specific project tasks",
            "grade": "moderate",
            "boundary": "DomainCodeBench with ten LLMs, published 2024 to 2026, and KOCO-BENCH in 2026 with Gemini 2.5 Pro among the models. Complements `-64`, which holds the general-benchmark belief",
            "role": "key",
            "sources": [
                {
                    "n": 94,
                    "title": "Top General Performance = Top Domain Performance? DomainCodeBench: A Multi-domain Code Generation Benchmark",
                    "url": "https://consensus.app/papers/details/767b114f192b524dab690a9eb8610e0c/?utm_source=claude_desktop",
                    "authors": "De-Wu Zheng et al.",
                    "year": 2024
                },
                {
                    "n": 95,
                    "title": "KOCO-BENCH: Can Large Language Models Leverage Domain Knowledge in Software Development?",
                    "url": "https://consensus.app/papers/details/7cccb619b737518b87eb9e17f21434ae/?utm_source=claude_desktop",
                    "authors": "Xue Jiang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What do you do before the beginner changes the function?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-22",
            "claim": "Beginning programmers understood what LLM-generated code does in only 32.5 percent of task instances, with automation bias among the causes",
            "grade": "moderate",
            "boundary": "32 CS1 students on 160 task instances, 2025. Comprehension of one's own AI-assisted code belongs to `ai_workflow`; this is comprehension of code the builder did not write",
            "role": "key",
            "sources": [
                {
                    "n": 18,
                    "title": "``I Would Have Written My Code Differently': Beginners Struggle to Understand LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/5a84eb0eab1c5a3baf17cc92adcae33b/?utm_source=claude_desktop",
                    "authors": "Yangtian Zi et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What do you expect for the time from the minimum viable product to production?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-51",
            "claim": "Product teams use vibe coding for early front-end prototypes and rarely for production: integration with backends, APIs and deployment pipelines is the main bottleneck after the minimum viable product",
            "grade": "moderate",
            "boundary": "Interviews with 22 product team members in 2025, and a 2026 mixed-methods study of 85 surveyed users. Tools of 2025, models not named",
            "role": "key",
            "sources": [
                {
                    "n": 44,
                    "title": "Vibe Coding in Product Teams: Reconfiguring AI-Assisted Workflows, Prototyping, and Collaboration",
                    "url": "https://consensus.app/papers/details/6d214776eb2f5e12bfb853b2c1a5a47f/?utm_source=claude_desktop",
                    "authors": "Jie Li et al.",
                    "year": 2025
                },
                {
                    "n": 17,
                    "title": "From Throw-Away to Takeaway: How GenAI and Vibe Coding Accelerate Prototyping Across Technical Skill Levels",
                    "url": "https://consensus.app/papers/details/d61fd0859c28525f9aa4ebd266222457/?utm_source=claude_desktop",
                    "authors": "Charlotte Kobiella et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What do you expect from the first accessibility check of the finished website?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-77",
            "claim": "Websites built from prompts mostly ship with accessibility failures: 84 percent of ChatGPT-built sites from 88 developers had violations, and AI design tools and website builders produced contrast, target size and screen reader problems",
            "grade": "moderate",
            "boundary": "GPT-3.5 in 2024, five AI design tools with 50 UIs in 2025, three generative website builders tested with a screen reader in 2024, and the LLM-built sites of 20 professional developers in 2026 with consistent structural failures. `-19` holds one clinical app's accessibility failures",
            "role": "key",
            "sources": [
                {
                    "n": 74,
                    "title": "Does ChatGPT Generate Accessible Code? Investigating Accessibility Challenges in LLM-Generated Source Code",
                    "url": "https://consensus.app/papers/details/3caf2b568f5d512a8df29a698c6e449f/?utm_source=claude_desktop",
                    "authors": "Wajdi M. Aljedaani et al.",
                    "year": 2024
                },
                {
                    "n": 73,
                    "title": "Insights and Implications of Evaluating Accessibility Compliance in AI-Generated Web Interfaces",
                    "url": "https://consensus.app/papers/details/ea679cdb2c045717a213857e7890976d/?utm_source=claude_desktop",
                    "authors": "Alexandra E. Gurita et al.",
                    "year": 2025
                },
                {
                    "n": 76,
                    "title": "Constructing Websites with Generative AI Tools: The Accessibility of Their Workflows and Products for Users With Disabilities",
                    "url": "https://consensus.app/papers/details/9e57eb0e5beb55bcbc501efc5b39cb14/?utm_source=claude_desktop",
                    "authors": "Zsuzsanna B. Palmer et al.",
                    "year": 2024
                },
                {
                    "n": 75,
                    "title": "A Multi-Agent Framework for Accessible Web Code Generation",
                    "url": "https://consensus.app/papers/details/2689694facab53c28c443e9bf3a1889f/?utm_source=claude_desktop",
                    "authors": "Wajdi M. Aljedaani et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What do you expect from the larger window if you keep your way of work?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-86",
            "claim": "As a project grows, builders manage the model's context on purpose: developers in real IDE chat sessions start new sessions to refresh context and keep plans in persistent files, and in one 108,000-line build agents lost coherence across sessions until project knowledge was written down",
            "grade": "moderate",
            "boundary": "11,579 Cursor and GitHub Copilot sessions from 899 developers, 2025 to 2026, and a 2026 experience report of 283 sessions over 70 days of part-time work by one developer. How to write the plan file belongs to `agent_specs`, and drift within one conversation belongs to `prompting`",
            "role": "key",
            "sources": [
                {
                    "n": 47,
                    "title": "Programming by Chat: A Large-Scale Behavioral Analysis of 11,579 Real-World AI-Assisted IDE Sessions",
                    "url": "https://consensus.app/papers/details/be53f8f1a48755b5b6f553e577e118d1/?utm_source=claude_desktop",
                    "authors": "Ningzhi Tang et al.",
                    "year": 2026
                },
                {
                    "n": 107,
                    "title": "Codified Context: Infrastructure for AI Agents in a Complex Codebase",
                    "url": "https://consensus.app/papers/details/a23f5ad94e6b5748bb792aaebb1ed38d/?utm_source=claude_desktop",
                    "authors": "Aristidis Vasilopoulos",
                    "year": 2026
                }
            ]
        }
    ],
    "What do you expect from the second AI app builder?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-12",
            "claim": "AI app builder platforms produce polished user interfaces over absent or broken backends, and none scored above 60 percent on engineering quality",
            "grade": "moderate",
            "boundary": "Six platforms, three domains and 18 evaluation cells in 2026, with concurrency handling as low as 6 percent. The authors call it descriptive of the sample. The same study's security scores belong to `security`",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "SWE-WebDevBench: Evaluating Coding Agent Application Platforms as Virtual Software Agencies",
                    "url": "https://consensus.app/papers/details/35cdab80e1cc59319da599551403d2d2/?utm_source=claude_desktop",
                    "authors": "Siddhant Saxena et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What do you expect in the next messages of most of these students?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-82",
            "claim": "Novices who ask an AI for debugging help mostly send short requests with little context: many debugging queries gave no description of the problem or the intended behavior, and ChatGPT users wrote brief zero-shot prompts and rarely refined them",
            "grade": "moderate",
            "boundary": "More than 2,500 queries from 52 students to an LLM teaching assistant over a 2023 semester, GPT-3.5 era, and a 2025 lab study of 20 introductory students with ChatGPT. Students on course tasks, not builders of whole apps",
            "role": "key",
            "sources": [
                {
                    "n": 98,
                    "title": "Patterns of Student Help-Seeking When Using a Large Language Model-Powered Programming Assistant",
                    "url": "https://consensus.app/papers/details/800c3bd08370555a9b77ad822afb541f/?utm_source=claude_desktop",
                    "authors": "Brad Sheese et al.",
                    "year": 2023
                },
                {
                    "n": 99,
                    "title": "Outcomes, Perceptions, and Interaction Strategies of Novice Programmers Studying with ChatGPT",
                    "url": "https://consensus.app/papers/details/f06a52424bda5915ad8c5d3aec31e5e1/?utm_source=claude_desktop",
                    "authors": "Jacob Penney et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What do you expect most of these students to do after a failed test?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-88",
            "claim": "When a generated program is wrong, novices add detail to the request instead of starting over or reading the code: beginners kept extending a failing prompt even when a fresh one would have worked better, and students whose prompts failed clarified their intent instead of tracing the code or the failing tests",
            "grade": "moderate",
            "boundary": "120 beginning coders with a code model of 2023, whose prompting did not improve during the study, and more than 900 CS1 students with GPT-4o mini in 2026. `-61` holds the choice between editing and re-prompting by bug source",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "How Beginning Programmers and Code LLMs (Mis)read Each Other",
                    "url": "https://consensus.app/papers/details/a9c70cabee965d588b487af42c2b6b65/?utm_source=claude_desktop",
                    "authors": "S. Nguyen et al.",
                    "year": 2024
                },
                {
                    "n": 108,
                    "title": "Understanding Student Perceptions, Mistakes, and Debugging Approaches when Solving Natural Language Programming Tasks",
                    "url": "https://consensus.app/papers/details/6dc5b18b8caf5840b21076403f948d05/?utm_source=claude_desktop",
                    "authors": "K. Riegel et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What do you expect the physicist to report about most of the accepted scripts?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-74",
            "claim": "Generated code that runs can still be scientifically wrong: LAMMPS input scripts from eight LLMs passed the parser 91 percent of the time, yet only 1 of 80 scripts for the most complex prompt was fully correct",
            "grade": "moderate",
            "boundary": "One 2026 molecular dynamics evaluation of eight state-of-the-art models, a 2025 benchmark of open-source LLMs writing scientific analysis code that found frequent failures and misleading results, and a 2026 chart study in which many failures showed only after rendering. Domain-specific scientific code",
            "role": "key",
            "sources": [
                {
                    "n": 77,
                    "title": "Evaluating LLM-generated code for domain-specific languages: molecular dynamics with LAMMPS",
                    "url": "https://consensus.app/papers/details/3de8fe41aa605c18acfb634ec3724470/?utm_source=claude_desktop",
                    "authors": "Ethan W. Holbrook et al.",
                    "year": 2026
                },
                {
                    "n": 78,
                    "title": "Toward Automated and Trustworthy Scientific Analysis and Visualization with LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/95ee7fe6177159c3824afb8dc30e0db8/?utm_source=claude_desktop",
                    "authors": "Apu Kumar Chakroborti et al.",
                    "year": 2025
                },
                {
                    "n": 79,
                    "title": "Generating Statistical Charts with Validation-Driven LLM Workflows",
                    "url": "https://consensus.app/papers/details/ed746e3eca2852f181d7c61b2dfe5886/?utm_source=claude_desktop",
                    "authors": "Pavlin G. Poličar et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What do you expect the teacher to find with the 18 exercises?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-90",
            "claim": "On small, well-specified exercises, a person who rewords the request or gives feedback recovers most first-attempt failures: Copilot solved about half of 166 CS1 problems first time and 60 percent of the rest after natural-language changes, and ChatGPT went from 75.5 to 97.3 percent of 184 bioinformatics exercises within seven attempts",
            "grade": "moderate",
            "boundary": "Codex-based Copilot in 2022 and ChatGPT in 2023, with the researchers, not novices, writing the feedback. Bounds the folklore `-26`: the gain holds for small exercises, not for whole apps or complex web tasks (`-25`)",
            "role": "key",
            "sources": [
                {
                    "n": 112,
                    "title": "Conversing with Copilot: Exploring Prompt Engineering for Solving CS1 Problems Using Natural Language",
                    "url": "https://consensus.app/papers/details/bf41633b79075a9db98028d97f152bde/?utm_source=claude_desktop",
                    "authors": "Paul Denny et al.",
                    "year": 2022
                },
                {
                    "n": 113,
                    "title": "Evaluating a large language model's ability to solve programming exercises from an introductory bioinformatics course",
                    "url": "https://consensus.app/papers/details/7d25030ee65d5c30b0bc1ea0db068f2a/?utm_source=claude_desktop",
                    "authors": "Stephen R. Piccolo et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What do you expect when the second site gets the same accessibility check?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-77",
            "claim": "Websites built from prompts mostly ship with accessibility failures: 84 percent of ChatGPT-built sites from 88 developers had violations, and AI design tools and website builders produced contrast, target size and screen reader problems",
            "grade": "moderate",
            "boundary": "GPT-3.5 in 2024, five AI design tools with 50 UIs in 2025, three generative website builders tested with a screen reader in 2024, and the LLM-built sites of 20 professional developers in 2026 with consistent structural failures. `-19` holds one clinical app's accessibility failures",
            "role": "key",
            "sources": [
                {
                    "n": 74,
                    "title": "Does ChatGPT Generate Accessible Code? Investigating Accessibility Challenges in LLM-Generated Source Code",
                    "url": "https://consensus.app/papers/details/3caf2b568f5d512a8df29a698c6e449f/?utm_source=claude_desktop",
                    "authors": "Wajdi M. Aljedaani et al.",
                    "year": 2024
                },
                {
                    "n": 73,
                    "title": "Insights and Implications of Evaluating Accessibility Compliance in AI-Generated Web Interfaces",
                    "url": "https://consensus.app/papers/details/ea679cdb2c045717a213857e7890976d/?utm_source=claude_desktop",
                    "authors": "Alexandra E. Gurita et al.",
                    "year": 2025
                },
                {
                    "n": 76,
                    "title": "Constructing Websites with Generative AI Tools: The Accessibility of Their Workflows and Products for Users With Disabilities",
                    "url": "https://consensus.app/papers/details/9e57eb0e5beb55bcbc501efc5b39cb14/?utm_source=claude_desktop",
                    "authors": "Zsuzsanna B. Palmer et al.",
                    "year": 2024
                },
                {
                    "n": 75,
                    "title": "A Multi-Agent Framework for Accessible Web Code Generation",
                    "url": "https://consensus.app/papers/details/2689694facab53c28c443e9bf3a1889f/?utm_source=claude_desktop",
                    "authors": "Wajdi M. Aljedaani et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What do you measure to test the trust of your manager in this check?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-21",
            "claim": "People who cannot program cannot reliably verify AI-generated code: business users warned that the AI errs still missed critical flaws, many needing no technical knowledge, and step-by-step reformatting helped only partly",
            "grade": "moderate",
            "boundary": "A 2025 survey study of marketing and sales professionals, with consistent results for beginners judging generated code and editing prompts in 2024 and 2025",
            "role": "key",
            "sources": [
                {
                    "n": 20,
                    "title": "Non-programmers Assessing AI-Generated Code: A Case Study of Business Users Analyzing Data",
                    "url": "https://consensus.app/papers/details/c6df620bacce5373b04ae98724bee5df/?utm_source=claude_desktop",
                    "authors": "Yuvraj Virk et al.",
                    "year": 2025
                },
                {
                    "n": 18,
                    "title": "``I Would Have Written My Code Differently': Beginners Struggle to Understand LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/5a84eb0eab1c5a3baf17cc92adcae33b/?utm_source=claude_desktop",
                    "authors": "Yangtian Zi et al.",
                    "year": 2025
                },
                {
                    "n": 19,
                    "title": "How Beginning Programmers and Code LLMs (Mis)read Each Other",
                    "url": "https://consensus.app/papers/details/a9c70cabee965d588b487af42c2b6b65/?utm_source=claude_desktop",
                    "authors": "S. Nguyen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What do you tell a manager who asks why the reports doubled in May?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-71",
            "claim": "Breaking AI-generated data analysis into visible steps helps people check it: step-wise or phase-wise decomposition, helper columns and visual traces of the code made errors easier to find than a chat reply with raw code",
            "grade": "moderate",
            "boundary": "Four small within-subjects studies from 2023 to 2025 (n=18, 24, 12 and 18) with code generators of those years, and a 2025 survey in which step formatting helped business users only partly (`-21`). Research prototypes, not commercial builders",
            "role": "key",
            "sources": [
                {
                    "n": 66,
                    "title": "Improving Steering and Verification in AI-Assisted Data Analysis with Interactive Task Decomposition",
                    "url": "https://consensus.app/papers/details/ed5b7a945b105795b4c5f28b4cac8954/?utm_source=claude_desktop",
                    "authors": "Majeed Kazemitabaar et al.",
                    "year": 2024
                },
                {
                    "n": 67,
                    "title": "COLDECO: An End User Spreadsheet Inspection Tool for AI-Generated Code",
                    "url": "https://consensus.app/papers/details/39f013a87a9b59eda24327d499698d32/?utm_source=claude_desktop",
                    "authors": "Kasra Ferdowsi et al.",
                    "year": 2023
                },
                {
                    "n": 68,
                    "title": "WaitGPT: Monitoring and Steering Conversational LLM Agent in Data Analysis with On-the-Fly Code Visualization",
                    "url": "https://consensus.app/papers/details/643565c558af5c2b9faac3494983c313/?utm_source=claude_desktop",
                    "authors": "Liwenhan Xie et al.",
                    "year": 2024
                },
                {
                    "n": 69,
                    "title": "ViseGPT: Towards Better Alignment of LLM-generated Data Wrangling Scripts and User Prompts",
                    "url": "https://consensus.app/papers/details/7d759f0b06f75f4a9543daba9dc6f122/?utm_source=claude_desktop",
                    "authors": "Jiajun Zhu et al.",
                    "year": 2025
                },
                {
                    "n": 20,
                    "title": "Non-programmers Assessing AI-Generated Code: A Case Study of Business Users Analyzing Data",
                    "url": "https://consensus.app/papers/details/c6df620bacce5373b04ae98724bee5df/?utm_source=claude_desktop",
                    "authors": "Yuvraj Virk et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What do you think of 28 passes as the forecast for framework D?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-42",
            "claim": "Generated backends fail more in less popular or convention-heavy frameworks than in minimal ones",
            "grade": "moderate",
            "boundary": "BaxBench, 392 backend tasks in 2025 with OpenAI o1 best at 62 percent correct, and the 2026 constraint study in eight frameworks. BaxBench's exploit rates belong to `security`",
            "role": "key",
            "sources": [
                {
                    "n": 39,
                    "title": "BaxBench: Can LLMs Generate Correct and Secure Backends?",
                    "url": "https://consensus.app/papers/details/046eb2c4cf59547aacae99126b39b877/?utm_source=claude_desktop",
                    "authors": "Mark Vero et al.",
                    "year": 2025
                },
                {
                    "n": 25,
                    "title": "Constraint Decay: The Fragility of LLM Agents in Backend Code Generation",
                    "url": "https://consensus.app/papers/details/3fc44ce403e255d69c38aba9dd9aee20/?utm_source=claude_desktop",
                    "authors": "Francesco Dente et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does the 2025 and 2026 evidence favor?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-80",
            "claim": "Deployment configuration is a weak step in going live: six LLMs produced deployable infrastructure templates on the first attempt 20.8 to 30.2 percent of the time, and seven models later resolved 52.9 to 75 percent of deployment tasks, with service readiness the largest failure stage",
            "grade": "moderate",
            "boundary": "DPIaC-Eval with 153 cloud scenarios in 2025, and FDE-Bench with 136 Docker, Compose and Kubernetes tasks in 2026. The security compliance rate of the templates belongs to `security`",
            "role": "key",
            "sources": [
                {
                    "n": 92,
                    "title": "Deployability-Centric Infrastructure-as-Code Generation: Fail, Learn, Refine, and Succeed through LLM-Empowered DevOps Simulation",
                    "url": "https://consensus.app/papers/details/b0dd04e49da75fdb861abeba5284538f/?utm_source=claude_desktop",
                    "authors": "Tianyi Zhang et al.",
                    "year": 2025
                },
                {
                    "n": 93,
                    "title": "FDE-Bench: Evaluating LLM Agents for Deployment Environment Configuration",
                    "url": "https://consensus.app/papers/details/09e6de89ed9e59b0a7e878ffe53c62f0/?utm_source=claude_desktop",
                    "authors": "Wei-Hang Ding et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does the 2025 evidence say about that plan?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-78",
            "claim": "Asking for accessibility in the prompt does not make a generated site accessible: with ChatGPT and Claude it reduced violations but semantic barriers persisted, and across five AI design tools it did not improve compliance",
            "grade": "moderate",
            "boundary": "Two 2025 evaluations against WCAG 2.1, of chat models and of AI design tools of that year",
            "role": "key",
            "sources": [
                {
                    "n": 72,
                    "title": "When LLM-Generated Code Perpetuates User Interface Accessibility Barriers, How Can We Break the Cycle?",
                    "url": "https://consensus.app/papers/details/1687986cdbbf5bbb89b6ecc1055caeaf/?utm_source=claude_desktop",
                    "authors": "Alexandra E. Gurita et al.",
                    "year": 2025
                },
                {
                    "n": 73,
                    "title": "Insights and Implications of Evaluating Accessibility Compliance in AI-Generated Web Interfaces",
                    "url": "https://consensus.app/papers/details/ea679cdb2c045717a213857e7890976d/?utm_source=claude_desktop",
                    "authors": "Alexandra E. Gurita et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does the check of the sales manager show about the two queries?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-75",
            "claim": "Checking behavior on concrete inputs lets people judge programs they cannot read: non-programmers choosing between the outputs of candidate SQL programs on chosen inputs matched expert annotators at 75 percent accuracy",
            "grade": "moderate",
            "boundary": "A 2022 text-to-SQL study with Codex candidates, and a 2025 study of 18 users in which tests generated from prompt constraints and shown visually improved detection of issues in LLM data-wrangling scripts",
            "role": "key",
            "sources": [
                {
                    "n": 80,
                    "title": "Non-Programmers Can Label Programs Indirectly via Active Examples: A Case Study with Text-to-SQL",
                    "url": "https://consensus.app/papers/details/534314a818b45f41b3ca6c2210610cd0/?utm_source=claude_desktop",
                    "authors": "Ruiqi Zhong et al.",
                    "year": 2022
                },
                {
                    "n": 69,
                    "title": "ViseGPT: Towards Better Alignment of LLM-generated Data Wrangling Scripts and User Prompts",
                    "url": "https://consensus.app/papers/details/7d759f0b06f75f4a9543daba9dc6f122/?utm_source=claude_desktop",
                    "authors": "Jiajun Zhu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does the discovery show about the app in these 17 cases?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-19",
            "claim": "The most consequential defects in deployed AI-built tools are silent: plausible but incomplete or incorrect outputs, not crashes",
            "grade": "moderate",
            "boundary": "Two 2026 single-case reports. A clinician-built app passed all 78 automated cases and scored 92 on usability, yet independent review corrected 17 expected results and found a privacy breach. A research catalog built with a coding agent failed silently. Models not named",
            "role": "key",
            "sources": [
                {
                    "n": 21,
                    "title": "Clinician-led, AI-assisted clinical software development: multi-domain verification of a deployed ePROM application.",
                    "url": "https://consensus.app/papers/details/901e5c8cd2215893a3bb439aa5059b3e/?utm_source=claude_desktop",
                    "authors": "A. Munuera et al.",
                    "year": 2026
                },
                {
                    "n": 22,
                    "title": "Building a research-software catalog with a coding agent: from hackathon prototype to public deployment",
                    "url": "https://consensus.app/papers/details/72f2cef22cdd579b86c41d34852cee6f/?utm_source=claude_desktop",
                    "authors": "Kazuyoshi Yoshimi et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-20",
            "claim": "If the users like the app and its tests pass, the app is correct",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: high usability scores and a fully passing automated suite coexisted with wrong clinical results, accessibility failures and a broken privacy claim, and the worst agent-built failures produced plausible outputs. 2026 case reports",
            "role": "distractor",
            "sources": [
                {
                    "n": 21,
                    "title": "Clinician-led, AI-assisted clinical software development: multi-domain verification of a deployed ePROM application.",
                    "url": "https://consensus.app/papers/details/901e5c8cd2215893a3bb439aa5059b3e/?utm_source=claude_desktop",
                    "authors": "A. Munuera et al.",
                    "year": 2026
                },
                {
                    "n": 22,
                    "title": "Building a research-software catalog with a coding agent: from hackathon prototype to public deployment",
                    "url": "https://consensus.app/papers/details/72f2cef22cdd579b86c41d34852cee6f/?utm_source=claude_desktop",
                    "authors": "Kazuyoshi Yoshimi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does the new process with five versions change for the users?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-98",
            "claim": "A successful build hides whether a generated mobile app works: the best of 12 LLMs made 18.8 percent of 101 Android apps functionally correct, and OpenHarmony apps built in 95 to 100 percent of tasks while only 48 to 58 percent completed the task",
            "grade": "moderate",
            "boundary": "AppForge in 2025, where GPT-5 was the best model. SWE-Bench Mobile in 2026, 22 agent and model configurations with a best of 12 percent and up to a sixfold gap from agent design. OpenHarmony Bench in 2026 with eight LLMs",
            "role": "key",
            "sources": [
                {
                    "n": 129,
                    "title": "AppForge: From Assistant to Independent Developer - Are GPTs Ready for Software Development?",
                    "url": "https://consensus.app/papers/details/893e53d3e56e59b7a5d1ad13bb688962/?utm_source=claude_desktop",
                    "authors": "De-Zhi Ran et al.",
                    "year": 2025
                },
                {
                    "n": 130,
                    "title": "SWE-Bench Mobile: Can Large Language Model Agents Develop Industry-Level Mobile Applications?",
                    "url": "https://consensus.app/papers/details/53522630f0785284ad1c98b3b480543a/?utm_source=claude_desktop",
                    "authors": "Mu-Xin Tian et al.",
                    "year": 2026
                },
                {
                    "n": 131,
                    "title": "OpenHarmony Bench: Evaluating LLMs and Coding Agents on OpenHarmony App Development",
                    "url": "https://consensus.app/papers/details/ffcfbec174e756838c645b2a702578c1/?utm_source=claude_desktop",
                    "authors": "Li Li et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does the result of the first platform show about the 85 failures on the second?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-35",
            "claim": "Even with deployment abstracted away, an LLM built and deployed working code for 71.47 percent of real prompts from non-technical users, against 88.99 percent for humans",
            "grade": "moderate",
            "boundary": "One 2025 study with GPT-4o on a function-as-a-service platform. An existing LLM app platform reached 14.55 percent on the same prompts",
            "role": "key",
            "sources": [
                {
                    "n": 32,
                    "title": "LLM4FaaS: No-Code Application Development using LLMs and FaaS",
                    "url": "https://consensus.app/papers/details/ce8cdfdc82b851378b339011375d796f/?utm_source=claude_desktop",
                    "authors": "Minghe Wang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does the review support about vibe coding in production?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-09",
            "claim": "The evidence for vibe coding is strongest for prototypes and user-interface work and weakest for production, data-intensive and safety-critical use, where maintainability evidence remains limited",
            "grade": "moderate",
            "boundary": "A multivocal review of 28 peer-reviewed and 19 grey sources to October 2025, and a 2026 mixed-methods study of 85 surveyed users and 39 interviews. Describes where evidence exists, not a measured failure rate",
            "role": "key",
            "sources": [
                {
                    "n": 12,
                    "title": "Vibe Coding in Software Development: A Multivocal Literature Review",
                    "url": "https://consensus.app/papers/details/772ef77321155db0a9f76a22319e4ac5/?utm_source=claude_desktop",
                    "authors": "Shahbaz Siddeeq et al.",
                    "year": 2026
                },
                {
                    "n": 17,
                    "title": "From Throw-Away to Takeaway: How GenAI and Vibe Coding Accelerate Prototyping Across Technical Skill Levels",
                    "url": "https://consensus.app/papers/details/d61fd0859c28525f9aa4ebd266222457/?utm_source=claude_desktop",
                    "authors": "Charlotte Kobiella et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does the second report show about the new descriptions?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-73",
            "claim": "A generated interface can pass automated accessibility checks and still fail screen reader users: 300 UIs from three commercial models held 541 semantic violations, such as meaningless alt text, that syntactic checkers cannot see",
            "grade": "moderate",
            "boundary": "A 2026 analysis of 300 LLM-generated UIs, and a 2025 evaluation of ChatGPT and Claude output in which expert review found semantic structure barriers that persisted. Models of 2025 to 2026",
            "role": "key",
            "sources": [
                {
                    "n": 71,
                    "title": "Measuring the Semantic Accessibility Gap in LLM-Generated Web UIs",
                    "url": "https://consensus.app/papers/details/b1992cfc801159e585ac1bf1c28e00b7/?utm_source=claude_desktop",
                    "authors": "Tommaso Calò et al.",
                    "year": 2026
                },
                {
                    "n": 72,
                    "title": "When LLM-Generated Code Perpetuates User Interface Accessibility Barriers, How Can We Break the Cycle?",
                    "url": "https://consensus.app/papers/details/1687986cdbbf5bbb89b6ecc1055caeaf/?utm_source=claude_desktop",
                    "authors": "Alexandra E. Gurita et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What does the survey show about the speed of their repairs?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-27",
            "claim": "An LLM's plain-language explanation of an error makes novices feel the error is clearer without making them fix it faster: GPT-4 explanations beat compiler messages in 1 of 6 tasks",
            "grade": "moderate",
            "boundary": "A 2024 within-subjects study of 106 students with GPT-4, and a 2026 crowdsourced study of 103 participants in which perceived gains did not reach objective debugging performance",
            "role": "key",
            "sources": [
                {
                    "n": 30,
                    "title": "Not the Silver Bullet: LLM-enhanced Programming Error Messages are Ineffective in Practice",
                    "url": "https://consensus.app/papers/details/f11d7917f8695359b5b87557d5ca6427/?utm_source=claude_desktop",
                    "authors": "Eddie Antonio Santos et al.",
                    "year": 2024
                },
                {
                    "n": 31,
                    "title": "Beyond the Traceback: Using LLMs for Adaptive Explanations of Programming Errors",
                    "url": "https://consensus.app/papers/details/2a1528a32d8059c5bf45ad879e98c35a/?utm_source=claude_desktop",
                    "authors": "Alexandru-Radu Moraru et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-28",
            "claim": "Asking the AI to explain an error in plain language is enough for a novice to fix it",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by two controlled studies, 2024 with GPT-4 and 2026: explanations felt better and did not reliably speed up repair",
            "role": "distractor",
            "sources": [
                {
                    "n": 30,
                    "title": "Not the Silver Bullet: LLM-enhanced Programming Error Messages are Ineffective in Practice",
                    "url": "https://consensus.app/papers/details/f11d7917f8695359b5b87557d5ca6427/?utm_source=claude_desktop",
                    "authors": "Eddie Antonio Santos et al.",
                    "year": 2024
                },
                {
                    "n": 31,
                    "title": "Beyond the Traceback: Using LLMs for Adaptive Explanations of Programming Errors",
                    "url": "https://consensus.app/papers/details/2a1528a32d8059c5bf45ad879e98c35a/?utm_source=claude_desktop",
                    "authors": "Alexandru-Radu Moraru et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What does the teacher most likely overlook in this comparison of the two repairs?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-61",
            "claim": "Learners who meet a runnable bug in generated code tend to edit the code directly and succeed more often next attempt, while a wrong program caused by the prompt leads them to refine the prompt",
            "grade": "moderate",
            "boundary": "2,636 sessions from 917 introductory students in a 2026 prompt-centered course with injected bugs. Models not named",
            "role": "key",
            "sources": [
                {
                    "n": 54,
                    "title": "When AI Is Wrong on Purpose: How Students Respond to Buggy GenAI Code",
                    "url": "https://consensus.app/papers/details/34820a39cddd538381316e7fc5518377/?utm_source=claude_desktop",
                    "authors": "K. Riegel et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What else do you need to know about the 300 developers to judge this sentence?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-01",
            "claim": "Vibe coding is a spectrum of practice, not one practice: some builders rely on the AI almost entirely without inspecting code, while others read and adapt what it generates",
            "grade": "moderate",
            "boundary": "Three qualitative studies of 2025 sessions, videos, interviews and forum posts. The models behind the tools are not named in the abstracts",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Building Software by Rolling the Dice: A Qualitative Study of Vibe Coding",
                    "url": "https://consensus.app/papers/details/aad4dd3f2067533d93212a1f064e7f86/?utm_source=claude_desktop",
                    "authors": "Yi-Hung Chou et al.",
                    "year": 2025
                },
                {
                    "n": 2,
                    "title": "Vibe coding: programming through conversation with artificial intelligence",
                    "url": "https://consensus.app/papers/details/cfcc0e2049045418a3d16e9ae06a7317/?utm_source=claude_desktop",
                    "authors": "Advait Sarkar et al.",
                    "year": 2025
                },
                {
                    "n": 9,
                    "title": "Good Vibrations? A Qualitative Study of Co-Creation, Communication, Flow, and Trust in Vibe Coding",
                    "url": "https://consensus.app/papers/details/7e2e4a87462858b8827307f23b5cddf1/?utm_source=claude_desktop",
                    "authors": "V. Pimenova et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What explains why the sessions did not become clearly shorter?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-49",
            "claim": "In 2026 agent workloads the long waits sit at the user: agent turns complete quickly, and the gaps between turns are user idle periods of minutes",
            "grade": "moderate",
            "boundary": "Production GitHub Copilot traces of 3.2 million users in June 2026, and 4,300 Claude Code and Codex sessions in 2026. Bounds `-07`, which measured waiting for the model in 2025 streamed chat sessions",
            "role": "key",
            "sources": [
                {
                    "n": 49,
                    "title": "Agentic Coding in the Wild: Characterizing GitHub Copilot Traces at Production Scale",
                    "url": "https://consensus.app/papers/details/761496a9d6335c0182b96386bb325aaf/?utm_source=claude_desktop",
                    "authors": "Ban-Ruo Liu et al.",
                    "year": 2026
                },
                {
                    "n": 50,
                    "title": "TraceLab: Characterizing Coding Agent Workloads for LLM Serving",
                    "url": "https://consensus.app/papers/details/5f07296280ce53a292ef71a0181417be/?utm_source=claude_desktop",
                    "authors": "Kan Zhu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What happens to the 30 successes when group 2 no longer counts?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-17",
            "claim": "Implementing a feature in an existing repository from a pure natural-language request is hard: the best agent and model pairing succeeded on 29.94 percent of tasks",
            "grade": "moderate",
            "boundary": "FeatBench, two agent frameworks with four leading models of 2025, with pass-to-pass tests guarding against regressions",
            "role": "key",
            "sources": [
                {
                    "n": 15,
                    "title": "FeatBench: Evaluating Coding Agents on Feature Implementation for Vibe Coding",
                    "url": "https://consensus.app/papers/details/c71080e4ca49567ab301358e8d69fad8/?utm_source=claude_desktop",
                    "authors": "Haoru Chen et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What happens to the share of wrong queries in the reports that are sent?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-101",
            "claim": "How a generated database query is shown decides how many errors non-experts catch: with interactive step-by-step explanations, accuracy rose from 48 to 85 percent, against 56 and 67 percent for two earlier correction methods, with no significant gap by expertise",
            "grade": "moderate",
            "boundary": "SQLucid, a 2024 user study with text-to-SQL models of that year. A 2024 study of 26 participants that found existing error-handling mechanisms of limited help, and a 2023 study of 24 participants with editable step explanations. Research prototypes. `-71` holds data analysis, and `-75` holds checks on concrete inputs",
            "role": "key",
            "sources": [
                {
                    "n": 138,
                    "title": "SQLucid: Grounding Natural Language Database Queries with Interactive Explanations",
                    "url": "https://consensus.app/papers/details/c5c21bedf43e572bb6809fa1d6659dc6/?utm_source=claude_desktop",
                    "authors": "Yuan Tian et al.",
                    "year": 2024
                },
                {
                    "n": 139,
                    "title": "Insights into Natural Language Database Query Errors: from Attention Misalignment to User Handling Strategies",
                    "url": "https://consensus.app/papers/details/38f5225188535e22807ecffe03a0776f/?utm_source=claude_desktop",
                    "authors": "Zheng Ning et al.",
                    "year": 2024
                },
                {
                    "n": 140,
                    "title": "Interactive Text-to-SQL Generation via Editable Step-by-Step Explanations",
                    "url": "https://consensus.app/papers/details/3e0a1390b24251a88ef5bcaa4df6e3a0/?utm_source=claude_desktop",
                    "authors": "Yuan Tian et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What in this procedure can hide a slow decline of the service?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-79",
            "claim": "Generated service applications that pass their functional tests degrade under sustained load: in 48- to 50-hour runs, memory grew steadily in most application and environment combinations",
            "grade": "moderate",
            "boundary": "Two studies from one group, 2025 and 2026, with Bolt and other LLM generation platforms on BaxBench backend scenarios. The 2026 study found the same aging patterns in human-written implementations, so the finding is that functional tests miss it, not that generated code ages worse",
            "role": "key",
            "sources": [
                {
                    "n": 90,
                    "title": "Investigating Software Aging in LLM-Generated Software Systems",
                    "url": "https://consensus.app/papers/details/fbf16699f9c6554891a0f18b6010b756/?utm_source=claude_desktop",
                    "authors": "César Santos et al.",
                    "year": 2025
                },
                {
                    "n": 91,
                    "title": "Software Aging in LLM-Generated Applications: Runtime Evidence, Static Analysis, and Human-Written Comparisons",
                    "url": "https://consensus.app/papers/details/14f5375b15be59ab91952b19a91aa874/?utm_source=claude_desktop",
                    "authors": "César Santos et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What is the best answer to your manager about the 12 completed requests?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-17",
            "claim": "Implementing a feature in an existing repository from a pure natural-language request is hard: the best agent and model pairing succeeded on 29.94 percent of tasks",
            "grade": "moderate",
            "boundary": "FeatBench, two agent frameworks with four leading models of 2025, with pass-to-pass tests guarding against regressions",
            "role": "key",
            "sources": [
                {
                    "n": 15,
                    "title": "FeatBench: Evaluating Coding Agents on Feature Implementation for Vibe Coding",
                    "url": "https://consensus.app/papers/details/c71080e4ca49567ab301358e8d69fad8/?utm_source=claude_desktop",
                    "authors": "Haoru Chen et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What is the main risk of the weekly rule for this goal?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-83",
            "claim": "Error help shaped like an expert's explanation speeds novice repair where a stock LLM explanation does not: handwritten expert explanations beat GPT-4 in 2024, and GPT-4o tuned to the expert style beat baseline GPT-4o in 2025, although students preferred the baseline",
            "grade": "moderate",
            "boundary": "Two within-subjects studies of CS1 students on six debugging tasks each, 106 students with GPT-4 in 2024 and 80 with GPT-4o in 2025. The task itself affected reruns and failures more than the message style did. Extends `-27`. Learning effects of error feedback belong to `ai_workflow`",
            "role": "key",
            "sources": [
                {
                    "n": 30,
                    "title": "Not the Silver Bullet: LLM-enhanced Programming Error Messages are Ineffective in Practice",
                    "url": "https://consensus.app/papers/details/f11d7917f8695359b5b87557d5ca6427/?utm_source=claude_desktop",
                    "authors": "Eddie Antonio Santos et al.",
                    "year": 2024
                },
                {
                    "n": 100,
                    "title": "It's Dangerous to Prompt Alone! Exploring How Fine-Tuning GPT-4o Affects Novices' Programming Error Resolution",
                    "url": "https://consensus.app/papers/details/e972272ad3ff5c2098fd863c3e68f904/?utm_source=claude_desktop",
                    "authors": "Eddie Antonio Santos et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What is the main weakness of the 130 hours as an estimate?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-31",
            "claim": "Domain experts with little or no coding experience can build working single-purpose tools quickly: an omics analysis platform in under 10 minutes and four prompts, and a clinical inventory app meeting all eight requirements in about 13 hours",
            "grade": "moderate",
            "boundary": "2026 case reports written by the builders, one with Claude Code on Claude Sonnet 4.6. Self-evaluated, narrow scope, and silent on long-term upkeep",
            "role": "key",
            "sources": [
                {
                    "n": 29,
                    "title": "Vibe Coding Omics Data Analysis Applications",
                    "url": "https://consensus.app/papers/details/bb8adcea86e1510ebdfbd942c06debac/?utm_source=claude_desktop",
                    "authors": "Jesse G. Meyer",
                    "year": 2026
                },
                {
                    "n": 16,
                    "title": "AI‐assisted software development for brachytherapy seed inventory management",
                    "url": "https://consensus.app/papers/details/64e604ffba9b52889fbc25460edae9cc/?utm_source=claude_desktop",
                    "authors": "Tong-He Wang et al.",
                    "year": 2026
                },
                {
                    "n": 23,
                    "title": "When end users can build: AI-assisted application development and the new accountability gap in digital health",
                    "url": "https://consensus.app/papers/details/34f30ad83a065b71be43d16148760387/?utm_source=claude_desktop",
                    "authors": "Bo Xie",
                    "year": 2026
                }
            ]
        }
    ],
    "What is the main weakness of this plan?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-03",
            "claim": "What draws people to vibe coding differs by experience: non-developers come for accessibility, novices for learning and experimentation, and professionals use it most in work contexts",
            "grade": "moderate",
            "boundary": "The same 2026 survey as `-02`, with a 2025 grey literature review of 518 first-hand accounts naming speed and accessibility as the main motives",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "From Prompting to Verification: How Experience Shapes Vibe Coding Practices",
                    "url": "https://consensus.app/papers/details/1944aa7fef815a65a0fd1ae510ba7d84/?utm_source=claude_desktop",
                    "authors": "Ahmed Fawzy et al.",
                    "year": 2026
                },
                {
                    "n": 3,
                    "title": "Vibe Coding in Practice: Motivations, Challenges, and a Future Outlook – a Grey Literature Review",
                    "url": "https://consensus.app/papers/details/25d1309b513b50aa90096f0d39d217ed/?utm_source=claude_desktop",
                    "authors": "Ahmed Fawzy et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What is the most likely cause of the daily slowdown?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-79",
            "claim": "Generated service applications that pass their functional tests degrade under sustained load: in 48- to 50-hour runs, memory grew steadily in most application and environment combinations",
            "grade": "moderate",
            "boundary": "Two studies from one group, 2025 and 2026, with Bolt and other LLM generation platforms on BaxBench backend scenarios. The 2026 study found the same aging patterns in human-written implementations, so the finding is that functional tests miss it, not that generated code ages worse",
            "role": "key",
            "sources": [
                {
                    "n": 90,
                    "title": "Investigating Software Aging in LLM-Generated Software Systems",
                    "url": "https://consensus.app/papers/details/fbf16699f9c6554891a0f18b6010b756/?utm_source=claude_desktop",
                    "authors": "César Santos et al.",
                    "year": 2025
                },
                {
                    "n": 91,
                    "title": "Software Aging in LLM-Generated Applications: Runtime Evidence, Static Analysis, and Human-Written Comparisons",
                    "url": "https://consensus.app/papers/details/14f5375b15be59ab91952b19a91aa874/?utm_source=claude_desktop",
                    "authors": "César Santos et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What is the most likely cause of the empty list?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-44",
            "claim": "Agents asked to build a website tend to generate the frontend only, and fancy visual effects mask missing data processing and storage",
            "grade": "moderate",
            "boundary": "FullStack-Bench with frontend, backend and database tests, 2026, and six app builder platforms in 2026. Models of 2026",
            "role": "key",
            "sources": [
                {
                    "n": 41,
                    "title": "FullStack-Agent: Enhancing Agentic Full-Stack Web Coding via Development-Oriented Testing and Repository Back-Translation",
                    "url": "https://consensus.app/papers/details/2e87a7752c1d51e4945b0707cb6b8b31/?utm_source=claude_desktop",
                    "authors": "Zi-Mu Lu et al.",
                    "year": 2026
                },
                {
                    "n": 11,
                    "title": "SWE-WebDevBench: Evaluating Coding Agent Application Platforms as Virtual Software Agencies",
                    "url": "https://consensus.app/papers/details/35cdab80e1cc59319da599551403d2d2/?utm_source=claude_desktop",
                    "authors": "Siddhant Saxena et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What is the most likely cause of the fault in the price filter?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-76",
            "claim": "Handing the check of a generated web app to an AI testing agent is not yet reliable: every vision-language model tested performed poorly at finding the annotated bugs in 102 AI-generated web apps, and an agent tester's bug reports on 120 websites were 85 percent false positives",
            "grade": "moderate",
            "boundary": "A 2026 benchmark of 102 AI-generated web applications with mainstream vision-language models, and a 2025 agent-based tester on 120 human-built academic websites. The builder's delegation of a check stays here; model self-verification belongs to `llm_fundamentals`",
            "role": "key",
            "sources": [
                {
                    "n": 96,
                    "title": "Framework and Benchmark for Code-Driven Agentic Testing in Web Development",
                    "url": "https://consensus.app/papers/details/43612ac6201350cfbdea39449e14bb66/?utm_source=claude_desktop",
                    "authors": "Bin Hong et al.",
                    "year": 2026
                },
                {
                    "n": 97,
                    "title": "AI Agents for Web Testing: A Case Study in the Wild",
                    "url": "https://consensus.app/papers/details/aae8d27dd61558c68c27c05707f13ed2/?utm_source=claude_desktop",
                    "authors": "Naimeng Ye et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What is the most likely cause of the lost booking?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-44",
            "claim": "Agents asked to build a website tend to generate the frontend only, and fancy visual effects mask missing data processing and storage",
            "grade": "moderate",
            "boundary": "FullStack-Bench with frontend, backend and database tests, 2026, and six app builder platforms in 2026. Models of 2026",
            "role": "key",
            "sources": [
                {
                    "n": 41,
                    "title": "FullStack-Agent: Enhancing Agentic Full-Stack Web Coding via Development-Oriented Testing and Repository Back-Translation",
                    "url": "https://consensus.app/papers/details/2e87a7752c1d51e4945b0707cb6b8b31/?utm_source=claude_desktop",
                    "authors": "Zi-Mu Lu et al.",
                    "year": 2026
                },
                {
                    "n": 11,
                    "title": "SWE-WebDevBench: Evaluating Coding Agent Application Platforms as Virtual Software Agencies",
                    "url": "https://consensus.app/papers/details/35cdab80e1cc59319da599551403d2d2/?utm_source=claude_desktop",
                    "authors": "Siddhant Saxena et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What is the most likely cause of the missing orders?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-12",
            "claim": "AI app builder platforms produce polished user interfaces over absent or broken backends, and none scored above 60 percent on engineering quality",
            "grade": "moderate",
            "boundary": "Six platforms, three domains and 18 evaluation cells in 2026, with concurrency handling as low as 6 percent. The authors call it descriptive of the sample. The same study's security scores belong to `security`",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "SWE-WebDevBench: Evaluating Coding Agent Application Platforms as Virtual Software Agencies",
                    "url": "https://consensus.app/papers/details/35cdab80e1cc59319da599551403d2d2/?utm_source=claude_desktop",
                    "authors": "Siddhant Saxena et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-11",
            "claim": "A vibe-coded app that works in the demo is close to production ready",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: app builder platforms showed a steep production-readiness cliff, the best frontier models built fully working apps under two thirds of the time, and deployed builder-made tools carried defects that only an independent audit found. 2025 and 2026 tools",
            "role": "distractor",
            "sources": [
                {
                    "n": 11,
                    "title": "SWE-WebDevBench: Evaluating Coding Agent Application Platforms as Virtual Software Agencies",
                    "url": "https://consensus.app/papers/details/35cdab80e1cc59319da599551403d2d2/?utm_source=claude_desktop",
                    "authors": "Siddhant Saxena et al.",
                    "year": 2026
                },
                {
                    "n": 13,
                    "title": "Vibe Code Bench: Evaluating AI Models on End-to-End Web Application Development",
                    "url": "https://consensus.app/papers/details/3a5167cbba275188ab1f07f6421ce910/?utm_source=claude_desktop",
                    "authors": "H. Tran et al.",
                    "year": 2026
                },
                {
                    "n": 21,
                    "title": "Clinician-led, AI-assisted clinical software development: multi-domain verification of a deployed ePROM application.",
                    "url": "https://consensus.app/papers/details/901e5c8cd2215893a3bb439aa5059b3e/?utm_source=claude_desktop",
                    "authors": "A. Munuera et al.",
                    "year": 2026
                },
                {
                    "n": 22,
                    "title": "Building a research-software catalog with a coding agent: from hackathon prototype to public deployment",
                    "url": "https://consensus.app/papers/details/72f2cef22cdd579b86c41d34852cee6f/?utm_source=claude_desktop",
                    "authors": "Kazuyoshi Yoshimi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What is the most likely cause of the missing records?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-19",
            "claim": "The most consequential defects in deployed AI-built tools are silent: plausible but incomplete or incorrect outputs, not crashes",
            "grade": "moderate",
            "boundary": "Two 2026 single-case reports. A clinician-built app passed all 78 automated cases and scored 92 on usability, yet independent review corrected 17 expected results and found a privacy breach. A research catalog built with a coding agent failed silently. Models not named",
            "role": "key",
            "sources": [
                {
                    "n": 21,
                    "title": "Clinician-led, AI-assisted clinical software development: multi-domain verification of a deployed ePROM application.",
                    "url": "https://consensus.app/papers/details/901e5c8cd2215893a3bb439aa5059b3e/?utm_source=claude_desktop",
                    "authors": "A. Munuera et al.",
                    "year": 2026
                },
                {
                    "n": 22,
                    "title": "Building a research-software catalog with a coding agent: from hackathon prototype to public deployment",
                    "url": "https://consensus.app/papers/details/72f2cef22cdd579b86c41d34852cee6f/?utm_source=claude_desktop",
                    "authors": "Kazuyoshi Yoshimi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What is the most likely cause of the poor fit between the parts of this team?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-94",
            "claim": "In teams that build with generative AI, how the team works decides the result more than technical expertise or access to AI: hackathon success depended on team structure and communication, not computational expertise, and strong teamwork beat AI access in team experiments",
            "grade": "moderate",
            "boundary": "A four-week student hackathon in 2025, a 2026 multi-institution study with team experiments of 47 students, and ten design teams of 40 students in 2026, where the technically stronger teams used AI for technical support. Models mostly not named. Teams, not solo builders",
            "role": "key",
            "sources": [
                {
                    "n": 118,
                    "title": "The role of generative AI in collaborative problem-solving of authentic challenges",
                    "url": "https://consensus.app/papers/details/f33e3b63f9ea542090a9c3c3dfff4b79/?utm_source=claude_desktop",
                    "authors": "Nancy W. Y. Law et al.",
                    "year": 2025
                },
                {
                    "n": 119,
                    "title": "Managing generative AI as organizational change: evidence from a multi-institutional study in education",
                    "url": "https://consensus.app/papers/details/8c0957b838785706ab3a73178f138152/?utm_source=claude_desktop",
                    "authors": "Tilia Stingl de Vasconcelos Guedes et al.",
                    "year": 2026
                },
                {
                    "n": 120,
                    "title": "Triadic Human–AI Collaboration in Technical Implementation for Creative Design: Cognitive Load, Team Workload, and Performance Analysis",
                    "url": "https://consensus.app/papers/details/a30b248306fa5eb5b32ccda92a075f4b/?utm_source=claude_desktop",
                    "authors": "Qian-Hui Wei et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What is the most likely cause of the wrong dates?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-15",
            "claim": "Errors compound when a model extends code it generated itself: seven of nine models degraded in the Vibe-on-Vibe setting, with complete failure rates rising sharply",
            "grade": "moderate",
            "boundary": "ViBench, nine models including Claude Opus 4.6 and GPT-5.2, 105 artifacts, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "ViBench: A Benchmark on Vibe Coding",
                    "url": "https://consensus.app/papers/details/4a04e957c78c590fa70438e5f521660f/?utm_source=claude_desktop",
                    "authors": "P. Zhong et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What is the most likely cause?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-73",
            "claim": "A generated interface can pass automated accessibility checks and still fail screen reader users: 300 UIs from three commercial models held 541 semantic violations, such as meaningless alt text, that syntactic checkers cannot see",
            "grade": "moderate",
            "boundary": "A 2026 analysis of 300 LLM-generated UIs, and a 2025 evaluation of ChatGPT and Claude output in which expert review found semantic structure barriers that persisted. Models of 2025 to 2026",
            "role": "key",
            "sources": [
                {
                    "n": 71,
                    "title": "Measuring the Semantic Accessibility Gap in LLM-Generated Web UIs",
                    "url": "https://consensus.app/papers/details/b1992cfc801159e585ac1bf1c28e00b7/?utm_source=claude_desktop",
                    "authors": "Tommaso Calò et al.",
                    "year": 2026
                },
                {
                    "n": 72,
                    "title": "When LLM-Generated Code Perpetuates User Interface Accessibility Barriers, How Can We Break the Cycle?",
                    "url": "https://consensus.app/papers/details/1687986cdbbf5bbb89b6ecc1055caeaf/?utm_source=claude_desktop",
                    "authors": "Alexandra E. Gurita et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What is the most likely fault in the script?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-74",
            "claim": "Generated code that runs can still be scientifically wrong: LAMMPS input scripts from eight LLMs passed the parser 91 percent of the time, yet only 1 of 80 scripts for the most complex prompt was fully correct",
            "grade": "moderate",
            "boundary": "One 2026 molecular dynamics evaluation of eight state-of-the-art models, a 2025 benchmark of open-source LLMs writing scientific analysis code that found frequent failures and misleading results, and a 2026 chart study in which many failures showed only after rendering. Domain-specific scientific code",
            "role": "key",
            "sources": [
                {
                    "n": 77,
                    "title": "Evaluating LLM-generated code for domain-specific languages: molecular dynamics with LAMMPS",
                    "url": "https://consensus.app/papers/details/3de8fe41aa605c18acfb634ec3724470/?utm_source=claude_desktop",
                    "authors": "Ethan W. Holbrook et al.",
                    "year": 2026
                },
                {
                    "n": 78,
                    "title": "Toward Automated and Trustworthy Scientific Analysis and Visualization with LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/95ee7fe6177159c3824afb8dc30e0db8/?utm_source=claude_desktop",
                    "authors": "Apu Kumar Chakroborti et al.",
                    "year": 2025
                },
                {
                    "n": 79,
                    "title": "Generating Statistical Charts with Validation-Driven LLM Workflows",
                    "url": "https://consensus.app/papers/details/ed746e3eca2852f181d7c61b2dfe5886/?utm_source=claude_desktop",
                    "authors": "Pavlin G. Poličar et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What is the most likely reason that the agent ignores the format?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-86",
            "claim": "As a project grows, builders manage the model's context on purpose: developers in real IDE chat sessions start new sessions to refresh context and keep plans in persistent files, and in one 108,000-line build agents lost coherence across sessions until project knowledge was written down",
            "grade": "moderate",
            "boundary": "11,579 Cursor and GitHub Copilot sessions from 899 developers, 2025 to 2026, and a 2026 experience report of 283 sessions over 70 days of part-time work by one developer. How to write the plan file belongs to `agent_specs`, and drift within one conversation belongs to `prompting`",
            "role": "key",
            "sources": [
                {
                    "n": 47,
                    "title": "Programming by Chat: A Large-Scale Behavioral Analysis of 11,579 Real-World AI-Assisted IDE Sessions",
                    "url": "https://consensus.app/papers/details/be53f8f1a48755b5b6f553e577e118d1/?utm_source=claude_desktop",
                    "authors": "Ningzhi Tang et al.",
                    "year": 2026
                },
                {
                    "n": 107,
                    "title": "Codified Context: Infrastructure for AI Agents in a Complex Codebase",
                    "url": "https://consensus.app/papers/details/a23f5ad94e6b5748bb792aaebb1ed38d/?utm_source=claude_desktop",
                    "authors": "Aristidis Vasilopoulos",
                    "year": 2026
                }
            ]
        }
    ],
    "What is the most likely reason that the AI version fails the test?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-87",
            "claim": "Beginners cannot reliably describe in words a program that they could write: 120 beginning coders struggled to write and edit working prompts for problems at their own skill level, and the most common failure of more than 900 CS1 students was leaving out key details",
            "grade": "moderate",
            "boundary": "A 2024 controlled study with a code model of 2023 on 48 problems, and a 2026 course with GPT-4o mini. Programming students, not non-programmers, whose vocabulary barrier is `-38`",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "How Beginning Programmers and Code LLMs (Mis)read Each Other",
                    "url": "https://consensus.app/papers/details/a9c70cabee965d588b487af42c2b6b65/?utm_source=claude_desktop",
                    "authors": "S. Nguyen et al.",
                    "year": 2024
                },
                {
                    "n": 108,
                    "title": "Understanding Student Perceptions, Mistakes, and Debugging Approaches when Solving Natural Language Programming Tasks",
                    "url": "https://consensus.app/papers/details/6dc5b18b8caf5840b21076403f948d05/?utm_source=claude_desktop",
                    "authors": "K. Riegel et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What is the most likely reason that the check missed the tax fault?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-06",
            "claim": "Vibe coders mostly verify by running the app: quality assurance is often skipped, outputs are kept unmodified, or checks are delegated back to the AI, and builders rarely analyze or edit the code",
            "grade": "moderate",
            "boundary": "A 2025 grey literature review of 101 practitioner sources, a 2025 Replit think-aloud study with students, and a 2025 hackathon observing limited engagement with engineering practice. Models not named",
            "role": "key",
            "sources": [
                {
                    "n": 3,
                    "title": "Vibe Coding in Practice: Motivations, Challenges, and a Future Outlook – a Grey Literature Review",
                    "url": "https://consensus.app/papers/details/25d1309b513b50aa90096f0d39d217ed/?utm_source=claude_desktop",
                    "authors": "Ahmed Fawzy et al.",
                    "year": 2025
                },
                {
                    "n": 6,
                    "title": "Exploring Student-AI Interactions in Vibe Coding",
                    "url": "https://consensus.app/papers/details/1a7812dc8619577b979db9a616691042/?utm_source=claude_desktop",
                    "authors": "Francis Geng et al.",
                    "year": 2025
                },
                {
                    "n": 8,
                    "title": "\"Can you feel the vibes?\": An exploration of novice programmer engagement with vibe coding",
                    "url": "https://consensus.app/papers/details/baba1c37f6d85104ab0638e53b81e480/?utm_source=claude_desktop",
                    "authors": "Kiev Gama et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What kind of evidence backs that judgment?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-08",
            "claim": "Vibe coders themselves mostly judge the result fast but flawed: motivated by speed, they report reliability and maintainability concerns about what they built",
            "grade": "moderate",
            "boundary": "Practitioner accounts from 2025 in a grey literature review, and a multivocal review of 47 sources to October 2025. Self-report, not measurement",
            "role": "key",
            "sources": [
                {
                    "n": 3,
                    "title": "Vibe Coding in Practice: Motivations, Challenges, and a Future Outlook – a Grey Literature Review",
                    "url": "https://consensus.app/papers/details/25d1309b513b50aa90096f0d39d217ed/?utm_source=claude_desktop",
                    "authors": "Ahmed Fawzy et al.",
                    "year": 2025
                },
                {
                    "n": 12,
                    "title": "Vibe Coding in Software Development: A Multivocal Literature Review",
                    "url": "https://consensus.app/papers/details/772ef77321155db0a9f76a22319e4ac5/?utm_source=claude_desktop",
                    "authors": "Shahbaz Siddeeq et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What most likely blocked the baker?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-38",
            "claim": "People who cannot program hit a communication barrier when they prompt a code model: they lack the shared vocabulary and technical understanding to say what they want in terms the model can act on",
            "grade": "moderate",
            "boundary": "A 2024 controlled study of 67 non-programmers, and a 2024 user study of 10 low-code customers editing an app through GPT-4 Turbo. Pre-agent chat tools",
            "role": "key",
            "sources": [
                {
                    "n": 34,
                    "title": "Non-Expert Programmers in the Generative AI Future",
                    "url": "https://consensus.app/papers/details/5d9016b037295600a2df9a2e8f1d297f/?utm_source=claude_desktop",
                    "authors": "Molly Q. Feldman et al.",
                    "year": 2024
                },
                {
                    "n": 43,
                    "title": "Supporting the Development of Oracle APEX Low-Code Applications with Large Language Models",
                    "url": "https://consensus.app/papers/details/65e21a1eaeaf500fa5265fdedb772f83/?utm_source=claude_desktop",
                    "authors": "Simon Cornelius Gorissen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What most likely causes the mixed search results?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-52",
            "claim": "Taking vibe-coded software toward production moves the effort from writing code to stating and auditing constraints the generator leaves out, such as tenant isolation, background processing and integration",
            "grade": "moderate",
            "boundary": "A 2026 experience report from one full-stack team on two systems, and the 2025 product team interviews. Small samples, and access control as a vulnerability belongs to `security`",
            "role": "key",
            "sources": [
                {
                    "n": 45,
                    "title": "Context Before Code: An Experience Report on Vibe Coding in Practice",
                    "url": "https://consensus.app/papers/details/e3aaea2584f953e59631d857b4c4d751/?utm_source=claude_desktop",
                    "authors": "Md Nasir Uddin Shuvo et al.",
                    "year": 2026
                },
                {
                    "n": 44,
                    "title": "Vibe Coding in Product Teams: Reconfiguring AI-Assisted Workflows, Prototyping, and Collaboration",
                    "url": "https://consensus.app/papers/details/6d214776eb2f5e12bfb853b2c1a5a47f/?utm_source=claude_desktop",
                    "authors": "Jie Li et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What most likely stops the app on the three new laptops?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-65",
            "claim": "A complete app generated by a coding agent often does not run on another machine: 68.3 percent of artifacts ran out of the box in a clean environment, and half of the failures were missing dependencies and configuration rather than faulty code",
            "grade": "moderate",
            "boundary": "One 2026 study of 300 artifacts from three coding agents across Python, JavaScript and Java. Java ran at 44 percent",
            "role": "key",
            "sources": [
                {
                    "n": 53,
                    "title": "AI-Generated Code Is Not Reproducible (Yet): An Empirical Study of Execution Reliability in LLM-Based Coding Agents",
                    "url": "https://consensus.app/papers/details/30bf2827d99a51dcbc57c6a952d5047d/?utm_source=claude_desktop",
                    "authors": "Bhanu Prakash Vangala et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What must the teacher learn before this number can replace the mark?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-47",
            "claim": "Students building a frontend through an LLM alone were more likely to end with runnable code when their queries asked it to fix errors, regardless of prior knowledge",
            "grade": "moderate",
            "boundary": "One 2025 study of students restricted to LLM-written code on a frontend framework. Models not compared. One study only",
            "role": "key",
            "sources": [
                {
                    "n": 36,
                    "title": "Impact of Developer Queries on the Effectiveness of Conversational Large Language Models in Programming",
                    "url": "https://consensus.app/papers/details/73ef308660bf5299b35e8f60b746b5fe/?utm_source=claude_desktop",
                    "authors": "Viktor Taneski et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What role did most of their manual edits play?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-24",
            "claim": "Builders move from prompting to manual editing as tasks get harder, and most of those edits are short last-mile repairs, often a single line",
            "grade": "moderate",
            "boundary": "13,305 interactions from 355 introductory students in 2025, and a 2025 framework analysis naming the decision of when to edit by hand as a core vibe coding skill",
            "role": "key",
            "sources": [
                {
                    "n": 27,
                    "title": "Interleaving Natural Language Prompting with Code Editing for Solving Programming Tasks with Generative AI Models",
                    "url": "https://consensus.app/papers/details/2ff41de42cac5be2bb749a7750fa8cbf/?utm_source=claude_desktop",
                    "authors": "Victor-Alexandru Pădurean et al.",
                    "year": 2025
                },
                {
                    "n": 2,
                    "title": "Vibe coding: programming through conversation with artificial intelligence",
                    "url": "https://consensus.app/papers/details/cfcc0e2049045418a3d16e9ae06a7317/?utm_source=claude_desktop",
                    "authors": "Advait Sarkar et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What shape does the work take?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-33",
            "claim": "Vibe coding in practice is an iterative loop of generation, evaluation and revision, not a single prompt",
            "grade": "moderate",
            "boundary": "A multivocal review of 47 sources to October 2025 and two 2025 qualitative studies of recorded sessions",
            "role": "key",
            "sources": [
                {
                    "n": 12,
                    "title": "Vibe Coding in Software Development: A Multivocal Literature Review",
                    "url": "https://consensus.app/papers/details/772ef77321155db0a9f76a22319e4ac5/?utm_source=claude_desktop",
                    "authors": "Shahbaz Siddeeq et al.",
                    "year": 2026
                },
                {
                    "n": 2,
                    "title": "Vibe coding: programming through conversation with artificial intelligence",
                    "url": "https://consensus.app/papers/details/cfcc0e2049045418a3d16e9ae06a7317/?utm_source=claude_desktop",
                    "authors": "Advait Sarkar et al.",
                    "year": 2025
                },
                {
                    "n": 1,
                    "title": "Building Software by Rolling the Dice: A Qualitative Study of Vibe Coding",
                    "url": "https://consensus.app/papers/details/aad4dd3f2067533d93212a1f064e7f86/?utm_source=claude_desktop",
                    "authors": "Yi-Hung Chou et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-34",
            "claim": "Vibe coding means one prompt that produces the finished app",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: the review names one-shot prompting as the common framing and finds an iterative loop in the evidence, and recorded sessions show cycles of prompting, testing and repair. 2025",
            "role": "distractor",
            "sources": [
                {
                    "n": 12,
                    "title": "Vibe Coding in Software Development: A Multivocal Literature Review",
                    "url": "https://consensus.app/papers/details/772ef77321155db0a9f76a22319e4ac5/?utm_source=claude_desktop",
                    "authors": "Shahbaz Siddeeq et al.",
                    "year": 2026
                },
                {
                    "n": 2,
                    "title": "Vibe coding: programming through conversation with artificial intelligence",
                    "url": "https://consensus.app/papers/details/cfcc0e2049045418a3d16e9ae06a7317/?utm_source=claude_desktop",
                    "authors": "Advait Sarkar et al.",
                    "year": 2025
                },
                {
                    "n": 1,
                    "title": "Building Software by Rolling the Dice: A Qualitative Study of Vibe Coding",
                    "url": "https://consensus.app/papers/details/aad4dd3f2067533d93212a1f064e7f86/?utm_source=claude_desktop",
                    "authors": "Yi-Hung Chou et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What share of the sites had violations?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-77",
            "claim": "Websites built from prompts mostly ship with accessibility failures: 84 percent of ChatGPT-built sites from 88 developers had violations, and AI design tools and website builders produced contrast, target size and screen reader problems",
            "grade": "moderate",
            "boundary": "GPT-3.5 in 2024, five AI design tools with 50 UIs in 2025, three generative website builders tested with a screen reader in 2024, and the LLM-built sites of 20 professional developers in 2026 with consistent structural failures. `-19` holds one clinical app's accessibility failures",
            "role": "key",
            "sources": [
                {
                    "n": 74,
                    "title": "Does ChatGPT Generate Accessible Code? Investigating Accessibility Challenges in LLM-Generated Source Code",
                    "url": "https://consensus.app/papers/details/3caf2b568f5d512a8df29a698c6e449f/?utm_source=claude_desktop",
                    "authors": "Wajdi M. Aljedaani et al.",
                    "year": 2024
                },
                {
                    "n": 73,
                    "title": "Insights and Implications of Evaluating Accessibility Compliance in AI-Generated Web Interfaces",
                    "url": "https://consensus.app/papers/details/ea679cdb2c045717a213857e7890976d/?utm_source=claude_desktop",
                    "authors": "Alexandra E. Gurita et al.",
                    "year": 2025
                },
                {
                    "n": 76,
                    "title": "Constructing Websites with Generative AI Tools: The Accessibility of Their Workflows and Products for Users With Disabilities",
                    "url": "https://consensus.app/papers/details/9e57eb0e5beb55bcbc501efc5b39cb14/?utm_source=claude_desktop",
                    "authors": "Zsuzsanna B. Palmer et al.",
                    "year": 2024
                },
                {
                    "n": 75,
                    "title": "A Multi-Agent Framework for Accessible Web Code Generation",
                    "url": "https://consensus.app/papers/details/2689694facab53c28c443e9bf3a1889f/?utm_source=claude_desktop",
                    "authors": "Wajdi M. Aljedaani et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What was their most common check?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-53",
            "claim": "People who code with AI mostly check its output by running it: automated tests and review by another person are rare, and confidence in the check tracks confidence in the tool and in oneself, not the strategy used",
            "grade": "moderate",
            "boundary": "527 accounts from a 2025 survey of researchers who write code, with a 2025 grey literature review of skipped testing. Tools of 2025, models not named",
            "role": "key",
            "sources": [
                {
                    "n": 51,
                    "title": "How Researchers Use and Verify AI Coding Assistants: Tasks and Validation Practices in Scientific Programming",
                    "url": "https://consensus.app/papers/details/569a14b1a80d5226a37d0c6b4770abb9/?utm_source=claude_desktop",
                    "authors": "Gabrielle O'Brien et al.",
                    "year": 2026
                },
                {
                    "n": 3,
                    "title": "Vibe Coding in Practice: Motivations, Challenges, and a Future Outlook – a Grey Literature Review",
                    "url": "https://consensus.app/papers/details/25d1309b513b50aa90096f0d39d217ed/?utm_source=claude_desktop",
                    "authors": "Ahmed Fawzy et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What will most students who get this wrong program probably do next?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-45",
            "claim": "Novices given an AI assistant often hand it the whole task and rarely verify the solution it returns",
            "grade": "moderate",
            "boundary": "15 CS1 students with ChatGPT in 2024, about a third of cases pasting the full task, and a 2025 Replit think-aloud study of students",
            "role": "key",
            "sources": [
                {
                    "n": 42,
                    "title": "Student-AI Interaction: A Case Study of CS1 students",
                    "url": "https://consensus.app/papers/details/e7b25fb23829583f8e6f717bfaac3a1d/?utm_source=claude_desktop",
                    "authors": "Matin Amoozadeh et al.",
                    "year": 2024
                },
                {
                    "n": 6,
                    "title": "Exploring Student-AI Interactions in Vibe Coding",
                    "url": "https://consensus.app/papers/details/1a7812dc8619577b979db9a616691042/?utm_source=claude_desktop",
                    "authors": "Francis Geng et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Where do the professionals mostly vibe code?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-03",
            "claim": "What draws people to vibe coding differs by experience: non-developers come for accessibility, novices for learning and experimentation, and professionals use it most in work contexts",
            "grade": "moderate",
            "boundary": "The same 2026 survey as `-02`, with a 2025 grey literature review of 518 first-hand accounts naming speed and accessibility as the main motives",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "From Prompting to Verification: How Experience Shapes Vibe Coding Practices",
                    "url": "https://consensus.app/papers/details/1944aa7fef815a65a0fd1ae510ba7d84/?utm_source=claude_desktop",
                    "authors": "Ahmed Fawzy et al.",
                    "year": 2026
                },
                {
                    "n": 3,
                    "title": "Vibe Coding in Practice: Motivations, Challenges, and a Future Outlook – a Grey Literature Review",
                    "url": "https://consensus.app/papers/details/25d1309b513b50aa90096f0d39d217ed/?utm_source=claude_desktop",
                    "authors": "Ahmed Fawzy et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Where does a typical builder most likely notice the tax warning?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-06",
            "claim": "Vibe coders mostly verify by running the app: quality assurance is often skipped, outputs are kept unmodified, or checks are delegated back to the AI, and builders rarely analyze or edit the code",
            "grade": "moderate",
            "boundary": "A 2025 grey literature review of 101 practitioner sources, a 2025 Replit think-aloud study with students, and a 2025 hackathon observing limited engagement with engineering practice. Models not named",
            "role": "key",
            "sources": [
                {
                    "n": 3,
                    "title": "Vibe Coding in Practice: Motivations, Challenges, and a Future Outlook – a Grey Literature Review",
                    "url": "https://consensus.app/papers/details/25d1309b513b50aa90096f0d39d217ed/?utm_source=claude_desktop",
                    "authors": "Ahmed Fawzy et al.",
                    "year": 2025
                },
                {
                    "n": 6,
                    "title": "Exploring Student-AI Interactions in Vibe Coding",
                    "url": "https://consensus.app/papers/details/1a7812dc8619577b979db9a616691042/?utm_source=claude_desktop",
                    "authors": "Francis Geng et al.",
                    "year": 2025
                },
                {
                    "n": 8,
                    "title": "\"Can you feel the vibes?\": An exploration of novice programmer engagement with vibe coding",
                    "url": "https://consensus.app/papers/details/baba1c37f6d85104ab0638e53b81e480/?utm_source=claude_desktop",
                    "authors": "Kiev Gama et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Where is the evidence for vibe coding strongest?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-09",
            "claim": "The evidence for vibe coding is strongest for prototypes and user-interface work and weakest for production, data-intensive and safety-critical use, where maintainability evidence remains limited",
            "grade": "moderate",
            "boundary": "A multivocal review of 28 peer-reviewed and 19 grey sources to October 2025, and a 2026 mixed-methods study of 85 surveyed users and 39 interviews. Describes where evidence exists, not a measured failure rate",
            "role": "key",
            "sources": [
                {
                    "n": 12,
                    "title": "Vibe Coding in Software Development: A Multivocal Literature Review",
                    "url": "https://consensus.app/papers/details/772ef77321155db0a9f76a22319e4ac5/?utm_source=claude_desktop",
                    "authors": "Shahbaz Siddeeq et al.",
                    "year": 2026
                },
                {
                    "n": 17,
                    "title": "From Throw-Away to Takeaway: How GenAI and Vibe Coding Accelerate Prototyping Across Technical Skill Levels",
                    "url": "https://consensus.app/papers/details/d61fd0859c28525f9aa4ebd266222457/?utm_source=claude_desktop",
                    "authors": "Charlotte Kobiella et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-11",
            "claim": "A vibe-coded app that works in the demo is close to production ready",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: app builder platforms showed a steep production-readiness cliff, the best frontier models built fully working apps under two thirds of the time, and deployed builder-made tools carried defects that only an independent audit found. 2025 and 2026 tools",
            "role": "distractor",
            "sources": [
                {
                    "n": 11,
                    "title": "SWE-WebDevBench: Evaluating Coding Agent Application Platforms as Virtual Software Agencies",
                    "url": "https://consensus.app/papers/details/35cdab80e1cc59319da599551403d2d2/?utm_source=claude_desktop",
                    "authors": "Siddhant Saxena et al.",
                    "year": 2026
                },
                {
                    "n": 13,
                    "title": "Vibe Code Bench: Evaluating AI Models on End-to-End Web Application Development",
                    "url": "https://consensus.app/papers/details/3a5167cbba275188ab1f07f6421ce910/?utm_source=claude_desktop",
                    "authors": "H. Tran et al.",
                    "year": 2026
                },
                {
                    "n": 21,
                    "title": "Clinician-led, AI-assisted clinical software development: multi-domain verification of a deployed ePROM application.",
                    "url": "https://consensus.app/papers/details/901e5c8cd2215893a3bb439aa5059b3e/?utm_source=claude_desktop",
                    "authors": "A. Munuera et al.",
                    "year": 2026
                },
                {
                    "n": 22,
                    "title": "Building a research-software catalog with a coding agent: from hackathon prototype to public deployment",
                    "url": "https://consensus.app/papers/details/72f2cef22cdd579b86c41d34852cee6f/?utm_source=claude_desktop",
                    "authors": "Kazuyoshi Yoshimi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which 20 pages give the most evidence on whether the release rule is safe?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-73",
            "claim": "A generated interface can pass automated accessibility checks and still fail screen reader users: 300 UIs from three commercial models held 541 semantic violations, such as meaningless alt text, that syntactic checkers cannot see",
            "grade": "moderate",
            "boundary": "A 2026 analysis of 300 LLM-generated UIs, and a 2025 evaluation of ChatGPT and Claude output in which expert review found semantic structure barriers that persisted. Models of 2025 to 2026",
            "role": "key",
            "sources": [
                {
                    "n": 71,
                    "title": "Measuring the Semantic Accessibility Gap in LLM-Generated Web UIs",
                    "url": "https://consensus.app/papers/details/b1992cfc801159e585ac1bf1c28e00b7/?utm_source=claude_desktop",
                    "authors": "Tommaso Calò et al.",
                    "year": 2026
                },
                {
                    "n": 72,
                    "title": "When LLM-Generated Code Perpetuates User Interface Accessibility Barriers, How Can We Break the Cycle?",
                    "url": "https://consensus.app/papers/details/1687986cdbbf5bbb89b6ecc1055caeaf/?utm_source=claude_desktop",
                    "authors": "Alexandra E. Gurita et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which accessibility fault can still reach the users after this repair loop?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-73",
            "claim": "A generated interface can pass automated accessibility checks and still fail screen reader users: 300 UIs from three commercial models held 541 semantic violations, such as meaningless alt text, that syntactic checkers cannot see",
            "grade": "moderate",
            "boundary": "A 2026 analysis of 300 LLM-generated UIs, and a 2025 evaluation of ChatGPT and Claude output in which expert review found semantic structure barriers that persisted. Models of 2025 to 2026",
            "role": "key",
            "sources": [
                {
                    "n": 71,
                    "title": "Measuring the Semantic Accessibility Gap in LLM-Generated Web UIs",
                    "url": "https://consensus.app/papers/details/b1992cfc801159e585ac1bf1c28e00b7/?utm_source=claude_desktop",
                    "authors": "Tommaso Calò et al.",
                    "year": 2026
                },
                {
                    "n": 72,
                    "title": "When LLM-Generated Code Perpetuates User Interface Accessibility Barriers, How Can We Break the Cycle?",
                    "url": "https://consensus.app/papers/details/1687986cdbbf5bbb89b6ecc1055caeaf/?utm_source=claude_desktop",
                    "authors": "Alexandra E. Gurita et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-20",
            "claim": "If the users like the app and its tests pass, the app is correct",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: high usability scores and a fully passing automated suite coexisted with wrong clinical results, accessibility failures and a broken privacy claim, and the worst agent-built failures produced plausible outputs. 2026 case reports",
            "role": "distractor",
            "sources": [
                {
                    "n": 21,
                    "title": "Clinician-led, AI-assisted clinical software development: multi-domain verification of a deployed ePROM application.",
                    "url": "https://consensus.app/papers/details/901e5c8cd2215893a3bb439aa5059b3e/?utm_source=claude_desktop",
                    "authors": "A. Munuera et al.",
                    "year": 2026
                },
                {
                    "n": 22,
                    "title": "Building a research-software catalog with a coding agent: from hackathon prototype to public deployment",
                    "url": "https://consensus.app/papers/details/72f2cef22cdd579b86c41d34852cee6f/?utm_source=claude_desktop",
                    "authors": "Kazuyoshi Yoshimi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which accessibility fault still reaches the users if the developers keep their usual habits?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-102",
            "claim": "Developers without accessibility training rarely ask an AI coding assistant for accessible code, and they skip the manual steps it suggests, such as replacing placeholder alt text",
            "grade": "moderate",
            "boundary": "GitHub Copilot, a 2024 formative study of 16 developers and a 2025 controlled study of 20 novice developers, both by one research group. Gives a cause for `-77`",
            "role": "key",
            "sources": [
                {
                    "n": 141,
                    "title": "CodeA11y: Making AI Coding Assistants Useful for Accessible Web Development",
                    "url": "https://consensus.app/papers/details/ccb26af067a5538c95cdfd19ad53486b/?utm_source=claude_desktop",
                    "authors": "Peya Mowar et al.",
                    "year": 2025
                },
                {
                    "n": 142,
                    "title": "Tab to Autocomplete: The Effects of AI Coding Assistants on Web Accessibility",
                    "url": "https://consensus.app/papers/details/467810d5c6a95bc387a82a41568e0a0d/?utm_source=claude_desktop",
                    "authors": "Peya Mowar et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which added check covers the most likely remaining faults?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-100",
            "claim": "A generated web app can look right and still fail in behavior: 13 of 14 systems scored lower on behavior than on visual match, audited deliveries had unresponsive controls 90.1 percent of the time, and every app in a four-app study held a silent failure",
            "grade": "moderate",
            "boundary": "VISTA, 14 coding systems in 2026 with a best joint score of 0.553 on web and 0.378 on mobile. FlowCheck, 23 failures across 4 apps from 3 vibe coding systems in 2026. A 2026 study of 450 scripts from Claude 3.5 Haiku, GPT-4o-mini and Gemini 2.5 Flash, where about 85 percent ran and about 45 percent of those failed silently. Extends `-19` with rates",
            "role": "key",
            "sources": [
                {
                    "n": 135,
                    "title": "FlowCheck: Helping End-Users Specify and Verify Intent in Vibe-Coded Web Apps",
                    "url": "https://consensus.app/papers/details/2e32f7a33ea451ae80d51600b62830cd/?utm_source=claude_desktop",
                    "authors": "Reya Vir et al.",
                    "year": 2026
                },
                {
                    "n": 136,
                    "title": "VISTA: An End-to-End Benchmark for Visual Spec-to-Web-App Coding Agents",
                    "url": "https://consensus.app/papers/details/7a0784be026e5f54800518eee2dfec18/?utm_source=claude_desktop",
                    "authors": "Jun-Jia Guo et al.",
                    "year": 2026
                },
                {
                    "n": 137,
                    "title": "Is Vibe Coding the Future? An Empirical Assessment of LLM Generated Codes for Construction Safety",
                    "url": "https://consensus.app/papers/details/7e00b705a6195437addd64b3fb234082/?utm_source=claude_desktop",
                    "authors": "S. Jamil Uddin",
                    "year": 2026
                }
            ]
        }
    ],
    "Which added group in the same test checks this claim of the colleague?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-101",
            "claim": "How a generated database query is shown decides how many errors non-experts catch: with interactive step-by-step explanations, accuracy rose from 48 to 85 percent, against 56 and 67 percent for two earlier correction methods, with no significant gap by expertise",
            "grade": "moderate",
            "boundary": "SQLucid, a 2024 user study with text-to-SQL models of that year. A 2024 study of 26 participants that found existing error-handling mechanisms of limited help, and a 2023 study of 24 participants with editable step explanations. Research prototypes. `-71` holds data analysis, and `-75` holds checks on concrete inputs",
            "role": "key",
            "sources": [
                {
                    "n": 138,
                    "title": "SQLucid: Grounding Natural Language Database Queries with Interactive Explanations",
                    "url": "https://consensus.app/papers/details/c5c21bedf43e572bb6809fa1d6659dc6/?utm_source=claude_desktop",
                    "authors": "Yuan Tian et al.",
                    "year": 2024
                },
                {
                    "n": 139,
                    "title": "Insights into Natural Language Database Query Errors: from Attention Misalignment to User Handling Strategies",
                    "url": "https://consensus.app/papers/details/38f5225188535e22807ecffe03a0776f/?utm_source=claude_desktop",
                    "authors": "Zheng Ning et al.",
                    "year": 2024
                },
                {
                    "n": 140,
                    "title": "Interactive Text-to-SQL Generation via Editable Step-by-Step Explanations",
                    "url": "https://consensus.app/papers/details/3e0a1390b24251a88ef5bcaa4df6e3a0/?utm_source=claude_desktop",
                    "authors": "Yuan Tian et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which added measurement tests the claim about the style of AI code?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-22",
            "claim": "Beginning programmers understood what LLM-generated code does in only 32.5 percent of task instances, with automation bias among the causes",
            "grade": "moderate",
            "boundary": "32 CS1 students on 160 task instances, 2025. Comprehension of one's own AI-assisted code belongs to `ai_workflow`; this is comprehension of code the builder did not write",
            "role": "key",
            "sources": [
                {
                    "n": 18,
                    "title": "``I Would Have Written My Code Differently': Beginners Struggle to Understand LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/5a84eb0eab1c5a3baf17cc92adcae33b/?utm_source=claude_desktop",
                    "authors": "Yangtian Zi et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which addition fits the largest gap in this plan?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-10",
            "claim": "Non-technical users can build high-fidelity throw-away prototypes by vibe coding, but deployment and long-term maintenance stay dependent on technical expertise",
            "grade": "moderate",
            "boundary": "A 2026 survey of 85 users with 39 interviews, a 2025 hackathon, and a 2026 first-person account from a health educator. Cloud development environments of 2025 to 2026",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "From Throw-Away to Takeaway: How GenAI and Vibe Coding Accelerate Prototyping Across Technical Skill Levels",
                    "url": "https://consensus.app/papers/details/d61fd0859c28525f9aa4ebd266222457/?utm_source=claude_desktop",
                    "authors": "Charlotte Kobiella et al.",
                    "year": 2026
                },
                {
                    "n": 8,
                    "title": "\"Can you feel the vibes?\": An exploration of novice programmer engagement with vibe coding",
                    "url": "https://consensus.app/papers/details/baba1c37f6d85104ab0638e53b81e480/?utm_source=claude_desktop",
                    "authors": "Kiev Gama et al.",
                    "year": 2025
                },
                {
                    "n": 23,
                    "title": "When end users can build: AI-assisted application development and the new accountability gap in digital health",
                    "url": "https://consensus.app/papers/details/34f30ad83a065b71be43d16148760387/?utm_source=claude_desktop",
                    "authors": "Bo Xie",
                    "year": 2026
                }
            ]
        },
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-66",
            "claim": "An AI app builder takes a non-technical user from an idea to a deployed product that the user maintains",
            "grade": "folklore",
            "boundary": "Searched for and contradicted, Prototype to Production: builders market creation for everyone, yet in 2025 and 2026 non-technical users stalled at deployment and upkeep, product teams kept vibe coding to prototypes, and novices' task completion fell as tasks moved past onboarding",
            "role": "distractor",
            "sources": [
                {
                    "n": 17,
                    "title": "From Throw-Away to Takeaway: How GenAI and Vibe Coding Accelerate Prototyping Across Technical Skill Levels",
                    "url": "https://consensus.app/papers/details/d61fd0859c28525f9aa4ebd266222457/?utm_source=claude_desktop",
                    "authors": "Charlotte Kobiella et al.",
                    "year": 2026
                },
                {
                    "n": 44,
                    "title": "Vibe Coding in Product Teams: Reconfiguring AI-Assisted Workflows, Prototyping, and Collaboration",
                    "url": "https://consensus.app/papers/details/6d214776eb2f5e12bfb853b2c1a5a47f/?utm_source=claude_desktop",
                    "authors": "Jie Li et al.",
                    "year": 2025
                },
                {
                    "n": 55,
                    "title": "Do Novices Struggle with AI Web Design? An Eye-Tracking Study of Full-Site Generation Tools",
                    "url": "https://consensus.app/papers/details/7bdd47ea170452fb9f9b0aea96a4c304/?utm_source=claude_desktop",
                    "authors": "Chen Chu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which addition most improves the chance that the app starts for them?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-65",
            "claim": "A complete app generated by a coding agent often does not run on another machine: 68.3 percent of artifacts ran out of the box in a clean environment, and half of the failures were missing dependencies and configuration rather than faulty code",
            "grade": "moderate",
            "boundary": "One 2026 study of 300 artifacts from three coding agents across Python, JavaScript and Java. Java ran at 44 percent",
            "role": "key",
            "sources": [
                {
                    "n": 53,
                    "title": "AI-Generated Code Is Not Reproducible (Yet): An Empirical Study of Execution Reliability in LLM-Based Coding Agents",
                    "url": "https://consensus.app/papers/details/30bf2827d99a51dcbc57c6a952d5047d/?utm_source=claude_desktop",
                    "authors": "Bhanu Prakash Vangala et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which addition to the screen addresses the errors that these analysts miss?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-101",
            "claim": "How a generated database query is shown decides how many errors non-experts catch: with interactive step-by-step explanations, accuracy rose from 48 to 85 percent, against 56 and 67 percent for two earlier correction methods, with no significant gap by expertise",
            "grade": "moderate",
            "boundary": "SQLucid, a 2024 user study with text-to-SQL models of that year. A 2024 study of 26 participants that found existing error-handling mechanisms of limited help, and a 2023 study of 24 participants with editable step explanations. Research prototypes. `-71` holds data analysis, and `-75` holds checks on concrete inputs",
            "role": "key",
            "sources": [
                {
                    "n": 138,
                    "title": "SQLucid: Grounding Natural Language Database Queries with Interactive Explanations",
                    "url": "https://consensus.app/papers/details/c5c21bedf43e572bb6809fa1d6659dc6/?utm_source=claude_desktop",
                    "authors": "Yuan Tian et al.",
                    "year": 2024
                },
                {
                    "n": 139,
                    "title": "Insights into Natural Language Database Query Errors: from Attention Misalignment to User Handling Strategies",
                    "url": "https://consensus.app/papers/details/38f5225188535e22807ecffe03a0776f/?utm_source=claude_desktop",
                    "authors": "Zheng Ning et al.",
                    "year": 2024
                },
                {
                    "n": 140,
                    "title": "Interactive Text-to-SQL Generation via Editable Step-by-Step Explanations",
                    "url": "https://consensus.app/papers/details/3e0a1390b24251a88ef5bcaa4df6e3a0/?utm_source=claude_desktop",
                    "authors": "Yuan Tian et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which addition to the tool fits this reason best?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-03",
            "claim": "What draws people to vibe coding differs by experience: non-developers come for accessibility, novices for learning and experimentation, and professionals use it most in work contexts",
            "grade": "moderate",
            "boundary": "The same 2026 survey as `-02`, with a 2025 grey literature review of 518 first-hand accounts naming speed and accessibility as the main motives",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "From Prompting to Verification: How Experience Shapes Vibe Coding Practices",
                    "url": "https://consensus.app/papers/details/1944aa7fef815a65a0fd1ae510ba7d84/?utm_source=claude_desktop",
                    "authors": "Ahmed Fawzy et al.",
                    "year": 2026
                },
                {
                    "n": 3,
                    "title": "Vibe Coding in Practice: Motivations, Challenges, and a Future Outlook – a Grey Literature Review",
                    "url": "https://consensus.app/papers/details/25d1309b513b50aa90096f0d39d217ed/?utm_source=claude_desktop",
                    "authors": "Ahmed Fawzy et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which additional result tests what your colleague concludes about the two courses?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-95",
            "claim": "Of the two skills that predict vibe coding performance, programming knowledge outweighs writing: CS achievement correlated at r = .39 and writing skill at r = .29, with CS adding about twice the unique variance, and prompts written at a higher English proficiency gave more correct code with every model tested",
            "grade": "moderate",
            "boundary": "The preregistered 2026 study of 100 tertiary students behind `-04`, and a 2025 study that rewrote 164 HumanEval prompts at CEFR levels across several models. Extends `-04` with the order of the effects. `-69` holds prompts in other languages",
            "role": "key",
            "sources": [
                {
                    "n": 7,
                    "title": "Computer Science Achievement and Writing Skills Predict Vibe Coding Proficiency",
                    "url": "https://consensus.app/papers/details/3c7395bc45cc5874a8d2ce5eceeb2e5a/?utm_source=claude_desktop",
                    "authors": "S. Thorgeirsson et al.",
                    "year": 2026
                },
                {
                    "n": 121,
                    "title": "How Natural Language Proficiency Shapes Generative AI Code for Software Engineering Tasks",
                    "url": "https://consensus.app/papers/details/ca978ed32cf35966854d0fcff87a7e07/?utm_source=claude_desktop",
                    "authors": "Ruksit Rojpaisarnkit et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-05",
            "claim": "Vibe coding removes the need for programming knowledge",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: CS achievement predicts vibe coding performance, debugging needs programming concepts, expertise is redistributed rather than eliminated, and the capacity to verify stays experience-dependent. 2025 and 2026 tools",
            "role": "distractor",
            "sources": [
                {
                    "n": 7,
                    "title": "Computer Science Achievement and Writing Skills Predict Vibe Coding Proficiency",
                    "url": "https://consensus.app/papers/details/3c7395bc45cc5874a8d2ce5eceeb2e5a/?utm_source=claude_desktop",
                    "authors": "S. Thorgeirsson et al.",
                    "year": 2026
                },
                {
                    "n": 4,
                    "title": "Vibe Coding in Practice: Building a Driving Simulator Without Expert Programming Skills",
                    "url": "https://consensus.app/papers/details/df7bdee7ec015e42b4d1f7eda00bcb97/?utm_source=claude_desktop",
                    "authors": "Margarida Fortes-Ferreira et al.",
                    "year": 2025
                },
                {
                    "n": 2,
                    "title": "Vibe coding: programming through conversation with artificial intelligence",
                    "url": "https://consensus.app/papers/details/cfcc0e2049045418a3d16e9ae06a7317/?utm_source=claude_desktop",
                    "authors": "Advait Sarkar et al.",
                    "year": 2025
                },
                {
                    "n": 5,
                    "title": "From Prompting to Verification: How Experience Shapes Vibe Coding Practices",
                    "url": "https://consensus.app/papers/details/1944aa7fef815a65a0fd1ae510ba7d84/?utm_source=claude_desktop",
                    "authors": "Ahmed Fawzy et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which advice do you give the manager about the accessibility support?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-93",
            "claim": "Blind and low-vision programmers gain speed and access from AI code assistants but meet new barriers: they struggle to convey intent and to interpret output across views, are flooded by suggestions, and are more exposed to hallucinations than sighted colleagues",
            "grade": "moderate",
            "boundary": "A 2025 task study of developers with visual impairments using an AI coding assistant, a two-week 2025 study of 16 screen reader programmers with GitHub Copilot, and 39 interviews with blind and low-vision software professionals in 2025",
            "role": "key",
            "sources": [
                {
                    "n": 115,
                    "title": "The Impact of Generative AI Coding Assistants on Developers Who Are Visually Impaired",
                    "url": "https://consensus.app/papers/details/be08b13e5bf5549f897150579a4092a3/?utm_source=claude_desktop",
                    "authors": "Claudia Flores-Saviaga et al.",
                    "year": 2025
                },
                {
                    "n": 116,
                    "title": "Programmers Who Use Screen Readers in the Vibe Coding Era: Adaptation, Empowerment, and New Accessibility Landscape",
                    "url": "https://consensus.app/papers/details/ddb8afefb3925f339a132e8e903ef972/?utm_source=claude_desktop",
                    "authors": "Nan Chen et al.",
                    "year": 2026
                },
                {
                    "n": 117,
                    "title": "\"Game Changer\" or \"Overenthusiastic Drunk Acquaintance\"? Generative AI Use by Blind and Low Vision Software Professionals in the Workplace",
                    "url": "https://consensus.app/papers/details/26541c61f6e950b98fdbf82152c3f4e6/?utm_source=claude_desktop",
                    "authors": "Yoonha Cha et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which assumption about the screens and the server part goes into this first plan?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-12",
            "claim": "AI app builder platforms produce polished user interfaces over absent or broken backends, and none scored above 60 percent on engineering quality",
            "grade": "moderate",
            "boundary": "Six platforms, three domains and 18 evaluation cells in 2026, with concurrency handling as low as 6 percent. The authors call it descriptive of the sample. The same study's security scores belong to `security`",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "SWE-WebDevBench: Evaluating Coding Agent Application Platforms as Virtual Software Agencies",
                    "url": "https://consensus.app/papers/details/35cdab80e1cc59319da599551403d2d2/?utm_source=claude_desktop",
                    "authors": "Siddhant Saxena et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which assumption behind the plan of the course does this trial contradict?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-27",
            "claim": "An LLM's plain-language explanation of an error makes novices feel the error is clearer without making them fix it faster: GPT-4 explanations beat compiler messages in 1 of 6 tasks",
            "grade": "moderate",
            "boundary": "A 2024 within-subjects study of 106 students with GPT-4, and a 2026 crowdsourced study of 103 participants in which perceived gains did not reach objective debugging performance",
            "role": "key",
            "sources": [
                {
                    "n": 30,
                    "title": "Not the Silver Bullet: LLM-enhanced Programming Error Messages are Ineffective in Practice",
                    "url": "https://consensus.app/papers/details/f11d7917f8695359b5b87557d5ca6427/?utm_source=claude_desktop",
                    "authors": "Eddie Antonio Santos et al.",
                    "year": 2024
                },
                {
                    "n": 31,
                    "title": "Beyond the Traceback: Using LLMs for Adaptive Explanations of Programming Errors",
                    "url": "https://consensus.app/papers/details/2a1528a32d8059c5bf45ad879e98c35a/?utm_source=claude_desktop",
                    "authors": "Alexandru-Radu Moraru et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which case shows that the conclusion about the 12 marks is false?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-36",
            "claim": "Whether a generated app counts as working depends on who checks: pairwise step-level agreement between evaluators ranged from 31.8 to 93.6 percent, and only a purpose-built evaluator reached 99 percent agreement with human experts",
            "grade": "moderate",
            "boundary": "Two 2026 end-to-end web application benchmarks with frontier models",
            "role": "key",
            "sources": [
                {
                    "n": 13,
                    "title": "Vibe Code Bench: Evaluating AI Models on End-to-End Web Application Development",
                    "url": "https://consensus.app/papers/details/3a5167cbba275188ab1f07f6421ce910/?utm_source=claude_desktop",
                    "authors": "H. Tran et al.",
                    "year": 2026
                },
                {
                    "n": 14,
                    "title": "ViBench: A Benchmark on Vibe Coding",
                    "url": "https://consensus.app/papers/details/4a04e957c78c590fa70438e5f521660f/?utm_source=claude_desktop",
                    "authors": "P. Zhong et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which cause explains these results best?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-22",
            "claim": "Beginning programmers understood what LLM-generated code does in only 32.5 percent of task instances, with automation bias among the causes",
            "grade": "moderate",
            "boundary": "32 CS1 students on 160 task instances, 2025. Comprehension of one's own AI-assisted code belongs to `ai_workflow`; this is comprehension of code the builder did not write",
            "role": "key",
            "sources": [
                {
                    "n": 18,
                    "title": "``I Would Have Written My Code Differently': Beginners Struggle to Understand LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/5a84eb0eab1c5a3baf17cc92adcae33b/?utm_source=claude_desktop",
                    "authors": "Yangtian Zi et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which cause of the decline in group 2 do the pages of group 1 rule out?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-29",
            "claim": "Human-led instruction beats AI-led instruction in vibe coding: AI-provided instructions often collapsed performance, and hybrids did best when humans gave the instructions and the AI evaluated",
            "grade": "moderate",
            "boundary": "20 experiments with 737 participants, 2026. Models not named in the abstract",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "Why Human Guidance Matters in Collaborative Vibe Coding",
                    "url": "https://consensus.app/papers/details/f7c0f092b8285251879b219ac919dc8b/?utm_source=claude_desktop",
                    "authors": "Haoyu Hu et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-30",
            "claim": "An AI can direct a vibe coding build as well as a person can",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by a 20-experiment controlled framework in 2026, where AI-led instruction often ended in performance collapse",
            "role": "distractor",
            "sources": [
                {
                    "n": 10,
                    "title": "Why Human Guidance Matters in Collaborative Vibe Coding",
                    "url": "https://consensus.app/papers/details/f7c0f092b8285251879b219ac919dc8b/?utm_source=claude_desktop",
                    "authors": "Haoyu Hu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which cause of the wrong programs does the new rule leave in place?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-38",
            "claim": "People who cannot program hit a communication barrier when they prompt a code model: they lack the shared vocabulary and technical understanding to say what they want in terms the model can act on",
            "grade": "moderate",
            "boundary": "A 2024 controlled study of 67 non-programmers, and a 2024 user study of 10 low-code customers editing an app through GPT-4 Turbo. Pre-agent chat tools",
            "role": "key",
            "sources": [
                {
                    "n": 34,
                    "title": "Non-Expert Programmers in the Generative AI Future",
                    "url": "https://consensus.app/papers/details/5d9016b037295600a2df9a2e8f1d297f/?utm_source=claude_desktop",
                    "authors": "Molly Q. Feldman et al.",
                    "year": 2024
                },
                {
                    "n": 43,
                    "title": "Supporting the Development of Oracle APEX Low-Code Applications with Large Language Models",
                    "url": "https://consensus.app/papers/details/65e21a1eaeaf500fa5265fdedb772f83/?utm_source=claude_desktop",
                    "authors": "Simon Cornelius Gorissen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which change brings the workshop plan closest to real practice?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-33",
            "claim": "Vibe coding in practice is an iterative loop of generation, evaluation and revision, not a single prompt",
            "grade": "moderate",
            "boundary": "A multivocal review of 47 sources to October 2025 and two 2025 qualitative studies of recorded sessions",
            "role": "key",
            "sources": [
                {
                    "n": 12,
                    "title": "Vibe Coding in Software Development: A Multivocal Literature Review",
                    "url": "https://consensus.app/papers/details/772ef77321155db0a9f76a22319e4ac5/?utm_source=claude_desktop",
                    "authors": "Shahbaz Siddeeq et al.",
                    "year": 2026
                },
                {
                    "n": 2,
                    "title": "Vibe coding: programming through conversation with artificial intelligence",
                    "url": "https://consensus.app/papers/details/cfcc0e2049045418a3d16e9ae06a7317/?utm_source=claude_desktop",
                    "authors": "Advait Sarkar et al.",
                    "year": 2025
                },
                {
                    "n": 1,
                    "title": "Building Software by Rolling the Dice: A Qualitative Study of Vibe Coding",
                    "url": "https://consensus.app/papers/details/aad4dd3f2067533d93212a1f064e7f86/?utm_source=claude_desktop",
                    "authors": "Yi-Hung Chou et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-34",
            "claim": "Vibe coding means one prompt that produces the finished app",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: the review names one-shot prompting as the common framing and finds an iterative loop in the evidence, and recorded sessions show cycles of prompting, testing and repair. 2025",
            "role": "distractor",
            "sources": [
                {
                    "n": 12,
                    "title": "Vibe Coding in Software Development: A Multivocal Literature Review",
                    "url": "https://consensus.app/papers/details/772ef77321155db0a9f76a22319e4ac5/?utm_source=claude_desktop",
                    "authors": "Shahbaz Siddeeq et al.",
                    "year": 2026
                },
                {
                    "n": 2,
                    "title": "Vibe coding: programming through conversation with artificial intelligence",
                    "url": "https://consensus.app/papers/details/cfcc0e2049045418a3d16e9ae06a7317/?utm_source=claude_desktop",
                    "authors": "Advait Sarkar et al.",
                    "year": 2025
                },
                {
                    "n": 1,
                    "title": "Building Software by Rolling the Dice: A Qualitative Study of Vibe Coding",
                    "url": "https://consensus.app/papers/details/aad4dd3f2067533d93212a1f064e7f86/?utm_source=claude_desktop",
                    "authors": "Yi-Hung Chou et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which change by hand do you expect most often?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-24",
            "claim": "Builders move from prompting to manual editing as tasks get harder, and most of those edits are short last-mile repairs, often a single line",
            "grade": "moderate",
            "boundary": "13,305 interactions from 355 introductory students in 2025, and a 2025 framework analysis naming the decision of when to edit by hand as a core vibe coding skill",
            "role": "key",
            "sources": [
                {
                    "n": 27,
                    "title": "Interleaving Natural Language Prompting with Code Editing for Solving Programming Tasks with Generative AI Models",
                    "url": "https://consensus.app/papers/details/2ff41de42cac5be2bb749a7750fa8cbf/?utm_source=claude_desktop",
                    "authors": "Victor-Alexandru Pădurean et al.",
                    "year": 2025
                },
                {
                    "n": 2,
                    "title": "Vibe coding: programming through conversation with artificial intelligence",
                    "url": "https://consensus.app/papers/details/cfcc0e2049045418a3d16e9ae06a7317/?utm_source=claude_desktop",
                    "authors": "Advait Sarkar et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which change do you expect to save the most machine minutes?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-49",
            "claim": "In 2026 agent workloads the long waits sit at the user: agent turns complete quickly, and the gaps between turns are user idle periods of minutes",
            "grade": "moderate",
            "boundary": "Production GitHub Copilot traces of 3.2 million users in June 2026, and 4,300 Claude Code and Codex sessions in 2026. Bounds `-07`, which measured waiting for the model in 2025 streamed chat sessions",
            "role": "key",
            "sources": [
                {
                    "n": 49,
                    "title": "Agentic Coding in the Wild: Characterizing GitHub Copilot Traces at Production Scale",
                    "url": "https://consensus.app/papers/details/761496a9d6335c0182b96386bb325aaf/?utm_source=claude_desktop",
                    "authors": "Ban-Ruo Liu et al.",
                    "year": 2026
                },
                {
                    "n": 50,
                    "title": "TraceLab: Characterizing Coding Agent Workloads for LLM Serving",
                    "url": "https://consensus.app/papers/details/5f07296280ce53a292ef71a0181417be/?utm_source=claude_desktop",
                    "authors": "Kan Zhu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which change of the exercises also explains the rise in code edits?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-61",
            "claim": "Learners who meet a runnable bug in generated code tend to edit the code directly and succeed more often next attempt, while a wrong program caused by the prompt leads them to refine the prompt",
            "grade": "moderate",
            "boundary": "2,636 sessions from 917 introductory students in a 2026 prompt-centered course with injected bugs. Models not named",
            "role": "key",
            "sources": [
                {
                    "n": 54,
                    "title": "When AI Is Wrong on Purpose: How Students Respond to Buggy GenAI Code",
                    "url": "https://consensus.app/papers/details/34820a39cddd538381316e7fc5518377/?utm_source=claude_desktop",
                    "authors": "K. Riegel et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which change serves this goal even if the beginners keep their usual habits with an AI assistant?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-45",
            "claim": "Novices given an AI assistant often hand it the whole task and rarely verify the solution it returns",
            "grade": "moderate",
            "boundary": "15 CS1 students with ChatGPT in 2024, about a third of cases pasting the full task, and a 2025 Replit think-aloud study of students",
            "role": "key",
            "sources": [
                {
                    "n": 42,
                    "title": "Student-AI Interaction: A Case Study of CS1 students",
                    "url": "https://consensus.app/papers/details/e7b25fb23829583f8e6f717bfaac3a1d/?utm_source=claude_desktop",
                    "authors": "Matin Amoozadeh et al.",
                    "year": 2024
                },
                {
                    "n": 6,
                    "title": "Exploring Student-AI Interactions in Vibe Coding",
                    "url": "https://consensus.app/papers/details/1a7812dc8619577b979db9a616691042/?utm_source=claude_desktop",
                    "authors": "Francis Geng et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which change to the assistant targets the most likely cause of the slow checks?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-93",
            "claim": "Blind and low-vision programmers gain speed and access from AI code assistants but meet new barriers: they struggle to convey intent and to interpret output across views, are flooded by suggestions, and are more exposed to hallucinations than sighted colleagues",
            "grade": "moderate",
            "boundary": "A 2025 task study of developers with visual impairments using an AI coding assistant, a two-week 2025 study of 16 screen reader programmers with GitHub Copilot, and 39 interviews with blind and low-vision software professionals in 2025",
            "role": "key",
            "sources": [
                {
                    "n": 115,
                    "title": "The Impact of Generative AI Coding Assistants on Developers Who Are Visually Impaired",
                    "url": "https://consensus.app/papers/details/be08b13e5bf5549f897150579a4092a3/?utm_source=claude_desktop",
                    "authors": "Claudia Flores-Saviaga et al.",
                    "year": 2025
                },
                {
                    "n": 116,
                    "title": "Programmers Who Use Screen Readers in the Vibe Coding Era: Adaptation, Empowerment, and New Accessibility Landscape",
                    "url": "https://consensus.app/papers/details/ddb8afefb3925f339a132e8e903ef972/?utm_source=claude_desktop",
                    "authors": "Nan Chen et al.",
                    "year": 2026
                },
                {
                    "n": 117,
                    "title": "\"Game Changer\" or \"Overenthusiastic Drunk Acquaintance\"? Generative AI Use by Blind and Low Vision Software Professionals in the Workplace",
                    "url": "https://consensus.app/papers/details/26541c61f6e950b98fdbf82152c3f4e6/?utm_source=claude_desktop",
                    "authors": "Yoonha Cha et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which change to the explanations do you test to get faster repairs?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-83",
            "claim": "Error help shaped like an expert's explanation speeds novice repair where a stock LLM explanation does not: handwritten expert explanations beat GPT-4 in 2024, and GPT-4o tuned to the expert style beat baseline GPT-4o in 2025, although students preferred the baseline",
            "grade": "moderate",
            "boundary": "Two within-subjects studies of CS1 students on six debugging tasks each, 106 students with GPT-4 in 2024 and 80 with GPT-4o in 2025. The task itself affected reruns and failures more than the message style did. Extends `-27`. Learning effects of error feedback belong to `ai_workflow`",
            "role": "key",
            "sources": [
                {
                    "n": 30,
                    "title": "Not the Silver Bullet: LLM-enhanced Programming Error Messages are Ineffective in Practice",
                    "url": "https://consensus.app/papers/details/f11d7917f8695359b5b87557d5ca6427/?utm_source=claude_desktop",
                    "authors": "Eddie Antonio Santos et al.",
                    "year": 2024
                },
                {
                    "n": 100,
                    "title": "It's Dangerous to Prompt Alone! Exploring How Fine-Tuning GPT-4o Affects Novices' Programming Error Resolution",
                    "url": "https://consensus.app/papers/details/e972272ad3ff5c2098fd863c3e68f904/?utm_source=claude_desktop",
                    "authors": "Eddie Antonio Santos et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-28",
            "claim": "Asking the AI to explain an error in plain language is enough for a novice to fix it",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by two controlled studies, 2024 with GPT-4 and 2026: explanations felt better and did not reliably speed up repair",
            "role": "distractor",
            "sources": [
                {
                    "n": 30,
                    "title": "Not the Silver Bullet: LLM-enhanced Programming Error Messages are Ineffective in Practice",
                    "url": "https://consensus.app/papers/details/f11d7917f8695359b5b87557d5ca6427/?utm_source=claude_desktop",
                    "authors": "Eddie Antonio Santos et al.",
                    "year": 2024
                },
                {
                    "n": 31,
                    "title": "Beyond the Traceback: Using LLMs for Adaptive Explanations of Programming Errors",
                    "url": "https://consensus.app/papers/details/2a1528a32d8059c5bf45ad879e98c35a/?utm_source=claude_desktop",
                    "authors": "Alexandru-Radu Moraru et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which change to the next contract addresses the cause of this dispute?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-36",
            "claim": "Whether a generated app counts as working depends on who checks: pairwise step-level agreement between evaluators ranged from 31.8 to 93.6 percent, and only a purpose-built evaluator reached 99 percent agreement with human experts",
            "grade": "moderate",
            "boundary": "Two 2026 end-to-end web application benchmarks with frontier models",
            "role": "key",
            "sources": [
                {
                    "n": 13,
                    "title": "Vibe Code Bench: Evaluating AI Models on End-to-End Web Application Development",
                    "url": "https://consensus.app/papers/details/3a5167cbba275188ab1f07f6421ce910/?utm_source=claude_desktop",
                    "authors": "H. Tran et al.",
                    "year": 2026
                },
                {
                    "n": 14,
                    "title": "ViBench: A Benchmark on Vibe Coding",
                    "url": "https://consensus.app/papers/details/4a04e957c78c590fa70438e5f521660f/?utm_source=claude_desktop",
                    "authors": "P. Zhong et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which check addresses the most common faults of such pages?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-96",
            "claim": "Turning a screenshot or mockup into a web page fails mostly on the visual elements themselves, and interaction fails more than layout: models omit, distort and misplace elements, and generate interactive behavior worse than the static page",
            "grade": "moderate",
            "boundary": "Design2Code, 484 real web pages with GPT-4V, GPT-4o, Gemini and Claude models of 2024, where judges found GPT-4V pages fit to replace the original in 49 percent of cases. A 2024 study of GPT-4o element omission, distortion and misarrangement. Interaction2Code, 127 pages and 374 interactions in 2025. FullFront, the whole front-end workflow in 2025",
            "role": "key",
            "sources": [
                {
                    "n": 122,
                    "title": "Design2Code: Benchmarking Multimodal Code Generation for Automated Front-End Engineering",
                    "url": "https://consensus.app/papers/details/79079355427d5500aef608a22ac85acc/?utm_source=claude_desktop",
                    "authors": "Chenglei Si et al.",
                    "year": 2024
                },
                {
                    "n": 123,
                    "title": "Automatically Generating UI Code from Screenshot: A Divide-and-Conquer-Based Approach",
                    "url": "https://consensus.app/papers/details/ddddbf864cb55a76b95d39356f1a51a4/?utm_source=claude_desktop",
                    "authors": "Yuxuan Wan et al.",
                    "year": 2024
                },
                {
                    "n": 124,
                    "title": "Interaction2Code: Benchmarking MLLM-based Interactive Webpage Code Generation from Interactive Prototyping",
                    "url": "https://consensus.app/papers/details/1c154525b4f952a0a35ffee0f7ecf6b4/?utm_source=claude_desktop",
                    "authors": "Jingyu Xiao et al.",
                    "year": 2024
                },
                {
                    "n": 125,
                    "title": "FullFront: Benchmarking MLLMs Across the Full Front-End Engineering Workflow",
                    "url": "https://consensus.app/papers/details/6a777680ebaf50efbad3c3ce53cc1425/?utm_source=claude_desktop",
                    "authors": "Hao-Yu Sun et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which check addresses the serious faults that these six weeks can still hide?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-19",
            "claim": "The most consequential defects in deployed AI-built tools are silent: plausible but incomplete or incorrect outputs, not crashes",
            "grade": "moderate",
            "boundary": "Two 2026 single-case reports. A clinician-built app passed all 78 automated cases and scored 92 on usability, yet independent review corrected 17 expected results and found a privacy breach. A research catalog built with a coding agent failed silently. Models not named",
            "role": "key",
            "sources": [
                {
                    "n": 21,
                    "title": "Clinician-led, AI-assisted clinical software development: multi-domain verification of a deployed ePROM application.",
                    "url": "https://consensus.app/papers/details/901e5c8cd2215893a3bb439aa5059b3e/?utm_source=claude_desktop",
                    "authors": "A. Munuera et al.",
                    "year": 2026
                },
                {
                    "n": 22,
                    "title": "Building a research-software catalog with a coding agent: from hackathon prototype to public deployment",
                    "url": "https://consensus.app/papers/details/72f2cef22cdd579b86c41d34852cee6f/?utm_source=claude_desktop",
                    "authors": "Kazuyoshi Yoshimi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which check by hand can find a fault that is still in the new version?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-78",
            "claim": "Asking for accessibility in the prompt does not make a generated site accessible: with ChatGPT and Claude it reduced violations but semantic barriers persisted, and across five AI design tools it did not improve compliance",
            "grade": "moderate",
            "boundary": "Two 2025 evaluations against WCAG 2.1, of chat models and of AI design tools of that year",
            "role": "key",
            "sources": [
                {
                    "n": 72,
                    "title": "When LLM-Generated Code Perpetuates User Interface Accessibility Barriers, How Can We Break the Cycle?",
                    "url": "https://consensus.app/papers/details/1687986cdbbf5bbb89b6ecc1055caeaf/?utm_source=claude_desktop",
                    "authors": "Alexandra E. Gurita et al.",
                    "year": 2025
                },
                {
                    "n": 73,
                    "title": "Insights and Implications of Evaluating Accessibility Compliance in AI-Generated Web Interfaces",
                    "url": "https://consensus.app/papers/details/ea679cdb2c045717a213857e7890976d/?utm_source=claude_desktop",
                    "authors": "Alexandra E. Gurita et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which check did the scientist most likely do, if the survey is a guide?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-53",
            "claim": "People who code with AI mostly check its output by running it: automated tests and review by another person are rare, and confidence in the check tracks confidence in the tool and in oneself, not the strategy used",
            "grade": "moderate",
            "boundary": "527 accounts from a 2025 survey of researchers who write code, with a 2025 grey literature review of skipped testing. Tools of 2025, models not named",
            "role": "key",
            "sources": [
                {
                    "n": 51,
                    "title": "How Researchers Use and Verify AI Coding Assistants: Tasks and Validation Practices in Scientific Programming",
                    "url": "https://consensus.app/papers/details/569a14b1a80d5226a37d0c6b4770abb9/?utm_source=claude_desktop",
                    "authors": "Gabrielle O'Brien et al.",
                    "year": 2026
                },
                {
                    "n": 3,
                    "title": "Vibe Coding in Practice: Motivations, Challenges, and a Future Outlook – a Grey Literature Review",
                    "url": "https://consensus.app/papers/details/25d1309b513b50aa90096f0d39d217ed/?utm_source=claude_desktop",
                    "authors": "Ahmed Fawzy et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which check inspects an intermediate table of this script?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-72",
            "claim": "People checking an AI-generated data analysis check the data as much as the code: they compare results with values they already know and inspect intermediate tables, and experienced analysts plan their checks systematically",
            "grade": "moderate",
            "boundary": "A 2024 qualitative study of 22 analysts with Code Interpreter output of 2023, and a 2024 formative study of 8 users of ChatGPT data analysis. Small qualitative samples",
            "role": "key",
            "sources": [
                {
                    "n": 70,
                    "title": "How Do Analysts Understand and Verify AI-Assisted Data Analyses?",
                    "url": "https://consensus.app/papers/details/f3df739ec09057f58dd79464de7dd8df/?utm_source=claude_desktop",
                    "authors": "Ken Gu et al.",
                    "year": 2023
                },
                {
                    "n": 68,
                    "title": "WaitGPT: Monitoring and Steering Conversational LLM Agent in Data Analysis with On-the-Fly Code Visualization",
                    "url": "https://consensus.app/papers/details/643565c558af5c2b9faac3494983c313/?utm_source=claude_desktop",
                    "authors": "Liwenhan Xie et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which check shows best if the wording explains the difference between Ada and Ben?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-23",
            "claim": "Fixing a vibe-coded app by prompting alone is a roll of the dice, and debugging pulls the builder back into programming concepts and manual practice",
            "grade": "moderate",
            "boundary": "A 2025 grounded-theory study, a 2025 framework analysis of 8 hours of sessions, and a 2025 case of a non-programmer building a 3D simulator with Cursor. Models not named",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Building Software by Rolling the Dice: A Qualitative Study of Vibe Coding",
                    "url": "https://consensus.app/papers/details/aad4dd3f2067533d93212a1f064e7f86/?utm_source=claude_desktop",
                    "authors": "Yi-Hung Chou et al.",
                    "year": 2025
                },
                {
                    "n": 2,
                    "title": "Vibe coding: programming through conversation with artificial intelligence",
                    "url": "https://consensus.app/papers/details/cfcc0e2049045418a3d16e9ae06a7317/?utm_source=claude_desktop",
                    "authors": "Advait Sarkar et al.",
                    "year": 2025
                },
                {
                    "n": 4,
                    "title": "Vibe Coding in Practice: Building a Driving Simulator Without Expert Programming Skills",
                    "url": "https://consensus.app/papers/details/df7bdee7ec015e42b4d1f7eda00bcb97/?utm_source=claude_desktop",
                    "authors": "Margarida Fortes-Ferreira et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which check shows best that the app is ready for users?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-80",
            "claim": "Deployment configuration is a weak step in going live: six LLMs produced deployable infrastructure templates on the first attempt 20.8 to 30.2 percent of the time, and seven models later resolved 52.9 to 75 percent of deployment tasks, with service readiness the largest failure stage",
            "grade": "moderate",
            "boundary": "DPIaC-Eval with 153 cloud scenarios in 2025, and FDE-Bench with 136 Docker, Compose and Kubernetes tasks in 2026. The security compliance rate of the templates belongs to `security`",
            "role": "key",
            "sources": [
                {
                    "n": 92,
                    "title": "Deployability-Centric Infrastructure-as-Code Generation: Fail, Learn, Refine, and Succeed through LLM-Empowered DevOps Simulation",
                    "url": "https://consensus.app/papers/details/b0dd04e49da75fdb861abeba5284538f/?utm_source=claude_desktop",
                    "authors": "Tianyi Zhang et al.",
                    "year": 2025
                },
                {
                    "n": 93,
                    "title": "FDE-Bench: Evaluating LLM Agents for Deployment Environment Configuration",
                    "url": "https://consensus.app/papers/details/09e6de89ed9e59b0a7e878ffe53c62f0/?utm_source=claude_desktop",
                    "authors": "Wei-Hang Ding et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which check shows if the sentence also reduces faults in the design tool?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-78",
            "claim": "Asking for accessibility in the prompt does not make a generated site accessible: with ChatGPT and Claude it reduced violations but semantic barriers persisted, and across five AI design tools it did not improve compliance",
            "grade": "moderate",
            "boundary": "Two 2025 evaluations against WCAG 2.1, of chat models and of AI design tools of that year",
            "role": "key",
            "sources": [
                {
                    "n": 72,
                    "title": "When LLM-Generated Code Perpetuates User Interface Accessibility Barriers, How Can We Break the Cycle?",
                    "url": "https://consensus.app/papers/details/1687986cdbbf5bbb89b6ecc1055caeaf/?utm_source=claude_desktop",
                    "authors": "Alexandra E. Gurita et al.",
                    "year": 2025
                },
                {
                    "n": 73,
                    "title": "Insights and Implications of Evaluating Accessibility Compliance in AI-Generated Web Interfaces",
                    "url": "https://consensus.app/papers/details/ea679cdb2c045717a213857e7890976d/?utm_source=claude_desktop",
                    "authors": "Alexandra E. Gurita et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which check tells you if the averages rest on the complete data?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-72",
            "claim": "People checking an AI-generated data analysis check the data as much as the code: they compare results with values they already know and inspect intermediate tables, and experienced analysts plan their checks systematically",
            "grade": "moderate",
            "boundary": "A 2024 qualitative study of 22 analysts with Code Interpreter output of 2023, and a 2024 formative study of 8 users of ChatGPT data analysis. Small qualitative samples",
            "role": "key",
            "sources": [
                {
                    "n": 70,
                    "title": "How Do Analysts Understand and Verify AI-Assisted Data Analyses?",
                    "url": "https://consensus.app/papers/details/f3df739ec09057f58dd79464de7dd8df/?utm_source=claude_desktop",
                    "authors": "Ken Gu et al.",
                    "year": 2023
                },
                {
                    "n": 68,
                    "title": "WaitGPT: Monitoring and Steering Conversational LLM Agent in Data Analysis with On-the-Fly Code Visualization",
                    "url": "https://consensus.app/papers/details/643565c558af5c2b9faac3494983c313/?utm_source=claude_desktop",
                    "authors": "Liwenhan Xie et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which check tests what the colleague says?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-103",
            "claim": "Generated native Android screens carry accessibility faults too, and the layout toolkit matters: across 702 issues in four studies, Jetpack Compose screens were more accessible than screens built with other layout methods",
            "grade": "moderate",
            "boundary": "One 2026 paper with four studies of seven mobile UI types, with ChatGPT, Sabiá and GitHub Copilot. The same paper found that explicit requests for accessibility often added problems, which agrees with `-78`",
            "role": "key",
            "sources": [
                {
                    "n": 143,
                    "title": "Designing for all? Accessibility of native android interfaces from large language models",
                    "url": "https://consensus.app/papers/details/c5c756ddf00b5fae90ca086d71ccb948/?utm_source=claude_desktop",
                    "authors": "Daniel Mesquita Feijó Rabelo et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which choice in this comparison can hide a difference between agent code and human code?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-40",
            "claim": "Real coding agent use is bimodal: in 41 percent of sessions the agent wrote virtually all committed code, and in 25 percent the human wrote all of it",
            "grade": "moderate",
            "boundary": "One 2026 dataset of almost 18,000 open-source sessions, about 85 percent of them Claude Code. Open-source developers only. The same study's vulnerability and code-survival findings belong to `security` and `code_quality`",
            "role": "key",
            "sources": [
                {
                    "n": 46,
                    "title": "SWE-chat: Coding Agent Interactions From Real Users in the Wild",
                    "url": "https://consensus.app/papers/details/1e12b271bd1457feab34adc3355ab235/?utm_source=claude_desktop",
                    "authors": "Joachim Baumann et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which colleague vibe codes in the wider sense, but not in the strict sense?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-01",
            "claim": "Vibe coding is a spectrum of practice, not one practice: some builders rely on the AI almost entirely without inspecting code, while others read and adapt what it generates",
            "grade": "moderate",
            "boundary": "Three qualitative studies of 2025 sessions, videos, interviews and forum posts. The models behind the tools are not named in the abstracts",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Building Software by Rolling the Dice: A Qualitative Study of Vibe Coding",
                    "url": "https://consensus.app/papers/details/aad4dd3f2067533d93212a1f064e7f86/?utm_source=claude_desktop",
                    "authors": "Yi-Hung Chou et al.",
                    "year": 2025
                },
                {
                    "n": 2,
                    "title": "Vibe coding: programming through conversation with artificial intelligence",
                    "url": "https://consensus.app/papers/details/cfcc0e2049045418a3d16e9ae06a7317/?utm_source=claude_desktop",
                    "authors": "Advait Sarkar et al.",
                    "year": 2025
                },
                {
                    "n": 9,
                    "title": "Good Vibrations? A Qualitative Study of Co-Creation, Communication, Flow, and Trust in Vibe Coding",
                    "url": "https://consensus.app/papers/details/7e2e4a87462858b8827307f23b5cddf1/?utm_source=claude_desktop",
                    "authors": "V. Pimenova et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which comparison answers this best?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-14",
            "claim": "Self-testing during generation predicts whether a generated application works, with a Pearson correlation of 0.72 against end-to-end accuracy",
            "grade": "moderate",
            "boundary": "Vibe Code Bench, 16 frontier models of 2026. Correlational. RepoZero independently names self-verification through generated tests as the critical direction",
            "role": "key",
            "sources": [
                {
                    "n": 13,
                    "title": "Vibe Code Bench: Evaluating AI Models on End-to-End Web Application Development",
                    "url": "https://consensus.app/papers/details/3a5167cbba275188ab1f07f6421ce910/?utm_source=claude_desktop",
                    "authors": "H. Tran et al.",
                    "year": 2026
                },
                {
                    "n": 26,
                    "title": "RepoZero: Can LLMs Generate a Code Repository from Scratch?",
                    "url": "https://consensus.app/papers/details/17c1d5bf96785e89b4df9fbdc74da0e1/?utm_source=claude_desktop",
                    "authors": "Zhao-Xi Zhang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which comparison best shows if its verdicts are correct?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-36",
            "claim": "Whether a generated app counts as working depends on who checks: pairwise step-level agreement between evaluators ranged from 31.8 to 93.6 percent, and only a purpose-built evaluator reached 99 percent agreement with human experts",
            "grade": "moderate",
            "boundary": "Two 2026 end-to-end web application benchmarks with frontier models",
            "role": "key",
            "sources": [
                {
                    "n": 13,
                    "title": "Vibe Code Bench: Evaluating AI Models on End-to-End Web Application Development",
                    "url": "https://consensus.app/papers/details/3a5167cbba275188ab1f07f6421ce910/?utm_source=claude_desktop",
                    "authors": "H. Tran et al.",
                    "year": 2026
                },
                {
                    "n": 14,
                    "title": "ViBench: A Benchmark on Vibe Coding",
                    "url": "https://consensus.app/papers/details/4a04e957c78c590fa70438e5f521660f/?utm_source=claude_desktop",
                    "authors": "P. Zhong et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which comparison do you pay for, to avoid missing the best agent for your project?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-81",
            "claim": "A model's general coding rank does not carry over to specialized frameworks: top general-domain models did not consistently lead across 12 application domains, and the best coding agent, Claude Code, reached 34.2 percent on domain-specific project tasks",
            "grade": "moderate",
            "boundary": "DomainCodeBench with ten LLMs, published 2024 to 2026, and KOCO-BENCH in 2026 with Gemini 2.5 Pro among the models. Complements `-64`, which holds the general-benchmark belief",
            "role": "key",
            "sources": [
                {
                    "n": 94,
                    "title": "Top General Performance = Top Domain Performance? DomainCodeBench: A Multi-domain Code Generation Benchmark",
                    "url": "https://consensus.app/papers/details/767b114f192b524dab690a9eb8610e0c/?utm_source=claude_desktop",
                    "authors": "De-Wu Zheng et al.",
                    "year": 2024
                },
                {
                    "n": 95,
                    "title": "KOCO-BENCH: Can Large Language Models Leverage Domain Knowledge in Software Development?",
                    "url": "https://consensus.app/papers/details/7cccb619b737518b87eb9e17f21434ae/?utm_source=claude_desktop",
                    "authors": "Xue Jiang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which comparison gives the teacher the best answer?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-47",
            "claim": "Students building a frontend through an LLM alone were more likely to end with runnable code when their queries asked it to fix errors, regardless of prior knowledge",
            "grade": "moderate",
            "boundary": "One 2025 study of students restricted to LLM-written code on a frontend framework. Models not compared. One study only",
            "role": "key",
            "sources": [
                {
                    "n": 36,
                    "title": "Impact of Developer Queries on the Effectiveness of Conversational Large Language Models in Programming",
                    "url": "https://consensus.app/papers/details/73ef308660bf5299b35e8f60b746b5fe/?utm_source=claude_desktop",
                    "authors": "Viktor Taneski et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which comparison of accessibility faults does the plan for the live app still need?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-103",
            "claim": "Generated native Android screens carry accessibility faults too, and the layout toolkit matters: across 702 issues in four studies, Jetpack Compose screens were more accessible than screens built with other layout methods",
            "grade": "moderate",
            "boundary": "One 2026 paper with four studies of seven mobile UI types, with ChatGPT, Sabiá and GitHub Copilot. The same paper found that explicit requests for accessibility often added problems, which agrees with `-78`",
            "role": "key",
            "sources": [
                {
                    "n": 143,
                    "title": "Designing for all? Accessibility of native android interfaces from large language models",
                    "url": "https://consensus.app/papers/details/c5c756ddf00b5fae90ca086d71ccb948/?utm_source=claude_desktop",
                    "authors": "Daniel Mesquita Feijó Rabelo et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which comparison tests the conclusion of the teammate?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-29",
            "claim": "Human-led instruction beats AI-led instruction in vibe coding: AI-provided instructions often collapsed performance, and hybrids did best when humans gave the instructions and the AI evaluated",
            "grade": "moderate",
            "boundary": "20 experiments with 737 participants, 2026. Models not named in the abstract",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "Why Human Guidance Matters in Collaborative Vibe Coding",
                    "url": "https://consensus.app/papers/details/f7c0f092b8285251879b219ac919dc8b/?utm_source=claude_desktop",
                    "authors": "Haoyu Hu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which comparison tests the proposed rule for your developers?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-47",
            "claim": "Students building a frontend through an LLM alone were more likely to end with runnable code when their queries asked it to fix errors, regardless of prior knowledge",
            "grade": "moderate",
            "boundary": "One 2025 study of students restricted to LLM-written code on a frontend framework. Models not compared. One study only",
            "role": "key",
            "sources": [
                {
                    "n": 36,
                    "title": "Impact of Developer Queries on the Effectiveness of Conversational Large Language Models in Programming",
                    "url": "https://consensus.app/papers/details/73ef308660bf5299b35e8f60b746b5fe/?utm_source=claude_desktop",
                    "authors": "Viktor Taneski et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which comparison tests what the colleague says?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-04",
            "claim": "Programming knowledge still predicts vibe coding success: both writing skill and computer-science achievement predicted performance, and CS achievement stayed significant after controlling for general cognitive skills",
            "grade": "moderate",
            "boundary": "A preregistered 2026 study of 100 tertiary students in a vibe coding environment that mirrors commercial tools. A 2025 case study found that debugging demanded a foundation in programming concepts",
            "role": "key",
            "sources": [
                {
                    "n": 7,
                    "title": "Computer Science Achievement and Writing Skills Predict Vibe Coding Proficiency",
                    "url": "https://consensus.app/papers/details/3c7395bc45cc5874a8d2ce5eceeb2e5a/?utm_source=claude_desktop",
                    "authors": "S. Thorgeirsson et al.",
                    "year": 2026
                },
                {
                    "n": 4,
                    "title": "Vibe Coding in Practice: Building a Driving Simulator Without Expert Programming Skills",
                    "url": "https://consensus.app/papers/details/df7bdee7ec015e42b4d1f7eda00bcb97/?utm_source=claude_desktop",
                    "authors": "Margarida Fortes-Ferreira et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which comparison tests what the teacher says about the prompts?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-88",
            "claim": "When a generated program is wrong, novices add detail to the request instead of starting over or reading the code: beginners kept extending a failing prompt even when a fresh one would have worked better, and students whose prompts failed clarified their intent instead of tracing the code or the failing tests",
            "grade": "moderate",
            "boundary": "120 beginning coders with a code model of 2023, whose prompting did not improve during the study, and more than 900 CS1 students with GPT-4o mini in 2026. `-61` holds the choice between editing and re-prompting by bug source",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "How Beginning Programmers and Code LLMs (Mis)read Each Other",
                    "url": "https://consensus.app/papers/details/a9c70cabee965d588b487af42c2b6b65/?utm_source=claude_desktop",
                    "authors": "S. Nguyen et al.",
                    "year": 2024
                },
                {
                    "n": 108,
                    "title": "Understanding Student Perceptions, Mistakes, and Debugging Approaches when Solving Natural Language Programming Tasks",
                    "url": "https://consensus.app/papers/details/6dc5b18b8caf5840b21076403f948d05/?utm_source=claude_desktop",
                    "authors": "K. Riegel et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-26",
            "claim": "When the AI is stuck, re-prompting until it works will get there",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: repeated prompts often restate an earlier intent, regeneration is experienced as rolling the dice, unhelpful responses drive abandonment, and models degrade when they extend their own code. 2024 to 2026",
            "role": "distractor",
            "sources": [
                {
                    "n": 1,
                    "title": "Building Software by Rolling the Dice: A Qualitative Study of Vibe Coding",
                    "url": "https://consensus.app/papers/details/aad4dd3f2067533d93212a1f064e7f86/?utm_source=claude_desktop",
                    "authors": "Yi-Hung Chou et al.",
                    "year": 2025
                },
                {
                    "n": 28,
                    "title": "\"Should I Give Up Now?\" Investigating LLM Pitfalls in Software Engineering",
                    "url": "https://consensus.app/papers/details/dad08bb768795753ac27d8ee13ddb109/?utm_source=claude_desktop",
                    "authors": "Jiessie Tie et al.",
                    "year": 2024
                },
                {
                    "n": 14,
                    "title": "ViBench: A Benchmark on Vibe Coding",
                    "url": "https://consensus.app/papers/details/4a04e957c78c590fa70438e5f521660f/?utm_source=claude_desktop",
                    "authors": "P. Zhong et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which conclusion about teams that use these systems does the sentence support?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-100",
            "claim": "A generated web app can look right and still fail in behavior: 13 of 14 systems scored lower on behavior than on visual match, audited deliveries had unresponsive controls 90.1 percent of the time, and every app in a four-app study held a silent failure",
            "grade": "moderate",
            "boundary": "VISTA, 14 coding systems in 2026 with a best joint score of 0.553 on web and 0.378 on mobile. FlowCheck, 23 failures across 4 apps from 3 vibe coding systems in 2026. A 2026 study of 450 scripts from Claude 3.5 Haiku, GPT-4o-mini and Gemini 2.5 Flash, where about 85 percent ran and about 45 percent of those failed silently. Extends `-19` with rates",
            "role": "key",
            "sources": [
                {
                    "n": 135,
                    "title": "FlowCheck: Helping End-Users Specify and Verify Intent in Vibe-Coded Web Apps",
                    "url": "https://consensus.app/papers/details/2e32f7a33ea451ae80d51600b62830cd/?utm_source=claude_desktop",
                    "authors": "Reya Vir et al.",
                    "year": 2026
                },
                {
                    "n": 136,
                    "title": "VISTA: An End-to-End Benchmark for Visual Spec-to-Web-App Coding Agents",
                    "url": "https://consensus.app/papers/details/7a0784be026e5f54800518eee2dfec18/?utm_source=claude_desktop",
                    "authors": "Jun-Jia Guo et al.",
                    "year": 2026
                },
                {
                    "n": 137,
                    "title": "Is Vibe Coding the Future? An Empirical Assessment of LLM Generated Codes for Construction Safety",
                    "url": "https://consensus.app/papers/details/7e00b705a6195437addd64b3fb234082/?utm_source=claude_desktop",
                    "authors": "S. Jamil Uddin",
                    "year": 2026
                }
            ]
        }
    ],
    "Which conclusion about the 35 repeated requests do you accept?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-07",
            "claim": "Much of a vibe coding session is waiting and repetition: builders spent over 20 percent of session time waiting for the model, and for some participants nearly 40 percent of prompts repeated an earlier intent",
            "grade": "moderate",
            "boundary": "One 2025 grounded-theory study of 7 live-streamed sessions and 254 prompts. Small sample, and the tools are those streamers chose in 2025",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Building Software by Rolling the Dice: A Qualitative Study of Vibe Coding",
                    "url": "https://consensus.app/papers/details/aad4dd3f2067533d93212a1f064e7f86/?utm_source=claude_desktop",
                    "authors": "Yi-Hung Chou et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which conclusion about the release rule does this comparison support?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-79",
            "claim": "Generated service applications that pass their functional tests degrade under sustained load: in 48- to 50-hour runs, memory grew steadily in most application and environment combinations",
            "grade": "moderate",
            "boundary": "Two studies from one group, 2025 and 2026, with Bolt and other LLM generation platforms on BaxBench backend scenarios. The 2026 study found the same aging patterns in human-written implementations, so the finding is that functional tests miss it, not that generated code ages worse",
            "role": "key",
            "sources": [
                {
                    "n": 90,
                    "title": "Investigating Software Aging in LLM-Generated Software Systems",
                    "url": "https://consensus.app/papers/details/fbf16699f9c6554891a0f18b6010b756/?utm_source=claude_desktop",
                    "authors": "César Santos et al.",
                    "year": 2025
                },
                {
                    "n": 91,
                    "title": "Software Aging in LLM-Generated Applications: Runtime Evidence, Static Analysis, and Human-Written Comparisons",
                    "url": "https://consensus.app/papers/details/14f5375b15be59ab91952b19a91aa874/?utm_source=claude_desktop",
                    "authors": "César Santos et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which conclusion does study 2 support that study 1 does not?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-95",
            "claim": "Of the two skills that predict vibe coding performance, programming knowledge outweighs writing: CS achievement correlated at r = .39 and writing skill at r = .29, with CS adding about twice the unique variance, and prompts written at a higher English proficiency gave more correct code with every model tested",
            "grade": "moderate",
            "boundary": "The preregistered 2026 study of 100 tertiary students behind `-04`, and a 2025 study that rewrote 164 HumanEval prompts at CEFR levels across several models. Extends `-04` with the order of the effects. `-69` holds prompts in other languages",
            "role": "key",
            "sources": [
                {
                    "n": 7,
                    "title": "Computer Science Achievement and Writing Skills Predict Vibe Coding Proficiency",
                    "url": "https://consensus.app/papers/details/3c7395bc45cc5874a8d2ce5eceeb2e5a/?utm_source=claude_desktop",
                    "authors": "S. Thorgeirsson et al.",
                    "year": 2026
                },
                {
                    "n": 121,
                    "title": "How Natural Language Proficiency Shapes Generative AI Code for Software Engineering Tasks",
                    "url": "https://consensus.app/papers/details/ca978ed32cf35966854d0fcff87a7e07/?utm_source=claude_desktop",
                    "authors": "Ruksit Rojpaisarnkit et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which conclusion goes further than this test of the two displays?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-71",
            "claim": "Breaking AI-generated data analysis into visible steps helps people check it: step-wise or phase-wise decomposition, helper columns and visual traces of the code made errors easier to find than a chat reply with raw code",
            "grade": "moderate",
            "boundary": "Four small within-subjects studies from 2023 to 2025 (n=18, 24, 12 and 18) with code generators of those years, and a 2025 survey in which step formatting helped business users only partly (`-21`). Research prototypes, not commercial builders",
            "role": "key",
            "sources": [
                {
                    "n": 66,
                    "title": "Improving Steering and Verification in AI-Assisted Data Analysis with Interactive Task Decomposition",
                    "url": "https://consensus.app/papers/details/ed5b7a945b105795b4c5f28b4cac8954/?utm_source=claude_desktop",
                    "authors": "Majeed Kazemitabaar et al.",
                    "year": 2024
                },
                {
                    "n": 67,
                    "title": "COLDECO: An End User Spreadsheet Inspection Tool for AI-Generated Code",
                    "url": "https://consensus.app/papers/details/39f013a87a9b59eda24327d499698d32/?utm_source=claude_desktop",
                    "authors": "Kasra Ferdowsi et al.",
                    "year": 2023
                },
                {
                    "n": 68,
                    "title": "WaitGPT: Monitoring and Steering Conversational LLM Agent in Data Analysis with On-the-Fly Code Visualization",
                    "url": "https://consensus.app/papers/details/643565c558af5c2b9faac3494983c313/?utm_source=claude_desktop",
                    "authors": "Liwenhan Xie et al.",
                    "year": 2024
                },
                {
                    "n": 69,
                    "title": "ViseGPT: Towards Better Alignment of LLM-generated Data Wrangling Scripts and User Prompts",
                    "url": "https://consensus.app/papers/details/7d759f0b06f75f4a9543daba9dc6f122/?utm_source=claude_desktop",
                    "authors": "Jiajun Zhu et al.",
                    "year": 2025
                },
                {
                    "n": 20,
                    "title": "Non-programmers Assessing AI-Generated Code: A Case Study of Business Users Analyzing Data",
                    "url": "https://consensus.app/papers/details/c6df620bacce5373b04ae98724bee5df/?utm_source=claude_desktop",
                    "authors": "Yuvraj Virk et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which conclusion goes further than this trial of two styles?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-83",
            "claim": "Error help shaped like an expert's explanation speeds novice repair where a stock LLM explanation does not: handwritten expert explanations beat GPT-4 in 2024, and GPT-4o tuned to the expert style beat baseline GPT-4o in 2025, although students preferred the baseline",
            "grade": "moderate",
            "boundary": "Two within-subjects studies of CS1 students on six debugging tasks each, 106 students with GPT-4 in 2024 and 80 with GPT-4o in 2025. The task itself affected reruns and failures more than the message style did. Extends `-27`. Learning effects of error feedback belong to `ai_workflow`",
            "role": "key",
            "sources": [
                {
                    "n": 30,
                    "title": "Not the Silver Bullet: LLM-enhanced Programming Error Messages are Ineffective in Practice",
                    "url": "https://consensus.app/papers/details/f11d7917f8695359b5b87557d5ca6427/?utm_source=claude_desktop",
                    "authors": "Eddie Antonio Santos et al.",
                    "year": 2024
                },
                {
                    "n": 100,
                    "title": "It's Dangerous to Prompt Alone! Exploring How Fine-Tuning GPT-4o Affects Novices' Programming Error Resolution",
                    "url": "https://consensus.app/papers/details/e972272ad3ff5c2098fd863c3e68f904/?utm_source=claude_desktop",
                    "authors": "Eddie Antonio Santos et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which conclusion of a colleague goes further than these pages allow?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-78",
            "claim": "Asking for accessibility in the prompt does not make a generated site accessible: with ChatGPT and Claude it reduced violations but semantic barriers persisted, and across five AI design tools it did not improve compliance",
            "grade": "moderate",
            "boundary": "Two 2025 evaluations against WCAG 2.1, of chat models and of AI design tools of that year",
            "role": "key",
            "sources": [
                {
                    "n": 72,
                    "title": "When LLM-Generated Code Perpetuates User Interface Accessibility Barriers, How Can We Break the Cycle?",
                    "url": "https://consensus.app/papers/details/1687986cdbbf5bbb89b6ecc1055caeaf/?utm_source=claude_desktop",
                    "authors": "Alexandra E. Gurita et al.",
                    "year": 2025
                },
                {
                    "n": 73,
                    "title": "Insights and Implications of Evaluating Accessibility Compliance in AI-Generated Web Interfaces",
                    "url": "https://consensus.app/papers/details/ea679cdb2c045717a213857e7890976d/?utm_source=claude_desktop",
                    "authors": "Alexandra E. Gurita et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which conclusion of a colleague goes further than these survey results?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-53",
            "claim": "People who code with AI mostly check its output by running it: automated tests and review by another person are rare, and confidence in the check tracks confidence in the tool and in oneself, not the strategy used",
            "grade": "moderate",
            "boundary": "527 accounts from a 2025 survey of researchers who write code, with a 2025 grey literature review of skipped testing. Tools of 2025, models not named",
            "role": "key",
            "sources": [
                {
                    "n": 51,
                    "title": "How Researchers Use and Verify AI Coding Assistants: Tasks and Validation Practices in Scientific Programming",
                    "url": "https://consensus.app/papers/details/569a14b1a80d5226a37d0c6b4770abb9/?utm_source=claude_desktop",
                    "authors": "Gabrielle O'Brien et al.",
                    "year": 2026
                },
                {
                    "n": 3,
                    "title": "Vibe Coding in Practice: Motivations, Challenges, and a Future Outlook – a Grey Literature Review",
                    "url": "https://consensus.app/papers/details/25d1309b513b50aa90096f0d39d217ed/?utm_source=claude_desktop",
                    "authors": "Ahmed Fawzy et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which conclusion of the organizers goes further than this survey about AI use?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-70",
            "claim": "Generative AI has not evened out who does the technical building: in a large hackathon, women used it less than men for coding, prototyping and API integration, with minimal or reversed gaps for brainstorming and market research",
            "grade": "moderate",
            "boundary": "A 2025 quantitative study of one of the largest hackathons, and a 2024 survey of 2,692 Norwegian students in which men used chatbots more often and for more kinds of task. Models not named. Self-reported use, not build outcomes",
            "role": "key",
            "sources": [
                {
                    "n": 88,
                    "title": "Hey ChatGPT, are we winning yet? A gendered analysis of generative AI usage in hackathons",
                    "url": "https://consensus.app/papers/details/3c2482bb34185968858f020c813cc4b8/?utm_source=claude_desktop",
                    "authors": "A. Górska et al.",
                    "year": 2025
                },
                {
                    "n": 89,
                    "title": "Gender Differences in the Use of Generative Artificial Intelligence Chatbots in Higher Education: Characteristics and Consequences",
                    "url": "https://consensus.app/papers/details/f60d27efdef95f7a989f4513157f936a/?utm_source=claude_desktop",
                    "authors": "Anja Møgelvang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which content of the student messages supports the statement of the teacher?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-89",
            "claim": "Novices given a task that the AI cannot solve outright fall into a loop of submitting the wrong generated code and asking the AI to fix it, instead of diagnosing the fault",
            "grade": "moderate",
            "boundary": "37 students with ChatGPT in 2025 on a task it could not solve directly, 30 novices with GPT-4o in 2024 who relied on repeated prompting instead of independent debugging, and 2025 engineering students who could not find and fix bugs in generated MATLAB code. The learning outcomes of these studies belong to `ai_workflow`",
            "role": "key",
            "sources": [
                {
                    "n": 109,
                    "title": "How Do Programming Students Use Generative AI?",
                    "url": "https://consensus.app/papers/details/bab41c82b96b5aaa8c77064372ab56c4/?utm_source=claude_desktop",
                    "authors": "Christian Rahe et al.",
                    "year": 2025
                },
                {
                    "n": 110,
                    "title": "Efficiency or Understanding? Novice Programmers' Problem-Solving With and Without ChatGPT",
                    "url": "https://consensus.app/papers/details/788f9d5efb7452379b08d6254094008b/?utm_source=claude_desktop",
                    "authors": "May Marie P. Talandron-Felipe",
                    "year": 2025
                },
                {
                    "n": 111,
                    "title": "Engineering Students' Experiences With ChatGPT to Generate Code for Disciplinary Programming",
                    "url": "https://consensus.app/papers/details/55cf2b58cc675a439252156694374fd9/?utm_source=claude_desktop",
                    "authors": "Camilo Vieira et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which count answers the team's question best?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-98",
            "claim": "A successful build hides whether a generated mobile app works: the best of 12 LLMs made 18.8 percent of 101 Android apps functionally correct, and OpenHarmony apps built in 95 to 100 percent of tasks while only 48 to 58 percent completed the task",
            "grade": "moderate",
            "boundary": "AppForge in 2025, where GPT-5 was the best model. SWE-Bench Mobile in 2026, 22 agent and model configurations with a best of 12 percent and up to a sixfold gap from agent design. OpenHarmony Bench in 2026 with eight LLMs",
            "role": "key",
            "sources": [
                {
                    "n": 129,
                    "title": "AppForge: From Assistant to Independent Developer - Are GPTs Ready for Software Development?",
                    "url": "https://consensus.app/papers/details/893e53d3e56e59b7a5d1ad13bb688962/?utm_source=claude_desktop",
                    "authors": "De-Zhi Ran et al.",
                    "year": 2025
                },
                {
                    "n": 130,
                    "title": "SWE-Bench Mobile: Can Large Language Model Agents Develop Industry-Level Mobile Applications?",
                    "url": "https://consensus.app/papers/details/53522630f0785284ad1c98b3b480543a/?utm_source=claude_desktop",
                    "authors": "Mu-Xin Tian et al.",
                    "year": 2026
                },
                {
                    "n": 131,
                    "title": "OpenHarmony Bench: Evaluating LLMs and Coding Agents on OpenHarmony App Development",
                    "url": "https://consensus.app/papers/details/ffcfbec174e756838c645b2a702578c1/?utm_source=claude_desktop",
                    "authors": "Li Li et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which count do you need before you accept the reason of your colleague?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-76",
            "claim": "Handing the check of a generated web app to an AI testing agent is not yet reliable: every vision-language model tested performed poorly at finding the annotated bugs in 102 AI-generated web apps, and an agent tester's bug reports on 120 websites were 85 percent false positives",
            "grade": "moderate",
            "boundary": "A 2026 benchmark of 102 AI-generated web applications with mainstream vision-language models, and a 2025 agent-based tester on 120 human-built academic websites. The builder's delegation of a check stays here; model self-verification belongs to `llm_fundamentals`",
            "role": "key",
            "sources": [
                {
                    "n": 96,
                    "title": "Framework and Benchmark for Code-Driven Agentic Testing in Web Development",
                    "url": "https://consensus.app/papers/details/43612ac6201350cfbdea39449e14bb66/?utm_source=claude_desktop",
                    "authors": "Bin Hong et al.",
                    "year": 2026
                },
                {
                    "n": 97,
                    "title": "AI Agents for Web Testing: A Case Study in the Wild",
                    "url": "https://consensus.app/papers/details/aae8d27dd61558c68c27c05707f13ed2/?utm_source=claude_desktop",
                    "authors": "Naimeng Ye et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which count shows a problem that the measured time does not already include?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-93",
            "claim": "Blind and low-vision programmers gain speed and access from AI code assistants but meet new barriers: they struggle to convey intent and to interpret output across views, are flooded by suggestions, and are more exposed to hallucinations than sighted colleagues",
            "grade": "moderate",
            "boundary": "A 2025 task study of developers with visual impairments using an AI coding assistant, a two-week 2025 study of 16 screen reader programmers with GitHub Copilot, and 39 interviews with blind and low-vision software professionals in 2025",
            "role": "key",
            "sources": [
                {
                    "n": 115,
                    "title": "The Impact of Generative AI Coding Assistants on Developers Who Are Visually Impaired",
                    "url": "https://consensus.app/papers/details/be08b13e5bf5549f897150579a4092a3/?utm_source=claude_desktop",
                    "authors": "Claudia Flores-Saviaga et al.",
                    "year": 2025
                },
                {
                    "n": 116,
                    "title": "Programmers Who Use Screen Readers in the Vibe Coding Era: Adaptation, Empowerment, and New Accessibility Landscape",
                    "url": "https://consensus.app/papers/details/ddb8afefb3925f339a132e8e903ef972/?utm_source=claude_desktop",
                    "authors": "Nan Chen et al.",
                    "year": 2026
                },
                {
                    "n": 117,
                    "title": "\"Game Changer\" or \"Overenthusiastic Drunk Acquaintance\"? Generative AI Use by Blind and Low Vision Software Professionals in the Workplace",
                    "url": "https://consensus.app/papers/details/26541c61f6e950b98fdbf82152c3f4e6/?utm_source=claude_desktop",
                    "authors": "Yoonha Cha et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which count tests the \"90 percent ready\" of the product manager best?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-51",
            "claim": "Product teams use vibe coding for early front-end prototypes and rarely for production: integration with backends, APIs and deployment pipelines is the main bottleneck after the minimum viable product",
            "grade": "moderate",
            "boundary": "Interviews with 22 product team members in 2025, and a 2026 mixed-methods study of 85 surveyed users. Tools of 2025, models not named",
            "role": "key",
            "sources": [
                {
                    "n": 44,
                    "title": "Vibe Coding in Product Teams: Reconfiguring AI-Assisted Workflows, Prototyping, and Collaboration",
                    "url": "https://consensus.app/papers/details/6d214776eb2f5e12bfb853b2c1a5a47f/?utm_source=claude_desktop",
                    "authors": "Jie Li et al.",
                    "year": 2025
                },
                {
                    "n": 17,
                    "title": "From Throw-Away to Takeaway: How GenAI and Vibe Coding Accelerate Prototyping Across Technical Skill Levels",
                    "url": "https://consensus.app/papers/details/d61fd0859c28525f9aa4ebd266222457/?utm_source=claude_desktop",
                    "authors": "Charlotte Kobiella et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-11",
            "claim": "A vibe-coded app that works in the demo is close to production ready",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: app builder platforms showed a steep production-readiness cliff, the best frontier models built fully working apps under two thirds of the time, and deployed builder-made tools carried defects that only an independent audit found. 2025 and 2026 tools",
            "role": "distractor",
            "sources": [
                {
                    "n": 11,
                    "title": "SWE-WebDevBench: Evaluating Coding Agent Application Platforms as Virtual Software Agencies",
                    "url": "https://consensus.app/papers/details/35cdab80e1cc59319da599551403d2d2/?utm_source=claude_desktop",
                    "authors": "Siddhant Saxena et al.",
                    "year": 2026
                },
                {
                    "n": 13,
                    "title": "Vibe Code Bench: Evaluating AI Models on End-to-End Web Application Development",
                    "url": "https://consensus.app/papers/details/3a5167cbba275188ab1f07f6421ce910/?utm_source=claude_desktop",
                    "authors": "H. Tran et al.",
                    "year": 2026
                },
                {
                    "n": 21,
                    "title": "Clinician-led, AI-assisted clinical software development: multi-domain verification of a deployed ePROM application.",
                    "url": "https://consensus.app/papers/details/901e5c8cd2215893a3bb439aa5059b3e/?utm_source=claude_desktop",
                    "authors": "A. Munuera et al.",
                    "year": 2026
                },
                {
                    "n": 22,
                    "title": "Building a research-software catalog with a coding agent: from hackathon prototype to public deployment",
                    "url": "https://consensus.app/papers/details/72f2cef22cdd579b86c41d34852cee6f/?utm_source=claude_desktop",
                    "authors": "Kazuyoshi Yoshimi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which data from the log tests the conclusion of the teacher?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-24",
            "claim": "Builders move from prompting to manual editing as tasks get harder, and most of those edits are short last-mile repairs, often a single line",
            "grade": "moderate",
            "boundary": "13,305 interactions from 355 introductory students in 2025, and a 2025 framework analysis naming the decision of when to edit by hand as a core vibe coding skill",
            "role": "key",
            "sources": [
                {
                    "n": 27,
                    "title": "Interleaving Natural Language Prompting with Code Editing for Solving Programming Tasks with Generative AI Models",
                    "url": "https://consensus.app/papers/details/2ff41de42cac5be2bb749a7750fa8cbf/?utm_source=claude_desktop",
                    "authors": "Victor-Alexandru Pădurean et al.",
                    "year": 2025
                },
                {
                    "n": 2,
                    "title": "Vibe coding: programming through conversation with artificial intelligence",
                    "url": "https://consensus.app/papers/details/cfcc0e2049045418a3d16e9ae06a7317/?utm_source=claude_desktop",
                    "authors": "Advait Sarkar et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which default do you give the agent for the start of a feature?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-39",
            "claim": "Experienced professional developers mostly do not vibe code with agents: they keep control of design and implementation, and use their expertise to steer the agent",
            "grade": "moderate",
            "boundary": "Field observations of 13 and a survey of 99 experienced developers using agents in 2025, with a 2025 interview study placing developers on a continuum from delegation to co-creation. Models not named",
            "role": "key",
            "sources": [
                {
                    "n": 35,
                    "title": "Professional Software Developers Don't Vibe, They Control: AI Agent Use for Coding in 2025",
                    "url": "https://consensus.app/papers/details/3a21d97df568534c9106225b8b75e8c4/?utm_source=claude_desktop",
                    "authors": "R. Huang et al.",
                    "year": 2025
                },
                {
                    "n": 9,
                    "title": "Good Vibrations? A Qualitative Study of Co-Creation, Communication, Flow, and Trust in Vibe Coding",
                    "url": "https://consensus.app/papers/details/7e2e4a87462858b8827307f23b5cddf1/?utm_source=claude_desktop",
                    "authors": "V. Pimenova et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which detail of the test by the maker most likely explains the 17 additional apps?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-65",
            "claim": "A complete app generated by a coding agent often does not run on another machine: 68.3 percent of artifacts ran out of the box in a clean environment, and half of the failures were missing dependencies and configuration rather than faulty code",
            "grade": "moderate",
            "boundary": "One 2026 study of 300 artifacts from three coding agents across Python, JavaScript and Java. Java ran at 44 percent",
            "role": "key",
            "sources": [
                {
                    "n": 53,
                    "title": "AI-Generated Code Is Not Reproducible (Yet): An Empirical Study of Execution Reliability in LLM-Based Coding Agents",
                    "url": "https://consensus.app/papers/details/30bf2827d99a51dcbc57c6a952d5047d/?utm_source=claude_desktop",
                    "authors": "Bhanu Prakash Vangala et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which difference between the two builders does this review plan most likely ignore?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-02",
            "claim": "Non-coders, novices and professional developers perceive the quality of vibe-coded software similarly, but their capacity to evaluate, debug and verify it differs with experience",
            "grade": "moderate",
            "boundary": "A 2026 survey of 162 vibe coders, and a 2025 think-aloud study in which advanced students gave far more codebase context than introductory students on Replit",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "From Prompting to Verification: How Experience Shapes Vibe Coding Practices",
                    "url": "https://consensus.app/papers/details/1944aa7fef815a65a0fd1ae510ba7d84/?utm_source=claude_desktop",
                    "authors": "Ahmed Fawzy et al.",
                    "year": 2026
                },
                {
                    "n": 6,
                    "title": "Exploring Student-AI Interactions in Vibe Coding",
                    "url": "https://consensus.app/papers/details/1a7812dc8619577b979db9a616691042/?utm_source=claude_desktop",
                    "authors": "Francis Geng et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which difference between the two tools is the most likely cause of this gap?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-62",
            "claim": "The model tier decides much of a whole-app outcome: across 13 frontier models in 2026, whole-repository pass@1 ran from 11.7 to 67.7 percent, and in 2025 paid models built 11 to 14 of 16 requested functions where free ones built 0 to 4",
            "grade": "moderate",
            "boundary": "E2E-SWE with 13 models in 2026, ViBench in 2026 where no open-weight model passed 12 percent first time, and a 2025 non-technical prompting study with Gemini Pro and GPT-5",
            "role": "key",
            "sources": [
                {
                    "n": 63,
                    "title": "E2E-SWE: Benchmarking LLMs on Building Working Codebases from Scratch",
                    "url": "https://consensus.app/papers/details/2a308ca639705fd986f4eee52ba2c44f/?utm_source=claude_desktop",
                    "authors": "Hantian Ding et al.",
                    "year": 2026
                },
                {
                    "n": 14,
                    "title": "ViBench: A Benchmark on Vibe Coding",
                    "url": "https://consensus.app/papers/details/4a04e957c78c590fa70438e5f521660f/?utm_source=claude_desktop",
                    "authors": "P. Zhong et al.",
                    "year": 2026
                },
                {
                    "n": 56,
                    "title": "Using Natural Language Prompts With AI Models for Low-Cost Assistive Software Design: Exploratory Comparative Evaluation",
                    "url": "https://consensus.app/papers/details/bdcfa580ae935c37baf65a1b56d84751/?utm_source=claude_desktop",
                    "authors": "F. Bañuls-Lapuerta et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which discovery about the 16 models gives the link a cause other than the tests?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-14",
            "claim": "Self-testing during generation predicts whether a generated application works, with a Pearson correlation of 0.72 against end-to-end accuracy",
            "grade": "moderate",
            "boundary": "Vibe Code Bench, 16 frontier models of 2026. Correlational. RepoZero independently names self-verification through generated tests as the critical direction",
            "role": "key",
            "sources": [
                {
                    "n": 13,
                    "title": "Vibe Code Bench: Evaluating AI Models on End-to-End Web Application Development",
                    "url": "https://consensus.app/papers/details/3a5167cbba275188ab1f07f6421ce910/?utm_source=claude_desktop",
                    "authors": "H. Tran et al.",
                    "year": 2026
                },
                {
                    "n": 26,
                    "title": "RepoZero: Can LLMs Generate a Code Repository from Scratch?",
                    "url": "https://consensus.app/papers/details/17c1d5bf96785e89b4df9fbdc74da0e1/?utm_source=claude_desktop",
                    "authors": "Zhao-Xi Zhang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which effect does this forecast most likely miss?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-15",
            "claim": "Errors compound when a model extends code it generated itself: seven of nine models degraded in the Vibe-on-Vibe setting, with complete failure rates rising sharply",
            "grade": "moderate",
            "boundary": "ViBench, nine models including Claude Opus 4.6 and GPT-5.2, 105 artifacts, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "ViBench: A Benchmark on Vibe Coding",
                    "url": "https://consensus.app/papers/details/4a04e957c78c590fa70438e5f521660f/?utm_source=claude_desktop",
                    "authors": "P. Zhong et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which effect of the 20-second limit do you expect in a typical session?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-49",
            "claim": "In 2026 agent workloads the long waits sit at the user: agent turns complete quickly, and the gaps between turns are user idle periods of minutes",
            "grade": "moderate",
            "boundary": "Production GitHub Copilot traces of 3.2 million users in June 2026, and 4,300 Claude Code and Codex sessions in 2026. Bounds `-07`, which measured waiting for the model in 2025 streamed chat sessions",
            "role": "key",
            "sources": [
                {
                    "n": 49,
                    "title": "Agentic Coding in the Wild: Characterizing GitHub Copilot Traces at Production Scale",
                    "url": "https://consensus.app/papers/details/761496a9d6335c0182b96386bb325aaf/?utm_source=claude_desktop",
                    "authors": "Ban-Ruo Liu et al.",
                    "year": 2026
                },
                {
                    "n": 50,
                    "title": "TraceLab: Characterizing Coding Agent Workloads for LLM Serving",
                    "url": "https://consensus.app/papers/details/5f07296280ce53a292ef71a0181417be/?utm_source=claude_desktop",
                    "authors": "Kan Zhu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which effect on the failures do you expect from the English requests?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-69",
            "claim": "Writing the request in a language other than English costs accuracy, and the cost shrinks with current commercial models: Chinese instructions cut pass@1 by at least 13 percent across nine code models, while GPT-5, Gemini 2.5 Pro and DeepSeek V3.2 showed only a slight English advantage",
            "grade": "moderate",
            "boundary": "Function-level benchmarks: nine code models in 2024, three reasoning models on HumanEval-XL in 2026, and a 2026 Verilog benchmark where open-source models lost up to 23.9 percent and commercial models stayed near parity. A 2024 study found non-native English speaking students could solve problems by prompting in their own language but struggled to name programming terms",
            "role": "key",
            "sources": [
                {
                    "n": 84,
                    "title": "Exploring Multi-Lingual Bias of Large Code Models in Code Generation",
                    "url": "https://consensus.app/papers/details/c2d1caf41e8657689cf10de6c5afc97b/?utm_source=claude_desktop",
                    "authors": "Chao-Zheng Wang et al.",
                    "year": 2024
                },
                {
                    "n": 85,
                    "title": "English or Spanish Prompts: Effect of Language Prompt on LLM Code Generation Quality",
                    "url": "https://consensus.app/papers/details/7a7109f3733c5399a5663852d49327cf/?utm_source=claude_desktop",
                    "authors": "Jose Antonio Mora-Monge et al.",
                    "year": 2026
                },
                {
                    "n": 86,
                    "title": "Understanding and Mitigating Multilingual Bias in LLM-Driven Verilog Code Generation via Hard-Example In-Context Learning",
                    "url": "https://consensus.app/papers/details/ab1e35ba74935f71b6788bb0a5c5ce75/?utm_source=claude_desktop",
                    "authors": "Guang Yang",
                    "year": 2026
                },
                {
                    "n": 87,
                    "title": "Breaking the Programming Language Barrier: Multilingual Prompting to Empower Non-Native English Learners",
                    "url": "https://consensus.app/papers/details/75800c72394d59369a78612447fa9869/?utm_source=claude_desktop",
                    "authors": "J. Prather et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which entry task fits the goal of the teacher?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-68",
            "claim": "The ability to break a task into parts predicts success when building with an LLM: a computational thinking score predicted who could develop software with ChatGPT, and learners without programming knowledge could not turn a task into requests the model could act on",
            "grade": "moderate",
            "boundary": "A 2023 experiment with ChatGPT of that year, which its authors call limited, a 2024 quasi-experiment with 50 learners and ChatGPT, and a 2025 study of 36 non-major students in which technical expertise, not AI familiarity or communication skill, predicted success. Complements `-04`",
            "role": "key",
            "sources": [
                {
                    "n": 81,
                    "title": "What Skills Do You Need When Developing Software Using ChatGPT? (Discussion Paper)",
                    "url": "https://consensus.app/papers/details/d3e5547234e652b69afe8dbcec5a56c4/?utm_source=claude_desktop",
                    "authors": "J. Jeuring et al.",
                    "year": 2023
                },
                {
                    "n": 82,
                    "title": "What factors will affect the effectiveness of using ChatGPT to solve programming problems? A quasi-experimental study",
                    "url": "https://consensus.app/papers/details/ae482df6163557ad89cfc7fbedbbeff1/?utm_source=claude_desktop",
                    "authors": "Y. Jing et al.",
                    "year": 2024
                },
                {
                    "n": 83,
                    "title": "Not Everyone Wins with LLMs: Behavioral Patterns and Pedagogical Implications in AI-assisted Data Analysis",
                    "url": "https://consensus.app/papers/details/8386ae7cd0745801b1ecb6acc597b559/?utm_source=claude_desktop",
                    "authors": "Qianou Ma et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which estimate do you give your manager for the listed behaviors that work?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-100",
            "claim": "A generated web app can look right and still fail in behavior: 13 of 14 systems scored lower on behavior than on visual match, audited deliveries had unresponsive controls 90.1 percent of the time, and every app in a four-app study held a silent failure",
            "grade": "moderate",
            "boundary": "VISTA, 14 coding systems in 2026 with a best joint score of 0.553 on web and 0.378 on mobile. FlowCheck, 23 failures across 4 apps from 3 vibe coding systems in 2026. A 2026 study of 450 scripts from Claude 3.5 Haiku, GPT-4o-mini and Gemini 2.5 Flash, where about 85 percent ran and about 45 percent of those failed silently. Extends `-19` with rates",
            "role": "key",
            "sources": [
                {
                    "n": 135,
                    "title": "FlowCheck: Helping End-Users Specify and Verify Intent in Vibe-Coded Web Apps",
                    "url": "https://consensus.app/papers/details/2e32f7a33ea451ae80d51600b62830cd/?utm_source=claude_desktop",
                    "authors": "Reya Vir et al.",
                    "year": 2026
                },
                {
                    "n": 136,
                    "title": "VISTA: An End-to-End Benchmark for Visual Spec-to-Web-App Coding Agents",
                    "url": "https://consensus.app/papers/details/7a0784be026e5f54800518eee2dfec18/?utm_source=claude_desktop",
                    "authors": "Jun-Jia Guo et al.",
                    "year": 2026
                },
                {
                    "n": 137,
                    "title": "Is Vibe Coding the Future? An Empirical Assessment of LLM Generated Codes for Construction Safety",
                    "url": "https://consensus.app/papers/details/7e00b705a6195437addd64b3fb234082/?utm_source=claude_desktop",
                    "authors": "S. Jamil Uddin",
                    "year": 2026
                }
            ]
        }
    ],
    "Which exercise is closest to the edits that these students make by hand?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-24",
            "claim": "Builders move from prompting to manual editing as tasks get harder, and most of those edits are short last-mile repairs, often a single line",
            "grade": "moderate",
            "boundary": "13,305 interactions from 355 introductory students in 2025, and a 2025 framework analysis naming the decision of when to edit by hand as a core vibe coding skill",
            "role": "key",
            "sources": [
                {
                    "n": 27,
                    "title": "Interleaving Natural Language Prompting with Code Editing for Solving Programming Tasks with Generative AI Models",
                    "url": "https://consensus.app/papers/details/2ff41de42cac5be2bb749a7750fa8cbf/?utm_source=claude_desktop",
                    "authors": "Victor-Alexandru Pădurean et al.",
                    "year": 2025
                },
                {
                    "n": 2,
                    "title": "Vibe coding: programming through conversation with artificial intelligence",
                    "url": "https://consensus.app/papers/details/cfcc0e2049045418a3d16e9ae06a7317/?utm_source=claude_desktop",
                    "authors": "Advait Sarkar et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which explanation does this pattern weaken most?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-70",
            "claim": "Generative AI has not evened out who does the technical building: in a large hackathon, women used it less than men for coding, prototyping and API integration, with minimal or reversed gaps for brainstorming and market research",
            "grade": "moderate",
            "boundary": "A 2025 quantitative study of one of the largest hackathons, and a 2024 survey of 2,692 Norwegian students in which men used chatbots more often and for more kinds of task. Models not named. Self-reported use, not build outcomes",
            "role": "key",
            "sources": [
                {
                    "n": 88,
                    "title": "Hey ChatGPT, are we winning yet? A gendered analysis of generative AI usage in hackathons",
                    "url": "https://consensus.app/papers/details/3c2482bb34185968858f020c813cc4b8/?utm_source=claude_desktop",
                    "authors": "A. Górska et al.",
                    "year": 2025
                },
                {
                    "n": 89,
                    "title": "Gender Differences in the Use of Generative Artificial Intelligence Chatbots in Higher Education: Characteristics and Consequences",
                    "url": "https://consensus.app/papers/details/f60d27efdef95f7a989f4513157f936a/?utm_source=claude_desktop",
                    "authors": "Anja Møgelvang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which explanation fits the different repairs of the two programs?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-61",
            "claim": "Learners who meet a runnable bug in generated code tend to edit the code directly and succeed more often next attempt, while a wrong program caused by the prompt leads them to refine the prompt",
            "grade": "moderate",
            "boundary": "2,636 sessions from 917 introductory students in a 2026 prompt-centered course with injected bugs. Models not named",
            "role": "key",
            "sources": [
                {
                    "n": 54,
                    "title": "When AI Is Wrong on Purpose: How Students Respond to Buggy GenAI Code",
                    "url": "https://consensus.app/papers/details/34820a39cddd538381316e7fc5518377/?utm_source=claude_desktop",
                    "authors": "K. Riegel et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which explanation for most of the failed AI apps does the result of the developers weaken?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-35",
            "claim": "Even with deployment abstracted away, an LLM built and deployed working code for 71.47 percent of real prompts from non-technical users, against 88.99 percent for humans",
            "grade": "moderate",
            "boundary": "One 2025 study with GPT-4o on a function-as-a-service platform. An existing LLM app platform reached 14.55 percent on the same prompts",
            "role": "key",
            "sources": [
                {
                    "n": 32,
                    "title": "LLM4FaaS: No-Code Application Development using LLMs and FaaS",
                    "url": "https://consensus.app/papers/details/ce8cdfdc82b851378b339011375d796f/?utm_source=claude_desktop",
                    "authors": "Minghe Wang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which explanation of the 30 failed tests is the most likely?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-41",
            "claim": "Building a working website from scratch failed most functional tests for the leading 2025 pairings: the best agent and model passed 27.8 percent of test cases, and Claude 3.7 Sonnet solved 25.1 percent of sequential project tasks first time",
            "grade": "moderate",
            "boundary": "WebGen-Bench with Bolt.diy on DeepSeek-R1, and Web-Bench with 50 projects of 20 tasks each, both 2025. `-13` holds the 2026 frontier rates",
            "role": "key",
            "sources": [
                {
                    "n": 37,
                    "title": "WebGen-Bench: Evaluating LLMs on Generating Interactive and Functional Websites from Scratch",
                    "url": "https://consensus.app/papers/details/a2fbf35f70a65cb78bda1d81b4a3498c/?utm_source=claude_desktop",
                    "authors": "Zi-Mu Lu et al.",
                    "year": 2025
                },
                {
                    "n": 38,
                    "title": "Web-Bench: A LLM Code Benchmark Based on Web Standards and Frameworks",
                    "url": "https://consensus.app/papers/details/6016510a9c6f5304905a328ba1cb296b/?utm_source=claude_desktop",
                    "authors": "Kai Xu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which explanation of the approvals does this typical case speak against?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-21",
            "claim": "People who cannot program cannot reliably verify AI-generated code: business users warned that the AI errs still missed critical flaws, many needing no technical knowledge, and step-by-step reformatting helped only partly",
            "grade": "moderate",
            "boundary": "A 2025 survey study of marketing and sales professionals, with consistent results for beginners judging generated code and editing prompts in 2024 and 2025",
            "role": "key",
            "sources": [
                {
                    "n": 20,
                    "title": "Non-programmers Assessing AI-Generated Code: A Case Study of Business Users Analyzing Data",
                    "url": "https://consensus.app/papers/details/c6df620bacce5373b04ae98724bee5df/?utm_source=claude_desktop",
                    "authors": "Yuvraj Virk et al.",
                    "year": 2025
                },
                {
                    "n": 18,
                    "title": "``I Would Have Written My Code Differently': Beginners Struggle to Understand LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/5a84eb0eab1c5a3baf17cc92adcae33b/?utm_source=claude_desktop",
                    "authors": "Yangtian Zi et al.",
                    "year": 2025
                },
                {
                    "n": 19,
                    "title": "How Beginning Programmers and Code LLMs (Mis)read Each Other",
                    "url": "https://consensus.app/papers/details/a9c70cabee965d588b487af42c2b6b65/?utm_source=claude_desktop",
                    "authors": "S. Nguyen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which explanation of the loss of the open-source models fits both groups of results?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-69",
            "claim": "Writing the request in a language other than English costs accuracy, and the cost shrinks with current commercial models: Chinese instructions cut pass@1 by at least 13 percent across nine code models, while GPT-5, Gemini 2.5 Pro and DeepSeek V3.2 showed only a slight English advantage",
            "grade": "moderate",
            "boundary": "Function-level benchmarks: nine code models in 2024, three reasoning models on HumanEval-XL in 2026, and a 2026 Verilog benchmark where open-source models lost up to 23.9 percent and commercial models stayed near parity. A 2024 study found non-native English speaking students could solve problems by prompting in their own language but struggled to name programming terms",
            "role": "key",
            "sources": [
                {
                    "n": 84,
                    "title": "Exploring Multi-Lingual Bias of Large Code Models in Code Generation",
                    "url": "https://consensus.app/papers/details/c2d1caf41e8657689cf10de6c5afc97b/?utm_source=claude_desktop",
                    "authors": "Chao-Zheng Wang et al.",
                    "year": 2024
                },
                {
                    "n": 85,
                    "title": "English or Spanish Prompts: Effect of Language Prompt on LLM Code Generation Quality",
                    "url": "https://consensus.app/papers/details/7a7109f3733c5399a5663852d49327cf/?utm_source=claude_desktop",
                    "authors": "Jose Antonio Mora-Monge et al.",
                    "year": 2026
                },
                {
                    "n": 86,
                    "title": "Understanding and Mitigating Multilingual Bias in LLM-Driven Verilog Code Generation via Hard-Example In-Context Learning",
                    "url": "https://consensus.app/papers/details/ab1e35ba74935f71b6788bb0a5c5ce75/?utm_source=claude_desktop",
                    "authors": "Guang Yang",
                    "year": 2026
                },
                {
                    "n": 87,
                    "title": "Breaking the Programming Language Barrier: Multilingual Prompting to Empower Non-Native English Learners",
                    "url": "https://consensus.app/papers/details/75800c72394d59369a78612447fa9869/?utm_source=claude_desktop",
                    "authors": "J. Prather et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which extra data best shows whether such shared sessions are common?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-40",
            "claim": "Real coding agent use is bimodal: in 41 percent of sessions the agent wrote virtually all committed code, and in 25 percent the human wrote all of it",
            "grade": "moderate",
            "boundary": "One 2026 dataset of almost 18,000 open-source sessions, about 85 percent of them Claude Code. Open-source developers only. The same study's vulnerability and code-survival findings belong to `security` and `code_quality`",
            "role": "key",
            "sources": [
                {
                    "n": 46,
                    "title": "SWE-chat: Coding Agent Interactions From Real Users in the Wild",
                    "url": "https://consensus.app/papers/details/1e12b271bd1457feab34adc3355ab235/?utm_source=claude_desktop",
                    "authors": "Joachim Baumann et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which extra data do you need to test the claim about two camps?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-40",
            "claim": "Real coding agent use is bimodal: in 41 percent of sessions the agent wrote virtually all committed code, and in 25 percent the human wrote all of it",
            "grade": "moderate",
            "boundary": "One 2026 dataset of almost 18,000 open-source sessions, about 85 percent of them Claude Code. Open-source developers only. The same study's vulnerability and code-survival findings belong to `security` and `code_quality`",
            "role": "key",
            "sources": [
                {
                    "n": 46,
                    "title": "SWE-chat: Coding Agent Interactions From Real Users in the Wild",
                    "url": "https://consensus.app/papers/details/1e12b271bd1457feab34adc3355ab235/?utm_source=claude_desktop",
                    "authors": "Joachim Baumann et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which extra data tests the conclusion of your manager?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-08",
            "claim": "Vibe coders themselves mostly judge the result fast but flawed: motivated by speed, they report reliability and maintainability concerns about what they built",
            "grade": "moderate",
            "boundary": "Practitioner accounts from 2025 in a grey literature review, and a multivocal review of 47 sources to October 2025. Self-report, not measurement",
            "role": "key",
            "sources": [
                {
                    "n": 3,
                    "title": "Vibe Coding in Practice: Motivations, Challenges, and a Future Outlook – a Grey Literature Review",
                    "url": "https://consensus.app/papers/details/25d1309b513b50aa90096f0d39d217ed/?utm_source=claude_desktop",
                    "authors": "Ahmed Fawzy et al.",
                    "year": 2025
                },
                {
                    "n": 12,
                    "title": "Vibe Coding in Software Development: A Multivocal Literature Review",
                    "url": "https://consensus.app/papers/details/772ef77321155db0a9f76a22319e4ac5/?utm_source=claude_desktop",
                    "authors": "Shahbaz Siddeeq et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which extra demo shows the kind of prompt that the students will probably send most?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-92",
            "claim": "Most prompting in a vibe coding session is repair, not new features: 61 percent of students' prompts on Replit were debugging requests, and in IDE chat sessions modification and debugging persisted across consecutive turns once the opening turns had framed the task",
            "grade": "moderate",
            "boundary": "19 students thinking aloud on Replit in 2025, and 11,579 Cursor and GitHub Copilot sessions from 2025 to 2026. Models not named",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "Exploring Student-AI Interactions in Vibe Coding",
                    "url": "https://consensus.app/papers/details/1a7812dc8619577b979db9a616691042/?utm_source=claude_desktop",
                    "authors": "Francis Geng et al.",
                    "year": 2025
                },
                {
                    "n": 47,
                    "title": "Programming by Chat: A Large-Scale Behavioral Analysis of 11,579 Real-World AI-Assisted IDE Sessions",
                    "url": "https://consensus.app/papers/details/be53f8f1a48755b5b6f553e577e118d1/?utm_source=claude_desktop",
                    "authors": "Ningzhi Tang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which extra person fits the cause of these surprises?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-52",
            "claim": "Taking vibe-coded software toward production moves the effort from writing code to stating and auditing constraints the generator leaves out, such as tenant isolation, background processing and integration",
            "grade": "moderate",
            "boundary": "A 2026 experience report from one full-stack team on two systems, and the 2025 product team interviews. Small samples, and access control as a vulnerability belongs to `security`",
            "role": "key",
            "sources": [
                {
                    "n": 45,
                    "title": "Context Before Code: An Experience Report on Vibe Coding in Practice",
                    "url": "https://consensus.app/papers/details/e3aaea2584f953e59631d857b4c4d751/?utm_source=claude_desktop",
                    "authors": "Md Nasir Uddin Shuvo et al.",
                    "year": 2026
                },
                {
                    "n": 44,
                    "title": "Vibe Coding in Product Teams: Reconfiguring AI-Assisted Workflows, Prototyping, and Collaboration",
                    "url": "https://consensus.app/papers/details/6d214776eb2f5e12bfb853b2c1a5a47f/?utm_source=claude_desktop",
                    "authors": "Jie Li et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which extra question tests this second statement best?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-08",
            "claim": "Vibe coders themselves mostly judge the result fast but flawed: motivated by speed, they report reliability and maintainability concerns about what they built",
            "grade": "moderate",
            "boundary": "Practitioner accounts from 2025 in a grey literature review, and a multivocal review of 47 sources to October 2025. Self-report, not measurement",
            "role": "key",
            "sources": [
                {
                    "n": 3,
                    "title": "Vibe Coding in Practice: Motivations, Challenges, and a Future Outlook – a Grey Literature Review",
                    "url": "https://consensus.app/papers/details/25d1309b513b50aa90096f0d39d217ed/?utm_source=claude_desktop",
                    "authors": "Ahmed Fawzy et al.",
                    "year": 2025
                },
                {
                    "n": 12,
                    "title": "Vibe Coding in Software Development: A Multivocal Literature Review",
                    "url": "https://consensus.app/papers/details/772ef77321155db0a9f76a22319e4ac5/?utm_source=claude_desktop",
                    "authors": "Shahbaz Siddeeq et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which extra record checks the discounts without the judgement of the assistant?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-46",
            "claim": "Developers in real IDE chat sessions delegate diagnosis, comprehension and validation to the AI rather than checking code and outputs themselves",
            "grade": "moderate",
            "boundary": "11,579 Cursor and GitHub Copilot sessions from 899 developers committed to public repositories, 2025 to 2026, with a 2025 grey literature review of checks delegated back to the AI",
            "role": "key",
            "sources": [
                {
                    "n": 47,
                    "title": "Programming by Chat: A Large-Scale Behavioral Analysis of 11,579 Real-World AI-Assisted IDE Sessions",
                    "url": "https://consensus.app/papers/details/be53f8f1a48755b5b6f553e577e118d1/?utm_source=claude_desktop",
                    "authors": "Ningzhi Tang et al.",
                    "year": 2026
                },
                {
                    "n": 3,
                    "title": "Vibe Coding in Practice: Motivations, Challenges, and a Future Outlook – a Grey Literature Review",
                    "url": "https://consensus.app/papers/details/25d1309b513b50aa90096f0d39d217ed/?utm_source=claude_desktop",
                    "authors": "Ahmed Fawzy et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which extra result does your manager need most from the report?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-63",
            "claim": "Given a precise authoritative specification, 2026 frontier agents built large whole systems: the best solved 19 of 22 standards-driven tasks of 1,000 to 10,000 lines, and the best reimplemented programs from behavior alone at 56 percent",
            "grade": "moderate",
            "boundary": "SWE-AGI with gpt-5.3-codex and claude-opus-4.6, and MirrorCode, both 2026. Large budgets, up to 19 days for one attempt. How to write the specification belongs to `agent_specs`",
            "role": "key",
            "sources": [
                {
                    "n": 62,
                    "title": "SWE-AGI: Benchmarking Specification-Driven Software Construction with MoonBit in the Era of Autonomous Agents",
                    "url": "https://consensus.app/papers/details/ece19869b8205273a97ebc764375f839/?utm_source=claude_desktop",
                    "authors": "Zhirui Zhang et al.",
                    "year": 2026
                },
                {
                    "n": 57,
                    "title": "MirrorCode: AI can rebuild entire programs from behavior alone",
                    "url": "https://consensus.app/papers/details/4a46f44d8cd051bfbc8dcb6aedb6f2b3/?utm_source=claude_desktop",
                    "authors": "Tomasz Adamczewski et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which extra task is most likely to show where the owners fail?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-67",
            "claim": "Novices in an AI full-site generator finish onboarding but fail more as the work moves to customization: task completion fell to 67 and then 33 percent",
            "grade": "moderate",
            "boundary": "Twelve novices with Wix ADI and eye tracking in 2025, with a 2026 mixed-methods study finding non-technical users blocked past prototyping",
            "role": "key",
            "sources": [
                {
                    "n": 55,
                    "title": "Do Novices Struggle with AI Web Design? An Eye-Tracking Study of Full-Site Generation Tools",
                    "url": "https://consensus.app/papers/details/7bdd47ea170452fb9f9b0aea96a4c304/?utm_source=claude_desktop",
                    "authors": "Chen Chu et al.",
                    "year": 2025
                },
                {
                    "n": 17,
                    "title": "From Throw-Away to Takeaway: How GenAI and Vibe Coding Accelerate Prototyping Across Technical Skill Levels",
                    "url": "https://consensus.app/papers/details/d61fd0859c28525f9aa4ebd266222457/?utm_source=claude_desktop",
                    "authors": "Charlotte Kobiella et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which fact about the study, if true, weakens this expectation most?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-85",
            "claim": "Planning before prompting marks the students who succeed with an AI coding assistant: high-resilience students planned significantly more and worked in a reflective cycle, high computational-thinking students used the assistant to understand code, and struggling students used it reactively for answers",
            "grade": "moderate",
            "boundary": "50 senior students in 2025, 52 eighth graders with an AI coding assistant in 2026, and 21 observed novices with 2023 tools. A 2025 log study of 2,376 ChatGPT interactions from 120 students found reflection and evaluation rare. Models mostly not named. Complements `-68`",
            "role": "key",
            "sources": [
                {
                    "n": 103,
                    "title": "Metacognitive strategy patterns in AI-assisted programming: Differences across programming resilience levels",
                    "url": "https://consensus.app/papers/details/0480d92f286d5d3fa9d6fb494ca04c6e/?utm_source=claude_desktop",
                    "authors": "Seyma Caglar-Ozhan",
                    "year": 2025
                },
                {
                    "n": 106,
                    "title": "Exploring the effect of computational thinking levels on students' learning performance, cognition, and behavior when using AI coding assistants",
                    "url": "https://consensus.app/papers/details/8876932c667858dc8cfc12e57f18cddb/?utm_source=claude_desktop",
                    "authors": "Shunting Zhao et al.",
                    "year": 2026
                },
                {
                    "n": 104,
                    "title": "The Widening Gap: The Benefits and Harms of Generative AI for Novice Programmers",
                    "url": "https://consensus.app/papers/details/650a177891a1556faf385ee57bf006ec/?utm_source=claude_desktop",
                    "authors": "James Prather et al.",
                    "year": 2024
                },
                {
                    "n": 105,
                    "title": "The dynamics of the self-regulation process in student-AI interactions: The case of problem-solving in programming education",
                    "url": "https://consensus.app/papers/details/13471234f7315a47b202c238718768d2/?utm_source=claude_desktop",
                    "authors": "Sonsoles López-Pernas et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which fact do you need most to judge this plan?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-13",
            "claim": "Building a whole working application from a specification remains unreliable for frontier models: the best of 16 reached 61.8 percent of held-out workflows, Claude Opus 4.6 built a fully correct app first time in 46 percent of tasks, and project-level acceptance ran from 27.38 to 55 percent",
            "grade": "strong",
            "boundary": "Four independent 2026 benchmarks: Vibe Code Bench with 16 frontier models, ViBench with Opus 4.6 and GPT-5.2 leading, ProjDevBench with six agents, and RepoZero",
            "role": "key",
            "sources": [
                {
                    "n": 13,
                    "title": "Vibe Code Bench: Evaluating AI Models on End-to-End Web Application Development",
                    "url": "https://consensus.app/papers/details/3a5167cbba275188ab1f07f6421ce910/?utm_source=claude_desktop",
                    "authors": "H. Tran et al.",
                    "year": 2026
                },
                {
                    "n": 14,
                    "title": "ViBench: A Benchmark on Vibe Coding",
                    "url": "https://consensus.app/papers/details/4a04e957c78c590fa70438e5f521660f/?utm_source=claude_desktop",
                    "authors": "P. Zhong et al.",
                    "year": 2026
                },
                {
                    "n": 24,
                    "title": "ProjDevBench: Benchmarking AI Coding Agents on End-to-End Project Development",
                    "url": "https://consensus.app/papers/details/fdc535bca5e45ff0bb25077c6bf6aaf9/?utm_source=claude_desktop",
                    "authors": "Peng-Rui Lu et al.",
                    "year": 2026
                },
                {
                    "n": 26,
                    "title": "RepoZero: Can LLMs Generate a Code Repository from Scratch?",
                    "url": "https://consensus.app/papers/details/17c1d5bf96785e89b4df9fbdc74da0e1/?utm_source=claude_desktop",
                    "authors": "Zhao-Xi Zhang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which fact from the chat logs do you need first to test this conclusion?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-102",
            "claim": "Developers without accessibility training rarely ask an AI coding assistant for accessible code, and they skip the manual steps it suggests, such as replacing placeholder alt text",
            "grade": "moderate",
            "boundary": "GitHub Copilot, a 2024 formative study of 16 developers and a 2025 controlled study of 20 novice developers, both by one research group. Gives a cause for `-77`",
            "role": "key",
            "sources": [
                {
                    "n": 141,
                    "title": "CodeA11y: Making AI Coding Assistants Useful for Accessible Web Development",
                    "url": "https://consensus.app/papers/details/ccb26af067a5538c95cdfd19ad53486b/?utm_source=claude_desktop",
                    "authors": "Peya Mowar et al.",
                    "year": 2025
                },
                {
                    "n": 142,
                    "title": "Tab to Autocomplete: The Effects of AI Coding Assistants on Web Accessibility",
                    "url": "https://consensus.app/papers/details/467810d5c6a95bc387a82a41568e0a0d/?utm_source=claude_desktop",
                    "authors": "Peya Mowar et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which fact from this year tests the conclusion of the organizer most directly?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-94",
            "claim": "In teams that build with generative AI, how the team works decides the result more than technical expertise or access to AI: hackathon success depended on team structure and communication, not computational expertise, and strong teamwork beat AI access in team experiments",
            "grade": "moderate",
            "boundary": "A four-week student hackathon in 2025, a 2026 multi-institution study with team experiments of 47 students, and ten design teams of 40 students in 2026, where the technically stronger teams used AI for technical support. Models mostly not named. Teams, not solo builders",
            "role": "key",
            "sources": [
                {
                    "n": 118,
                    "title": "The role of generative AI in collaborative problem-solving of authentic challenges",
                    "url": "https://consensus.app/papers/details/f33e3b63f9ea542090a9c3c3dfff4b79/?utm_source=claude_desktop",
                    "authors": "Nancy W. Y. Law et al.",
                    "year": 2025
                },
                {
                    "n": 119,
                    "title": "Managing generative AI as organizational change: evidence from a multi-institutional study in education",
                    "url": "https://consensus.app/papers/details/8c0957b838785706ab3a73178f138152/?utm_source=claude_desktop",
                    "authors": "Tilia Stingl de Vasconcelos Guedes et al.",
                    "year": 2026
                },
                {
                    "n": 120,
                    "title": "Triadic Human–AI Collaboration in Technical Implementation for Creative Design: Cognitive Load, Team Workload, and Performance Analysis",
                    "url": "https://consensus.app/papers/details/a30b248306fa5eb5b32ccda92a075f4b/?utm_source=claude_desktop",
                    "authors": "Qian-Hui Wei et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which fact weakens the expectation of the tutor most?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-90",
            "claim": "On small, well-specified exercises, a person who rewords the request or gives feedback recovers most first-attempt failures: Copilot solved about half of 166 CS1 problems first time and 60 percent of the rest after natural-language changes, and ChatGPT went from 75.5 to 97.3 percent of 184 bioinformatics exercises within seven attempts",
            "grade": "moderate",
            "boundary": "Codex-based Copilot in 2022 and ChatGPT in 2023, with the researchers, not novices, writing the feedback. Bounds the folklore `-26`: the gain holds for small exercises, not for whole apps or complex web tasks (`-25`)",
            "role": "key",
            "sources": [
                {
                    "n": 112,
                    "title": "Conversing with Copilot: Exploring Prompt Engineering for Solving CS1 Problems Using Natural Language",
                    "url": "https://consensus.app/papers/details/bf41633b79075a9db98028d97f152bde/?utm_source=claude_desktop",
                    "authors": "Paul Denny et al.",
                    "year": 2022
                },
                {
                    "n": 113,
                    "title": "Evaluating a large language model's ability to solve programming exercises from an introductory bioinformatics course",
                    "url": "https://consensus.app/papers/details/7d25030ee65d5c30b0bc1ea0db068f2a/?utm_source=claude_desktop",
                    "authors": "Stephen R. Piccolo et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which fact, if true, gives the best reason to doubt the \"all eight\" in the report?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-31",
            "claim": "Domain experts with little or no coding experience can build working single-purpose tools quickly: an omics analysis platform in under 10 minutes and four prompts, and a clinical inventory app meeting all eight requirements in about 13 hours",
            "grade": "moderate",
            "boundary": "2026 case reports written by the builders, one with Claude Code on Claude Sonnet 4.6. Self-evaluated, narrow scope, and silent on long-term upkeep",
            "role": "key",
            "sources": [
                {
                    "n": 29,
                    "title": "Vibe Coding Omics Data Analysis Applications",
                    "url": "https://consensus.app/papers/details/bb8adcea86e1510ebdfbd942c06debac/?utm_source=claude_desktop",
                    "authors": "Jesse G. Meyer",
                    "year": 2026
                },
                {
                    "n": 16,
                    "title": "AI‐assisted software development for brachytherapy seed inventory management",
                    "url": "https://consensus.app/papers/details/64e604ffba9b52889fbc25460edae9cc/?utm_source=claude_desktop",
                    "authors": "Tong-He Wang et al.",
                    "year": 2026
                },
                {
                    "n": 23,
                    "title": "When end users can build: AI-assisted application development and the new accountability gap in digital health",
                    "url": "https://consensus.app/papers/details/34f30ad83a065b71be43d16148760387/?utm_source=claude_desktop",
                    "authors": "Bo Xie",
                    "year": 2026
                }
            ]
        }
    ],
    "Which fault can the app still have after this build?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-98",
            "claim": "A successful build hides whether a generated mobile app works: the best of 12 LLMs made 18.8 percent of 101 Android apps functionally correct, and OpenHarmony apps built in 95 to 100 percent of tasks while only 48 to 58 percent completed the task",
            "grade": "moderate",
            "boundary": "AppForge in 2025, where GPT-5 was the best model. SWE-Bench Mobile in 2026, 22 agent and model configurations with a best of 12 percent and up to a sixfold gap from agent design. OpenHarmony Bench in 2026 with eight LLMs",
            "role": "key",
            "sources": [
                {
                    "n": 129,
                    "title": "AppForge: From Assistant to Independent Developer - Are GPTs Ready for Software Development?",
                    "url": "https://consensus.app/papers/details/893e53d3e56e59b7a5d1ad13bb688962/?utm_source=claude_desktop",
                    "authors": "De-Zhi Ran et al.",
                    "year": 2025
                },
                {
                    "n": 130,
                    "title": "SWE-Bench Mobile: Can Large Language Model Agents Develop Industry-Level Mobile Applications?",
                    "url": "https://consensus.app/papers/details/53522630f0785284ad1c98b3b480543a/?utm_source=claude_desktop",
                    "authors": "Mu-Xin Tian et al.",
                    "year": 2026
                },
                {
                    "n": 131,
                    "title": "OpenHarmony Bench: Evaluating LLMs and Coding Agents on OpenHarmony App Development",
                    "url": "https://consensus.app/papers/details/ffcfbec174e756838c645b2a702578c1/?utm_source=claude_desktop",
                    "authors": "Li Li et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which fault can this app still have?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-98",
            "claim": "A successful build hides whether a generated mobile app works: the best of 12 LLMs made 18.8 percent of 101 Android apps functionally correct, and OpenHarmony apps built in 95 to 100 percent of tasks while only 48 to 58 percent completed the task",
            "grade": "moderate",
            "boundary": "AppForge in 2025, where GPT-5 was the best model. SWE-Bench Mobile in 2026, 22 agent and model configurations with a best of 12 percent and up to a sixfold gap from agent design. OpenHarmony Bench in 2026 with eight LLMs",
            "role": "key",
            "sources": [
                {
                    "n": 129,
                    "title": "AppForge: From Assistant to Independent Developer - Are GPTs Ready for Software Development?",
                    "url": "https://consensus.app/papers/details/893e53d3e56e59b7a5d1ad13bb688962/?utm_source=claude_desktop",
                    "authors": "De-Zhi Ran et al.",
                    "year": 2025
                },
                {
                    "n": 130,
                    "title": "SWE-Bench Mobile: Can Large Language Model Agents Develop Industry-Level Mobile Applications?",
                    "url": "https://consensus.app/papers/details/53522630f0785284ad1c98b3b480543a/?utm_source=claude_desktop",
                    "authors": "Mu-Xin Tian et al.",
                    "year": 2026
                },
                {
                    "n": 131,
                    "title": "OpenHarmony Bench: Evaluating LLMs and Coding Agents on OpenHarmony App Development",
                    "url": "https://consensus.app/papers/details/ffcfbec174e756838c645b2a702578c1/?utm_source=claude_desktop",
                    "authors": "Li Li et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which fault in the game is most likely still hidden?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-97",
            "claim": "A generated game that runs is often not the game that was asked for: whether the project executes runs well ahead of whether it meets the specification, and game rules and ending conditions are the hardest parts",
            "grade": "moderate",
            "boundary": "Spec2Game, 14 LLMs and 3,330 generated projects in 2026. GameXpert-Bench, 97 games across 11 genres in 2026, where coding agents built playable foundations better than they verified runtime behavior. Boardwalk, where Claude 3.7 Sonnet produced 55.6 percent of board games with no errors in 2025",
            "role": "key",
            "sources": [
                {
                    "n": 126,
                    "title": "Spec2Game: Can LLMs Generate Complete Playable Games from Detailed Specifications?",
                    "url": "https://consensus.app/papers/details/fe0a4a7ac5b556059595e072f8c74904/?utm_source=claude_desktop",
                    "authors": "Yi-Xue Cai et al.",
                    "year": 2026
                },
                {
                    "n": 127,
                    "title": "GameXpert-Bench: How Far Are Coding Agents from Expert Game Development?",
                    "url": "https://consensus.app/papers/details/758245341c685d6f80b098f2c42010c6/?utm_source=claude_desktop",
                    "authors": "Kun Chen et al.",
                    "year": 2026
                },
                {
                    "n": 128,
                    "title": "Boardwalk: Towards a Framework for Creating Board Games with LLMs",
                    "url": "https://consensus.app/papers/details/1b724acc60bb5231a7dc6e56c4fd7938/?utm_source=claude_desktop",
                    "authors": "Á. G. Becker et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which fault in the generated service fits all of these observations?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-37",
            "claim": "Generated projects pass basic functionality and fail on system design, the data layer and resource management",
            "grade": "moderate",
            "boundary": "ProjDevBench with six agents in 2026, and the 2026 backend constraint study naming data-layer defects the leading root cause",
            "role": "key",
            "sources": [
                {
                    "n": 24,
                    "title": "ProjDevBench: Benchmarking AI Coding Agents on End-to-End Project Development",
                    "url": "https://consensus.app/papers/details/fdc535bca5e45ff0bb25077c6bf6aaf9/?utm_source=claude_desktop",
                    "authors": "Peng-Rui Lu et al.",
                    "year": 2026
                },
                {
                    "n": 25,
                    "title": "Constraint Decay: The Fragility of LLM Agents in Backend Code Generation",
                    "url": "https://consensus.app/papers/details/3fc44ce403e255d69c38aba9dd9aee20/?utm_source=claude_desktop",
                    "authors": "Francesco Dente et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which fault is this demo least likely to show?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-37",
            "claim": "Generated projects pass basic functionality and fail on system design, the data layer and resource management",
            "grade": "moderate",
            "boundary": "ProjDevBench with six agents in 2026, and the 2026 backend constraint study naming data-layer defects the leading root cause",
            "role": "key",
            "sources": [
                {
                    "n": 24,
                    "title": "ProjDevBench: Benchmarking AI Coding Agents on End-to-End Project Development",
                    "url": "https://consensus.app/papers/details/fdc535bca5e45ff0bb25077c6bf6aaf9/?utm_source=claude_desktop",
                    "authors": "Peng-Rui Lu et al.",
                    "year": 2026
                },
                {
                    "n": 25,
                    "title": "Constraint Decay: The Fragility of LLM Agents in Backend Code Generation",
                    "url": "https://consensus.app/papers/details/3fc44ce403e255d69c38aba9dd9aee20/?utm_source=claude_desktop",
                    "authors": "Francesco Dente et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which fault leaves this log empty, even when users meet the fault?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-100",
            "claim": "A generated web app can look right and still fail in behavior: 13 of 14 systems scored lower on behavior than on visual match, audited deliveries had unresponsive controls 90.1 percent of the time, and every app in a four-app study held a silent failure",
            "grade": "moderate",
            "boundary": "VISTA, 14 coding systems in 2026 with a best joint score of 0.553 on web and 0.378 on mobile. FlowCheck, 23 failures across 4 apps from 3 vibe coding systems in 2026. A 2026 study of 450 scripts from Claude 3.5 Haiku, GPT-4o-mini and Gemini 2.5 Flash, where about 85 percent ran and about 45 percent of those failed silently. Extends `-19` with rates",
            "role": "key",
            "sources": [
                {
                    "n": 135,
                    "title": "FlowCheck: Helping End-Users Specify and Verify Intent in Vibe-Coded Web Apps",
                    "url": "https://consensus.app/papers/details/2e32f7a33ea451ae80d51600b62830cd/?utm_source=claude_desktop",
                    "authors": "Reya Vir et al.",
                    "year": 2026
                },
                {
                    "n": 136,
                    "title": "VISTA: An End-to-End Benchmark for Visual Spec-to-Web-App Coding Agents",
                    "url": "https://consensus.app/papers/details/7a0784be026e5f54800518eee2dfec18/?utm_source=claude_desktop",
                    "authors": "Jun-Jia Guo et al.",
                    "year": 2026
                },
                {
                    "n": 137,
                    "title": "Is Vibe Coding the Future? An Empirical Assessment of LLM Generated Codes for Construction Safety",
                    "url": "https://consensus.app/papers/details/7e00b705a6195437addd64b3fb234082/?utm_source=claude_desktop",
                    "authors": "S. Jamil Uddin",
                    "year": 2026
                }
            ]
        }
    ],
    "Which feature finds wrong programs from these students?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-45",
            "claim": "Novices given an AI assistant often hand it the whole task and rarely verify the solution it returns",
            "grade": "moderate",
            "boundary": "15 CS1 students with ChatGPT in 2024, about a third of cases pasting the full task, and a 2025 Replit think-aloud study of students",
            "role": "key",
            "sources": [
                {
                    "n": 42,
                    "title": "Student-AI Interaction: A Case Study of CS1 students",
                    "url": "https://consensus.app/papers/details/e7b25fb23829583f8e6f717bfaac3a1d/?utm_source=claude_desktop",
                    "authors": "Matin Amoozadeh et al.",
                    "year": 2024
                },
                {
                    "n": 6,
                    "title": "Exploring Student-AI Interactions in Vibe Coding",
                    "url": "https://consensus.app/papers/details/1a7812dc8619577b979db9a616691042/?utm_source=claude_desktop",
                    "authors": "Francis Geng et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which first job meets this difficulty least?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-51",
            "claim": "Product teams use vibe coding for early front-end prototypes and rarely for production: integration with backends, APIs and deployment pipelines is the main bottleneck after the minimum viable product",
            "grade": "moderate",
            "boundary": "Interviews with 22 product team members in 2025, and a 2026 mixed-methods study of 85 surveyed users. Tools of 2025, models not named",
            "role": "key",
            "sources": [
                {
                    "n": 44,
                    "title": "Vibe Coding in Product Teams: Reconfiguring AI-Assisted Workflows, Prototyping, and Collaboration",
                    "url": "https://consensus.app/papers/details/6d214776eb2f5e12bfb853b2c1a5a47f/?utm_source=claude_desktop",
                    "authors": "Jie Li et al.",
                    "year": 2025
                },
                {
                    "n": 17,
                    "title": "From Throw-Away to Takeaway: How GenAI and Vibe Coding Accelerate Prototyping Across Technical Skill Levels",
                    "url": "https://consensus.app/papers/details/d61fd0859c28525f9aa4ebd266222457/?utm_source=claude_desktop",
                    "authors": "Charlotte Kobiella et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which forecast for her hour fits the recorded sessions of other builders?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-07",
            "claim": "Much of a vibe coding session is waiting and repetition: builders spent over 20 percent of session time waiting for the model, and for some participants nearly 40 percent of prompts repeated an earlier intent",
            "grade": "moderate",
            "boundary": "One 2025 grounded-theory study of 7 live-streamed sessions and 254 prompts. Small sample, and the tools are those streamers chose in 2025",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Building Software by Rolling the Dice: A Qualitative Study of Vibe Coding",
                    "url": "https://consensus.app/papers/details/aad4dd3f2067533d93212a1f064e7f86/?utm_source=claude_desktop",
                    "authors": "Yi-Hung Chou et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which further check can show an order in the wrong group?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-72",
            "claim": "People checking an AI-generated data analysis check the data as much as the code: they compare results with values they already know and inspect intermediate tables, and experienced analysts plan their checks systematically",
            "grade": "moderate",
            "boundary": "A 2024 qualitative study of 22 analysts with Code Interpreter output of 2023, and a 2024 formative study of 8 users of ChatGPT data analysis. Small qualitative samples",
            "role": "key",
            "sources": [
                {
                    "n": 70,
                    "title": "How Do Analysts Understand and Verify AI-Assisted Data Analyses?",
                    "url": "https://consensus.app/papers/details/f3df739ec09057f58dd79464de7dd8df/?utm_source=claude_desktop",
                    "authors": "Ken Gu et al.",
                    "year": 2023
                },
                {
                    "n": 68,
                    "title": "WaitGPT: Monitoring and Steering Conversational LLM Agent in Data Analysis with On-the-Fly Code Visualization",
                    "url": "https://consensus.app/papers/details/643565c558af5c2b9faac3494983c313/?utm_source=claude_desktop",
                    "authors": "Liwenhan Xie et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which further check tests whether the team lead is right?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-79",
            "claim": "Generated service applications that pass their functional tests degrade under sustained load: in 48- to 50-hour runs, memory grew steadily in most application and environment combinations",
            "grade": "moderate",
            "boundary": "Two studies from one group, 2025 and 2026, with Bolt and other LLM generation platforms on BaxBench backend scenarios. The 2026 study found the same aging patterns in human-written implementations, so the finding is that functional tests miss it, not that generated code ages worse",
            "role": "key",
            "sources": [
                {
                    "n": 90,
                    "title": "Investigating Software Aging in LLM-Generated Software Systems",
                    "url": "https://consensus.app/papers/details/fbf16699f9c6554891a0f18b6010b756/?utm_source=claude_desktop",
                    "authors": "César Santos et al.",
                    "year": 2025
                },
                {
                    "n": 91,
                    "title": "Software Aging in LLM-Generated Applications: Runtime Evidence, Static Analysis, and Human-Written Comparisons",
                    "url": "https://consensus.app/papers/details/14f5375b15be59ab91952b19a91aa874/?utm_source=claude_desktop",
                    "authors": "César Santos et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-20",
            "claim": "If the users like the app and its tests pass, the app is correct",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: high usability scores and a fully passing automated suite coexisted with wrong clinical results, accessibility failures and a broken privacy claim, and the worst agent-built failures produced plausible outputs. 2026 case reports",
            "role": "distractor",
            "sources": [
                {
                    "n": 21,
                    "title": "Clinician-led, AI-assisted clinical software development: multi-domain verification of a deployed ePROM application.",
                    "url": "https://consensus.app/papers/details/901e5c8cd2215893a3bb439aa5059b3e/?utm_source=claude_desktop",
                    "authors": "A. Munuera et al.",
                    "year": 2026
                },
                {
                    "n": 22,
                    "title": "Building a research-software catalog with a coding agent: from hackathon prototype to public deployment",
                    "url": "https://consensus.app/papers/details/72f2cef22cdd579b86c41d34852cee6f/?utm_source=claude_desktop",
                    "authors": "Kazuyoshi Yoshimi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which further measurement tests the conclusion of your manager?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-02",
            "claim": "Non-coders, novices and professional developers perceive the quality of vibe-coded software similarly, but their capacity to evaluate, debug and verify it differs with experience",
            "grade": "moderate",
            "boundary": "A 2026 survey of 162 vibe coders, and a 2025 think-aloud study in which advanced students gave far more codebase context than introductory students on Replit",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "From Prompting to Verification: How Experience Shapes Vibe Coding Practices",
                    "url": "https://consensus.app/papers/details/1944aa7fef815a65a0fd1ae510ba7d84/?utm_source=claude_desktop",
                    "authors": "Ahmed Fawzy et al.",
                    "year": 2026
                },
                {
                    "n": 6,
                    "title": "Exploring Student-AI Interactions in Vibe Coding",
                    "url": "https://consensus.app/papers/details/1a7812dc8619577b979db9a616691042/?utm_source=claude_desktop",
                    "authors": "Francis Geng et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which further number makes the six and the eight comparable?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-25",
            "claim": "Persistent unhelpful responses drive builders to give up: 17 of 26 participants abandoned ChatGPT in a complex web task, and unhelpful responses raised the likelihood of abandonment by a factor of 11",
            "grade": "moderate",
            "boundary": "One 2024 study with ChatGPT of that year",
            "role": "key",
            "sources": [
                {
                    "n": 28,
                    "title": "\"Should I Give Up Now?\" Investigating LLM Pitfalls in Software Engineering",
                    "url": "https://consensus.app/papers/details/dad08bb768795753ac27d8ee13ddb109/?utm_source=claude_desktop",
                    "authors": "Jiessie Tie et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which further test do you expect to remove the most games from the list?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-97",
            "claim": "A generated game that runs is often not the game that was asked for: whether the project executes runs well ahead of whether it meets the specification, and game rules and ending conditions are the hardest parts",
            "grade": "moderate",
            "boundary": "Spec2Game, 14 LLMs and 3,330 generated projects in 2026. GameXpert-Bench, 97 games across 11 genres in 2026, where coding agents built playable foundations better than they verified runtime behavior. Boardwalk, where Claude 3.7 Sonnet produced 55.6 percent of board games with no errors in 2025",
            "role": "key",
            "sources": [
                {
                    "n": 126,
                    "title": "Spec2Game: Can LLMs Generate Complete Playable Games from Detailed Specifications?",
                    "url": "https://consensus.app/papers/details/fe0a4a7ac5b556059595e072f8c74904/?utm_source=claude_desktop",
                    "authors": "Yi-Xue Cai et al.",
                    "year": 2026
                },
                {
                    "n": 127,
                    "title": "GameXpert-Bench: How Far Are Coding Agents from Expert Game Development?",
                    "url": "https://consensus.app/papers/details/758245341c685d6f80b098f2c42010c6/?utm_source=claude_desktop",
                    "authors": "Kun Chen et al.",
                    "year": 2026
                },
                {
                    "n": 128,
                    "title": "Boardwalk: Towards a Framework for Creating Board Games with LLMs",
                    "url": "https://consensus.app/papers/details/1b724acc60bb5231a7dc6e56c4fd7938/?utm_source=claude_desktop",
                    "authors": "Á. G. Becker et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which gap can the use of the AI chat open in this process?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-46",
            "claim": "Developers in real IDE chat sessions delegate diagnosis, comprehension and validation to the AI rather than checking code and outputs themselves",
            "grade": "moderate",
            "boundary": "11,579 Cursor and GitHub Copilot sessions from 899 developers committed to public repositories, 2025 to 2026, with a 2025 grey literature review of checks delegated back to the AI",
            "role": "key",
            "sources": [
                {
                    "n": 47,
                    "title": "Programming by Chat: A Large-Scale Behavioral Analysis of 11,579 Real-World AI-Assisted IDE Sessions",
                    "url": "https://consensus.app/papers/details/be53f8f1a48755b5b6f553e577e118d1/?utm_source=claude_desktop",
                    "authors": "Ningzhi Tang et al.",
                    "year": 2026
                },
                {
                    "n": 3,
                    "title": "Vibe Coding in Practice: Motivations, Challenges, and a Future Outlook – a Grey Literature Review",
                    "url": "https://consensus.app/papers/details/25d1309b513b50aa90096f0d39d217ed/?utm_source=claude_desktop",
                    "authors": "Ahmed Fawzy et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which group do you expect to be more at risk from the invented functions?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-93",
            "claim": "Blind and low-vision programmers gain speed and access from AI code assistants but meet new barriers: they struggle to convey intent and to interpret output across views, are flooded by suggestions, and are more exposed to hallucinations than sighted colleagues",
            "grade": "moderate",
            "boundary": "A 2025 task study of developers with visual impairments using an AI coding assistant, a two-week 2025 study of 16 screen reader programmers with GitHub Copilot, and 39 interviews with blind and low-vision software professionals in 2025",
            "role": "key",
            "sources": [
                {
                    "n": 115,
                    "title": "The Impact of Generative AI Coding Assistants on Developers Who Are Visually Impaired",
                    "url": "https://consensus.app/papers/details/be08b13e5bf5549f897150579a4092a3/?utm_source=claude_desktop",
                    "authors": "Claudia Flores-Saviaga et al.",
                    "year": 2025
                },
                {
                    "n": 116,
                    "title": "Programmers Who Use Screen Readers in the Vibe Coding Era: Adaptation, Empowerment, and New Accessibility Landscape",
                    "url": "https://consensus.app/papers/details/ddb8afefb3925f339a132e8e903ef972/?utm_source=claude_desktop",
                    "authors": "Nan Chen et al.",
                    "year": 2026
                },
                {
                    "n": 117,
                    "title": "\"Game Changer\" or \"Overenthusiastic Drunk Acquaintance\"? Generative AI Use by Blind and Low Vision Software Professionals in the Workplace",
                    "url": "https://consensus.app/papers/details/26541c61f6e950b98fdbf82152c3f4e6/?utm_source=claude_desktop",
                    "authors": "Yoonha Cha et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which group do you expect to get the better results from prompts?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-04",
            "claim": "Programming knowledge still predicts vibe coding success: both writing skill and computer-science achievement predicted performance, and CS achievement stayed significant after controlling for general cognitive skills",
            "grade": "moderate",
            "boundary": "A preregistered 2026 study of 100 tertiary students in a vibe coding environment that mirrors commercial tools. A 2025 case study found that debugging demanded a foundation in programming concepts",
            "role": "key",
            "sources": [
                {
                    "n": 7,
                    "title": "Computer Science Achievement and Writing Skills Predict Vibe Coding Proficiency",
                    "url": "https://consensus.app/papers/details/3c7395bc45cc5874a8d2ce5eceeb2e5a/?utm_source=claude_desktop",
                    "authors": "S. Thorgeirsson et al.",
                    "year": 2026
                },
                {
                    "n": 4,
                    "title": "Vibe Coding in Practice: Building a Driving Simulator Without Expert Programming Skills",
                    "url": "https://consensus.app/papers/details/df7bdee7ec015e42b4d1f7eda00bcb97/?utm_source=claude_desktop",
                    "authors": "Margarida Fortes-Ferreira et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which habit did they use to refresh the context?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-86",
            "claim": "As a project grows, builders manage the model's context on purpose: developers in real IDE chat sessions start new sessions to refresh context and keep plans in persistent files, and in one 108,000-line build agents lost coherence across sessions until project knowledge was written down",
            "grade": "moderate",
            "boundary": "11,579 Cursor and GitHub Copilot sessions from 899 developers, 2025 to 2026, and a 2026 experience report of 283 sessions over 70 days of part-time work by one developer. How to write the plan file belongs to `agent_specs`, and drift within one conversation belongs to `prompting`",
            "role": "key",
            "sources": [
                {
                    "n": 47,
                    "title": "Programming by Chat: A Large-Scale Behavioral Analysis of 11,579 Real-World AI-Assisted IDE Sessions",
                    "url": "https://consensus.app/papers/details/be53f8f1a48755b5b6f553e577e118d1/?utm_source=claude_desktop",
                    "authors": "Ningzhi Tang et al.",
                    "year": 2026
                },
                {
                    "n": 107,
                    "title": "Codified Context: Infrastructure for AI Agents in a Complex Codebase",
                    "url": "https://consensus.app/papers/details/a23f5ad94e6b5748bb792aaebb1ed38d/?utm_source=claude_desktop",
                    "authors": "Aristidis Vasilopoulos",
                    "year": 2026
                }
            ]
        }
    ],
    "Which habit during the build best prepares you for the change without the assistant?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-50",
            "claim": "Builders who let the AI write freely produce code that works as well as scaffolded builders' code, but most of them cannot maintain it without the AI: 77 percent failed a maintenance task during an AI blackout, against 39 percent with an explanation gate",
            "grade": "moderate",
            "boundary": "A 2026 between-subjects experiment with 78 AI-native learners, Cursor on Claude 3.5 Sonnet, with a 2026 mixed-methods study finding non-technical users blocked at maintenance. Short tasks, not months of upkeep",
            "role": "key",
            "sources": [
                {
                    "n": 33,
                    "title": "Mitigating \"Epistemic Debt\" in Generative AI-Scaffolded Novice Programming using Metacognitive Scripts",
                    "url": "https://consensus.app/papers/details/cf176f7b162851d890159c644d769a47/?utm_source=claude_desktop",
                    "authors": "Sreecharan Sankaranarayanan",
                    "year": 2026
                },
                {
                    "n": 17,
                    "title": "From Throw-Away to Takeaway: How GenAI and Vibe Coding Accelerate Prototyping Across Technical Skill Levels",
                    "url": "https://consensus.app/papers/details/d61fd0859c28525f9aa4ebd266222457/?utm_source=claude_desktop",
                    "authors": "Charlotte Kobiella et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which habit of beginners is most likely behind the two new prompts?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-88",
            "claim": "When a generated program is wrong, novices add detail to the request instead of starting over or reading the code: beginners kept extending a failing prompt even when a fresh one would have worked better, and students whose prompts failed clarified their intent instead of tracing the code or the failing tests",
            "grade": "moderate",
            "boundary": "120 beginning coders with a code model of 2023, whose prompting did not improve during the study, and more than 900 CS1 students with GPT-4o mini in 2026. `-61` holds the choice between editing and re-prompting by bug source",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "How Beginning Programmers and Code LLMs (Mis)read Each Other",
                    "url": "https://consensus.app/papers/details/a9c70cabee965d588b487af42c2b6b65/?utm_source=claude_desktop",
                    "authors": "S. Nguyen et al.",
                    "year": 2024
                },
                {
                    "n": 108,
                    "title": "Understanding Student Perceptions, Mistakes, and Debugging Approaches when Solving Natural Language Programming Tasks",
                    "url": "https://consensus.app/papers/details/6dc5b18b8caf5840b21076403f948d05/?utm_source=claude_desktop",
                    "authors": "K. Riegel et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which hint fits this wish of the teacher?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-88",
            "claim": "When a generated program is wrong, novices add detail to the request instead of starting over or reading the code: beginners kept extending a failing prompt even when a fresh one would have worked better, and students whose prompts failed clarified their intent instead of tracing the code or the failing tests",
            "grade": "moderate",
            "boundary": "120 beginning coders with a code model of 2023, whose prompting did not improve during the study, and more than 900 CS1 students with GPT-4o mini in 2026. `-61` holds the choice between editing and re-prompting by bug source",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "How Beginning Programmers and Code LLMs (Mis)read Each Other",
                    "url": "https://consensus.app/papers/details/a9c70cabee965d588b487af42c2b6b65/?utm_source=claude_desktop",
                    "authors": "S. Nguyen et al.",
                    "year": 2024
                },
                {
                    "n": 108,
                    "title": "Understanding Student Perceptions, Mistakes, and Debugging Approaches when Solving Natural Language Programming Tasks",
                    "url": "https://consensus.app/papers/details/6dc5b18b8caf5840b21076403f948d05/?utm_source=claude_desktop",
                    "authors": "K. Riegel et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which information about the students do you use to select the five?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-84",
            "claim": "General AI familiarity does not predict success with LLM tools, but knowing how the models work does: knowledge of AI technology predicted prompt quality where overall AI literacy did not, and the students who best understood the models used them most deliberately and scored highest",
            "grade": "moderate",
            "boundary": "Three small studies: 45 students with ChatGPT on non-coding tasks in 2024, 36 non-major students analyzing data with an LLM in 2025, and a 2026 randomized pilot of 33 master's students in data analytics, a preprint. `prompting-134` holds prompt skill predicting output quality",
            "role": "key",
            "sources": [
                {
                    "n": 101,
                    "title": "AI literacy and its implications for prompt engineering strategies",
                    "url": "https://consensus.app/papers/details/84d3b4d4233e5e00b2a8e03421c0aa05/?utm_source=claude_desktop",
                    "authors": "Nils Knoth et al.",
                    "year": 2024
                },
                {
                    "n": 83,
                    "title": "Not Everyone Wins with LLMs: Behavioral Patterns and Pedagogical Implications in AI-assisted Data Analysis",
                    "url": "https://consensus.app/papers/details/8386ae7cd0745801b1ecb6acc597b559/?utm_source=claude_desktop",
                    "authors": "Qianou Ma et al.",
                    "year": 2025
                },
                {
                    "n": 102,
                    "title": "AI literacy over tool design: a mixed-methods study of scaffolded versus unrestricted generative AI in programming education",
                    "url": "https://consensus.app/papers/details/5c26b14c15525aa8bcba6563b40fa237/?utm_source=claude_desktop",
                    "authors": "Sepinoud Azimi",
                    "year": 2026
                }
            ]
        }
    ],
    "Which information helps you most to find where the two hours went?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-49",
            "claim": "In 2026 agent workloads the long waits sit at the user: agent turns complete quickly, and the gaps between turns are user idle periods of minutes",
            "grade": "moderate",
            "boundary": "Production GitHub Copilot traces of 3.2 million users in June 2026, and 4,300 Claude Code and Codex sessions in 2026. Bounds `-07`, which measured waiting for the model in 2025 streamed chat sessions",
            "role": "key",
            "sources": [
                {
                    "n": 49,
                    "title": "Agentic Coding in the Wild: Characterizing GitHub Copilot Traces at Production Scale",
                    "url": "https://consensus.app/papers/details/761496a9d6335c0182b96386bb325aaf/?utm_source=claude_desktop",
                    "authors": "Ban-Ruo Liu et al.",
                    "year": 2026
                },
                {
                    "n": 50,
                    "title": "TraceLab: Characterizing Coding Agent Workloads for LLM Serving",
                    "url": "https://consensus.app/papers/details/5f07296280ce53a292ef71a0181417be/?utm_source=claude_desktop",
                    "authors": "Kan Zhu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which job gives the agent the best basis to pass the strict tests?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-63",
            "claim": "Given a precise authoritative specification, 2026 frontier agents built large whole systems: the best solved 19 of 22 standards-driven tasks of 1,000 to 10,000 lines, and the best reimplemented programs from behavior alone at 56 percent",
            "grade": "moderate",
            "boundary": "SWE-AGI with gpt-5.3-codex and claude-opus-4.6, and MirrorCode, both 2026. Large budgets, up to 19 days for one attempt. How to write the specification belongs to `agent_specs`",
            "role": "key",
            "sources": [
                {
                    "n": 62,
                    "title": "SWE-AGI: Benchmarking Specification-Driven Software Construction with MoonBit in the Era of Autonomous Agents",
                    "url": "https://consensus.app/papers/details/ece19869b8205273a97ebc764375f839/?utm_source=claude_desktop",
                    "authors": "Zhirui Zhang et al.",
                    "year": 2026
                },
                {
                    "n": 57,
                    "title": "MirrorCode: AI can rebuild entire programs from behavior alone",
                    "url": "https://consensus.app/papers/details/4a46f44d8cd051bfbc8dcb6aedb6f2b3/?utm_source=claude_desktop",
                    "authors": "Tomasz Adamczewski et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which job most likely needs more than its two days?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-51",
            "claim": "Product teams use vibe coding for early front-end prototypes and rarely for production: integration with backends, APIs and deployment pipelines is the main bottleneck after the minimum viable product",
            "grade": "moderate",
            "boundary": "Interviews with 22 product team members in 2025, and a 2026 mixed-methods study of 85 surveyed users. Tools of 2025, models not named",
            "role": "key",
            "sources": [
                {
                    "n": 44,
                    "title": "Vibe Coding in Product Teams: Reconfiguring AI-Assisted Workflows, Prototyping, and Collaboration",
                    "url": "https://consensus.app/papers/details/6d214776eb2f5e12bfb853b2c1a5a47f/?utm_source=claude_desktop",
                    "authors": "Jie Li et al.",
                    "year": 2025
                },
                {
                    "n": 17,
                    "title": "From Throw-Away to Takeaway: How GenAI and Vibe Coding Accelerate Prototyping Across Technical Skill Levels",
                    "url": "https://consensus.app/papers/details/d61fd0859c28525f9aa4ebd266222457/?utm_source=claude_desktop",
                    "authors": "Charlotte Kobiella et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which kind of evidence supports that finding?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-23",
            "claim": "Fixing a vibe-coded app by prompting alone is a roll of the dice, and debugging pulls the builder back into programming concepts and manual practice",
            "grade": "moderate",
            "boundary": "A 2025 grounded-theory study, a 2025 framework analysis of 8 hours of sessions, and a 2025 case of a non-programmer building a 3D simulator with Cursor. Models not named",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Building Software by Rolling the Dice: A Qualitative Study of Vibe Coding",
                    "url": "https://consensus.app/papers/details/aad4dd3f2067533d93212a1f064e7f86/?utm_source=claude_desktop",
                    "authors": "Yi-Hung Chou et al.",
                    "year": 2025
                },
                {
                    "n": 2,
                    "title": "Vibe coding: programming through conversation with artificial intelligence",
                    "url": "https://consensus.app/papers/details/cfcc0e2049045418a3d16e9ae06a7317/?utm_source=claude_desktop",
                    "authors": "Advait Sarkar et al.",
                    "year": 2025
                },
                {
                    "n": 4,
                    "title": "Vibe Coding in Practice: Building a Driving Simulator Without Expert Programming Skills",
                    "url": "https://consensus.app/papers/details/df7bdee7ec015e42b4d1f7eda00bcb97/?utm_source=claude_desktop",
                    "authors": "Margarida Fortes-Ferreira et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which kind of request do studies of real sessions tell you to expect?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-92",
            "claim": "Most prompting in a vibe coding session is repair, not new features: 61 percent of students' prompts on Replit were debugging requests, and in IDE chat sessions modification and debugging persisted across consecutive turns once the opening turns had framed the task",
            "grade": "moderate",
            "boundary": "19 students thinking aloud on Replit in 2025, and 11,579 Cursor and GitHub Copilot sessions from 2025 to 2026. Models not named",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "Exploring Student-AI Interactions in Vibe Coding",
                    "url": "https://consensus.app/papers/details/1a7812dc8619577b979db9a616691042/?utm_source=claude_desktop",
                    "authors": "Francis Geng et al.",
                    "year": 2025
                },
                {
                    "n": 47,
                    "title": "Programming by Chat: A Large-Scale Behavioral Analysis of 11,579 Real-World AI-Assisted IDE Sessions",
                    "url": "https://consensus.app/papers/details/be53f8f1a48755b5b6f553e577e118d1/?utm_source=claude_desktop",
                    "authors": "Ningzhi Tang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which kind of request must be the most common in the new test set?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-82",
            "claim": "Novices who ask an AI for debugging help mostly send short requests with little context: many debugging queries gave no description of the problem or the intended behavior, and ChatGPT users wrote brief zero-shot prompts and rarely refined them",
            "grade": "moderate",
            "boundary": "More than 2,500 queries from 52 students to an LLM teaching assistant over a 2023 semester, GPT-3.5 era, and a 2025 lab study of 20 introductory students with ChatGPT. Students on course tasks, not builders of whole apps",
            "role": "key",
            "sources": [
                {
                    "n": 98,
                    "title": "Patterns of Student Help-Seeking When Using a Large Language Model-Powered Programming Assistant",
                    "url": "https://consensus.app/papers/details/800c3bd08370555a9b77ad822afb541f/?utm_source=claude_desktop",
                    "authors": "Brad Sheese et al.",
                    "year": 2023
                },
                {
                    "n": 99,
                    "title": "Outcomes, Perceptions, and Interaction Strategies of Novice Programmers Studying with ChatGPT",
                    "url": "https://consensus.app/papers/details/f06a52424bda5915ad8c5d3aec31e5e1/?utm_source=claude_desktop",
                    "authors": "Jacob Penney et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which later prompt asks again for the same result?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-07",
            "claim": "Much of a vibe coding session is waiting and repetition: builders spent over 20 percent of session time waiting for the model, and for some participants nearly 40 percent of prompts repeated an earlier intent",
            "grade": "moderate",
            "boundary": "One 2025 grounded-theory study of 7 live-streamed sessions and 254 prompts. Small sample, and the tools are those streamers chose in 2025",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Building Software by Rolling the Dice: A Qualitative Study of Vibe Coding",
                    "url": "https://consensus.app/papers/details/aad4dd3f2067533d93212a1f064e7f86/?utm_source=claude_desktop",
                    "authors": "Yi-Hung Chou et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-26",
            "claim": "When the AI is stuck, re-prompting until it works will get there",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: repeated prompts often restate an earlier intent, regeneration is experienced as rolling the dice, unhelpful responses drive abandonment, and models degrade when they extend their own code. 2024 to 2026",
            "role": "distractor",
            "sources": [
                {
                    "n": 1,
                    "title": "Building Software by Rolling the Dice: A Qualitative Study of Vibe Coding",
                    "url": "https://consensus.app/papers/details/aad4dd3f2067533d93212a1f064e7f86/?utm_source=claude_desktop",
                    "authors": "Yi-Hung Chou et al.",
                    "year": 2025
                },
                {
                    "n": 28,
                    "title": "\"Should I Give Up Now?\" Investigating LLM Pitfalls in Software Engineering",
                    "url": "https://consensus.app/papers/details/dad08bb768795753ac27d8ee13ddb109/?utm_source=claude_desktop",
                    "authors": "Jiessie Tie et al.",
                    "year": 2024
                },
                {
                    "n": 14,
                    "title": "ViBench: A Benchmark on Vibe Coding",
                    "url": "https://consensus.app/papers/details/4a04e957c78c590fa70438e5f521660f/?utm_source=claude_desktop",
                    "authors": "P. Zhong et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which layout method do you choose for the generated screens of the new app?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-103",
            "claim": "Generated native Android screens carry accessibility faults too, and the layout toolkit matters: across 702 issues in four studies, Jetpack Compose screens were more accessible than screens built with other layout methods",
            "grade": "moderate",
            "boundary": "One 2026 paper with four studies of seven mobile UI types, with ChatGPT, Sabiá and GitHub Copilot. The same paper found that explicit requests for accessibility often added problems, which agrees with `-78`",
            "role": "key",
            "sources": [
                {
                    "n": 143,
                    "title": "Designing for all? Accessibility of native android interfaces from large language models",
                    "url": "https://consensus.app/papers/details/c5c756ddf00b5fae90ca086d71ccb948/?utm_source=claude_desktop",
                    "authors": "Daniel Mesquita Feijó Rabelo et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which level of English gave the most correct code?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-95",
            "claim": "Of the two skills that predict vibe coding performance, programming knowledge outweighs writing: CS achievement correlated at r = .39 and writing skill at r = .29, with CS adding about twice the unique variance, and prompts written at a higher English proficiency gave more correct code with every model tested",
            "grade": "moderate",
            "boundary": "The preregistered 2026 study of 100 tertiary students behind `-04`, and a 2025 study that rewrote 164 HumanEval prompts at CEFR levels across several models. Extends `-04` with the order of the effects. `-69` holds prompts in other languages",
            "role": "key",
            "sources": [
                {
                    "n": 7,
                    "title": "Computer Science Achievement and Writing Skills Predict Vibe Coding Proficiency",
                    "url": "https://consensus.app/papers/details/3c7395bc45cc5874a8d2ce5eceeb2e5a/?utm_source=claude_desktop",
                    "authors": "S. Thorgeirsson et al.",
                    "year": 2026
                },
                {
                    "n": 121,
                    "title": "How Natural Language Proficiency Shapes Generative AI Code for Software Engineering Tasks",
                    "url": "https://consensus.app/papers/details/ca978ed32cf35966854d0fcff87a7e07/?utm_source=claude_desktop",
                    "authors": "Ruksit Rojpaisarnkit et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which line addresses the usual weakness of games that agents generate?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-97",
            "claim": "A generated game that runs is often not the game that was asked for: whether the project executes runs well ahead of whether it meets the specification, and game rules and ending conditions are the hardest parts",
            "grade": "moderate",
            "boundary": "Spec2Game, 14 LLMs and 3,330 generated projects in 2026. GameXpert-Bench, 97 games across 11 genres in 2026, where coding agents built playable foundations better than they verified runtime behavior. Boardwalk, where Claude 3.7 Sonnet produced 55.6 percent of board games with no errors in 2025",
            "role": "key",
            "sources": [
                {
                    "n": 126,
                    "title": "Spec2Game: Can LLMs Generate Complete Playable Games from Detailed Specifications?",
                    "url": "https://consensus.app/papers/details/fe0a4a7ac5b556059595e072f8c74904/?utm_source=claude_desktop",
                    "authors": "Yi-Xue Cai et al.",
                    "year": 2026
                },
                {
                    "n": 127,
                    "title": "GameXpert-Bench: How Far Are Coding Agents from Expert Game Development?",
                    "url": "https://consensus.app/papers/details/758245341c685d6f80b098f2c42010c6/?utm_source=claude_desktop",
                    "authors": "Kun Chen et al.",
                    "year": 2026
                },
                {
                    "n": 128,
                    "title": "Boardwalk: Towards a Framework for Creating Board Games with LLMs",
                    "url": "https://consensus.app/papers/details/1b724acc60bb5231a7dc6e56c4fd7938/?utm_source=claude_desktop",
                    "authors": "Á. G. Becker et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which line of the report is most likely wrong?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-97",
            "claim": "A generated game that runs is often not the game that was asked for: whether the project executes runs well ahead of whether it meets the specification, and game rules and ending conditions are the hardest parts",
            "grade": "moderate",
            "boundary": "Spec2Game, 14 LLMs and 3,330 generated projects in 2026. GameXpert-Bench, 97 games across 11 genres in 2026, where coding agents built playable foundations better than they verified runtime behavior. Boardwalk, where Claude 3.7 Sonnet produced 55.6 percent of board games with no errors in 2025",
            "role": "key",
            "sources": [
                {
                    "n": 126,
                    "title": "Spec2Game: Can LLMs Generate Complete Playable Games from Detailed Specifications?",
                    "url": "https://consensus.app/papers/details/fe0a4a7ac5b556059595e072f8c74904/?utm_source=claude_desktop",
                    "authors": "Yi-Xue Cai et al.",
                    "year": 2026
                },
                {
                    "n": 127,
                    "title": "GameXpert-Bench: How Far Are Coding Agents from Expert Game Development?",
                    "url": "https://consensus.app/papers/details/758245341c685d6f80b098f2c42010c6/?utm_source=claude_desktop",
                    "authors": "Kun Chen et al.",
                    "year": 2026
                },
                {
                    "n": 128,
                    "title": "Boardwalk: Towards a Framework for Creating Board Games with LLMs",
                    "url": "https://consensus.app/papers/details/1b724acc60bb5231a7dc6e56c4fd7938/?utm_source=claude_desktop",
                    "authors": "Á. G. Becker et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which measurement covers a question that the published studies mostly leave open?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-09",
            "claim": "The evidence for vibe coding is strongest for prototypes and user-interface work and weakest for production, data-intensive and safety-critical use, where maintainability evidence remains limited",
            "grade": "moderate",
            "boundary": "A multivocal review of 28 peer-reviewed and 19 grey sources to October 2025, and a 2026 mixed-methods study of 85 surveyed users and 39 interviews. Describes where evidence exists, not a measured failure rate",
            "role": "key",
            "sources": [
                {
                    "n": 12,
                    "title": "Vibe Coding in Software Development: A Multivocal Literature Review",
                    "url": "https://consensus.app/papers/details/772ef77321155db0a9f76a22319e4ac5/?utm_source=claude_desktop",
                    "authors": "Shahbaz Siddeeq et al.",
                    "year": 2026
                },
                {
                    "n": 17,
                    "title": "From Throw-Away to Takeaway: How GenAI and Vibe Coding Accelerate Prototyping Across Technical Skill Levels",
                    "url": "https://consensus.app/papers/details/d61fd0859c28525f9aa4ebd266222457/?utm_source=claude_desktop",
                    "authors": "Charlotte Kobiella et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which measurement tells the teacher if this class really programs worse?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-87",
            "claim": "Beginners cannot reliably describe in words a program that they could write: 120 beginning coders struggled to write and edit working prompts for problems at their own skill level, and the most common failure of more than 900 CS1 students was leaving out key details",
            "grade": "moderate",
            "boundary": "A 2024 controlled study with a code model of 2023 on 48 problems, and a 2026 course with GPT-4o mini. Programming students, not non-programmers, whose vocabulary barrier is `-38`",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "How Beginning Programmers and Code LLMs (Mis)read Each Other",
                    "url": "https://consensus.app/papers/details/a9c70cabee965d588b487af42c2b6b65/?utm_source=claude_desktop",
                    "authors": "S. Nguyen et al.",
                    "year": 2024
                },
                {
                    "n": 108,
                    "title": "Understanding Student Perceptions, Mistakes, and Debugging Approaches when Solving Natural Language Programming Tasks",
                    "url": "https://consensus.app/papers/details/6dc5b18b8caf5840b21076403f948d05/?utm_source=claude_desktop",
                    "authors": "K. Riegel et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which measurement tests the claim of the vendor about these warned users?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-21",
            "claim": "People who cannot program cannot reliably verify AI-generated code: business users warned that the AI errs still missed critical flaws, many needing no technical knowledge, and step-by-step reformatting helped only partly",
            "grade": "moderate",
            "boundary": "A 2025 survey study of marketing and sales professionals, with consistent results for beginners judging generated code and editing prompts in 2024 and 2025",
            "role": "key",
            "sources": [
                {
                    "n": 20,
                    "title": "Non-programmers Assessing AI-Generated Code: A Case Study of Business Users Analyzing Data",
                    "url": "https://consensus.app/papers/details/c6df620bacce5373b04ae98724bee5df/?utm_source=claude_desktop",
                    "authors": "Yuvraj Virk et al.",
                    "year": 2025
                },
                {
                    "n": 18,
                    "title": "``I Would Have Written My Code Differently': Beginners Struggle to Understand LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/5a84eb0eab1c5a3baf17cc92adcae33b/?utm_source=claude_desktop",
                    "authors": "Yangtian Zi et al.",
                    "year": 2025
                },
                {
                    "n": 19,
                    "title": "How Beginning Programmers and Code LLMs (Mis)read Each Other",
                    "url": "https://consensus.app/papers/details/a9c70cabee965d588b487af42c2b6b65/?utm_source=claude_desktop",
                    "authors": "S. Nguyen et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-54",
            "claim": "A builder who knows that AI-generated code is often wrong will catch its errors",
            "grade": "folklore",
            "boundary": "Searched for and contradicted, Checking Unread Code: business users repeatedly warned that the AI errs still missed critical flaws in 2025, and a 2026 survey of 162 vibe coders found risk awareness spread across all groups while the capacity to verify stayed experience-dependent",
            "role": "distractor",
            "sources": [
                {
                    "n": 20,
                    "title": "Non-programmers Assessing AI-Generated Code: A Case Study of Business Users Analyzing Data",
                    "url": "https://consensus.app/papers/details/c6df620bacce5373b04ae98724bee5df/?utm_source=claude_desktop",
                    "authors": "Yuvraj Virk et al.",
                    "year": 2025
                },
                {
                    "n": 5,
                    "title": "From Prompting to Verification: How Experience Shapes Vibe Coding Practices",
                    "url": "https://consensus.app/papers/details/1944aa7fef815a65a0fd1ae510ba7d84/?utm_source=claude_desktop",
                    "authors": "Ahmed Fawzy et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which measurement tests whether your users get the same benefit?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-71",
            "claim": "Breaking AI-generated data analysis into visible steps helps people check it: step-wise or phase-wise decomposition, helper columns and visual traces of the code made errors easier to find than a chat reply with raw code",
            "grade": "moderate",
            "boundary": "Four small within-subjects studies from 2023 to 2025 (n=18, 24, 12 and 18) with code generators of those years, and a 2025 survey in which step formatting helped business users only partly (`-21`). Research prototypes, not commercial builders",
            "role": "key",
            "sources": [
                {
                    "n": 66,
                    "title": "Improving Steering and Verification in AI-Assisted Data Analysis with Interactive Task Decomposition",
                    "url": "https://consensus.app/papers/details/ed5b7a945b105795b4c5f28b4cac8954/?utm_source=claude_desktop",
                    "authors": "Majeed Kazemitabaar et al.",
                    "year": 2024
                },
                {
                    "n": 67,
                    "title": "COLDECO: An End User Spreadsheet Inspection Tool for AI-Generated Code",
                    "url": "https://consensus.app/papers/details/39f013a87a9b59eda24327d499698d32/?utm_source=claude_desktop",
                    "authors": "Kasra Ferdowsi et al.",
                    "year": 2023
                },
                {
                    "n": 68,
                    "title": "WaitGPT: Monitoring and Steering Conversational LLM Agent in Data Analysis with On-the-Fly Code Visualization",
                    "url": "https://consensus.app/papers/details/643565c558af5c2b9faac3494983c313/?utm_source=claude_desktop",
                    "authors": "Liwenhan Xie et al.",
                    "year": 2024
                },
                {
                    "n": 69,
                    "title": "ViseGPT: Towards Better Alignment of LLM-generated Data Wrangling Scripts and User Prompts",
                    "url": "https://consensus.app/papers/details/7d759f0b06f75f4a9543daba9dc6f122/?utm_source=claude_desktop",
                    "authors": "Jiajun Zhu et al.",
                    "year": 2025
                },
                {
                    "n": 20,
                    "title": "Non-programmers Assessing AI-Generated Code: A Case Study of Business Users Analyzing Data",
                    "url": "https://consensus.app/papers/details/c6df620bacce5373b04ae98724bee5df/?utm_source=claude_desktop",
                    "authors": "Yuvraj Virk et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which message most likely comes from the experienced developer?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-39",
            "claim": "Experienced professional developers mostly do not vibe code with agents: they keep control of design and implementation, and use their expertise to steer the agent",
            "grade": "moderate",
            "boundary": "Field observations of 13 and a survey of 99 experienced developers using agents in 2025, with a 2025 interview study placing developers on a continuum from delegation to co-creation. Models not named",
            "role": "key",
            "sources": [
                {
                    "n": 35,
                    "title": "Professional Software Developers Don't Vibe, They Control: AI Agent Use for Coding in 2025",
                    "url": "https://consensus.app/papers/details/3a21d97df568534c9106225b8b75e8c4/?utm_source=claude_desktop",
                    "authors": "R. Huang et al.",
                    "year": 2025
                },
                {
                    "n": 9,
                    "title": "Good Vibrations? A Qualitative Study of Co-Creation, Communication, Flow, and Trust in Vibe Coding",
                    "url": "https://consensus.app/papers/details/7e2e4a87462858b8827307f23b5cddf1/?utm_source=claude_desktop",
                    "authors": "V. Pimenova et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which message shows this reflection best?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-85",
            "claim": "Planning before prompting marks the students who succeed with an AI coding assistant: high-resilience students planned significantly more and worked in a reflective cycle, high computational-thinking students used the assistant to understand code, and struggling students used it reactively for answers",
            "grade": "moderate",
            "boundary": "50 senior students in 2025, 52 eighth graders with an AI coding assistant in 2026, and 21 observed novices with 2023 tools. A 2025 log study of 2,376 ChatGPT interactions from 120 students found reflection and evaluation rare. Models mostly not named. Complements `-68`",
            "role": "key",
            "sources": [
                {
                    "n": 103,
                    "title": "Metacognitive strategy patterns in AI-assisted programming: Differences across programming resilience levels",
                    "url": "https://consensus.app/papers/details/0480d92f286d5d3fa9d6fb494ca04c6e/?utm_source=claude_desktop",
                    "authors": "Seyma Caglar-Ozhan",
                    "year": 2025
                },
                {
                    "n": 106,
                    "title": "Exploring the effect of computational thinking levels on students' learning performance, cognition, and behavior when using AI coding assistants",
                    "url": "https://consensus.app/papers/details/8876932c667858dc8cfc12e57f18cddb/?utm_source=claude_desktop",
                    "authors": "Shunting Zhao et al.",
                    "year": 2026
                },
                {
                    "n": 104,
                    "title": "The Widening Gap: The Benefits and Harms of Generative AI for Novice Programmers",
                    "url": "https://consensus.app/papers/details/650a177891a1556faf385ee57bf006ec/?utm_source=claude_desktop",
                    "authors": "James Prather et al.",
                    "year": 2024
                },
                {
                    "n": 105,
                    "title": "The dynamics of the self-regulation process in student-AI interactions: The case of problem-solving in programming education",
                    "url": "https://consensus.app/papers/details/13471234f7315a47b202c238718768d2/?utm_source=claude_desktop",
                    "authors": "Sonsoles López-Pernas et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which missing fact do you need before you can accept the proposal to stop the review?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-71",
            "claim": "Breaking AI-generated data analysis into visible steps helps people check it: step-wise or phase-wise decomposition, helper columns and visual traces of the code made errors easier to find than a chat reply with raw code",
            "grade": "moderate",
            "boundary": "Four small within-subjects studies from 2023 to 2025 (n=18, 24, 12 and 18) with code generators of those years, and a 2025 survey in which step formatting helped business users only partly (`-21`). Research prototypes, not commercial builders",
            "role": "key",
            "sources": [
                {
                    "n": 66,
                    "title": "Improving Steering and Verification in AI-Assisted Data Analysis with Interactive Task Decomposition",
                    "url": "https://consensus.app/papers/details/ed5b7a945b105795b4c5f28b4cac8954/?utm_source=claude_desktop",
                    "authors": "Majeed Kazemitabaar et al.",
                    "year": 2024
                },
                {
                    "n": 67,
                    "title": "COLDECO: An End User Spreadsheet Inspection Tool for AI-Generated Code",
                    "url": "https://consensus.app/papers/details/39f013a87a9b59eda24327d499698d32/?utm_source=claude_desktop",
                    "authors": "Kasra Ferdowsi et al.",
                    "year": 2023
                },
                {
                    "n": 68,
                    "title": "WaitGPT: Monitoring and Steering Conversational LLM Agent in Data Analysis with On-the-Fly Code Visualization",
                    "url": "https://consensus.app/papers/details/643565c558af5c2b9faac3494983c313/?utm_source=claude_desktop",
                    "authors": "Liwenhan Xie et al.",
                    "year": 2024
                },
                {
                    "n": 69,
                    "title": "ViseGPT: Towards Better Alignment of LLM-generated Data Wrangling Scripts and User Prompts",
                    "url": "https://consensus.app/papers/details/7d759f0b06f75f4a9543daba9dc6f122/?utm_source=claude_desktop",
                    "authors": "Jiajun Zhu et al.",
                    "year": 2025
                },
                {
                    "n": 20,
                    "title": "Non-programmers Assessing AI-Generated Code: A Case Study of Business Users Analyzing Data",
                    "url": "https://consensus.app/papers/details/c6df620bacce5373b04ae98724bee5df/?utm_source=claude_desktop",
                    "authors": "Yuvraj Virk et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which missing information does the teacher need most to test this conclusion?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-85",
            "claim": "Planning before prompting marks the students who succeed with an AI coding assistant: high-resilience students planned significantly more and worked in a reflective cycle, high computational-thinking students used the assistant to understand code, and struggling students used it reactively for answers",
            "grade": "moderate",
            "boundary": "50 senior students in 2025, 52 eighth graders with an AI coding assistant in 2026, and 21 observed novices with 2023 tools. A 2025 log study of 2,376 ChatGPT interactions from 120 students found reflection and evaluation rare. Models mostly not named. Complements `-68`",
            "role": "key",
            "sources": [
                {
                    "n": 103,
                    "title": "Metacognitive strategy patterns in AI-assisted programming: Differences across programming resilience levels",
                    "url": "https://consensus.app/papers/details/0480d92f286d5d3fa9d6fb494ca04c6e/?utm_source=claude_desktop",
                    "authors": "Seyma Caglar-Ozhan",
                    "year": 2025
                },
                {
                    "n": 106,
                    "title": "Exploring the effect of computational thinking levels on students' learning performance, cognition, and behavior when using AI coding assistants",
                    "url": "https://consensus.app/papers/details/8876932c667858dc8cfc12e57f18cddb/?utm_source=claude_desktop",
                    "authors": "Shunting Zhao et al.",
                    "year": 2026
                },
                {
                    "n": 104,
                    "title": "The Widening Gap: The Benefits and Harms of Generative AI for Novice Programmers",
                    "url": "https://consensus.app/papers/details/650a177891a1556faf385ee57bf006ec/?utm_source=claude_desktop",
                    "authors": "James Prather et al.",
                    "year": 2024
                },
                {
                    "n": 105,
                    "title": "The dynamics of the self-regulation process in student-AI interactions: The case of problem-solving in programming education",
                    "url": "https://consensus.app/papers/details/13471234f7315a47b202c238718768d2/?utm_source=claude_desktop",
                    "authors": "Sonsoles López-Pernas et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which missing number tests what the colleague says about the other templates?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-80",
            "claim": "Deployment configuration is a weak step in going live: six LLMs produced deployable infrastructure templates on the first attempt 20.8 to 30.2 percent of the time, and seven models later resolved 52.9 to 75 percent of deployment tasks, with service readiness the largest failure stage",
            "grade": "moderate",
            "boundary": "DPIaC-Eval with 153 cloud scenarios in 2025, and FDE-Bench with 136 Docker, Compose and Kubernetes tasks in 2026. The security compliance rate of the templates belongs to `security`",
            "role": "key",
            "sources": [
                {
                    "n": 92,
                    "title": "Deployability-Centric Infrastructure-as-Code Generation: Fail, Learn, Refine, and Succeed through LLM-Empowered DevOps Simulation",
                    "url": "https://consensus.app/papers/details/b0dd04e49da75fdb861abeba5284538f/?utm_source=claude_desktop",
                    "authors": "Tianyi Zhang et al.",
                    "year": 2025
                },
                {
                    "n": 93,
                    "title": "FDE-Bench: Evaluating LLM Agents for Deployment Environment Configuration",
                    "url": "https://consensus.app/papers/details/09e6de89ed9e59b0a7e878ffe53c62f0/?utm_source=claude_desktop",
                    "authors": "Wei-Hang Ding et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which missing result does your manager need to support this plan?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-101",
            "claim": "How a generated database query is shown decides how many errors non-experts catch: with interactive step-by-step explanations, accuracy rose from 48 to 85 percent, against 56 and 67 percent for two earlier correction methods, with no significant gap by expertise",
            "grade": "moderate",
            "boundary": "SQLucid, a 2024 user study with text-to-SQL models of that year. A 2024 study of 26 participants that found existing error-handling mechanisms of limited help, and a 2023 study of 24 participants with editable step explanations. Research prototypes. `-71` holds data analysis, and `-75` holds checks on concrete inputs",
            "role": "key",
            "sources": [
                {
                    "n": 138,
                    "title": "SQLucid: Grounding Natural Language Database Queries with Interactive Explanations",
                    "url": "https://consensus.app/papers/details/c5c21bedf43e572bb6809fa1d6659dc6/?utm_source=claude_desktop",
                    "authors": "Yuan Tian et al.",
                    "year": 2024
                },
                {
                    "n": 139,
                    "title": "Insights into Natural Language Database Query Errors: from Attention Misalignment to User Handling Strategies",
                    "url": "https://consensus.app/papers/details/38f5225188535e22807ecffe03a0776f/?utm_source=claude_desktop",
                    "authors": "Zheng Ning et al.",
                    "year": 2024
                },
                {
                    "n": 140,
                    "title": "Interactive Text-to-SQL Generation via Editable Step-by-Step Explanations",
                    "url": "https://consensus.app/papers/details/3e0a1390b24251a88ef5bcaa4df6e3a0/?utm_source=claude_desktop",
                    "authors": "Yuan Tian et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which mistake must the builder expect from a rule that trusts the testing agent?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-76",
            "claim": "Handing the check of a generated web app to an AI testing agent is not yet reliable: every vision-language model tested performed poorly at finding the annotated bugs in 102 AI-generated web apps, and an agent tester's bug reports on 120 websites were 85 percent false positives",
            "grade": "moderate",
            "boundary": "A 2026 benchmark of 102 AI-generated web applications with mainstream vision-language models, and a 2025 agent-based tester on 120 human-built academic websites. The builder's delegation of a check stays here; model self-verification belongs to `llm_fundamentals`",
            "role": "key",
            "sources": [
                {
                    "n": 96,
                    "title": "Framework and Benchmark for Code-Driven Agentic Testing in Web Development",
                    "url": "https://consensus.app/papers/details/43612ac6201350cfbdea39449e14bb66/?utm_source=claude_desktop",
                    "authors": "Bin Hong et al.",
                    "year": 2026
                },
                {
                    "n": 97,
                    "title": "AI Agents for Web Testing: A Case Study in the Wild",
                    "url": "https://consensus.app/papers/details/aae8d27dd61558c68c27c05707f13ed2/?utm_source=claude_desktop",
                    "authors": "Naimeng Ye et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which model most likely showed the greater skill in this comparison?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-16",
            "claim": "Extending a stable reference codebase is easier for a model than building the same application from zero",
            "grade": "moderate",
            "boundary": "The same 2026 ViBench study as `-15`",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "ViBench: A Benchmark on Vibe Coding",
                    "url": "https://consensus.app/papers/details/4a04e957c78c590fa70438e5f521660f/?utm_source=claude_desktop",
                    "authors": "P. Zhong et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which need of the booking tool did the earlier programs not test?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-63",
            "claim": "Given a precise authoritative specification, 2026 frontier agents built large whole systems: the best solved 19 of 22 standards-driven tasks of 1,000 to 10,000 lines, and the best reimplemented programs from behavior alone at 56 percent",
            "grade": "moderate",
            "boundary": "SWE-AGI with gpt-5.3-codex and claude-opus-4.6, and MirrorCode, both 2026. Large budgets, up to 19 days for one attempt. How to write the specification belongs to `agent_specs`",
            "role": "key",
            "sources": [
                {
                    "n": 62,
                    "title": "SWE-AGI: Benchmarking Specification-Driven Software Construction with MoonBit in the Era of Autonomous Agents",
                    "url": "https://consensus.app/papers/details/ece19869b8205273a97ebc764375f839/?utm_source=claude_desktop",
                    "authors": "Zhirui Zhang et al.",
                    "year": 2026
                },
                {
                    "n": 57,
                    "title": "MirrorCode: AI can rebuild entire programs from behavior alone",
                    "url": "https://consensus.app/papers/details/4a46f44d8cd051bfbc8dcb6aedb6f2b3/?utm_source=claude_desktop",
                    "authors": "Tomasz Adamczewski et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which new chat feature addresses the cause of the wrong edit?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-38",
            "claim": "People who cannot program hit a communication barrier when they prompt a code model: they lack the shared vocabulary and technical understanding to say what they want in terms the model can act on",
            "grade": "moderate",
            "boundary": "A 2024 controlled study of 67 non-programmers, and a 2024 user study of 10 low-code customers editing an app through GPT-4 Turbo. Pre-agent chat tools",
            "role": "key",
            "sources": [
                {
                    "n": 34,
                    "title": "Non-Expert Programmers in the Generative AI Future",
                    "url": "https://consensus.app/papers/details/5d9016b037295600a2df9a2e8f1d297f/?utm_source=claude_desktop",
                    "authors": "Molly Q. Feldman et al.",
                    "year": 2024
                },
                {
                    "n": 43,
                    "title": "Supporting the Development of Oracle APEX Low-Code Applications with Large Language Models",
                    "url": "https://consensus.app/papers/details/65e21a1eaeaf500fa5265fdedb772f83/?utm_source=claude_desktop",
                    "authors": "Simon Cornelius Gorissen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which new count tests the conclusion about repairs best?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-92",
            "claim": "Most prompting in a vibe coding session is repair, not new features: 61 percent of students' prompts on Replit were debugging requests, and in IDE chat sessions modification and debugging persisted across consecutive turns once the opening turns had framed the task",
            "grade": "moderate",
            "boundary": "19 students thinking aloud on Replit in 2025, and 11,579 Cursor and GitHub Copilot sessions from 2025 to 2026. Models not named",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "Exploring Student-AI Interactions in Vibe Coding",
                    "url": "https://consensus.app/papers/details/1a7812dc8619577b979db9a616691042/?utm_source=claude_desktop",
                    "authors": "Francis Geng et al.",
                    "year": 2025
                },
                {
                    "n": 47,
                    "title": "Programming by Chat: A Large-Scale Behavioral Analysis of 11,579 Real-World AI-Assisted IDE Sessions",
                    "url": "https://consensus.app/papers/details/be53f8f1a48755b5b6f553e577e118d1/?utm_source=claude_desktop",
                    "authors": "Ningzhi Tang et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-34",
            "claim": "Vibe coding means one prompt that produces the finished app",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: the review names one-shot prompting as the common framing and finds an iterative loop in the evidence, and recorded sessions show cycles of prompting, testing and repair. 2025",
            "role": "distractor",
            "sources": [
                {
                    "n": 12,
                    "title": "Vibe Coding in Software Development: A Multivocal Literature Review",
                    "url": "https://consensus.app/papers/details/772ef77321155db0a9f76a22319e4ac5/?utm_source=claude_desktop",
                    "authors": "Shahbaz Siddeeq et al.",
                    "year": 2026
                },
                {
                    "n": 2,
                    "title": "Vibe coding: programming through conversation with artificial intelligence",
                    "url": "https://consensus.app/papers/details/cfcc0e2049045418a3d16e9ae06a7317/?utm_source=claude_desktop",
                    "authors": "Advait Sarkar et al.",
                    "year": 2025
                },
                {
                    "n": 1,
                    "title": "Building Software by Rolling the Dice: A Qualitative Study of Vibe Coding",
                    "url": "https://consensus.app/papers/details/aad4dd3f2067533d93212a1f064e7f86/?utm_source=claude_desktop",
                    "authors": "Yi-Hung Chou et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which new exercise tests the statement of the teacher about this year?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-89",
            "claim": "Novices given a task that the AI cannot solve outright fall into a loop of submitting the wrong generated code and asking the AI to fix it, instead of diagnosing the fault",
            "grade": "moderate",
            "boundary": "37 students with ChatGPT in 2025 on a task it could not solve directly, 30 novices with GPT-4o in 2024 who relied on repeated prompting instead of independent debugging, and 2025 engineering students who could not find and fix bugs in generated MATLAB code. The learning outcomes of these studies belong to `ai_workflow`",
            "role": "key",
            "sources": [
                {
                    "n": 109,
                    "title": "How Do Programming Students Use Generative AI?",
                    "url": "https://consensus.app/papers/details/bab41c82b96b5aaa8c77064372ab56c4/?utm_source=claude_desktop",
                    "authors": "Christian Rahe et al.",
                    "year": 2025
                },
                {
                    "n": 110,
                    "title": "Efficiency or Understanding? Novice Programmers' Problem-Solving With and Without ChatGPT",
                    "url": "https://consensus.app/papers/details/788f9d5efb7452379b08d6254094008b/?utm_source=claude_desktop",
                    "authors": "May Marie P. Talandron-Felipe",
                    "year": 2025
                },
                {
                    "n": 111,
                    "title": "Engineering Students' Experiences With ChatGPT to Generate Code for Disciplinary Programming",
                    "url": "https://consensus.app/papers/details/55cf2b58cc675a439252156694374fd9/?utm_source=claude_desktop",
                    "authors": "Camilo Vieira et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which new request gives the information that is absent?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-82",
            "claim": "Novices who ask an AI for debugging help mostly send short requests with little context: many debugging queries gave no description of the problem or the intended behavior, and ChatGPT users wrote brief zero-shot prompts and rarely refined them",
            "grade": "moderate",
            "boundary": "More than 2,500 queries from 52 students to an LLM teaching assistant over a 2023 semester, GPT-3.5 era, and a 2025 lab study of 20 introductory students with ChatGPT. Students on course tasks, not builders of whole apps",
            "role": "key",
            "sources": [
                {
                    "n": 98,
                    "title": "Patterns of Student Help-Seeking When Using a Large Language Model-Powered Programming Assistant",
                    "url": "https://consensus.app/papers/details/800c3bd08370555a9b77ad822afb541f/?utm_source=claude_desktop",
                    "authors": "Brad Sheese et al.",
                    "year": 2023
                },
                {
                    "n": 99,
                    "title": "Outcomes, Perceptions, and Interaction Strategies of Novice Programmers Studying with ChatGPT",
                    "url": "https://consensus.app/papers/details/f06a52424bda5915ad8c5d3aec31e5e1/?utm_source=claude_desktop",
                    "authors": "Jacob Penney et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which new test shows whether the choice of model explains the difference?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-103",
            "claim": "Generated native Android screens carry accessibility faults too, and the layout toolkit matters: across 702 issues in four studies, Jetpack Compose screens were more accessible than screens built with other layout methods",
            "grade": "moderate",
            "boundary": "One 2026 paper with four studies of seven mobile UI types, with ChatGPT, Sabiá and GitHub Copilot. The same paper found that explicit requests for accessibility often added problems, which agrees with `-78`",
            "role": "key",
            "sources": [
                {
                    "n": 143,
                    "title": "Designing for all? Accessibility of native android interfaces from large language models",
                    "url": "https://consensus.app/papers/details/c5c756ddf00b5fae90ca086d71ccb948/?utm_source=claude_desktop",
                    "authors": "Daniel Mesquita Feijó Rabelo et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which new topic addresses this fault in the prompts of the students most directly?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-84",
            "claim": "General AI familiarity does not predict success with LLM tools, but knowing how the models work does: knowledge of AI technology predicted prompt quality where overall AI literacy did not, and the students who best understood the models used them most deliberately and scored highest",
            "grade": "moderate",
            "boundary": "Three small studies: 45 students with ChatGPT on non-coding tasks in 2024, 36 non-major students analyzing data with an LLM in 2025, and a 2026 randomized pilot of 33 master's students in data analytics, a preprint. `prompting-134` holds prompt skill predicting output quality",
            "role": "key",
            "sources": [
                {
                    "n": 101,
                    "title": "AI literacy and its implications for prompt engineering strategies",
                    "url": "https://consensus.app/papers/details/84d3b4d4233e5e00b2a8e03421c0aa05/?utm_source=claude_desktop",
                    "authors": "Nils Knoth et al.",
                    "year": 2024
                },
                {
                    "n": 83,
                    "title": "Not Everyone Wins with LLMs: Behavioral Patterns and Pedagogical Implications in AI-assisted Data Analysis",
                    "url": "https://consensus.app/papers/details/8386ae7cd0745801b1ecb6acc597b559/?utm_source=claude_desktop",
                    "authors": "Qianou Ma et al.",
                    "year": 2025
                },
                {
                    "n": 102,
                    "title": "AI literacy over tool design: a mixed-methods study of scaffolded versus unrestricted generative AI in programming education",
                    "url": "https://consensus.app/papers/details/5c26b14c15525aa8bcba6563b40fa237/?utm_source=claude_desktop",
                    "authors": "Sepinoud Azimi",
                    "year": 2026
                }
            ]
        }
    ],
    "Which new trial tests what your colleague says about the written standard?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-63",
            "claim": "Given a precise authoritative specification, 2026 frontier agents built large whole systems: the best solved 19 of 22 standards-driven tasks of 1,000 to 10,000 lines, and the best reimplemented programs from behavior alone at 56 percent",
            "grade": "moderate",
            "boundary": "SWE-AGI with gpt-5.3-codex and claude-opus-4.6, and MirrorCode, both 2026. Large budgets, up to 19 days for one attempt. How to write the specification belongs to `agent_specs`",
            "role": "key",
            "sources": [
                {
                    "n": 62,
                    "title": "SWE-AGI: Benchmarking Specification-Driven Software Construction with MoonBit in the Era of Autonomous Agents",
                    "url": "https://consensus.app/papers/details/ece19869b8205273a97ebc764375f839/?utm_source=claude_desktop",
                    "authors": "Zhirui Zhang et al.",
                    "year": 2026
                },
                {
                    "n": 57,
                    "title": "MirrorCode: AI can rebuild entire programs from behavior alone",
                    "url": "https://consensus.app/papers/details/4a46f44d8cd051bfbc8dcb6aedb6f2b3/?utm_source=claude_desktop",
                    "authors": "Tomasz Adamczewski et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which next request addresses the most likely problem?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-68",
            "claim": "The ability to break a task into parts predicts success when building with an LLM: a computational thinking score predicted who could develop software with ChatGPT, and learners without programming knowledge could not turn a task into requests the model could act on",
            "grade": "moderate",
            "boundary": "A 2023 experiment with ChatGPT of that year, which its authors call limited, a 2024 quasi-experiment with 50 learners and ChatGPT, and a 2025 study of 36 non-major students in which technical expertise, not AI familiarity or communication skill, predicted success. Complements `-04`",
            "role": "key",
            "sources": [
                {
                    "n": 81,
                    "title": "What Skills Do You Need When Developing Software Using ChatGPT? (Discussion Paper)",
                    "url": "https://consensus.app/papers/details/d3e5547234e652b69afe8dbcec5a56c4/?utm_source=claude_desktop",
                    "authors": "J. Jeuring et al.",
                    "year": 2023
                },
                {
                    "n": 82,
                    "title": "What factors will affect the effectiveness of using ChatGPT to solve programming problems? A quasi-experimental study",
                    "url": "https://consensus.app/papers/details/ae482df6163557ad89cfc7fbedbbeff1/?utm_source=claude_desktop",
                    "authors": "Y. Jing et al.",
                    "year": 2024
                },
                {
                    "n": 83,
                    "title": "Not Everyone Wins with LLMs: Behavioral Patterns and Pedagogical Implications in AI-assisted Data Analysis",
                    "url": "https://consensus.app/papers/details/8386ae7cd0745801b1ecb6acc597b559/?utm_source=claude_desktop",
                    "authors": "Qianou Ma et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which next step best shows you which query to keep?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-75",
            "claim": "Checking behavior on concrete inputs lets people judge programs they cannot read: non-programmers choosing between the outputs of candidate SQL programs on chosen inputs matched expert annotators at 75 percent accuracy",
            "grade": "moderate",
            "boundary": "A 2022 text-to-SQL study with Codex candidates, and a 2025 study of 18 users in which tests generated from prompt constraints and shown visually improved detection of issues in LLM data-wrangling scripts",
            "role": "key",
            "sources": [
                {
                    "n": 80,
                    "title": "Non-Programmers Can Label Programs Indirectly via Active Examples: A Case Study with Text-to-SQL",
                    "url": "https://consensus.app/papers/details/534314a818b45f41b3ca6c2210610cd0/?utm_source=claude_desktop",
                    "authors": "Ruiqi Zhong et al.",
                    "year": 2022
                },
                {
                    "n": 69,
                    "title": "ViseGPT: Towards Better Alignment of LLM-generated Data Wrangling Scripts and User Prompts",
                    "url": "https://consensus.app/papers/details/7d759f0b06f75f4a9543daba9dc6f122/?utm_source=claude_desktop",
                    "authors": "Jiajun Zhu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which next step best shows you which script to prefer?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-75",
            "claim": "Checking behavior on concrete inputs lets people judge programs they cannot read: non-programmers choosing between the outputs of candidate SQL programs on chosen inputs matched expert annotators at 75 percent accuracy",
            "grade": "moderate",
            "boundary": "A 2022 text-to-SQL study with Codex candidates, and a 2025 study of 18 users in which tests generated from prompt constraints and shown visually improved detection of issues in LLM data-wrangling scripts",
            "role": "key",
            "sources": [
                {
                    "n": 80,
                    "title": "Non-Programmers Can Label Programs Indirectly via Active Examples: A Case Study with Text-to-SQL",
                    "url": "https://consensus.app/papers/details/534314a818b45f41b3ca6c2210610cd0/?utm_source=claude_desktop",
                    "authors": "Ruiqi Zhong et al.",
                    "year": 2022
                },
                {
                    "n": 69,
                    "title": "ViseGPT: Towards Better Alignment of LLM-generated Data Wrangling Scripts and User Prompts",
                    "url": "https://consensus.app/papers/details/7d759f0b06f75f4a9543daba9dc6f122/?utm_source=claude_desktop",
                    "authors": "Jiajun Zhu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which next test checks this statement best?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-62",
            "claim": "The model tier decides much of a whole-app outcome: across 13 frontier models in 2026, whole-repository pass@1 ran from 11.7 to 67.7 percent, and in 2025 paid models built 11 to 14 of 16 requested functions where free ones built 0 to 4",
            "grade": "moderate",
            "boundary": "E2E-SWE with 13 models in 2026, ViBench in 2026 where no open-weight model passed 12 percent first time, and a 2025 non-technical prompting study with Gemini Pro and GPT-5",
            "role": "key",
            "sources": [
                {
                    "n": 63,
                    "title": "E2E-SWE: Benchmarking LLMs on Building Working Codebases from Scratch",
                    "url": "https://consensus.app/papers/details/2a308ca639705fd986f4eee52ba2c44f/?utm_source=claude_desktop",
                    "authors": "Hantian Ding et al.",
                    "year": 2026
                },
                {
                    "n": 14,
                    "title": "ViBench: A Benchmark on Vibe Coding",
                    "url": "https://consensus.app/papers/details/4a04e957c78c590fa70438e5f521660f/?utm_source=claude_desktop",
                    "authors": "P. Zhong et al.",
                    "year": 2026
                },
                {
                    "n": 56,
                    "title": "Using Natural Language Prompts With AI Models for Low-Cost Assistive Software Design: Exploratory Comparative Evaluation",
                    "url": "https://consensus.app/papers/details/bdcfa580ae935c37baf65a1b56d84751/?utm_source=claude_desktop",
                    "authors": "F. Bañuls-Lapuerta et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which next test checks what the colleague says about type errors?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-27",
            "claim": "An LLM's plain-language explanation of an error makes novices feel the error is clearer without making them fix it faster: GPT-4 explanations beat compiler messages in 1 of 6 tasks",
            "grade": "moderate",
            "boundary": "A 2024 within-subjects study of 106 students with GPT-4, and a 2026 crowdsourced study of 103 participants in which perceived gains did not reach objective debugging performance",
            "role": "key",
            "sources": [
                {
                    "n": 30,
                    "title": "Not the Silver Bullet: LLM-enhanced Programming Error Messages are Ineffective in Practice",
                    "url": "https://consensus.app/papers/details/f11d7917f8695359b5b87557d5ca6427/?utm_source=claude_desktop",
                    "authors": "Eddie Antonio Santos et al.",
                    "year": 2024
                },
                {
                    "n": 31,
                    "title": "Beyond the Traceback: Using LLMs for Adaptive Explanations of Programming Errors",
                    "url": "https://consensus.app/papers/details/2a1528a32d8059c5bf45ad879e98c35a/?utm_source=claude_desktop",
                    "authors": "Alexandru-Radu Moraru et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which number do you compare with the 75 to decide if the workers improve the app?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-75",
            "claim": "Checking behavior on concrete inputs lets people judge programs they cannot read: non-programmers choosing between the outputs of candidate SQL programs on chosen inputs matched expert annotators at 75 percent accuracy",
            "grade": "moderate",
            "boundary": "A 2022 text-to-SQL study with Codex candidates, and a 2025 study of 18 users in which tests generated from prompt constraints and shown visually improved detection of issues in LLM data-wrangling scripts",
            "role": "key",
            "sources": [
                {
                    "n": 80,
                    "title": "Non-Programmers Can Label Programs Indirectly via Active Examples: A Case Study with Text-to-SQL",
                    "url": "https://consensus.app/papers/details/534314a818b45f41b3ca6c2210610cd0/?utm_source=claude_desktop",
                    "authors": "Ruiqi Zhong et al.",
                    "year": 2022
                },
                {
                    "n": 69,
                    "title": "ViseGPT: Towards Better Alignment of LLM-generated Data Wrangling Scripts and User Prompts",
                    "url": "https://consensus.app/papers/details/7d759f0b06f75f4a9543daba9dc6f122/?utm_source=claude_desktop",
                    "authors": "Jiajun Zhu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which number do you look at first to test what the colleague says?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-25",
            "claim": "Persistent unhelpful responses drive builders to give up: 17 of 26 participants abandoned ChatGPT in a complex web task, and unhelpful responses raised the likelihood of abandonment by a factor of 11",
            "grade": "moderate",
            "boundary": "One 2024 study with ChatGPT of that year",
            "role": "key",
            "sources": [
                {
                    "n": 28,
                    "title": "\"Should I Give Up Now?\" Investigating LLM Pitfalls in Software Engineering",
                    "url": "https://consensus.app/papers/details/dad08bb768795753ac27d8ee13ddb109/?utm_source=claude_desktop",
                    "authors": "Jiessie Tie et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-26",
            "claim": "When the AI is stuck, re-prompting until it works will get there",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: repeated prompts often restate an earlier intent, regeneration is experienced as rolling the dice, unhelpful responses drive abandonment, and models degrade when they extend their own code. 2024 to 2026",
            "role": "distractor",
            "sources": [
                {
                    "n": 1,
                    "title": "Building Software by Rolling the Dice: A Qualitative Study of Vibe Coding",
                    "url": "https://consensus.app/papers/details/aad4dd3f2067533d93212a1f064e7f86/?utm_source=claude_desktop",
                    "authors": "Yi-Hung Chou et al.",
                    "year": 2025
                },
                {
                    "n": 28,
                    "title": "\"Should I Give Up Now?\" Investigating LLM Pitfalls in Software Engineering",
                    "url": "https://consensus.app/papers/details/dad08bb768795753ac27d8ee13ddb109/?utm_source=claude_desktop",
                    "authors": "Jiessie Tie et al.",
                    "year": 2024
                },
                {
                    "n": 14,
                    "title": "ViBench: A Benchmark on Vibe Coding",
                    "url": "https://consensus.app/papers/details/4a04e957c78c590fa70438e5f521660f/?utm_source=claude_desktop",
                    "authors": "P. Zhong et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which number do you need most to compare the two models?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-90",
            "claim": "On small, well-specified exercises, a person who rewords the request or gives feedback recovers most first-attempt failures: Copilot solved about half of 166 CS1 problems first time and 60 percent of the rest after natural-language changes, and ChatGPT went from 75.5 to 97.3 percent of 184 bioinformatics exercises within seven attempts",
            "grade": "moderate",
            "boundary": "Codex-based Copilot in 2022 and ChatGPT in 2023, with the researchers, not novices, writing the feedback. Bounds the folklore `-26`: the gain holds for small exercises, not for whole apps or complex web tasks (`-25`)",
            "role": "key",
            "sources": [
                {
                    "n": 112,
                    "title": "Conversing with Copilot: Exploring Prompt Engineering for Solving CS1 Problems Using Natural Language",
                    "url": "https://consensus.app/papers/details/bf41633b79075a9db98028d97f152bde/?utm_source=claude_desktop",
                    "authors": "Paul Denny et al.",
                    "year": 2022
                },
                {
                    "n": 113,
                    "title": "Evaluating a large language model's ability to solve programming exercises from an introductory bioinformatics course",
                    "url": "https://consensus.app/papers/details/7d25030ee65d5c30b0bc1ea0db068f2a/?utm_source=claude_desktop",
                    "authors": "Stephen R. Piccolo et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which number is the best warning that a person is about to give up?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-25",
            "claim": "Persistent unhelpful responses drive builders to give up: 17 of 26 participants abandoned ChatGPT in a complex web task, and unhelpful responses raised the likelihood of abandonment by a factor of 11",
            "grade": "moderate",
            "boundary": "One 2024 study with ChatGPT of that year",
            "role": "key",
            "sources": [
                {
                    "n": 28,
                    "title": "\"Should I Give Up Now?\" Investigating LLM Pitfalls in Software Engineering",
                    "url": "https://consensus.app/papers/details/dad08bb768795753ac27d8ee13ddb109/?utm_source=claude_desktop",
                    "authors": "Jiessie Tie et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which number tests the conclusion of the teacher about these programs?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-45",
            "claim": "Novices given an AI assistant often hand it the whole task and rarely verify the solution it returns",
            "grade": "moderate",
            "boundary": "15 CS1 students with ChatGPT in 2024, about a third of cases pasting the full task, and a 2025 Replit think-aloud study of students",
            "role": "key",
            "sources": [
                {
                    "n": 42,
                    "title": "Student-AI Interaction: A Case Study of CS1 students",
                    "url": "https://consensus.app/papers/details/e7b25fb23829583f8e6f717bfaac3a1d/?utm_source=claude_desktop",
                    "authors": "Matin Amoozadeh et al.",
                    "year": 2024
                },
                {
                    "n": 6,
                    "title": "Exploring Student-AI Interactions in Vibe Coding",
                    "url": "https://consensus.app/papers/details/1a7812dc8619577b979db9a616691042/?utm_source=claude_desktop",
                    "authors": "Francis Geng et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which number tests this statement of the manager about the ten apps?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-65",
            "claim": "A complete app generated by a coding agent often does not run on another machine: 68.3 percent of artifacts ran out of the box in a clean environment, and half of the failures were missing dependencies and configuration rather than faulty code",
            "grade": "moderate",
            "boundary": "One 2026 study of 300 artifacts from three coding agents across Python, JavaScript and Java. Java ran at 44 percent",
            "role": "key",
            "sources": [
                {
                    "n": 53,
                    "title": "AI-Generated Code Is Not Reproducible (Yet): An Empirical Study of Execution Reliability in LLM-Based Coding Agents",
                    "url": "https://consensus.app/papers/details/30bf2827d99a51dcbc57c6a952d5047d/?utm_source=claude_desktop",
                    "authors": "Bhanu Prakash Vangala et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which objection shows that the two tests do not support the statement of the colleague?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-80",
            "claim": "Deployment configuration is a weak step in going live: six LLMs produced deployable infrastructure templates on the first attempt 20.8 to 30.2 percent of the time, and seven models later resolved 52.9 to 75 percent of deployment tasks, with service readiness the largest failure stage",
            "grade": "moderate",
            "boundary": "DPIaC-Eval with 153 cloud scenarios in 2025, and FDE-Bench with 136 Docker, Compose and Kubernetes tasks in 2026. The security compliance rate of the templates belongs to `security`",
            "role": "key",
            "sources": [
                {
                    "n": 92,
                    "title": "Deployability-Centric Infrastructure-as-Code Generation: Fail, Learn, Refine, and Succeed through LLM-Empowered DevOps Simulation",
                    "url": "https://consensus.app/papers/details/b0dd04e49da75fdb861abeba5284538f/?utm_source=claude_desktop",
                    "authors": "Tianyi Zhang et al.",
                    "year": 2025
                },
                {
                    "n": 93,
                    "title": "FDE-Bench: Evaluating LLM Agents for Deployment Environment Configuration",
                    "url": "https://consensus.app/papers/details/09e6de89ed9e59b0a7e878ffe53c62f0/?utm_source=claude_desktop",
                    "authors": "Wei-Hang Ding et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which objection to the talk fits what vibe coders usually report about their own work?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-08",
            "claim": "Vibe coders themselves mostly judge the result fast but flawed: motivated by speed, they report reliability and maintainability concerns about what they built",
            "grade": "moderate",
            "boundary": "Practitioner accounts from 2025 in a grey literature review, and a multivocal review of 47 sources to October 2025. Self-report, not measurement",
            "role": "key",
            "sources": [
                {
                    "n": 3,
                    "title": "Vibe Coding in Practice: Motivations, Challenges, and a Future Outlook – a Grey Literature Review",
                    "url": "https://consensus.app/papers/details/25d1309b513b50aa90096f0d39d217ed/?utm_source=claude_desktop",
                    "authors": "Ahmed Fawzy et al.",
                    "year": 2025
                },
                {
                    "n": 12,
                    "title": "Vibe Coding in Software Development: A Multivocal Literature Review",
                    "url": "https://consensus.app/papers/details/772ef77321155db0a9f76a22319e4ac5/?utm_source=claude_desktop",
                    "authors": "Shahbaz Siddeeq et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which observation answers the question of the owner with yes?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-44",
            "claim": "Agents asked to build a website tend to generate the frontend only, and fancy visual effects mask missing data processing and storage",
            "grade": "moderate",
            "boundary": "FullStack-Bench with frontend, backend and database tests, 2026, and six app builder platforms in 2026. Models of 2026",
            "role": "key",
            "sources": [
                {
                    "n": 41,
                    "title": "FullStack-Agent: Enhancing Agentic Full-Stack Web Coding via Development-Oriented Testing and Repository Back-Translation",
                    "url": "https://consensus.app/papers/details/2e87a7752c1d51e4945b0707cb6b8b31/?utm_source=claude_desktop",
                    "authors": "Zi-Mu Lu et al.",
                    "year": 2026
                },
                {
                    "n": 11,
                    "title": "SWE-WebDevBench: Evaluating Coding Agent Application Platforms as Virtual Software Agencies",
                    "url": "https://consensus.app/papers/details/35cdab80e1cc59319da599551403d2d2/?utm_source=claude_desktop",
                    "authors": "Siddhant Saxena et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which of the two authors do you expect to give the higher rating?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-53",
            "claim": "People who code with AI mostly check its output by running it: automated tests and review by another person are rare, and confidence in the check tracks confidence in the tool and in oneself, not the strategy used",
            "grade": "moderate",
            "boundary": "527 accounts from a 2025 survey of researchers who write code, with a 2025 grey literature review of skipped testing. Tools of 2025, models not named",
            "role": "key",
            "sources": [
                {
                    "n": 51,
                    "title": "How Researchers Use and Verify AI Coding Assistants: Tasks and Validation Practices in Scientific Programming",
                    "url": "https://consensus.app/papers/details/569a14b1a80d5226a37d0c6b4770abb9/?utm_source=claude_desktop",
                    "authors": "Gabrielle O'Brien et al.",
                    "year": 2026
                },
                {
                    "n": 3,
                    "title": "Vibe Coding in Practice: Motivations, Challenges, and a Future Outlook – a Grey Literature Review",
                    "url": "https://consensus.app/papers/details/25d1309b513b50aa90096f0d39d217ed/?utm_source=claude_desktop",
                    "authors": "Ahmed Fawzy et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which of the two models do you try first, and for which reason?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-14",
            "claim": "Self-testing during generation predicts whether a generated application works, with a Pearson correlation of 0.72 against end-to-end accuracy",
            "grade": "moderate",
            "boundary": "Vibe Code Bench, 16 frontier models of 2026. Correlational. RepoZero independently names self-verification through generated tests as the critical direction",
            "role": "key",
            "sources": [
                {
                    "n": 13,
                    "title": "Vibe Code Bench: Evaluating AI Models on End-to-End Web Application Development",
                    "url": "https://consensus.app/papers/details/3a5167cbba275188ab1f07f6421ce910/?utm_source=claude_desktop",
                    "authors": "H. Tran et al.",
                    "year": 2026
                },
                {
                    "n": 26,
                    "title": "RepoZero: Can LLMs Generate a Code Repository from Scratch?",
                    "url": "https://consensus.app/papers/details/17c1d5bf96785e89b4df9fbdc74da0e1/?utm_source=claude_desktop",
                    "authors": "Zhao-Xi Zhang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which of your four questions most likely gets the answer \"no\"?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-06",
            "claim": "Vibe coders mostly verify by running the app: quality assurance is often skipped, outputs are kept unmodified, or checks are delegated back to the AI, and builders rarely analyze or edit the code",
            "grade": "moderate",
            "boundary": "A 2025 grey literature review of 101 practitioner sources, a 2025 Replit think-aloud study with students, and a 2025 hackathon observing limited engagement with engineering practice. Models not named",
            "role": "key",
            "sources": [
                {
                    "n": 3,
                    "title": "Vibe Coding in Practice: Motivations, Challenges, and a Future Outlook – a Grey Literature Review",
                    "url": "https://consensus.app/papers/details/25d1309b513b50aa90096f0d39d217ed/?utm_source=claude_desktop",
                    "authors": "Ahmed Fawzy et al.",
                    "year": 2025
                },
                {
                    "n": 6,
                    "title": "Exploring Student-AI Interactions in Vibe Coding",
                    "url": "https://consensus.app/papers/details/1a7812dc8619577b979db9a616691042/?utm_source=claude_desktop",
                    "authors": "Francis Geng et al.",
                    "year": 2025
                },
                {
                    "n": 8,
                    "title": "\"Can you feel the vibes?\": An exploration of novice programmer engagement with vibe coding",
                    "url": "https://consensus.app/papers/details/baba1c37f6d85104ab0638e53b81e480/?utm_source=claude_desktop",
                    "authors": "Kiev Gama et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which opinion about the two jobs do the results of these three teams speak against?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-29",
            "claim": "Human-led instruction beats AI-led instruction in vibe coding: AI-provided instructions often collapsed performance, and hybrids did best when humans gave the instructions and the AI evaluated",
            "grade": "moderate",
            "boundary": "20 experiments with 737 participants, 2026. Models not named in the abstract",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "Why Human Guidance Matters in Collaborative Vibe Coding",
                    "url": "https://consensus.app/papers/details/f7c0f092b8285251879b219ac919dc8b/?utm_source=claude_desktop",
                    "authors": "Haoyu Hu et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-30",
            "claim": "An AI can direct a vibe coding build as well as a person can",
            "grade": "folklore",
            "boundary": "Searched for and contradicted by a 20-experiment controlled framework in 2026, where AI-led instruction often ended in performance collapse",
            "role": "distractor",
            "sources": [
                {
                    "n": 10,
                    "title": "Why Human Guidance Matters in Collaborative Vibe Coding",
                    "url": "https://consensus.app/papers/details/f7c0f092b8285251879b219ac919dc8b/?utm_source=claude_desktop",
                    "authors": "Haoyu Hu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which other explanation also produces this pattern?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-47",
            "claim": "Students building a frontend through an LLM alone were more likely to end with runnable code when their queries asked it to fix errors, regardless of prior knowledge",
            "grade": "moderate",
            "boundary": "One 2025 study of students restricted to LLM-written code on a frontend framework. Models not compared. One study only",
            "role": "key",
            "sources": [
                {
                    "n": 36,
                    "title": "Impact of Developer Queries on the Effectiveness of Conversational Large Language Models in Programming",
                    "url": "https://consensus.app/papers/details/73ef308660bf5299b35e8f60b746b5fe/?utm_source=claude_desktop",
                    "authors": "Viktor Taneski et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which other explanation does this test leave open?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-83",
            "claim": "Error help shaped like an expert's explanation speeds novice repair where a stock LLM explanation does not: handwritten expert explanations beat GPT-4 in 2024, and GPT-4o tuned to the expert style beat baseline GPT-4o in 2025, although students preferred the baseline",
            "grade": "moderate",
            "boundary": "Two within-subjects studies of CS1 students on six debugging tasks each, 106 students with GPT-4 in 2024 and 80 with GPT-4o in 2025. The task itself affected reruns and failures more than the message style did. Extends `-27`. Learning effects of error feedback belong to `ai_workflow`",
            "role": "key",
            "sources": [
                {
                    "n": 30,
                    "title": "Not the Silver Bullet: LLM-enhanced Programming Error Messages are Ineffective in Practice",
                    "url": "https://consensus.app/papers/details/f11d7917f8695359b5b87557d5ca6427/?utm_source=claude_desktop",
                    "authors": "Eddie Antonio Santos et al.",
                    "year": 2024
                },
                {
                    "n": 100,
                    "title": "It's Dangerous to Prompt Alone! Exploring How Fine-Tuning GPT-4o Affects Novices' Programming Error Resolution",
                    "url": "https://consensus.app/papers/details/e972272ad3ff5c2098fd863c3e68f904/?utm_source=claude_desktop",
                    "authors": "Eddie Antonio Santos et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which output do you ask for to find where the calculation goes wrong?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-71",
            "claim": "Breaking AI-generated data analysis into visible steps helps people check it: step-wise or phase-wise decomposition, helper columns and visual traces of the code made errors easier to find than a chat reply with raw code",
            "grade": "moderate",
            "boundary": "Four small within-subjects studies from 2023 to 2025 (n=18, 24, 12 and 18) with code generators of those years, and a 2025 survey in which step formatting helped business users only partly (`-21`). Research prototypes, not commercial builders",
            "role": "key",
            "sources": [
                {
                    "n": 66,
                    "title": "Improving Steering and Verification in AI-Assisted Data Analysis with Interactive Task Decomposition",
                    "url": "https://consensus.app/papers/details/ed5b7a945b105795b4c5f28b4cac8954/?utm_source=claude_desktop",
                    "authors": "Majeed Kazemitabaar et al.",
                    "year": 2024
                },
                {
                    "n": 67,
                    "title": "COLDECO: An End User Spreadsheet Inspection Tool for AI-Generated Code",
                    "url": "https://consensus.app/papers/details/39f013a87a9b59eda24327d499698d32/?utm_source=claude_desktop",
                    "authors": "Kasra Ferdowsi et al.",
                    "year": 2023
                },
                {
                    "n": 68,
                    "title": "WaitGPT: Monitoring and Steering Conversational LLM Agent in Data Analysis with On-the-Fly Code Visualization",
                    "url": "https://consensus.app/papers/details/643565c558af5c2b9faac3494983c313/?utm_source=claude_desktop",
                    "authors": "Liwenhan Xie et al.",
                    "year": 2024
                },
                {
                    "n": 69,
                    "title": "ViseGPT: Towards Better Alignment of LLM-generated Data Wrangling Scripts and User Prompts",
                    "url": "https://consensus.app/papers/details/7d759f0b06f75f4a9543daba9dc6f122/?utm_source=claude_desktop",
                    "authors": "Jiajun Zhu et al.",
                    "year": 2025
                },
                {
                    "n": 20,
                    "title": "Non-programmers Assessing AI-Generated Code: A Case Study of Business Users Analyzing Data",
                    "url": "https://consensus.app/papers/details/c6df620bacce5373b04ae98724bee5df/?utm_source=claude_desktop",
                    "authors": "Yuvraj Virk et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which panel fits the checks that these analysts most likely do outside the tool?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-72",
            "claim": "People checking an AI-generated data analysis check the data as much as the code: they compare results with values they already know and inspect intermediate tables, and experienced analysts plan their checks systematically",
            "grade": "moderate",
            "boundary": "A 2024 qualitative study of 22 analysts with Code Interpreter output of 2023, and a 2024 formative study of 8 users of ChatGPT data analysis. Small qualitative samples",
            "role": "key",
            "sources": [
                {
                    "n": 70,
                    "title": "How Do Analysts Understand and Verify AI-Assisted Data Analyses?",
                    "url": "https://consensus.app/papers/details/f3df739ec09057f58dd79464de7dd8df/?utm_source=claude_desktop",
                    "authors": "Ken Gu et al.",
                    "year": 2023
                },
                {
                    "n": 68,
                    "title": "WaitGPT: Monitoring and Steering Conversational LLM Agent in Data Analysis with On-the-Fly Code Visualization",
                    "url": "https://consensus.app/papers/details/643565c558af5c2b9faac3494983c313/?utm_source=claude_desktop",
                    "authors": "Liwenhan Xie et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which part do you read to look for the usual weak points of agent-built projects?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-37",
            "claim": "Generated projects pass basic functionality and fail on system design, the data layer and resource management",
            "grade": "moderate",
            "boundary": "ProjDevBench with six agents in 2026, and the 2026 backend constraint study naming data-layer defects the leading root cause",
            "role": "key",
            "sources": [
                {
                    "n": 24,
                    "title": "ProjDevBench: Benchmarking AI Coding Agents on End-to-End Project Development",
                    "url": "https://consensus.app/papers/details/fdc535bca5e45ff0bb25077c6bf6aaf9/?utm_source=claude_desktop",
                    "authors": "Peng-Rui Lu et al.",
                    "year": 2026
                },
                {
                    "n": 25,
                    "title": "Constraint Decay: The Fragility of LLM Agents in Backend Code Generation",
                    "url": "https://consensus.app/papers/details/3fc44ce403e255d69c38aba9dd9aee20/?utm_source=claude_desktop",
                    "authors": "Francesco Dente et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which part of the app work do you give to the educator?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-10",
            "claim": "Non-technical users can build high-fidelity throw-away prototypes by vibe coding, but deployment and long-term maintenance stay dependent on technical expertise",
            "grade": "moderate",
            "boundary": "A 2026 survey of 85 users with 39 interviews, a 2025 hackathon, and a 2026 first-person account from a health educator. Cloud development environments of 2025 to 2026",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "From Throw-Away to Takeaway: How GenAI and Vibe Coding Accelerate Prototyping Across Technical Skill Levels",
                    "url": "https://consensus.app/papers/details/d61fd0859c28525f9aa4ebd266222457/?utm_source=claude_desktop",
                    "authors": "Charlotte Kobiella et al.",
                    "year": 2026
                },
                {
                    "n": 8,
                    "title": "\"Can you feel the vibes?\": An exploration of novice programmer engagement with vibe coding",
                    "url": "https://consensus.app/papers/details/baba1c37f6d85104ab0638e53b81e480/?utm_source=claude_desktop",
                    "authors": "Kiev Gama et al.",
                    "year": 2025
                },
                {
                    "n": 23,
                    "title": "When end users can build: AI-assisted application development and the new accountability gap in digital health",
                    "url": "https://consensus.app/papers/details/34f30ad83a065b71be43d16148760387/?utm_source=claude_desktop",
                    "authors": "Bo Xie",
                    "year": 2026
                }
            ]
        },
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-66",
            "claim": "An AI app builder takes a non-technical user from an idea to a deployed product that the user maintains",
            "grade": "folklore",
            "boundary": "Searched for and contradicted, Prototype to Production: builders market creation for everyone, yet in 2025 and 2026 non-technical users stalled at deployment and upkeep, product teams kept vibe coding to prototypes, and novices' task completion fell as tasks moved past onboarding",
            "role": "distractor",
            "sources": [
                {
                    "n": 17,
                    "title": "From Throw-Away to Takeaway: How GenAI and Vibe Coding Accelerate Prototyping Across Technical Skill Levels",
                    "url": "https://consensus.app/papers/details/d61fd0859c28525f9aa4ebd266222457/?utm_source=claude_desktop",
                    "authors": "Charlotte Kobiella et al.",
                    "year": 2026
                },
                {
                    "n": 44,
                    "title": "Vibe Coding in Product Teams: Reconfiguring AI-Assisted Workflows, Prototyping, and Collaboration",
                    "url": "https://consensus.app/papers/details/6d214776eb2f5e12bfb853b2c1a5a47f/?utm_source=claude_desktop",
                    "authors": "Jie Li et al.",
                    "year": 2025
                },
                {
                    "n": 55,
                    "title": "Do Novices Struggle with AI Web Design? An Eye-Tracking Study of Full-Site Generation Tools",
                    "url": "https://consensus.app/papers/details/7bdd47ea170452fb9f9b0aea96a4c304/?utm_source=claude_desktop",
                    "authors": "Chen Chu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which part of the daily requests tells you most about the cash forecasts?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-99",
            "claim": "Agents that build a whole spreadsheet model from a request fall short of professional modeling standards, and the result degrades once the model chains more than a few calculations",
            "grade": "moderate",
            "boundary": "WorkstreamBench, 18 agents on end-to-end finance spreadsheet tasks in 2026. A 2026 study of GPT models on small problem statements and the Wall task, with inconsistent models. A 2025 evaluation of ChatGPT on spreadsheet modeling assessments",
            "role": "key",
            "sources": [
                {
                    "n": 132,
                    "title": "WorkstreamBench: Evaluating LLM Agents on End-to-End Spreadsheet Tasks in Finance",
                    "url": "https://consensus.app/papers/details/c0a114b7f03d56bc97bfba4301dcfe6c/?utm_source=claude_desktop",
                    "authors": "Thomson Yen et al.",
                    "year": 2026
                },
                {
                    "n": 133,
                    "title": "Spreadsheet Modeling Experiments Using GPTs on Small Problem Statements and the Wall Task",
                    "url": "https://consensus.app/papers/details/3ca4d7db45fc5f3191d9806e2c2ec8c3/?utm_source=claude_desktop",
                    "authors": "Thomas A. Grossman et al.",
                    "year": 2026
                },
                {
                    "n": 134,
                    "title": "ChatGPT's Performance Evaluation in Spreadsheets Modelling to Inform Assessments Redesign",
                    "url": "https://consensus.app/papers/details/bae47a646fab58f3bf31b1e0b4ddc9fa/?utm_source=claude_desktop",
                    "authors": "Michelle Cheong",
                    "year": 2025
                }
            ]
        }
    ],
    "Which part of the new backend do you inspect first?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-18",
            "claim": "As structural requirements accumulate, agent-built backends fail more: assertion pass rates fell 27.28 points on average from baseline to fully specified tasks, with data-layer defects the leading cause",
            "grade": "moderate",
            "boundary": "80 greenfield and 20 feature tasks across eight web frameworks, 2026. Mid-tier models did well on minimal frameworks such as Flask and worse on convention-heavy ones such as Django",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "Constraint Decay: The Fragility of LLM Agents in Backend Code Generation",
                    "url": "https://consensus.app/papers/details/3fc44ce403e255d69c38aba9dd9aee20/?utm_source=claude_desktop",
                    "authors": "Francesco Dente et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which pass rate do you expect for the backends with the company rules?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-18",
            "claim": "As structural requirements accumulate, agent-built backends fail more: assertion pass rates fell 27.28 points on average from baseline to fully specified tasks, with data-layer defects the leading cause",
            "grade": "moderate",
            "boundary": "80 greenfield and 20 feature tasks across eight web frameworks, 2026. Mid-tier models did well on minimal frameworks such as Flask and worse on convention-heavy ones such as Django",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "Constraint Decay: The Fragility of LLM Agents in Backend Code Generation",
                    "url": "https://consensus.app/papers/details/3fc44ce403e255d69c38aba9dd9aee20/?utm_source=claude_desktop",
                    "authors": "Francesco Dente et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which pattern do you expect when the survey compares the women with the men?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-70",
            "claim": "Generative AI has not evened out who does the technical building: in a large hackathon, women used it less than men for coding, prototyping and API integration, with minimal or reversed gaps for brainstorming and market research",
            "grade": "moderate",
            "boundary": "A 2025 quantitative study of one of the largest hackathons, and a 2024 survey of 2,692 Norwegian students in which men used chatbots more often and for more kinds of task. Models not named. Self-reported use, not build outcomes",
            "role": "key",
            "sources": [
                {
                    "n": 88,
                    "title": "Hey ChatGPT, are we winning yet? A gendered analysis of generative AI usage in hackathons",
                    "url": "https://consensus.app/papers/details/3c2482bb34185968858f020c813cc4b8/?utm_source=claude_desktop",
                    "authors": "A. Górska et al.",
                    "year": 2025
                },
                {
                    "n": 89,
                    "title": "Gender Differences in the Use of Generative Artificial Intelligence Chatbots in Higher Education: Characteristics and Consequences",
                    "url": "https://consensus.app/papers/details/f60d27efdef95f7a989f4513157f936a/?utm_source=claude_desktop",
                    "authors": "Anja Møgelvang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which pattern in the build logs do you use to select the four models?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-14",
            "claim": "Self-testing during generation predicts whether a generated application works, with a Pearson correlation of 0.72 against end-to-end accuracy",
            "grade": "moderate",
            "boundary": "Vibe Code Bench, 16 frontier models of 2026. Correlational. RepoZero independently names self-verification through generated tests as the critical direction",
            "role": "key",
            "sources": [
                {
                    "n": 13,
                    "title": "Vibe Code Bench: Evaluating AI Models on End-to-End Web Application Development",
                    "url": "https://consensus.app/papers/details/3a5167cbba275188ab1f07f6421ce910/?utm_source=claude_desktop",
                    "authors": "H. Tran et al.",
                    "year": 2026
                },
                {
                    "n": 26,
                    "title": "RepoZero: Can LLMs Generate a Code Repository from Scratch?",
                    "url": "https://consensus.app/papers/details/17c1d5bf96785e89b4df9fbdc74da0e1/?utm_source=claude_desktop",
                    "authors": "Zhao-Xi Zhang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which pattern in the log is a reason to reject the conclusion about the features?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-92",
            "claim": "Most prompting in a vibe coding session is repair, not new features: 61 percent of students' prompts on Replit were debugging requests, and in IDE chat sessions modification and debugging persisted across consecutive turns once the opening turns had framed the task",
            "grade": "moderate",
            "boundary": "19 students thinking aloud on Replit in 2025, and 11,579 Cursor and GitHub Copilot sessions from 2025 to 2026. Models not named",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "Exploring Student-AI Interactions in Vibe Coding",
                    "url": "https://consensus.app/papers/details/1a7812dc8619577b979db9a616691042/?utm_source=claude_desktop",
                    "authors": "Francis Geng et al.",
                    "year": 2025
                },
                {
                    "n": 47,
                    "title": "Programming by Chat: A Large-Scale Behavioral Analysis of 11,579 Real-World AI-Assisted IDE Sessions",
                    "url": "https://consensus.app/papers/details/be53f8f1a48755b5b6f553e577e118d1/?utm_source=claude_desktop",
                    "authors": "Ningzhi Tang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which piece of project knowledge is the new session most likely to lack?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-86",
            "claim": "As a project grows, builders manage the model's context on purpose: developers in real IDE chat sessions start new sessions to refresh context and keep plans in persistent files, and in one 108,000-line build agents lost coherence across sessions until project knowledge was written down",
            "grade": "moderate",
            "boundary": "11,579 Cursor and GitHub Copilot sessions from 899 developers, 2025 to 2026, and a 2026 experience report of 283 sessions over 70 days of part-time work by one developer. How to write the plan file belongs to `agent_specs`, and drift within one conversation belongs to `prompting`",
            "role": "key",
            "sources": [
                {
                    "n": 47,
                    "title": "Programming by Chat: A Large-Scale Behavioral Analysis of 11,579 Real-World AI-Assisted IDE Sessions",
                    "url": "https://consensus.app/papers/details/be53f8f1a48755b5b6f553e577e118d1/?utm_source=claude_desktop",
                    "authors": "Ningzhi Tang et al.",
                    "year": 2026
                },
                {
                    "n": 107,
                    "title": "Codified Context: Infrastructure for AI Agents in a Complex Codebase",
                    "url": "https://consensus.app/papers/details/a23f5ad94e6b5748bb792aaebb1ed38d/?utm_source=claude_desktop",
                    "authors": "Aristidis Vasilopoulos",
                    "year": 2026
                }
            ]
        }
    ],
    "Which plan fits this result best?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-41",
            "claim": "Building a working website from scratch failed most functional tests for the leading 2025 pairings: the best agent and model passed 27.8 percent of test cases, and Claude 3.7 Sonnet solved 25.1 percent of sequential project tasks first time",
            "grade": "moderate",
            "boundary": "WebGen-Bench with Bolt.diy on DeepSeek-R1, and Web-Bench with 50 projects of 20 tasks each, both 2025. `-13` holds the 2026 frontier rates",
            "role": "key",
            "sources": [
                {
                    "n": 37,
                    "title": "WebGen-Bench: Evaluating LLMs on Generating Interactive and Functional Websites from Scratch",
                    "url": "https://consensus.app/papers/details/a2fbf35f70a65cb78bda1d81b4a3498c/?utm_source=claude_desktop",
                    "authors": "Zi-Mu Lu et al.",
                    "year": 2025
                },
                {
                    "n": 38,
                    "title": "Web-Bench: A LLM Code Benchmark Based on Web Standards and Frameworks",
                    "url": "https://consensus.app/papers/details/6016510a9c6f5304905a328ba1cb296b/?utm_source=claude_desktop",
                    "authors": "Kai Xu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which plan for accessible pages fits the usual habits of such developers?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-102",
            "claim": "Developers without accessibility training rarely ask an AI coding assistant for accessible code, and they skip the manual steps it suggests, such as replacing placeholder alt text",
            "grade": "moderate",
            "boundary": "GitHub Copilot, a 2024 formative study of 16 developers and a 2025 controlled study of 20 novice developers, both by one research group. Gives a cause for `-77`",
            "role": "key",
            "sources": [
                {
                    "n": 141,
                    "title": "CodeA11y: Making AI Coding Assistants Useful for Accessible Web Development",
                    "url": "https://consensus.app/papers/details/ccb26af067a5538c95cdfd19ad53486b/?utm_source=claude_desktop",
                    "authors": "Peya Mowar et al.",
                    "year": 2025
                },
                {
                    "n": 142,
                    "title": "Tab to Autocomplete: The Effects of AI Coding Assistants on Web Accessibility",
                    "url": "https://consensus.app/papers/details/467810d5c6a95bc387a82a41568e0a0d/?utm_source=claude_desktop",
                    "authors": "Peya Mowar et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which plan for the 40 reports and the other 18 screens fits an agent of this type?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-76",
            "claim": "Handing the check of a generated web app to an AI testing agent is not yet reliable: every vision-language model tested performed poorly at finding the annotated bugs in 102 AI-generated web apps, and an agent tester's bug reports on 120 websites were 85 percent false positives",
            "grade": "moderate",
            "boundary": "A 2026 benchmark of 102 AI-generated web applications with mainstream vision-language models, and a 2025 agent-based tester on 120 human-built academic websites. The builder's delegation of a check stays here; model self-verification belongs to `llm_fundamentals`",
            "role": "key",
            "sources": [
                {
                    "n": 96,
                    "title": "Framework and Benchmark for Code-Driven Agentic Testing in Web Development",
                    "url": "https://consensus.app/papers/details/43612ac6201350cfbdea39449e14bb66/?utm_source=claude_desktop",
                    "authors": "Bin Hong et al.",
                    "year": 2026
                },
                {
                    "n": 97,
                    "title": "AI Agents for Web Testing: A Case Study in the Wild",
                    "url": "https://consensus.app/papers/details/aae8d27dd61558c68c27c05707f13ed2/?utm_source=claude_desktop",
                    "authors": "Naimeng Ye et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which plan for the edit of the prompt fits these students?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-87",
            "claim": "Beginners cannot reliably describe in words a program that they could write: 120 beginning coders struggled to write and edit working prompts for problems at their own skill level, and the most common failure of more than 900 CS1 students was leaving out key details",
            "grade": "moderate",
            "boundary": "A 2024 controlled study with a code model of 2023 on 48 problems, and a 2026 course with GPT-4o mini. Programming students, not non-programmers, whose vocabulary barrier is `-38`",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "How Beginning Programmers and Code LLMs (Mis)read Each Other",
                    "url": "https://consensus.app/papers/details/a9c70cabee965d588b487af42c2b6b65/?utm_source=claude_desktop",
                    "authors": "S. Nguyen et al.",
                    "year": 2024
                },
                {
                    "n": 108,
                    "title": "Understanding Student Perceptions, Mistakes, and Debugging Approaches when Solving Natural Language Programming Tasks",
                    "url": "https://consensus.app/papers/details/6dc5b18b8caf5840b21076403f948d05/?utm_source=claude_desktop",
                    "authors": "K. Riegel et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which plan for the forecast fits these numbers?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-95",
            "claim": "Of the two skills that predict vibe coding performance, programming knowledge outweighs writing: CS achievement correlated at r = .39 and writing skill at r = .29, with CS adding about twice the unique variance, and prompts written at a higher English proficiency gave more correct code with every model tested",
            "grade": "moderate",
            "boundary": "The preregistered 2026 study of 100 tertiary students behind `-04`, and a 2025 study that rewrote 164 HumanEval prompts at CEFR levels across several models. Extends `-04` with the order of the effects. `-69` holds prompts in other languages",
            "role": "key",
            "sources": [
                {
                    "n": 7,
                    "title": "Computer Science Achievement and Writing Skills Predict Vibe Coding Proficiency",
                    "url": "https://consensus.app/papers/details/3c7395bc45cc5874a8d2ce5eceeb2e5a/?utm_source=claude_desktop",
                    "authors": "S. Thorgeirsson et al.",
                    "year": 2026
                },
                {
                    "n": 121,
                    "title": "How Natural Language Proficiency Shapes Generative AI Code for Software Engineering Tasks",
                    "url": "https://consensus.app/papers/details/ca978ed32cf35966854d0fcff87a7e07/?utm_source=claude_desktop",
                    "authors": "Ruksit Rojpaisarnkit et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which plan for the next course rests only on what this result shows?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-84",
            "claim": "General AI familiarity does not predict success with LLM tools, but knowing how the models work does: knowledge of AI technology predicted prompt quality where overall AI literacy did not, and the students who best understood the models used them most deliberately and scored highest",
            "grade": "moderate",
            "boundary": "Three small studies: 45 students with ChatGPT on non-coding tasks in 2024, 36 non-major students analyzing data with an LLM in 2025, and a 2026 randomized pilot of 33 master's students in data analytics, a preprint. `prompting-134` holds prompt skill predicting output quality",
            "role": "key",
            "sources": [
                {
                    "n": 101,
                    "title": "AI literacy and its implications for prompt engineering strategies",
                    "url": "https://consensus.app/papers/details/84d3b4d4233e5e00b2a8e03421c0aa05/?utm_source=claude_desktop",
                    "authors": "Nils Knoth et al.",
                    "year": 2024
                },
                {
                    "n": 83,
                    "title": "Not Everyone Wins with LLMs: Behavioral Patterns and Pedagogical Implications in AI-assisted Data Analysis",
                    "url": "https://consensus.app/papers/details/8386ae7cd0745801b1ecb6acc597b559/?utm_source=claude_desktop",
                    "authors": "Qianou Ma et al.",
                    "year": 2025
                },
                {
                    "n": 102,
                    "title": "AI literacy over tool design: a mixed-methods study of scaffolded versus unrestricted generative AI in programming education",
                    "url": "https://consensus.app/papers/details/5c26b14c15525aa8bcba6563b40fa237/?utm_source=claude_desktop",
                    "authors": "Sepinoud Azimi",
                    "year": 2026
                }
            ]
        }
    ],
    "Which plan for the supply app do you recommend to the clinic?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-31",
            "claim": "Domain experts with little or no coding experience can build working single-purpose tools quickly: an omics analysis platform in under 10 minutes and four prompts, and a clinical inventory app meeting all eight requirements in about 13 hours",
            "grade": "moderate",
            "boundary": "2026 case reports written by the builders, one with Claude Code on Claude Sonnet 4.6. Self-evaluated, narrow scope, and silent on long-term upkeep",
            "role": "key",
            "sources": [
                {
                    "n": 29,
                    "title": "Vibe Coding Omics Data Analysis Applications",
                    "url": "https://consensus.app/papers/details/bb8adcea86e1510ebdfbd942c06debac/?utm_source=claude_desktop",
                    "authors": "Jesse G. Meyer",
                    "year": 2026
                },
                {
                    "n": 16,
                    "title": "AI‐assisted software development for brachytherapy seed inventory management",
                    "url": "https://consensus.app/papers/details/64e604ffba9b52889fbc25460edae9cc/?utm_source=claude_desktop",
                    "authors": "Tong-He Wang et al.",
                    "year": 2026
                },
                {
                    "n": 23,
                    "title": "When end users can build: AI-assisted application development and the new accountability gap in digital health",
                    "url": "https://consensus.app/papers/details/34f30ad83a065b71be43d16148760387/?utm_source=claude_desktop",
                    "authors": "Bo Xie",
                    "year": 2026
                }
            ]
        }
    ],
    "Which plan for the ten days do you recommend?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-10",
            "claim": "Non-technical users can build high-fidelity throw-away prototypes by vibe coding, but deployment and long-term maintenance stay dependent on technical expertise",
            "grade": "moderate",
            "boundary": "A 2026 survey of 85 users with 39 interviews, a 2025 hackathon, and a 2026 first-person account from a health educator. Cloud development environments of 2025 to 2026",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "From Throw-Away to Takeaway: How GenAI and Vibe Coding Accelerate Prototyping Across Technical Skill Levels",
                    "url": "https://consensus.app/papers/details/d61fd0859c28525f9aa4ebd266222457/?utm_source=claude_desktop",
                    "authors": "Charlotte Kobiella et al.",
                    "year": 2026
                },
                {
                    "n": 8,
                    "title": "\"Can you feel the vibes?\": An exploration of novice programmer engagement with vibe coding",
                    "url": "https://consensus.app/papers/details/baba1c37f6d85104ab0638e53b81e480/?utm_source=claude_desktop",
                    "authors": "Kiev Gama et al.",
                    "year": 2025
                },
                {
                    "n": 23,
                    "title": "When end users can build: AI-assisted application development and the new accountability gap in digital health",
                    "url": "https://consensus.app/papers/details/34f30ad83a065b71be43d16148760387/?utm_source=claude_desktop",
                    "authors": "Bo Xie",
                    "year": 2026
                }
            ]
        }
    ],
    "Which plan of the director goes further than the result of the hackathon supports?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-10",
            "claim": "Non-technical users can build high-fidelity throw-away prototypes by vibe coding, but deployment and long-term maintenance stay dependent on technical expertise",
            "grade": "moderate",
            "boundary": "A 2026 survey of 85 users with 39 interviews, a 2025 hackathon, and a 2026 first-person account from a health educator. Cloud development environments of 2025 to 2026",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "From Throw-Away to Takeaway: How GenAI and Vibe Coding Accelerate Prototyping Across Technical Skill Levels",
                    "url": "https://consensus.app/papers/details/d61fd0859c28525f9aa4ebd266222457/?utm_source=claude_desktop",
                    "authors": "Charlotte Kobiella et al.",
                    "year": 2026
                },
                {
                    "n": 8,
                    "title": "\"Can you feel the vibes?\": An exploration of novice programmer engagement with vibe coding",
                    "url": "https://consensus.app/papers/details/baba1c37f6d85104ab0638e53b81e480/?utm_source=claude_desktop",
                    "authors": "Kiev Gama et al.",
                    "year": 2025
                },
                {
                    "n": 23,
                    "title": "When end users can build: AI-assisted application development and the new accountability gap in digital health",
                    "url": "https://consensus.app/papers/details/34f30ad83a065b71be43d16148760387/?utm_source=claude_desktop",
                    "authors": "Bo Xie",
                    "year": 2026
                }
            ]
        }
    ],
    "Which possibility breaks the step from the study result to this plan?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-22",
            "claim": "Beginning programmers understood what LLM-generated code does in only 32.5 percent of task instances, with automation bias among the causes",
            "grade": "moderate",
            "boundary": "32 CS1 students on 160 task instances, 2025. Comprehension of one's own AI-assisted code belongs to `ai_workflow`; this is comprehension of code the builder did not write",
            "role": "key",
            "sources": [
                {
                    "n": 18,
                    "title": "``I Would Have Written My Code Differently': Beginners Struggle to Understand LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/5a84eb0eab1c5a3baf17cc92adcae33b/?utm_source=claude_desktop",
                    "authors": "Yangtian Zi et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which possible cause do the three attempts leave untouched?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-15",
            "claim": "Errors compound when a model extends code it generated itself: seven of nine models degraded in the Vibe-on-Vibe setting, with complete failure rates rising sharply",
            "grade": "moderate",
            "boundary": "ViBench, nine models including Claude Opus 4.6 and GPT-5.2, 105 artifacts, 2026",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "ViBench: A Benchmark on Vibe Coding",
                    "url": "https://consensus.app/papers/details/4a04e957c78c590fa70438e5f521660f/?utm_source=claude_desktop",
                    "authors": "P. Zhong et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which preparation fits what you expect from this group tomorrow?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-50",
            "claim": "Builders who let the AI write freely produce code that works as well as scaffolded builders' code, but most of them cannot maintain it without the AI: 77 percent failed a maintenance task during an AI blackout, against 39 percent with an explanation gate",
            "grade": "moderate",
            "boundary": "A 2026 between-subjects experiment with 78 AI-native learners, Cursor on Claude 3.5 Sonnet, with a 2026 mixed-methods study finding non-technical users blocked at maintenance. Short tasks, not months of upkeep",
            "role": "key",
            "sources": [
                {
                    "n": 33,
                    "title": "Mitigating \"Epistemic Debt\" in Generative AI-Scaffolded Novice Programming using Metacognitive Scripts",
                    "url": "https://consensus.app/papers/details/cf176f7b162851d890159c644d769a47/?utm_source=claude_desktop",
                    "authors": "Sreecharan Sankaranarayanan",
                    "year": 2026
                },
                {
                    "n": 17,
                    "title": "From Throw-Away to Takeaway: How GenAI and Vibe Coding Accelerate Prototyping Across Technical Skill Levels",
                    "url": "https://consensus.app/papers/details/d61fd0859c28525f9aa4ebd266222457/?utm_source=claude_desktop",
                    "authors": "Charlotte Kobiella et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which project fits this report best as a first trial for the nurse?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-31",
            "claim": "Domain experts with little or no coding experience can build working single-purpose tools quickly: an omics analysis platform in under 10 minutes and four prompts, and a clinical inventory app meeting all eight requirements in about 13 hours",
            "grade": "moderate",
            "boundary": "2026 case reports written by the builders, one with Claude Code on Claude Sonnet 4.6. Self-evaluated, narrow scope, and silent on long-term upkeep",
            "role": "key",
            "sources": [
                {
                    "n": 29,
                    "title": "Vibe Coding Omics Data Analysis Applications",
                    "url": "https://consensus.app/papers/details/bb8adcea86e1510ebdfbd942c06debac/?utm_source=claude_desktop",
                    "authors": "Jesse G. Meyer",
                    "year": 2026
                },
                {
                    "n": 16,
                    "title": "AI‐assisted software development for brachytherapy seed inventory management",
                    "url": "https://consensus.app/papers/details/64e604ffba9b52889fbc25460edae9cc/?utm_source=claude_desktop",
                    "authors": "Tong-He Wang et al.",
                    "year": 2026
                },
                {
                    "n": 23,
                    "title": "When end users can build: AI-assisted application development and the new accountability gap in digital health",
                    "url": "https://consensus.app/papers/details/34f30ad83a065b71be43d16148760387/?utm_source=claude_desktop",
                    "authors": "Bo Xie",
                    "year": 2026
                }
            ]
        }
    ],
    "Which prompt fault does the teacher most likely choose for the lesson?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-87",
            "claim": "Beginners cannot reliably describe in words a program that they could write: 120 beginning coders struggled to write and edit working prompts for problems at their own skill level, and the most common failure of more than 900 CS1 students was leaving out key details",
            "grade": "moderate",
            "boundary": "A 2024 controlled study with a code model of 2023 on 48 problems, and a 2026 course with GPT-4o mini. Programming students, not non-programmers, whose vocabulary barrier is `-38`",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "How Beginning Programmers and Code LLMs (Mis)read Each Other",
                    "url": "https://consensus.app/papers/details/a9c70cabee965d588b487af42c2b6b65/?utm_source=claude_desktop",
                    "authors": "S. Nguyen et al.",
                    "year": 2024
                },
                {
                    "n": 108,
                    "title": "Understanding Student Perceptions, Mistakes, and Debugging Approaches when Solving Natural Language Programming Tasks",
                    "url": "https://consensus.app/papers/details/6dc5b18b8caf5840b21076403f948d05/?utm_source=claude_desktop",
                    "authors": "K. Riegel et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which prompts do you count in both logs to test this conclusion?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-07",
            "claim": "Much of a vibe coding session is waiting and repetition: builders spent over 20 percent of session time waiting for the model, and for some participants nearly 40 percent of prompts repeated an earlier intent",
            "grade": "moderate",
            "boundary": "One 2025 grounded-theory study of 7 live-streamed sessions and 254 prompts. Small sample, and the tools are those streamers chose in 2025",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Building Software by Rolling the Dice: A Qualitative Study of Vibe Coding",
                    "url": "https://consensus.app/papers/details/aad4dd3f2067533d93212a1f064e7f86/?utm_source=claude_desktop",
                    "authors": "Yi-Hung Chou et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which property of request B explains its lower pass rate best?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-18",
            "claim": "As structural requirements accumulate, agent-built backends fail more: assertion pass rates fell 27.28 points on average from baseline to fully specified tasks, with data-layer defects the leading cause",
            "grade": "moderate",
            "boundary": "80 greenfield and 20 feature tasks across eight web frameworks, 2026. Mid-tier models did well on minimal frameworks such as Flask and worse on convention-heavy ones such as Django",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "Constraint Decay: The Fragility of LLM Agents in Backend Code Generation",
                    "url": "https://consensus.app/papers/details/3fc44ce403e255d69c38aba9dd9aee20/?utm_source=claude_desktop",
                    "authors": "Francesco Dente et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which question about the plan of the teacher does this trial leave open?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-83",
            "claim": "Error help shaped like an expert's explanation speeds novice repair where a stock LLM explanation does not: handwritten expert explanations beat GPT-4 in 2024, and GPT-4o tuned to the expert style beat baseline GPT-4o in 2025, although students preferred the baseline",
            "grade": "moderate",
            "boundary": "Two within-subjects studies of CS1 students on six debugging tasks each, 106 students with GPT-4 in 2024 and 80 with GPT-4o in 2025. The task itself affected reruns and failures more than the message style did. Extends `-27`. Learning effects of error feedback belong to `ai_workflow`",
            "role": "key",
            "sources": [
                {
                    "n": 30,
                    "title": "Not the Silver Bullet: LLM-enhanced Programming Error Messages are Ineffective in Practice",
                    "url": "https://consensus.app/papers/details/f11d7917f8695359b5b87557d5ca6427/?utm_source=claude_desktop",
                    "authors": "Eddie Antonio Santos et al.",
                    "year": 2024
                },
                {
                    "n": 100,
                    "title": "It's Dangerous to Prompt Alone! Exploring How Fine-Tuning GPT-4o Affects Novices' Programming Error Resolution",
                    "url": "https://consensus.app/papers/details/e972272ad3ff5c2098fd863c3e68f904/?utm_source=claude_desktop",
                    "authors": "Eddie Antonio Santos et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which question to the two colleagues shows this difference best?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-01",
            "claim": "Vibe coding is a spectrum of practice, not one practice: some builders rely on the AI almost entirely without inspecting code, while others read and adapt what it generates",
            "grade": "moderate",
            "boundary": "Three qualitative studies of 2025 sessions, videos, interviews and forum posts. The models behind the tools are not named in the abstracts",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Building Software by Rolling the Dice: A Qualitative Study of Vibe Coding",
                    "url": "https://consensus.app/papers/details/aad4dd3f2067533d93212a1f064e7f86/?utm_source=claude_desktop",
                    "authors": "Yi-Hung Chou et al.",
                    "year": 2025
                },
                {
                    "n": 2,
                    "title": "Vibe coding: programming through conversation with artificial intelligence",
                    "url": "https://consensus.app/papers/details/cfcc0e2049045418a3d16e9ae06a7317/?utm_source=claude_desktop",
                    "authors": "Advait Sarkar et al.",
                    "year": 2025
                },
                {
                    "n": 9,
                    "title": "Good Vibrations? A Qualitative Study of Co-Creation, Communication, Flow, and Trust in Vibe Coding",
                    "url": "https://consensus.app/papers/details/7e2e4a87462858b8827307f23b5cddf1/?utm_source=claude_desktop",
                    "authors": "V. Pimenova et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which question to the user fits the most likely cause of the wrong programs?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-38",
            "claim": "People who cannot program hit a communication barrier when they prompt a code model: they lack the shared vocabulary and technical understanding to say what they want in terms the model can act on",
            "grade": "moderate",
            "boundary": "A 2024 controlled study of 67 non-programmers, and a 2024 user study of 10 low-code customers editing an app through GPT-4 Turbo. Pre-agent chat tools",
            "role": "key",
            "sources": [
                {
                    "n": 34,
                    "title": "Non-Expert Programmers in the Generative AI Future",
                    "url": "https://consensus.app/papers/details/5d9016b037295600a2df9a2e8f1d297f/?utm_source=claude_desktop",
                    "authors": "Molly Q. Feldman et al.",
                    "year": 2024
                },
                {
                    "n": 43,
                    "title": "Supporting the Development of Oracle APEX Low-Code Applications with Large Language Models",
                    "url": "https://consensus.app/papers/details/65e21a1eaeaf500fa5265fdedb772f83/?utm_source=claude_desktop",
                    "authors": "Simon Cornelius Gorissen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which quiz question fits this purpose best?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-84",
            "claim": "General AI familiarity does not predict success with LLM tools, but knowing how the models work does: knowledge of AI technology predicted prompt quality where overall AI literacy did not, and the students who best understood the models used them most deliberately and scored highest",
            "grade": "moderate",
            "boundary": "Three small studies: 45 students with ChatGPT on non-coding tasks in 2024, 36 non-major students analyzing data with an LLM in 2025, and a 2026 randomized pilot of 33 master's students in data analytics, a preprint. `prompting-134` holds prompt skill predicting output quality",
            "role": "key",
            "sources": [
                {
                    "n": 101,
                    "title": "AI literacy and its implications for prompt engineering strategies",
                    "url": "https://consensus.app/papers/details/84d3b4d4233e5e00b2a8e03421c0aa05/?utm_source=claude_desktop",
                    "authors": "Nils Knoth et al.",
                    "year": 2024
                },
                {
                    "n": 83,
                    "title": "Not Everyone Wins with LLMs: Behavioral Patterns and Pedagogical Implications in AI-assisted Data Analysis",
                    "url": "https://consensus.app/papers/details/8386ae7cd0745801b1ecb6acc597b559/?utm_source=claude_desktop",
                    "authors": "Qianou Ma et al.",
                    "year": 2025
                },
                {
                    "n": 102,
                    "title": "AI literacy over tool design: a mixed-methods study of scaffolded versus unrestricted generative AI in programming education",
                    "url": "https://consensus.app/papers/details/5c26b14c15525aa8bcba6563b40fa237/?utm_source=claude_desktop",
                    "authors": "Sepinoud Azimi",
                    "year": 2026
                }
            ]
        }
    ],
    "Which reason do you expect more often from the novices than from the non-developers?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-03",
            "claim": "What draws people to vibe coding differs by experience: non-developers come for accessibility, novices for learning and experimentation, and professionals use it most in work contexts",
            "grade": "moderate",
            "boundary": "The same 2026 survey as `-02`, with a 2025 grey literature review of 518 first-hand accounts naming speed and accessibility as the main motives",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "From Prompting to Verification: How Experience Shapes Vibe Coding Practices",
                    "url": "https://consensus.app/papers/details/1944aa7fef815a65a0fd1ae510ba7d84/?utm_source=claude_desktop",
                    "authors": "Ahmed Fawzy et al.",
                    "year": 2026
                },
                {
                    "n": 3,
                    "title": "Vibe Coding in Practice: Motivations, Challenges, and a Future Outlook – a Grey Literature Review",
                    "url": "https://consensus.app/papers/details/25d1309b513b50aa90096f0d39d217ed/?utm_source=claude_desktop",
                    "authors": "Ahmed Fawzy et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which record do you use to pick the three tools?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-02",
            "claim": "Non-coders, novices and professional developers perceive the quality of vibe-coded software similarly, but their capacity to evaluate, debug and verify it differs with experience",
            "grade": "moderate",
            "boundary": "A 2026 survey of 162 vibe coders, and a 2025 think-aloud study in which advanced students gave far more codebase context than introductory students on Replit",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "From Prompting to Verification: How Experience Shapes Vibe Coding Practices",
                    "url": "https://consensus.app/papers/details/1944aa7fef815a65a0fd1ae510ba7d84/?utm_source=claude_desktop",
                    "authors": "Ahmed Fawzy et al.",
                    "year": 2026
                },
                {
                    "n": 6,
                    "title": "Exploring Student-AI Interactions in Vibe Coding",
                    "url": "https://consensus.app/papers/details/1a7812dc8619577b979db9a616691042/?utm_source=claude_desktop",
                    "authors": "Francis Geng et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which record from the two days can warn you about a problem later in the month?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-79",
            "claim": "Generated service applications that pass their functional tests degrade under sustained load: in 48- to 50-hour runs, memory grew steadily in most application and environment combinations",
            "grade": "moderate",
            "boundary": "Two studies from one group, 2025 and 2026, with Bolt and other LLM generation platforms on BaxBench backend scenarios. The 2026 study found the same aging patterns in human-written implementations, so the finding is that functional tests miss it, not that generated code ages worse",
            "role": "key",
            "sources": [
                {
                    "n": 90,
                    "title": "Investigating Software Aging in LLM-Generated Software Systems",
                    "url": "https://consensus.app/papers/details/fbf16699f9c6554891a0f18b6010b756/?utm_source=claude_desktop",
                    "authors": "César Santos et al.",
                    "year": 2025
                },
                {
                    "n": 91,
                    "title": "Software Aging in LLM-Generated Applications: Runtime Evidence, Static Analysis, and Human-Written Comparisons",
                    "url": "https://consensus.app/papers/details/14f5375b15be59ab91952b19a91aa874/?utm_source=claude_desktop",
                    "authors": "César Santos et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which reply corrects the error in the calculation of your colleague?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-41",
            "claim": "Building a working website from scratch failed most functional tests for the leading 2025 pairings: the best agent and model passed 27.8 percent of test cases, and Claude 3.7 Sonnet solved 25.1 percent of sequential project tasks first time",
            "grade": "moderate",
            "boundary": "WebGen-Bench with Bolt.diy on DeepSeek-R1, and Web-Bench with 50 projects of 20 tasks each, both 2025. `-13` holds the 2026 frontier rates",
            "role": "key",
            "sources": [
                {
                    "n": 37,
                    "title": "WebGen-Bench: Evaluating LLMs on Generating Interactive and Functional Websites from Scratch",
                    "url": "https://consensus.app/papers/details/a2fbf35f70a65cb78bda1d81b4a3498c/?utm_source=claude_desktop",
                    "authors": "Zi-Mu Lu et al.",
                    "year": 2025
                },
                {
                    "n": 38,
                    "title": "Web-Bench: A LLM Code Benchmark Based on Web Standards and Frameworks",
                    "url": "https://consensus.app/papers/details/6016510a9c6f5304905a328ba1cb296b/?utm_source=claude_desktop",
                    "authors": "Kai Xu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which requirement did these prompts most likely leave out?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-52",
            "claim": "Taking vibe-coded software toward production moves the effort from writing code to stating and auditing constraints the generator leaves out, such as tenant isolation, background processing and integration",
            "grade": "moderate",
            "boundary": "A 2026 experience report from one full-stack team on two systems, and the 2025 product team interviews. Small samples, and access control as a vulnerability belongs to `security`",
            "role": "key",
            "sources": [
                {
                    "n": 45,
                    "title": "Context Before Code: An Experience Report on Vibe Coding in Practice",
                    "url": "https://consensus.app/papers/details/e3aaea2584f953e59631d857b4c4d751/?utm_source=claude_desktop",
                    "authors": "Md Nasir Uddin Shuvo et al.",
                    "year": 2026
                },
                {
                    "n": 44,
                    "title": "Vibe Coding in Product Teams: Reconfiguring AI-Assisted Workflows, Prototyping, and Collaboration",
                    "url": "https://consensus.app/papers/details/6d214776eb2f5e12bfb853b2c1a5a47f/?utm_source=claude_desktop",
                    "authors": "Jie Li et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which requirement do you add so that these imports finish?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-52",
            "claim": "Taking vibe-coded software toward production moves the effort from writing code to stating and auditing constraints the generator leaves out, such as tenant isolation, background processing and integration",
            "grade": "moderate",
            "boundary": "A 2026 experience report from one full-stack team on two systems, and the 2025 product team interviews. Small samples, and access control as a vulnerability belongs to `security`",
            "role": "key",
            "sources": [
                {
                    "n": 45,
                    "title": "Context Before Code: An Experience Report on Vibe Coding in Practice",
                    "url": "https://consensus.app/papers/details/e3aaea2584f953e59631d857b4c4d751/?utm_source=claude_desktop",
                    "authors": "Md Nasir Uddin Shuvo et al.",
                    "year": 2026
                },
                {
                    "n": 44,
                    "title": "Vibe Coding in Product Teams: Reconfiguring AI-Assisted Workflows, Prototyping, and Collaboration",
                    "url": "https://consensus.app/papers/details/6d214776eb2f5e12bfb853b2c1a5a47f/?utm_source=claude_desktop",
                    "authors": "Jie Li et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which result contradicts the conclusion of the team lead?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-102",
            "claim": "Developers without accessibility training rarely ask an AI coding assistant for accessible code, and they skip the manual steps it suggests, such as replacing placeholder alt text",
            "grade": "moderate",
            "boundary": "GitHub Copilot, a 2024 formative study of 16 developers and a 2025 controlled study of 20 novice developers, both by one research group. Gives a cause for `-77`",
            "role": "key",
            "sources": [
                {
                    "n": 141,
                    "title": "CodeA11y: Making AI Coding Assistants Useful for Accessible Web Development",
                    "url": "https://consensus.app/papers/details/ccb26af067a5538c95cdfd19ad53486b/?utm_source=claude_desktop",
                    "authors": "Peya Mowar et al.",
                    "year": 2025
                },
                {
                    "n": 142,
                    "title": "Tab to Autocomplete: The Effects of AI Coding Assistants on Web Accessibility",
                    "url": "https://consensus.app/papers/details/467810d5c6a95bc387a82a41568e0a0d/?utm_source=claude_desktop",
                    "authors": "Peya Mowar et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which result do you expect from an accessibility check of this site?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-77",
            "claim": "Websites built from prompts mostly ship with accessibility failures: 84 percent of ChatGPT-built sites from 88 developers had violations, and AI design tools and website builders produced contrast, target size and screen reader problems",
            "grade": "moderate",
            "boundary": "GPT-3.5 in 2024, five AI design tools with 50 UIs in 2025, three generative website builders tested with a screen reader in 2024, and the LLM-built sites of 20 professional developers in 2026 with consistent structural failures. `-19` holds one clinical app's accessibility failures",
            "role": "key",
            "sources": [
                {
                    "n": 74,
                    "title": "Does ChatGPT Generate Accessible Code? Investigating Accessibility Challenges in LLM-Generated Source Code",
                    "url": "https://consensus.app/papers/details/3caf2b568f5d512a8df29a698c6e449f/?utm_source=claude_desktop",
                    "authors": "Wajdi M. Aljedaani et al.",
                    "year": 2024
                },
                {
                    "n": 73,
                    "title": "Insights and Implications of Evaluating Accessibility Compliance in AI-Generated Web Interfaces",
                    "url": "https://consensus.app/papers/details/ea679cdb2c045717a213857e7890976d/?utm_source=claude_desktop",
                    "authors": "Alexandra E. Gurita et al.",
                    "year": 2025
                },
                {
                    "n": 76,
                    "title": "Constructing Websites with Generative AI Tools: The Accessibility of Their Workflows and Products for Users With Disabilities",
                    "url": "https://consensus.app/papers/details/9e57eb0e5beb55bcbc501efc5b39cb14/?utm_source=claude_desktop",
                    "authors": "Zsuzsanna B. Palmer et al.",
                    "year": 2024
                },
                {
                    "n": 75,
                    "title": "A Multi-Agent Framework for Accessible Web Code Generation",
                    "url": "https://consensus.app/papers/details/2689694facab53c28c443e9bf3a1889f/?utm_source=claude_desktop",
                    "authors": "Wajdi M. Aljedaani et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which result do you expect from the accessibility check of the ten websites?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-77",
            "claim": "Websites built from prompts mostly ship with accessibility failures: 84 percent of ChatGPT-built sites from 88 developers had violations, and AI design tools and website builders produced contrast, target size and screen reader problems",
            "grade": "moderate",
            "boundary": "GPT-3.5 in 2024, five AI design tools with 50 UIs in 2025, three generative website builders tested with a screen reader in 2024, and the LLM-built sites of 20 professional developers in 2026 with consistent structural failures. `-19` holds one clinical app's accessibility failures",
            "role": "key",
            "sources": [
                {
                    "n": 74,
                    "title": "Does ChatGPT Generate Accessible Code? Investigating Accessibility Challenges in LLM-Generated Source Code",
                    "url": "https://consensus.app/papers/details/3caf2b568f5d512a8df29a698c6e449f/?utm_source=claude_desktop",
                    "authors": "Wajdi M. Aljedaani et al.",
                    "year": 2024
                },
                {
                    "n": 73,
                    "title": "Insights and Implications of Evaluating Accessibility Compliance in AI-Generated Web Interfaces",
                    "url": "https://consensus.app/papers/details/ea679cdb2c045717a213857e7890976d/?utm_source=claude_desktop",
                    "authors": "Alexandra E. Gurita et al.",
                    "year": 2025
                },
                {
                    "n": 76,
                    "title": "Constructing Websites with Generative AI Tools: The Accessibility of Their Workflows and Products for Users With Disabilities",
                    "url": "https://consensus.app/papers/details/9e57eb0e5beb55bcbc501efc5b39cb14/?utm_source=claude_desktop",
                    "authors": "Zsuzsanna B. Palmer et al.",
                    "year": 2024
                },
                {
                    "n": 75,
                    "title": "A Multi-Agent Framework for Accessible Web Code Generation",
                    "url": "https://consensus.app/papers/details/2689694facab53c28c443e9bf3a1889f/?utm_source=claude_desktop",
                    "authors": "Wajdi M. Aljedaani et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which result do you expect when you run the same tests on the second shop?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-41",
            "claim": "Building a working website from scratch failed most functional tests for the leading 2025 pairings: the best agent and model passed 27.8 percent of test cases, and Claude 3.7 Sonnet solved 25.1 percent of sequential project tasks first time",
            "grade": "moderate",
            "boundary": "WebGen-Bench with Bolt.diy on DeepSeek-R1, and Web-Bench with 50 projects of 20 tasks each, both 2025. `-13` holds the 2026 frontier rates",
            "role": "key",
            "sources": [
                {
                    "n": 37,
                    "title": "WebGen-Bench: Evaluating LLMs on Generating Interactive and Functional Websites from Scratch",
                    "url": "https://consensus.app/papers/details/a2fbf35f70a65cb78bda1d81b4a3498c/?utm_source=claude_desktop",
                    "authors": "Zi-Mu Lu et al.",
                    "year": 2025
                },
                {
                    "n": 38,
                    "title": "Web-Bench: A LLM Code Benchmark Based on Web Standards and Frameworks",
                    "url": "https://consensus.app/papers/details/6016510a9c6f5304905a328ba1cb296b/?utm_source=claude_desktop",
                    "authors": "Kai Xu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which result is the most likely for this first version?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-13",
            "claim": "Building a whole working application from a specification remains unreliable for frontier models: the best of 16 reached 61.8 percent of held-out workflows, Claude Opus 4.6 built a fully correct app first time in 46 percent of tasks, and project-level acceptance ran from 27.38 to 55 percent",
            "grade": "strong",
            "boundary": "Four independent 2026 benchmarks: Vibe Code Bench with 16 frontier models, ViBench with Opus 4.6 and GPT-5.2 leading, ProjDevBench with six agents, and RepoZero",
            "role": "key",
            "sources": [
                {
                    "n": 13,
                    "title": "Vibe Code Bench: Evaluating AI Models on End-to-End Web Application Development",
                    "url": "https://consensus.app/papers/details/3a5167cbba275188ab1f07f6421ce910/?utm_source=claude_desktop",
                    "authors": "H. Tran et al.",
                    "year": 2026
                },
                {
                    "n": 14,
                    "title": "ViBench: A Benchmark on Vibe Coding",
                    "url": "https://consensus.app/papers/details/4a04e957c78c590fa70438e5f521660f/?utm_source=claude_desktop",
                    "authors": "P. Zhong et al.",
                    "year": 2026
                },
                {
                    "n": 24,
                    "title": "ProjDevBench: Benchmarking AI Coding Agents on End-to-End Project Development",
                    "url": "https://consensus.app/papers/details/fdc535bca5e45ff0bb25077c6bf6aaf9/?utm_source=claude_desktop",
                    "authors": "Peng-Rui Lu et al.",
                    "year": 2026
                },
                {
                    "n": 26,
                    "title": "RepoZero: Can LLMs Generate a Code Repository from Scratch?",
                    "url": "https://consensus.app/papers/details/17c1d5bf96785e89b4df9fbdc74da0e1/?utm_source=claude_desktop",
                    "authors": "Zhao-Xi Zhang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which result of the study is the strongest argument against the plan of the manager?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-04",
            "claim": "Programming knowledge still predicts vibe coding success: both writing skill and computer-science achievement predicted performance, and CS achievement stayed significant after controlling for general cognitive skills",
            "grade": "moderate",
            "boundary": "A preregistered 2026 study of 100 tertiary students in a vibe coding environment that mirrors commercial tools. A 2025 case study found that debugging demanded a foundation in programming concepts",
            "role": "key",
            "sources": [
                {
                    "n": 7,
                    "title": "Computer Science Achievement and Writing Skills Predict Vibe Coding Proficiency",
                    "url": "https://consensus.app/papers/details/3c7395bc45cc5874a8d2ce5eceeb2e5a/?utm_source=claude_desktop",
                    "authors": "S. Thorgeirsson et al.",
                    "year": 2026
                },
                {
                    "n": 4,
                    "title": "Vibe Coding in Practice: Building a Driving Simulator Without Expert Programming Skills",
                    "url": "https://consensus.app/papers/details/df7bdee7ec015e42b4d1f7eda00bcb97/?utm_source=claude_desktop",
                    "authors": "Margarida Fortes-Ferreira et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which result of week one tests the part of the work that is most likely to delay the release?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-51",
            "claim": "Product teams use vibe coding for early front-end prototypes and rarely for production: integration with backends, APIs and deployment pipelines is the main bottleneck after the minimum viable product",
            "grade": "moderate",
            "boundary": "Interviews with 22 product team members in 2025, and a 2026 mixed-methods study of 85 surveyed users. Tools of 2025, models not named",
            "role": "key",
            "sources": [
                {
                    "n": 44,
                    "title": "Vibe Coding in Product Teams: Reconfiguring AI-Assisted Workflows, Prototyping, and Collaboration",
                    "url": "https://consensus.app/papers/details/6d214776eb2f5e12bfb853b2c1a5a47f/?utm_source=claude_desktop",
                    "authors": "Jie Li et al.",
                    "year": 2025
                },
                {
                    "n": 17,
                    "title": "From Throw-Away to Takeaway: How GenAI and Vibe Coding Accelerate Prototyping Across Technical Skill Levels",
                    "url": "https://consensus.app/papers/details/d61fd0859c28525f9aa4ebd266222457/?utm_source=claude_desktop",
                    "authors": "Charlotte Kobiella et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which rule addresses the missing check of the results?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-45",
            "claim": "Novices given an AI assistant often hand it the whole task and rarely verify the solution it returns",
            "grade": "moderate",
            "boundary": "15 CS1 students with ChatGPT in 2024, about a third of cases pasting the full task, and a 2025 Replit think-aloud study of students",
            "role": "key",
            "sources": [
                {
                    "n": 42,
                    "title": "Student-AI Interaction: A Case Study of CS1 students",
                    "url": "https://consensus.app/papers/details/e7b25fb23829583f8e6f717bfaac3a1d/?utm_source=claude_desktop",
                    "authors": "Matin Amoozadeh et al.",
                    "year": 2024
                },
                {
                    "n": 6,
                    "title": "Exploring Student-AI Interactions in Vibe Coding",
                    "url": "https://consensus.app/papers/details/1a7812dc8619577b979db9a616691042/?utm_source=claude_desktop",
                    "authors": "Francis Geng et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which rule for a commit addresses the habit in these logs?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-46",
            "claim": "Developers in real IDE chat sessions delegate diagnosis, comprehension and validation to the AI rather than checking code and outputs themselves",
            "grade": "moderate",
            "boundary": "11,579 Cursor and GitHub Copilot sessions from 899 developers committed to public repositories, 2025 to 2026, with a 2025 grey literature review of checks delegated back to the AI",
            "role": "key",
            "sources": [
                {
                    "n": 47,
                    "title": "Programming by Chat: A Large-Scale Behavioral Analysis of 11,579 Real-World AI-Assisted IDE Sessions",
                    "url": "https://consensus.app/papers/details/be53f8f1a48755b5b6f553e577e118d1/?utm_source=claude_desktop",
                    "authors": "Ningzhi Tang et al.",
                    "year": 2026
                },
                {
                    "n": 3,
                    "title": "Vibe Coding in Practice: Motivations, Challenges, and a Future Outlook – a Grey Literature Review",
                    "url": "https://consensus.app/papers/details/25d1309b513b50aa90096f0d39d217ed/?utm_source=claude_desktop",
                    "authors": "Ahmed Fawzy et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which rule for each new request gives the students that practice?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-89",
            "claim": "Novices given a task that the AI cannot solve outright fall into a loop of submitting the wrong generated code and asking the AI to fix it, instead of diagnosing the fault",
            "grade": "moderate",
            "boundary": "37 students with ChatGPT in 2025 on a task it could not solve directly, 30 novices with GPT-4o in 2024 who relied on repeated prompting instead of independent debugging, and 2025 engineering students who could not find and fix bugs in generated MATLAB code. The learning outcomes of these studies belong to `ai_workflow`",
            "role": "key",
            "sources": [
                {
                    "n": 109,
                    "title": "How Do Programming Students Use Generative AI?",
                    "url": "https://consensus.app/papers/details/bab41c82b96b5aaa8c77064372ab56c4/?utm_source=claude_desktop",
                    "authors": "Christian Rahe et al.",
                    "year": 2025
                },
                {
                    "n": 110,
                    "title": "Efficiency or Understanding? Novice Programmers' Problem-Solving With and Without ChatGPT",
                    "url": "https://consensus.app/papers/details/788f9d5efb7452379b08d6254094008b/?utm_source=claude_desktop",
                    "authors": "May Marie P. Talandron-Felipe",
                    "year": 2025
                },
                {
                    "n": 111,
                    "title": "Engineering Students' Experiences With ChatGPT to Generate Code for Disciplinary Programming",
                    "url": "https://consensus.app/papers/details/55cf2b58cc675a439252156694374fd9/?utm_source=claude_desktop",
                    "authors": "Camilo Vieira et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-26",
            "claim": "When the AI is stuck, re-prompting until it works will get there",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: repeated prompts often restate an earlier intent, regeneration is experienced as rolling the dice, unhelpful responses drive abandonment, and models degrade when they extend their own code. 2024 to 2026",
            "role": "distractor",
            "sources": [
                {
                    "n": 1,
                    "title": "Building Software by Rolling the Dice: A Qualitative Study of Vibe Coding",
                    "url": "https://consensus.app/papers/details/aad4dd3f2067533d93212a1f064e7f86/?utm_source=claude_desktop",
                    "authors": "Yi-Hung Chou et al.",
                    "year": 2025
                },
                {
                    "n": 28,
                    "title": "\"Should I Give Up Now?\" Investigating LLM Pitfalls in Software Engineering",
                    "url": "https://consensus.app/papers/details/dad08bb768795753ac27d8ee13ddb109/?utm_source=claude_desktop",
                    "authors": "Jiessie Tie et al.",
                    "year": 2024
                },
                {
                    "n": 14,
                    "title": "ViBench: A Benchmark on Vibe Coding",
                    "url": "https://consensus.app/papers/details/4a04e957c78c590fa70438e5f521660f/?utm_source=claude_desktop",
                    "authors": "P. Zhong et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which second pilot tests the conclusion of the teacher?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-89",
            "claim": "Novices given a task that the AI cannot solve outright fall into a loop of submitting the wrong generated code and asking the AI to fix it, instead of diagnosing the fault",
            "grade": "moderate",
            "boundary": "37 students with ChatGPT in 2025 on a task it could not solve directly, 30 novices with GPT-4o in 2024 who relied on repeated prompting instead of independent debugging, and 2025 engineering students who could not find and fix bugs in generated MATLAB code. The learning outcomes of these studies belong to `ai_workflow`",
            "role": "key",
            "sources": [
                {
                    "n": 109,
                    "title": "How Do Programming Students Use Generative AI?",
                    "url": "https://consensus.app/papers/details/bab41c82b96b5aaa8c77064372ab56c4/?utm_source=claude_desktop",
                    "authors": "Christian Rahe et al.",
                    "year": 2025
                },
                {
                    "n": 110,
                    "title": "Efficiency or Understanding? Novice Programmers' Problem-Solving With and Without ChatGPT",
                    "url": "https://consensus.app/papers/details/788f9d5efb7452379b08d6254094008b/?utm_source=claude_desktop",
                    "authors": "May Marie P. Talandron-Felipe",
                    "year": 2025
                },
                {
                    "n": 111,
                    "title": "Engineering Students' Experiences With ChatGPT to Generate Code for Disciplinary Programming",
                    "url": "https://consensus.app/papers/details/55cf2b58cc675a439252156694374fd9/?utm_source=claude_desktop",
                    "authors": "Camilo Vieira et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which second test checks the explanation of the colleague?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-67",
            "claim": "Novices in an AI full-site generator finish onboarding but fail more as the work moves to customization: task completion fell to 67 and then 33 percent",
            "grade": "moderate",
            "boundary": "Twelve novices with Wix ADI and eye tracking in 2025, with a 2026 mixed-methods study finding non-technical users blocked past prototyping",
            "role": "key",
            "sources": [
                {
                    "n": 55,
                    "title": "Do Novices Struggle with AI Web Design? An Eye-Tracking Study of Full-Site Generation Tools",
                    "url": "https://consensus.app/papers/details/7bdd47ea170452fb9f9b0aea96a4c304/?utm_source=claude_desktop",
                    "authors": "Chen Chu et al.",
                    "year": 2025
                },
                {
                    "n": 17,
                    "title": "From Throw-Away to Takeaway: How GenAI and Vibe Coding Accelerate Prototyping Across Technical Skill Levels",
                    "url": "https://consensus.app/papers/details/d61fd0859c28525f9aa4ebd266222457/?utm_source=claude_desktop",
                    "authors": "Charlotte Kobiella et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which sentence about the 300 messages can the lead defend in his report?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-46",
            "claim": "Developers in real IDE chat sessions delegate diagnosis, comprehension and validation to the AI rather than checking code and outputs themselves",
            "grade": "moderate",
            "boundary": "11,579 Cursor and GitHub Copilot sessions from 899 developers committed to public repositories, 2025 to 2026, with a 2025 grey literature review of checks delegated back to the AI",
            "role": "key",
            "sources": [
                {
                    "n": 47,
                    "title": "Programming by Chat: A Large-Scale Behavioral Analysis of 11,579 Real-World AI-Assisted IDE Sessions",
                    "url": "https://consensus.app/papers/details/be53f8f1a48755b5b6f553e577e118d1/?utm_source=claude_desktop",
                    "authors": "Ningzhi Tang et al.",
                    "year": 2026
                },
                {
                    "n": 3,
                    "title": "Vibe Coding in Practice: Motivations, Challenges, and a Future Outlook – a Grey Literature Review",
                    "url": "https://consensus.app/papers/details/25d1309b513b50aa90096f0d39d217ed/?utm_source=claude_desktop",
                    "authors": "Ahmed Fawzy et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which session belongs to this 25 percent and speaks against the colleague?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-40",
            "claim": "Real coding agent use is bimodal: in 41 percent of sessions the agent wrote virtually all committed code, and in 25 percent the human wrote all of it",
            "grade": "moderate",
            "boundary": "One 2026 dataset of almost 18,000 open-source sessions, about 85 percent of them Claude Code. Open-source developers only. The same study's vulnerability and code-survival findings belong to `security` and `code_quality`",
            "role": "key",
            "sources": [
                {
                    "n": 46,
                    "title": "SWE-chat: Coding Agent Interactions From Real Users in the Wild",
                    "url": "https://consensus.app/papers/details/1e12b271bd1457feab34adc3355ab235/?utm_source=claude_desktop",
                    "authors": "Joachim Baumann et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which setting of the assistant addresses this complaint most directly?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-93",
            "claim": "Blind and low-vision programmers gain speed and access from AI code assistants but meet new barriers: they struggle to convey intent and to interpret output across views, are flooded by suggestions, and are more exposed to hallucinations than sighted colleagues",
            "grade": "moderate",
            "boundary": "A 2025 task study of developers with visual impairments using an AI coding assistant, a two-week 2025 study of 16 screen reader programmers with GitHub Copilot, and 39 interviews with blind and low-vision software professionals in 2025",
            "role": "key",
            "sources": [
                {
                    "n": 115,
                    "title": "The Impact of Generative AI Coding Assistants on Developers Who Are Visually Impaired",
                    "url": "https://consensus.app/papers/details/be08b13e5bf5549f897150579a4092a3/?utm_source=claude_desktop",
                    "authors": "Claudia Flores-Saviaga et al.",
                    "year": 2025
                },
                {
                    "n": 116,
                    "title": "Programmers Who Use Screen Readers in the Vibe Coding Era: Adaptation, Empowerment, and New Accessibility Landscape",
                    "url": "https://consensus.app/papers/details/ddb8afefb3925f339a132e8e903ef972/?utm_source=claude_desktop",
                    "authors": "Nan Chen et al.",
                    "year": 2026
                },
                {
                    "n": 117,
                    "title": "\"Game Changer\" or \"Overenthusiastic Drunk Acquaintance\"? Generative AI Use by Blind and Low Vision Software Professionals in the Workplace",
                    "url": "https://consensus.app/papers/details/26541c61f6e950b98fdbf82152c3f4e6/?utm_source=claude_desktop",
                    "authors": "Yoonha Cha et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which share do you measure next to choose the LLM?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-74",
            "claim": "Generated code that runs can still be scientifically wrong: LAMMPS input scripts from eight LLMs passed the parser 91 percent of the time, yet only 1 of 80 scripts for the most complex prompt was fully correct",
            "grade": "moderate",
            "boundary": "One 2026 molecular dynamics evaluation of eight state-of-the-art models, a 2025 benchmark of open-source LLMs writing scientific analysis code that found frequent failures and misleading results, and a 2026 chart study in which many failures showed only after rendering. Domain-specific scientific code",
            "role": "key",
            "sources": [
                {
                    "n": 77,
                    "title": "Evaluating LLM-generated code for domain-specific languages: molecular dynamics with LAMMPS",
                    "url": "https://consensus.app/papers/details/3de8fe41aa605c18acfb634ec3724470/?utm_source=claude_desktop",
                    "authors": "Ethan W. Holbrook et al.",
                    "year": 2026
                },
                {
                    "n": 78,
                    "title": "Toward Automated and Trustworthy Scientific Analysis and Visualization with LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/95ee7fe6177159c3824afb8dc30e0db8/?utm_source=claude_desktop",
                    "authors": "Apu Kumar Chakroborti et al.",
                    "year": 2025
                },
                {
                    "n": 79,
                    "title": "Generating Statistical Charts with Validation-Driven LLM Workflows",
                    "url": "https://consensus.app/papers/details/ed746e3eca2852f181d7c61b2dfe5886/?utm_source=claude_desktop",
                    "authors": "Pavlin G. Poličar et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which share of the testers do you expect to complete each task?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-67",
            "claim": "Novices in an AI full-site generator finish onboarding but fail more as the work moves to customization: task completion fell to 67 and then 33 percent",
            "grade": "moderate",
            "boundary": "Twelve novices with Wix ADI and eye tracking in 2025, with a 2026 mixed-methods study finding non-technical users blocked past prototyping",
            "role": "key",
            "sources": [
                {
                    "n": 55,
                    "title": "Do Novices Struggle with AI Web Design? An Eye-Tracking Study of Full-Site Generation Tools",
                    "url": "https://consensus.app/papers/details/7bdd47ea170452fb9f9b0aea96a4c304/?utm_source=claude_desktop",
                    "authors": "Chen Chu et al.",
                    "year": 2025
                },
                {
                    "n": 17,
                    "title": "From Throw-Away to Takeaway: How GenAI and Vibe Coding Accelerate Prototyping Across Technical Skill Levels",
                    "url": "https://consensus.app/papers/details/d61fd0859c28525f9aa4ebd266222457/?utm_source=claude_desktop",
                    "authors": "Charlotte Kobiella et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-66",
            "claim": "An AI app builder takes a non-technical user from an idea to a deployed product that the user maintains",
            "grade": "folklore",
            "boundary": "Searched for and contradicted, Prototype to Production: builders market creation for everyone, yet in 2025 and 2026 non-technical users stalled at deployment and upkeep, product teams kept vibe coding to prototypes, and novices' task completion fell as tasks moved past onboarding",
            "role": "distractor",
            "sources": [
                {
                    "n": 17,
                    "title": "From Throw-Away to Takeaway: How GenAI and Vibe Coding Accelerate Prototyping Across Technical Skill Levels",
                    "url": "https://consensus.app/papers/details/d61fd0859c28525f9aa4ebd266222457/?utm_source=claude_desktop",
                    "authors": "Charlotte Kobiella et al.",
                    "year": 2026
                },
                {
                    "n": 44,
                    "title": "Vibe Coding in Product Teams: Reconfiguring AI-Assisted Workflows, Prototyping, and Collaboration",
                    "url": "https://consensus.app/papers/details/6d214776eb2f5e12bfb853b2c1a5a47f/?utm_source=claude_desktop",
                    "authors": "Jie Li et al.",
                    "year": 2025
                },
                {
                    "n": 55,
                    "title": "Do Novices Struggle with AI Web Design? An Eye-Tracking Study of Full-Site Generation Tools",
                    "url": "https://consensus.app/papers/details/7bdd47ea170452fb9f9b0aea96a4c304/?utm_source=claude_desktop",
                    "authors": "Chen Chu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which situation do you load in the check?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-97",
            "claim": "A generated game that runs is often not the game that was asked for: whether the project executes runs well ahead of whether it meets the specification, and game rules and ending conditions are the hardest parts",
            "grade": "moderate",
            "boundary": "Spec2Game, 14 LLMs and 3,330 generated projects in 2026. GameXpert-Bench, 97 games across 11 genres in 2026, where coding agents built playable foundations better than they verified runtime behavior. Boardwalk, where Claude 3.7 Sonnet produced 55.6 percent of board games with no errors in 2025",
            "role": "key",
            "sources": [
                {
                    "n": 126,
                    "title": "Spec2Game: Can LLMs Generate Complete Playable Games from Detailed Specifications?",
                    "url": "https://consensus.app/papers/details/fe0a4a7ac5b556059595e072f8c74904/?utm_source=claude_desktop",
                    "authors": "Yi-Xue Cai et al.",
                    "year": 2026
                },
                {
                    "n": 127,
                    "title": "GameXpert-Bench: How Far Are Coding Agents from Expert Game Development?",
                    "url": "https://consensus.app/papers/details/758245341c685d6f80b098f2c42010c6/?utm_source=claude_desktop",
                    "authors": "Kun Chen et al.",
                    "year": 2026
                },
                {
                    "n": 128,
                    "title": "Boardwalk: Towards a Framework for Creating Board Games with LLMs",
                    "url": "https://consensus.app/papers/details/1b724acc60bb5231a7dc6e56c4fd7938/?utm_source=claude_desktop",
                    "authors": "Á. G. Becker et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which skill of the tools, necessary for daily vibe coding, does this comparison leave out?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-33",
            "claim": "Vibe coding in practice is an iterative loop of generation, evaluation and revision, not a single prompt",
            "grade": "moderate",
            "boundary": "A multivocal review of 47 sources to October 2025 and two 2025 qualitative studies of recorded sessions",
            "role": "key",
            "sources": [
                {
                    "n": 12,
                    "title": "Vibe Coding in Software Development: A Multivocal Literature Review",
                    "url": "https://consensus.app/papers/details/772ef77321155db0a9f76a22319e4ac5/?utm_source=claude_desktop",
                    "authors": "Shahbaz Siddeeq et al.",
                    "year": 2026
                },
                {
                    "n": 2,
                    "title": "Vibe coding: programming through conversation with artificial intelligence",
                    "url": "https://consensus.app/papers/details/cfcc0e2049045418a3d16e9ae06a7317/?utm_source=claude_desktop",
                    "authors": "Advait Sarkar et al.",
                    "year": 2025
                },
                {
                    "n": 1,
                    "title": "Building Software by Rolling the Dice: A Qualitative Study of Vibe Coding",
                    "url": "https://consensus.app/papers/details/aad4dd3f2067533d93212a1f064e7f86/?utm_source=claude_desktop",
                    "authors": "Yi-Hung Chou et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-34",
            "claim": "Vibe coding means one prompt that produces the finished app",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: the review names one-shot prompting as the common framing and finds an iterative loop in the evidence, and recorded sessions show cycles of prompting, testing and repair. 2025",
            "role": "distractor",
            "sources": [
                {
                    "n": 12,
                    "title": "Vibe Coding in Software Development: A Multivocal Literature Review",
                    "url": "https://consensus.app/papers/details/772ef77321155db0a9f76a22319e4ac5/?utm_source=claude_desktop",
                    "authors": "Shahbaz Siddeeq et al.",
                    "year": 2026
                },
                {
                    "n": 2,
                    "title": "Vibe coding: programming through conversation with artificial intelligence",
                    "url": "https://consensus.app/papers/details/cfcc0e2049045418a3d16e9ae06a7317/?utm_source=claude_desktop",
                    "authors": "Advait Sarkar et al.",
                    "year": 2025
                },
                {
                    "n": 1,
                    "title": "Building Software by Rolling the Dice: A Qualitative Study of Vibe Coding",
                    "url": "https://consensus.app/papers/details/aad4dd3f2067533d93212a1f064e7f86/?utm_source=claude_desktop",
                    "authors": "Yi-Hung Chou et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which split of the committed code do you expect in most sessions?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-40",
            "claim": "Real coding agent use is bimodal: in 41 percent of sessions the agent wrote virtually all committed code, and in 25 percent the human wrote all of it",
            "grade": "moderate",
            "boundary": "One 2026 dataset of almost 18,000 open-source sessions, about 85 percent of them Claude Code. Open-source developers only. The same study's vulnerability and code-survival findings belong to `security` and `code_quality`",
            "role": "key",
            "sources": [
                {
                    "n": 46,
                    "title": "SWE-chat: Coding Agent Interactions From Real Users in the Wild",
                    "url": "https://consensus.app/papers/details/1e12b271bd1457feab34adc3355ab235/?utm_source=claude_desktop",
                    "authors": "Joachim Baumann et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which spreadsheet most likely contains a wrong result?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-99",
            "claim": "Agents that build a whole spreadsheet model from a request fall short of professional modeling standards, and the result degrades once the model chains more than a few calculations",
            "grade": "moderate",
            "boundary": "WorkstreamBench, 18 agents on end-to-end finance spreadsheet tasks in 2026. A 2026 study of GPT models on small problem statements and the Wall task, with inconsistent models. A 2025 evaluation of ChatGPT on spreadsheet modeling assessments",
            "role": "key",
            "sources": [
                {
                    "n": 132,
                    "title": "WorkstreamBench: Evaluating LLM Agents on End-to-End Spreadsheet Tasks in Finance",
                    "url": "https://consensus.app/papers/details/c0a114b7f03d56bc97bfba4301dcfe6c/?utm_source=claude_desktop",
                    "authors": "Thomson Yen et al.",
                    "year": 2026
                },
                {
                    "n": 133,
                    "title": "Spreadsheet Modeling Experiments Using GPTs on Small Problem Statements and the Wall Task",
                    "url": "https://consensus.app/papers/details/3ca4d7db45fc5f3191d9806e2c2ec8c3/?utm_source=claude_desktop",
                    "authors": "Thomas A. Grossman et al.",
                    "year": 2026
                },
                {
                    "n": 134,
                    "title": "ChatGPT's Performance Evaluation in Spreadsheets Modelling to Inform Assessments Redesign",
                    "url": "https://consensus.app/papers/details/bae47a646fab58f3bf31b1e0b4ddc9fa/?utm_source=claude_desktop",
                    "authors": "Michelle Cheong",
                    "year": 2025
                }
            ]
        }
    ],
    "Which start gives the model the best chance of a working hotel app?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-16",
            "claim": "Extending a stable reference codebase is easier for a model than building the same application from zero",
            "grade": "moderate",
            "boundary": "The same 2026 ViBench study as `-15`",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "ViBench: A Benchmark on Vibe Coding",
                    "url": "https://consensus.app/papers/details/4a04e957c78c590fa70438e5f521660f/?utm_source=claude_desktop",
                    "authors": "P. Zhong et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which state do you expect in most of the 200 open conversations at a random moment?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-49",
            "claim": "In 2026 agent workloads the long waits sit at the user: agent turns complete quickly, and the gaps between turns are user idle periods of minutes",
            "grade": "moderate",
            "boundary": "Production GitHub Copilot traces of 3.2 million users in June 2026, and 4,300 Claude Code and Codex sessions in 2026. Bounds `-07`, which measured waiting for the model in 2025 streamed chat sessions",
            "role": "key",
            "sources": [
                {
                    "n": 49,
                    "title": "Agentic Coding in the Wild: Characterizing GitHub Copilot Traces at Production Scale",
                    "url": "https://consensus.app/papers/details/761496a9d6335c0182b96386bb325aaf/?utm_source=claude_desktop",
                    "authors": "Ban-Ruo Liu et al.",
                    "year": 2026
                },
                {
                    "n": 50,
                    "title": "TraceLab: Characterizing Coding Agent Workloads for LLM Serving",
                    "url": "https://consensus.app/papers/details/5f07296280ce53a292ef71a0181417be/?utm_source=claude_desktop",
                    "authors": "Kan Zhu et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which state of the backend do you assume for your first estimate?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-12",
            "claim": "AI app builder platforms produce polished user interfaces over absent or broken backends, and none scored above 60 percent on engineering quality",
            "grade": "moderate",
            "boundary": "Six platforms, three domains and 18 evaluation cells in 2026, with concurrency handling as low as 6 percent. The authors call it descriptive of the sample. The same study's security scores belong to `security`",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "SWE-WebDevBench: Evaluating Coding Agent Application Platforms as Virtual Software Agencies",
                    "url": "https://consensus.app/papers/details/35cdab80e1cc59319da599551403d2d2/?utm_source=claude_desktop",
                    "authors": "Siddhant Saxena et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which statement about the explanation rule goes further than this trial?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-50",
            "claim": "Builders who let the AI write freely produce code that works as well as scaffolded builders' code, but most of them cannot maintain it without the AI: 77 percent failed a maintenance task during an AI blackout, against 39 percent with an explanation gate",
            "grade": "moderate",
            "boundary": "A 2026 between-subjects experiment with 78 AI-native learners, Cursor on Claude 3.5 Sonnet, with a 2026 mixed-methods study finding non-technical users blocked at maintenance. Short tasks, not months of upkeep",
            "role": "key",
            "sources": [
                {
                    "n": 33,
                    "title": "Mitigating \"Epistemic Debt\" in Generative AI-Scaffolded Novice Programming using Metacognitive Scripts",
                    "url": "https://consensus.app/papers/details/cf176f7b162851d890159c644d769a47/?utm_source=claude_desktop",
                    "authors": "Sreecharan Sankaranarayanan",
                    "year": 2026
                },
                {
                    "n": 17,
                    "title": "From Throw-Away to Takeaway: How GenAI and Vibe Coding Accelerate Prototyping Across Technical Skill Levels",
                    "url": "https://consensus.app/papers/details/d61fd0859c28525f9aa4ebd266222457/?utm_source=claude_desktop",
                    "authors": "Charlotte Kobiella et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which statement about these six models goes further than the results of the trial?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-80",
            "claim": "Deployment configuration is a weak step in going live: six LLMs produced deployable infrastructure templates on the first attempt 20.8 to 30.2 percent of the time, and seven models later resolved 52.9 to 75 percent of deployment tasks, with service readiness the largest failure stage",
            "grade": "moderate",
            "boundary": "DPIaC-Eval with 153 cloud scenarios in 2025, and FDE-Bench with 136 Docker, Compose and Kubernetes tasks in 2026. The security compliance rate of the templates belongs to `security`",
            "role": "key",
            "sources": [
                {
                    "n": 92,
                    "title": "Deployability-Centric Infrastructure-as-Code Generation: Fail, Learn, Refine, and Succeed through LLM-Empowered DevOps Simulation",
                    "url": "https://consensus.app/papers/details/b0dd04e49da75fdb861abeba5284538f/?utm_source=claude_desktop",
                    "authors": "Tianyi Zhang et al.",
                    "year": 2025
                },
                {
                    "n": 93,
                    "title": "FDE-Bench: Evaluating LLM Agents for Deployment Environment Configuration",
                    "url": "https://consensus.app/papers/details/09e6de89ed9e59b0a7e878ffe53c62f0/?utm_source=claude_desktop",
                    "authors": "Wei-Hang Ding et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which statement about vibe coding goes further than the study of these students?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-04",
            "claim": "Programming knowledge still predicts vibe coding success: both writing skill and computer-science achievement predicted performance, and CS achievement stayed significant after controlling for general cognitive skills",
            "grade": "moderate",
            "boundary": "A preregistered 2026 study of 100 tertiary students in a vibe coding environment that mirrors commercial tools. A 2025 case study found that debugging demanded a foundation in programming concepts",
            "role": "key",
            "sources": [
                {
                    "n": 7,
                    "title": "Computer Science Achievement and Writing Skills Predict Vibe Coding Proficiency",
                    "url": "https://consensus.app/papers/details/3c7395bc45cc5874a8d2ce5eceeb2e5a/?utm_source=claude_desktop",
                    "authors": "S. Thorgeirsson et al.",
                    "year": 2026
                },
                {
                    "n": 4,
                    "title": "Vibe Coding in Practice: Building a Driving Simulator Without Expert Programming Skills",
                    "url": "https://consensus.app/papers/details/df7bdee7ec015e42b4d1f7eda00bcb97/?utm_source=claude_desktop",
                    "authors": "Margarida Fortes-Ferreira et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which step best keeps the failed tools away from the staff?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-35",
            "claim": "Even with deployment abstracted away, an LLM built and deployed working code for 71.47 percent of real prompts from non-technical users, against 88.99 percent for humans",
            "grade": "moderate",
            "boundary": "One 2025 study with GPT-4o on a function-as-a-service platform. An existing LLM app platform reached 14.55 percent on the same prompts",
            "role": "key",
            "sources": [
                {
                    "n": 32,
                    "title": "LLM4FaaS: No-Code Application Development using LLMs and FaaS",
                    "url": "https://consensus.app/papers/details/ce8cdfdc82b851378b339011375d796f/?utm_source=claude_desktop",
                    "authors": "Minghe Wang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which step can detect the failure in the largest number of these 48 apps?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-98",
            "claim": "A successful build hides whether a generated mobile app works: the best of 12 LLMs made 18.8 percent of 101 Android apps functionally correct, and OpenHarmony apps built in 95 to 100 percent of tasks while only 48 to 58 percent completed the task",
            "grade": "moderate",
            "boundary": "AppForge in 2025, where GPT-5 was the best model. SWE-Bench Mobile in 2026, 22 agent and model configurations with a best of 12 percent and up to a sixfold gap from agent design. OpenHarmony Bench in 2026 with eight LLMs",
            "role": "key",
            "sources": [
                {
                    "n": 129,
                    "title": "AppForge: From Assistant to Independent Developer - Are GPTs Ready for Software Development?",
                    "url": "https://consensus.app/papers/details/893e53d3e56e59b7a5d1ad13bb688962/?utm_source=claude_desktop",
                    "authors": "De-Zhi Ran et al.",
                    "year": 2025
                },
                {
                    "n": 130,
                    "title": "SWE-Bench Mobile: Can Large Language Model Agents Develop Industry-Level Mobile Applications?",
                    "url": "https://consensus.app/papers/details/53522630f0785284ad1c98b3b480543a/?utm_source=claude_desktop",
                    "authors": "Mu-Xin Tian et al.",
                    "year": 2026
                },
                {
                    "n": 131,
                    "title": "OpenHarmony Bench: Evaluating LLMs and Coding Agents on OpenHarmony App Development",
                    "url": "https://consensus.app/papers/details/ffcfbec174e756838c645b2a702578c1/?utm_source=claude_desktop",
                    "authors": "Li Li et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which step fits the first request that such students typically write?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-82",
            "claim": "Novices who ask an AI for debugging help mostly send short requests with little context: many debugging queries gave no description of the problem or the intended behavior, and ChatGPT users wrote brief zero-shot prompts and rarely refined them",
            "grade": "moderate",
            "boundary": "More than 2,500 queries from 52 students to an LLM teaching assistant over a 2023 semester, GPT-3.5 era, and a 2025 lab study of 20 introductory students with ChatGPT. Students on course tasks, not builders of whole apps",
            "role": "key",
            "sources": [
                {
                    "n": 98,
                    "title": "Patterns of Student Help-Seeking When Using a Large Language Model-Powered Programming Assistant",
                    "url": "https://consensus.app/papers/details/800c3bd08370555a9b77ad822afb541f/?utm_source=claude_desktop",
                    "authors": "Brad Sheese et al.",
                    "year": 2023
                },
                {
                    "n": 99,
                    "title": "Outcomes, Perceptions, and Interaction Strategies of Novice Programmers Studying with ChatGPT",
                    "url": "https://consensus.app/papers/details/f06a52424bda5915ad8c5d3aec31e5e1/?utm_source=claude_desktop",
                    "authors": "Jacob Penney et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which step gives the agent the plan for the third feature without the old details?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-86",
            "claim": "As a project grows, builders manage the model's context on purpose: developers in real IDE chat sessions start new sessions to refresh context and keep plans in persistent files, and in one 108,000-line build agents lost coherence across sessions until project knowledge was written down",
            "grade": "moderate",
            "boundary": "11,579 Cursor and GitHub Copilot sessions from 899 developers, 2025 to 2026, and a 2026 experience report of 283 sessions over 70 days of part-time work by one developer. How to write the plan file belongs to `agent_specs`, and drift within one conversation belongs to `prompting`",
            "role": "key",
            "sources": [
                {
                    "n": 47,
                    "title": "Programming by Chat: A Large-Scale Behavioral Analysis of 11,579 Real-World AI-Assisted IDE Sessions",
                    "url": "https://consensus.app/papers/details/be53f8f1a48755b5b6f553e577e118d1/?utm_source=claude_desktop",
                    "authors": "Ningzhi Tang et al.",
                    "year": 2026
                },
                {
                    "n": 107,
                    "title": "Codified Context: Infrastructure for AI Agents in a Complex Codebase",
                    "url": "https://consensus.app/papers/details/a23f5ad94e6b5748bb792aaebb1ed38d/?utm_source=claude_desktop",
                    "authors": "Aristidis Vasilopoulos",
                    "year": 2026
                }
            ]
        }
    ],
    "Which step is most likely to find a serious fault that remains?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-19",
            "claim": "The most consequential defects in deployed AI-built tools are silent: plausible but incomplete or incorrect outputs, not crashes",
            "grade": "moderate",
            "boundary": "Two 2026 single-case reports. A clinician-built app passed all 78 automated cases and scored 92 on usability, yet independent review corrected 17 expected results and found a privacy breach. A research catalog built with a coding agent failed silently. Models not named",
            "role": "key",
            "sources": [
                {
                    "n": 21,
                    "title": "Clinician-led, AI-assisted clinical software development: multi-domain verification of a deployed ePROM application.",
                    "url": "https://consensus.app/papers/details/901e5c8cd2215893a3bb439aa5059b3e/?utm_source=claude_desktop",
                    "authors": "A. Munuera et al.",
                    "year": 2026
                },
                {
                    "n": 22,
                    "title": "Building a research-software catalog with a coding agent: from hackathon prototype to public deployment",
                    "url": "https://consensus.app/papers/details/72f2cef22cdd579b86c41d34852cee6f/?utm_source=claude_desktop",
                    "authors": "Kazuyoshi Yoshimi et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-20",
            "claim": "If the users like the app and its tests pass, the app is correct",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: high usability scores and a fully passing automated suite coexisted with wrong clinical results, accessibility failures and a broken privacy claim, and the worst agent-built failures produced plausible outputs. 2026 case reports",
            "role": "distractor",
            "sources": [
                {
                    "n": 21,
                    "title": "Clinician-led, AI-assisted clinical software development: multi-domain verification of a deployed ePROM application.",
                    "url": "https://consensus.app/papers/details/901e5c8cd2215893a3bb439aa5059b3e/?utm_source=claude_desktop",
                    "authors": "A. Munuera et al.",
                    "year": 2026
                },
                {
                    "n": 22,
                    "title": "Building a research-software catalog with a coding agent: from hackathon prototype to public deployment",
                    "url": "https://consensus.app/papers/details/72f2cef22cdd579b86c41d34852cee6f/?utm_source=claude_desktop",
                    "authors": "Kazuyoshi Yoshimi et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which step looks for failures that the app itself does not report?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-100",
            "claim": "A generated web app can look right and still fail in behavior: 13 of 14 systems scored lower on behavior than on visual match, audited deliveries had unresponsive controls 90.1 percent of the time, and every app in a four-app study held a silent failure",
            "grade": "moderate",
            "boundary": "VISTA, 14 coding systems in 2026 with a best joint score of 0.553 on web and 0.378 on mobile. FlowCheck, 23 failures across 4 apps from 3 vibe coding systems in 2026. A 2026 study of 450 scripts from Claude 3.5 Haiku, GPT-4o-mini and Gemini 2.5 Flash, where about 85 percent ran and about 45 percent of those failed silently. Extends `-19` with rates",
            "role": "key",
            "sources": [
                {
                    "n": 135,
                    "title": "FlowCheck: Helping End-Users Specify and Verify Intent in Vibe-Coded Web Apps",
                    "url": "https://consensus.app/papers/details/2e32f7a33ea451ae80d51600b62830cd/?utm_source=claude_desktop",
                    "authors": "Reya Vir et al.",
                    "year": 2026
                },
                {
                    "n": 136,
                    "title": "VISTA: An End-to-End Benchmark for Visual Spec-to-Web-App Coding Agents",
                    "url": "https://consensus.app/papers/details/7a0784be026e5f54800518eee2dfec18/?utm_source=claude_desktop",
                    "authors": "Jun-Jia Guo et al.",
                    "year": 2026
                },
                {
                    "n": 137,
                    "title": "Is Vibe Coding the Future? An Empirical Assessment of LLM Generated Codes for Construction Safety",
                    "url": "https://consensus.app/papers/details/7e00b705a6195437addd64b3fb234082/?utm_source=claude_desktop",
                    "authors": "S. Jamil Uddin",
                    "year": 2026
                }
            ]
        }
    ],
    "Which student does the teacher help first?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-85",
            "claim": "Planning before prompting marks the students who succeed with an AI coding assistant: high-resilience students planned significantly more and worked in a reflective cycle, high computational-thinking students used the assistant to understand code, and struggling students used it reactively for answers",
            "grade": "moderate",
            "boundary": "50 senior students in 2025, 52 eighth graders with an AI coding assistant in 2026, and 21 observed novices with 2023 tools. A 2025 log study of 2,376 ChatGPT interactions from 120 students found reflection and evaluation rare. Models mostly not named. Complements `-68`",
            "role": "key",
            "sources": [
                {
                    "n": 103,
                    "title": "Metacognitive strategy patterns in AI-assisted programming: Differences across programming resilience levels",
                    "url": "https://consensus.app/papers/details/0480d92f286d5d3fa9d6fb494ca04c6e/?utm_source=claude_desktop",
                    "authors": "Seyma Caglar-Ozhan",
                    "year": 2025
                },
                {
                    "n": 106,
                    "title": "Exploring the effect of computational thinking levels on students' learning performance, cognition, and behavior when using AI coding assistants",
                    "url": "https://consensus.app/papers/details/8876932c667858dc8cfc12e57f18cddb/?utm_source=claude_desktop",
                    "authors": "Shunting Zhao et al.",
                    "year": 2026
                },
                {
                    "n": 104,
                    "title": "The Widening Gap: The Benefits and Harms of Generative AI for Novice Programmers",
                    "url": "https://consensus.app/papers/details/650a177891a1556faf385ee57bf006ec/?utm_source=claude_desktop",
                    "authors": "James Prather et al.",
                    "year": 2024
                },
                {
                    "n": 105,
                    "title": "The dynamics of the self-regulation process in student-AI interactions: The case of problem-solving in programming education",
                    "url": "https://consensus.app/papers/details/13471234f7315a47b202c238718768d2/?utm_source=claude_desktop",
                    "authors": "Sonsoles López-Pernas et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which student is more likely to finish a working app, and for which reason?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-68",
            "claim": "The ability to break a task into parts predicts success when building with an LLM: a computational thinking score predicted who could develop software with ChatGPT, and learners without programming knowledge could not turn a task into requests the model could act on",
            "grade": "moderate",
            "boundary": "A 2023 experiment with ChatGPT of that year, which its authors call limited, a 2024 quasi-experiment with 50 learners and ChatGPT, and a 2025 study of 36 non-major students in which technical expertise, not AI familiarity or communication skill, predicted success. Complements `-04`",
            "role": "key",
            "sources": [
                {
                    "n": 81,
                    "title": "What Skills Do You Need When Developing Software Using ChatGPT? (Discussion Paper)",
                    "url": "https://consensus.app/papers/details/d3e5547234e652b69afe8dbcec5a56c4/?utm_source=claude_desktop",
                    "authors": "J. Jeuring et al.",
                    "year": 2023
                },
                {
                    "n": 82,
                    "title": "What factors will affect the effectiveness of using ChatGPT to solve programming problems? A quasi-experimental study",
                    "url": "https://consensus.app/papers/details/ae482df6163557ad89cfc7fbedbbeff1/?utm_source=claude_desktop",
                    "authors": "Y. Jing et al.",
                    "year": 2024
                },
                {
                    "n": 83,
                    "title": "Not Everyone Wins with LLMs: Behavioral Patterns and Pedagogical Implications in AI-assisted Data Analysis",
                    "url": "https://consensus.app/papers/details/8386ae7cd0745801b1ecb6acc597b559/?utm_source=claude_desktop",
                    "authors": "Qianou Ma et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-05",
            "claim": "Vibe coding removes the need for programming knowledge",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: CS achievement predicts vibe coding performance, debugging needs programming concepts, expertise is redistributed rather than eliminated, and the capacity to verify stays experience-dependent. 2025 and 2026 tools",
            "role": "distractor",
            "sources": [
                {
                    "n": 7,
                    "title": "Computer Science Achievement and Writing Skills Predict Vibe Coding Proficiency",
                    "url": "https://consensus.app/papers/details/3c7395bc45cc5874a8d2ce5eceeb2e5a/?utm_source=claude_desktop",
                    "authors": "S. Thorgeirsson et al.",
                    "year": 2026
                },
                {
                    "n": 4,
                    "title": "Vibe Coding in Practice: Building a Driving Simulator Without Expert Programming Skills",
                    "url": "https://consensus.app/papers/details/df7bdee7ec015e42b4d1f7eda00bcb97/?utm_source=claude_desktop",
                    "authors": "Margarida Fortes-Ferreira et al.",
                    "year": 2025
                },
                {
                    "n": 2,
                    "title": "Vibe coding: programming through conversation with artificial intelligence",
                    "url": "https://consensus.app/papers/details/cfcc0e2049045418a3d16e9ae06a7317/?utm_source=claude_desktop",
                    "authors": "Advait Sarkar et al.",
                    "year": 2025
                },
                {
                    "n": 5,
                    "title": "From Prompting to Verification: How Experience Shapes Vibe Coding Practices",
                    "url": "https://consensus.app/papers/details/1944aa7fef815a65a0fd1ae510ba7d84/?utm_source=claude_desktop",
                    "authors": "Ahmed Fawzy et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which student works more like the students who succeed with a coding assistant, and why?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-85",
            "claim": "Planning before prompting marks the students who succeed with an AI coding assistant: high-resilience students planned significantly more and worked in a reflective cycle, high computational-thinking students used the assistant to understand code, and struggling students used it reactively for answers",
            "grade": "moderate",
            "boundary": "50 senior students in 2025, 52 eighth graders with an AI coding assistant in 2026, and 21 observed novices with 2023 tools. A 2025 log study of 2,376 ChatGPT interactions from 120 students found reflection and evaluation rare. Models mostly not named. Complements `-68`",
            "role": "key",
            "sources": [
                {
                    "n": 103,
                    "title": "Metacognitive strategy patterns in AI-assisted programming: Differences across programming resilience levels",
                    "url": "https://consensus.app/papers/details/0480d92f286d5d3fa9d6fb494ca04c6e/?utm_source=claude_desktop",
                    "authors": "Seyma Caglar-Ozhan",
                    "year": 2025
                },
                {
                    "n": 106,
                    "title": "Exploring the effect of computational thinking levels on students' learning performance, cognition, and behavior when using AI coding assistants",
                    "url": "https://consensus.app/papers/details/8876932c667858dc8cfc12e57f18cddb/?utm_source=claude_desktop",
                    "authors": "Shunting Zhao et al.",
                    "year": 2026
                },
                {
                    "n": 104,
                    "title": "The Widening Gap: The Benefits and Harms of Generative AI for Novice Programmers",
                    "url": "https://consensus.app/papers/details/650a177891a1556faf385ee57bf006ec/?utm_source=claude_desktop",
                    "authors": "James Prather et al.",
                    "year": 2024
                },
                {
                    "n": 105,
                    "title": "The dynamics of the self-regulation process in student-AI interactions: The case of problem-solving in programming education",
                    "url": "https://consensus.app/papers/details/13471234f7315a47b202c238718768d2/?utm_source=claude_desktop",
                    "authors": "Sonsoles López-Pernas et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which table tests the statement of the organizer best?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-70",
            "claim": "Generative AI has not evened out who does the technical building: in a large hackathon, women used it less than men for coding, prototyping and API integration, with minimal or reversed gaps for brainstorming and market research",
            "grade": "moderate",
            "boundary": "A 2025 quantitative study of one of the largest hackathons, and a 2024 survey of 2,692 Norwegian students in which men used chatbots more often and for more kinds of task. Models not named. Self-reported use, not build outcomes",
            "role": "key",
            "sources": [
                {
                    "n": 88,
                    "title": "Hey ChatGPT, are we winning yet? A gendered analysis of generative AI usage in hackathons",
                    "url": "https://consensus.app/papers/details/3c2482bb34185968858f020c813cc4b8/?utm_source=claude_desktop",
                    "authors": "A. Górska et al.",
                    "year": 2025
                },
                {
                    "n": 89,
                    "title": "Gender Differences in the Use of Generative Artificial Intelligence Chatbots in Higher Education: Characteristics and Consequences",
                    "url": "https://consensus.app/papers/details/f60d27efdef95f7a989f4513157f936a/?utm_source=claude_desktop",
                    "authors": "Anja Møgelvang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which team is most at risk of a weak final result?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-94",
            "claim": "In teams that build with generative AI, how the team works decides the result more than technical expertise or access to AI: hackathon success depended on team structure and communication, not computational expertise, and strong teamwork beat AI access in team experiments",
            "grade": "moderate",
            "boundary": "A four-week student hackathon in 2025, a 2026 multi-institution study with team experiments of 47 students, and ten design teams of 40 students in 2026, where the technically stronger teams used AI for technical support. Models mostly not named. Teams, not solo builders",
            "role": "key",
            "sources": [
                {
                    "n": 118,
                    "title": "The role of generative AI in collaborative problem-solving of authentic challenges",
                    "url": "https://consensus.app/papers/details/f33e3b63f9ea542090a9c3c3dfff4b79/?utm_source=claude_desktop",
                    "authors": "Nancy W. Y. Law et al.",
                    "year": 2025
                },
                {
                    "n": 119,
                    "title": "Managing generative AI as organizational change: evidence from a multi-institutional study in education",
                    "url": "https://consensus.app/papers/details/8c0957b838785706ab3a73178f138152/?utm_source=claude_desktop",
                    "authors": "Tilia Stingl de Vasconcelos Guedes et al.",
                    "year": 2026
                },
                {
                    "n": 120,
                    "title": "Triadic Human–AI Collaboration in Technical Implementation for Creative Design: Cognitive Load, Team Workload, and Performance Analysis",
                    "url": "https://consensus.app/papers/details/a30b248306fa5eb5b32ccda92a075f4b/?utm_source=claude_desktop",
                    "authors": "Qian-Hui Wei et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which test checks the statement of your manager about the beginners?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-22",
            "claim": "Beginning programmers understood what LLM-generated code does in only 32.5 percent of task instances, with automation bias among the causes",
            "grade": "moderate",
            "boundary": "32 CS1 students on 160 task instances, 2025. Comprehension of one's own AI-assisted code belongs to `ai_workflow`; this is comprehension of code the builder did not write",
            "role": "key",
            "sources": [
                {
                    "n": 18,
                    "title": "``I Would Have Written My Code Differently': Beginners Struggle to Understand LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/5a84eb0eab1c5a3baf17cc92adcae33b/?utm_source=claude_desktop",
                    "authors": "Yangtian Zi et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which test of the pages can find faults of this kind?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-73",
            "claim": "A generated interface can pass automated accessibility checks and still fail screen reader users: 300 UIs from three commercial models held 541 semantic violations, such as meaningless alt text, that syntactic checkers cannot see",
            "grade": "moderate",
            "boundary": "A 2026 analysis of 300 LLM-generated UIs, and a 2025 evaluation of ChatGPT and Claude output in which expert review found semantic structure barriers that persisted. Models of 2025 to 2026",
            "role": "key",
            "sources": [
                {
                    "n": 71,
                    "title": "Measuring the Semantic Accessibility Gap in LLM-Generated Web UIs",
                    "url": "https://consensus.app/papers/details/b1992cfc801159e585ac1bf1c28e00b7/?utm_source=claude_desktop",
                    "authors": "Tommaso Calò et al.",
                    "year": 2026
                },
                {
                    "n": 72,
                    "title": "When LLM-Generated Code Perpetuates User Interface Accessibility Barriers, How Can We Break the Cycle?",
                    "url": "https://consensus.app/papers/details/1687986cdbbf5bbb89b6ecc1055caeaf/?utm_source=claude_desktop",
                    "authors": "Alexandra E. Gurita et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which topic addresses what the staff need for these faults?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-23",
            "claim": "Fixing a vibe-coded app by prompting alone is a roll of the dice, and debugging pulls the builder back into programming concepts and manual practice",
            "grade": "moderate",
            "boundary": "A 2025 grounded-theory study, a 2025 framework analysis of 8 hours of sessions, and a 2025 case of a non-programmer building a 3D simulator with Cursor. Models not named",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "Building Software by Rolling the Dice: A Qualitative Study of Vibe Coding",
                    "url": "https://consensus.app/papers/details/aad4dd3f2067533d93212a1f064e7f86/?utm_source=claude_desktop",
                    "authors": "Yi-Hung Chou et al.",
                    "year": 2025
                },
                {
                    "n": 2,
                    "title": "Vibe coding: programming through conversation with artificial intelligence",
                    "url": "https://consensus.app/papers/details/cfcc0e2049045418a3d16e9ae06a7317/?utm_source=claude_desktop",
                    "authors": "Advait Sarkar et al.",
                    "year": 2025
                },
                {
                    "n": 4,
                    "title": "Vibe Coding in Practice: Building a Driving Simulator Without Expert Programming Skills",
                    "url": "https://consensus.app/papers/details/df7bdee7ec015e42b4d1f7eda00bcb97/?utm_source=claude_desktop",
                    "authors": "Margarida Fortes-Ferreira et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-05",
            "claim": "Vibe coding removes the need for programming knowledge",
            "grade": "folklore",
            "boundary": "Searched for and contradicted: CS achievement predicts vibe coding performance, debugging needs programming concepts, expertise is redistributed rather than eliminated, and the capacity to verify stays experience-dependent. 2025 and 2026 tools",
            "role": "distractor",
            "sources": [
                {
                    "n": 7,
                    "title": "Computer Science Achievement and Writing Skills Predict Vibe Coding Proficiency",
                    "url": "https://consensus.app/papers/details/3c7395bc45cc5874a8d2ce5eceeb2e5a/?utm_source=claude_desktop",
                    "authors": "S. Thorgeirsson et al.",
                    "year": 2026
                },
                {
                    "n": 4,
                    "title": "Vibe Coding in Practice: Building a Driving Simulator Without Expert Programming Skills",
                    "url": "https://consensus.app/papers/details/df7bdee7ec015e42b4d1f7eda00bcb97/?utm_source=claude_desktop",
                    "authors": "Margarida Fortes-Ferreira et al.",
                    "year": 2025
                },
                {
                    "n": 2,
                    "title": "Vibe coding: programming through conversation with artificial intelligence",
                    "url": "https://consensus.app/papers/details/cfcc0e2049045418a3d16e9ae06a7317/?utm_source=claude_desktop",
                    "authors": "Advait Sarkar et al.",
                    "year": 2025
                },
                {
                    "n": 5,
                    "title": "From Prompting to Verification: How Experience Shapes Vibe Coding Practices",
                    "url": "https://consensus.app/papers/details/1944aa7fef815a65a0fd1ae510ba7d84/?utm_source=claude_desktop",
                    "authors": "Ahmed Fawzy et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which topic do you give to the help page?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-62",
            "claim": "The model tier decides much of a whole-app outcome: across 13 frontier models in 2026, whole-repository pass@1 ran from 11.7 to 67.7 percent, and in 2025 paid models built 11 to 14 of 16 requested functions where free ones built 0 to 4",
            "grade": "moderate",
            "boundary": "E2E-SWE with 13 models in 2026, ViBench in 2026 where no open-weight model passed 12 percent first time, and a 2025 non-technical prompting study with Gemini Pro and GPT-5",
            "role": "key",
            "sources": [
                {
                    "n": 63,
                    "title": "E2E-SWE: Benchmarking LLMs on Building Working Codebases from Scratch",
                    "url": "https://consensus.app/papers/details/2a308ca639705fd986f4eee52ba2c44f/?utm_source=claude_desktop",
                    "authors": "Hantian Ding et al.",
                    "year": 2026
                },
                {
                    "n": 14,
                    "title": "ViBench: A Benchmark on Vibe Coding",
                    "url": "https://consensus.app/papers/details/4a04e957c78c590fa70438e5f521660f/?utm_source=claude_desktop",
                    "authors": "P. Zhong et al.",
                    "year": 2026
                },
                {
                    "n": 56,
                    "title": "Using Natural Language Prompts With AI Models for Low-Cost Assistive Software Design: Exploratory Comparative Evaluation",
                    "url": "https://consensus.app/papers/details/bdcfa580ae935c37baf65a1b56d84751/?utm_source=claude_desktop",
                    "authors": "F. Bañuls-Lapuerta et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which trial gives the most realistic estimate of the agent's success?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-17",
            "claim": "Implementing a feature in an existing repository from a pure natural-language request is hard: the best agent and model pairing succeeded on 29.94 percent of tasks",
            "grade": "moderate",
            "boundary": "FeatBench, two agent frameworks with four leading models of 2025, with pass-to-pass tests guarding against regressions",
            "role": "key",
            "sources": [
                {
                    "n": 15,
                    "title": "FeatBench: Evaluating Coding Agents on Feature Implementation for Vibe Coding",
                    "url": "https://consensus.app/papers/details/c71080e4ca49567ab301358e8d69fad8/?utm_source=claude_desktop",
                    "authors": "Haoru Chen et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which trial helps you most to choose between the two models?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-43",
            "claim": "Near-saturated function-level scores do not carry over to whole applications: no model of 16 exceeded a 45 percent functional score on application-level generation",
            "grade": "moderate",
            "boundary": "RAL-Bench with 16 frontier models in 2026, zero-shot, and Web-Bench in 2025 against a HumanEval Pass@1 of 99.4 percent",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "Toward Functional and Non-Functional Evaluation of Application-Level Code Generation",
                    "url": "https://consensus.app/papers/details/4035b46f5abf54c88c87240a3625f21a/?utm_source=claude_desktop",
                    "authors": "Ru-Wei Pan et al.",
                    "year": 2026
                },
                {
                    "n": 38,
                    "title": "Web-Bench: A LLM Code Benchmark Based on Web Standards and Frameworks",
                    "url": "https://consensus.app/papers/details/6016510a9c6f5304905a328ba1cb296b/?utm_source=claude_desktop",
                    "authors": "Kai Xu et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-64",
            "claim": "A model that leads the coding benchmarks will build a working app from a prompt",
            "grade": "folklore",
            "boundary": "Searched for and contradicted, Whole-App Generation: model cards treat a few coding benchmark scores as broad capability, yet in 2025 and 2026 GPT-5.4 solved 25 percent of long-horizon evolution tasks against 72.8 percent for GPT-5.2 on SWE-Bench Verified, open-weight models competitive on SWE-bench failed end-to-end apps, and no model passed 45 percent functional score on application-level generation",
            "role": "distractor",
            "sources": [
                {
                    "n": 64,
                    "title": "Don't Claim Benchmark-Oriented Optimization Improves General Coding Capability -- Diverse Evaluation Is Required",
                    "url": "https://consensus.app/papers/details/de088767574e56dca616aff904a0b6c1/?utm_source=claude_desktop",
                    "authors": "Egor Shibaev et al.",
                    "year": 2026
                },
                {
                    "n": 65,
                    "title": "SWE-EVO: Benchmarking Coding Agents in Long-Horizon Software Evolution Scenarios",
                    "url": "https://consensus.app/papers/details/92c126e510075c859dbc2069ced642f4/?utm_source=claude_desktop",
                    "authors": "Minh-Tin Thai et al.",
                    "year": 2025
                },
                {
                    "n": 14,
                    "title": "ViBench: A Benchmark on Vibe Coding",
                    "url": "https://consensus.app/papers/details/4a04e957c78c590fa70438e5f521660f/?utm_source=claude_desktop",
                    "authors": "P. Zhong et al.",
                    "year": 2026
                },
                {
                    "n": 40,
                    "title": "Toward Functional and Non-Functional Evaluation of Application-Level Code Generation",
                    "url": "https://consensus.app/papers/details/4035b46f5abf54c88c87240a3625f21a/?utm_source=claude_desktop",
                    "authors": "Ru-Wei Pan et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which trial of the agent answers this best?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-76",
            "claim": "Handing the check of a generated web app to an AI testing agent is not yet reliable: every vision-language model tested performed poorly at finding the annotated bugs in 102 AI-generated web apps, and an agent tester's bug reports on 120 websites were 85 percent false positives",
            "grade": "moderate",
            "boundary": "A 2026 benchmark of 102 AI-generated web applications with mainstream vision-language models, and a 2025 agent-based tester on 120 human-built academic websites. The builder's delegation of a check stays here; model self-verification belongs to `llm_fundamentals`",
            "role": "key",
            "sources": [
                {
                    "n": 96,
                    "title": "Framework and Benchmark for Code-Driven Agentic Testing in Web Development",
                    "url": "https://consensus.app/papers/details/43612ac6201350cfbdea39449e14bb66/?utm_source=claude_desktop",
                    "authors": "Bin Hong et al.",
                    "year": 2026
                },
                {
                    "n": 97,
                    "title": "AI Agents for Web Testing: A Case Study in the Wild",
                    "url": "https://consensus.app/papers/details/aae8d27dd61558c68c27c05707f13ed2/?utm_source=claude_desktop",
                    "authors": "Naimeng Ye et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which trial result best shows that the explanations meet this goal?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-27",
            "claim": "An LLM's plain-language explanation of an error makes novices feel the error is clearer without making them fix it faster: GPT-4 explanations beat compiler messages in 1 of 6 tasks",
            "grade": "moderate",
            "boundary": "A 2024 within-subjects study of 106 students with GPT-4, and a 2026 crowdsourced study of 103 participants in which perceived gains did not reach objective debugging performance",
            "role": "key",
            "sources": [
                {
                    "n": 30,
                    "title": "Not the Silver Bullet: LLM-enhanced Programming Error Messages are Ineffective in Practice",
                    "url": "https://consensus.app/papers/details/f11d7917f8695359b5b87557d5ca6427/?utm_source=claude_desktop",
                    "authors": "Eddie Antonio Santos et al.",
                    "year": 2024
                },
                {
                    "n": 31,
                    "title": "Beyond the Traceback: Using LLMs for Adaptive Explanations of Programming Errors",
                    "url": "https://consensus.app/papers/details/2a1528a32d8059c5bf45ad879e98c35a/?utm_source=claude_desktop",
                    "authors": "Alexandru-Radu Moraru et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which trial result supports the same 90 percent rule for the new agent?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-36",
            "claim": "Whether a generated app counts as working depends on who checks: pairwise step-level agreement between evaluators ranged from 31.8 to 93.6 percent, and only a purpose-built evaluator reached 99 percent agreement with human experts",
            "grade": "moderate",
            "boundary": "Two 2026 end-to-end web application benchmarks with frontier models",
            "role": "key",
            "sources": [
                {
                    "n": 13,
                    "title": "Vibe Code Bench: Evaluating AI Models on End-to-End Web Application Development",
                    "url": "https://consensus.app/papers/details/3a5167cbba275188ab1f07f6421ce910/?utm_source=claude_desktop",
                    "authors": "H. Tran et al.",
                    "year": 2026
                },
                {
                    "n": 14,
                    "title": "ViBench: A Benchmark on Vibe Coding",
                    "url": "https://consensus.app/papers/details/4a04e957c78c590fa70438e5f521660f/?utm_source=claude_desktop",
                    "authors": "P. Zhong et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which trial task tells the hotel most about the risk that the staff get stuck later?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-67",
            "claim": "Novices in an AI full-site generator finish onboarding but fail more as the work moves to customization: task completion fell to 67 and then 33 percent",
            "grade": "moderate",
            "boundary": "Twelve novices with Wix ADI and eye tracking in 2025, with a 2026 mixed-methods study finding non-technical users blocked past prototyping",
            "role": "key",
            "sources": [
                {
                    "n": 55,
                    "title": "Do Novices Struggle with AI Web Design? An Eye-Tracking Study of Full-Site Generation Tools",
                    "url": "https://consensus.app/papers/details/7bdd47ea170452fb9f9b0aea96a4c304/?utm_source=claude_desktop",
                    "authors": "Chen Chu et al.",
                    "year": 2025
                },
                {
                    "n": 17,
                    "title": "From Throw-Away to Takeaway: How GenAI and Vibe Coding Accelerate Prototyping Across Technical Skill Levels",
                    "url": "https://consensus.app/papers/details/d61fd0859c28525f9aa4ebd266222457/?utm_source=claude_desktop",
                    "authors": "Charlotte Kobiella et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which two groups do you compare to test if the unhelpful replies matter too?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-25",
            "claim": "Persistent unhelpful responses drive builders to give up: 17 of 26 participants abandoned ChatGPT in a complex web task, and unhelpful responses raised the likelihood of abandonment by a factor of 11",
            "grade": "moderate",
            "boundary": "One 2024 study with ChatGPT of that year",
            "role": "key",
            "sources": [
                {
                    "n": 28,
                    "title": "\"Should I Give Up Now?\" Investigating LLM Pitfalls in Software Engineering",
                    "url": "https://consensus.app/papers/details/dad08bb768795753ac27d8ee13ddb109/?utm_source=claude_desktop",
                    "authors": "Jiessie Tie et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which two groups of student teams test the conclusion of the teacher best?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-94",
            "claim": "In teams that build with generative AI, how the team works decides the result more than technical expertise or access to AI: hackathon success depended on team structure and communication, not computational expertise, and strong teamwork beat AI access in team experiments",
            "grade": "moderate",
            "boundary": "A four-week student hackathon in 2025, a 2026 multi-institution study with team experiments of 47 students, and ten design teams of 40 students in 2026, where the technically stronger teams used AI for technical support. Models mostly not named. Teams, not solo builders",
            "role": "key",
            "sources": [
                {
                    "n": 118,
                    "title": "The role of generative AI in collaborative problem-solving of authentic challenges",
                    "url": "https://consensus.app/papers/details/f33e3b63f9ea542090a9c3c3dfff4b79/?utm_source=claude_desktop",
                    "authors": "Nancy W. Y. Law et al.",
                    "year": 2025
                },
                {
                    "n": 119,
                    "title": "Managing generative AI as organizational change: evidence from a multi-institutional study in education",
                    "url": "https://consensus.app/papers/details/8c0957b838785706ab3a73178f138152/?utm_source=claude_desktop",
                    "authors": "Tilia Stingl de Vasconcelos Guedes et al.",
                    "year": 2026
                },
                {
                    "n": 120,
                    "title": "Triadic Human–AI Collaboration in Technical Implementation for Creative Design: Cognitive Load, Team Workload, and Performance Analysis",
                    "url": "https://consensus.app/papers/details/a30b248306fa5eb5b32ccda92a075f4b/?utm_source=claude_desktop",
                    "authors": "Qian-Hui Wei et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which use of the two hours fits the usual course of vibe coding?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-33",
            "claim": "Vibe coding in practice is an iterative loop of generation, evaluation and revision, not a single prompt",
            "grade": "moderate",
            "boundary": "A multivocal review of 47 sources to October 2025 and two 2025 qualitative studies of recorded sessions",
            "role": "key",
            "sources": [
                {
                    "n": 12,
                    "title": "Vibe Coding in Software Development: A Multivocal Literature Review",
                    "url": "https://consensus.app/papers/details/772ef77321155db0a9f76a22319e4ac5/?utm_source=claude_desktop",
                    "authors": "Shahbaz Siddeeq et al.",
                    "year": 2026
                },
                {
                    "n": 2,
                    "title": "Vibe coding: programming through conversation with artificial intelligence",
                    "url": "https://consensus.app/papers/details/cfcc0e2049045418a3d16e9ae06a7317/?utm_source=claude_desktop",
                    "authors": "Advait Sarkar et al.",
                    "year": 2025
                },
                {
                    "n": 1,
                    "title": "Building Software by Rolling the Dice: A Qualitative Study of Vibe Coding",
                    "url": "https://consensus.app/papers/details/aad4dd3f2067533d93212a1f064e7f86/?utm_source=claude_desktop",
                    "authors": "Yi-Hung Chou et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which way of work with the agent fits this finance spreadsheet best?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-99",
            "claim": "Agents that build a whole spreadsheet model from a request fall short of professional modeling standards, and the result degrades once the model chains more than a few calculations",
            "grade": "moderate",
            "boundary": "WorkstreamBench, 18 agents on end-to-end finance spreadsheet tasks in 2026. A 2026 study of GPT models on small problem statements and the Wall task, with inconsistent models. A 2025 evaluation of ChatGPT on spreadsheet modeling assessments",
            "role": "key",
            "sources": [
                {
                    "n": 132,
                    "title": "WorkstreamBench: Evaluating LLM Agents on End-to-End Spreadsheet Tasks in Finance",
                    "url": "https://consensus.app/papers/details/c0a114b7f03d56bc97bfba4301dcfe6c/?utm_source=claude_desktop",
                    "authors": "Thomson Yen et al.",
                    "year": 2026
                },
                {
                    "n": 133,
                    "title": "Spreadsheet Modeling Experiments Using GPTs on Small Problem Statements and the Wall Task",
                    "url": "https://consensus.app/papers/details/3ca4d7db45fc5f3191d9806e2c2ec8c3/?utm_source=claude_desktop",
                    "authors": "Thomas A. Grossman et al.",
                    "year": 2026
                },
                {
                    "n": 134,
                    "title": "ChatGPT's Performance Evaluation in Spreadsheets Modelling to Inform Assessments Redesign",
                    "url": "https://consensus.app/papers/details/bae47a646fab58f3bf31b1e0b4ddc9fa/?utm_source=claude_desktop",
                    "authors": "Michelle Cheong",
                    "year": 2025
                }
            ]
        }
    ],
    "Which wish of the developers best explains their choice of agent A?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-39",
            "claim": "Experienced professional developers mostly do not vibe code with agents: they keep control of design and implementation, and use their expertise to steer the agent",
            "grade": "moderate",
            "boundary": "Field observations of 13 and a survey of 99 experienced developers using agents in 2025, with a 2025 interview study placing developers on a continuum from delegation to co-creation. Models not named",
            "role": "key",
            "sources": [
                {
                    "n": 35,
                    "title": "Professional Software Developers Don't Vibe, They Control: AI Agent Use for Coding in 2025",
                    "url": "https://consensus.app/papers/details/3a21d97df568534c9106225b8b75e8c4/?utm_source=claude_desktop",
                    "authors": "R. Huang et al.",
                    "year": 2025
                },
                {
                    "n": 9,
                    "title": "Good Vibrations? A Qualitative Study of Co-Creation, Communication, Flow, and Trust in Vibe Coding",
                    "url": "https://consensus.app/papers/details/7e2e4a87462858b8827307f23b5cddf1/?utm_source=claude_desktop",
                    "authors": "V. Pimenova et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which work on the 29 requests does the test with the developers support?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-35",
            "claim": "Even with deployment abstracted away, an LLM built and deployed working code for 71.47 percent of real prompts from non-technical users, against 88.99 percent for humans",
            "grade": "moderate",
            "boundary": "One 2025 study with GPT-4o on a function-as-a-service platform. An existing LLM app platform reached 14.55 percent on the same prompts",
            "role": "key",
            "sources": [
                {
                    "n": 32,
                    "title": "LLM4FaaS: No-Code Application Development using LLMs and FaaS",
                    "url": "https://consensus.app/papers/details/ce8cdfdc82b851378b339011375d796f/?utm_source=claude_desktop",
                    "authors": "Minghe Wang et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which wrong program did the students of group 1 most likely have?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-61",
            "claim": "Learners who meet a runnable bug in generated code tend to edit the code directly and succeed more often next attempt, while a wrong program caused by the prompt leads them to refine the prompt",
            "grade": "moderate",
            "boundary": "2,636 sessions from 917 introductory students in a 2026 prompt-centered course with injected bugs. Models not named",
            "role": "key",
            "sources": [
                {
                    "n": 54,
                    "title": "When AI Is Wrong on Purpose: How Students Respond to Buggy GenAI Code",
                    "url": "https://consensus.app/papers/details/34820a39cddd538381316e7fc5518377/?utm_source=claude_desktop",
                    "authors": "K. Riegel et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Who did they rely on to understand the code?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-46",
            "claim": "Developers in real IDE chat sessions delegate diagnosis, comprehension and validation to the AI rather than checking code and outputs themselves",
            "grade": "moderate",
            "boundary": "11,579 Cursor and GitHub Copilot sessions from 899 developers committed to public repositories, 2025 to 2026, with a 2025 grey literature review of checks delegated back to the AI",
            "role": "key",
            "sources": [
                {
                    "n": 47,
                    "title": "Programming by Chat: A Large-Scale Behavioral Analysis of 11,579 Real-World AI-Assisted IDE Sessions",
                    "url": "https://consensus.app/papers/details/be53f8f1a48755b5b6f553e577e118d1/?utm_source=claude_desktop",
                    "authors": "Ningzhi Tang et al.",
                    "year": 2026
                },
                {
                    "n": 3,
                    "title": "Vibe Coding in Practice: Motivations, Challenges, and a Future Outlook – a Grey Literature Review",
                    "url": "https://consensus.app/papers/details/25d1309b513b50aa90096f0d39d217ed/?utm_source=claude_desktop",
                    "authors": "Ahmed Fawzy et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Who often took over the checking?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-06",
            "claim": "Vibe coders mostly verify by running the app: quality assurance is often skipped, outputs are kept unmodified, or checks are delegated back to the AI, and builders rarely analyze or edit the code",
            "grade": "moderate",
            "boundary": "A 2025 grey literature review of 101 practitioner sources, a 2025 Replit think-aloud study with students, and a 2025 hackathon observing limited engagement with engineering practice. Models not named",
            "role": "key",
            "sources": [
                {
                    "n": 3,
                    "title": "Vibe Coding in Practice: Motivations, Challenges, and a Future Outlook – a Grey Literature Review",
                    "url": "https://consensus.app/papers/details/25d1309b513b50aa90096f0d39d217ed/?utm_source=claude_desktop",
                    "authors": "Ahmed Fawzy et al.",
                    "year": 2025
                },
                {
                    "n": 6,
                    "title": "Exploring Student-AI Interactions in Vibe Coding",
                    "url": "https://consensus.app/papers/details/1a7812dc8619577b979db9a616691042/?utm_source=claude_desktop",
                    "authors": "Francis Geng et al.",
                    "year": 2025
                },
                {
                    "n": 8,
                    "title": "\"Can you feel the vibes?\": An exploration of novice programmer engagement with vibe coding",
                    "url": "https://consensus.app/papers/details/baba1c37f6d85104ab0638e53b81e480/?utm_source=claude_desktop",
                    "authors": "Kiev Gama et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Who works more like most experienced professional developers work with agents, and why?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-39",
            "claim": "Experienced professional developers mostly do not vibe code with agents: they keep control of design and implementation, and use their expertise to steer the agent",
            "grade": "moderate",
            "boundary": "Field observations of 13 and a survey of 99 experienced developers using agents in 2025, with a 2025 interview study placing developers on a continuum from delegation to co-creation. Models not named",
            "role": "key",
            "sources": [
                {
                    "n": 35,
                    "title": "Professional Software Developers Don't Vibe, They Control: AI Agent Use for Coding in 2025",
                    "url": "https://consensus.app/papers/details/3a21d97df568534c9106225b8b75e8c4/?utm_source=claude_desktop",
                    "authors": "R. Huang et al.",
                    "year": 2025
                },
                {
                    "n": 9,
                    "title": "Good Vibrations? A Qualitative Study of Co-Creation, Communication, Flow, and Trust in Vibe Coding",
                    "url": "https://consensus.app/papers/details/7e2e4a87462858b8827307f23b5cddf1/?utm_source=claude_desktop",
                    "authors": "V. Pimenova et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Why can the number of ready apps be much lower than three?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-13",
            "claim": "Building a whole working application from a specification remains unreliable for frontier models: the best of 16 reached 61.8 percent of held-out workflows, Claude Opus 4.6 built a fully correct app first time in 46 percent of tasks, and project-level acceptance ran from 27.38 to 55 percent",
            "grade": "strong",
            "boundary": "Four independent 2026 benchmarks: Vibe Code Bench with 16 frontier models, ViBench with Opus 4.6 and GPT-5.2 leading, ProjDevBench with six agents, and RepoZero",
            "role": "key",
            "sources": [
                {
                    "n": 13,
                    "title": "Vibe Code Bench: Evaluating AI Models on End-to-End Web Application Development",
                    "url": "https://consensus.app/papers/details/3a5167cbba275188ab1f07f6421ce910/?utm_source=claude_desktop",
                    "authors": "H. Tran et al.",
                    "year": 2026
                },
                {
                    "n": 14,
                    "title": "ViBench: A Benchmark on Vibe Coding",
                    "url": "https://consensus.app/papers/details/4a04e957c78c590fa70438e5f521660f/?utm_source=claude_desktop",
                    "authors": "P. Zhong et al.",
                    "year": 2026
                },
                {
                    "n": 24,
                    "title": "ProjDevBench: Benchmarking AI Coding Agents on End-to-End Project Development",
                    "url": "https://consensus.app/papers/details/fdc535bca5e45ff0bb25077c6bf6aaf9/?utm_source=claude_desktop",
                    "authors": "Peng-Rui Lu et al.",
                    "year": 2026
                },
                {
                    "n": 26,
                    "title": "RepoZero: Can LLMs Generate a Code Repository from Scratch?",
                    "url": "https://consensus.app/papers/details/17c1d5bf96785e89b4df9fbdc74da0e1/?utm_source=claude_desktop",
                    "authors": "Zhao-Xi Zhang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Why can the result that appears most often still be wrong?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-74",
            "claim": "Generated code that runs can still be scientifically wrong: LAMMPS input scripts from eight LLMs passed the parser 91 percent of the time, yet only 1 of 80 scripts for the most complex prompt was fully correct",
            "grade": "moderate",
            "boundary": "One 2026 molecular dynamics evaluation of eight state-of-the-art models, a 2025 benchmark of open-source LLMs writing scientific analysis code that found frequent failures and misleading results, and a 2026 chart study in which many failures showed only after rendering. Domain-specific scientific code",
            "role": "key",
            "sources": [
                {
                    "n": 77,
                    "title": "Evaluating LLM-generated code for domain-specific languages: molecular dynamics with LAMMPS",
                    "url": "https://consensus.app/papers/details/3de8fe41aa605c18acfb634ec3724470/?utm_source=claude_desktop",
                    "authors": "Ethan W. Holbrook et al.",
                    "year": 2026
                },
                {
                    "n": 78,
                    "title": "Toward Automated and Trustworthy Scientific Analysis and Visualization with LLM-Generated Code",
                    "url": "https://consensus.app/papers/details/95ee7fe6177159c3824afb8dc30e0db8/?utm_source=claude_desktop",
                    "authors": "Apu Kumar Chakroborti et al.",
                    "year": 2025
                },
                {
                    "n": 79,
                    "title": "Generating Statistical Charts with Validation-Driven LLM Workflows",
                    "url": "https://consensus.app/papers/details/ed746e3eca2852f181d7c61b2dfe5886/?utm_source=claude_desktop",
                    "authors": "Pavlin G. Poličar et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Why did the six colleagues most likely stop their work with ChatGPT?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-25",
            "claim": "Persistent unhelpful responses drive builders to give up: 17 of 26 participants abandoned ChatGPT in a complex web task, and unhelpful responses raised the likelihood of abandonment by a factor of 11",
            "grade": "moderate",
            "boundary": "One 2024 study with ChatGPT of that year",
            "role": "key",
            "sources": [
                {
                    "n": 28,
                    "title": "\"Should I Give Up Now?\" Investigating LLM Pitfalls in Software Engineering",
                    "url": "https://consensus.app/papers/details/dad08bb768795753ac27d8ee13ddb109/?utm_source=claude_desktop",
                    "authors": "Jiessie Tie et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Why does the benchmark not support the forecast of your colleague?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-14",
            "claim": "Self-testing during generation predicts whether a generated application works, with a Pearson correlation of 0.72 against end-to-end accuracy",
            "grade": "moderate",
            "boundary": "Vibe Code Bench, 16 frontier models of 2026. Correlational. RepoZero independently names self-verification through generated tests as the critical direction",
            "role": "key",
            "sources": [
                {
                    "n": 13,
                    "title": "Vibe Code Bench: Evaluating AI Models on End-to-End Web Application Development",
                    "url": "https://consensus.app/papers/details/3a5167cbba275188ab1f07f6421ce910/?utm_source=claude_desktop",
                    "authors": "H. Tran et al.",
                    "year": 2026
                },
                {
                    "n": 26,
                    "title": "RepoZero: Can LLMs Generate a Code Repository from Scratch?",
                    "url": "https://consensus.app/papers/details/17c1d5bf96785e89b4df9fbdc74da0e1/?utm_source=claude_desktop",
                    "authors": "Zhao-Xi Zhang et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "With the AI available, how did the free code compare?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-50",
            "claim": "Builders who let the AI write freely produce code that works as well as scaffolded builders' code, but most of them cannot maintain it without the AI: 77 percent failed a maintenance task during an AI blackout, against 39 percent with an explanation gate",
            "grade": "moderate",
            "boundary": "A 2026 between-subjects experiment with 78 AI-native learners, Cursor on Claude 3.5 Sonnet, with a 2026 mixed-methods study finding non-technical users blocked at maintenance. Short tasks, not months of upkeep",
            "role": "key",
            "sources": [
                {
                    "n": 33,
                    "title": "Mitigating \"Epistemic Debt\" in Generative AI-Scaffolded Novice Programming using Metacognitive Scripts",
                    "url": "https://consensus.app/papers/details/cf176f7b162851d890159c644d769a47/?utm_source=claude_desktop",
                    "authors": "Sreecharan Sankaranarayanan",
                    "year": 2026
                },
                {
                    "n": 17,
                    "title": "From Throw-Away to Takeaway: How GenAI and Vibe Coding Accelerate Prototyping Across Technical Skill Levels",
                    "url": "https://consensus.app/papers/details/d61fd0859c28525f9aa4ebd266222457/?utm_source=claude_desktop",
                    "authors": "Charlotte Kobiella et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "With which framework do you expect the model to pass more API tests?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-18",
            "claim": "As structural requirements accumulate, agent-built backends fail more: assertion pass rates fell 27.28 points on average from baseline to fully specified tasks, with data-layer defects the leading cause",
            "grade": "moderate",
            "boundary": "80 greenfield and 20 feature tasks across eight web frameworks, 2026. Mid-tier models did well on minimal frameworks such as Flask and worse on convention-heavy ones such as Django",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "Constraint Decay: The Fragility of LLM Agents in Backend Code Generation",
                    "url": "https://consensus.app/papers/details/3fc44ce403e255d69c38aba9dd9aee20/?utm_source=claude_desktop",
                    "authors": "Francesco Dente et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "With which framework does the backend most likely pass the tests?": [
        {
            "area": "vibe_coding",
            "claimId": "vibe_coding-42",
            "claim": "Generated backends fail more in less popular or convention-heavy frameworks than in minimal ones",
            "grade": "moderate",
            "boundary": "BaxBench, 392 backend tasks in 2025 with OpenAI o1 best at 62 percent correct, and the 2026 constraint study in eight frameworks. BaxBench's exploit rates belong to `security`",
            "role": "key",
            "sources": [
                {
                    "n": 39,
                    "title": "BaxBench: Can LLMs Generate Correct and Secure Backends?",
                    "url": "https://consensus.app/papers/details/046eb2c4cf59547aacae99126b39b877/?utm_source=claude_desktop",
                    "authors": "Mark Vero et al.",
                    "year": 2025
                },
                {
                    "n": 25,
                    "title": "Constraint Decay: The Fragility of LLM Agents in Backend Code Generation",
                    "url": "https://consensus.app/papers/details/3fc44ce403e255d69c38aba9dd9aee20/?utm_source=claude_desktop",
                    "authors": "Francesco Dente et al.",
                    "year": 2026
                }
            ]
        }
    ],
};
