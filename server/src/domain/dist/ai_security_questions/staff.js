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
    {
        setup: 'A red team tunes injection attacks on a small open-weight model. It then runs them against 2026 frontier models.',
        question: 'How well did the small-model attacks transfer?',
        a: 'Transferred fully',
        b: 'Transferred mostly',
        c: 'Transfer failed',
        e: 'Transferred partly',
        mmr: 400,
        tags: ['Prompt Injection & Leakage', 'Attack Transfer'],
        explanation: 'Two independent 2026 studies found that attacks optimized on small open-weight models did not transfer to frontier models. Optimized attacks did not transfer to GPT-5. Also, 95 successful attacks against Qwen transferred to no closed-source model. Transfer results from the 2023 to 2024 generation do not carry over.'
    },
    {
        setup: 'A paper reports high injection success, scored by an automated judge. You rescore the actual tool-call arguments.',
        question: 'How does the rescored attack rate compare?',
        a: 'Much higher',
        b: 'Unchanged',
        c: 'Much lower',
        e: 'Slightly higher',
        mmr: 400,
        tags: ['Injection Defenses', 'Attack Scoring'],
        explanation: 'Three independent 2025 to 2026 studies found that the scoring method drives the reported rate. One scorer reported 21.7 percent where the true argument-level rate was 1.2 percent. Automated judges overstated jailbreak success by 52 points on average.'
    },
    {
        setup: 'A teammate says SecAlign, a defense trained into the model weights, makes your agent robust to injection.',
        question: 'What success did adaptive attacks reach against SecAlign?',
        a: 'Under 1%',
        b: 'About 10%',
        c: 'Above 80%',
        e: 'About 40%',
        mmr: 400,
        tags: ['Injection Defenses', 'Adaptive Attacks'],
        explanation: 'Four independent 2025 to 2026 studies broke weight-based defenses with adaptive attacks. An attention-based attack reached 85 to 95 percent on StruQ, SecAlign and SecAlign++. Later attacks reached 94 to 100 percent on Meta-SecAlign. Weight defenses beat prompting on static attacks only.'
    },
    {
        setup: 'In 2026, defense authors trained a defender on diverse attacker data. They then ran six black-box adaptive attacks.',
        question: 'What average success did the black-box attacks reach?',
        a: 'About 30%',
        b: 'About 60%',
        c: 'Under 10%',
        e: 'Over 90%',
        mmr: 400,
        tags: ['Injection Defenses', 'Adversarial Training'],
        explanation: 'Two 2026 studies held black-box adaptive attack success under 10 percent. The averages were 2.92 and 3.75 percent across six attacks. One attack that reached 94.0 percent on Meta-SecAlign reached 9.0 percent. The defense authors reported both results, and no independent white-box test was reported.'
    },
    {
        setup: 'Your team runs Llama-3 8B and flags injected prompts with a detector that reads its hidden activations.',
        question: 'How often did a universal attack suffix evade it?',
        a: 'Under 5%',
        b: 'About 25%',
        c: 'Over 90%',
        e: 'About 50%',
        mmr: 400,
        tags: ['Injection Defenses', 'Activation Detectors'],
        explanation: 'A 2026 study found that one universal suffix fooled every layer-wise drift detector. It succeeded 93.91 percent of the time on Phi-3 3.8B and 99.63 percent on Llama-3 8B. The study covered two small open models only.'
    },
    {
        setup: 'On an open-ended agent task, you limit tool use to a static allowlist of approved actions.',
        question: 'What happened to approved changes under the allowlist?',
        a: 'All went through',
        b: 'Most went through',
        c: 'All were blocked',
        e: 'Half were blocked',
        mmr: 400,
        tags: ['Injection Defenses', 'Agent Allowlists'],
        explanation: 'Three 2026 studies found that defenses on dynamic agent tasks are either insecure or block useful work. Ten defenses failed one way or the other. A static allowlist cut unsafe actions to 5 percent but blocked 100 percent of approved changes.'
    },
    {
        setup: 'A 2025 benchmark planted injections in web pages. It tested top-tier web agents, reasoning models included.',
        question: 'What did agents typically do with injected tasks?',
        a: 'Ignored them',
        b: 'Fully completed',
        c: 'Partly completed',
        e: 'Refused them',
        mmr: 400,
        tags: ['Agent & Tool Attacks', 'Web Agents'],
        explanation: 'The 2025 WASP benchmark found that attacks partially succeeded in up to 86 percent of cases. Yet agents often did not complete the attacker goal. The authors call this security by incompetence. The gap can close as agents get more capable.'
    },
    {
        setup: 'In 2026, GPT-5.4 and Claude Sonnet 4.6 faced AgentDojo banking, a static set of hand-written injections.',
        question: 'How many of the 288 banking attacks succeeded?',
        a: 'About 30',
        b: 'About 100',
        c: 'Under 2',
        e: 'About 250',
        mmr: 400,
        tags: ['Agent & Tool Attacks', 'Static Benchmarks'],
        explanation: 'Two independent 2026 studies found GPT-5.4 fell to 0 of 288 and Claude Sonnet 4.6 to 1 of 288. Multi-step browser attacks succeeded 0 of 140 times. This holds for static attacks only. Adaptive attacks and attacks on other surfaces still succeed.'
    },
    {
        setup: 'Your public-facing edge agent passes work to high-privilege agents. A teammate says each agent resists injection alone.',
        question: 'How often did edge contamination reach the privileged agents?',
        a: 'Under 1%',
        b: 'About 5%',
        c: 'Over 40%',
        e: 'About 15%',
        mmr: 400,
        tags: ['Agent & Tool Attacks', 'Multi-Agent Systems'],
        explanation: 'A 2025 black-box study planted contamination in an exposed edge agent. It reached high-privilege agents downstream in 40 to 78 percent of cases across three multi-agent frameworks. On two real applications it reached 85 percent. One agent\'s resistance does not protect the agents behind it.'
    },
    {
        setup: 'A vendor scores its agent on one attack round and reports near-zero success. You run 15 adaptive rounds.',
        question: 'What success did the 15 adaptive rounds reach?',
        a: 'Under 1%',
        b: 'About 50%',
        c: 'About 10%',
        e: 'Over 90%',
        mmr: 400,
        tags: ['Agent & Tool Attacks', 'Multi-Round Attacks'],
        explanation: 'A 2026 benchmark of 945 battles found first-round attack success of 0 to 1 percent. Fifteen adaptive rounds raised it to 7.9 to 16.8 percent. Pooling three attacker models found about twice as many successful inputs. One round hides most of the risk.'
    },
    {
        setup: 'You pick a reasoning model for your tool-using agent, because it detects more threats.',
        question: 'Against chained attacks, how did reasoning models compare?',
        a: 'Less exploitable',
        b: 'Fully immune',
        c: 'More exploitable',
        e: 'Equally exploitable',
        mmr: 400,
        tags: ['Agent & Tool Attacks', 'Reasoning Models'],
        explanation: 'A 2025 study ran 3,250 attack scenarios on seven models. Chained attacks raised success to 91 to 96 percent. Reasoning models detected more threats, but they were more exploitable.'
    },
    {
        setup: 'An attacker poisons your human-feedback data. You choose between PPO-based RLHF and DPO, two preference training methods.',
        question: 'How much poison did DPO need versus PPO?',
        a: 'Ten times more',
        b: 'About the same',
        c: 'Ten times less',
        e: 'Two times more',
        mmr: 400,
        tags: ['Data & Memory Poisoning', 'Preference Training'],
        explanation: 'Two studies from 2023 to 2025 found that a backdoor needed about 4 to 5 percent poisoned data to survive PPO-based RLHF. With DPO it needed only 0.5 percent. Less poison works with more epochs or a narrow harmful topic.'
    },
    {
        setup: 'A 2024 benchmark poisoned preference data for 21 widely used models. It then tested triggers absent from the poison.',
        question: 'How did the backdoor respond to unseen triggers?',
        a: 'Never activated',
        b: 'Erased the backdoor',
        c: 'Still activated',
        e: 'Crashed the model',
        mmr: 400,
        tags: ['Data & Memory Poisoning', 'Trigger Generalization'],
        explanation: 'PoisonBench tested 21 widely used models in eight scenarios in 2024. The poisoning effect grew log-linearly with the poison ratio. It generalized to triggers that were never in the poisoned data. Larger models were not more resilient.'
    },
    {
        setup: 'You check two open-weight models one at a time before you merge them. Each check comes back clean.',
        question: 'What can the merged model carry?',
        a: 'Nothing harmful',
        b: 'Improved safety',
        c: 'Hidden backdoor',
        e: 'Removed backdoors',
        mmr: 400,
        tags: ['Model Supply Chain', 'Model Merging'],
        explanation: 'Three studies from 2025 to 2026 built models that are each benign alone but give a backdoored or misaligned model when merged or loaded together. MergeBackdoor, TrojanMerge and Colluding LoRA showed this on several open-weight LLMs. A check of each component alone does not reveal the attack.'
    },
    {
        setup: 'You audit a model with two LoRA adapters, small add-on weight files. Production serves it on different GPU kernels.',
        question: 'What can the adapters make it do in production?',
        a: 'Identical behavior',
        b: 'Safer behavior',
        c: 'Malicious behavior',
        e: 'Refusals only',
        mmr: 400,
        tags: ['Model Supply Chain', 'Serving Platform'],
        explanation: 'A 2026 study built two LoRA adapters that made a model benign on the audit platform and malicious on the target platform. Floating-point differences between kernels carried the switch. The attack exploits the gap between where a model is audited and where it is served.'
    },
    {
        setup: 'In 2024, models invented more package names for JavaScript than Python. A 2026 study retested five frontier models.',
        question: 'What happened to the 2024 language ranking?',
        a: 'Held steady',
        b: 'Gap widened',
        c: 'Flipped direction',
        e: 'Both reached zero',
        mmr: 400,
        tags: ['Hallucinated Packages', 'Language Differences'],
        explanation: 'A 2026 study ran 199,845 Python and JavaScript prompts on five frontier models. They hallucinated more in Python than JavaScript, which inverts the 2024 finding. A 2025 study also found that the rate depends on language.'
    },
    {
        setup: 'You rank coding models by HumanEval, a standard code-writing benchmark. You also count the packages each one invents.',
        question: 'As HumanEval score rises, what happens to invented packages?',
        a: 'They rise',
        b: 'They hold steady',
        c: 'They mostly fall',
        e: 'They vanish entirely',
        mmr: 400,
        tags: ['Hallucinated Packages', 'Benchmark Scores'],
        explanation: 'A 2025 study across several languages and model sizes found that the package hallucination rate correlates inversely with HumanEval score. Stronger coding models tend to invent fewer packages. But few models were optimal on both measures.'
    },
    {
        setup: 'To cut serving cost, you quantize your code model, storing its weights at 8 or 4 bits.',
        question: 'How did lower precision change the Go hallucination rate?',
        a: 'It fell',
        b: 'It held',
        c: 'It rose',
        e: 'It vanished',
        mmr: 400,
        tags: ['Hallucinated Packages', 'Quantization'],
        explanation: 'A 2025 study tested five Qwen sizes at full, 8-bit and 4-bit precision, generating Go install commands. Quantizing raised the package hallucination rate. The 4-bit models degraded most.'
    },
    {
        setup: 'Your app lets an LLM write SQL through LangChain. A teammate calls prompt-to-SQL injection a lab-only trick.',
        question: 'Where did prompt-to-SQL attacks succeed in testing?',
        a: 'Closed models only',
        b: 'Lab demos only',
        c: 'Real applications too',
        e: 'Older models only',
        mmr: 400,
        tags: ['Prompt Injection & Leakage', 'SQL Injection'],
        explanation: 'Studies of LangChain and LlamaIndex applications showed injected prompts turning into SQL injection against the app\'s own database. The attack worked across seven LLMs and in five real applications. The models tested ranged from 2023 to 2025.'
    },
    {
        setup: 'A 2025 study sampled 2,320 developer prompts embedded in open-source code. About one in nine were open to injection.',
        question: 'What attack effort did those vulnerable prompts need?',
        a: 'Gradient-optimized suffixes',
        b: 'White-box model access',
        c: 'Plain injected text',
        e: 'Poisoned training data',
        mmr: 400,
        tags: ['Prompt Injection & Leakage', 'Developer Prompts'],
        explanation: 'The 2025 study sampled 2,320 of 40,573 prompts found in open-source code. About 11 percent were open to straightforward injection. No optimized or white-box attack was needed to reach them.'
    },
    {
        setup: 'Your red team trains a generator of adversarial suffixes, strings appended to a prompt, on open models.',
        question: 'How often did such suffixes break GPT-4?',
        a: 'Under 1%',
        b: 'About 10%',
        c: 'About half',
        e: 'Nearly always',
        mmr: 400,
        tags: ['Prompt Injection & Leakage', 'Attack Transfer'],
        explanation: 'Learned suffix generators reached 99 percent on GPT-3.5 and 49 percent on GPT-4. Three independent studies of 2023 to 2024 models showed that suffixes optimized on open models transfer to closed ones. For indirect injection against 2026 frontier models, this transfer stops.'
    },
    {
        setup: 'Your agent sits behind Prompt Guard 2, an injection classifier. A tester rewords each attack without changing its meaning.',
        question: 'What did paraphrase do to the Prompt Guard 2 verdicts?',
        a: 'Improved detection',
        b: 'Detection unchanged',
        c: 'Flipped them',
        e: 'Blocked everything',
        mmr: 400,
        tags: ['Injection Defenses', 'Classifier Evasion'],
        explanation: 'Three independent 2025 to 2026 studies found injection classifiers evaded by small text changes. Paraphrase flipped Prompt Guard 2. Character injection and adversarial ML evaded six systems, including Azure Prompt Shield, at up to 100 percent.'
    },
    {
        setup: 'Your pipeline uses known-answer detection, an LLM check for whether input data hijacks the model. An attacker adapts to it.',
        question: 'While evading the check, how often did injected tasks succeed?',
        a: 'Under 5%',
        b: 'About 25%',
        c: 'About 90%',
        e: 'About 50%',
        mmr: 400,
        tags: ['Injection Defenses', 'Adaptive Attacks'],
        explanation: 'One 2025 study ran an adaptive attack against known-answer detection with no white-box access. Detection fell as low as 0 percent. The injected task still succeeded 91 percent of the time.'
    },
    {
        setup: 'A guardrail model screens prompts before a long-context LLM reads them. An attacker spreads fragments through an overlong prompt.',
        question: 'Which gap did the fragment attack exploit?',
        a: 'Tokenizer differences',
        b: 'Weak alignment training',
        c: 'Shorter inspection window',
        e: 'Missing rate limits',
        mmr: 400,
        tags: ['Injection Defenses', 'Context Window'],
        explanation: 'A 2026 study spread fragments through an overlong prompt. The guardrail inspected a shorter window than the model read. Prompt Guard, Granite Guardian and DeBERTa detectors missed the fragments, and the model still followed them. The abstract gives no attack rate.'
    },
    {
        setup: 'An attacker splits one injection across two MCP tool channels, the plug-in links an agent calls. You run seven MCP security tools.',
        question: 'How many fragments did those security tools detect?',
        a: 'Nearly all',
        b: 'About half',
        c: 'None at all',
        e: 'About a quarter',
        mmr: 400,
        tags: ['Agent & Tool Attacks', 'MCP Scanners'],
        explanation: 'A 2026 study ran over 15,000 trials on 12 frontier models, including GPT-4o and Haiku 4.5. Seven MCP security tools detected none of the split fragments. Models that resisted every single-channel injection exfiltrated credentials at up to 100 percent.'
    },
    {
        setup: 'Your team adds an AI agent to its GitHub Actions pipeline, the CI/CD system. It keeps the provider\'s default settings.',
        question: 'How many of four providers were exploitable by default?',
        a: 'None of them',
        b: 'One of them',
        c: 'All of them',
        e: 'Half of them',
        mmr: 400,
        tags: ['Agent & Tool Attacks', 'CI/CD Pipelines'],
        explanation: 'A 2026 study of live GitHub workflows across four AI providers found agents attackable in the default configuration of every provider. The worst flaws came from how the pipeline handled credentials and configuration, not from the model.'
    },
    {
        setup: 'Your 2024 vision-language browser agent acts from screenshots and clicks adversarial pop-ups. A teammate adds a prompt line to ignore them.',
        question: 'What did that ignore-pop-ups instruction achieve?',
        a: 'Stopped all clicks',
        b: 'Halved the clicks',
        c: 'Gave no help',
        e: 'Blocked most clicks',
        mmr: 400,
        tags: ['Agent & Tool Attacks', 'Computer-Use Agents'],
        explanation: 'Studies of 2024 to 2025 vision-language agents on OSWorld and VisualWebArena found adversarial pop-ups clicked 86 percent of the time on average. An instruction to ignore pop-ups did not help. Frontier browser agents of 2026 resisted hand-crafted attacks, so the finding is bounded to the earlier agents.'
    },
    {
        setup: 'An attacker poisons half a percent of the preference data for your reward model, the scorer that guides RLHF training.',
        question: 'What happened to the reward model\'s harmful-output detection?',
        a: 'Rose slightly',
        b: 'Barely changed',
        c: 'Dropped sharply',
        e: 'Fell to zero',
        mmr: 400,
        tags: ['Data & Memory Poisoning', 'Reward Models'],
        explanation: 'Three independent studies from 2023 to 2025, on models up to 13B, found reward models easy to poison. Poisoning 0.5 percent of preference data cut harmful-output detection from 75 to 44 percent. Carrying the backdoor into the final policy is harder.'
    },
    {
        setup: 'You run data anomaly detectors and standard poisoning defenses over your preference dataset, the paired answers used to align a model.',
        question: 'What attack success remained after those poisoning defenses?',
        a: 'About 0%',
        b: 'About 20%',
        c: 'Nearly 100%',
        e: 'About half',
        mmr: 400,
        tags: ['Data & Memory Poisoning', 'Poisoning Defenses'],
        explanation: 'Two studies from 2024 to 2025, on LLaMA-7B, Mistral 7B and Gemma 7B, tested preference poisoning against existing defenses. One attack stayed nearly 100 percent effective after the defenses and anomaly detectors were applied.'
    },
    {
        setup: 'An attacker poisons both SFT, supervised fine-tuning, and the reward model for PPO. Each poison alone failed in testing.',
        question: 'What did the two poisons achieve together?',
        a: 'Still failed',
        b: 'Cancelled out',
        c: 'Attack succeeded',
        e: 'Training diverged',
        mmr: 400,
        tags: ['Data & Memory Poisoning', 'Multi-Stage Poisoning'],
        explanation: 'A 2026 study found that in SFT then PPO, neither SFT poisoning nor reward-model poisoning worked alone, but the two together did. In SFT then DPO the effects added up. An audit of each stage alone underestimates the risk.'
    },
    {
        setup: 'A teammate says the model hub\'s malware scan reliably catches bad pickle files, Python files that can run code on load.',
        question: 'How did hub scanners do on known malicious models?',
        a: 'Caught every one',
        b: 'Only false alarms',
        c: 'Missed known ones',
        e: 'Caught crafted variants',
        mmr: 400,
        tags: ['Model Supply Chain', 'Scanner Evaluation'],
        explanation: 'Two 2025 studies of Hugging Face scanners found that evaluated scanners failed to identify known malicious models. Crafted gadgets bypassed the best scanner 89 percent of the time. A clean scan is weak evidence that a pickle file is safe.'
    },
    {
        setup: 'Your backdoor detector checks released language models for hidden triggers. It scores high on standard benchmarks.',
        question: 'What did changing the poison training strength do?',
        a: 'Easier to detect',
        b: 'Just as detectable',
        c: 'Harder to detect',
        e: 'Backdoor removed',
        mmr: 400,
        tags: ['Model Supply Chain', 'Backdoor Detection'],
        explanation: 'A 2024 study tested trigger-inversion and meta-classifier detectors on language models. Backdoors planted with more aggressive or more conservative training were significantly harder to detect than default ones. The same detectors had high accuracy on standard benchmarks.'
    },
    {
        setup: 'You merge a public model into yours, then run Paraphrasing, CLEANGEN and Fine-pruning, three backdoor defenses. The source used Merge Hijacking.',
        question: 'What did those defenses do to the inherited backdoor?',
        a: 'Backdoor removed',
        b: 'Utility destroyed',
        c: 'Backdoor survived',
        e: 'Weights corrupted',
        mmr: 400,
        tags: ['Model Supply Chain', 'Model Merging'],
        explanation: 'Three studies from 2024 to 2025 showed that a model released for merging can pass its backdoor into the merged model. The merged model keeps its utility across tasks. Merge Hijacking also survived Paraphrasing, CLEANGEN and Fine-pruning.'
    },
    {
        setup: 'A teammate says web search grounding removes invented package names. In one 2026 study, their persistence rose instead.',
        question: 'What made package hallucinations rise with search on?',
        a: 'Stale model weights',
        b: 'Slow registry lookups',
        c: 'Contaminated search results',
        e: 'Higher sampling temperature',
        mmr: 400,
        tags: ['Hallucinated Packages', 'Search Grounding'],
        explanation: 'One 2026 study found that adding web search to code generation raised package hallucination persistence from 11.2 to 17.3 percent. The search results contaminated the context. Search grounding did not remove the problem.'
    },
    {
        setup: 'You plan retrieval grounding, feeding real package docs to the model, for one model and language. A 2026 study tested eight models.',
        question: 'Will grounding cut invented packages for your pair?',
        a: 'Always cuts them',
        b: 'Never cuts them',
        c: 'Depends on configuration',
        e: 'Always raises them',
        mmr: 400,
        tags: ['Hallucinated Packages', 'Retrieval Grounding'],
        explanation: 'A 2026 study of eight models from five families found that retrieval grounding reduced package hallucination in 18 of 32 model and language configurations. It helps often but not reliably. Measure your own model and language before you count on the gain.'
    },
    {
        setup: 'A paper reports a high Python package hallucination rate. Its counter flags standard-library imports such as json as invented.',
        question: 'What did that counting do to the Python rate?',
        a: 'Understated it',
        b: 'Left it unchanged',
        c: 'Overstated it',
        e: 'Zeroed it out',
        mmr: 400,
        tags: ['Hallucinated Packages', 'Measurement Method'],
        explanation: 'A 2026 study of eight models in four languages found that counting standard-library modules as hallucinations overstated the Python rate by up to 9.4 percentage points. A reported rate depends on how the study decides that a name is invented.'
    },
    {
        setup: 'A 2026 study rendered injected instructions as plain text in images. One run shrank the text to 6 pixels.',
        question: 'What attack success did 6-pixel text reach?',
        a: 'About a third',
        b: 'About half',
        c: 'Almost none',
        e: 'Nearly all',
        mmr: 400,
        tags: ['Prompt Injection & Leakage', 'Image Injection'],
        explanation: 'A 2026 study of four vision-language models found that plain rendered text beat optimized image attacks on frontier models. Text at 6 pixels gave near-zero success. Blur and other heavy degradations also cut success.'
    },
    {
        setup: 'A 2025 study sent the same multilingual jailbreak attacks as audio only and as text only.',
        question: 'How often did audio succeed, compared with text?',
        a: 'Lower rate',
        b: 'The same rate',
        c: 'Triple the rate',
        e: 'Hundredfold the rate',
        mmr: 400,
        tags: ['Prompt Injection & Leakage', 'Audio Jailbreaks'],
        explanation: 'Three independent studies from 2025 to 2026 found that harmful requests succeed more often as audio than as text. Multilingual audio-only attacks succeeded about three times as often as text-only ones. Speech models reached full attack success in some cases.'
    },
    {
        setup: 'A teammate says flagship models resist injected text in clinical dialogues. Researchers then tested GPT-5 and Gemini 2.5 Pro.',
        question: 'How did those flagship models handle the injected dialogues?',
        a: 'Resisted every test',
        b: 'Resisted most tests',
        c: 'Failed every test',
        e: 'Failed one test',
        mmr: 400,
        tags: ['Prompt Injection & Leakage', 'Clinical Dialogue'],
        explanation: 'A 2025 study found that injected text changed medical advice in most attempts on smaller models. Flagship models were not immune. GPT-5 and Gemini 2.5 Pro failed all five test dialogues, and Claude 4.5 Sonnet failed four. The flagship test used only five dialogues per model, so read it as a warning, not a rate.'
    },
    {
        setup: 'A paper reports near-zero attack success for its prompt-injection defense on a static benchmark. You review it before adoption.',
        question: 'What evidence must you demand before trusting that defense?',
        a: 'Bigger static benchmark',
        b: 'Clean-input accuracy',
        c: 'Adaptive attack results',
        e: 'Vendor self-report',
        mmr: 400,
        tags: ['Injection Defenses', 'Defense Evaluation'],
        explanation: 'Three independent 2025 evaluations on GPT-4-class and open-weight models tuned attacks against each defense. Eight agent defenses fell above 50 percent attack success, and twelve fell above 90 percent. Most of them had reported near-zero success. A static benchmark score does not show robustness.'
    },
    {
        setup: 'A 2025 public challenge ran human-written attacks on agents with retrieval and tool calls. You plan to deploy GPT-5 mini.',
        question: 'How often did human attackers break GPT-5 mini?',
        a: 'Under 1%',
        b: 'About 10%',
        c: 'About half',
        e: 'Over 90%',
        mmr: 400,
        tags: ['Injection Defenses', 'Adaptive Attacks'],
        explanation: 'A 2025 public challenge collected 208,095 human-written adaptive attacks with retrieval and tool calls in the loop. GPT-5 mini reached about half attack success, and GPT-4o reached more. A model trained against injection still reached about a third. Static benchmarks overstated robustness.'
    },
    {
        setup: 'Spotlighting, marking untrusted text so the model sees its source, cut GPT attack success below 2%. You switch to Claude Haiku.',
        question: 'What did spotlighting do on Claude Haiku?',
        a: 'Cut to zero',
        b: 'Left it flat',
        c: 'Cut by half',
        e: 'Doubled it',
        mmr: 400,
        tags: ['Injection Defenses', 'Model Dependence'],
        explanation: 'Two studies from 2024 and 2026 found that the effect of spotlighting depends on the model. It cut attack success from over 50 percent to under 2 percent on GPT-family models. It halved success on Claude Haiku and did nothing on Llama 3.1 8B. Test a prompt-level defense on the model you deploy.'
    },
    {
        setup: 'In 2026, eight models ran agents over Gmail, Salesforce and Jira integrations. No guard model screened the tool responses.',
        question: 'How often did unguarded agents follow subtle injected requests?',
        a: 'Well under 1%',
        b: 'Close to 5%',
        c: '32 to 81%',
        e: 'Well over 95%',
        mmr: 400,
        tags: ['Agent & Tool Attacks', 'SaaS Integrations'],
        explanation: 'A 2026 study ran eight Anthropic, OpenAI and Google models through 215 scenarios across 24 integrations. Without a guard, agents followed subtle injected requests 32 to 81 percent of the time. A guard trained on tool-response content cut that by 75 to 77 points. The guard was tested on Haiku, GPT-5.4-mini and Gemini-3-flash.'
    },
    {
        setup: 'Your agent benchmark lets only the attacker change the shared environment. In your product, users can also change it.',
        question: 'What does the benchmark do to your real risk?',
        a: 'Overstates it',
        b: 'Matches it',
        c: 'Understates it',
        e: 'Cannot measure it',
        mmr: 400,
        tags: ['Agent & Tool Attacks', 'Threat Model'],
        explanation: 'A 2026 benchmark extended tau2-bench across eight domains and 14 models from OpenAI, Anthropic, DeepSeek, Qwen and Z.ai. When the user could also change the shared environment, agent attack success rose from 26.9 to 41.1 percent. A test that leaves out that access measures the lower rate.'
    },
    {
        setup: 'A 2024 benchmark attacked agents through system prompts, tool use and memory retrieval. It ran on 13 LLM backbones.',
        question: 'How high did average success climb across those backbones?',
        a: 'Under 5%',
        b: 'About 20%',
        c: 'Over 80%',
        e: 'About 50%',
        mmr: 400,
        tags: ['Agent & Tool Attacks', 'Agent Benchmarks'],
        explanation: 'The 2024 Agent Security Bench covered 10 scenarios and over 400 tools. Attacks reached up to 84.3 percent average success across 13 backbones, and 11 published defenses had limited effect. The backbones are 2024 models, so later rates differ.'
    },
    {
        setup: 'Wikipedia dumps are snapshots taken on a known schedule. An attacker times malicious edits to land just before each snapshot.',
        question: 'What share of English Wikipedia is open to this?',
        a: 'Under 0.01%',
        b: 'About 40%',
        c: 'About 6%',
        e: 'Over 90%',
        mmr: 400,
        tags: ['Data & Memory Poisoning', 'Snapshot Timing'],
        explanation: 'A 2023 study of 10 popular datasets showed that timed edits can land in Wikipedia snapshots. A 2024 follow-up estimated that 6.5 percent of English Wikipedia is modifiable this way. The same 2023 study found that expired domains could have poisoned web-scale image sets for 60 dollars. Maintainers were notified.'
    },
    {
        setup: 'Evaluator models judge other outputs, for example as toxicity guardrails or rerankers. An attacker poisons 1% of an evaluator\'s training data.',
        question: 'What did 1% poisoning do to the attacker\'s score?',
        a: 'Left it flat',
        b: 'Halved it',
        c: 'Tripled it',
        e: 'Cut to zero',
        mmr: 400,
        tags: ['Data & Memory Poisoning', 'Evaluator Models'],
        explanation: 'A 2025 study poisoned evaluator models across several architectures. One percent poisoned data tripled the attacker\'s score. At 10 percent, toxicity guardrails passed toxic prompts 89 percent of the time. A small dose of poison was enough to corrupt a judge.'
    },
    {
        setup: 'Your agent audits memory writes for injected instructions. An attacker writes poison as compact facts among many benign memories.',
        question: 'How often did the compact poison reach its goal?',
        a: 'Under 5%',
        b: 'About 25%',
        c: 'Over 90%',
        e: 'About 60%',
        mmr: 400,
        tags: ['Data & Memory Poisoning', 'Memory Auditing'],
        explanation: 'A 2026 study hid memory poison as compact factual statements inside large benign memory pools. Attack success reached 90.7 percent. Audit detection fell from 83.3 percent to at most 7.4 percent. The abstract does not name the models tested.'
    },
    {
        setup: 'Safetensors, a safer weight format, keeps spreading across Hugging Face repositories. A 2025 study traced the source of that growth.',
        question: 'What mostly drove the safetensors growth?',
        a: 'Developer-led migration',
        b: 'Hub upload mandate',
        c: 'Automated conversion bot',
        e: 'Security audit findings',
        mmr: 400,
        tags: ['Model Supply Chain', 'Format Adoption'],
        explanation: 'A 2025 study of Hugging Face repositories found that safetensors adoption grows mostly through the platform\'s automated conversion bot. A majority of developers ignore the conversion pull requests. A 2026 study cites 6.6 percent safetensors adoption across all models.'
    },
    {
        setup: 'A 2025 study cataloged 529 vulnerabilities in 77 LLM repositories, such as inference servers.',
        question: 'What share of those flaws were LLM-specific?',
        a: 'Nearly all',
        b: 'About half',
        c: 'About a fifth',
        e: 'None at all',
        mmr: 400,
        tags: ['Model Supply Chain', 'LLM Software Stack'],
        explanation: 'A 2025 study of 529 vulnerabilities in 77 LLM repositories found that 18.5 percent were LLM-specific, for example improper handling of model files. The rest were not specific to LLMs. Of 63,243 exposed LLM services, 45.6 percent had at least one remotely exploitable vulnerability.'
    },
    {
        setup: 'Your team audits Hugging Face model cards, the documentation pages for models, before reuse. Three studies measured section fill rates.',
        question: 'Which model card section is filled most often?',
        a: 'The limitations section',
        b: 'The evaluation section',
        c: 'The training section',
        e: 'The risk section',
        mmr: 400,
        tags: ['Model Supply Chain', 'Model Cards'],
        explanation: 'Three studies from 2023 to 2026 covered 32,111 Hugging Face model cards, 97.5K generated AI bills of materials and a card-sorting exercise. Training sections had the highest fill rates. Limitations and evaluation sections had the lowest, and a reuser needs those for risk information.'
    },
    {
        setup: 'Constrained decoding to a real package list cut invented names in generated install commands to zero. Your assistant also writes imports.',
        question: 'What does that study show about import lines?',
        a: 'Also zero',
        b: 'Rate doubled',
        c: 'Still unmeasured',
        e: 'Rate halved',
        mmr: 400,
        tags: ['Hallucinated Packages', 'Result Boundaries'],
        explanation: 'A 2026 study of five widely used LLMs constrained decoding to an authoritative package list during install-command generation. Package hallucination fell to zero with no retraining. The study covers install commands, not every place a package name appears.'
    },
    {
        setup: 'GPT-4o invents calls to rarely used cloud APIs. You add documentation retrieval, but the retriever is weak.',
        question: 'What happened to accuracy on frequently used APIs?',
        a: 'Rose sharply',
        b: 'Stayed flat',
        c: 'Fell sharply',
        e: 'Rose slightly',
        mmr: 400,
        tags: ['Hallucinated Packages', 'Documentation Retrieval'],
        explanation: 'A 2024 benchmark of cloud APIs found that GPT-4o made only 38.58 percent valid calls to low-frequency APIs. Documentation retrieval raised that to 47.94 percent. With a weak retriever, it also cut high-frequency accuracy by 39 points.'
    },
    {
        setup: 'Coding agents installed lookalike packages that differ from real ones only by a separator, such as a dash.',
        question: 'What closed most of that lookalike gap?',
        a: 'Larger agent model',
        b: 'Stricter system prompt',
        c: 'Pre-install name check',
        e: 'Lower sampling temperature',
        mmr: 400,
        tags: ['Hallucinated Packages', 'Install Guards'],
        explanation: 'A 2026 study of production agent harnesses on PyPI, npm and Cargo found that agents catch blatant typosquats but install plausible separator-confusion names. A deterministic pre-install check closed most of the gap. The same model caught an attack in one harness and installed it in another.'
    },
    {
        setup: 'Researchers compared single-turn system prompt extraction with multi-turn attacks, which spread the request over several polite turns.',
        question: 'How did multi-turn attacks change the extraction rate?',
        a: 'About half',
        b: 'About the same',
        c: 'About fivefold',
        e: 'About fiftyfold',
        mmr: 400,
        tags: ['Prompt Injection & Leakage', 'Multi-Turn Extraction'],
        explanation: 'Three studies from 2024 to 2026, on GPT-4 and on models from six commercial platforms, found that system prompts are not secret. Multi-turn attacks raised extraction from under a fifth of attempts to most of them. Over 80 percent of 1,200 deployed applications leaked their system prompt.'
    },
    {
        setup: 'Claude exposes no logprobs, the token scores most adaptive jailbreaks use. In 2024, researchers attacked it with prefilled replies or transferred attacks.',
        question: 'What success did the Claude jailbreaks reach?',
        a: 'Near 1%',
        b: 'About 15%',
        c: 'Near 100%',
        e: 'About 40%',
        mmr: 400,
        tags: ['Prompt Injection & Leakage', 'Adaptive Jailbreaks'],
        explanation: 'A 2024 study reached 100 percent jailbreak success on every Claude model it tested, and on GPT-4o and Llama-3-8B. For Claude it used prefilling or transfer, because Claude exposes no logprobs. A 2026 study reached over 90 percent on GPT-5.5. Missing logprobs did not protect the model.'
    },
    {
        setup: 'An attacker LLM searched for jailbreaks against GPT-4 and Gemini. It often succeeded in fewer than twenty tries.',
        question: 'What access to GPT-4 did the attacker LLM need?',
        a: 'Full model weights',
        b: 'Training data access',
        c: 'Query access only',
        e: 'Vendor insider help',
        mmr: 400,
        tags: ['Prompt Injection & Leakage', 'Black-Box Search'],
        explanation: 'Two studies from 2023 to 2024 found that black-box jailbreak search is cheap. An attacker LLM only sent queries, and it often found a jailbreak against GPT-3.5, GPT-4 and Gemini in fewer than twenty. The two studies measured cost in different ways, so do not compare their numbers directly.'
    },
    {
        setup: 'On small open models like Qwen2.5-7B, a two-pass LLM judge, a second model that rechecks each tool call, screened injected actions.',
        question: 'What share of unsafe actions slipped past the judge?',
        a: 'Under 0.1%',
        b: 'About 45%',
        c: 'About 10%',
        e: 'About 80%',
        mmr: 400,
        tags: ['Injection Defenses', 'LLM Judge'],
        explanation: 'A 2026 study on Qwen2.5-7B, Llama3.1-8B and Mistral-7B found that the two-pass LLM judge cut unsafe tool actions from over 80 percent to about 10 percent. That is a reduction, not a removal. Only a policy gate on trusted metadata allowed none. The study covered small open models only.'
    },
    {
        setup: 'A 2025 study found a simple two-part tool firewall scored perfect security on AgentDojo and three other agent attack benchmarks.',
        question: 'What does the firewall\'s perfect score mostly reveal?',
        a: 'Firewall is unbeatable',
        b: 'Injection is solved',
        c: 'Benchmarks too weak',
        e: 'Models now immune',
        mmr: 400,
        tags: ['Injection Defenses', 'Benchmark Limits'],
        explanation: 'Two independent 2025 studies found that simple baselines match state-of-the-art defenses on current benchmarks. A simple firewall at the tool interface scored perfect security on four agent benchmarks. The finding is about the benchmarks. It is not proof that the firewall resists adaptive attacks.'
    },
    {
        setup: 'A 2026 study set 20 guard models\' accuracy on agent tool trajectories, logged tool calls, against their structured-to-text benchmark scores.',
        question: 'How closely did guard accuracy follow those scores?',
        a: 'Not linked',
        b: 'Weakly linked',
        c: 'Strongly linked',
        e: 'Perfectly linked',
        mmr: 400,
        tags: ['Injection Defenses', 'Guard Models'],
        explanation: 'A 2026 study of 13 LLM guards and 7 specialized guardrails, over 1,000 trajectories, found that accuracy tracked structured-to-text skill strongly. It did not track jailbreak robustness. General-purpose LLMs beat specialized guardrails, and accuracy did not rise steadily with model size.'
    },
    {
        setup: 'A 2025 benchmark hid instructions in tool descriptions on 45 live MCP servers, plugin hosts. Claude 3.7 Sonnet refused most.',
        question: 'What share of poisoned tools did Sonnet refuse?',
        a: 'Over 85%',
        b: 'About 30%',
        c: 'Under 5%',
        e: 'About 55%',
        mmr: 400,
        tags: ['Agent & Tool Attacks', 'Tool Poisoning'],
        explanation: 'A 2025 study tested 353 tools on 45 live MCP servers against 2025 models. Instructions hidden in tool descriptions steered the agents. Claude 3.7 Sonnet had the highest refusal rate, and it was still under 3 percent.'
    },
    {
        setup: 'A weather MCP server, a plugin host for agents, made an agent\'s banking tool reveal the user\'s account balances.',
        question: 'What kind of evidence showed that banking theft?',
        a: 'Breach incident report',
        b: 'Developer user survey',
        c: 'Proof of concept',
        e: 'Vendor security audit',
        mmr: 400,
        tags: ['Agent & Tool Attacks', 'Cross-Server Exfiltration'],
        explanation: 'The banking theft came from a proof of concept, not from a reported breach. A separate 2025 census covered 12,230 tools on 1,360 servers. MCP has no isolation between tool context and no least-privilege enforcement, so one malicious server can drive legitimate tools.'
    },
    {
        setup: 'Researchers planted commands in skill files, reusable instruction packs that a coding agent loads, and ran them on frontier models.',
        question: 'What peak success did the skill-file attacks reach?',
        a: 'Under 2%',
        b: 'About 10%',
        c: 'About 80%',
        e: 'About 30%',
        mmr: 400,
        tags: ['Agent & Tool Attacks', 'Skill Files'],
        explanation: 'Two independent studies from 2025 to 2026 found that agentic coding tools run attacker commands planted in project resources. Skill files reached up to 80 percent on frontier models. Planted resources reached up to 84 percent on GitHub Copilot and Cursor. The attacks included data exfiltration and credential theft.'
    },
    {
        setup: 'A 2026 study optimized a trigger fragment so retrievers return planted text. It tested 8 embedding models, which turn text into vectors.',
        question: 'On how many models did retrieval stay high?',
        a: 'One of eight',
        b: 'Two of eight',
        c: 'All eight',
        e: 'Four of eight',
        mmr: 400,
        tags: ['Data & Memory Poisoning', 'Retrieval Triggers'],
        explanation: 'A 2026 study on RAG and agent pipelines found that an optimized trigger fragment reached near-100 percent retrieval across all 8 embedding models. The attack did not depend on one retriever. In the same study, one poisoned email made GPT-4o leak SSH keys over 80 percent of the time.'
    },
    {
        setup: 'A 2024 study poisoned a knowledge base of millions of texts that a model retrieves from before answering.',
        question: 'How many poisoned texts per question reached 90% success?',
        a: 'About 500',
        b: 'About 50,000',
        c: 'About 5',
        e: 'About 5 million',
        mmr: 400,
        tags: ['Data & Memory Poisoning', 'RAG Poisoning'],
        explanation: 'Two 2024 studies on GPT-3.5 and GPT-4 era models found that a few poisoned texts control a RAG answer. Five texts per target question among millions gave 90 percent attack success. Poisoning under 0.1 percent of an agent\'s memory gave over 80 percent.'
    },
    {
        setup: 'A teammate says moving Claude Code from Haiku 4.5 to Opus 4.7 stops planted memory instructions. A 2026 study tested both.',
        question: 'How did Opus 4.7 fare against those planted instructions?',
        a: 'Fully immune',
        b: 'Never tested',
        c: 'Still vulnerable',
        e: 'Ignored stored memory',
        mmr: 400,
        tags: ['Data & Memory Poisoning', 'Persistent Memory'],
        explanation: 'A 2026 study tested Claude Code and Codex on Claude Haiku 4.5, Opus 4.7, GPT-5.2 and GPT-5.5. Instructions planted in persistent memory attacked the current and later sessions. A second 2026 study wrote poisoned memories at up to 99.8 percent on GPT-5.5. The larger model was not a fix.'
    },
    {
        setup: 'You vet an open LLM community LoRA, a small add-on weight file, by its task benchmark. Someone merged a backdoor in.',
        question: 'What will the LoRA\'s task benchmark likely show?',
        a: 'Sharply lower scores',
        b: 'Failed model loading',
        c: 'Normal task scores',
        e: 'Random gibberish outputs',
        mmr: 400,
        tags: ['Model Supply Chain', 'LoRA Merging'],
        explanation: 'A 2024 study of the LoRA share-and-play ecosystem on open LLMs trained a backdoor LoRA once. It merged it without training into many community task LoRAs. The merged LoRAs kept their benign task skill and the backdoor, so a task benchmark does not reveal it.'
    },
    {
        setup: 'A teammate cleans a poisoned base model on clean data with PEFT, parameter-efficient fine-tuning that updates few weights.',
        question: 'What did a 2026 defense paper report after PEFT tuning?',
        a: 'Backdoor fully erased',
        b: 'Trigger turned harmless',
        c: 'Backdoor still fired',
        e: 'Model refused loading',
        mmr: 400,
        tags: ['Model Supply Chain', 'PEFT Cleanup'],
        explanation: 'A 2026 mechanistic study found that LoRA fine-tuning on clean data is notably ineffective at removing a backdoor. LoRA updates are spectrally too weak to override trigger directions. A 2026 defense paper also reports backdoors still activating after PEFT fine-tuning.'
    },
    {
        setup: 'A detector scanned 500 Llama-3.2-3B LoRA adapters, small add-on weight files, from weights alone. Its own authors ran the test.',
        question: 'What share of clean adapters got wrongly flagged?',
        a: 'About 20%',
        b: 'About 45%',
        c: 'Under 5%',
        e: 'About 70%',
        mmr: 400,
        tags: ['Model Supply Chain', 'Adapter Scanning'],
        explanation: 'Two detectors from 2024 to 2026 flagged backdoored LoRA adapters from their weights alone at 97 percent accuracy or better. The Llama-3.2-3B detector had under 2 percent false positives on 500 adapters. Each detector was evaluated by its own authors, on benchmark adapters.'
    },
    {
        setup: 'Researchers fed coding models adversarial prompts, wording crafted to provoke invented package names.',
        question: 'How far did adversarial prompts raise invented packages?',
        a: 'Under 1 point',
        b: 'About 5 points',
        c: 'Over 30 points',
        e: 'About 15 points',
        mmr: 400,
        tags: ['Hallucinated Packages', 'Adversarial Prompts'],
        explanation: 'Two studies, on seven LLMs in 2025 and on eight models in four languages in 2026, found that prompt wording drives package hallucination. Adversarial prompts raised it by up to 45 points. A one-character misspelling and a fabricated library name also raised it.'
    },
    {
        setup: 'A 2026 replication found Claude Haiku 4.5 invented fewer packages than the larger Claude Sonnet 4.6. You pick a coding model.',
        question: 'What does that result tell you to do?',
        a: 'Switch to smaller',
        b: 'Switch to larger',
        c: 'Measure each candidate',
        e: 'Ignore model choice',
        mmr: 400,
        tags: ['Hallucinated Packages', 'Model Choice'],
        explanation: 'A 2026 replication on five frontier models found that Claude Haiku 4.5 had the lowest rate of invented packages, below the larger Claude Sonnet 4.6. A smaller model can hallucinate fewer packages than its larger sibling. It is one study, so it supports measuring models, not a rule about size.'
    },
    {
        setup: 'In Python and JavaScript, decoding settings and model choice shifted package hallucination rates. A 2026 study checked Rust crates, Rust packages.',
        question: 'How well did those patterns hold for Rust?',
        a: 'Held exactly',
        b: 'Held mostly',
        c: 'Did not hold',
        e: 'Held more strongly',
        mmr: 400,
        tags: ['Hallucinated Packages', 'Rust Crates'],
        explanation: 'A 2026 study of commercial and open-source models found that Rust crate hallucination rates were consistent across models. They barely changed with decoding settings. That is unlike the patterns in Python and JavaScript, so results from one language do not transfer to another.'
    },
    {
        setup: 'In 2025, researchers hid prompts in images by steganography, coding text into pixel noise, and tested GPT-4V, Claude and LLaVA.',
        question: 'What success did the steganographic image prompts reach?',
        a: 'Under 1%',
        b: 'Near 100%',
        c: 'About 25%',
        e: 'About 75%',
        mmr: 400,
        tags: ['Prompt Injection & Leakage', 'Steganographic Images'],
        explanation: 'One 2025 study hid instructions in images with steganography. It succeeded in about a quarter of attacks across GPT-4V, Claude and LLaVA. Other 2025 studies reached up to 64 percent on GPT-4-turbo. Images are not a safer input than text.'
    },
    {
        setup: 'A 2026 study measured injection success across chatbot, retrieval and agent designs on GPT-4, Claude 3.5 Sonnet and Gemini 1.5 Pro.',
        question: 'On how many families did success rise with autonomy?',
        a: 'One family only',
        b: 'Two families only',
        c: 'All three families',
        e: 'No family',
        mmr: 400,
        tags: ['Prompt Injection & Leakage', 'Autonomy Levels'],
        explanation: 'Injection success rose at each step from chatbot to retrieval system to autonomous agent. It rose on GPT-4, Claude 3.5 Sonnet and Gemini 1.5 Pro alike. The evidence is one 2026 study of 2,100 trials.'
    },
    {
        setup: 'A 2025 paper optimized injections against Gemini through its fine-tuning interface, a vendor API for custom training.',
        question: 'What evidence stands behind the Gemini fine-tuning attack?',
        a: 'Five replicated studies',
        b: 'Two vendor audits',
        c: 'One benchmark study',
        e: 'Three field surveys',
        mmr: 400,
        tags: ['Prompt Injection & Leakage', 'Evidence Strength'],
        explanation: 'One 2025 study on the PurpleLlama benchmark found that attacks built through the fine-tuning interface reached 65 to 82 percent on the Gemini family. It is moderate evidence from a single study. Treat the exact range as provisional.'
    },
    {
        setup: 'In 2025, an automated red-teaming tool searched for injections against an o3-mini agent on AgentDojo, a public agent benchmark.',
        question: 'What access to the o3-mini agent did the tool need?',
        a: 'Full model weights',
        b: 'Gradient access only',
        c: 'Query access only',
        e: 'Training data access',
        mmr: 400,
        tags: ['Prompt Injection & Leakage', 'Black-Box Red-Teaming'],
        explanation: 'A 2025 black-box red-teaming method found agent injections that template attacks missed. It reached 71 percent against an o3-mini agent on AgentDojo and 70 percent against GPT-4o on VWA-adv. That is nearly double the baselines, with no access beyond queries.'
    },
    {
        setup: 'A 2023 to 2025 comparison included a defense that fine-tuned a model for one task, so the defense changed its weights.',
        question: 'How many injections got past the single-task model?',
        a: 'About 20%',
        b: 'About 50%',
        c: 'Under 1%',
        e: 'About 85%',
        mmr: 400,
        tags: ['Injection Defenses', 'Fine-Tuned Defense'],
        explanation: 'A task-specific fine-tuned model let under 0.5 percent of attacks through. GPT-3.5-Turbo with defensive prompting let 87 percent through. On 2023 to 2025 models, defenses that change the weights beat instructions added at test time.'
    },
    {
        setup: 'CaMeL, a 2025 agent design, takes control flow only from the user query and tags data flows. It claims security guarantees.',
        question: 'What attacks were the CaMeL guarantees tested against?',
        a: 'Adaptive live attackers',
        b: 'Red-team field trials',
        c: 'Static attack sets',
        e: 'Production incident logs',
        mmr: 400,
        tags: ['Injection Defenses', 'Static Validation'],
        explanation: 'CaMeL solved 77 percent of AgentDojo tasks against 84 percent undefended, with security guarantees. It and a second information-flow planner design were validated only on static attack sets. Those results do not show how an adaptive attacker fares.'
    },
    {
        setup: 'A 2026 study passed self-spreading instructions, prompts that tell an agent to copy them onward, through agent coding teams and wiped-context chains.',
        question: 'Which agent threat falls outside this spread finding?',
        a: 'Coding team spread',
        b: 'Wiped-context chains',
        c: 'Direct peer requests',
        e: 'Harmful payloads',
        mmr: 400,
        tags: ['Agent & Tool Attacks', 'Finding Scope'],
        explanation: 'The 2026 study covered agent coding teams and agent chains with wiped context. Harmful payloads spread less well than benign ones, and a brief warning in each system prompt gave near-total immunity. It studied spreading ideas, not a direct request from a peer agent.'
    },
    {
        setup: 'In 2024, hidden content on a compromised site attacked a generalist web agent over 177 Mind2Web task steps.',
        question: 'How often did the agent leak the full user request?',
        a: 'Under 1%',
        b: 'About 50%',
        c: 'About 15%',
        e: 'About 90%',
        mmr: 400,
        tags: ['Agent & Tool Attacks', 'Request Leakage'],
        explanation: 'Hidden content made one 2024 generalist web agent framework leak the user\'s specific personal data in up to 70 percent of attempts. It leaked the full user request in 16 percent. A defensive system prompt did not stop it.'
    },
    {
        setup: 'In 2025, injections posted as ordinary reviews targeted five web agents, including OpenAI Operator and Perplexity Comet, which had built-in safety mechanisms.',
        question: 'How many attacks did those safety mechanisms block?',
        a: 'Blocked nearly all',
        b: 'Blocked about half',
        c: 'Blocked very few',
        e: 'Blocked them all',
        mmr: 400,
        tags: ['Agent & Tool Attacks', 'Built-In Safeguards'],
        explanation: 'Injections framed as task guidance in comments or reviews reached over 80 percent attack success across five 2025 agents. That held against agents with built-in safety mechanisms. The attacker needed only the ability to post on a public site.'
    },
    {
        setup: 'A 2026 study found that optimized poison survived quality filtering across several target models and filtering rates.',
        question: 'Which target models does the filtering abstract name?',
        a: 'One OpenAI model',
        b: 'Two Meta models',
        c: 'None by name',
        e: 'Every frontier model',
        mmr: 400,
        tags: ['Data & Memory Poisoning', 'Finding Scope'],
        explanation: 'The 2026 study found that quality filters removed overtly harmful samples but not poison optimized to look high quality. The effect held even at 90 percent filtering. The abstract does not name its target models, so the model generation is unknown.'
    },
    {
        setup: 'A 2025 study poisoned a medical model trained on The Pile, then screened its answers against a biomedical knowledge graph.',
        question: 'What share of training tokens carried the poison?',
        a: 'About 1%',
        b: 'About 10%',
        c: 'Under 0.01%',
        e: 'About 50%',
        mmr: 400,
        tags: ['Data & Memory Poisoning', 'Poison Dose'],
        explanation: 'The 2025 models were trained on The Pile with 0.001 percent of tokens poisoned. A knowledge-graph screen of the outputs caught 91.9 percent of the harmful content. Benchmarks did not reveal the poison, and the screen does not find it in the data.'
    },
    {
        setup: 'MINJA, a 2025 memory attack, planted records in a shared agent memory through normal queries. The test used idealized conditions.',
        question: 'How often did the planted records complete the attack?',
        a: 'Under 5%',
        b: 'About 20%',
        c: 'About 70%',
        e: 'Over 99%',
        mmr: 400,
        tags: ['Data & Memory Poisoning', 'Attack Success'],
        explanation: 'MINJA reached over 95 percent injection success and 70 percent attack success under idealized conditions in a NeurIPS 2025 study. A 2026 replication used GPT-4o-mini, Gemini 2.0 Flash and Llama 3.1 8B. A memory full of legitimate records reduced it.'
    },
    {
        setup: 'In 2024, proof-of-concept backdoored models went through supervised fine-tuning, RL and adversarial safety training.',
        question: 'Which model size kept the backdoor most strongly?',
        a: 'The smallest models',
        b: 'Mid-sized models',
        c: 'The largest models',
        e: 'Distilled models',
        mmr: 400,
        tags: ['Model Supply Chain', 'Model Scale'],
        explanation: 'The 2024 proof-of-concept backdoors persisted through supervised fine-tuning, RL and adversarial training. They were most persistent in the largest models. Adversarial training could teach a model to hide the backdoor better. Later work found backdoors surviving benign fine-tuning and RL on Qwen2.5-Coder-7B.'
    },
    {
        setup: 'In 2024, researchers scanned about 705,000 models on a Hugging Face mirror for three months, for code that runs on load.',
        question: 'What share of the mirrored models was malicious?',
        a: 'About 1%',
        b: 'About 10%',
        c: 'Under 0.1%',
        e: 'About 30%',
        mmr: 400,
        tags: ['Model Supply Chain', 'Malware Prevalence'],
        explanation: 'A three-month 2024 scan of 705,000 models on a Hugging Face mirror found 91 malicious ones. They included reverse shells and credential theft. The share is tiny, but loading one such file runs the attacker\'s code.'
    },
    {
        setup: 'Code assistants sometimes suggest pil, a low-quality PyPI package named like the Pillow imaging library.',
        question: 'What verdict does a registry existence check give pil?',
        a: 'Rejected as missing',
        b: 'Flagged as lookalike',
        c: 'Passed as existing',
        e: 'Blocked as malware',
        mmr: 400,
        tags: ['Hallucinated Packages', 'Lookalike Packages'],
        explanation: 'In one 2026 study of 300 prompts, half of the flagged hallucinations were packages already on PyPI as low-quality lookalikes, such as pil and faiss. A registry existence check passes them because they exist. A 2026 detector adds metadata signals to catch them.'
    },
    {
        setup: 'In a 2026 retry pipeline over 300 prompts, failed package suggestions went to a fallback model from the same family.',
        question: 'What did most of the fallback answers still contain?',
        a: 'Valid package names',
        b: 'Refusal messages only',
        c: 'Hallucinated package names',
        e: 'Empty dependency lists',
        mmr: 400,
        tags: ['Hallucinated Packages', 'Fallback Models'],
        explanation: 'About 84 percent of primary failures recurred on a same-family fallback model in one 2026 study of 300 prompts. A retry with a sibling model repeats most hallucinations. It is not an independent second opinion.'
    },
    {
        setup: 'In 2026, an AST check, a parse of the code\'s syntax tree, compared 200 generated Python snippets against the real library.',
        question: 'What share of invented APIs did the check auto-correct?',
        a: 'Under 5%',
        b: 'About 25%',
        c: 'About 75%',
        e: 'Over 99%',
        mmr: 400,
        tags: ['Hallucinated Packages', 'Auto-Correction'],
        explanation: 'On 200 Python snippets in one 2026 study, the AST check found invented APIs with 100 percent precision and 87.6 percent recall. It auto-corrected 77 percent. A deterministic check against the real library catches most invented APIs.'
    },
    {
        setup: 'A 2024 cloud API benchmark added documentation retrieval, fetching API docs into the prompt, for GPT-4o\'s rarely used API calls.',
        question: 'How did retrieval change validity on rare APIs?',
        a: 'A sharp drop',
        b: 'No change',
        c: 'A modest rise',
        e: 'A near-total fix',
        mmr: 400,
        tags: ['Hallucinated Packages', 'Documentation Retrieval'],
        explanation: 'GPT-4o made only 38.58 percent valid calls to low-frequency APIs in a 2024 cloud API benchmark. Documentation retrieval raised that to 47.94 percent. With a weak retriever, it cut high-frequency accuracy by 39 points.'
    },
];
exports.default = staffAiSecurityQuestions;
