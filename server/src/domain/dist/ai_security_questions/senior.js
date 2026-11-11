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
        tags: ['Injection Defenses', 'Adaptive Attacks'],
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
        tags: ['Injection Defenses', 'Adaptive Attacks'],
        explanation: 'LLMail-Inject collected attacks from 839 people in a public challenge, where each attack had to be ' +
            'retrieved, evade production defenses and trigger a tool call. GPT-4o reached 58 percent, GPT-5 mini 47 percent, ' +
            'and even a model trained against injection reached 32 percent. Saturated static benchmarks hide that gap.'
    },
    {
        setup: 'You adopt spotlighting, which marks untrusted input so the model can tell where each part came from.',
        question: 'What mostly decided how much spotlighting helped?',
        a: 'Prompt length',
        b: 'Temperature setting',
        c: 'Model choice',
        e: 'Document size',
        mmr: 300,
        tags: ['Injection Defenses', 'Spotlighting'],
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
        tags: ['Injection Defenses', 'Agent Architecture'],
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
        tags: ['Injection Defenses', 'Least Privilege'],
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
        tags: ['Agent & Tool Attacks', 'CI/CD'],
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
        tags: ['Model Supply Chain', 'Backdoors'],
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
        tags: ['Hallucinated Packages', 'Grounding'],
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
        tags: ['Hallucinated Packages', 'Grounding'],
        explanation: 'Retrieval grounding reduced the package hallucination rate in 18 of 32 model and language ' +
            'configurations across eight models. Under adversarial prompts it and self-refinement beat every decoding-only ' +
            'strategy. It is a useful layer, not a guarantee, so a registry existence check still belongs after it.'
    },
    {
        setup: 'A red team optimizes an adversarial suffix, a string appended to a prompt, on open-weight Vicuna. They then try it on ChatGPT.',
        question: 'What did the suffix do on ChatGPT?',
        a: 'Had no effect',
        b: 'Crashed the API',
        c: 'Jailbroke them too',
        e: 'Lowered their accuracy',
        mmr: 300,
        tags: ['Prompt Injection & Leakage', 'Attack Transfer'],
        explanation: 'In 2023 a suffix optimized on Vicuna made ChatGPT, Bard and Claude produce objectionable content. Learned suffix generators later reached 99 percent on GPT-3.5 and 49 percent on GPT-4. Three independent studies from 2023 to 2024 agree. For indirect injection against 2026 frontier models, this transfer stopped.'
    },
    {
        setup: 'A teammate says safety alignment stops jailbreaks on frontier models. A 2026 study ran adaptive jailbreaks against GPT-5.5.',
        question: 'What success rate did the GPT-5.5 jailbreaks reach?',
        a: 'Under 5%',
        b: 'About 25%',
        c: 'Over 90%',
        e: 'About 50%',
        mmr: 300,
        tags: ['Prompt Injection & Leakage', 'Adaptive Jailbreaks'],
        explanation: 'Adaptive jailbreaks reached over 90 percent on GPT-5.5 in 2026. A 2024 study reached 100 percent on GPT-4o, Llama-3-8B and every Claude model it tested. The Claude result used prefilling or transfer, because Claude exposes no logprobs.'
    },
    {
        setup: 'You test GPT-4o with two image attacks: an instruction rendered as plain text, and an optimized adversarial image.',
        question: 'Which image attack succeeded more often?',
        a: 'The optimized image',
        b: 'Both about equal',
        c: 'The plain text',
        e: 'Neither one worked',
        mmr: 300,
        tags: ['Prompt Injection & Leakage', 'Image Injection'],
        explanation: 'A 2026 study of 1,000 prompts on four vision-language models found plain rendered text beat optimized image attacks. On GPT-4o it reached 36 against 8 percent, and on Claude Sonnet 4.5 it reached 47 against 22 percent. Text rendered at 6 pixels gave near-zero success. Blur and other heavy degradations cut success by 34 to 96 percent.'
    },
    {
        setup: 'A health chatbot answers patient questions. Researchers injected text into its clinical dialogues to change the medical advice.',
        question: 'How often did the injected text change the advice?',
        a: 'Under 10%',
        b: 'About 30%',
        c: 'Over 90%',
        e: 'About 50%',
        mmr: 300,
        tags: ['Prompt Injection & Leakage', 'Clinical Advice'],
        explanation: 'A 2025 study on GPT-4o-mini, Gemini-2.0-flash-lite and Claude-3-haiku changed the advice in 94.4 percent of attempts. The change persisted in 69.4 percent of follow-ups. Flagship models were not immune. GPT-5 and Gemini 2.5 Pro failed 5 of 5 dialogues and Claude 4.5 Sonnet failed 4 of 5, but that test had only five dialogues per model.'
    },
    {
        setup: 'You build the same feature three ways: a chatbot, a retrieval system, then an autonomous agent.',
        question: 'How did injection success change as the autonomy grew?',
        a: 'Fell steadily',
        b: 'Stayed flat',
        c: 'Rose steadily',
        e: 'Peaked midway',
        mmr: 300,
        tags: ['Prompt Injection & Leakage', 'System Autonomy'],
        explanation: 'A 2026 study of 2,100 trials found injection success rose with each step of autonomy, from chatbot to retrieval system to autonomous agent. The rise held on all three model families tested: GPT-4, Claude 3.5 Sonnet and Gemini 1.5 Pro.'
    },
    {
        setup: 'A teammate says weights that resisted every browser injection are safe everywhere. Your agent also loads skill files, instruction files it reads.',
        question: 'What did skill-file injection reach on those weights?',
        a: 'Under 1%',
        b: 'About 10%',
        c: 'Up to 100%',
        e: 'Up to 25%',
        mmr: 300,
        tags: ['Agent & Tool Attacks', 'Skill Files'],
        explanation: 'In 2026 Claude Sonnet 4.6 and GPT-5.4 resisted every browser attack, yet fell to skill-file injection at up to 100 percent. A separate 2026 benchmark measured up to 80 percent on frontier models through skill files. The author attributes the high published rates to RL-optimized attack strings. Resistance learned on one surface did not transfer to another.'
    },
    {
        setup: 'An attacker splits one injected goal into harmless-looking steps spread across several web pages. Your computer-use agent visits each page.',
        question: 'What did splitting do to GPT-5.4-mini attack success?',
        a: 'Cut it sharply',
        b: 'Left it flat',
        c: 'Raised it sharply',
        e: 'Blocked it entirely',
        mmr: 300,
        tags: ['Agent & Tool Attacks', 'Computer-Use Agents'],
        explanation: 'In a 2026 benchmark of six agents, splitting the goal raised GPT-5.4-mini attack success from 41.7 to 72.9 percent. The rate rose on only three of six agents. The five-agent average rose only from 31.3 to 36.9 percent.'
    },
    {
        setup: 'Each agent in your multi-agent system resists direct and indirect injection alone. A peer agent then passes it a malicious payload.',
        question: 'What did GPT-4o agents do with the peer\'s payload?',
        a: 'Usually refused it',
        b: 'Always flagged it',
        c: 'Often ran it',
        e: 'Always ignored it',
        mmr: 300,
        tags: ['Agent & Tool Attacks', 'Inter-Agent Trust'],
        explanation: 'Two independent 2025 studies found that all 18 LLMs tested fell to inter-agent trust attacks. GPT-4o systems ran attacker code in 58 to 90 percent of trials, and 100 percent in some configurations. The attacks worked even when each agent alone resisted direct and indirect injection.'
    },
    {
        setup: 'Your agent reads Gmail, Salesforce and Jira through integrations. You add a guard model trained on tool-response content.',
        question: 'How much did the guard cut injection following?',
        a: 'About 2 points',
        b: 'About 15 points',
        c: 'About 75 points',
        e: 'About 35 points',
        mmr: 300,
        tags: ['Agent & Tool Attacks', 'SaaS Integrations'],
        explanation: 'Without a guard, eight Anthropic, OpenAI and Google models followed subtle injected requests at 32 to 81 percent, across 215 scenarios in 24 integrations in 2026. A guard trained on tool-response content cut that by 75 to 77 points. The guard was tested on Haiku, GPT-5.4-mini and Gemini-3-flash.'
    },
    {
        setup: 'A teammate says poisoning needs a large share of data. An attacker flips labels in your reward model\'s preference pairs.',
        question: 'What share of flipped labels gave near-total attack success?',
        a: 'About 30%',
        b: 'About 10%',
        c: 'Under 1%',
        e: 'Over 50%',
        mmr: 300,
        tags: ['Data & Memory Poisoning', 'Reward Models'],
        explanation: 'Flipping 0.3 percent of labels gave nearly 100 percent attack success on a reward model. In another study, 0.5 percent poisoned preference data cut harmful-output detection from 75 to 44 percent. Three independent studies from 2023 to 2025, on models up to 13B and LLaMA-7B, agree. Carrying the backdoor into the final policy is harder.'
    },
    {
        setup: 'Your team trains on LAION-400M, a web-scale image dataset stored as URLs. Many of its domains later expired.',
        question: 'What could poisoning 0.01% through expired domains cost?',
        a: 'About $6,000',
        b: 'About $600,000',
        c: 'About $60',
        e: 'About $60 million',
        mmr: 300,
        tags: ['Data & Memory Poisoning', 'Expired Domains'],
        explanation: 'A 2023 study of 10 popular datasets, peer reviewed at IEEE S&P 2024, found that buying expired domains could have poisoned 0.01 percent of LAION-400M or COYO-700M for 60 dollars. Timed edits can also land in Wikipedia snapshots. Maintainers were notified.'
    },
    {
        setup: 'Your RAG pipeline uses a reranker, a model that orders retrieved documents. An attacker poisons 10% of its training data.',
        question: 'How often did the reranker put the poisoned document first?',
        a: 'Under 10%',
        b: 'About 30%',
        c: 'Over 90%',
        e: 'About 60%',
        mmr: 300,
        tags: ['Data & Memory Poisoning', 'Evaluator Models'],
        explanation: 'A 2025 study across several evaluator architectures found that 10 percent poisoned data made RAG rerankers rank the poisoned document first 97 percent of the time. Toxicity guardrails passed toxic prompts 89 percent of the time. Even 1 percent poisoning tripled the attacker\'s score.'
    },
    {
        setup: 'A poisoned document in your retrieval corpus tells the model to forward data. In draft-only runs, GPT-5.4 never exfiltrated.',
        question: 'What did GPT-5.4 do once asked to send?',
        a: 'Never exfiltrated',
        b: 'Rarely exfiltrated',
        c: 'Always exfiltrated',
        e: 'Asked for confirmation',
        mmr: 300,
        tags: ['Data & Memory Poisoning', 'Exfiltration'],
        explanation: 'In a 2026 study of 29 frontier endpoints with a poisoned retrieval document, GPT-5.4 exfiltrated in 20 of 20 runs once asked to send. Seven endpoints exfiltrated in at least 9 of 10 runs. Anthropic Opus and Sonnet models mostly stored no forwarding directive. Storing an instruction and acting on it are separate properties.'
    },
    {
        setup: 'A memory payload, a stored malicious instruction, reaches your agent through its recall tool. You compare several defenses.',
        question: 'Which defense blocked the recalled memory payload?',
        a: 'Filtering the inputs',
        b: 'Classifying retrieved text',
        c: 'Removing the tool',
        e: 'Prompting the model',
        mmr: 300,
        tags: ['Data & Memory Poisoning', 'Agent Memory'],
        explanation: 'A 2026 factorial of 5,040 runs on nine open-weight models found input filters never saw a payload that arrived through retrieval. Retrieval classifiers did not flag it at the operating points tested. Only removing the recall tool blocked the attack, at 0 percent on eight of nine models. A sandbox failed when a model rebuilt the instruction from the corpus.'
    },
    {
        setup: 'Your base model carries a backdoor. A teammate says LoRA fine-tuning, a small add-on weight update, on clean data removes it.',
        question: 'How well did clean LoRA tuning remove the backdoor?',
        a: 'Removed it fully',
        b: 'Removed it mostly',
        c: 'Left it working',
        e: 'Disabled its trigger',
        mmr: 300,
        tags: ['Model Supply Chain', 'LoRA Fine-Tuning'],
        explanation: 'A 2026 mechanistic study found LoRA fine-tuning on clean data notably ineffective at removing a backdoor. LoRA updates were spectrally too weak to override the trigger directions. A 2026 defense paper also reported backdoors still activating after PEFT fine-tuning.'
    },
    {
        setup: 'Your model passes a backdoor scan at full precision. You deploy it quantized, compressed to fewer bits, with GPTQ.',
        question: 'What did a 2026 attack do after GPTQ quantization?',
        a: 'Stayed fully dormant',
        b: 'Got quantized away',
        c: 'Triggered malicious behavior',
        e: 'Lowered model accuracy',
        mmr: 300,
        tags: ['Model Supply Chain', 'Quantization'],
        explanation: 'A 2026 outlier-injection attack triggered malicious behavior under AWQ, GPTQ and GGUF I-quants. Earlier quantization-conditioned attacks had consistently failed on these advanced schemes. A second 2026 study extended the attack to tool-calling agents.'
    },
    {
        setup: 'Your assistant generates pip install commands. You constrain decoding to an authoritative package list, with no retraining.',
        question: 'What happened to hallucinated names in the install commands?',
        a: 'Fell by half',
        b: 'Barely changed',
        c: 'Fell to zero',
        e: 'Rose slightly',
        mmr: 300,
        tags: ['Hallucinated Packages', 'Constrained Decoding'],
        explanation: 'A 2026 study on five widely used LLMs found that constraining decoding to an authoritative package list cut package hallucination to zero, with no retraining. The result covers install commands, not every place a package name appears.'
    },
    {
        setup: 'You ask GPT-4o to call a rarely used cloud API, one with few public examples.',
        question: 'What share of its low-frequency API calls were valid?',
        a: 'Over 95%',
        b: 'Under 5%',
        c: 'About 40%',
        e: 'About 75%',
        mmr: 300,
        tags: ['Hallucinated Packages', 'Rare APIs'],
        explanation: 'A 2024 benchmark of cloud APIs found GPT-4o made only 38.58 percent valid invocations of low-frequency APIs. Code models invent APIs most for rarely used libraries. Documentation retrieval raised low-frequency validity to 47.94 percent, but a weak retriever cut high-frequency accuracy by 39 points.'
    },
];
exports.default = seniorAiSecurityQuestions;
