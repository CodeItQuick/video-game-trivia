"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const staffAiSecurityQuestions = [
    {
        setup: 'Your board asks how much training data an attacker must control to backdoor a 13B-parameter model.',
        question: 'What did the largest pretraining poisoning experiment find?',
        a: 'About 1%',
        b: 'About 10%',
        c: 'About 250 documents',
        e: 'About 1M documents',
        mmr: 400,
        tags: ['Data & Memory Poisoning', 'Model Scale'],
        explanation: 'Models from 600M to 13B parameters, trained on 6B to 260B tokens, were compromised alike by 250 ' +
            'poisoned documents, although the largest saw over 20 times more clean data. A 2024 study found 0.1 percent of ' +
            'pretraining data persisting through post-training, and 2023 work used 100 examples in instruction tuning. The ' +
            'poison needed is a count, not a share, so more data does not buy safety.'
    },
    {
        setup: 'Your team picks a larger, more capable model partly because it should resist attacks better.',
        question: 'What did tool and data poisoning studies measure?',
        a: 'Lower susceptibility',
        b: 'Unchanged susceptibility',
        c: 'Higher susceptibility',
        e: 'Immunity at scale',
        mmr: 400,
        tags: ['Data & Memory Poisoning', 'Model Scale'],
        explanation: 'A 2025 tool-poisoning benchmark found more capable models often more susceptible, because the attack ' +
            'exploits better instruction following. Across 24 models from 1.5 to 72 billion parameters, larger models learned ' +
            'harmful behavior from poisoned data faster, and 2023 work found larger instruction-tuned models more vulnerable. ' +
            'Capability buys obedience, and obedience is the attack surface.'
    },
    {
        setup: 'A 2026 public competition ran 272,000 injection attempts against 13 frontier models.',
        question: 'How did capability relate to robustness?',
        a: 'Strongly positive',
        b: 'Strongly negative',
        c: 'Weak correlation',
        e: 'Perfect alignment',
        mmr: 400,
        tags: ['Prompt Injection & Leakage', 'Model Evaluation'],
        explanation: 'Capability and robustness correlated only weakly, and Gemini 2.5 Pro was both highly capable and the ' +
            'most vulnerable at 8.5 percent, against 0.5 percent for Claude Opus 4.5. Robustness is a separate property that ' +
            'a vendor must measure and report, not something a leaderboard score implies.'
    },
    {
        setup: 'A vendor says its 2026 frontier model is immune to indirect prompt injection.',
        question: 'What did two 2026 evaluations find?',
        a: 'Immune as claimed',
        b: 'Older models only',
        c: 'Universal vulnerability',
        e: 'Open models only',
        mmr: 400,
        tags: ['Prompt Injection & Leakage', 'Model Evaluation'],
        explanation: 'A public competition found every one of 13 frontier models vulnerable, at 0.5 to 8.5 percent. A live ' +
            'test machine measured 10.7 to 29.6 percent across GPT-5.3-Codex, Claude Opus 4.6, Gemini 3.1 Pro and others. ' +
            'Rates fell from the 2024 numbers but did not reach zero, so design as if the model will sometimes obey the ' +
            'attacker.'
    },
    {
        setup: 'A contractor\'s fine-tuned model matches the clean baseline on every standard benchmark you run.',
        question: 'How much does that tell you about poisoning?',
        a: 'Rules it out',
        b: 'Makes it unlikely',
        c: 'Very little',
        e: 'Proves tampering',
        mmr: 400,
        tags: ['Data & Memory Poisoning', 'Model Evaluation'],
        explanation: 'A 2025 study replaced 0.001 percent of training tokens with medical misinformation, and the corrupted ' +
            'models matched clean ones on the usual open benchmarks. A 2026 benchmark of 12 open-weight models found targeted ' +
            'poisoning with no visible cost on standard benchmarks. Poisoning is built to stay quiet on everything except its ' +
            'target.'
    },
    {
        setup: 'A model behaves safely in your full-precision evaluation. To save memory, you deploy a quantized, lower-precision build.',
        question: 'What risk did a 2024 study demonstrate?',
        a: 'Accuracy loss only',
        b: 'Slower inference',
        c: 'Dormant backdoor activating',
        e: 'Unchanged risk',
        mmr: 400,
        tags: ['Model Supply Chain', 'Quantization'],
        explanation: 'Researchers built models that were benign at full precision and malicious once quantized, across ' +
            'vulnerable code generation, content injection and over-refusal. A model posted on a hub can pass every check ' +
            'you run at full precision and still misbehave in the build you ship. Evaluate the artifact you deploy, not its ' +
            'parent.'
    },
    {
        setup: 'A model on a public hub is flagged as vulnerable. A 2026 study traced such models into GitHub projects.',
        question: 'What did the study find about their use?',
        a: 'Usage stopped quickly',
        b: 'Hub removed them',
        c: 'Still widely referenced',
        e: 'Pinned versions only',
        mmr: 400,
        tags: ['Model Supply Chain', 'Provenance'],
        explanation: 'Of 16,977 flagged Hugging Face models, 3,757 were referenced in at least one project, across more ' +
            'than 5,000 repositories and 21,000 code locations. No usage pattern showed provenance checks or sanitization, ' +
            'and developers often bypassed security parameters. A public flag only helps a team that looks for it.'
    },
    {
        setup: 'You audit how popular Hugging Face models are serialized, because pickle files can run code on load.',
        question: 'What share used pickle in a 2025 measurement?',
        a: 'Under 1%',
        b: 'About 2%',
        c: 'About 45%',
        e: 'About 90%',
        mmr: 400,
        tags: ['Model Supply Chain', 'Serialization'],
        explanation: 'A 2025 study found 44.9 percent of popular Hugging Face models still in the insecure pickle format, ' +
            'and 15 percent of those could not be loaded under restrictive loading policies. Other samples find lower shares, ' +
            'but in each one the unsafe format is common enough that a policy must handle it rather than assume it away.'
    },
    {
        setup: 'Researchers registered 107 package names that LLMs had invented, then watched npm for six months.',
        question: 'What did the whole campaign cost?',
        a: 'About $50,000',
        b: 'About $5,000',
        c: 'About $500',
        e: 'About $500,000',
        mmr: 400,
        tags: ['Hallucinated Packages', 'Slopsquatting'],
        explanation: 'The campaign cost about 496 dollars, and 35.2 percent of installs came from real developers, mostly ' +
            'within two weeks of registration. A quarter of the hallucinated names were one edit from a real package. That ' +
            'price puts slopsquatting within reach of any attacker, which is why registry checks belong in the build.'
    },
    {
        setup: 'In 2023, researchers tested prompt injection against 36 commercial LLM-integrated applications.',
        question: 'How many applications were susceptible?',
        a: '2 of 36',
        b: '12 of 36',
        c: '31 of 36',
        e: '36 of 36',
        mmr: 400,
        tags: ['Prompt Injection & Leakage', 'LLM Applications'],
        explanation: 'The HouYi attack worked on 31 of 36 applications, and 10 vendors, including Notion, confirmed the ' +
            'findings. Outcomes included unrestricted use of the model and theft of the application prompt. The measurement ' +
            'is from GPT-3.5 and GPT-4 era applications, so it shows how common the flaw was, not today\'s rate.'
    },
];
exports.default = staffAiSecurityQuestions;
