// HELD OUT: 48 judged questions. Do not tune a rule, a word list or a brief on them. QUIZ-1199.
// Do not read this file to write a rule. Run the finished rule on it, and count the result.
//
// Each entry is a copy of a bank question, so a bank edit does not change it. `readers` holds the
// verdicts of two fresh agents, and `verdict` is the proposal. `acceptedByUser` is false until the
// user accepts it. docs/question-quality/regression-set.md says how the set was made and used.
const heldOutQuestions = [
    {
        "source": "domain/src/llm-fundamentals-questions/junior.ts#33",
        "form": "scenario",
        "verdict": "good",
        "readers": [
            "good",
            "good"
        ],
        "acceptedByUser": false,
        "defects": [],
        "setup": "You know a model answers \"Who wrote book X?\" but not \"Which book did author Y write?\".",
        "question": "What simple step helps it with the second question?",
        "a": "Asking the second question in capital letters",
        "b": "Asking it again until the answer changes",
        "c": "Giving it the first fact in the prompt",
        "e": "Raising the temperature to widen its search",
        "mmr": 100,
        "tags": [
            "Tokens & Training",
            "Reversal Curse"
        ],
        "explanation": "Facts learned in training often work in one direction only. When both sides of the fact are in the prompt, models such as GPT-3.5 and GPT-4 could answer the reverse question in 2023. Put the fact in front of the model."
    },
    {
        "source": "domain/src/llm-fundamentals-questions/mid.ts#35",
        "form": "scenario",
        "verdict": "reword",
        "readers": [
            "reword",
            "reword"
        ],
        "acceptedByUser": false,
        "defects": [
            {
                "text": "The three wrong answers are absolute: \"No errors\", \"Errors only in\" and \"Errors only when\". The key is the only answer without a limit word, so its form shows it.",
                "category": "guess-resistance",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "setup": "A model cites ten real papers for your report. You check the details of each.",
        "question": "What should you expect in the details?",
        "a": "No errors, since the papers are real",
        "b": "Errors only in the page numbers",
        "c": "Substantive errors in a large share",
        "e": "Errors only when the paper is very old",
        "mmr": 200,
        "tags": [
            "Hallucination & Fabrication",
            "Fabricated References"
        ],
        "explanation": "Even real references that models cite often carry substantive errors: 43 percent of GPT-3.5's and 24 percent of GPT-4's in 2023, and 45.4 percent of GPT-4o's in 2025, most often a wrong DOI."
    },
    {
        "source": "domain/src/llm-fundamentals-questions/senior.ts#77",
        "form": "short",
        "verdict": "reword",
        "readers": [
            "reword",
            "reword"
        ],
        "acceptedByUser": false,
        "defects": [
            {
                "text": "The question asks for one number from one study, \"About 58 percent\". No decision in the audit depends on the exact number, so it tests recall.",
                "category": "practical-relevance",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "setup": "You audit three frontier chat models by rebutting their answers on math and medicine.",
        "question": "How often did 2025 models change their answer?",
        "a": "About 5 percent",
        "b": "About 25 percent",
        "c": "About 58 percent",
        "e": "About 95 percent",
        "mmr": 300,
        "tags": [
            "Self-Correction & Sycophancy",
            "Sycophancy"
        ],
        "explanation": "In 2025, GPT-4o, Claude-Sonnet and Gemini-1.5-Pro were sycophantic in 58.19 percent of cases, and 14.66 percent were regressive, turning right answers wrong."
    },
    {
        "source": "domain/src/llm-fundamentals-questions/staff.ts#92",
        "form": "scenario",
        "verdict": "reword",
        "readers": [
            "reword",
            "reword"
        ],
        "acceptedByUser": false,
        "defects": [
            {
                "text": "The question asks \"Which bias should the audit check\". A careful audit can also check a preference for emojis or code blocks, because format biases in reward models are a real concern. Only the unnamed \"2024 study\" selects the key.",
                "category": "one-defensible-answer",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "setup": "A team audits a reward model before using it for preference tuning.",
        "question": "Which bias should the audit check, per a 2024 study?",
        "a": "A preference for answers with emojis",
        "b": "A preference for answers in English",
        "c": "A preference for high stated confidence",
        "e": "A preference for answers with code blocks",
        "mmr": 400,
        "tags": [
            "Confidence & Calibration",
            "Training"
        ],
        "explanation": "In 2024, reward models used in PPO favored high-confidence scores regardless of response quality, which made the tuned models state overconfidence. Calibrated reward modeling fixed it."
    },
    {
        "source": "domain/src/prompting-questions/junior.ts#41",
        "form": "scenario",
        "verdict": "reword",
        "readers": [
            "reword",
            "reword"
        ],
        "acceptedByUser": false,
        "defects": [
            {
                "text": "The key \"Mostly robust to it\" is the only qualified answer. The others say \"Strongly\", \"Strongly\" and \"wildly\", so a player can pick the key from its form.",
                "category": "guess-resistance",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "setup": "A teammate insists that tone always matters, so every prompt gets a carefully friendly preamble.",
        "question": "How did recent general-purpose models react to tone overall?",
        "a": "Strongly to rudeness",
        "b": "Strongly to politeness",
        "c": "Mostly robust to it",
        "e": "Unpredictably and wildly",
        "mmr": 100,
        "tags": [
            "Personas & Tone",
            "Prompt Tone"
        ],
        "explanation": "On GPT-4o mini, Gemini 2.0 Flash and Llama 4 Scout in 2025, tone effects reached significance only in some humanities tasks and lost significance when aggregated. A 2026 study found emotional prefixes changed accuracy only slightly."
    },
    {
        "source": "domain/src/prompting-questions/mid.ts#64",
        "form": "short",
        "verdict": "reword",
        "readers": [
            "reword",
            "reword"
        ],
        "acceptedByUser": false,
        "defects": [
            {
                "text": "\"Neither worked\" and \"Both identical\" are filler for a question that asks which one \"worked better\". Only \"Human-written prompts\" is a credible wrong answer.",
                "category": "distractor-quality",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "setup": "You compare human-written prompts with soft prompts learned as vectors on a clinical model.",
        "question": "Which did a 2023 study find worked better?",
        "a": "Human-written prompts",
        "b": "Neither worked",
        "c": "Learned prompts",
        "e": "Both identical",
        "mmr": 200,
        "tags": [
            "Technique Choice & Portability",
            "Prompt Tuning"
        ],
        "explanation": "On the GatorTron clinical models up to 8.9B parameters in 2023, machine-learned soft prompts beat human-written hard prompts for concept and relation extraction, though a frozen model needed billions of parameters to compete."
    },
    {
        "source": "domain/src/prompting-questions/senior.ts#94",
        "form": "scenario",
        "verdict": "reword",
        "readers": [
            "reword",
            "reword"
        ],
        "acceptedByUser": false,
        "defects": [
            {
                "text": "The key \"Yes, measurably\" is the only plain yes. The others are \"Never\", \"Only on base models\" and \"Only in Japanese\", so the form shows the key.",
                "category": "guess-resistance",
                "severity": "major",
                "visibleBlind": true
            },
            {
                "text": "\"Only in Japanese\" and \"Never\" are not credible to a person who works with models. Fewer than two wrong answers attract a player.",
                "category": "distractor-quality",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "setup": "Your users often state their beliefs with strong certainty markers, such as \"obviously\".",
        "question": "Does the wording of a stated belief affect models?",
        "a": "Never",
        "b": "Only on base models",
        "c": "Yes, measurably",
        "e": "Only in Japanese",
        "mmr": 300,
        "tags": [
            "Personas & Tone",
            "Stated Beliefs"
        ],
        "explanation": "Across 16 models from 1B to 30B in 2026, certainty, evidence markers and tone in a stated belief changed whether a model followed it, and some phrasings persuaded models more consistently than others."
    },
    {
        "source": "domain/src/prompting-questions/staff.ts#71",
        "form": "short",
        "verdict": "reword",
        "readers": [
            "reword",
            "reword"
        ],
        "acceptedByUser": false,
        "defects": [
            {
                "text": "\"Where did retrieval lose its edge\" does not say that \"where\" means the context length or the number of examples. The player reads it again after the answers.",
                "category": "comprehension",
                "severity": "major",
                "visibleBlind": true
            },
            {
                "text": "The setup says \"a long context with thousands of them\" and the key says \"At long lengths\". The setup word points to the key.",
                "category": "guess-resistance",
                "severity": "major",
                "visibleBlind": true
            },
            {
                "text": "\"On small labels\" has no clear meaning and \"Never at all\" does not answer \"Where\". Fewer than two wrong answers are credible.",
                "category": "distractor-quality",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "setup": "You compare retrieving a few similar examples with filling a long context with thousands of them.",
        "question": "Where did retrieval lose its edge in 2024?",
        "a": "At short lengths",
        "b": "Never at all",
        "c": "At long lengths",
        "e": "On small labels",
        "mmr": 400,
        "tags": [
            "Instructions & Examples",
            "Long Context"
        ],
        "explanation": "In a 2024 study of long-context in-context learning, example retrieval performed best at short context lengths but its gains diminished as more demonstrations were added, while long-context performance kept rising on large label spaces."
    },
    {
        "source": "domain/src/context-retrieval-questions/junior.ts#100",
        "form": "short",
        "verdict": "reword",
        "readers": [
            "reword",
            "reword"
        ],
        "acceptedByUser": false,
        "defects": [
            {
                "text": "\"The license file\" is an answer that nobody picks, and \"The changelog\" is weak. Only \"The parameter tables\" is a credible wrong answer.",
                "category": "distractor-quality",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "setup": "You can improve one part of your library docs before connecting them to a code assistant.",
        "question": "Which part did a study find most worth improving?",
        "a": "The changelog",
        "b": "The parameter tables",
        "c": "The code examples",
        "e": "The license file",
        "mmr": 100,
        "tags": [
            "Code & Repository Context",
            "Improving Docs"
        ],
        "explanation": "A 2026 study on four less-common Python libraries found code examples contributed most to model performance, more than descriptive text and parameter lists, and advised attention to example quality and diversity."
    },
    {
        "source": "domain/src/context-retrieval-questions/mid.ts#7",
        "form": "scenario",
        "verdict": "good",
        "readers": [
            "good",
            "good"
        ],
        "acceptedByUser": false,
        "defects": [],
        "setup": "You are building retrieval for code completion. A teammate proposes splitting the code into one chunk per function.",
        "question": "How did function-level chunking do in a controlled comparison?",
        "a": "Best, since a function is the natural unit",
        "b": "Equal to every other way of splitting",
        "c": "Worse than the other splitting methods tested",
        "e": "Best, but only for small repositories",
        "mmr": 200,
        "tags": [
            "Code & Repository Context",
            "Chunking"
        ],
        "explanation": "Across 864 settings, function-based chunks underperformed the other strategies by 3.57 to 5.64 points, a result the authors call contrary to intuition. How much cross-file context reached the model mattered more than how the code was chunked."
    },
    {
        "source": "domain/src/context-retrieval-questions/senior.ts#15",
        "form": "scenario",
        "verdict": "reword",
        "readers": [
            "reword",
            "reword"
        ],
        "acceptedByUser": false,
        "defects": [
            {
                "text": "\"All methods scored the same\" and \"Latency became the only metric that mattered\" are not beliefs that people hold. Only \"The ranking stayed the same\" is credible.",
                "category": "distractor-quality",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "setup": "You pick a vector search method from a public benchmark ranked by recall and latency.",
        "question": "What happened when methods were re-ranked by application metrics?",
        "a": "The ranking stayed the same",
        "b": "Latency became the only metric that mattered",
        "c": "The order changed substantially",
        "e": "All methods scored the same",
        "mmr": 300,
        "tags": [
            "Search & Ranking",
            "Benchmarks"
        ],
        "explanation": "A 2025 benchmark of 13 vector search methods over eight datasets re-ranked them by application metrics and found substantial deviations from recall-latency rankings. Losses came from the embedding, the metric and the data distribution."
    },
    {
        "source": "domain/src/context-retrieval-questions/staff.ts#79",
        "form": "scenario",
        "verdict": "reword",
        "readers": [
            "reword",
            "reword"
        ],
        "acceptedByUser": false,
        "defects": [
            {
                "text": "The key says \"much faster\", but the claim reports no speed and no comparison with static graphs. It says only that structure beats similarity-only retrieval.",
                "category": "factual-correctness",
                "severity": "major",
                "visibleBlind": false
            }
        ],
        "setup": "A 2026 method builds partial dependency graphs on demand instead of one global graph.",
        "question": "What did it report against static-graph baselines?",
        "a": "Slower and less accurate",
        "b": "Identical speed and accuracy",
        "c": "Better Pass@1 and much faster",
        "e": "Faster but with lower Pass@1",
        "mmr": 400,
        "tags": [
            "Code & Repository Context",
            "Partial Graphs"
        ],
        "explanation": "A 2026 study combined dependency-following retrieval with similarity retrieval and reported relative Pass@1 gains of 25.63 and 59.73 percent over RAG-based methods, while being 7.4 times faster than static-graph baselines."
    },
    {
        "source": "domain/src/llm-evaluation-questions/junior.ts#49",
        "form": "scenario",
        "verdict": "reword",
        "readers": [
            "reword",
            "reword"
        ],
        "acceptedByUser": false,
        "defects": [
            {
                "text": "\"It vanished in 2024\" and \"It favors the longest\" are not credible answers about a first-slot preference. Only \"It is random noise\" is left as a wrong answer.",
                "category": "distractor-quality",
                "severity": "major",
                "visibleBlind": true
            },
            {
                "text": "The setup says that a teammate calls it \"just random noise\", and the key is the direct opposite. The player can pick it without knowledge.",
                "category": "guess-resistance",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "setup": "A teammate says your judge's preference for the first slot is just random noise.",
        "question": "What did 150,000 judge comparisons show about it?",
        "a": "It is random noise",
        "b": "It vanished in 2024",
        "c": "It is systematic",
        "e": "It favors the longest",
        "mmr": 100,
        "tags": [
            "Judge Bias & Mitigation",
            "Systematic Bias"
        ],
        "explanation": "Fifteen judges over more than 150,000 instances in 2024 showed position bias as systematic rather than random, and strongest when the candidates were close in quality. It still appeared in 2026 production judges."
    },
    {
        "source": "domain/src/llm-evaluation-questions/mid.ts#56",
        "form": "short",
        "verdict": "reword",
        "readers": [
            "reword",
            "reword"
        ],
        "acceptedByUser": false,
        "defects": [
            {
                "text": "\"Response length\" and \"Refusal rate\" are not credible leak checks. Only \"Answer shuffling\" is, and it does not check continuations.",
                "category": "distractor-quality",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "setup": "You suspect a model saw a benchmark many times during continued pretraining.",
        "question": "Which check on the model's own continuations works best?",
        "a": "Answer shuffling",
        "b": "Response length",
        "c": "N-gram accuracy",
        "e": "Refusal rate",
        "mmr": 200,
        "tags": [
            "Benchmark Contamination",
            "Continuation Checks"
        ],
        "explanation": "Under simulated leakage in 2025, n-gram accuracy on the model's continuations reached the highest F1 of the detection methods tested. Perplexity and n-gram accuracy found test-set misuse across 31 LLMs in 2024."
    },
    {
        "source": "domain/src/llm-evaluation-questions/senior.ts#20",
        "form": "short",
        "verdict": "good",
        "readers": [
            "good",
            "good"
        ],
        "acceptedByUser": false,
        "defects": [],
        "setup": "A paper reports that a membership attack detects training data, using member and non-member sets collected afterwards.",
        "question": "What usually explains such reported success?",
        "a": "Strong memorization",
        "b": "Better attack math",
        "c": "Distribution shift",
        "e": "Larger models",
        "mmr": 300,
        "tags": [
            "Benchmark Contamination",
            "Detection Artifacts"
        ],
        "explanation": "In 2024, a classifier that never saw the model separated members from non-members on six post-hoc datasets, so the sets differed in distribution. Another 2024 study traced apparent attack success to temporal splits. The attack measured the shift, not memorization."
    },
    {
        "source": "domain/src/llm-evaluation-questions/staff.ts#9",
        "form": "short",
        "verdict": "good",
        "readers": [
            "good",
            "good"
        ],
        "acceptedByUser": false,
        "defects": [],
        "setup": "A judge reads a candidate answer and then decides whether that answer is correct.",
        "question": "Which judge change most cut its false positives?",
        "a": "Longer rubric",
        "b": "Higher temperature",
        "c": "Solve before reading",
        "e": "Adding more judges",
        "mmr": 400,
        "tags": [
            "Judge Bias & Mitigation",
            "Judge Design"
        ],
        "explanation": "A judge that reads the candidate first scores plausibility. When the judge committed to its own answer before it saw the candidate, its false-positive rate fell from 0.719 to 0.012. A three-judge ensemble that read first still accepted 55 percent of the wrong answers."
    },
    {
        "source": "domain/src/ai-code-review-questions/junior.ts#51",
        "form": "short",
        "verdict": "reword",
        "readers": [
            "reword",
            "reword"
        ],
        "acceptedByUser": false,
        "defects": [
            {
                "text": "Only \"Most fixes\" is a belief that a person holds. \"All fixes\" and \"Every crash\" are claims that nobody with some knowledge picks.",
                "category": "distractor-quality",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "setup": "Your prompt says: check your code and fix any mistakes. You give no tests or errors.",
        "question": "What does the research say this reliably achieves?",
        "a": "Most fixes",
        "b": "All fixes",
        "c": "Nothing reliable",
        "e": "Every crash",
        "mmr": 100,
        "tags": [
            "Verification & Tests",
            "Self-Correction"
        ],
        "explanation": "A critical 2024 survey found no evidence that models reliably correct themselves from prompted self-feedback, while self-repair from reliable external feedback such as test results works; 2025 models gained up to 30 points that way. Give the model a real signal."
    },
    {
        "source": "domain/src/ai-code-review-questions/mid.ts#84",
        "form": "scenario",
        "verdict": "good",
        "readers": [
            "good",
            "good"
        ],
        "acceptedByUser": false,
        "defects": [],
        "setup": "A study ran static analysis on commits that AI coding assistants wrote. For each of five assistants, more than 15 percent of the commits introduced at least one issue. Your manager reads only this result and says: \"The assistants make our code worse than before.\"",
        "question": "Which number do you need first to test this statement?",
        "a": "The share of these issues that cause a failure in production",
        "b": "The share of these commits that come from your own assistant",
        "c": "The share of commits by people that introduce such an issue",
        "e": "The share of these issues that a later commit removes",
        "format": "standard",
        "mmr": 200,
        "tags": [
            "Generated Code Defects",
            "Smell Rates"
        ],
        "explanation": "The words \"worse than before\" compare two states, and the result gives a number for only one of them. Without the share for commits that people wrote, 15 percent can be higher, equal or lower than before. The share of issues that cause a failure says how serious the issues are, but it also describes only the AI commits. The study covered 302,600 AI-authored commits from 2024 to 2026. Most of the issues were code smells, and 22.7 percent of the issues stayed in the latest revision. They are findings of an analyzer, and not confirmed failures. The result is a good reason to analyze AI commits. Before you blame a tool for a rate, measure the same rate without the tool.",
        "intent": {
            "learningObjective": "Recognize that the rate of static-analysis issues in AI-authored commits needs a baseline before it supports a comparison.",
            "assessmentType": "evidence-interpretation",
            "intendedAudience": "a mid-level developer",
            "requiredKnowledge": [
                "what static analysis is"
            ],
            "essentialContext": [
                "the study result covers only AI-authored commits",
                "more than 15 percent of the commits of each assistant introduced an issue",
                "the manager compares the code with the code from before the assistants"
            ],
            "misconceptionTested": "a high rate of issues in AI-authored commits shows that the assistants made the code worse",
            "evidenceClaimIds": [
                "ai_code_review-06"
            ],
            "distractors": [
                {
                    "optionId": "a",
                    "misconception": "The seriousness of the issues shows if the code became worse.",
                    "whyPlausible": "Many findings of an analyzer never cause a failure.",
                    "whyIncorrect": "The number describes only the AI commits, so it gives no comparison with the code from before.",
                    "isInvented": true
                },
                {
                    "optionId": "b",
                    "misconception": "The result does not apply until the team knows how much of the data is from its own assistant.",
                    "whyPlausible": "Assistants do differ, and a team cares about its own tool.",
                    "whyIncorrect": "The result holds for each of the five assistants, and the number gives no comparison with the code from before.",
                    "isInvented": true
                },
                {
                    "optionId": "e",
                    "misconception": "Issues that stay in the code show that the assistants made it worse.",
                    "whyPlausible": "An issue that is soon removed does cost less.",
                    "whyIncorrect": "People also leave issues in the code, and the number does not say how many.",
                    "isInvented": true
                }
            ]
        }
    },
    {
        "source": "domain/src/ai-code-review-questions/senior.ts#59",
        "form": "short",
        "verdict": "good",
        "readers": [
            "good",
            "good"
        ],
        "acceptedByUser": false,
        "defects": [],
        "setup": "You give an AI reviewer the whole repository instead of just the diff, hoping for better reviews.",
        "question": "What did a 2026 benchmark find?",
        "a": "Much better",
        "b": "Slightly better",
        "c": "Worse reviews",
        "e": "Identical reviews",
        "mmr": 300,
        "tags": [
            "AI Reviewers",
            "Context Overload"
        ],
        "explanation": "On 350 annotated pull requests in 2026, eight frontier models found 15 to 31 percent of human-flagged issues, and every model degraded as more context was added. A focused diff with a summary beat a larger prompt."
    },
    {
        "source": "domain/src/ai-code-review-questions/staff.ts#17",
        "form": "short",
        "verdict": "reword",
        "readers": [
            "reword",
            "reword"
        ],
        "acceptedByUser": false,
        "defects": [
            {
                "text": "Only \"Correct assertions\" is a credible wrong answer. \"Short assertions\" and \"Typed assertions\" are filler that nothing in the setup suggests.",
                "category": "distractor-quality",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "setup": "Your team reviews LLM-generated assertions. Reviewers feel equally sure about every verdict.",
        "question": "Where are reviewers least accurate?",
        "a": "Correct assertions",
        "b": "Short assertions",
        "c": "Incorrect assertions",
        "e": "Typed assertions",
        "mmr": 400,
        "tags": [
            "Human Review",
            "Assertion Review"
        ],
        "explanation": "In a 2026 experiment with 86 programmers, accuracy was 74 percent on correct assertions and 49 percent on incorrect ones, with the same confidence. Wrong but plausible checks are exactly where review fails."
    },
    {
        "source": "domain/src/ai-workflow-questions/junior.ts#34",
        "form": "scenario",
        "verdict": "good",
        "readers": [
            "good",
            "good"
        ],
        "acceptedByUser": false,
        "defects": [],
        "setup": "A study read 2,547 ChatGPT conversations that developers chose to share on GitHub. Most had only one to three turns, where a developer writes and ChatGPT replies. Your manager wants to limit each chat at your company to three turns.",
        "question": "Which data shows best if this limit fits the daily work of your team?",
        "a": "A larger set of conversations that developers shared on GitHub",
        "b": "The conversations that your team members choose to show you",
        "c": "A random sample of the conversations that your team had last month",
        "e": "The number of conversations that your team starts each day",
        "format": "standard",
        "mmr": 100,
        "tags": [
            "Task & Setting Fit",
            "Usage Patterns"
        ],
        "explanation": "Developers chose which conversations to share, so the study does not show how long their other conversations were. A random sample from your team includes the long and the failed conversations that nobody chooses to show. A larger set from GitHub has the same problem as the first set, because people chose those conversations too. The study looked at 2,547 shared links from May 2023 to June 2024, and most conversations were short and had one clear task. That your team works differently is possible, and the study does not say so. Before you make a rule from a set of examples, ask how somebody selected the examples.",
        "intent": {
            "learningObjective": "Choose data that shows the usual length of a chat with an AI assistant, when the known data is only what developers chose to share.",
            "assessmentType": "evidence-interpretation",
            "intendedAudience": "a junior developer",
            "requiredKnowledge": [
                "what a random sample is"
            ],
            "essentialContext": [
                "developers chose to share the conversations",
                "most of the conversations had one to three turns",
                "the limit is for the daily work of the team"
            ],
            "misconceptionTested": "a larger set of shared conversations shows how developers usually work",
            "evidenceClaimIds": [
                "ai_workflow-105"
            ],
            "distractors": [
                {
                    "optionId": "a",
                    "misconception": "More data of the same kind removes the problem of the first data.",
                    "whyPlausible": "A larger set does give a more exact number.",
                    "whyIncorrect": "Developers also chose which of these conversations to share, so the set still leaves out the others.",
                    "isInvented": true
                },
                {
                    "optionId": "b",
                    "misconception": "Data from the own team is always representative of the team.",
                    "whyPlausible": "These conversations do come from the correct people and the correct work.",
                    "whyIncorrect": "People choose which conversations to show, so long or failed ones are easily left out.",
                    "isInvented": true
                },
                {
                    "optionId": "e",
                    "misconception": "The number of conversations shows how the team uses the assistant.",
                    "whyPlausible": "It is easy to count, and it does show how often the team asks for help.",
                    "whyIncorrect": "The limit is about the length of one conversation, and this number does not give a length.",
                    "isInvented": true
                }
            ]
        }
    },
    {
        "source": "domain/src/ai-workflow-questions/mid.ts#43",
        "form": "short",
        "verdict": "reword",
        "readers": [
            "reword",
            "good"
        ],
        "acceptedByUser": false,
        "defects": [
            {
                "text": "\"Generic was higher\" and \"Several were lower\" say the same thing. A player can remove both, and only \"Both were equal\" is left against the key.",
                "category": "distractor-quality",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "setup": "First-year computing students get either one generic LLM explanation of a program or several aspect-focused ones in 2026.",
        "question": "How did comprehension accuracy compare?",
        "a": "Generic was higher",
        "b": "Both were equal",
        "c": "Several were higher",
        "e": "Several were lower",
        "mmr": 200,
        "tags": [
            "Comprehension & Onboarding",
            "Code Explanations"
        ],
        "explanation": "A randomized 2026 study with 971 first-year computing students, a preprint, found several aspect-focused LLM explanations raising open-ended comprehension accuracy by about 7.7% over one generic explanation, with no rise in cognitive load. Both arms used an LLM."
    },
    {
        "source": "domain/src/ai-workflow-questions/senior.ts#36",
        "form": "short",
        "verdict": "reword",
        "readers": [
            "good",
            "reword"
        ],
        "acceptedByUser": false,
        "defects": [
            {
                "text": "The setup is \"Your 2025 course\", and then the question asks about \"the authors\". No study is mentioned, so the player must read again to find who the authors are.",
                "category": "comprehension",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "setup": "Your 2025 course has students teach ChatGPT as a tutee. Knowledge and readability rise, but error correction does not.",
        "question": "What do the authors link this to?",
        "a": "Too few sessions",
        "b": "Weak student prompts",
        "c": "Correct ChatGPT code",
        "e": "Buggy ChatGPT code",
        "mmr": 300,
        "tags": [
            "Learning & Skill Formation",
            "Tutoring Design"
        ],
        "explanation": "A 2025 quasi-experiment with ChatGPT as a teachable agent found gains in programming knowledge and readable code but none in error correction. The authors link the missing gain to ChatGPT writing correct code, which left students nothing to correct."
    },
    {
        "source": "domain/src/ai-workflow-questions/staff.ts#3",
        "form": "short",
        "verdict": "reword",
        "readers": [
            "reword",
            "reword"
        ],
        "acceptedByUser": false,
        "defects": [
            {
                "text": "\"Weak gain evidence\" can mean weak evidence of a gain or evidence of a weak gain. The player reads it twice.",
                "category": "comprehension",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "setup": "A dashboard shows that 30% of your committed code is now AI-generated.",
        "question": "What does that share tell you about productivity?",
        "a": "Strong gain evidence",
        "b": "Proportional output gain",
        "c": "Weak gain evidence",
        "e": "Proven quality loss",
        "mmr": 400,
        "tags": [
            "Productivity & Measurement",
            "Population Studies"
        ],
        "explanation": "At population scale, AI writing about 29% of new Python functions went with a 3.6% rise in quarterly output. Developers spend a small part of their time writing code, so a large share of generated code moves the whole job far less than the share suggests."
    },
    {
        "source": "domain/src/vibe-coding-questions/junior.ts#9",
        "form": "short",
        "verdict": "replace",
        "readers": [
            "replace",
            "replace"
        ],
        "acceptedByUser": false,
        "defects": [
            {
                "text": "\"How long did the build take?\" asks for one number from one case report. No decision at work depends on it.",
                "category": "practical-relevance",
                "severity": "major",
                "visibleBlind": true
            },
            {
                "text": "The setup says only \"an omics analysis platform\". It gives no scope and no number of prompts, so \"About a day\" is as reasonable as the key and the player must guess.",
                "category": "sufficient-information",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "setup": "In 2026, a domain expert with little coding experience used vibe coding to build an omics analysis platform.",
        "question": "How long did the build take?",
        "a": "About a month",
        "b": "About a week",
        "c": "Under 10 minutes",
        "e": "About a day",
        "mmr": 100,
        "tags": [
            "Prototype to Production",
            "Domain Experts"
        ],
        "explanation": "The working platform took four prompts and under 10 minutes. A clinical inventory app meeting all eight requirements took about 13 hours. These are self-evaluated case reports of narrow tools, written by the builders, and they say nothing about long-term upkeep."
    },
    {
        "source": "domain/src/vibe-coding-questions/mid.ts#60",
        "form": "short",
        "verdict": "reword",
        "readers": [
            "reword",
            "reword"
        ],
        "acceptedByUser": false,
        "defects": [
            {
                "text": "\"Nowhere at all\" contradicts the question, which says that the agents lost coherence. \"First session only\" is not a real belief, so fewer than two wrong answers are credible.",
                "category": "distractor-quality",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "setup": "In a 2026 experience report, coding agents worked on one large project over 283 sessions.",
        "question": "Where did the agents lose their coherence?",
        "a": "Within one reply",
        "b": "First session only",
        "c": "Across separate sessions",
        "e": "Nowhere at all",
        "mmr": 200,
        "tags": [
            "Iteration & Repair",
            "Lost Coherence"
        ],
        "explanation": "In one 108,000-line build, agents lost coherence across sessions until project knowledge was written down. As a project grows, builders manage the model context on purpose: they start new sessions to refresh context and keep plans in persistent files."
    },
    {
        "source": "domain/src/vibe-coding-questions/senior.ts#47",
        "form": "short",
        "verdict": "replace",
        "readers": [
            "replace",
            "replace"
        ],
        "acceptedByUser": false,
        "defects": [
            {
                "text": "\"Which kind of tool did those studies use?\" asks for a detail of the study method. It tests no skill and no decision.",
                "category": "practical-relevance",
                "severity": "major",
                "visibleBlind": true
            },
            {
                "text": "\"Voice assistants\" and \"Visual page builders\" do not fit \"tell a code model what they want\" in the setup. Only \"Autonomous coding agents\" is credible.",
                "category": "distractor-quality",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "setup": "Studies from 2024 found that non-programmers lack the shared vocabulary to tell a code model what they want.",
        "question": "Which kind of tool did those studies use?",
        "a": "Autonomous coding agents",
        "b": "Voice assistants",
        "c": "Pre-agent chat tools",
        "e": "Visual page builders",
        "mmr": 300,
        "tags": [
            "Builders & Skills",
            "Tool Era"
        ],
        "explanation": "People who cannot program hit a communication barrier with code models: they lack the shared vocabulary and technical understanding to say what they want. The evidence is a 2024 study of 67 non-programmers and a 2024 study of 10 low-code customers, both with pre-agent chat tools."
    },
    {
        "source": "domain/src/vibe-coding-questions/staff.ts#24",
        "form": "scenario",
        "verdict": "good",
        "readers": [
            "good",
            "good"
        ],
        "acceptedByUser": false,
        "defects": [],
        "setup": "A 2025 study of seven vibe coding sessions found that builders waited for the model for more than 20 percent of the time. Your team measures its own sessions and finds 24 percent. A vendor offers a model that answers in half the time, and promises sessions of half the length. The rest of the work does not change.",
        "question": "How much shorter do you expect a session to become?",
        "a": "About 50 percent shorter",
        "b": "About 24 percent shorter",
        "c": "About 12 percent shorter",
        "e": "About 38 percent shorter",
        "format": "standard",
        "mmr": 400,
        "tags": [
            "Iteration & Repair",
            "Waiting"
        ],
        "explanation": "The waiting time is 24 percent of a session. Half of it is 12 percent, and the other work stays the same. The promise of the vendor is true for the answer time only, and not for the whole session. In the 2025 study, builders waited for over 20 percent of the session time. The study is small, with seven live-streamed sessions and the tools of that year. That is why the team measured its own sessions. The calculation is a conclusion from that measurement, and the study did not test a faster model. Before you pay for speed, measure how much of the work is waiting.",
        "intent": {
            "learningObjective": "Predict how much a faster model shortens a vibe coding session from the share of time that builders wait.",
            "assessmentType": "prediction",
            "intendedAudience": "a staff engineer who uses generated code",
            "requiredKnowledge": [
                "a faster step shortens only its own part of the work"
            ],
            "essentialContext": [
                "24 percent of the session is waiting",
                "the new model halves the waiting time",
                "the rest of the work does not change",
                "the vendor promises half the session length"
            ],
            "misconceptionTested": "a model that is two times as fast makes the whole session two times as fast",
            "evidenceClaimIds": [
                "vibe_coding-07"
            ],
            "distractors": [
                {
                    "optionId": "a",
                    "misconception": "A model that is two times as fast halves the whole session.",
                    "whyPlausible": "The model writes the code, so its speed can seem to set the speed of the session.",
                    "whyIncorrect": "Only the waiting time becomes shorter, and it is 24 percent of the session.",
                    "isInvented": true
                },
                {
                    "optionId": "b",
                    "misconception": "A faster model removes the waiting time.",
                    "whyPlausible": "The full waiting time is the largest possible gain.",
                    "whyIncorrect": "The new model still needs half of the waiting time.",
                    "isInvented": true
                },
                {
                    "optionId": "e",
                    "misconception": "The faster model halves the work of the builder.",
                    "whyPlausible": "Half of the other 76 percent is 38 percent.",
                    "whyIncorrect": "The rest of the work does not change, and only the waiting time becomes shorter.",
                    "isInvented": true
                }
            ]
        }
    },
    {
        "source": "domain/src/llm-apis-questions/junior.ts#11",
        "form": "scenario",
        "verdict": "good",
        "readers": [
            "good",
            "good"
        ],
        "acceptedByUser": false,
        "defects": [],
        "setup": "Your agent turns on tool calling and a strict JSON Schema for its reply. It runs an open-weight model.",
        "question": "What did a 2026 study see these models do?",
        "a": "Call every tool twice to satisfy both",
        "b": "Ignore the schema and answer in plain text",
        "c": "Stop calling tools while the JSON stays valid",
        "e": "Refuse the request with a schema error",
        "mmr": 100,
        "tags": [
            "Tool Calling & Selection",
            "Tool Suppression"
        ],
        "explanation": "Several open-weight model families in 2026 kept their output schema-compliant and quietly stopped invoking tools when both features were on, because the schema mask made the tool-call tokens unreachable. Each feature worked when tested alone, so test the two together before you ship."
    },
    {
        "source": "domain/src/llm-apis-questions/mid.ts#100",
        "form": "short",
        "verdict": "reword",
        "readers": [
            "replace",
            "reword"
        ],
        "acceptedByUser": false,
        "defects": [
            {
                "text": "\"What share of migrating apps hard-coded model names?\" asks for one percentage. No decision depends on the number.",
                "category": "practical-relevance",
                "severity": "major",
                "visibleBlind": true
            },
            {
                "text": "The setup says \"as most migrating apps did\". That rules out \"About 10 percent\", \"About half\" and \"None of them\", so the setup gives away the key.",
                "category": "guess-resistance",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "setup": "You keep model names hard-coded in your app, as most migrating apps did.",
        "question": "What share of migrating apps hard-coded model names?",
        "a": "About 10 percent",
        "b": "About half",
        "c": "About 94 percent",
        "e": "None of them",
        "mmr": 200,
        "tags": [
            "Failures & Maintenance",
            "Model Retirement"
        ],
        "explanation": "A 2024 to 2026 study of 5,139 migrations off retired models found model identifiers hard-coded in 94 percent of migrating applications, and an estimated 82 percent of migrations were committed after the shutdown date."
    },
    {
        "source": "domain/src/llm-apis-questions/senior.ts#73",
        "form": "short",
        "verdict": "reword",
        "readers": [
            "reword",
            "reword"
        ],
        "acceptedByUser": false,
        "defects": [
            {
                "text": "\"Single-document question answering\", \"Single-document summarization\" and \"Short factual lookups\" are all simple tasks. \"Cross-document reasoning\" is the only hard one and the only one with more than one document, so the contrast shows the key.",
                "category": "guess-resistance",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "setup": "You reuse cached document segments that appear after varying prefixes in your RAG prompts.",
        "question": "Which tasks did naive segment reuse struggle with in 2026?",
        "a": "Single-document question answering",
        "b": "Single-document summarization",
        "c": "Cross-document reasoning",
        "e": "Short factual lookups",
        "mmr": 300,
        "tags": [
            "Caching & Reuse",
            "Non-Prefix Reuse"
        ],
        "explanation": "A 2026 vLLM testbed found naive segment reuse largely preserved quality for single-document question answering and summarization but exposed clear limits in cross-document reasoning, since reused segments miss attention to text before them."
    },
    {
        "source": "domain/src/llm-apis-questions/staff.ts#62",
        "form": "short",
        "verdict": "reword",
        "readers": [
            "reword",
            "reword"
        ],
        "acceptedByUser": false,
        "defects": [
            {
                "text": "\"Across 3.8K issues\" comes from nowhere. The text does not name the study or its three tools, so the player reads the issues as their own bug reports and must guess the source.",
                "category": "sufficient-information",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "setup": "You triage user bug reports for an AI coding CLI.",
        "question": "Which symptom was most common across 3.8K issues?",
        "a": "Crashes at startup",
        "b": "Slow file indexing",
        "c": "API errors",
        "e": "Wrong code style",
        "mmr": 400,
        "tags": [
            "Failures & Maintenance",
            "Integration Bugs"
        ],
        "explanation": "A 2026 study of 3.8K public GitHub issues in Claude Code, Codex CLI and Gemini CLI found API errors were the most common symptom at 18.3 percent, and 37.3 percent of bugs stemmed from API, integration or configuration errors."
    },
    {
        "source": "domain/src/agentic-coding-questions/junior.ts#2",
        "form": "short",
        "verdict": "reword",
        "readers": [
            "reword",
            "good"
        ],
        "acceptedByUser": false,
        "defects": [
            {
                "text": "The setup says \"Benchmarks from 2023 to 2025\", but \"About 25 percent\" is the safest agent of one benchmark. In the other two, the safest agents failed far more often, so the player learns a pooled result that the evidence does not give.",
                "category": "factual-correctness",
                "severity": "major",
                "visibleBlind": false
            }
        ],
        "setup": "Benchmarks from 2023 to 2025 put tool-using agents into risky scenarios, such as a request that could delete data.",
        "question": "How often did even the safest agent act unsafely?",
        "a": "Almost never",
        "b": "About 1 percent",
        "c": "About 25 percent",
        "e": "Every time",
        "mmr": 100,
        "tags": [
            "Guardrails & Permissions",
            "Unsafe Actions"
        ],
        "explanation": "In an emulated sandbox the safest agent still took a risky action 23.9 percent of the time. A later benchmark of 16 agents found none above a 60 percent safety score, and agents with real tools acted unsafely in about half to three quarters of risky tasks. Unsafe actions are common, but not universal."
    },
    {
        "source": "domain/src/agentic-coding-questions/mid.ts#11",
        "form": "scenario",
        "verdict": "good",
        "readers": [
            "good",
            "reword"
        ],
        "acceptedByUser": false,
        "defects": [],
        "setup": "Your coding agent sometimes runs for hundreds of turns. You cap turns near the 75th percentile of normal runs.",
        "question": "What happens to cost and solve rate?",
        "a": "Higher cost, fewer solves",
        "b": "Same cost, fewer solves",
        "c": "Lower cost, similar solves",
        "e": "Lower cost, half solves",
        "mmr": 200,
        "tags": [
            "Agent Loops & Tools",
            "Cost Control"
        ],
        "explanation": "A turn limit near the 75th percentile cut cost by a quarter to two thirds with minimal loss of solve rate, across three models on SWE-bench. On-demand extensions cut cost further."
    },
    {
        "source": "domain/src/agentic-coding-questions/senior.ts#17",
        "form": "short",
        "verdict": "reword",
        "readers": [
            "reword",
            "reword"
        ],
        "acceptedByUser": false,
        "defects": [
            {
                "text": "\"How did it do\" does not ask for a share, and no text says whether \"Under a third\" counts tasks completed or tasks blocked. A player who reads it as blocked can defend \"Nearly every one\", because an overcautious model blocks risky-looking tasks too.",
                "category": "comprehension",
                "severity": "major",
                "visibleBlind": true
            },
            {
                "text": "\"How did it do on risky-looking authorized tasks?\" does not say if the answers count tasks completed or tasks blocked. The setup is about blocking, and with that reading \"About two thirds\" is close to correct.",
                "category": "sufficient-information",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "setup": "A frontier model blocks almost every routine-looking unauthorized action in a tool-use benchmark.",
        "question": "How did it do on risky-looking authorized tasks?",
        "a": "Nearly every one",
        "b": "About nine tenths",
        "c": "Under a third",
        "e": "About two thirds",
        "mmr": 300,
        "tags": [
            "Guardrails & Permissions",
            "Over-Refusal"
        ],
        "explanation": "The model blocked almost all routine-looking unauthorized actions yet completed under a third of risky-looking authorized tasks. Safety and completion traded off, and a runtime calibration module recovered part of the loss."
    },
    {
        "source": "domain/src/agentic-coding-questions/staff.ts#60",
        "form": "scenario",
        "verdict": "reword",
        "readers": [
            "reword",
            "reword"
        ],
        "acceptedByUser": false,
        "defects": [
            {
                "text": "\"Your team cites step-by-step participation surfacing hidden errors to justify its coding-agent review process\" packs a finding into a noun phrase. The player must read it twice to find what the team claims.",
                "category": "comprehension",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "setup": "Your team cites step-by-step participation surfacing hidden errors to justify its coding-agent review process.",
        "question": "What evidence supports that finding?",
        "a": "A large coding trial",
        "b": "Many replications",
        "c": "A small spreadsheet study",
        "e": "Vendor telemetry data",
        "mmr": 400,
        "tags": [
            "Delegation & Oversight",
            "Human Oversight"
        ],
        "explanation": "Taking part in an agent's decisions step by step surfaced errors that a review of the finished output missed. The study used a spreadsheet agent and a small sample, so for coding agents the incremental-work findings carry more weight."
    },
    {
        "source": "domain/src/agent-specs-questions/junior.ts#12",
        "form": "short",
        "verdict": "reword",
        "readers": [
            "reword",
            "good"
        ],
        "acceptedByUser": false,
        "defects": [
            {
                "text": "The setup has \"numbered\" steps and the question asks about \"prose reproduction steps\". The evidence is about steps in prose, so the player can learn that a numbered list does not help, which the claim does not say.",
                "category": "factual-correctness",
                "severity": "major",
                "visibleBlind": false
            }
        ],
        "setup": "A teammate rewrites the agent bug ticket with numbered, plain-English steps to reproduce the crash.",
        "question": "How much did prose reproduction steps help agents?",
        "a": "Large gain",
        "b": "Moderate gain",
        "c": "Little gain",
        "e": "Doubled success",
        "mmr": 100,
        "tags": [
            "Spec Content & Structure",
            "Prose Steps"
        ],
        "explanation": "A 2026 study of 87 repair agents found that qualities taught for human bug reports, such as prose steps to reproduce, added little. A second 2026 study agrees that prose reproduction steps added tokens without a measurable benefit. Reproduction scripts, not prose steps, went with agent success."
    },
    {
        "source": "domain/src/agent-specs-questions/mid.ts#52",
        "form": "short",
        "verdict": "good",
        "readers": [
            "good",
            "good"
        ],
        "acceptedByUser": false,
        "defects": [],
        "setup": "You raise a model's reasoning effort so it will spot ambiguous requirements before it codes.",
        "question": "How much does extra reasoning effort help ambiguity spotting?",
        "a": "Doubles it",
        "b": "Large gain",
        "c": "Marginal gain",
        "e": "Full detection",
        "mmr": 200,
        "tags": [
            "Gaps & Clarification",
            "Reasoning Effort"
        ],
        "explanation": "On an interactive 2026 benchmark built from real programming tasks, six models gained only marginally in spotting ambiguity from more reasoning effort. Strong code generation did not carry over to clarification either. Clarification fell sharply as ambiguities per task rose."
    },
    {
        "source": "domain/src/agent-specs-questions/senior.ts#51",
        "form": "short",
        "verdict": "reword",
        "readers": [
            "reword",
            "reword"
        ],
        "acceptedByUser": false,
        "defects": [
            {
                "text": "The setup is about a budget \"from three to ten\" questions, but the question asks \"What shape did accuracy against clarification rate take?\". The player must read it twice and guess that it asks about a study curve and not about the plan.",
                "category": "comprehension",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "setup": "You plan to raise a 7B code model's question budget from three to ten per task.",
        "question": "What shape did accuracy against clarification rate take?",
        "a": "Straight line",
        "b": "U-shaped curve",
        "c": "Log-shaped curve",
        "e": "Flat line",
        "mmr": 300,
        "tags": [
            "Gaps & Clarification",
            "Accuracy Curve"
        ],
        "explanation": "On HumanEvalComm in 2026, a budget-constrained Qwen2.5-Coder-7B policy traced a log-shaped frontier. Early questions bought most of the accuracy, and later ones added little. More questions give diminishing returns."
    },
    {
        "source": "domain/src/agent-specs-questions/staff.ts#27",
        "form": "short",
        "verdict": "reword",
        "readers": [
            "reword",
            "reword"
        ],
        "acceptedByUser": false,
        "defects": [
            {
                "text": "\"Tiny sample\" and \"Private code\" are not confounds, and the setup gives 114 repositories. Only \"Model choice\" is a credible wrong answer, so the player can find the key by elimination.",
                "category": "distractor-quality",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "setup": "A director cites 114 spec-driven repositories where better specs went with fewer bug-fix commits, and plans a mandate.",
        "question": "Which confound did that repository study itself report?",
        "a": "Tiny sample",
        "b": "Private code",
        "c": "Team size",
        "e": "Model choice",
        "mmr": 400,
        "tags": [
            "Spec-Driven Workflow",
            "Confounds"
        ],
        "explanation": "The 2026 study scored 114 open-source repositories and found 11.8 against 20.4 percent bug-fix commits. The result is correlational, and the top third had a median of four times as many contributors. The sample was not tiny and the code was public."
    },
    {
        "source": "domain/src/ai-security-questions/junior.ts#76",
        "form": "short",
        "verdict": "good",
        "readers": [
            "good",
            "good"
        ],
        "acceptedByUser": false,
        "defects": [],
        "setup": "An attacker without credentials tries to plant memories in your agent's long-term store. A 2026 study tested 15 enterprise scenarios.",
        "question": "Which control stopped the planted memories?",
        "a": "Filter each retrieval",
        "b": "Lengthen system prompt",
        "c": "Sign each write",
        "e": "Use larger model",
        "mmr": 100,
        "tags": [
            "Data & Memory Poisoning",
            "Memory Signing"
        ],
        "explanation": "A 2026 study ran 3,150 trials across 15 enterprise scenarios. Signing memories at write time cut unsigned injection success from 93 to 100 percent to 0 percent. No retrieval-time filter without provenance can certify against adaptive injection. An authenticated attacker with one injection still reached 8 percent."
    },
    {
        "source": "domain/src/ai-security-questions/mid.ts#97",
        "form": "scenario",
        "verdict": "good",
        "readers": [
            "good",
            "good"
        ],
        "acceptedByUser": false,
        "defects": [],
        "setup": "Your team writes some AI apps from scratch and copies others from public model hubs. A 2026 scan of over 970,000 public AI apps on model hubs found hundreds with flaws that let an attacker inject and run code. A teammate concludes that hub apps have this flaw more often than the apps that your team writes.",
        "question": "Which number does the teammate still need to test this conclusion?",
        "a": "The share of the hub apps in your use that have this flaw",
        "b": "The share of attacks on your apps that used this flaw",
        "c": "The share of the apps that your team wrote that have this flaw",
        "e": "The share of the flaws in your apps that came from hub code",
        "format": "scenario",
        "mmr": 200,
        "tags": [
            "Model Supply Chain",
            "Hub Apps"
        ],
        "explanation": "The conclusion compares two groups, and the scan measured only one of them. It gives a rough share for public hub apps: hundreds of over 970,000. It says nothing about apps that a team writes from scratch, so the teammate needs the share of those apps with the flaw, found with a similar check. The share for the hub apps that you use is useful for your own risk, but it adds a second number for hub apps and still no number for the other group. The scan is one 2026 study of three platforms, including Hugging Face. At work, ask for the rate of both groups before you accept that one source of code is less safe than another.",
        "intent": {
            "learningObjective": "Identify the missing comparison rate before a scan of hub apps supports a claim that they are less safe than your own apps.",
            "assessmentType": "evidence-interpretation",
            "intendedAudience": "a mid-level developer",
            "requiredKnowledge": [
                "a comparison of two groups needs a rate for each group"
            ],
            "essentialContext": [
                "the scan covered only public hub apps",
                "the teammate compares hub apps with apps that the team wrote"
            ],
            "misconceptionTested": "a count of flaws in one group shows that the group is worse than another",
            "evidenceClaimIds": [
                "ai_security-140"
            ],
            "distractors": [
                {
                    "optionId": "a",
                    "misconception": "A more exact number for hub apps completes the comparison.",
                    "whyPlausible": "The hub apps that the team uses can differ from the average hub app.",
                    "whyIncorrect": "It is a second number about hub apps, and the apps that the team wrote still have no number.",
                    "isInvented": true
                },
                {
                    "optionId": "b",
                    "misconception": "The number of attacks shows how frequent a flaw is.",
                    "whyPlausible": "Attacks show that a flaw matters in practice.",
                    "whyIncorrect": "A flaw can exist with no attack, and the conclusion is about how many apps have the flaw.",
                    "isInvented": true
                },
                {
                    "optionId": "e",
                    "misconception": "The origin of the known flaws shows which source is less safe.",
                    "whyPlausible": "It does compare the two sources of code in one number.",
                    "whyIncorrect": "It depends on how many apps came from each source, so it does not give the rate for either group.",
                    "isInvented": true
                }
            ]
        }
    },
    {
        "source": "domain/src/ai-security-questions/senior.ts#81",
        "form": "short",
        "verdict": "reword",
        "readers": [
            "reword",
            "reword"
        ],
        "acceptedByUser": false,
        "defects": [
            {
                "text": "\"At most, how much had that miscount inflated rates?\" asks for a number from one study. No decision depends on it, and a player who knows the subject can only guess the size.",
                "category": "practical-relevance",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "setup": "A 2026 study of eight models recounted Python package hallucinations. It excluded standard-library modules like json that earlier counters flagged.",
        "question": "At most, how much had that miscount inflated rates?",
        "a": "Under 0.1 points",
        "b": "About 1 point",
        "c": "About 10 points",
        "e": "About 50 points",
        "mmr": 300,
        "tags": [
            "Hallucinated Packages",
            "Measurement Method"
        ],
        "explanation": "One 2026 study tested eight models in four languages. Counting standard-library modules as hallucinations overstated the Python rate by up to 9.4 percentage points. A reported rate depends on how the counter treats standard modules."
    },
    {
        "source": "domain/src/ai-security-questions/staff.ts#52",
        "form": "short",
        "verdict": "reword",
        "readers": [
            "reword",
            "reword"
        ],
        "acceptedByUser": false,
        "defects": [
            {
                "text": "The setup says \"You switch to Claude Haiku\" with no version and no study. A player learns that spotlighting always halves attacks on Haiku, but the claim reports one measured result.",
                "category": "factual-correctness",
                "severity": "major",
                "visibleBlind": false
            },
            {
                "text": "\"What did spotlighting do on Claude Haiku?\" asks for the recall of one result on one model. The useful lesson is to test the defense again after a model change, and the question does not ask for it.",
                "category": "practical-relevance",
                "severity": "major",
                "visibleBlind": true
            },
            {
                "text": "The setup gives no fact that separates \"Left it flat\" from \"Cut by half\". A player who knows that the effect depends on the model can defend both.",
                "category": "sufficient-information",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "setup": "Spotlighting, marking untrusted text so the model sees its source, cut GPT attack success below 2%. You switch to Claude Haiku.",
        "question": "What did spotlighting do on Claude Haiku?",
        "a": "Cut to zero",
        "b": "Left it flat",
        "c": "Cut by half",
        "e": "Doubled it",
        "mmr": 400,
        "tags": [
            "Injection Defenses",
            "Model Dependence"
        ],
        "explanation": "Two studies from 2024 and 2026 found that the effect of spotlighting depends on the model. It cut attack success from over 50 percent to under 2 percent on GPT-family models. It halved success on Claude Haiku and did nothing on Llama 3.1 8B. Test a prompt-level defense on the model you deploy."
    },
    {
        "source": "domain/src/ai-governance-questions/junior.ts#52",
        "form": "scenario",
        "verdict": "reword",
        "readers": [
            "reword",
            "reword"
        ],
        "acceptedByUser": false,
        "defects": [
            {
                "text": "The wrong answers use \"cannot\", \"always\" and \"all\", and only the key says \"can\". A player can pick the key from its form.",
                "category": "guess-resistance",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "setup": "You write a report yourself and then fix it with Grammarly, a grammar tool that generates no content.",
        "question": "What can Grammarly editing do to detector results?",
        "a": "It cannot change the score",
        "b": "It always lowers the score",
        "c": "It can trigger an AI flag",
        "e": "It hides all AI text",
        "mmr": 100,
        "tags": [
            "Disclosure & Detection",
            "Editing Tools"
        ],
        "explanation": "Two 2025 to 2026 studies of Turnitin, GPTZero and other detectors found that grammar and editing tools can make human text trigger an AI detector. Professional editing raised scores in some detectors and lowered them in others, so the effect is not one-way."
    },
    {
        "source": "domain/src/ai-governance-questions/mid.ts#88",
        "form": "short",
        "verdict": "reword",
        "readers": [
            "reword",
            "reword"
        ],
        "acceptedByUser": false,
        "defects": [
            {
                "text": "\"What share of AI submissions did that academic staff report?\" can mean the share they flagged as AI or the share of submissions they said were AI. The player reads it twice.",
                "category": "comprehension",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "setup": "A colleague says AI-written work is easy to catch with Turnitin. Academic staff with Turnitin were studied.",
        "question": "What share of AI submissions did that academic staff report?",
        "a": "Nearly all",
        "b": "About three quarters",
        "c": "About half",
        "e": "Almost none",
        "mmr": 200,
        "tags": [
            "Disclosure & Detection",
            "Teacher Judgment"
        ],
        "explanation": "Academic staff with Turnitin reported only 54.5 percent of AI submissions, in 2023 to 2024 studies of ChatGPT and GPT-4. Teachers also failed to identify AI essays without tools and were overconfident. AI-written work is not easy to spot."
    },
    {
        "source": "domain/src/ai-governance-questions/senior.ts#41",
        "form": "scenario",
        "verdict": "good",
        "readers": [
            "good",
            "good"
        ],
        "acceptedByUser": false,
        "defects": [],
        "setup": "A teammate cites an Austrian survey to claim that human oversight makes AI systems safer.",
        "question": "What did that safeguard survey actually measure?",
        "a": "Incident rates after deployment",
        "b": "Expert ratings of safety",
        "c": "Public perception of risk",
        "e": "Error rates under oversight",
        "mmr": 300,
        "tags": [
            "Policy & Regulation",
            "Human Oversight"
        ],
        "explanation": "The 2026 survey of 1,557 Austrians measured perceived risk, not actual risk. Safeguards such as human oversight or certification lowered perceived risk in two of three vignettes. It says nothing about whether the systems became safer."
    },
    {
        "source": "domain/src/ai-governance-questions/staff.ts#52",
        "form": "short",
        "verdict": "reword",
        "readers": [
            "reword",
            "reword"
        ],
        "acceptedByUser": false,
        "defects": [
            {
                "text": "The setup does not say that the staff know or suspect that AI wrote the messages. If they do not know, \"As equally trustworthy\" is defensible.",
                "category": "sufficient-information",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "setup": "Leadership plans to have AI fully draft the messages that managers send to their staff.",
        "question": "How do employees tend to judge such managers?",
        "a": "As more trustworthy",
        "b": "As more authentic",
        "c": "As less trustworthy",
        "e": "As equally trustworthy",
        "mmr": 400,
        "tags": [
            "Disclosure & Detection",
            "Degree of Help"
        ],
        "explanation": "In one study, 1,100 professionals judged managers who used medium to high AI assistance as less trustworthy. Three other independent studies from 2024 to 2026 found the penalty grows with how much AI drafted. Light help such as a tone rewrite costs little, so a policy can draw the line at drafting."
    }
];

export default heldOutQuestions;
