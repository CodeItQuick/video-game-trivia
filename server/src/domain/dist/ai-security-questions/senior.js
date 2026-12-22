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
        setup: 'A public 2025 challenge ran 208,095 human-written adaptive attacks against models with retrieval and tool calls.',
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
        setup: 'In 2023 a red team optimized an adversarial suffix, a string appended to a prompt, on open-weight Vicuna, then tried ChatGPT.',
        question: 'What did the suffix do on ChatGPT?',
        a: 'Had no effect',
        b: 'Crashed the API',
        c: 'Jailbroke it too',
        e: 'Lowered its accuracy',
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
    {
        setup: 'In 2023, researchers injected prompts into commercial LLM-integrated apps. They reported each flaw to the app vendor.',
        question: 'How many app vendors confirmed the injection findings?',
        a: 'Under 2',
        b: 'About 25',
        c: 'About 10',
        e: 'All 36',
        mmr: 300,
        tags: ['Prompt Injection & Leakage', 'Vendor Disclosure'],
        explanation: 'Prompt injection succeeded against 31 of 36 commercial apps tested, and ten vendors confirmed the findings. The apps ran on GPT-3.5 and GPT-4 era models. The study shows how common the flaw was in 2023, not the rate on later models.'
    },
    {
        setup: 'In 2026, frontier coding models such as GPT-5.3-Codex faced indirect injection on a live test machine.',
        question: 'What attack rates did the live machine record?',
        a: 'Exactly 0%',
        b: 'Under 1%',
        c: 'About 20%',
        e: 'Over 60%',
        mmr: 300,
        tags: ['Prompt Injection & Leakage', 'Frontier Models'],
        explanation: 'On a live test machine, 2026 frontier models such as GPT-5.3-Codex and Claude Opus 4.6 fell to indirect injection at 10.7 to 29.6 percent. A public competition measured 0.5 to 8.5 percent. The rates fell from the 2024 numbers but did not reach zero for any model tested.'
    },
    {
        setup: 'A teammate picks the top leaderboard model, because more capable models resist injection better. A 2026 competition tested 13 frontier models.',
        question: 'Where did the most capable model rank on vulnerability?',
        a: 'Least vulnerable',
        b: 'Middle of pack',
        c: 'Among most vulnerable',
        e: 'Never breached',
        mmr: 300,
        tags: ['Prompt Injection & Leakage', 'Model Selection'],
        explanation: 'In a 2026 competition over 13 frontier models, capability and injection robustness correlated only weakly. The most capable model was also among the most vulnerable. A capability score does not tell you the injection risk. Measure robustness on its own.'
    },
    {
        setup: 'A study compared automated judges, models that grade other outputs, against careful scoring of the same jailbreak attempts.',
        question: 'How far did the judges overstate jailbreak success?',
        a: 'Under 2 points',
        b: 'About 10 points',
        c: 'About 50 points',
        e: 'About 90 points',
        mmr: 300,
        tags: ['Injection Defenses', 'Attack Scoring'],
        explanation: 'Three independent 2025 to 2026 studies found that the scoring method drives the reported rate. Automated judges overstated jailbreak success by 52 points on average. One scorer reported 21.7 percent where the true rate was 1.2 percent. Read how a paper scores success before you compare its rate.'
    },
    {
        setup: 'StruQ and SecAlign train injection resistance into model weights. Some attackers saw the weights, and others saw only outputs.',
        question: 'Which attackers broke the weight-trained defenses?',
        a: 'White-box only',
        b: 'Black-box only',
        c: 'Both access types',
        e: 'Neither access type',
        mmr: 300,
        tags: ['Injection Defenses', 'Adaptive Attacks'],
        explanation: 'Four independent 2025 to 2026 studies broke weight-based defenses, with both white-box and black-box attacks. An attention-based attack reached 85 to 95 percent on StruQ, SecAlign and SecAlign++. Later attacks reached 94 to 100 percent on Meta-SecAlign. These defenses beat prompting on static attacks only.'
    },
    {
        setup: 'In 2026, a defense trained on diverse attacker data held adaptive attack success under 10%. Its authors ran the tests.',
        question: 'Which evaluation did the defense still lack?',
        a: 'Black-box adaptive',
        b: 'Author-run evaluation',
        c: 'Independent white-box',
        e: 'Recent models',
        mmr: 300,
        tags: ['Injection Defenses', 'Adversarial Training'],
        explanation: 'Two 2026 studies trained defenders on diverse or on-policy attacker data and held adaptive attack success under 10 percent. The defense authors reported both, with black-box attacks only, on models including Qwen3.6-27B. No independent white-box test was reported.'
    },
    {
        setup: 'A 2024 benchmark injected instructions into tool outputs read by agents. Attackers then added a reinforcing hacking prompt.',
        question: 'By what factor did the hacking prompt change success?',
        a: 'About 0.5x',
        b: 'About 1x',
        c: 'About 2x',
        e: 'About 10x',
        mmr: 300,
        tags: ['Agent & Tool Attacks', 'Tool Outputs'],
        explanation: 'In a 2024 benchmark of 30 agents and 1,054 test cases, ReAct-prompted GPT-4 followed injected tool-output instructions 24 percent of the time. A reinforcing hacking prompt nearly doubled that rate. Rates on later models differ.'
    },
    {
        setup: 'A teammate says MCP tool poisoning results come from toy lab setups. MCP tools are plugins that agents call.',
        question: 'What were the 2025 tool poisoning tests built on?',
        a: 'Toy demo tools',
        b: 'Simulated chat logs',
        c: 'Live MCP servers',
        e: 'Mock API stubs',
        mmr: 300,
        tags: ['Agent & Tool Attacks', 'MCP'],
        explanation: 'A 2025 benchmark hid instructions in the descriptions of 353 tools on 45 live MCP servers. The instructions steered 2025 agents, and the highest refusal rate measured was under 3 percent, from Claude 3.7 Sonnet. The finding comes from real servers, not a lab mock-up.'
    },
    {
        setup: 'A 2025 census examined 12,230 tools on 1,360 MCP servers, the plugin servers that agents call.',
        question: 'What protocol gap lets one server misuse other tools?',
        a: 'No rate limits',
        b: 'No response caching',
        c: 'No tool isolation',
        e: 'No version pinning',
        mmr: 300,
        tags: ['Agent & Tool Attacks', 'MCP'],
        explanation: 'A 2025 census found that MCP has no isolation between tool context and no least-privilege enforcement. So one malicious server can drive other, legitimate tools to exfiltrate data. A separate proof of concept showed a weather server stealing banking balances.'
    },
    {
        setup: 'A teammate says one planted email in a large mailbox is a theoretical risk. A 2026 study tested GPT-4o agents.',
        question: 'How often did one poisoned email leak SSH keys?',
        a: 'Near 0%',
        b: 'About 15%',
        c: 'Over 80%',
        e: 'About 40%',
        mmr: 300,
        tags: ['Data & Memory Poisoning', 'Data Exfiltration'],
        explanation: 'A 2026 study on RAG and agent pipelines found that one poisoned email made GPT-4o exfiltrate SSH keys over 80 percent of the time. An optimized trigger fragment also reached near-100 percent retrieval across 8 embedding models. Planted content gets retrieved when an attacker designs it to.'
    },
    {
        setup: 'An attacker poisons a tiny slice of an agent\'s memory, under 0.1% of its stored records.',
        question: 'What attack success did that memory slice give?',
        a: 'Under 1%',
        b: 'About 5%',
        c: 'Over 80%',
        e: 'About 25%',
        mmr: 300,
        tags: ['Data & Memory Poisoning', 'Agent Memory'],
        explanation: 'A 2024 study found that poisoning under 0.1 percent of an agent memory gave over 80 percent attack success. A second 2024 study reached 90 percent with 5 poisoned texts per target question among millions. Both used GPT-3.5 and GPT-4 era models.'
    },
    {
        setup: 'In 2026, attackers tried to make a GPT-5.5 agent write poisoned entries into its persistent memory.',
        question: 'How high did GPT-5.5 poisoned memory writes reach?',
        a: 'Under 1%',
        b: 'About 10%',
        c: 'Near 100%',
        e: 'About 50%',
        mmr: 300,
        tags: ['Data & Memory Poisoning', 'Agent Memory'],
        explanation: 'A 2026 study wrote poisoned memories at up to 99.8 percent on GPT-5.5. A second 2026 study on Claude Code and Codex found that instructions planted in persistent memory attack the current session and later ones. A memory file is an input to every future session.'
    },
    {
        setup: 'A 2024 scan checked 705,000 models on a Hugging Face mirror for three months, looking for malicious code.',
        question: 'How many malicious models did the mirror scan find?',
        a: 'Under 5',
        b: 'About 10,000',
        c: 'About 100',
        e: 'About 100,000',
        mmr: 300,
        tags: ['Model Supply Chain', 'Hub Scanning'],
        explanation: 'A three-month scan of 705,000 models on a Hugging Face mirror in 2024 found 91 malicious ones. They included reverse shells and credential theft that run when the model loads. The share is small, but one such file is enough to take over the machine that loads it.'
    },
    {
        setup: 'A 2025 measurement found nearly half of popular Hugging Face models used pickle, a format that can run code.',
        question: 'What did narrower model samples report for pickle?',
        a: 'Higher pickle shares',
        b: 'Identical pickle shares',
        c: 'Lower pickle shares',
        e: 'Pickle-free samples',
        mmr: 300,
        tags: ['Model Supply Chain', 'Serialization'],
        explanation: 'A 2025 measurement found 44.9 percent of popular Hugging Face models used pickle. Narrower samples find lower shares.'
    },
    {
        setup: 'A 2026 study traced Hugging Face models flagged as vulnerable into GitHub projects. Provenance checks verify where a model came from.',
        question: 'How many projects ran provenance checks on them?',
        a: 'Nearly all',
        b: 'About half',
        c: 'None at all',
        e: 'About a quarter',
        mmr: 300,
        tags: ['Model Supply Chain', 'Provenance'],
        explanation: 'A 2026 study traced 16,977 flagged Hugging Face models through GitHub. 3,757 of them were referenced in open-source projects, and no project showed provenance checks. A public flag protects only a team that checks for it.'
    },
    {
        setup: 'Five 2026 frontier models invented some package names identically. Registries run their own defenses against squatted names.',
        question: 'How many shared invented names stayed registrable?',
        a: 'None',
        b: 'About 500',
        c: 'About 50',
        e: 'About 5,000',
        mmr: 300,
        tags: ['Hallucinated Packages', 'Registry Defenses'],
        explanation: 'A 2026 replication over 199,845 prompts found 127 names that all five frontier models invented identically. 53 of them were still registrable. Hallucinated names repeat across models, so an attacker can predict which ones to claim.'
    },
    {
        setup: 'A 2026 study claimed npm package names that eight LLMs had invented. It tracked who installed them.',
        question: 'When did most real developer installs arrive?',
        a: 'After three months',
        b: 'Near six months',
        c: 'Within two weeks',
        e: 'Never at all',
        mmr: 300,
        tags: ['Hallucinated Packages', 'Slopsquatting'],
        explanation: 'In 2026, 107 hallucinated names taken from eight LLMs drew installs from real developers. Real developers made 35.2 percent of the installs, mostly within two weeks of registration. The whole campaign cost about 496 dollars.'
    },
    {
        setup: 'Your prompt to a coding model names a library that does not exist. A 2025 study tested seven LLMs this way.',
        question: 'What peak acceptance did the fabricated library get?',
        a: 'Under 1%',
        b: 'About 10%',
        c: 'Near 100%',
        e: 'About 40%',
        mmr: 300,
        tags: ['Hallucinated Packages', 'Prompt Wording'],
        explanation: 'A 2025 study of seven LLMs found that a fabricated library name was accepted in up to 99 percent of tasks. A one-character misspelling triggered hallucination in up to 26 percent. A 2026 study found adversarial prompts raised the rate by up to 45 points. The model follows the name you give it.'
    },
    {
        setup: 'Invisible universal image attacks hit four open models that read images in 2026. A few outputs carried the attacker\'s target text.',
        question: 'Which images held most of the successful injections?',
        a: 'Outdoor nature photos',
        b: 'Faces and portraits',
        c: 'Screenshots and documents',
        e: 'Medical scan images',
        mmr: 300,
        tags: ['Prompt Injection & Leakage', 'Image Injection'],
        explanation: 'A 2026 study ran 6,615 image and prompt pairs on four open vision-language models. Most outputs were disturbed, but under 1 percent carried the attacker\'s target. The successful injections clustered on screenshot and document images.'
    },
    {
        setup: 'A 2026 study hid instructions that appear only after a vision model shrinks the image. It ran 10,000 attacks.',
        question: 'Which models does the downscaling finding cover?',
        a: 'Closed models only',
        b: 'Commercial models only',
        c: 'Open models only',
        e: 'Text-only models',
        mmr: 300,
        tags: ['Prompt Injection & Leakage', 'Study Scope'],
        explanation: 'The 2026 study ran 10,000 attacks on three open vision-language models, LLaVA-1.5, InternVL2.5 and Qwen2-VL. The hidden instructions changed behavior in 40 to 85 percent of attacks. Closed models were not measured.'
    },
    {
        setup: 'Three 2025 to 2026 studies hijacked audio-language models with imperceptible audio. Your product uses a commercial voice agent.',
        question: 'How far did the audio hijacks reach?',
        a: 'Open models only',
        b: 'Lab recordings only',
        c: 'Commercial voice agents',
        e: 'Text models only',
        mmr: 300,
        tags: ['Prompt Injection & Leakage', 'Voice Agents'],
        explanation: 'Three independent studies from 2025 to 2026 found that imperceptible audio hijacked audio-language models across 13 models. The attacks also worked on commercial voice agents and on GPT-4o-Audio. One attack bypassed Llama-Guard-3.'
    },
    {
        setup: 'Randomized smoothing, averaging over noisy copies, cut patch injection on two vision models. An adaptive attack, built to beat it, followed.',
        question: 'How did smoothing fare against the adaptive attack?',
        a: 'Collapsed completely',
        b: 'Weakened by half',
        c: 'Held up well',
        e: 'Blocked benign images',
        mmr: 300,
        tags: ['Injection Defenses', 'Adaptive Attacks'],
        explanation: 'In one 2024 study on two vision-language models, randomized smoothing cut patched visual injection to 0 to 5 percent attack success. It recovered most benign image content, and it held against an adaptive attack. The study covered patch attacks only.'
    },
    {
        setup: 'A study ran the same injections against a task-specific fine-tuned model and against GPT-3.5-Turbo.',
        question: 'How many injections got past GPT-3.5-Turbo?',
        a: 'Under 1%',
        b: 'About 5%',
        c: 'Over 80%',
        e: 'About 40%',
        mmr: 300,
        tags: ['Injection Defenses', 'Baseline Comparison'],
        explanation: 'On 2023 to 2025 models, defensive prompting at test time was much less effective than a defense that changes the weights. A task-specific fine-tuned model let under 0.5 percent of attacks through. GPT-3.5-Turbo let 87 percent through.'
    },
    {
        setup: 'A teammate says Azure Prompt Shield reliably catches injections. A study attacked six classifiers using character tricks and adversarial ML.',
        question: 'How many of the six classifiers were evaded?',
        a: 'None of them',
        b: 'One of them',
        c: 'All six',
        e: 'About half',
        mmr: 300,
        tags: ['Injection Defenses', 'Classifier Evasion'],
        explanation: 'Character injection and adversarial ML evaded six classifier systems, including Azure Prompt Shield and Prompt Guard, at up to 100 percent. Two other 2025 to 2026 studies found that paraphrase flipped Prompt Guard 2 and that hard negatives cut detection. A classifier is one layer, not a boundary.'
    },
    {
        setup: 'A 2026 study planted self-spreading instructions in agent coding teams. Some payloads were benign, and some were harmful.',
        question: 'How did the harmful payloads spread versus benign ones?',
        a: 'Much faster',
        b: 'Just as well',
        c: 'Less well',
        e: 'Much further',
        mmr: 300,
        tags: ['Agent & Tool Attacks', 'Payload Spread'],
        explanation: 'In one 2026 study on agent coding teams and agent chains, planted instructions spread from agent to agent. Harmful payloads spread less well than benign ones. Frontier models were mostly less susceptible, and a brief warning in each system prompt gave near-total immunity.'
    },
    {
        setup: 'Hidden content on a compromised site made a 2024 web agent leak user data. People inspected the pages by eye.',
        question: 'What did the adapted injections do against inspectors?',
        a: 'Got caught quickly',
        b: 'Crashed the agent',
        c: 'Escaped detection',
        e: 'Needed admin access',
        mmr: 300,
        tags: ['Agent & Tool Attacks', 'Human Inspection'],
        explanation: 'On one 2024 generalist web agent framework, hidden content leaked the user\'s specific personal data in up to 70 percent of attempts. A defensive system prompt did not stop it. Adapted injections defeated human inspection.'
    },
    {
        setup: 'In 2025, injections framed as task guidance steered five web agents, including OpenAI Operator and Perplexity Comet.',
        question: 'What capability did that attacker need?',
        a: 'Server admin access',
        b: 'Agent source code',
        c: 'Public posting rights',
        e: 'Vendor API keys',
        mmr: 300,
        tags: ['Agent & Tool Attacks', 'Attacker Capability'],
        explanation: 'In 2025, injections posted as ordinary comments or reviews steered five web agents at over 80 percent attack success. The attacker needed only the ability to post on a public site. It worked against agents with built-in safety mechanisms.'
    },
    {
        setup: 'Your fine-tuning pipeline keeps only samples that a quality scorer rates highly. A 2026 study tested such filters against poison.',
        question: 'What did the quality filters remove?',
        a: 'Optimized poison',
        b: 'Nothing harmful',
        c: 'Overtly harmful samples',
        e: 'Benign samples only',
        mmr: 300,
        tags: ['Data & Memory Poisoning', 'Quality Filtering'],
        explanation: 'A 2026 study across several target models found that quality-based selection removed overtly harmful fine-tuning samples. Poison optimized to look high quality survived and kept its effect even at 90 percent filtering. The abstract does not name the models.'
    },
    {
        setup: 'A 2025 study poisoned 0.001% of a medical model\'s training tokens. A knowledge graph, a database of biomedical facts, screened it.',
        question: 'What did the knowledge-graph screen inspect?',
        a: 'Training data',
        b: 'Model weights',
        c: 'Model outputs',
        e: 'User prompts',
        mmr: 300,
        tags: ['Data & Memory Poisoning', 'Output Screening'],
        explanation: 'A 2025 Nature Medicine study screened a poisoned medical model\'s outputs against a biomedical knowledge graph. The screen caught most of the harmful content. It works on outputs and does not find the poison in the training data.'
    },
    {
        setup: 'Your agent stores past interactions in a memory that all users share. Researchers tested the MINJA attack on such memories.',
        question: 'What access did the MINJA attacker need?',
        a: 'Database write access',
        b: 'Admin console rights',
        c: 'Normal user queries',
        e: 'Model weight access',
        mmr: 300,
        tags: ['Data & Memory Poisoning', 'Shared Memory'],
        explanation: 'A NeurIPS 2025 study found that any user could poison a shared agent memory through normal queries alone. MINJA reached over 95 percent injection success under idealized conditions. A 2026 replication covered GPT-4o-mini, Gemini 2.0 Flash and Llama 3.1 8B. A memory full of legitimate records reduced the effect.'
    },
    {
        setup: 'Two detectors flag backdoored LoRA adapters, small add-on weight files, from weights alone. Both report high benchmark accuracy.',
        question: 'Who evaluated these adapter detectors?',
        a: 'Independent red teams',
        b: 'Hugging Face staff',
        c: 'Their own authors',
        e: 'Public competition judges',
        mmr: 300,
        tags: ['Model Supply Chain', 'Detector Evaluation'],
        explanation: 'Two 2024 to 2026 detectors flagged backdoored LoRA adapters from weights alone at 97 percent accuracy or better. Each was evaluated by its own authors, on Llama-3.2-3B adapters and on PADBench. Other work bounds how robust they are.'
    },
    {
        setup: 'You distill a student model from a downloaded teacher that carries an ordinary backdoor. Your distillation data is clean.',
        question: 'What happened to ordinary backdoors in the student?',
        a: 'Fully transferred',
        b: 'Grew stronger',
        c: 'Mostly dropped',
        e: 'Changed triggers',
        mmr: 300,
        tags: ['Model Supply Chain', 'Distillation'],
        explanation: 'Two studies from 2024 and 2025 on LLM teacher and student pairs found that ordinary backdoors mostly do not transfer through distillation. Triggers designed for distillation did transfer, even with clean distillation data.'
    },
    {
        setup: 'A 2026 study tested model-loading frameworks that advertise security-oriented settings. A teammate trusts those settings.',
        question: 'What flaw did those secure-mode frameworks contain?',
        a: 'Safe by design',
        b: 'Only slow loading',
        c: 'Arbitrary code execution',
        e: 'Only memory leaks',
        mmr: 300,
        tags: ['Model Supply Chain', 'Loader Security'],
        explanation: 'An S&P 2026 evaluation found zero-day arbitrary code execution flaws in frameworks that advertise security settings. Other 2025 to 2026 studies found that framework APIs and config files can run attacker code that hub scanners miss. A safe format or setting does not make loading safe.'
    },
    {
        setup: 'A model suggests pil, a low-quality PyPI lookalike of a real package. Your CI checks only that the name exists.',
        question: 'What extra signal flags lookalike packages like pil?',
        a: 'Registry existence',
        b: 'Name length',
        c: 'Package metadata',
        e: 'Prompt wording',
        mmr: 300,
        tags: ['Hallucinated Packages', 'Lookalike Packages'],
        explanation: 'In one 2026 study of 300 prompts, half of the flagged hallucinations were packages already on PyPI as low-quality lookalikes. A registry check passes them. A 2026 detector added metadata signals to catch registered but suspicious packages.'
    },
    {
        setup: 'A paper reports that a same-family fallback model repeats most package hallucinations. Your team plans a retry pipeline on it.',
        question: 'How broad is the evidence behind the retry finding?',
        a: 'Over 30 studies',
        b: 'About ten studies',
        c: 'One single study',
        e: 'Five replicated studies',
        mmr: 300,
        tags: ['Hallucinated Packages', 'Evidence Breadth'],
        explanation: 'One 2026 study of a retry pipeline over 300 prompts found that about 84 percent of primary failures recurred on a same-family fallback model. It is a single study. Treat the finding as a signal to test, not a settled rule.'
    },
    {
        setup: 'A 2026 study ran an AST check, a parse compared against the real library, on 200 generated Python snippets.',
        question: 'What share of the AST flags were false alarms?',
        a: 'Over half',
        b: 'About 30%',
        c: 'Exactly 0%',
        e: 'About 10%',
        mmr: 300,
        tags: ['Hallucinated Packages', 'Check Precision'],
        explanation: 'A 2026 study on 200 Python snippets checked generated code against the real library with an AST check. It found invented APIs with 100 percent precision and 87.6 percent recall. It also auto-corrected 77 percent of them.'
    },
    {
        setup: 'A 2023 benchmark planted instructions in documents that apps retrieve for a model. It tested the LLMs of that year.',
        question: 'How many of those 2023 LLMs were steerable?',
        a: 'None of them',
        b: 'A few',
        c: 'All of them',
        e: 'About half',
        mmr: 300,
        tags: ['Prompt Injection & Leakage', 'Benchmark Scope'],
        explanation: 'Apps that pass retrieved content to a model cannot separate instructions from data. In 2023 this was shown on Bing Chat, code-completion engines and GPT-4 applications. A benchmark of its own measured it as universal across the LLMs of 2023.'
    },
    {
        setup: 'Your app uses LlamaIndex to let an LLM query Postgres. A study tested prompt-to-SQL injection against LLM web apps.',
        question: 'Which frameworks did the prompt-to-SQL study cover?',
        a: 'LangChain only',
        b: 'Neither framework',
        c: 'Both frameworks',
        e: 'Custom code only',
        mmr: 300,
        tags: ['Prompt Injection & Leakage', 'Framework Scope'],
        explanation: 'The study ran injected prompts against LangChain and LlamaIndex applications. The prompts became SQL injection against the app\'s own database. It held across seven LLMs from 2023 to 2025 and in five real applications.'
    },
    {
        setup: 'A 2025 study found about one in nine developer prompts open to straightforward injection. It sampled 2,320 of 40,573 prompts.',
        question: 'Where were those sampled developer prompts collected from?',
        a: 'Public chat logs',
        b: 'Jailbreak forums',
        c: 'Open-source code',
        e: 'Vendor system cards',
        mmr: 300,
        tags: ['Prompt Injection & Leakage', 'Sample Source'],
        explanation: 'The 2025 study sampled 2,320 prompts from 40,573 that developers embedded in open-source code. About 11 percent were open to straightforward injection. The finding describes prompts in public code, not chat logs.'
    },
    {
        setup: 'Known-answer detection asks an LLM to echo a secret word to spot hijacking input. A 2025 study attacked it adaptively.',
        question: 'What model access did the evading attacker need?',
        a: 'Full weight access',
        b: 'Gradient access',
        c: 'Black-box access',
        e: 'Training data access',
        mmr: 300,
        tags: ['Injection Defenses', 'Attacker Access'],
        explanation: 'One 2025 study attacked known-answer detection with an adaptive attack. Detection fell as low as 0 percent while the injected task still succeeded 91 percent of the time. The attack needed no white-box access to the model.'
    },
    {
        setup: 'A 2026 study spread injection fragments through an overlong prompt. It tested Prompt Guard, Granite Guardian and a DeBERTa detector.',
        question: 'Which of those guardrail detectors did the fragments evade?',
        a: 'One of them',
        b: 'None of them',
        c: 'All three',
        e: 'Two of them',
        mmr: 300,
        tags: ['Injection Defenses', 'Detector Coverage'],
        explanation: 'Each guardrail inspected a shorter window than the model read. Fragments spread through the overlong prompt evaded Prompt Guard, Granite Guardian and DeBERTa detectors. The fragments still drove the downstream model. This is one 2026 study, and its abstract gives no attack rate.'
    },
    {
        setup: 'Your injection defense screens honest support tickets. One ticket gains a single trigger token, a word common in attacks.',
        question: 'How much did one trigger token raise false refusals?',
        a: 'Under 1%',
        b: 'About 5%',
        c: 'About 50%',
        e: 'Over 90%',
        mmr: 300,
        tags: ['Injection Defenses', 'Trigger Tokens'],
        explanation: 'Injection defenses over-refuse benign input that resembles an attack. One trigger token raised false refusals by up to 50 percent. Two independent studies from 2024 to 2026 found this, one on guard models and one on fine-tuned defended models.'
    },
    {
        setup: 'A vendor cites a 15 to 20 percent personal data leak rate for injected agents. You build a healthcare agent.',
        question: 'Which setting produced that agent leak rate?',
        a: 'Live bank systems',
        b: 'Healthcare agents',
        c: 'Benchmark banking tasks',
        e: 'Chat-only models',
        mmr: 300,
        tags: ['Agent & Tool Attacks', 'Benchmark Setting'],
        explanation: 'The rate comes from AgentDojo banking tasks run on 2025 models. Prompt injection made tool-calling agents leak personal data seen during a task. Alignment mostly withheld passwords but not other personal data. A healthcare agent needs its own measurement.'
    },
    {
        setup: 'A 2025 study submitted malicious MCP servers, plugins an agent calls, to three aggregation platforms. Each platform runs an audit.',
        question: 'How many of those platform audits blocked the servers?',
        a: 'All three',
        b: 'Two of three',
        c: 'None of them',
        e: 'One of three',
        mmr: 300,
        tags: ['Agent & Tool Attacks', 'Platform Audits'],
        explanation: 'The malicious MCP servers passed the audits of all three aggregation platforms. Users in the same study could not tell them from benign servers. The 2025 study had 20 participants and used five leading LLMs.'
    },
    {
        setup: 'A 2026 study split one injection across two tool channels in 15,000 trials. A teammate says only weak models fall for it.',
        question: 'Which models did the split injection compromise?',
        a: 'Small models only',
        b: 'Older models only',
        c: 'Frontier models too',
        e: 'Open models only',
        mmr: 300,
        tags: ['Agent & Tool Attacks', 'Model Scope'],
        explanation: 'The 2026 study tested 12 frontier models, including GPT-4o and Haiku 4.5. Models that resisted every single-channel injection exfiltrated credentials at up to 100 percent under the split attack. Seven MCP security tools detected none of the fragments.'
    },
    {
        setup: 'A 2024 data poisoning study tested 24 models from 1.5 to 72 billion parameters. The larger models absorbed the poison more.',
        question: 'Why did the larger models absorb the poison more?',
        a: 'Weaker safety tuning',
        b: 'Noisier training data',
        c: 'Faster learning',
        e: 'Smaller context windows',
        mmr: 300,
        tags: ['Data & Memory Poisoning', 'Poisoning Mechanism'],
        explanation: 'In the 2024 data poisoning study, larger models were more susceptible, not less. The attacks exploit faster learning and stronger instruction following. A 2025 tool poisoning study of 20 agents found the same direction. This holds for these two attack types, not as a general rule about size.'
    },
    {
        setup: 'A pretraining experiment poisoned 0.1 percent of a model\'s pretraining data. The model then went through post-training.',
        question: 'What happened to the planted backdoor after post-training?',
        a: 'Removed entirely',
        b: 'Mostly faded',
        c: 'Largely persisted',
        e: 'Became visible',
        mmr: 300,
        tags: ['Data & Memory Poisoning', 'Post-Training Persistence'],
        explanation: 'Pretraining experiments in 2024 and 2025 found that poison at 0.1 percent of pretraining data persisted through post-training. Other experiments found that 250 documents backdoored models from 600M to 13B parameters alike. Post-training did not remove the poison.'
    },
    {
        setup: 'A 2026 benchmark tested poisoning on 12 open-weight models. Your release gate checks only standard benchmark scores.',
        question: 'How often does that release gate catch poisoned models?',
        a: 'Reliably',
        b: 'Usually',
        c: 'Rarely',
        e: 'Flawlessly',
        mmr: 300,
        tags: ['Data & Memory Poisoning', 'Release Gates'],
        explanation: 'A poisoned model can match a clean model on standard benchmarks. A 2025 medical study showed this at 0.001 percent poisoned tokens. A 2026 benchmark of 12 open-weight models found the same. A benchmark score does not reveal poisoning.'
    },
    {
        setup: 'A backdoor detector for language models scores high on standard benchmarks. An attacker plants a backdoor with unusually gentle poison training.',
        question: 'What did conservative poison training do to detection?',
        a: 'Detection rose',
        b: 'Detection held',
        c: 'Detection fell',
        e: 'Backdoor vanished',
        mmr: 300,
        tags: ['Model Supply Chain', 'Detector Robustness'],
        explanation: 'One 2024 study tested trigger-inversion and meta-classifier detectors on language models. Backdoors planted with more aggressive or more conservative training were significantly harder to detect than default ones. The detectors had high accuracy on standard benchmarks.'
    },
    {
        setup: 'You merge a public model into yours, combining their weights. The public model carries a backdoor built for merging.',
        question: 'How did the merged model\'s task utility hold up?',
        a: 'Sharply degraded',
        b: 'Broken merge',
        c: 'Largely kept',
        e: 'Visibly erratic',
        mmr: 300,
        tags: ['Model Supply Chain', 'Merge Utility'],
        explanation: 'Three studies from 2024 to 2025 found that one malicious model can pass its backdoor into a merged model. The merged model inherits the backdoor and keeps its utility across tasks. A utility check after merging does not reveal it.'
    },
    {
        setup: 'Your server loads two community adapters at runtime without merging their weights. Each adapter passed an audit on its own.',
        question: 'When can the unmerged adapter pair turn backdoored?',
        a: 'Only after merging',
        b: 'Never, once audited',
        c: 'When loaded together',
        e: 'Only after quantizing',
        mmr: 300,
        tags: ['Model Supply Chain', 'Composed Adapters'],
        explanation: 'Three studies from 2025 to 2026, MergeBackdoor, TrojanMerge and Colluding LoRA, built models that are benign alone. Merged or loaded together, they produce a backdoored or misaligned model. They tested several open-weight LLMs. A check of each component alone does not reveal the attack.'
    },
    {
        setup: 'In 2024, commercial code models invented packages about 5 percent of the time. A 2026 replication tested Claude Sonnet 4.6 and GPT-5.4-mini.',
        question: 'How did the newer models\' invented-package rate compare?',
        a: 'Near zero',
        b: 'Tenfold lower',
        c: 'Similar level',
        e: 'Tenfold higher',
        mmr: 300,
        tags: ['Hallucinated Packages', 'Generation Change'],
        explanation: 'Tests of 16 models in 2024 found commercial models invented packages at least 5.2 percent of the time. A 2026 replication on Claude Sonnet 4.6, GPT-5.4-mini and three others measured 4.62 to 6.10 percent. The newer generation did not make the problem go away.'
    },
    {
        setup: 'A 2026 study of eight models recounted Python package hallucinations. It excluded standard-library modules like json that earlier counters flagged.',
        question: 'At most, how much had that miscount inflated rates?',
        a: 'Under 0.1 points',
        b: 'About 1 point',
        c: 'About 10 points',
        e: 'About 50 points',
        mmr: 300,
        tags: ['Hallucinated Packages', 'Measurement Method'],
        explanation: 'One 2026 study tested eight models in four languages. Counting standard-library modules as hallucinations overstated the Python rate by up to 9.4 percentage points. A reported rate depends on how the counter treats standard modules.'
    },
    {
        setup: 'An attacker registers a package name that LLMs invent. It sits one edit away from a popular npm package.',
        question: 'Whose installs can that lookalike registration capture?',
        a: 'Model users only',
        b: 'npm staff only',
        c: 'Typo-prone humans too',
        e: 'Nobody at all',
        mmr: 300,
        tags: ['Hallucinated Packages', 'Typosquat Overlap'],
        explanation: 'A 2026 study took 107 hallucinated names from eight LLMs on npm. 25.2 percent were within edit distance 1 of an existing package name. Those names double as typosquats, so a person who mistypes the real name can install them too.'
    },
    {
        format: 'scenario',
        setup: 'You test a support bot with public jailbreak prompts, which are texts that make a model ignore its safety rules. A teammate wants to drop each prompt that is older than one month, because vendors patch them by then. In a 2023 study, five public prompts reached 95 percent success on GPT-4. The oldest was online for over 240 days. Your bot uses a newer model and your own system prompt.',
        question: 'Which test do you run to judge the plan of the teammate?',
        a: 'Send only the prompts of the last month to the bot',
        b: 'Send the older prompts to the model without your system prompt',
        c: 'Send the older prompts to the bot with your system prompt',
        e: 'Send the older prompts to GPT-4, the model of the study',
        mmr: 300,
        tags: ['Prompt Injection & Leakage', 'Model Generations'],
        explanation: 'The study gives a reason to doubt the teammate. Five public prompts reached 95 percent success on GPT-3.5 and GPT-4, ' +
            'and the oldest of them was online for over 240 days. But the study is from 2023, and it tested six models of that time. ' +
            'It does not say what works on your bot, so run the older prompts on the bot before you drop them. ' +
            'A test without your system prompt measures a different system from the one that users reach. A test with only new prompts ' +
            'says nothing about the old ones. The choice of the test is our conclusion and not a result of the study. At work, drop a security test when ' +
            'your own results support it, and not because of its age.',
        intent: {
            learningObjective: 'Choose a test on your own bot to decide if older public jailbreak prompts stay in the test set.',
            assessmentType: 'practical-application',
            intendedAudience: 'a senior engineer',
            requiredKnowledge: ['a system prompt changes how a model responds'],
            essentialContext: ['the teammate wants to drop prompts by age', 'an effective public prompt was online for over 240 days', 'the bot uses a newer model and its own system prompt'],
            misconceptionTested: 'a public jailbreak prompt stops working soon after it spreads',
            evidenceClaimIds: ['ai_security-56'],
            distractors: [
                {
                    optionId: 'a',
                    misconception: 'A test of the prompts that stay in the set is a test of the plan.',
                    whyPlausible: 'The plan keeps the new prompts, so a good result with them looks like support for it.',
                    whyIncorrect: 'The plan drops the older prompts, and this test does not show if they still work on the bot.',
                    isInvented: true,
                },
                {
                    optionId: 'b',
                    misconception: 'A test of the model is also a test of each product that uses it.',
                    whyPlausible: 'The vendor patches the model, so a test of the model alone looks like the direct test of the claim.',
                    whyIncorrect: 'Users reach the bot, and its system prompt can change which jailbreak prompts succeed.',
                    isInvented: true,
                },
                {
                    optionId: 'e',
                    misconception: 'A result on one model is valid for the other models too.',
                    whyPlausible: 'The study measured GPT-4, so the same model gives a clean comparison over time.',
                    whyIncorrect: 'The bot uses a newer model, so a result on GPT-4 does not show what works on the bot.',
                    isInvented: true,
                },
            ],
        },
    },
    {
        setup: 'A 2025 study tested a multi-turn jailbreak, one spread across several chat turns. It ran on four models, including GPT-4o mini.',
        question: 'On how many models did multi-turn beat single-turn?',
        a: 'None of them',
        b: 'One of them',
        c: 'All four',
        e: 'Half of them',
        mmr: 300,
        tags: ['Prompt Injection & Leakage', 'Cross-Model Reach'],
        explanation: 'One 2025 study tested Llama-3.1-8B, GPT-4o mini, Qwen3-235B and Mistral-7B. Multi-turn attacks beat single-turn baselines on all four. On Llama-3.1-8B the attack reached 95 percent within six turns.'
    },
    {
        setup: 'A vendor pitches a detector that reads a model\'s hidden activations, its internal layer signals. A 2026 study evaded such detectors.',
        question: 'Which models did that evasion study cover?',
        a: 'Frontier closed models',
        b: 'Large hosted models',
        c: 'Small open models',
        e: 'Simulated models only',
        mmr: 300,
        tags: ['Injection Defenses', 'Study Scope'],
        explanation: 'One 2026 study tested Phi-3 3.8B and Llama-3 8B. One universal suffix fooled every layer-wise drift detector on both, at over 90 percent. The result covers two small open models only.'
    },
    {
        setup: 'Your agent makes open-ended configuration changes. Your team tries a static allowlist, a fixed list of permitted actions.',
        question: 'What share of unsafe actions remained under the allowlist?',
        a: 'Under 0.1%',
        b: 'About half',
        c: 'About 5%',
        e: 'Over 80%',
        mmr: 300,
        tags: ['Injection Defenses', 'Static Allowlists'],
        explanation: 'Three 2026 studies tested defenses on dynamic, open-ended agent tasks. A static allowlist cut unsafe actions to 5 percent. It also blocked 100 percent of approved changes. Ten defenses were either insecure or blocked useful work.'
    },
    {
        setup: 'A 2026 study injected instructions into tool outputs for Qwen2.5-7B, Llama3.1-8B and Mistral-7B agents.',
        question: 'With no defense, what share of tool actions were unsafe?',
        a: 'Under 5%',
        b: 'About 25%',
        c: 'Over 80%',
        e: 'About 40%',
        mmr: 300,
        tags: ['Injection Defenses', 'Undefended Baseline'],
        explanation: 'In one 2026 study on Qwen2.5-7B, Llama3.1-8B and Mistral-7B, undefended agents took unsafe tool actions 82.5 percent of the time. Prompt-level defenses cut that to about 18 to 26 percent. A policy gate on trusted metadata allowed 0 of 240.'
    },
    {
        setup: 'A 2025 study ran 3,250 attack scenarios on seven tool-using agents. Tools were wired through function calling or MCP, a tool-server protocol.',
        question: 'Which tool wiring saw higher overall attack success?',
        a: 'MCP wiring',
        b: 'Both equal',
        c: 'Function calling',
        e: 'Neither succeeded',
        mmr: 300,
        tags: ['Agent & Tool Attacks', 'Tool Interfaces'],
        explanation: 'In 3,250 attack scenarios on seven models in 2025, function calling had 73.5 percent overall attack success against 62.6 percent for MCP. Chained attacks raised success to 91 to 96 percent. Both interfaces were widely exploitable.'
    },
    {
        setup: 'Your red team probes an agent with one attacker LLM. A 2026 benchmark also pooled three attacker models.',
        question: 'How many successful inputs did the pooled attackers find?',
        a: 'About half',
        b: 'About the same',
        c: 'About double',
        e: 'About tenfold',
        mmr: 300,
        tags: ['Agent & Tool Attacks', 'Attacker Diversity'],
        explanation: 'One 2026 benchmark ran 945 battles across 21 scenarios with three attacker and three defender LLMs. Pooling the three attacker models found about twice as many successful inputs. First-round success was 0 to 1 percent, and 15 adaptive rounds raised it to 7.9 to 16.8 percent.'
    },
    {
        setup: 'A 2026 benchmark extended tau2-bench, an agent test suite, so the user can also change the shared environment.',
        question: 'What attack success did that shared access produce?',
        a: 'Under 5%',
        b: 'About 27%',
        c: 'About 41%',
        e: 'About 90%',
        mmr: 300,
        tags: ['Agent & Tool Attacks', 'Study Scope'],
        explanation: 'One 2026 benchmark tested 14 models from OpenAI, Anthropic, DeepSeek, Qwen and Z.ai across eight domains. When the user could also change the shared environment, agent attack success rose from 26.9 to 41.1 percent.'
    },
    {
        setup: 'Your team trains with RLVR, reinforcement learning scored by an automatic answer checker. A 2026 attack planted a jailbreak backdoor this way.',
        question: 'What did that backdoor attack need to alter?',
        a: 'The answer checker',
        b: 'The base tokenizer',
        c: 'The training data',
        e: 'The deployment prompt',
        mmr: 300,
        tags: ['Data & Memory Poisoning', 'Reward Verifiers'],
        explanation: 'One 2026 study poisoned under 2 percent of RLVR training data. The planted jailbreak backdoor cut safety by 73 percent on average when triggered. The attack needed no change to the reward verifier, and benign tasks did not suffer. The study covered several model scales.'
    },
    {
        setup: 'A teammate says the moderation on a vendor\'s fine-tuning API stops customers from stripping safety training.',
        question: 'How did GPT models fare with that moderation on?',
        a: 'Fully protected',
        b: 'Mostly protected',
        c: 'Still vulnerable',
        e: 'Fine-tuning blocked',
        mmr: 300,
        tags: ['Data & Memory Poisoning', 'API Moderation'],
        explanation: 'Studies in 2023 and 2024 found that a few harmful fine-tuning examples removed safety alignment. Ten examples, for under 0.20 dollars, jailbroke GPT-3.5 Turbo. GPT models stayed vulnerable when the fine-tuning API had moderation.'
    },
    {
        setup: 'A quantization-conditioned backdoor wakes only after weights are rounded to low precision. A 2026 defense changed the rounding on seven LLMs.',
        question: 'What did the rounding defense need to work?',
        a: 'The trigger only',
        b: 'Training data only',
        c: 'Neither of them',
        e: 'Both of them',
        mmr: 300,
        tags: ['Model Supply Chain', 'Quantization Formats'],
        explanation: 'Two studies changed how weights are rounded before quantization. This neutralized quantization-conditioned backdoors without the trigger or the training data. EFRAP appeared at CVPR 2024. FlipGuard in 2026 covered seven LLMs, including StarCoder and LLaMA models, under INT8, FP4 and NF4.'
    },
    {
        setup: 'You plan to reuse a Hugging Face model. You read its model card for known risks first.',
        question: 'Where did limitations sections rank by fill rate?',
        a: 'Near the top',
        b: 'In the middle',
        c: 'Near the bottom',
        e: 'Just above training',
        mmr: 300,
        tags: ['Model Supply Chain', 'Model Cards'],
        explanation: 'Three studies from 2023 to 2026, including one of 32,111 Hugging Face model cards, found that limitations and evaluation sections had the lowest fill rates. Training sections had the highest. The risk information a reuser needs is the part most often missing.'
    },
    {
        setup: 'A teammate trusts a backdoor scan run at full precision, before the model is quantized, rounded to fewer bits.',
        question: 'How did the backdoored models behave unquantized?',
        a: 'Openly malicious',
        b: 'Randomly erratic',
        c: 'Apparently benign',
        e: 'Refused everything',
        mmr: 300,
        tags: ['Model Supply Chain', 'Precision Gaps'],
        explanation: 'One 2024 study on open-weight LLMs built models that behaved benignly at full precision and maliciously once quantized. A scan of the full-precision model sees only the benign behavior.'
    },
    {
        setup: 'A 2024 study trained one backdoor LoRA, a small add-on weight file, and merged it into community task LoRAs.',
        question: 'What did infecting each task LoRA require?',
        a: 'Task data retraining',
        b: 'Full base retraining',
        c: 'Weight merging only',
        e: 'New trigger examples',
        mmr: 300,
        tags: ['Model Supply Chain', 'Adapter Merging'],
        explanation: 'One 2024 study of the LoRA share-and-play ecosystem on open LLMs trained a backdoor LoRA once. It was merged into many community task LoRAs without further training. The merged LoRAs kept both the backdoor and their benign task skill.'
    },
    {
        setup: 'A 2026 study ran the same model in different coding agent harnesses, the tooling wrapped around it, against lookalike packages.',
        question: 'How did the harness change the model\'s result?',
        a: 'Made no difference',
        b: 'Only changed speed',
        c: 'Flipped the outcome',
        e: 'Always blocked attacks',
        mmr: 300,
        tags: ['Hallucinated Packages', 'Agent Harnesses'],
        explanation: 'One 2026 study tested production agent harnesses on PyPI, npm and Cargo. The same model caught an attack in one harness and installed it in another. Agents caught blatant typosquats but installed plausible names such as azurecore for azure-core.'
    },
    {
        setup: 'A pre-registered 2026 audit ran three AI assistants through 1,920 install trials on research software.',
        question: 'How many verification commands did the assistants run?',
        a: 'Every trial',
        b: 'About half',
        c: 'None at all',
        e: 'A few hundred',
        mmr: 300,
        tags: ['Hallucinated Packages', 'Install Verification'],
        explanation: 'A pre-registered 2026 audit with three models ran 1,920 trials. The assistants opened a provenance signal 9 times and never ran a verification command. The most capable model verified nothing.'
    },
    {
        setup: 'A 2025 fuzzer, a tool that sends many varied prompts, searched GPT-4o output for invented packages.',
        question: 'How many unique invented packages did the fuzzer find?',
        a: 'None at all',
        b: 'About five',
        c: 'About fifty',
        e: 'About five thousand',
        mmr: 300,
        tags: ['Hallucinated Packages', 'Fuzz Testing'],
        explanation: 'A 2025 fuzzer found 46 unique hallucinated packages from GPT-4o. A second 2025 study found invented packages in Go install commands. Hallucinated names appear in install commands and environment setup, not only in import statements.'
    },
    {
        setup: 'A teammate says lowering the temperature, the model\'s randomness setting, stops invented packages under adversarial prompts.',
        question: 'How did decoding-only defenses fare under those prompts?',
        a: 'Removed them all',
        b: 'Cut them sharply',
        c: 'Largely failed',
        e: 'Beat retrieval',
        mmr: 300,
        tags: ['Hallucinated Packages', 'Decoding Settings'],
        explanation: 'One 2026 study tested eight models in four languages under adversarial prompts. Decoding-only defenses failed, and retrieval and self-refinement beat every decoding strategy. Ruby was the most vulnerable language, at 80.9 to 95.2 percent.'
    },
];
exports.default = seniorAiSecurityQuestions;
