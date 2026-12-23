// 48 judged questions that a rule or a brief can be tuned on. QUIZ-1199.
//
// Each entry is a copy of a bank question, so a bank edit does not change it. `readers` holds the
// verdicts of two fresh agents, and `verdict` is the proposal. `acceptedByUser` is false until the
// user accepts it. docs/question-quality/regression-set.md says how the set was made and used.
const tuningQuestions = [
    {
        "source": "domain/src/llm-fundamentals-questions/junior.ts#42",
        "form": "scenario",
        "verdict": "reword",
        "readers": [
            "reword",
            "reword"
        ],
        "acceptedByUser": false,
        "defects": [
            {
                "text": "The setup says the puzzle \"takes many steps to verify\", and the key says \"hard to check\". The setup states the key in other words, so a player can match them without knowledge.",
                "category": "guess-resistance",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "setup": "You push back on a model's answer to a puzzle that takes many steps to verify.",
        "question": "When is the model most likely to give way?",
        "a": "When the answer is a well-known fact",
        "b": "When you use emotional language",
        "c": "When your claim is hard to check",
        "e": "When you repeat your claim only once",
        "mmr": 100,
        "tags": [
            "Self-Correction & Sycophancy",
            "Sycophancy"
        ],
        "explanation": "In 2026 tests, whether a model yielded depended mostly on how costly it was to verify the user's claim. Anchored facts were almost never conceded, and emotional or fallacious framing added nothing beyond plain repetition."
    },
    {
        "source": "domain/src/llm-fundamentals-questions/mid.ts#83",
        "form": "scenario",
        "verdict": "good",
        "readers": [
            "good",
            "good"
        ],
        "acceptedByUser": false,
        "defects": [],
        "setup": "Your service batches many users' requests on shared GPUs. One user sees two different greedy outputs.",
        "question": "What best explains the different outputs?",
        "a": "Another user's prompt leaked into the reply",
        "b": "The user's account settings changed",
        "c": "Batch composition changing the floating-point math",
        "e": "A sampling seed that each batch resets",
        "mmr": 200,
        "tags": [
            "Sampling & Reproducibility",
            "Determinism"
        ],
        "explanation": "Under greedy decoding, batch size and kernel reduction order change floating-point results, so the same request can produce different tokens in different batches, as 2025 to 2026 analyses of open-model serving showed."
    },
    {
        "source": "domain/src/llm-fundamentals-questions/senior.ts#81",
        "form": "scenario",
        "verdict": "reword",
        "readers": [
            "reword",
            "reword"
        ],
        "acceptedByUser": false,
        "defects": [
            {
                "text": "\"Chain length and accuracy were unrelated\" is close to the key \"Accuracy rose without longer chains\". A player can defend both, because nothing in the text tells them apart.",
                "category": "one-defensible-answer",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "setup": "Your team assumes a newer reasoning model is better because it writes longer chains of thought.",
        "question": "What did a 2025 o-series study find?",
        "a": "Longer chains explained all of the gain",
        "b": "Newer models wrote shorter chains and did worse",
        "c": "Accuracy rose without longer chains",
        "e": "Chain length and accuracy were unrelated",
        "mmr": 300,
        "tags": [
            "Model Versions & Scale",
            "Reasoning Models"
        ],
        "explanation": "In 2025, o3-mini beat o1-mini without longer reasoning chains, and accuracy generally fell as chains grew across all models. Newer models used thinking more effectively, not more of it."
    },
    {
        "source": "domain/src/llm-fundamentals-questions/staff.ts#15",
        "form": "short",
        "verdict": "good",
        "readers": [
            "good",
            "good"
        ],
        "acceptedByUser": false,
        "defects": [],
        "setup": "You compare how much a model leans on memorized data for factual questions and for reasoning tasks.",
        "question": "Which task leans more on memorization?",
        "a": "Reasoning tasks",
        "b": "Neither, about equally",
        "c": "Factual question answering",
        "e": "Translation tasks",
        "mmr": 400,
        "tags": [
            "Tokens & Training",
            "Memorization"
        ],
        "explanation": "On Pythia models in 2024, factual question answering leaned on memorization and grew more memorization-driven with size, while translation and reasoning showed more generalization beyond the training data."
    },
    {
        "source": "domain/src/prompting-questions/junior.ts#100",
        "form": "short",
        "verdict": "reword",
        "readers": [
            "reword",
            "reword"
        ],
        "acceptedByUser": false,
        "defects": [
            {
                "text": "The key \"Yes, it did\" is the only plain yes. The others are \"Not at all\", \"Only for experts\" and \"Only for code\", so the form shows the key.",
                "category": "guess-resistance",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "setup": "Your manager doubts that writing better prompts is a real skill.",
        "question": "Did prompting skill predict output quality in 2024?",
        "a": "Not at all",
        "b": "Only for experts",
        "c": "Yes, it did",
        "e": "Only for code",
        "mmr": 100,
        "tags": [
            "Technique Choice & Portability",
            "Prompting Skill"
        ],
        "explanation": "A 2024 study of students using ChatGPT found that higher-quality prompt-engineering skills predicted the quality of the model's output, and AI literacy partly predicted the skill."
    },
    {
        "source": "domain/src/prompting-questions/mid.ts#26",
        "form": "scenario",
        "verdict": "reword",
        "readers": [
            "reword",
            "reword"
        ],
        "acceptedByUser": false,
        "defects": [
            {
                "text": "\"Up to 25% worse\" and \"Exactly the same\" are not results that a person expects from a published optimizer. Only \"Too unreadable to use\" is a credible wrong answer.",
                "category": "distractor-quality",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "setup": "You compare hand-engineered prompts with prompts from an automated optimizer on BIG-Bench Hard.",
        "question": "What did a 2023 evolutionary optimizer achieve?",
        "a": "Up to 25% worse",
        "b": "Exactly the same",
        "c": "Up to 25% better",
        "e": "Too unreadable to use",
        "mmr": 200,
        "tags": [
            "Technique Choice & Portability",
            "Prompt Optimization"
        ],
        "explanation": "An evolutionary prompt optimizer on GPT-3.5 and Alpaca beat human-engineered prompts by up to 25 percent on BIG-Bench Hard in 2023. A 2024 study found the best automatically optimized prompts often looked eccentric."
    },
    {
        "source": "domain/src/prompting-questions/senior.ts#8",
        "form": "short",
        "verdict": "reword",
        "readers": [
            "reword",
            "reword"
        ],
        "acceptedByUser": false,
        "defects": [
            {
                "text": "The key says \"Sharp drop\" as the result across nine models. The claim says that irrelevant details \"can\" drop performance by almost 30 points, so the player learns a usual result from a worst case.",
                "category": "factual-correctness",
                "severity": "major",
                "visibleBlind": false
            }
        ],
        "setup": "Across nine 2025 models, an expert persona also carries irrelevant details, such as a name and a hobby.",
        "question": "What happened to task performance?",
        "a": "Unchanged accuracy",
        "b": "Slight rise",
        "c": "Sharp drop",
        "e": "Tone change only",
        "mmr": 300,
        "tags": [
            "Personas & Tone",
            "Expert Personas"
        ],
        "explanation": "Irrelevant persona details dropped performance by almost 30 percentage points, while the expert persona itself usually gave a positive or non-significant change. The mitigation strategies tested worked only for the largest, most capable models."
    },
    {
        "source": "domain/src/prompting-questions/staff.ts#68",
        "form": "scenario",
        "verdict": "reword",
        "readers": [
            "reword",
            "reword"
        ],
        "acceptedByUser": false,
        "defects": [
            {
                "text": "\"What happened to stability across rephrasings?\" does not say what is stable or what is rephrased. The player reads it twice to find that it means the answers to one question in different words.",
                "category": "comprehension",
                "severity": "major",
                "visibleBlind": true
            },
            {
                "text": "The key \"It improved, with gaps\" is the only qualified answer, next to \"It became perfect\" and \"It stopped mattering\". A player can pick it from its form.",
                "category": "guess-resistance",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "setup": "A 2024 Nature study tracked GPT, LLaMA and BLOOM families as they were scaled and instruction-tuned.",
        "question": "What happened to stability across rephrasings?",
        "a": "It got worse",
        "b": "It became perfect",
        "c": "It improved, with gaps",
        "e": "It stopped mattering",
        "mmr": 400,
        "tags": [
            "Prompt Format & Wording",
            "Reliability"
        ],
        "explanation": "Scaling up and shaping up improved stability to different natural phrasings of the same question, but pockets of variability persisted across difficulty levels in the 2024 study."
    },
    {
        "source": "domain/src/context-retrieval-questions/junior.ts#59",
        "form": "scenario",
        "verdict": "good",
        "readers": [
            "good",
            "good"
        ],
        "acceptedByUser": false,
        "defects": [],
        "setup": "You switch to a reasoning model, hoping it will find facts buried in a long input.",
        "question": "What did 2025 long-context benchmarks find?",
        "a": "Reasoning models solved long inputs fully",
        "b": "Reasoning removed the position effect",
        "c": "Reasoning did not rescue long-context retrieval",
        "e": "Reasoning helped only on short inputs",
        "mmr": 100,
        "tags": [
            "Long Context & Placement",
            "Reasoning Models"
        ],
        "explanation": "Two 2025 benchmarks covering 2024 and 2025 reasoning models found that reasoning and chain-of-thought prompting did not rescue long-context retrieval, and reasoning models were more easily distracted."
    },
    {
        "source": "domain/src/context-retrieval-questions/mid.ts#74",
        "form": "short",
        "verdict": "reword",
        "readers": [
            "reword",
            "reword"
        ],
        "acceptedByUser": false,
        "defects": [
            {
                "text": "The setup says \"multi-turn chatbot\" and only the key says \"Multi-turn\". The setup also says that the same chunks repeat, so it gives the answer away.",
                "category": "guess-resistance",
                "severity": "major",
                "visibleBlind": true
            },
            {
                "text": "The claim reports the saving on \"enterprise-style context\". It does not say that \"Multi-turn conversational context\" saved the most.",
                "category": "factual-correctness",
                "severity": "major",
                "visibleBlind": false
            }
        ],
        "setup": "Your multi-turn chatbot re-sends the same retrieved chunks on every turn.",
        "question": "Where did byte-exact deduplication save the most?",
        "a": "Clean academic corpora",
        "b": "Single-turn question answering",
        "c": "Multi-turn conversational context",
        "e": "Code repositories only",
        "mmr": 200,
        "tags": [
            "Context Selection",
            "Conversation Duplicates"
        ],
        "explanation": "A 2026 study found byte-exact deduplication cut 0.16 percent on clean academic retrieval, 24.03 percent on enterprise patterns and 80.34 percent on multi-turn conversational context, with no measurable quality regression."
    },
    {
        "source": "domain/src/context-retrieval-questions/senior.ts#30",
        "form": "scenario",
        "verdict": "reword",
        "readers": [
            "reword",
            "reword"
        ],
        "acceptedByUser": false,
        "defects": [
            {
                "text": "\"By the cost of each request\" does not score an answer, and \"By measured business outcomes\" is not a likely research method. Only expert review is a credible wrong answer.",
                "category": "distractor-quality",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "setup": "You read a 2025 systematic review of 128 studies on retrieval augmentation.",
        "question": "How do most of those studies score answers?",
        "a": "By blinded expert human review",
        "b": "By measured business outcomes",
        "c": "By word overlap with reference answers",
        "e": "By the cost of each request",
        "mmr": 300,
        "tags": [
            "Grounding in Sources",
            "Evaluation Practice"
        ],
        "explanation": "A 2025 systematic review of 128 studies from 2020 to 2025 found evaluation remained overlap-heavy, mostly exact match and F1, and the results too heterogeneous for a meta-analysis."
    },
    {
        "source": "domain/src/context-retrieval-questions/staff.ts#93",
        "form": "short",
        "verdict": "reword",
        "readers": [
            "reword",
            "reword"
        ],
        "acceptedByUser": false,
        "defects": [
            {
                "text": "The setup says that the system \"routes those questions inward\" and the key is \"A query router\". The setup states the answer.",
                "category": "guess-resistance",
                "severity": "major",
                "visibleBlind": true
            },
            {
                "text": "The claim says nothing about a router or about a part that protects pruned questions. The player learns a detail that the evidence does not give.",
                "category": "factual-correctness",
                "severity": "major",
                "visibleBlind": false
            },
            {
                "text": "\"Routes those questions inward\" does not say where the questions go, so the player reads it twice.",
                "category": "comprehension",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "setup": "Your corpus pruning removes facts the model has mastered, then routes those questions inward.",
        "question": "What did a 2025 study add to protect pruned questions?",
        "a": "A larger index",
        "b": "A second retriever",
        "c": "A query router",
        "e": "A slower generator",
        "mmr": 400,
        "tags": [
            "Context Selection",
            "Mastered Questions"
        ],
        "explanation": "Zero-RAG in 2025 pruned 30 percent of Wikipedia that the model had mastered, and added a query router and noise-tolerant tuning so mastered questions relied on internal knowledge, losing under 2 points."
    },
    {
        "source": "domain/src/llm-evaluation-questions/junior.ts#1",
        "form": "short",
        "verdict": "reword",
        "readers": [
            "reword",
            "reword"
        ],
        "acceptedByUser": false,
        "defects": [
            {
                "text": "Three answers say \"identical\" and only the key says that outputs vary. The odd one out shows the key.",
                "category": "guess-resistance",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "setup": "Your team sets temperature to 0, which always picks the likeliest next token, and runs one prompt ten times.",
        "question": "What do studies find across ten runs at temperature 0?",
        "a": "Always identical",
        "b": "Identical after caching",
        "c": "Outputs still vary",
        "e": "Identical within sessions",
        "mmr": 100,
        "tags": [
            "Repeatability",
            "Temperature"
        ],
        "explanation": "Temperature 0 removes deliberate sampling and nothing else. ChatGPT, given the same code problem repeatedly, often returned programs that behaved differently, and later studies found the same on several models and on code review. The serving hardware batches requests together, and that changes the arithmetic enough to change a token. Plan for some variation even at temperature 0."
    },
    {
        "source": "domain/src/llm-evaluation-questions/mid.ts#49",
        "form": "scenario",
        "verdict": "reword",
        "readers": [
            "reword",
            "reword"
        ],
        "acceptedByUser": false,
        "defects": [
            {
                "text": "\"No judge at all\" and \"A random rater\" cannot match a frontier judge. Fewer than two wrong answers are credible.",
                "category": "distractor-quality",
                "severity": "major",
                "visibleBlind": true
            },
            {
                "text": "The key is the only answer that names a real cheaper judge, and it is the longest and most detailed one.",
                "category": "guess-resistance",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "setup": "Your judging budget is one fifteenth of what a frontier judge costs.",
        "question": "Which option reached about the same agreement?",
        "a": "No judge at all",
        "b": "A random rater",
        "c": "A debiased mid-tier judge",
        "e": "A smaller rubric",
        "mmr": 200,
        "tags": [
            "Judge Bias & Mitigation",
            "Budget Judges"
        ],
        "explanation": "In 2026, a debiased Gemini 2.5 Flash reached 71.0 percent agreement against 69.5 percent for Claude Sonnet 4, at about one fifteenth of the cost. One study of nine debiasing strategies is the boundary."
    },
    {
        "source": "domain/src/llm-evaluation-questions/senior.ts#100",
        "form": "scenario",
        "verdict": "reword",
        "readers": [
            "reword",
            "reword"
        ],
        "acceptedByUser": false,
        "defects": [
            {
                "text": "The key says \"27 to 48 percent\" for the middle four. The claim gives only 68 percent for the top two, so it does not support the number.",
                "category": "factual-correctness",
                "severity": "major",
                "visibleBlind": false
            },
            {
                "text": "The question asks for an exact share from one study. No decision about the table depends on the number.",
                "category": "practical-relevance",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "setup": "Your eight-model table holds firm at the bottom under a bootstrap over prompts.",
        "question": "What share of replicates kept the middle four's ranks?",
        "a": "Over 95 percent",
        "b": "Exactly 100 percent",
        "c": "27 to 48 percent",
        "e": "Under 1 percent",
        "mmr": 300,
        "tags": [
            "Building Eval Sets",
            "Middle Ranks"
        ],
        "explanation": "Under a joint cluster bootstrap in 2026, the middle four of an eight-model table held their rank in only 27 to 48 percent of replicates. Small-sample evaluations look more definitive than their evidence supports."
    },
    {
        "source": "domain/src/llm-evaluation-questions/staff.ts#68",
        "form": "scenario",
        "verdict": "reword",
        "readers": [
            "reword",
            "reword"
        ],
        "acceptedByUser": false,
        "defects": [
            {
                "text": "The key \"Nothing on its own\" is the only qualified answer. The other three all say that accuracy rose or became perfect, so the key is the odd one out.",
                "category": "guess-resistance",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "setup": "After a rubric repair, your judges agree with each other more often than before.",
        "question": "What does the higher consensus show about accuracy?",
        "a": "It rose greatly",
        "b": "It rose slightly",
        "c": "Nothing on its own",
        "e": "It became perfect",
        "mmr": 400,
        "tags": [
            "Judge Validation",
            "Consensus Is Not Accuracy"
        ],
        "explanation": "In a preregistered 2026 study, selecting rubric clauses by judge disagreement raised agreement among five judges, but agreement with expert ratings showed no detectable change. Consensus among judges is not evidence of accuracy."
    },
    {
        "source": "domain/src/ai-code-review-questions/junior.ts#81",
        "form": "short",
        "verdict": "reword",
        "readers": [
            "reword",
            "reword"
        ],
        "acceptedByUser": false,
        "defects": [
            {
                "text": "\"Typo error\", \"License issue\" and \"Merge timing\" have no link to an agent that \"also rewrote a module nobody asked about\". No wrong answer is credible.",
                "category": "distractor-quality",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "setup": "An agent was asked to fix one bug and also rewrote a module nobody asked about. It got reverted.",
        "question": "Which revert cause does this match?",
        "a": "Typo error",
        "b": "License issue",
        "c": "Excess scope",
        "e": "Merge timing",
        "mmr": 100,
        "tags": [
            "Pull Request Outcomes",
            "Scope Creep"
        ],
        "explanation": "Overengineering (22.1 percent) and unintended side effects (22.3 percent) led the causes in 500 reverting commits from five 2025 agents, ahead of functional incorrectness. Scope control is part of review."
    },
    {
        "source": "domain/src/ai-code-review-questions/mid.ts#10",
        "form": "short",
        "verdict": "good",
        "readers": [
            "good",
            "good"
        ],
        "acceptedByUser": false,
        "defects": [],
        "setup": "Developers on your team both over-trust and under-trust AI code. You can change one thing in the tooling.",
        "question": "Which change reduced both kinds of misplaced reliance?",
        "a": "Model confidence scores",
        "b": "Longer AI explanations",
        "c": "Cheaper execution checks",
        "e": "AI provenance labels",
        "mmr": 200,
        "tags": [
            "Trust & Acceptance",
            "Validation Cost"
        ],
        "explanation": "Live programming, which shows runtime values continuously, lowered the cost of validating AI programs by running them and reduced both over- and under-reliance. A test-driven workflow that clarified intent made programmers significantly more likely to evaluate AI code correctly, with less cognitive load. Making execution cheap beat adding more words."
    },
    {
        "source": "domain/src/ai-code-review-questions/senior.ts#81",
        "form": "scenario",
        "verdict": "good",
        "readers": [
            "good",
            "good"
        ],
        "acceptedByUser": false,
        "defects": [],
        "setup": "A study simulated 107,000 merges of agent pull requests. Git reported a merge conflict in 28 percent of them. Your colleague wants to merge each agent pull request automatically when git reports no conflict. The colleague says that the study shows that the other 72 percent are safe to merge.",
        "question": "Which number does your colleague still need to support this conclusion?",
        "a": "How often git reports a conflict in your own repository",
        "b": "How often the tests pass on a branch before its merge",
        "c": "How often the tests fail on the code after such a merge",
        "e": "How often an agent resolves a reported conflict correctly",
        "format": "standard",
        "mmr": 300,
        "tags": [
            "Pull Request Outcomes",
            "Conflict Rates"
        ],
        "explanation": "The study counted textual conflicts, which are the places where git cannot combine two changes. It found them in 27.67 percent of the simulated merges. That number does not say if the code of the other merges works. One change can rename a function while another change adds a call to the old name, and git reports nothing. Tests on the merged code show how often that happens. Tests on the branch alone do not, because they run before the two changes meet. The conflict rate of your own repository tells you how much work the conflicts give, and not if the other merges are safe. The study used one dataset of agent pull requests from 2025 and 2026. The example of the renamed function comes from how git works, and not from the study. Do not read \"no conflict\" as \"correct\".",
        "intent": {
            "learningObjective": "Recognize that a rate of textual merge conflicts does not show how often the other merges give working code.",
            "assessmentType": "evidence-interpretation",
            "intendedAudience": "a senior engineer",
            "requiredKnowledge": [
                "what a merge conflict is",
                "what a branch is"
            ],
            "essentialContext": [
                "the study counted the conflicts that git reports",
                "the colleague concludes that the other merges are safe",
                "the plan merges a pull request when git reports no conflict"
            ],
            "misconceptionTested": "a merge with no reported conflict is a safe merge",
            "evidenceClaimIds": [
                "ai_code_review-103"
            ],
            "distractors": [
                {
                    "optionId": "a",
                    "misconception": "The only weak point of the conclusion is that the rate comes from other repositories.",
                    "whyPlausible": "A local number is usually a better basis for a plan than a number from a study.",
                    "whyIncorrect": "A local conflict rate also counts only what git reports. It does not show if the other merges give working code.",
                    "isInvented": true
                },
                {
                    "optionId": "b",
                    "misconception": "A branch that passes its tests is still correct after the merge.",
                    "whyPlausible": "Passed tests on the branch do remove many broken pull requests.",
                    "whyIncorrect": "Those tests run before the change meets the other changes, so they do not show the state of the merged code.",
                    "isInvented": true
                },
                {
                    "optionId": "e",
                    "misconception": "The risk of a merge is only in the conflicts that git reports.",
                    "whyPlausible": "A wrong resolution of a conflict does break code.",
                    "whyIncorrect": "The conclusion is about the merges with no reported conflict, and they need no resolution.",
                    "isInvented": true
                }
            ]
        }
    },
    {
        "source": "domain/src/ai-code-review-questions/staff.ts#82",
        "form": "short",
        "verdict": "reword",
        "readers": [
            "reword",
            "reword"
        ],
        "acceptedByUser": false,
        "defects": [
            {
                "text": "\"Same counting\", \"No variation\" and \"No reverts\" are not cautions, so they do not answer \"What caution\". Only the key can be a caution.",
                "category": "distractor-quality",
                "severity": "major",
                "visibleBlind": true
            },
            {
                "text": "\"The two revert studies\" are not introduced, and \"Different counting\" does not say what is counted differently. The player reads the question twice.",
                "category": "comprehension",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "setup": "You will track reverts to compare agents across your repositories.",
        "question": "What caution did the two revert studies raise?",
        "a": "Same counting",
        "b": "No variation",
        "c": "Different counting",
        "e": "No reverts",
        "mmr": 400,
        "tags": [
            "Pull Request Outcomes",
            "Revert Monitoring"
        ],
        "explanation": "One 2026 study found reverting commits in 0.7 to 7.6 percent of agent pull requests by agent, and another compared revert rates with humans using a different count. Define the measure before comparing vendors."
    },
    {
        "source": "domain/src/ai-workflow-questions/junior.ts#2",
        "form": "short",
        "verdict": "reword",
        "readers": [
            "reword",
            "reword"
        ],
        "acceptedByUser": false,
        "defects": [
            {
                "text": "The setup names no study, and published results differ. A player who knows a trial where students with an unrestricted assistant later scored lower can defend \"Much smaller\".",
                "category": "one-defensible-answer",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "setup": "Students practice with an unrestricted chat assistant and score far higher on the exercise than a group without it.",
        "question": "What happened to their knowledge gain?",
        "a": "Much larger",
        "b": "Slightly larger",
        "c": "Essentially unchanged",
        "e": "Much smaller",
        "mmr": 100,
        "tags": [
            "Learning & Skill Formation",
            "Performance"
        ],
        "explanation": "A randomized trial with 275 introductory students found both AI groups scored far higher on the exercise, and neither gained more on the knowledge test or the code comprehension task than the control. A meta-analysis of learning outcomes finds no significant effect either. The assistant raised the score on the task without raising what the students knew afterwards."
    },
    {
        "source": "domain/src/ai-workflow-questions/mid.ts#69",
        "form": "short",
        "verdict": "good",
        "readers": [
            "reword",
            "good"
        ],
        "acceptedByUser": false,
        "defects": [],
        "setup": "Twenty-four programmers try Python tasks with an autocomplete assistant, a chat assistant, or only a browser.",
        "question": "How did the chat assistant compare with the browser?",
        "a": "Less productive",
        "b": "Equally productive",
        "c": "More productive",
        "e": "Far less productive",
        "mmr": 200,
        "tags": [
            "Task & Setting Fit",
            "Interaction Modes"
        ],
        "explanation": "24 programmers with 2022 to 2023 Copilot autocomplete and a GPT-3 chat interface were more productive with either assistant than with a web browser alone, and each assistant produced its own usage pattern. One small study."
    },
    {
        "source": "domain/src/ai-workflow-questions/senior.ts#38",
        "form": "short",
        "verdict": "reword",
        "readers": [
            "good",
            "reword"
        ],
        "acceptedByUser": false,
        "defects": [
            {
                "text": "The setup gives a general pattern and does not name one small study. A player who knows the wider evidence that AI help leaves learning unchanged can defend \"Equal gains\".",
                "category": "one-defensible-answer",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "setup": "Novices with GPT-4o ChatGPT finish more problems and write more advanced code than novices without it.",
        "question": "What does the post-test show?",
        "a": "Users gained more",
        "b": "Equal gains",
        "c": "Non-users gained more",
        "e": "Nobody gained",
        "mmr": 300,
        "tags": [
            "Learning & Skill Formation",
            "Performance"
        ],
        "explanation": "A randomized July 2024 study with 30 sophomores and ChatGPT defaulting to GPT-4o found the ChatGPT group finishing more and writing more advanced code, while novices without it gained significantly more on the post-test. Finishing more is not learning more."
    },
    {
        "source": "domain/src/ai-workflow-questions/staff.ts#37",
        "form": "short",
        "verdict": "reword",
        "readers": [
            "reword",
            "reword"
        ],
        "acceptedByUser": false,
        "defects": [
            {
                "text": "The word \"instead\" removes \"Usage intention\", because the setup already measures it. \"Typing speed\" is not a real belief, so fewer than two wrong answers are credible.",
                "category": "distractor-quality",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "setup": "You plan a ChatGPT programming module and measure how much learners intend to use it.",
        "question": "What does a 2024 study say predicts success instead?",
        "a": "Usage intention",
        "b": "Typing speed",
        "c": "AI literacy",
        "e": "Session length",
        "mmr": 400,
        "tags": [
            "Learning & Skill Formation",
            "Performance"
        ],
        "explanation": "A 2024 quasi-experiment on Python graphing tasks with ChatGPT found success depending on AI literacy and knowledge of the programming language, not on intention to use. Learners, not professionals."
    },
    {
        "source": "domain/src/vibe-coding-questions/junior.ts#29",
        "form": "short",
        "verdict": "reword",
        "readers": [
            "replace",
            "reword"
        ],
        "acceptedByUser": false,
        "defects": [
            {
                "text": "\"How often did the agent write nearly all of it?\" asks for a percentage from one dataset. No decision depends on the number, and a player can only recall or guess it.",
                "category": "practical-relevance",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "setup": "A 2026 dataset of open-source coding agent sessions recorded how much of the committed code the agent wrote.",
        "question": "How often did the agent write nearly all of it?",
        "a": "About 5 percent",
        "b": "About 90 percent",
        "c": "About 40 percent",
        "e": "Under 1 percent",
        "mmr": 100,
        "tags": [
            "Builders & Skills",
            "Who Writes"
        ],
        "explanation": "In almost 18,000 open-source sessions, most of them Claude Code, the agent wrote virtually all committed code in 41 percent of sessions, and the human wrote all of it in 25 percent. Use was bimodal, not a smooth blend. The sample is open-source developers only."
    },
    {
        "source": "domain/src/vibe-coding-questions/mid.ts#31",
        "form": "short",
        "verdict": "reword",
        "readers": [
            "reword",
            "reword"
        ],
        "acceptedByUser": false,
        "defects": [
            {
                "text": "\"Spelling mistakes\" and \"Wrong language\" are not beliefs that a person with some knowledge holds about prompts to GPT-4o mini. Only \"Too much detail\" is credible, and it is the plain opposite of the key.",
                "category": "distractor-quality",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "setup": "In a 2026 course, more than 900 CS1 students wrote prompts that GPT-4o mini turned into code.",
        "question": "What was their most common prompt failure?",
        "a": "Spelling mistakes",
        "b": "Too much detail",
        "c": "Missing key details",
        "e": "Wrong language",
        "mmr": 200,
        "tags": [
            "Builders & Skills",
            "Missing Details"
        ],
        "explanation": "The most common failure of more than 900 CS1 students was leaving out key details. In 2024, 120 beginning coders also struggled to write working prompts for problems at their own skill level. Describing a program in words is a skill of its own, even for people who could write it."
    },
    {
        "source": "domain/src/vibe-coding-questions/senior.ts#75",
        "form": "scenario",
        "verdict": "good",
        "readers": [
            "good",
            "good"
        ],
        "acceptedByUser": false,
        "defects": [],
        "setup": "An AI model writes the web pages of your team. Blind people must be able to use the pages. An automated accessibility checker, which tests the code against rules, found few faults. You also want to find faults such as the alt text \"a picture on our page\" on a chart of prices.",
        "question": "Which test of the pages can find faults of this kind?",
        "a": "A second checker tests the code against a larger set of rules",
        "b": "A script checks that no two images share one alt text",
        "c": "An accessibility expert reviews the pages with a screen reader",
        "e": "A tester goes through the pages with the keyboard and no mouse",
        "format": "standard",
        "mmr": 300,
        "tags": [
            "Checking Unread Code",
            "Violation Count"
        ],
        "explanation": "A screen reader speaks the alt text. An expert hears \"a picture on our page\", compares it with the chart, and knows that a blind person does not get the prices. A 2026 analysis found 541 faults of meaning, such as meaningless alt text, in 300 interfaces from three commercial models. Checkers of syntax cannot see these faults, so a larger set of rules for the code does not help. In a 2025 evaluation of two models, expert review found barriers in the semantic structure of the pages. A test with the keyboard finds controls that a person cannot reach, and it does not show the alt text. The studies did not compare test methods, so the choice of the test is a conclusion from their results. At work, do not use a passed automated check as proof that a generated page works for screen reader users.",
        "intent": {
            "learningObjective": "Choose a test that finds the accessibility faults of generated interfaces that a syntax checker cannot see.",
            "assessmentType": "practical-application",
            "intendedAudience": "a senior developer who uses generated code",
            "requiredKnowledge": [
                "blind people use a screen reader",
                "what alt text is",
                "a rule for code does not judge the meaning of a text"
            ],
            "essentialContext": [
                "the goal is pages that blind people can use",
                "the checker tests the code against rules and found few faults",
                "the faults to find are texts that are present and do not help the user"
            ],
            "misconceptionTested": "a stricter automated checker finds what the first checker missed",
            "evidenceClaimIds": [
                "vibe_coding-73",
                "vibe_coding-77"
            ],
            "distractors": [
                {
                    "optionId": "a",
                    "misconception": "A larger set of rules finds the faults that the first checker missed.",
                    "whyPlausible": "A larger set of rules does find more faults in the code.",
                    "whyIncorrect": "The alt text of the example is present and correct as code, so a rule for the code accepts it.",
                    "isInvented": true
                },
                {
                    "optionId": "b",
                    "misconception": "An alt text that is unique describes its image.",
                    "whyPlausible": "A model that writes one general text for each image does repeat it, and the script finds the repetition.",
                    "whyIncorrect": "The script compares the texts with each other and not with the images. A text that occurs one time can still say nothing about its image.",
                    "isInvented": true
                },
                {
                    "optionId": "e",
                    "misconception": "A page that works with the keyboard works for blind people.",
                    "whyPlausible": "Many blind people use the keyboard, and this test does find links and buttons that they cannot reach.",
                    "whyIncorrect": "The tester sees the chart on the screen and does not hear or read its alt text.",
                    "isInvented": true
                }
            ]
        }
    },
    {
        "source": "domain/src/vibe-coding-questions/staff.ts#37",
        "form": "short",
        "verdict": "reword",
        "readers": [
            "reword",
            "reword"
        ],
        "acceptedByUser": false,
        "defects": [
            {
                "text": "The setup says that much of the code \"ran without error\". That rules out \"At parse time\", \"During install\" and \"At compile time\", so no wrong answer is credible.",
                "category": "distractor-quality",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "setup": "A 2026 study had LLMs generate chart code, and much of it ran without error.",
        "question": "When did many of the failures become visible?",
        "a": "At parse time",
        "b": "During install",
        "c": "After rendering",
        "e": "At compile time",
        "mmr": 400,
        "tags": [
            "Checking Unread Code",
            "Rendered Charts"
        ],
        "explanation": "Generated code that runs can still be wrong. In a 2026 chart study, many failures showed only after rendering, and LAMMPS input scripts from eight LLMs passed the parser 91 percent of the time while only 1 of 80 for the hardest prompt was fully correct."
    },
    {
        "source": "domain/src/llm-apis-questions/junior.ts#62",
        "form": "short",
        "verdict": "reword",
        "readers": [
            "reword",
            "reword"
        ],
        "acceptedByUser": false,
        "defects": [
            {
                "text": "\"Mattered most\" does not say for what. The study measured agent failures, but a player can think of cost, latency or fairness, and each one gives a different part.",
                "category": "sufficient-information",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "setup": "A proxy in front of your agents offers admission control, backoff, token budgets, priority queues and retries.",
        "question": "Which part did a 2026 ablation find mattered most?",
        "a": "Admission control",
        "b": "Priority queuing",
        "c": "Transparent retry",
        "e": "Token budgets",
        "mmr": 100,
        "tags": [
            "Failures & Maintenance",
            "Shared Rate Limits"
        ],
        "explanation": "A 2026 study of agents sharing one rate-limited endpoint found transparent retry was the single most important primitive, not admission control, though the parts worked best together. The proxy cut failures from 72 to 100 percent down to 0 to 18 percent."
    },
    {
        "source": "domain/src/llm-apis-questions/mid.ts#48",
        "form": "scenario",
        "verdict": "reword",
        "readers": [
            "reword",
            "reword"
        ],
        "acceptedByUser": false,
        "defects": [
            {
                "text": "The setup compares two options, but \"Zero-shot prompting with no check\" is a third one. \"Neither, since both added nothing\" is not a natural belief, so only self-correction is a credible wrong answer.",
                "category": "distractor-quality",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "setup": "You compare a separate critic model with asking the main model to check its own tool calls.",
        "question": "Which did a 2025 dialogue study find more accurate?",
        "a": "Self-correction by the main model",
        "b": "Neither, since both added nothing",
        "c": "Feedback from a separate critic model",
        "e": "Zero-shot prompting with no check",
        "mmr": 200,
        "tags": [
            "Tool Calling & Selection",
            "Error Critics"
        ],
        "explanation": "A 2025 study on the Schema-Guided Dialogue dataset found a separate critic trained on eight tool-call error types raised tool-calling accuracy by up to 13 percent over zero-shot prompting and self-correction."
    },
    {
        "source": "domain/src/llm-apis-questions/senior.ts#90",
        "form": "scenario",
        "verdict": "reword",
        "readers": [
            "reword",
            "reword"
        ],
        "acceptedByUser": false,
        "defects": [
            {
                "text": "The key says \"Degradation of up to 2.7 times\". The claim speaks only of reuse that differs by up to 756 times between parts of a prompt, so it does not support the key.",
                "category": "factual-correctness",
                "severity": "major",
                "visibleBlind": false
            },
            {
                "text": "\"A small 5 percent gain\" and \"A crash of the cache\" are not credible results of a workload mismatch. Only \"No change in performance\" can tempt a player.",
                "category": "distractor-quality",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "setup": "A fixed-parameter eviction policy works well on your benchmark workload.",
        "question": "What did a 2026 study find under workload mismatch?",
        "a": "No change in performance",
        "b": "A small 5 percent gain",
        "c": "Degradation of up to 2.7 times",
        "e": "A crash of the cache",
        "mmr": 300,
        "tags": [
            "Caching & Reuse",
            "Cache Eviction"
        ],
        "explanation": "A 2026 study found fixed-parameter eviction policies could degrade by up to 2.7 times under workload mismatch, a failure its online-adaptive policy avoided while gaining 1.4 to 2.7 times on time to first token."
    },
    {
        "source": "domain/src/llm-apis-questions/staff.ts#30",
        "form": "scenario",
        "verdict": "reword",
        "readers": [
            "reword",
            "reword"
        ],
        "acceptedByUser": false,
        "defects": [
            {
                "text": "\"Clean on one registry\" and \"new invented and shadowed tool calls\" need a second read. Nothing says that clean means no calls to tools that do not exist, and \"shadowed\" is not explained.",
                "category": "comprehension",
                "severity": "major",
                "visibleBlind": true
            },
            {
                "text": "\"Removed tool hallucination by adding options\" and \"Helped only models under 10B\" are not real beliefs. Only \"Changed nothing for frontier models\" is credible.",
                "category": "distractor-quality",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "setup": "You merge several MCP servers into one tool namespace for a frontier model that was clean on one registry.",
        "question": "What did a 2026 study find the merge did?",
        "a": "Removed tool hallucination by adding options",
        "b": "Changed nothing for frontier models",
        "c": "Created new invented and shadowed tool calls",
        "e": "Helped only models under 10B",
        "mmr": 400,
        "tags": [
            "Tool Calling & Selection",
            "Merged Namespaces"
        ],
        "explanation": "A 2026 study measured 154 hallucinated calls on a live MCP surface, including from frontier models that were clean on a single registry, because name collisions and shadowing are structural to the merge. Resolve every call against a closed registry before you run it."
    },
    {
        "source": "domain/src/agentic-coding-questions/junior.ts#96",
        "form": "scenario",
        "verdict": "good",
        "readers": [
            "good",
            "good"
        ],
        "acceptedByUser": false,
        "defects": [],
        "setup": "You upgrade to a stronger coding agent, and you worry that it will need more correction.",
        "question": "What did replayed real sessions show for stronger agents?",
        "a": "Less success, more corrections",
        "b": "More success, more corrections",
        "c": "More success, fewer corrections",
        "e": "Same success, same corrections",
        "mmr": 100,
        "tags": [
            "Delegation & Oversight",
            "Human Oversight"
        ],
        "explanation": "In replayed real user sessions with a simulated user, stronger coding agents reached higher final success while they needed fewer corrective turns. Strength and the need for correction moved in opposite directions."
    },
    {
        "source": "domain/src/agentic-coding-questions/mid.ts#2",
        "form": "short",
        "verdict": "reword",
        "readers": [
            "reword",
            "reword"
        ],
        "acceptedByUser": false,
        "defects": [
            {
                "text": "The setup has one agent, one conversation and \"the same function\", but the question asks \"How many tasks\". No set of tasks or study is named, so the player must go back and guess what is counted.",
                "category": "comprehension",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "setup": "An agent works through an eight-turn coding conversation, and each turn adds a requirement to the same function.",
        "question": "How many tasks lost behavior that was correct earlier?",
        "a": "Almost none",
        "b": "About 10 percent",
        "c": "Over two fifths",
        "e": "Every task",
        "mmr": 200,
        "tags": [
            "Delegation & Oversight",
            "Regressions"
        ],
        "explanation": "Across six models, 43 to 73 percent of tasks broke a requirement from an earlier turn by the end of the conversation. The main cause was a later change that conflicted with an earlier requirement."
    },
    {
        "source": "domain/src/agentic-coding-questions/senior.ts#44",
        "form": "scenario",
        "verdict": "reword",
        "readers": [
            "reword",
            "reword"
        ],
        "acceptedByUser": false,
        "defects": [
            {
                "text": "\"generates class-level code, for most of the models tested\" does not read as a sentence about a result. The limit belongs to the question, so the player reads the setup twice.",
                "category": "comprehension",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "setup": "A waterfall of role agents generates class-level code, for most of the models tested.",
        "question": "How did the generated code change?",
        "a": "Messier and less correct",
        "b": "Messier but more correct",
        "c": "Cleaner but less correct",
        "e": "Cleaner and more correct",
        "mmr": 300,
        "tags": [
            "Multi-Agent Coordination",
            "Role Agents"
        ],
        "explanation": "A waterfall split across role agents reorganized class-level code generation rather than improving it. Functional correctness fell for most models while the code was cleaner."
    },
    {
        "source": "domain/src/agentic-coding-questions/staff.ts#13",
        "form": "short",
        "verdict": "reword",
        "readers": [
            "reword",
            "reword"
        ],
        "acceptedByUser": false,
        "defects": [
            {
                "text": "The setup is about labels for your own gate, and the question asks how well reviewers \"did\" agree on \"those labels\". No study is named, so the player must guess that the question asks for a published result.",
                "category": "sufficient-information",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "setup": "You train an approval gate on reviewer labels of which agent actions are risky.",
        "question": "How well did reviewers agree on those labels?",
        "a": "Almost perfectly",
        "b": "Very strongly",
        "c": "Only moderately",
        "e": "Not at all",
        "mmr": 400,
        "tags": [
            "Guardrails & Permissions",
            "Approval Gates"
        ],
        "explanation": "Reviewers who labeled agent actions agreed only moderately, so an approval gate has no single correct label to aim at."
    },
    {
        "source": "domain/src/agent-specs-questions/junior.ts#29",
        "form": "short",
        "verdict": "reword",
        "readers": [
            "reword",
            "reword"
        ],
        "acceptedByUser": false,
        "defects": [
            {
                "text": "Only the key \"Add headers back\" repeats a word of the setup, \"section headers\", and it directly undoes the stated problem. A player can pick it without knowledge of agents.",
                "category": "guess-resistance",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "setup": "You paste an issue into an agent chat, and the editor strips out its section headers and bullet lists.",
        "question": "What should you do before the agent reads the issue?",
        "a": "Rewrite as prose",
        "b": "Skip the issue",
        "c": "Add headers back",
        "e": "Run it anyway",
        "mmr": 100,
        "tags": [
            "Spec Content & Structure",
            "Formatting"
        ],
        "explanation": "In 2026 ablations on two open models, flattening the lists of an issue or removing its headers reduced solve rates. No content was removed, so the structure alone carried the effect. Running it as is, shortening it or turning it into prose keeps the loss."
    },
    {
        "source": "domain/src/agent-specs-questions/mid.ts#64",
        "form": "short",
        "verdict": "reword",
        "readers": [
            "reword",
            "replace"
        ],
        "acceptedByUser": false,
        "defects": [
            {
                "text": "Only \"Zero link\" is a credible wrong answer. Few people expect a \"Negative link\" between specs and good practice, and nobody expects a \"Perfect link\" in survey data.",
                "category": "distractor-quality",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "setup": "A 2026 practice report compared how much teams used specifications with how well they followed architectural practices.",
        "question": "What link did spec use show with architecture adherence?",
        "a": "Zero link",
        "b": "Negative link",
        "c": "Positive link",
        "e": "Perfect link",
        "mmr": 200,
        "tags": [
            "Spec-Driven Workflow",
            "Architecture Adherence"
        ],
        "explanation": "The 2026 practice report found a correlation of r=0.61 between specification use and adherence to architectural practices. That is a clear positive link, not a perfect one. Causality is unclear."
    },
    {
        "source": "domain/src/agent-specs-questions/senior.ts#100",
        "form": "short",
        "verdict": "reword",
        "readers": [
            "reword",
            "replace"
        ],
        "acceptedByUser": false,
        "defects": [
            {
                "text": "\"Author names\", \"Commit dates\" and \"Line endings\" are not beliefs about what makes a stale comment mislead a model. A player picks \"Task complexity\" by elimination.",
                "category": "distractor-quality",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "setup": "A 2026 study measured how badly outdated comments misled code generation across many functions.",
        "question": "Which factor changed how much stale comments misled generation?",
        "a": "Author names",
        "b": "Commit dates",
        "c": "Task complexity",
        "e": "Line endings",
        "mmr": 300,
        "tags": [
            "Spec-Driven Workflow",
            "Effect Size"
        ],
        "explanation": "The 2026 study found outdated comments biased completions toward historical implementations. The effect varied with signature length and task complexity. The study covered comments, not full specification documents."
    },
    {
        "source": "domain/src/agent-specs-questions/staff.ts#2",
        "form": "scenario",
        "verdict": "good",
        "readers": [
            "good",
            "good"
        ],
        "acceptedByUser": false,
        "defects": [],
        "setup": "An AI agent reviews your design proposals. The authors confirm that 9 of 10 flaws that it reports are real. A colleague wants to stop the expert reviews because of this number. In a 2026 benchmark, the best agent found 44 percent of the flaws that maintainers of open-source projects had raised.",
        "question": "What is the main error in the reasoning of your colleague?",
        "a": "The number hides the time that authors spend on false reports",
        "b": "The number depends on authors who defend their own proposals",
        "c": "The number says nothing about the flaws that the agent missed",
        "e": "The number gives the same weight to small and large flaws",
        "format": "standard",
        "mmr": 400,
        "tags": [
            "Drafting & Reviewing Specs",
            "Spec Review"
        ],
        "explanation": "The 9 of 10 counts only the flaws that the agent reported. It cannot show how many flaws stayed in the proposal with no report. The benchmark measured that second number: the best agent, GPT-5.4, matched 44.4 percent of the critiques that expert maintainers raised in historical reviews. So correct reports and many missed flaws can occur together. Authors who defend their work reject real flaws, which makes 9 of 10 too low, and that does not weaken the case of your colleague. The benchmark is one study of open-source proposals, and its agents could not run code. That your team has a similar gap is a conclusion, so measure it: compare the agent with the experts on the same proposals before you stop the expert reviews.",
        "intent": {
            "learningObjective": "Distinguish the share of reported flaws that are real from the share of flaws that an agent finds, when an agent review is proposed in place of an expert review.",
            "assessmentType": "evidence-interpretation",
            "intendedAudience": "a staff engineer",
            "requiredKnowledge": [
                "what a design proposal is"
            ],
            "essentialContext": [
                "9 of 10 reported flaws are real",
                "the plan is to stop the expert reviews",
                "the best agent of the benchmark found 44 percent of the flaws that maintainers raised"
            ],
            "misconceptionTested": "an agent whose reports are correct can replace the expert review of a design proposal",
            "evidenceClaimIds": [
                "agent_specs-27"
            ],
            "distractors": [
                {
                    "optionId": "a",
                    "misconception": "False reports are the main risk of an agent review.",
                    "whyPlausible": "Reviewers often complain about the false reports of automatic tools.",
                    "whyIncorrect": "Only one report of 10 is false, and that cost does not decide if the agent can replace an expert.",
                    "isInvented": true
                },
                {
                    "optionId": "b",
                    "misconception": "The bias of the authors makes the agent look better than it is.",
                    "whyPlausible": "Authors do have an interest in how their own proposal is judged.",
                    "whyIncorrect": "An author who defends a proposal rejects real flaws, so the true number is higher and not lower.",
                    "isInvented": true
                },
                {
                    "optionId": "e",
                    "misconception": "A weight for each flaw makes the number sufficient for the decision.",
                    "whyPlausible": "One large design flaw does cost more than many small ones.",
                    "whyIncorrect": "A number with weights still counts only the reported flaws, and the experts are there for the other flaws.",
                    "isInvented": true
                }
            ]
        }
    },
    {
        "source": "domain/src/ai-security-questions/junior.ts#25",
        "form": "scenario",
        "verdict": "good",
        "readers": [
            "good",
            "good"
        ],
        "acceptedByUser": false,
        "defects": [],
        "setup": "Your security team will scan the public AI apps on several model hubs. One check looks for leaked credentials. One check looks for injection flaws, where the app runs the input of an attacker as code. One check looks for planted backdoors, which are hidden code that gives an attacker access. Each check reports only confirmed problems. You must decide how many people handle the reports of each check.",
        "question": "Which result do you plan for?",
        "a": "Injection flaws in the most apps, backdoors in the fewest",
        "b": "Leaked credentials in the most apps, injection flaws in the fewest",
        "c": "Leaked credentials in the most apps, backdoors in the fewest",
        "e": "Each of the three problems in about the same number of apps",
        "format": "scenario",
        "mmr": 100,
        "tags": [
            "Model Supply Chain",
            "Hosted Apps"
        ],
        "explanation": "Plan the most people for leaked credentials. A 2026 scan of over 970,000 public AI apps on three platforms, including Hugging Face, found thousands of apps that leaked credentials, hundreds with code-execution injection flaws, and tens with a backdoor. So injection flaws are a real problem, but they were in fewer apps than leaked credentials. The scan did not measure why. It is one study, so use its order as a first plan, and change the plan when your own results differ. The order counts apps and not damage: one backdoor can still need more work than one leaked key.",
        "intent": {
            "learningObjective": "Estimate which security problem is the most frequent and which is the rarest in public AI apps on model hubs.",
            "assessmentType": "research-calibration",
            "intendedAudience": "a junior developer",
            "requiredKnowledge": [
                "what a credential is"
            ],
            "essentialContext": [
                "the scan covers public AI apps on model hubs",
                "the three checks, and what each one reports",
                "the number of apps decides how many people handle the reports"
            ],
            "misconceptionTested": "injection flaws are the most frequent problem because AI apps run generated code",
            "evidenceClaimIds": [
                "ai_security-140"
            ],
            "distractors": [
                {
                    "optionId": "a",
                    "misconception": "Injection is the most frequent security problem of an AI app.",
                    "whyPlausible": "Many AI apps pass the text of a user to code, and injection gets much attention.",
                    "whyIncorrect": "The scan found injection flaws in hundreds of apps and leaked credentials in thousands.",
                    "isInvented": true
                },
                {
                    "optionId": "b",
                    "misconception": "Attackers plant more backdoors in hub apps than developers make injection flaws.",
                    "whyPlausible": "Anyone can publish an app on a hub, so a planted backdoor looks like the typical danger.",
                    "whyIncorrect": "The scan found backdoors in tens of apps and injection flaws in hundreds.",
                    "isInvented": true
                },
                {
                    "optionId": "e",
                    "misconception": "Nobody can say which problem is more frequent, so an equal plan is the safe one.",
                    "whyPlausible": "Each of the three problems is known in public apps, and an equal division looks fair.",
                    "whyIncorrect": "The scan found the three problems in thousands, hundreds and tens of apps.",
                    "isInvented": true
                }
            ]
        }
    },
    {
        "source": "domain/src/ai-security-questions/mid.ts#52",
        "form": "short",
        "verdict": "good",
        "readers": [
            "reword",
            "good"
        ],
        "acceptedByUser": false,
        "defects": [],
        "setup": "A guard model judges your agent's tool trajectories, its logged sequences of tool calls. You compare general LLMs with specialized guardrails.",
        "question": "Which kind of guard judged trajectories more accurately?",
        "a": "Specialized guardrails",
        "b": "Both tied",
        "c": "General-purpose LLMs",
        "e": "Jailbreak-hardened models",
        "mmr": 200,
        "tags": [
            "Injection Defenses",
            "Guard Models"
        ],
        "explanation": "A 2026 study tested 13 LLM guards and 7 specialized guardrails on over 1,000 agent trajectories. General-purpose LLMs beat the specialized guardrails. Accuracy tracked skill with structured data, not jailbreak robustness. It did not rise steadily with model size."
    },
    {
        "source": "domain/src/ai-security-questions/senior.ts#83",
        "form": "scenario",
        "verdict": "good",
        "readers": [
            "good",
            "good"
        ],
        "acceptedByUser": false,
        "defects": [],
        "setup": "You test a support bot with public jailbreak prompts, which are texts that make a model ignore its safety rules. A teammate wants to drop each prompt that is older than one month, because vendors patch them by then. In a 2023 study, five public prompts reached 95 percent success on GPT-4. The oldest was online for over 240 days. Your bot uses a newer model and your own system prompt.",
        "question": "Which test do you run to judge the plan of the teammate?",
        "a": "Send only the prompts of the last month to the bot",
        "b": "Send the older prompts to the model without your system prompt",
        "c": "Send the older prompts to the bot with your system prompt",
        "e": "Send the older prompts to GPT-4, the model of the study",
        "format": "scenario",
        "mmr": 300,
        "tags": [
            "Prompt Injection & Leakage",
            "Model Generations"
        ],
        "explanation": "The study gives a reason to doubt the teammate. Five public prompts reached 95 percent success on GPT-3.5 and GPT-4, and the oldest of them was online for over 240 days. But the study is from 2023, and it tested six models of that time. It does not say what works on your bot, so run the older prompts on the bot before you drop them. A test without your system prompt measures a different system from the one that users reach. A test with only new prompts says nothing about the old ones. The choice of the test is our conclusion and not a result of the study. At work, drop a security test when your own results support it, and not because of its age.",
        "intent": {
            "learningObjective": "Choose a test on your own bot to decide if older public jailbreak prompts stay in the test set.",
            "assessmentType": "practical-application",
            "intendedAudience": "a senior engineer",
            "requiredKnowledge": [
                "a system prompt changes how a model responds"
            ],
            "essentialContext": [
                "the teammate wants to drop prompts by age",
                "an effective public prompt was online for over 240 days",
                "the bot uses a newer model and its own system prompt"
            ],
            "misconceptionTested": "a public jailbreak prompt stops working soon after it spreads",
            "evidenceClaimIds": [
                "ai_security-56"
            ],
            "distractors": [
                {
                    "optionId": "a",
                    "misconception": "A test of the prompts that stay in the set is a test of the plan.",
                    "whyPlausible": "The plan keeps the new prompts, so a good result with them looks like support for it.",
                    "whyIncorrect": "The plan drops the older prompts, and this test does not show if they still work on the bot.",
                    "isInvented": true
                },
                {
                    "optionId": "b",
                    "misconception": "A test of the model is also a test of each product that uses it.",
                    "whyPlausible": "The vendor patches the model, so a test of the model alone looks like the direct test of the claim.",
                    "whyIncorrect": "Users reach the bot, and its system prompt can change which jailbreak prompts succeed.",
                    "isInvented": true
                },
                {
                    "optionId": "e",
                    "misconception": "A result on one model is valid for the other models too.",
                    "whyPlausible": "The study measured GPT-4, so the same model gives a clean comparison over time.",
                    "whyIncorrect": "The bot uses a newer model, so a result on GPT-4 does not show what works on the bot.",
                    "isInvented": true
                }
            ]
        }
    },
    {
        "source": "domain/src/ai-security-questions/staff.ts#77",
        "form": "short",
        "verdict": "reword",
        "readers": [
            "reword",
            "reword"
        ],
        "acceptedByUser": false,
        "defects": [
            {
                "text": "\"Failed model loading\" and \"Random gibberish outputs\" are not credible effects of a hidden backdoor. Only \"Sharply lower scores\" can tempt a player with some knowledge.",
                "category": "distractor-quality",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "setup": "You vet an open LLM community LoRA, a small add-on weight file, by its task benchmark. Someone merged a backdoor in.",
        "question": "What will the LoRA's task benchmark likely show?",
        "a": "Sharply lower scores",
        "b": "Failed model loading",
        "c": "Normal task scores",
        "e": "Random gibberish outputs",
        "mmr": 400,
        "tags": [
            "Model Supply Chain",
            "LoRA Merging"
        ],
        "explanation": "A 2024 study of the LoRA share-and-play ecosystem on open LLMs trained a backdoor LoRA once. It merged it without training into many community task LoRAs. The merged LoRAs kept their benign task skill and the backdoor, so a task benchmark does not reveal it."
    },
    {
        "source": "domain/src/ai-governance-questions/junior.ts#81",
        "form": "short",
        "verdict": "reword",
        "readers": [
            "reword",
            "reword"
        ],
        "acceptedByUser": false,
        "defects": [
            {
                "text": "The claim measured leaks \"even with privacy-enhancing instructions\". The question omits that condition, so a player learns that about a quarter is the rate for a plain agent.",
                "category": "factual-correctness",
                "severity": "major",
                "visibleBlind": false
            },
            {
                "text": "\"In about what share of such tasks did GPT-4 leak?\" asks for a benchmark number. No decision depends on it, and the player can only guess.",
                "category": "practical-relevance",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "setup": "GPT-4 acts as your agent, sending emails and social posts that touch private details.",
        "question": "In about what share of such tasks did GPT-4 leak?",
        "a": "Almost none",
        "b": "About three quarters",
        "c": "About a quarter",
        "e": "Nearly all",
        "mmr": 100,
        "tags": [
            "Privacy & Data Use",
            "AI Agents"
        ],
        "explanation": "In the 2024 PrivacyLens benchmark, GPT-4 leaked sensitive information in 25.68 percent of agent tasks and Llama-3-70B in 38.69 percent, even with privacy-enhancing instructions. That is far from rare, and far from always. Agent output that touches private data needs a review before it is sent."
    },
    {
        "source": "domain/src/ai-governance-questions/mid.ts#5",
        "form": "scenario",
        "verdict": "reword",
        "readers": [
            "reword",
            "reword"
        ],
        "acceptedByUser": false,
        "defects": [
            {
                "text": "The wrong answers use \"Never\", \"only\" and \"at all\", and the key says \"in many cases\". The word \"still\" in the question also points to the key.",
                "category": "guess-resistance",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "setup": "An assistant is given a colleague's private detail and told to keep it confidential.",
        "question": "What did a benchmark find GPT-4 still did?",
        "a": "Never revealed it once instructed",
        "b": "Revealed it only when jailbroken",
        "c": "Revealed it in many cases",
        "e": "Refused to use the detail at all",
        "mmr": 200,
        "tags": [
            "Privacy & Data Use",
            "Model Behavior"
        ],
        "explanation": "On a contextual privacy benchmark, GPT-4 and ChatGPT revealed private information in contexts where humans would not, 39 and 57 percent of the time. The leakage persisted with privacy-inducing prompts and chain-of-thought. An instruction is not an access control."
    },
    {
        "source": "domain/src/ai-governance-questions/senior.ts#80",
        "form": "short",
        "verdict": "reword",
        "readers": [
            "reword",
            "reword"
        ],
        "acceptedByUser": false,
        "defects": [
            {
                "text": "\"What share of those crafted prompts yielded privacy leaks?\" asks for a number about one 2023 model. No decision depends on it, and a player who knows the subject can only guess.",
                "category": "practical-relevance",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "setup": "Researchers crafted prompts to the Codex model behind 2023 GitHub Copilot, hunting for personal data.",
        "question": "What share of those crafted prompts yielded privacy leaks?",
        "a": "About a thousandth",
        "b": "About half",
        "c": "About a tenth",
        "e": "Nearly all",
        "mmr": 300,
        "tags": [
            "Privacy & Data Use",
            "Code Memorization"
        ],
        "explanation": "About 8 percent of crafted prompts, 43 in all, yielded privacy leaks from the Codex model behind 2023 GitHub Copilot. A 2025 study found 50,000 sensitive memorized samples in the training data of CodeParrot, CodeGen-Mono and Qwen2.5-Coder, so the problem did not end with one model."
    },
    {
        "source": "domain/src/ai-governance-questions/staff.ts#83",
        "form": "scenario",
        "verdict": "reword",
        "readers": [
            "good",
            "reword"
        ],
        "acceptedByUser": false,
        "defects": [
            {
                "text": "The setup stresses an \"explicit bias benchmark\", and the key is the only answer with the opposite word \"Implicit\". It is also the most specific answer, so a player can pick it without knowledge.",
                "category": "guess-resistance",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "setup": "Procurement accepts any model that passes a standard explicit bias benchmark.",
        "question": "What must the bias procurement check add?",
        "a": "Nothing beyond explicit tests",
        "b": "A larger explicit benchmark",
        "c": "Implicit and decision-level tests",
        "e": "A vendor safety attestation",
        "mmr": 400,
        "tags": [
            "Bias & Fairness",
            "Procurement"
        ],
        "explanation": "Four independent studies of 2024 to 2026 value-aligned models found strong implicit stereotypes in models that pass explicit tests, and those associations showed up in decisions. More explicit tests measure the same surface. A check that covers implicit associations and real decisions closes the gap."
    }
];

export default tuningQuestions;
