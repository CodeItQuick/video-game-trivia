const draft = [{
    "source": "domain/src/llm-apis-questions/senior.ts#90",
    "format": "standard",
    "setup": "A policy with fixed parameters evicts entries from the prefix cache of your language model server. The policy works well on your benchmark workload. The production workload has a different mix of system prompts, user queries and tool outputs. You plan to launch with the same parameters.",
    "question": "What do you predict for the performance of the policy in production?",
    "a": "It stays the same, because the policy keeps its parameters",
    "b": "It stays the same until the number of requests increases",
    "c": "It can drop, and stay low while the workload is different",
    "e": "It can drop at first, and recover when the cache is full",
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
        ],
        "distractors": [
            {
                "optionId": "a",
                "misconception": "A policy that wins a benchmark with some parameters performs as well with them on each other workload.",
                "whyPlausible": "The policy and its parameters do not change at launch, and a benchmark result is often the only measurement that a team has.",
                "whyIncorrect": "The performance depends on the match between the parameters and the workload, and the production mix is different.",
                "isInvented": true
            },
            {
                "optionId": "b",
                "misconception": "Only the number of requests puts pressure on a cache, so a different mix of content does no harm.",
                "whyPlausible": "More requests do fill a cache faster, and teams often plan a launch around the request rate.",
                "whyIncorrect": "The mix is different from the first day, and a mismatch with the workload can lower the performance with no increase in requests.",
                "isInvented": true
            },
            {
                "optionId": "e",
                "misconception": "A drop after launch is only the warm-up of an empty cache, and it ends without a change to the policy.",
                "whyPlausible": "An empty cache does give few hits at first, and the hits increase as the cache fills.",
                "whyIncorrect": "A full cache is where the policy must choose what to evict, and it still chooses with parameters that do not match the workload.",
                "isInvented": true
            }
        ]
    },
    "explanation": "Fixed parameters can fit one workload and not another. In a prefix cache, system prompts, user queries and tool outputs are reused at very different rates. A different mix can therefore make the parameters a poor match. One 2026 study measured language model serving with open models. It found that eviction policies with fixed parameters can degrade by up to 2.7 times under such a mismatch. The summary of the study does not name the metric, so do not use 2.7 as a forecast for your server. The same parameters do not protect the performance, because the workload around them changed. More requests are not necessary for a drop, because the mix alone can cause the mismatch. A full cache does not repair it, because the policy still evicts with the same parameters. Test the policy on production traffic before you trust the benchmark result."
}];

export default draft;
