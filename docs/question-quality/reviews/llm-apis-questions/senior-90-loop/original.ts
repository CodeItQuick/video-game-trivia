const original = [{
    "source": "domain/src/llm-apis-questions/senior.ts#90",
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
    "intent": {
        "learningObjective": "Predict that a cache eviction policy with fixed parameters gets worse when the workload changes.",
        "assessmentType": "prediction",
        "intendedAudience": "a senior developer",
        "requiredKnowledge": [
            "what a prefix cache is",
            "what an eviction policy does"
        ],
        "essentialContext": [
            "the parameters of the policy are fixed",
            "the policy works well on the benchmark workload",
            "the workload is different from the benchmark"
        ],
        "misconceptionTested": "a policy that wins a benchmark also wins on each other workload",
        "evidenceClaimIds": [
            "llm_apis-117"
        ]
    },
    "explanation": "A 2026 study found fixed-parameter eviction policies could degrade by up to 2.7 times under workload mismatch, a failure its online-adaptive policy avoided while gaining 1.4 to 2.7 times on time to first token."
}];

export default original;
