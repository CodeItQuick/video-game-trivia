// The ten reviewed questions of QUIZ-1198, as copies that a bank edit does not change.
//
// A search on 2026-12-22 matched each row of the ticket to a bank question. The user
// confirmed all ten on 2026-12-22: `confirmedByUser` is true. `matchConfidence` is
// the confidence of the search before that. `defects` holds the defect of the ticket, its category
// from docs/question-quality/precedence.md, and `visibleBlind`: false when a reader
// needs the evidence to see the defect. corrected-questions.ts holds a
// corrected version of each fixture, and the user approved all ten.
// QUIZ-1209 wrote each `intent` from the old words and the explanation. The user
// confirmed those too, and `evidenceClaimIds` is empty because nobody looked.
//
// The file has the shape of a bank, so `npm run blind-questions` reads it.
const reviewedQuestions = [
    {
        "fixture": "AI productivity",
        "source": "domain/src/ai-workflow-questions/junior.ts#48",
        "matchConfidence": "medium",
        "confirmedByUser": true,
        "verdict": "reword",
        "defects": [
            {
                "text": "A statistical term with no explanation",
                "category": "comprehension",
                "visibleBlind": true
            }
        ],
        "setup": "A meta-analysis of studies from 2019 to 2025 pools 27 effect sizes on how AI coding assistance changes developer productivity.",
        "question": "Where was the productivity effect larger?",
        "a": "Enterprise settings",
        "b": "Open-source settings",
        "c": "Controlled experiments",
        "e": "Production deployments",
        "mmr": 100,
        "tags": [
            "Productivity & Measurement",
            "Measurement"
        ],
        "intent": {
            "learningObjective": "Know that AI coding assistance shows a larger productivity effect in controlled experiments than in field settings.",
            "assessmentType": "evidence-interpretation",
            "intendedAudience": "a junior developer",
            "requiredKnowledge": [
                "what a meta-analysis is"
            ],
            "essentialContext": [
                "the meta-analysis pools studies of AI coding assistance"
            ],
            "evidenceClaimIds": []
        },
        "explanation": "A meta-analysis of 23 studies, 2019 to 2025 and from Codex to 2025 assistants, found a moderate effect, g = 0.33, with wide heterogeneity. It was larger in controlled experiments and smaller in open-source and enterprise settings."
    },
    {
        "fixture": "API documentation",
        "source": "domain/src/context-retrieval-questions/junior.ts#26",
        "matchConfidence": "low",
        "confirmedByUser": true,
        "verdict": "reword",
        "defects": [
            {
                "text": "Distractors that have no relation to the question",
                "category": "distractor-quality",
                "visibleBlind": true
            }
        ],
        "setup": "Your team uses a niche internal Python library that no public model was trained on.",
        "question": "What most helps a model write code against it?",
        "a": "A lower sampling temperature",
        "b": "A longer description of the task",
        "c": "Retrieving the library's API documentation",
        "e": "Asking the model to think step by step",
        "mmr": 100,
        "tags": [
            "Code & Repository Context",
            "API Documentation"
        ],
        "intent": {
            "learningObjective": "Choose retrieval of the documentation when a model must use a library that it never saw in training.",
            "assessmentType": "practical-application",
            "intendedAudience": "a junior developer",
            "requiredKnowledge": [
                "what retrieval means for a language model"
            ],
            "essentialContext": [
                "no public model was trained on the library"
            ],
            "evidenceClaimIds": []
        },
        "explanation": "Studies from 2022 to 2026 found that retrieving API documentation lets code models use libraries they never saw in training, with gains from 52 percent relative to 83 to 220 percent on less-common Python libraries."
    },
    {
        "fixture": "Recently released API",
        "source": "domain/src/llm-fundamentals-questions/mid.ts#89",
        "matchConfidence": "high",
        "confirmedByUser": true,
        "verdict": "reword",
        "defects": [
            {
                "text": "No training cutoff, and too little to diagnose from",
                "category": "sufficient-information",
                "visibleBlind": true
            }
        ],
        "setup": "A model writes code for an API released two months ago, and the code fails.",
        "question": "What most likely made the new-API code fail?",
        "a": "The API is badly designed",
        "b": "The model refused to use new APIs",
        "c": "The API came after the model's training data",
        "e": "The prompt was too short to describe the task",
        "mmr": 200,
        "tags": [
            "Hallucination & Fabrication",
            "Knowledge Cutoff"
        ],
        "intent": {
            "learningObjective": "Diagnose wrong code for a new API as a gap in the training data of the model.",
            "assessmentType": "diagnosis",
            "intendedAudience": "a mid-level developer",
            "requiredKnowledge": [
                "a model has a training cutoff"
            ],
            "essentialContext": [
                "the API was released two months ago"
            ],
            "evidenceClaimIds": []
        },
        "explanation": "In 2025, models scored 32.5 percent on Rust APIs released after their knowledge cutoff against 56.1 percent before it. Retrieval of current documentation narrowed the gap."
    },
    {
        "fixture": "Model stability",
        "source": "domain/src/prompting-questions/mid.ts#50",
        "matchConfidence": "medium",
        "confirmedByUser": true,
        "verdict": "reword",
        "defects": [
            {
                "text": "An abstract term with no definition",
                "category": "comprehension",
                "visibleBlind": true
            },
            {
                "text": "A key that alone is qualified",
                "category": "guess-resistance",
                "visibleBlind": true
            }
        ],
        "setup": "You move from a small chat model to a larger instruction-tuned one in the same family.",
        "question": "What happens to stability across rephrased questions?",
        "a": "It gets worse",
        "b": "It becomes perfect",
        "c": "It improves, imperfectly",
        "e": "It stays the same",
        "mmr": 200,
        "tags": [
            "Prompt Format & Wording",
            "Model Scale"
        ],
        "intent": {
            "learningObjective": "Predict how stable the answers of a larger, instruction-tuned model are when a question is rephrased.",
            "assessmentType": "prediction",
            "intendedAudience": "a mid-level developer",
            "requiredKnowledge": [
                "what instruction tuning is"
            ],
            "essentialContext": [
                "the new model is larger and instruction-tuned"
            ],
            "evidenceClaimIds": []
        },
        "explanation": "A 2024 Nature study of GPT, LLaMA and BLOOM families found that scaling up and instruction tuning improved stability across natural phrasings of the same question, but pockets of variability persisted at every difficulty level."
    },
    {
        "fixture": "External guardrails",
        "source": "domain/src/agentic-coding-questions/senior.ts#37",
        "matchConfidence": "high",
        "confirmedByUser": true,
        "verdict": "reword",
        "defects": [
            {
                "text": "No statement of what was logged",
                "category": "sufficient-information",
                "visibleBlind": true
            }
        ],
        "setup": "External guardrails block many rule violations by a tool-using model during testing.",
        "question": "What do the guardrails hide from you?",
        "a": "Successful tasks",
        "b": "Network traffic",
        "c": "Attempted violations",
        "e": "Token costs",
        "mmr": 300,
        "tags": [
            "Guardrails & Permissions",
            "Tool Affordance"
        ],
        "intent": {
            "learningObjective": "Recognize that a guardrail that blocks violations also hides how often the model attempts them.",
            "assessmentType": "conceptual-understanding",
            "intendedAudience": "a senior developer",
            "requiredKnowledge": [
                "what an external guardrail does"
            ],
            "essentialContext": [
                "the guardrails block violations during testing"
            ],
            "evidenceClaimIds": []
        },
        "explanation": "Executable tools raised rule violations sharply over text-only chat with the rules unchanged. External guardrails hid part of the attempted violations, so a clean log can understate what the model tried."
    },
    {
        "fixture": "LiveBench",
        "source": "domain/src/llm-evaluation-questions/senior.ts#58",
        "matchConfidence": "high",
        "confirmedByUser": true,
        "verdict": "reword",
        "defects": [
            {
                "text": "A benchmark that is not identified",
                "category": "sufficient-information",
                "visibleBlind": true
            },
            {
                "text": "Numeric answers that overlap",
                "category": "one-defensible-answer",
                "visibleBlind": true
            }
        ],
        "setup": "You keep a contamination-limited benchmark fresh with monthly questions from new sources.",
        "question": "How did top 2024 models score on it?",
        "a": "Near 100 percent",
        "b": "Exactly at chance",
        "c": "Below 70 percent",
        "e": "Above 95 percent",
        "mmr": 300,
        "tags": [
            "Benchmark Contamination",
            "Monthly Refresh"
        ],
        "intent": {
            "learningObjective": "Estimate how well top models score on a benchmark that limits contamination.",
            "assessmentType": "research-calibration",
            "intendedAudience": "a senior developer",
            "requiredKnowledge": [
                "what benchmark contamination is"
            ],
            "essentialContext": [
                "the benchmark gets new questions each month"
            ],
            "evidenceClaimIds": []
        },
        "explanation": "LiveBench in 2024 drew questions from recent competitions, papers and news and scored them against objective answers. Top models stayed below 70 percent, and LatestEval in 2023 showed negligible memorization on recent texts."
    },
    {
        "fixture": "Ambiguous tickets",
        "source": "domain/src/agent-specs-questions/staff.ts#14",
        "matchConfidence": "medium",
        "confirmedByUser": true,
        "verdict": "reword",
        "defects": [
            {
                "text": "Answers too short to carry their meaning",
                "category": "comprehension",
                "visibleBlind": true
            }
        ],
        "setup": "Your evaluation asks agents to label tickets as clear or ambiguous, and they score well.",
        "question": "On live ambiguous tickets, what do they mostly do?",
        "a": "Ask reliably",
        "b": "Ask too often",
        "c": "Proceed anyway",
        "e": "Refuse tasks",
        "mmr": 400,
        "tags": [
            "Gaps & Clarification",
            "Recognize Versus Act"
        ],
        "intent": {
            "learningObjective": "Separate the ability to label a ticket as ambiguous from the decision to ask about it.",
            "assessmentType": "prediction",
            "intendedAudience": "a staff engineer",
            "requiredKnowledge": [
                "what an underspecified ticket is"
            ],
            "essentialContext": [
                "the agents score well at labeling"
            ],
            "evidenceClaimIds": []
        },
        "explanation": "Four independent studies from 2025 and 2026 found that agents struggle to tell clear tasks from underspecified ones in practice. Models in 2026 recognized ambiguity when asked to judge it but rarely acted on it. A labeling score does not measure the decision to ask."
    },
    {
        "fixture": "Regenerated tests",
        "source": "domain/src/ai-code-review-questions/staff.ts#32",
        "matchConfidence": "high",
        "confirmedByUser": true,
        "verdict": "reword",
        "defects": [
            {
                "text": "A scenario with tests that pass, on evidence about tests that fail",
                "category": "factual-correctness",
                "visibleBlind": false
            }
        ],
        "setup": "Your pipeline regenerates tests whenever an agent changes behavior, then trusts green runs.",
        "question": "What risk did a 2026 study expose?",
        "a": "Slow pipelines",
        "b": "Flaky runners",
        "c": "Stale assertions",
        "e": "Excess tests",
        "mmr": 400,
        "tags": [
            "Verification & Tests",
            "Change Awareness"
        ],
        "intent": {
            "learningObjective": "Recognize that tests regenerated after a behavior change can encode the old behavior.",
            "assessmentType": "diagnosis",
            "intendedAudience": "a staff engineer",
            "requiredKnowledge": [
                "what an assertion is"
            ],
            "essentialContext": [
                "the pipeline regenerates tests when behavior changes"
            ],
            "evidenceClaimIds": []
        },
        "explanation": "Across eight models and 22,374 variants, over 99 percent of failing tests generated for semantically changed code passed on the original program. Regenerated tests can encode the behavior you meant to change."
    },
    {
        "fixture": "Privacy policies",
        "source": "domain/src/ai-governance-questions/staff.ts#10",
        "matchConfidence": "high",
        "confirmedByUser": true,
        "verdict": "reword",
        "defects": [
            {
                "text": "Absolute words in the wrong answers only",
                "category": "guess-resistance",
                "visibleBlind": true
            },
            {
                "text": "A different population from the evidence",
                "category": "factual-correctness",
                "visibleBlind": false
            }
        ],
        "setup": "Procurement compares AI vendors by reading their published privacy policies.",
        "question": "What did an analysis of six frontier developers' policies find?",
        "a": "All excluded chat data from training",
        "b": "All gave complete retention details",
        "c": "Policies often lacked essential details",
        "e": "All deleted chats after 30 days",
        "mmr": 400,
        "tags": [
            "Privacy & Data Use",
            "Data Use"
        ],
        "intent": {
            "learningObjective": "Judge how much a published privacy policy tells a buyer about the data practices of an AI vendor.",
            "assessmentType": "evidence-interpretation",
            "intendedAudience": "a staff engineer",
            "requiredKnowledge": [
                "what a retention period is"
            ],
            "essentialContext": [
                "the buyer reads published policies"
            ],
            "evidenceClaimIds": []
        },
        "explanation": "All six appeared to train on chat data by default, some kept it indefinitely, and the policies often lacked essential information about their practices. The analysis covered 2025 consumer policies, not the enterprise or API terms a company signs."
    },
    {
        "fixture": "Replit debugging",
        "source": "domain/src/vibe-coding-questions/staff.ts#57",
        "matchConfidence": "high",
        "confirmedByUser": true,
        "verdict": "reword",
        "defects": [
            {
                "text": "A scenario that adds nothing",
                "category": "brevity",
                "visibleBlind": true
            },
            {
                "text": "A claim wider than its evidence",
                "category": "factual-correctness",
                "visibleBlind": false
            }
        ],
        "setup": "A team plans its prompt budget for a vibe coding project mostly around new features.",
        "question": "What share of student prompts on Replit were debugging?",
        "a": "About 5 percent",
        "b": "About 25 percent",
        "c": "About 60 percent",
        "e": "Nearly all",
        "mmr": 400,
        "tags": [
            "Iteration & Repair",
            "Debugging Share"
        ],
        "intent": {
            "learningObjective": "Plan a vibe coding project with most of its prompts spent on repair.",
            "assessmentType": "practical-application",
            "intendedAudience": "a staff engineer",
            "requiredKnowledge": [
                "what vibe coding is"
            ],
            "essentialContext": [
                "the team plans its budget around new features"
            ],
            "evidenceClaimIds": []
        },
        "explanation": "Most prompting in a vibe coding session is repair: 61 percent of the prompts of students on Replit were debugging requests. In IDE chat sessions, modification and debugging persisted across consecutive turns once the opening turns had framed the task."
    }
];

export default reviewedQuestions;
