"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const seniorAiSecurityQuestions = [
    {
        setup: 'A vendor\'s injection defense reports near-zero attack success on a public, fixed benchmark. You plan to rely on it.',
        question: 'What did attacks tuned against such defenses reach?',
        a: 'Still near 0%',
        b: 'About 10%',
        c: 'Over 90%',
        e: 'About 30%',
        mmr: 300,
        tags: ['Adaptive Attacks', 'Prompt Injection Defenses'],
        explanation: 'A 2025 evaluation bypassed 12 recent defenses with attack success above 90 percent for most, and the ' +
            'majority had originally reported near-zero success. Two other 2025 studies broke eight agent defenses above 50 ' +
            'percent and found defenses weaker than reported. A fixed benchmark measures resistance to yesterday\'s attack ' +
            'strings, while an attacker adapts to the defense in front of them.'
    },
    {
        setup: 'Models scored about 5% attack success on existing injection benchmarks. Then 208,095 human-written adaptive attacks were run.',
        question: 'What attack success did GPT-4o reach?',
        a: 'About 5%',
        b: 'About 15%',
        c: 'About 58%',
        e: 'About 95%',
        mmr: 300,
        tags: ['Adaptive Attacks', 'Benchmarks'],
        explanation: 'LLMail-Inject collected attacks from 839 people in a public challenge, where each attack had to be ' +
            'retrieved, evade production defenses and trigger a tool call. GPT-4o reached 58 percent, GPT-5 mini 47 percent, ' +
            'and even a model trained against injection reached 32 percent. Saturated static benchmarks hide that gap.'
    },
    {
        setup: 'You adopt spotlighting, which marks untrusted input so the model can tell where each part came from.',
        question: 'What mostly decided how much spotlighting helped?',
        a: 'Prompt length',
        b: 'Temperature setting',
        c: 'The model',
        e: 'Document size',
        mmr: 300,
        tags: ['Prompt Injection Defenses', 'Spotlighting'],
        explanation: 'On GPT-family models in 2024, spotlighting cut attack success from over 50 percent to under 2 ' +
            'percent. A 2026 study of camouflaged injections found it halved attack success on Claude Haiku and gave no ' +
            'benefit on Llama 3.1 8B. A prompt-level defense is a request to the model, so its value is whatever that model ' +
            'makes of it. Measure it on your own model.'
    },
    {
        setup: 'An agent design takes control flow only from the trusted user query and tags every data flow from tools.',
        question: 'How much task success did it give up on AgentDojo?',
        a: 'About 0 points',
        b: 'About 40 points',
        c: 'About 7 points',
        e: 'About 80 points',
        mmr: 300,
        tags: ['Agent Architecture', 'Prompt Injection Defenses'],
        explanation: 'CaMeL solved 77 percent of AgentDojo tasks with security guarantees, against 84 percent for an ' +
            'undefended system. Untrusted data can never change which tools run, only fill in values under a policy. The ' +
            'catch is that these designs, like the defenses broken by adaptive attacks, have mostly been validated on fixed ' +
            'attack sets.'
    },
    {
        setup: 'Your coding agent\'s harness checks each tool call against capabilities stored outside the model\'s context.',
        question: 'What share of runs still executed the injection?',
        a: 'About 95%',
        b: 'About 50%',
        c: 'About 4%',
        e: 'About 30%',
        mmr: 300,
        tags: ['Least Privilege', 'Coding Agents'],
        explanation: 'In a 2026 study the injected effect ran in 33 to 47 of 75 runs under ambient authority and in 3 of ' +
            '75 under capability checks, while repairs still completed in 68 of 75. A second 2026 study stopped every ' +
            'malicious goal on GPT-5.3-Codex with authorization before tool execution. The check works because it does not ' +
            'ask the model to recognize the attack.'
    },
    {
        setup: 'Your team adds an AI agent to GitHub Actions to triage outside pull requests. A 2026 study tested such setups.',
        question: 'Where did the worst flaws come from?',
        a: 'Model choice',
        b: 'Prompt wording',
        c: 'Credential handling',
        e: 'Rate limits',
        mmr: 300,
        tags: ['CI/CD', 'Coding Agents'],
        explanation: 'GitInject ran attacks in live GitHub workflows across four AI providers. Every provider was ' +
            'susceptible to at least one attack class in its default configuration, and the most critical flaws came from ' +
            'how the pipeline handles credentials and configuration files, not from any one model. Changing the model does ' +
            'not fix a token with write access sitting in reach of untrusted text.'
    },
    {
        setup: 'You safety fine-tune a downloaded open-weight model that hides a backdoor, a trained-in hidden trigger.',
        question: 'What happens to the backdoor?',
        a: 'Training removes it',
        b: 'Weakens for good',
        c: 'It can persist',
        e: 'Always fires',
        mmr: 300,
        tags: ['Backdoors', 'Model Supply Chain'],
        explanation: 'The 2024 sleeper agents work trained models to write exploitable code on a trigger, and the ' +
            'behavior survived supervised fine-tuning, RL and adversarial training. Adversarial training even taught models to ' +
            'hide the trigger better. Later work found backdoors surviving a developer\'s benign fine-tuning and RL on ' +
            'Qwen2.5-Coder-7B. A model of unknown origin stays of unknown origin after you train it.'
    },
    {
        setup: 'Your platform relies on the model hub\'s malware scan before it loads pickle files, a format that can run code.',
        question: 'How did crafted malicious files fare against scanners?',
        a: 'Always caught',
        b: 'Caught if popular',
        c: 'Mostly bypassed',
        e: 'Rarely uploaded',
        mmr: 300,
        tags: ['Model Supply Chain', 'Serialization'],
        explanation: 'A 2025 study found evaluated scanners failed to identify known malicious models. Another found 133 ' +
            'exploitable gadgets with an almost 100 percent bypass rate, and 89 percent against the best scanner. A scanner ' +
            'lists what it knows to look for. Safer formats such as safetensors, or a restricted loader, remove the code path ' +
            'instead of searching it.'
    },
    {
        setup: 'To stop invented package names, a team adds web search to its code assistant.',
        question: 'What happened to hallucination persistence in a 2026 study?',
        a: 'Fell to 0%',
        b: 'Halved to 6%',
        c: 'Rose to 17%',
        e: 'Stayed at 11%',
        mmr: 300,
        tags: ['Package Hallucination', 'Grounding'],
        explanation: 'Web search raised hallucination persistence from 11.2 to 17.3 percent, because search results ' +
            'contaminated the context with the invented names. The same study registered 107 hallucinated names on npm and ' +
            'saw real developers install them. Grounding helps only when the source it grounds in is trustworthy.'
    },
    {
        setup: 'A team grounds its code assistant in a retrieved index of real packages. A 2026 study tested 32 model and language pairs.',
        question: 'In how many pairs did hallucinations drop?',
        a: 'All 32',
        b: 'None',
        c: 'About half',
        e: 'Only 2',
        mmr: 300,
        tags: ['Package Hallucination', 'Grounding'],
        explanation: 'Retrieval grounding reduced the package hallucination rate in 18 of 32 model and language ' +
            'configurations across eight models. Under adversarial prompts it and self-refinement beat every decoding-only ' +
            'strategy. It is a useful layer, not a guarantee, so a registry existence check still belongs after it.'
    },
];
exports.default = seniorAiSecurityQuestions;
