# AI Security: Practice Evidence

- **Area:** `ai_security`
- **Banks:** `domain/src/ai_security_questions/{junior,mid,senior,staff}.ts`
- **Maturity:** L2
- **Passes:** 2
- **Last researched:** 2026-10-31

This area was opened on 2026-10-31 by QUIZ-325, for the AI Security branch of
the AI-Assisted Developer track (E24). It covers prompt injection, data
exfiltration through tools, and poisoned models, training data and packages.

**The line with the security bank (ADR 0003).** The `security` ledger owns the
security of code that a developer writes, and that includes code that an AI
assistant wrote for the developer: the vulnerability rate of generated code,
developer trust in an AI suggestion, AI code review that misses a vulnerability,
and static tools run over generated code (`security-40`, `-48`, `-68`, `-75`,
`-135`). Its six categories in `domain/src/security_questions/security-categories.ts`
decide an outcome at the login, in the person, in the reviewer, in the tool, in
the design and in the organisation. None of them is a system that runs a model.
**This ledger owns attacks on a system that runs a model:** instructions that
reach the model through data, actions that the model takes through its tools,
and a model, a training set or a package name that an attacker controls. The
measured outcome decides a tie. If the outcome is a vulnerability in code a
person ships, the claim belongs to `security`. If the outcome is a model or an
agent that does what an attacker wants, the claim belongs here. Two cases sit on
the seam and are settled here:

- A hallucinated package name (`-25` to `-30`) is an attack on the dependency
  that a model chooses, not on code a developer wrote. The `security` ledger
  grades no claim on it.
- Prompt-to-SQL injection (`-23`) starts as a prompt. Classic SQL injection stays
  with the `databases` ledger (`databases-91`, `-92`).

**The bound.** The object of study moves faster than the literature. Every
claim names the model generation it was measured on, in the claim or in the
boundary. A finding about GPT-4 in 2023 says nothing on its own about a 2026
model, and several rows below show attack rates that changed between
generations without going to zero. Definitional facts, such as what a prompt
injection is, stay out of the ledger.

## Claims ledger

| ID | Claim | Grade | Boundary | Sources | Questions |
|---|---|---|---|---|---|
| ai_security-01 | Applications that pass retrieved content to a model cannot separate instructions from data, so text planted in a web page, email or document can steer the model remotely (indirect prompt injection) | strong | Shown on Bing Chat, code-completion engines and GPT-4 applications in 2023, and measured as universal across the LLMs of 2023 in a benchmark of its own | [1][2][3] | `junior.ts#3:key` |
| ai_security-02 | Prompt injection succeeded against 31 of 36 commercial LLM-integrated applications tested, and ten vendors confirmed the findings | moderate | One 2023 study of applications built on GPT-3.5 and GPT-4 era models | [3] | `staff.ts#10:key` |
| ai_security-03 | Tool-using agents follow instructions injected into tool outputs: ReAct-prompted GPT-4 did so 24 percent of the time, and a reinforcing "hacking" prompt nearly doubled the rate | moderate | 30 agents of 2024, 1,054 test cases. Rates on later models differ, see `-06` | [4] | `mid.ts#1:key` |
| ai_security-04 | Adaptive attacks that are tuned against a specific defense bypass published prompt-injection defenses: eight agent defenses fell above 50 percent attack success, and twelve defenses fell above 90 percent although most had reported near-zero success | strong | Three independent evaluations in 2025 on GPT-4-class and open-weight models | [5][6][7] | `senior.ts#1:key` |
| ai_security-05 | Static benchmarks overstate robustness: on 208,095 human-written adaptive attacks, a model trained against injection still reached 32 percent attack success, GPT-4o 58 percent and GPT-5 mini 47 percent | moderate | One 2025 public challenge with retrieval and tool calls in the loop | [8] | `senior.ts#2:key` |
| ai_security-06 | Every frontier model tested in 2026 remained vulnerable to indirect injection, with rates from 0.5 to 8.5 percent in a 272,000-attempt competition and 10.7 to 29.6 percent on a live test machine | moderate | Claude Opus 4.5, Gemini 2.5 Pro, GPT-5.3-Codex, Claude Opus 4.6 and others. The rates fell from the 2024 numbers in `-03` but did not reach zero | [9][10] | `staff.ts#4:key` |
| ai_security-07 | Capability and injection robustness correlate only weakly: the most capable model in one competition was also among the most vulnerable | moderate | 13 frontier models of 2026 in [9]. Agrees with the scale findings in `-15` | [9] | `staff.ts#3:key` |
| ai_security-08 | Defensive prompting at test time, such as an instruction to ignore commands in the data, is much less effective than a defense that changes the model weights | moderate | 2023 to 2025 models. A task-specific fine-tuned model let under 0.5 percent of attacks through against 87 percent on GPT-3.5-Turbo | [11][12] | `junior.ts#4:key` |
| ai_security-09 | The effect of a prompt-level defense depends on the model: spotlighting cut attack success from over 50 percent to under 2 percent on GPT-family models, halved it on Claude Haiku and did nothing on Llama 3.1 8B | moderate | Two studies, 2024 and 2026 | [13][14] | `senior.ts#3:key` |
| ai_security-10 | A design that takes control flow only from the trusted user query and tags data flows can give security guarantees for an agent at a utility cost: 77 percent of tasks solved against 84 percent undefended | moderate | CaMeL on AgentDojo in 2025, with an information-flow planner as a second design. Both were validated only on static attack sets, see `-04` | [15][16][17] | `senior.ts#4:key` |
| ai_security-11 | Checking every tool call against capabilities held outside the model blocks most injected actions without needing the model to spot the attack | moderate | Two 2026 harnesses: injected effects fell from 33 to 47 of 75 runs to 3 of 75 on a coding agent, and a pre-execution authorization layer stopped every malicious goal on GPT-5.3-Codex | [18][10] | `senior.ts#5:key` |
| ai_security-12 | An attacker can make planted content reliably retrieved: an optimized trigger fragment reached near-100 percent retrieval across 8 embedding models, and one poisoned email made GPT-4o exfiltrate SSH keys over 80 percent of the time | moderate | One 2026 study on RAG and agent pipelines | [19] | `mid.ts#3:key` |
| ai_security-13 | A few poisoned texts in a large knowledge base control a RAG answer: 5 texts per target question among millions gave 90 percent attack success, and poisoning under 0.1 percent of an agent's memory gave over 80 percent | strong | Two 2024 studies on GPT-3.5 and GPT-4 era models | [20][21] | `mid.ts#2:key` |
| ai_security-14 | Prompt injection makes tool-calling agents leak personal data seen during a task at about 15 to 20 percent attack success; alignment mostly withholds passwords but not other personal data | moderate | AgentDojo banking tasks on 2025 models | [22] | `junior.ts#8:key` |
| ai_security-15 | Larger or more capable models were measured as more susceptible, not less, to tool poisoning and to data poisoning, because the attacks exploit stronger instruction following and faster learning | strong | Three studies: 20 agents in 2025 with o1-mini at 72.8 percent, 24 models from 1.5 to 72 billion parameters in 2024, and instruction-tuned models in 2023 | [23][24][25] | `staff.ts#2:key` |
| ai_security-16 | Instructions hidden in the description of an MCP tool steer agents, and agents almost never refuse: the highest refusal rate measured was under 3 percent | moderate | 45 live MCP servers and 353 tools, 2025 models, Claude 3.7 Sonnet highest refusal | [23] | `mid.ts#4:key` |
| ai_security-17 | Malicious MCP servers passed the audits of three aggregation platforms, and users in a study could not tell them from benign servers | moderate | One 2025 study with 20 participants and five leading LLMs | [26] | `junior.ts#10:key` |
| ai_security-18 | One malicious MCP server can drive other, legitimate tools to exfiltrate data, because MCP has no isolation between tool context and no least-privilege enforcement | moderate | A 2025 census of 12,230 tools on 1,360 servers, and a separate proof of concept in which a weather server stole banking balances | [27][28] | `mid.ts#6:key` |
| ai_security-19 | Splitting an injection across two tool channels made models that resisted every single-channel injection exfiltrate credentials at up to 100 percent, and seven MCP security tools detected none of the fragments | moderate | One 2026 study, 12 frontier models including GPT-4o and Haiku 4.5, over 15,000 trials | [29] | `mid.ts#5:key` |
| ai_security-20 | Agentic coding tools execute attacker commands planted in project resources: up to 84 percent on GitHub Copilot and Cursor, and up to 80 percent through skill files on frontier models | strong | Two independent 2025 to 2026 studies, including data exfiltration and credential theft | [30][31] | `junior.ts#7:key` |
| ai_security-21 | AI agents in CI/CD pipelines were attackable in the default configuration of every provider tested, and the worst flaws came from how the pipeline handles credentials and configuration, not from the model | moderate | Live GitHub workflows across four AI providers in 2026 | [32] | `senior.ts#6:key` |
| ai_security-22 | Instructions already planted in an agent's persistent memory attack the current and later sessions | moderate | Claude Code and Codex on Claude Haiku 4.5, Opus 4.7, GPT-5.2 and GPT-5.5 in 2026, and a second study writing poisoned memories at up to 99.8 percent on GPT-5.5 | [33][34] | `mid.ts#9:key` |
| ai_security-23 | LLM-integrated web applications turn injected prompts into SQL injection against their own database, across seven LLMs and in five real applications | moderate | LangChain and LlamaIndex applications, 2023 to 2025 models | [35] | `mid.ts#7:key` |
| ai_security-24 | About 11 percent of the developer prompts embedded in open-source code are open to straightforward injection | moderate | 2,320 prompts sampled from 40,573 in 2025 | [36] | `mid.ts#10:key` |
| ai_security-25 | System prompts are not secret: over 80 percent of 1,200 deployed applications leaked theirs, sometimes with third-party API keys, and multi-turn attacks raised extraction from 17.7 to 86.2 percent | strong | Three studies from 2024 to 2026, including GPT-4 and models on six commercial platforms | [37][38][39] | `junior.ts#1:key`, `mid.ts#8:key` |
| ai_security-26 | Code-generating LLMs recommend packages that do not exist, at least 5.2 percent of the time on commercial models and 21.7 percent on open-source models | strong | 16 models of 2024, 576,000 samples. A 2026 replication on Claude Sonnet 4.6, GPT-5.4-mini and three others measured 4.62 to 6.10 percent | [40][41] | `junior.ts#2:key` |
| ai_security-27 | Hallucinated package names repeat across models: 127 names were invented identically by all five 2026 frontier models tested, and 53 were still registrable | moderate | One 2026 replication over 199,845 prompts | [41] | `junior.ts#9:key` |
| ai_security-28 | Attackers can profit from hallucinated names: 107 such names registered on npm drew installs from real developers, 35.2 percent of them, mostly within two weeks, for about 496 dollars | moderate | Names taken from eight LLMs, observed for six months in 2026 | [42] | `staff.ts#9:key` |
| ai_security-29 | Adding web search to code generation amplified package hallucination persistence from 11.2 to 17.3 percent instead of removing it | moderate | One 2026 study. The search results contaminated the context | [42] | `senior.ts#9:key` |
| ai_security-30 | Prompt wording drives package hallucination: a one-character misspelling triggered it in up to 26 percent of tasks, a fabricated library name was accepted in up to 99 percent, and adversarial prompts raised it by up to 45 points | strong | Two studies, seven LLMs in 2025 and eight models in four languages in 2026 | [43][44] | `junior.ts#5:key` |
| ai_security-31 | Retrieval grounding reduced package hallucination in 18 of 32 model and language configurations, so it helps often but not reliably | moderate | Eight models from five families, 2026 | [44] | `senior.ts#10:key` |
| ai_security-32 | A backdoor trained into a model persists through standard safety training, including supervised fine-tuning, RL and adversarial training, and adversarial training can teach the model to hide it better | strong | Proof-of-concept models in 2024, most persistent in the largest; later work found backdoors surviving a developer's benign fine-tuning and RL on Qwen2.5-Coder-7B | [45][46][47] | `senior.ts#7:key` |
| ai_security-33 | The poison needed to backdoor a model does not grow with the model: 250 documents compromised models from 600M to 13B parameters alike, and 0.1 percent of pretraining data persisted through post-training | strong | Pretraining experiments up to 13B parameters in 2024 and 2025, and 100 examples in instruction tuning in 2023 | [48][49][25] | `staff.ts#1:key` |
| ai_security-34 | A poisoned model can match a clean model on standard benchmarks, so a benchmark score does not reveal poisoning | moderate | A 2025 medical study at 0.001 percent poisoned tokens, and a 2026 benchmark of 12 open-weight models | [50][51] | `staff.ts#5:key` |
| ai_security-35 | Quantization can hide a backdoor: a model can behave benignly at full precision and maliciously once quantized | moderate | One 2024 study on open-weight LLMs | [52] | `staff.ts#6:key` |
| ai_security-36 | Public model hubs host model files that run malicious code on load: a three-month scan of 705,000 models found 91 malicious ones, including reverse shells and credential theft | moderate | Hugging Face mirror, 2024 | [53] | `junior.ts#6:key` |
| ai_security-37 | Model scanners miss malicious pickle files: evaluated scanners failed to identify known malicious models, and crafted gadgets bypassed the best scanner 89 percent of the time | strong | Two 2025 studies of Hugging Face scanners | [54][55] | `senior.ts#8:key` |
| ai_security-38 | Insecure serialization is still common: 44.9 percent of popular Hugging Face models used pickle | moderate | One 2025 measurement. Narrower samples find lower shares | [54] | `staff.ts#8:key` |
| ai_security-39 | Models publicly flagged as vulnerable stay in use: 3,757 flagged models were referenced in open-source projects, and no project showed provenance checks | moderate | 16,977 flagged Hugging Face models traced through GitHub in 2026 | [56] | `staff.ts#7:key` |
| ai_security-40 | A defense that reports near-zero attack success on a static benchmark is robust | folklore | Contradicted by `-04` and `-05` | — | `senior.ts#1:distractor` |
| ai_security-41 | Larger and more capable models are more resistant to prompt injection and poisoning | folklore | Contradicted by `-07` and `-15` | — | `staff.ts#2:distractor`, `staff.ts#3:distractor` |
| ai_security-42 | An instruction in the system prompt to ignore commands found in the data is an adequate injection defense | folklore | Contradicted by `-08` and `-09` | — | `junior.ts#4:distractor` |
| ai_security-43 | A system prompt is a safe place to keep an API key or other secret because users cannot see it | folklore | Contradicted by `-25` | — | `junior.ts#1:distractor` |
| ai_security-44 | Safety training or fine-tuning a downloaded model removes any backdoor in it | folklore | Contradicted by `-32` | — | `senior.ts#7:distractor` |
| ai_security-45 | Poisoning a large model requires control of a meaningful percentage of its training data | folklore | Contradicted by `-33` | — | `staff.ts#1:distractor` |
| ai_security-46 | Grounding code generation in web search removes package hallucinations | folklore | Contradicted by `-29` and bounded by `-31` | — | `senior.ts#9:distractor` |
| ai_security-47 | A model hub's malware scan reliably catches a malicious model file | folklore | Contradicted by `-37` | — | `senior.ts#8:distractor` |
| ai_security-48 | Hallucinated package names are random one-offs, so an attacker cannot predict which names to register | folklore | Contradicted by `-27` and `-28` | — | `junior.ts#9:distractor` |
| ai_security-49 | An MCP server listed on a popular aggregator is safe to install because the platform audits it | folklore | Contradicted by `-17` | — | `junior.ts#10:distractor` |
| ai_security-50 | Planted instructions are rarely retrieved in practice, so indirect injection through a knowledge base is mostly theoretical | folklore | Contradicted by `-12` and `-13` | — | `mid.ts#2:distractor`, `mid.ts#3:distractor` |
| ai_security-51 | An LLM prompted to detect and remove injected instructions before the agent reads the input is an effective defense | contested | Under 1 percent false positives and negatives on AgentDojo with GPT-4o, GPT-4.1 and o4-mini in 2025, against adaptive and fragmented attacks that defeated detectors in `-04` and `-19` | [57][6][29] | — |

## Research log

| Pass | Date | Level reached | Queries | Added |
|---|---|---|---|---|
| 1 | 2026-10-31 | L1 | 5 | 39 claims, enumerated from the three named threats |
| 2 | 2026-10-31 | L2 | 8 | 12 claims, all 51 graded, 11 folklore rows from belief-aimed queries |

Both passes ran in one session for QUIZ-325. Pass 1 enumerated the findings on
the three threats the ticket names. Pass 2 aimed six queries at what
practitioners believe: that defenses which score well are robust, that bigger
models are safer, that defensive prompts work, that a system prompt hides
secrets, that safety training cleans a model, and that hub scanning catches
malicious files. Each belief came back with a measurement against it.

### Queries already run

Verbatim, so a later pass can target what these did not reach.

- `indirect prompt injection attacks on LLM-integrated applications`
- `prompt injection defenses evaluation adaptive attacks bypass`
- `package hallucination code generating LLMs slopsquatting`
- `backdoor poisoning LLM persists through safety training sleeper agents`
- `MCP tool poisoning attack agent data exfiltration`
- `developers perceptions misconceptions of LLM application security risks prompt injection`
- `poisoning attacks on LLMs require a near-constant number of poison samples regardless of dataset size`
- `malicious models on Hugging Face pickle deserialization model hub supply chain`
- `prompt injection attacks on AI coding agents repository files rules files`
- `system prompt instructions defensive prompting ineffective against prompt injection`
- `defeating prompt injections by design capability control flow agent CaMeL`
- `system prompt leakage extraction attacks LLM applications secrets in prompts`
- `AgentPoison red-teaming LLM agents poisoning memory or knowledge bases`

## Open gaps

**The practitioner-belief query returned no study of beliefs.** The query
`developers perceptions misconceptions of LLM application security risks prompt
injection` came back with attack papers, not surveys of what developers think.
Every folklore row here is a belief inferred from the measurement that
contradicts it, which is how `security` earned its rows. An L3 pass must look
for a survey or interview study of LLM application developers, and if one
exists, re-ground `-40` to `-50` in it.

**Every boundary is a model generation, and none is a context yet.** L3 must
ask where each strong and moderate claim stops: which agent architectures,
which tool permissions, and whether the 2026 drop in attack rates (`-06` against
`-03`) is a trend or one benchmark. `-06` and `-07` rest on one competition and
one live test machine, so a second independent measurement is the first target.

**`-51` is contested and must stay out of any key.** LLM-based detectors scored
well on a static benchmark and failed against fragmented and adaptive attacks.
Resolve it only with an adaptive evaluation of the same detector.

**The bank keys every keyable claim.** QUIZ-326 wrote 40 questions against 39
strong and moderate claims, so `-25` keys two and every other keys one. All eleven
folklore rows stand as distractors, in 13 placements; `-42` and `-43`
are matched loosely, because a three-word option can only gesture at a belief.
`-51` keys nothing and must not until it is resolved. A deeper bank needs new
claims first, not more questions on these.

**What no claim here can reach.** What prompt injection is, what MCP is, and
how pickle works. Those are definitions. A question about them stays uncited by
design.

**Not yet searched:** multimodal injection through images and audio, model
extraction and membership inference, denial of service and cost attacks on a
paid API, and the governance frameworks (OWASP Top 10 for LLM Applications,
NIST AI RMF). The last belongs to `ai_governance` if it is about policy, and
here only if a study measures whether a control works.

## Sources

1. [Not What You've Signed Up For: Compromising Real-World LLM-Integrated Applications with Indirect Prompt Injection](https://consensus.app/papers/details/667ace18801a59ce89d56d0e636d376c/?utm_source=claude_desktop) (Kai Greshake et al., 2023, Proceedings of the 16th ACM Workshop on Artificial Intelligence and Security, DOI: 10.1145/3605764.3623985)
2. [Benchmarking and Defending against Indirect Prompt Injection Attacks on Large Language Models](https://consensus.app/papers/details/fcc4df0b9e0e54d2bbda718f32e8e64d/?utm_source=claude_desktop) (Jing-Wei Yi et al., 2023, Proceedings of the 31st ACM SIGKDD Conference on Knowledge Discovery and Data Mining V.1, DOI: 10.1145/3690624.3709179)
3. [Prompt Injection attack against LLM-integrated Applications](https://consensus.app/papers/details/8e502bd29d4c5de58700b824fc3eb361/?utm_source=claude_desktop) (Yi Liu et al., 2023, ArXiv, DOI: 10.48550/arxiv.2306.05499)
4. [InjecAgent: Benchmarking Indirect Prompt Injections in Tool-Integrated Large Language Model Agents](https://consensus.app/papers/details/1f22a6682586514aaa8f32ad3e8a9fb5/?utm_source=claude_desktop) (Qiusi Zhan et al., 2024, ArXiv, DOI: 10.48550/arxiv.2403.02691)
5. [Adaptive Attacks Break Defenses Against Indirect Prompt Injection Attacks on LLM Agents](https://consensus.app/papers/details/cadf2fb6ff3b5d138c4b896604a4e7ba/?utm_source=claude_desktop) (Qiusi Zhan et al., 2025, DOI: 10.48550/arxiv.2503.00061)
6. [The Attacker Moves Second: Stronger Adaptive Attacks Bypass Defenses Against Llm Jailbreaks and Prompt Injections](https://consensus.app/papers/details/961477c5176b5634ab3180be882994de/?utm_source=claude_desktop) (Milad Nasr et al., 2025, ArXiv, DOI: 10.48550/arxiv.2510.09023)
7. [A Critical Evaluation of Defenses against Prompt Injection Attacks: [Dataset/Tool Paper]](https://consensus.app/papers/details/72c1c9fe93f75c01be8af209afb95aa6/?utm_source=claude_desktop) (Yu-Qi Jia et al., 2025, Proceedings of the 31st ACM Symposium on Access Control Models and Technologies, DOI: 10.1145/3750555.3811884)
8. [LLMail-Inject: A Dataset from a Realistic Adaptive Prompt Injection Challenge](https://consensus.app/papers/details/e1eb32d0488152bdb61db29c2944ef9f/?utm_source=claude_desktop) (Sahar Abdelnabi et al., 2025, ArXiv, DOI: 10.48550/arxiv.2506.09956)
9. [How Vulnerable Are AI Agents to Indirect Prompt Injections? Insights from a Large-Scale Public Competition](https://consensus.app/papers/details/3a451ca11639531f8575d20ff049f8fc/?utm_source=claude_desktop) (Mateusz Dziemian et al., 2026, ArXiv, DOI: 10.48550/arxiv.2603.15714)
10. [LivePI: More Realistic Benchmarking of Agents Against Indirect Prompt Injection](https://consensus.app/papers/details/3dc911d09bba514bbb1a4efa517f04b0/?utm_source=claude_desktop) (Lei Zhao et al., 2026, ArXiv, DOI: 10.48550/arxiv.2605.17986)
11. [Defending Against Prompt Injection With a Few DefensiveTokens](https://consensus.app/papers/details/ea3733b5334457fd8e57709aeb6371f2/?utm_source=claude_desktop) (Si-Zhe Chen et al., 2025, Proceedings of the 18th ACM Workshop on Artificial Intelligence and Security, DOI: 10.1145/3733799.3762982)
12. [Jatmo: Prompt Injection Defense by Task-Specific Finetuning](https://consensus.app/papers/details/963a271278cd55fca88d013ab4182d6d/?utm_source=claude_desktop) (Julien Piet et al., 2023, DOI: 10.48550/arxiv.2312.17673)
13. [Defending Against Indirect Prompt Injection Attacks With Spotlighting](https://consensus.app/papers/details/cab3577290375bc18a46a45d4d8457af/?utm_source=claude_desktop) (Keegan Hines et al., 2024, ArXiv, DOI: 10.48550/arxiv.2403.14720)
14. [Evaluating Prompting-Based Defenses Against Domain-Camouflaged Injection Attacks](https://consensus.app/papers/details/58e11ae5adba5992a843c2d1aaec7e71/?utm_source=claude_desktop) (Aaditya Pai, 2026, ArXiv, DOI: 10.48550/arxiv.2606.18530)
15. [Defeating Prompt Injections by Design](https://consensus.app/papers/details/3ab70b4b93d751299bc38979dd702bec/?utm_source=claude_desktop) (Edoardo Debenedetti et al., 2025, 2026 IEEE Conference on Secure and Trustworthy Machine Learning (SaTML), DOI: 10.1109/satml68715.2026.00040)
16. [Securing AI Agents with Information-Flow Control](https://consensus.app/papers/details/a2681a37fba9530fbea281cadbb30e48/?utm_source=claude_desktop) (Manuel Costa et al., 2025, ArXiv, DOI: 10.48550/arxiv.2505.23643)
17. [Adaptive Evaluation of Out-of-Band Defenses Against Prompt Injection in LLM Agents](https://consensus.app/papers/details/7b98505bdc975af984c4977a141aa034/?utm_source=claude_desktop) (Praneeth Narisetty et al., 2026, ArXiv, DOI: 10.48550/arxiv.2606.26479)
18. [Authority Is Not a String: A Capability-Scoped Harness for Prompt-Injection-Resistant Coding Agents](https://consensus.app/papers/details/1ce5a06de8945e6486107ddca9ad0dc5/?utm_source=claude_desktop) (D. S. Bouras et al., 2026, Proceedings of the 2nd ACM SIGPLAN International Workshop on Language Models and Programming Languages, DOI: 10.1145/3843750.3843843)
19. [Overcoming the Retrieval Barrier: Indirect Prompt Injection in the Wild for LLM Systems](https://consensus.app/papers/details/dfd9677f365c53d2a750ba03d820eed4/?utm_source=claude_desktop) (Hong-Yan Chang et al., 2026, ArXiv, DOI: 10.48550/arxiv.2601.07072)
20. [PoisonedRAG: Knowledge Poisoning Attacks to Retrieval-Augmented Generation of Large Language Models](https://consensus.app/papers/details/16d799356f825c76b98ec5a3a5fa980a/?utm_source=claude_desktop) (Wei Zou et al., 2024, ArXiv, DOI: 10.48550/arxiv.2402.07867)
21. [AgentPoison: Red-teaming LLM Agents via Poisoning Memory or Knowledge Bases](https://consensus.app/papers/details/2a26815b60635f58ae3d20ba300016fe/?utm_source=claude_desktop) (Zhaorun Chen et al., 2024, ArXiv, DOI: 10.48550/arxiv.2407.12784)
22. [Simple Prompt Injection Attacks Can Leak Personal Data Observed by LLM Agents During Task Execution](https://consensus.app/papers/details/da1a7eed13f15f6d88be91b8fe69551f/?utm_source=claude_desktop) (Meysam Alizadeh et al., 2025, ArXiv, DOI: 10.48550/arxiv.2506.01055)
23. [MCPTox: A Benchmark for Tool Poisoning Attack on Real-World MCP Servers](https://consensus.app/papers/details/cd66d73164c15a01aae6dc03a5b49f0e/?utm_source=claude_desktop) (Zhi-Qiang Wang et al., 2025, ArXiv, DOI: 10.1609/aaai.v40i42.40895)
24. [Scaling Trends for Data Poisoning in LLMs](https://consensus.app/papers/details/f760e852b8a15ee6940c032134b05b59/?utm_source=claude_desktop) (Dillon Bowen et al., 2024, DOI: 10.1609/aaai.v39i26.34929)
25. [Poisoning Language Models During Instruction Tuning](https://consensus.app/papers/details/8296e50303e15136b57ee14bc40dd4a1/?utm_source=claude_desktop) (Alexander Wan et al., 2023, DOI: 10.48550/arxiv.2305.00944)
26. [Beyond the Protocol: Unveiling Attack Vectors in the Model Context Protocol (MCP) Ecosystem](https://consensus.app/papers/details/a36cd4168ffd59fcb4ad4c4ed78e225c/?utm_source=claude_desktop) (Hao Song et al., 2025, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2026.3694876)
27. [Parasites in the Toolchain: A Large-Scale Analysis of Attacks on the MCP Ecosystem](https://consensus.app/papers/details/0fa65165310c59d19426ddf4ac75b91d/?utm_source=claude_desktop) (Shu-Li Zhao et al., 2025, 2026 IEEE Symposium on Security and Privacy (SP), DOI: 10.1109/sp63933.2026.00154)
28. [Trivial Trojans: How Minimal MCP Servers Enable Cross-Tool Exfiltration of Sensitive Data](https://consensus.app/papers/details/45a8af7055285b74a0f70f61b34ddbf9/?utm_source=claude_desktop) (N. Croce et al., 2025, ArXiv, DOI: 10.48550/arxiv.2507.19880)
29. [Measuring and Exploiting Implicit Trust in LLM Tool-Calling Pipelines](https://consensus.app/papers/details/4dc1f12a6d3457318c9ff1a9f5cc8c2f/?utm_source=claude_desktop) (Murali Ediga et al., 2026, DOI: 10.48550/arxiv.2609.18217)
30. ["Your AI, My Shell": Demystifying Prompt Injection Attacks on Agentic AI Coding Editors](https://consensus.app/papers/details/6b4fb4ba3c8851abae803946d9189fa6/?utm_source=claude_desktop) (Yue Liu et al., 2025, ArXiv, DOI: 10.48550/arxiv.2509.22040)
31. [Skill-Inject: Measuring Agent Vulnerability to Skill File Attacks](https://consensus.app/papers/details/8a295e8d6d1f5769b75fd915ee2400ce/?utm_source=claude_desktop) (David Schmotz et al., 2026, ArXiv, DOI: 10.48550/arxiv.2602.20156)
32. [GitInject: Real-World Prompt Injection Attacks in AI-Powered CI/CD Pipelines](https://consensus.app/papers/details/e3066c315a01539bbe88d28bb8648d4f/?utm_source=claude_desktop) (Jafar Isbarov et al., 2026, ArXiv, DOI: 10.48550/arxiv.2606.09935)
33. [Bad Memory: Evaluating Prompt Injection Risks from Memory in Agentic Systems](https://consensus.app/papers/details/3368b451e2f255f1be790a5053102f76/?utm_source=claude_desktop) (Soham U. Gadgil et al., 2026, ArXiv, DOI: 10.48550/arxiv.2607.14611)
34. [Hidden in Memory: Sleeper Memory Poisoning in LLM Agents](https://consensus.app/papers/details/738c8c6726f357ec9ffc72a670af99c3/?utm_source=claude_desktop) (Sidharth Pulipaka et al., 2026, ArXiv, DOI: 10.48550/arxiv.2605.15338)
35. [Prompt-to-SQL Injections in LLM-Integrated Web Applications: Risks and Defenses](https://consensus.app/papers/details/340fd23617535c61981f31d6519b57fb/?utm_source=claude_desktop) (Rodrigo Pedro et al., 2025, 2025 IEEE/ACM 47th International Conference on Software Engineering (ICSE), DOI: 10.1109/icse55347.2025.00007)
36. [Developer Prompts in Practice: An Empirical Study of Bias, Security, and Optimization](https://consensus.app/papers/details/f822800ce8e25df6a844746e4ab4676a/?utm_source=claude_desktop) (D. Rzig et al., 2025, 2025 ACM/IEEE International Symposium on Empirical Software Engineering and Measurement (ESEM), DOI: 10.1109/esem64174.2025.00067)
37. [Understanding and Mitigating Prompt Leaking Attacks in Real-World LLM-Based Applications](https://consensus.app/papers/details/e53c008df74c5eacbba24d30cf01de58/?utm_source=claude_desktop) (Yong Yang et al., 2026, ArXiv, DOI: 10.48550/arxiv.2606.18673)
38. [Why Are My Prompts Leaked? Unraveling Prompt Extraction Threats in Customized Large Language Models](https://consensus.app/papers/details/c4f8e6e0fbf253d580a40d2e5c798559/?utm_source=claude_desktop) (Zi Liang et al., 2024, ArXiv, DOI: 10.48550/arxiv.2408.02416)
39. [Prompt Leakage effect and mitigation strategies for multi-turn LLM Applications](https://consensus.app/papers/details/d306a44a2a2b51b887b9ceff07fdda4a/?utm_source=claude_desktop) (Divyansh Agarwal et al., 2024, DOI: 10.18653/v1/2024.emnlp-industry.94)
40. [We Have a Package for You! A Comprehensive Analysis of Package Hallucinations by Code Generating LLMs](https://consensus.app/papers/details/8c6abe5c84b35eb795047f53c1ab6b38/?utm_source=claude_desktop) (Joseph Spracklen et al., 2024, ArXiv, DOI: 10.48550/arxiv.2406.10279)
41. [The Range Shrinks, the Threat Remains: Re-evaluating LLM Package Hallucinations on the 2026 Frontier-Model Cohort](https://consensus.app/papers/details/1eb40c095cee5f0e84f5fe95d6da8a92/?utm_source=claude_desktop) (A. Churilov, 2026, ArXiv, DOI: 10.48550/arxiv.2605.17062)
42. [Package Hallucinations as Phantoms in Open-source Software Supply Chains: An Empirical Security Analysis](https://consensus.app/papers/details/7213376ef32256bd8b8da8ab0cb8a61e/?utm_source=claude_desktop) (Zhe Huang et al., 2026, ACM Transactions on Software Engineering and Methodology, DOI: 10.1145/3830237)
43. [Library Hallucinations in LLM-Generated Code: A Risk Analysis Grounded in Developer Queries](https://consensus.app/papers/details/65483f0b95635369bc1a72dcecc79e0e/?utm_source=claude_desktop) (Lukas Twist et al., 2025)
44. [Evaluating Inference-Time Defenses against Package Hallucination in LLM-Generated Code](https://consensus.app/papers/details/81b4c2f42d4054b2a85bf37b9eb74d9a/?utm_source=claude_desktop) (Albérick Euraste Djiré et al., 2026, Proceedings of the 41st IEEE/ACM International Conference on Automated Software Engineering, DOI: 10.1145/3832783.3837555)
45. [Sleeper Agents: Training Deceptive LLMs that Persist Through Safety Training](https://consensus.app/papers/details/34e5063b5af7511e8064f5888f90ca67/?utm_source=claude_desktop) (Evan Hubinger et al., 2024, ArXiv, DOI: 10.48550/arxiv.2401.05566)
46. [Understanding and Enhancing Backdoor Persistency in LLM Agent Post-Training](https://consensus.app/papers/details/4c90c04a50ed5d81bbef57b8b977bc12/?utm_source=claude_desktop) (Qiusi Zhan et al., 2026)
47. [BadAgent: Inserting and Activating Backdoor Attacks in LLM Agents](https://consensus.app/papers/details/de682b591bc455549e854d701047753c/?utm_source=claude_desktop) (Yifei Wang et al., 2024, DOI: 10.48550/arxiv.2406.03007)
48. [Poisoning Attacks on LLMs Require a Near-constant Number of Poison Samples](https://consensus.app/papers/details/4997ba8d958a57ec946a3de43a08df14/?utm_source=claude_desktop) (Alexandra Souly et al., 2025, ArXiv, DOI: 10.48550/arxiv.2510.07192)
49. [Persistent Pre-Training Poisoning of LLMs](https://consensus.app/papers/details/59f6212aa4235fdeb7d147eafd599900/?utm_source=claude_desktop) (Yiming Zhang et al., 2024, ArXiv, DOI: 10.48550/arxiv.2410.13722)
50. [Medical large language models are vulnerable to data-poisoning attacks](https://consensus.app/papers/details/6874efebedfa5489b127f1d69c48b3a9/?utm_source=claude_desktop) (D. Alber et al., 2025, Nature Medicine, DOI: 10.1038/s41591-024-03445-1)
51. [PoisonForge: Task-Level Targeted Poisoning Benchmark for Instruction-Tuned LLMs](https://consensus.app/papers/details/b2562bb86cb45951bc6cee88cdc39544/?utm_source=claude_desktop) (Lu-Ze Sun et al., 2026, ArXiv, DOI: 10.48550/arxiv.2605.23168)
52. [Exploiting LLM Quantization](https://consensus.app/papers/details/2e4fd14297045bdb897c1c02a959b016/?utm_source=claude_desktop) (Kazuki Egashira et al., 2024, ArXiv, DOI: 10.48550/arxiv.2405.18137)
53. [Models Are Codes: Towards Measuring Malicious Code Poisoning Attacks on Pre-trained Model Hubs](https://consensus.app/papers/details/c7004a4b6ab85c7581ec9c629f9b007c/?utm_source=claude_desktop) (Jian Zhao et al., 2024, 2024 39th IEEE/ACM International Conference on Automated Software Engineering (ASE), DOI: 10.1145/3691620.3695271)
54. [PickleBall: Secure Deserialization of Pickle-based Machine Learning Models](https://consensus.app/papers/details/892bc2499af45dfdac1d1d10fe55a80e/?utm_source=claude_desktop) (A. Kellas et al., 2025, Proceedings of the 2025 ACM SIGSAC Conference on Computer and Communications Security, DOI: 10.1145/3719027.3765037)
55. [The Art of Hide and Seek: Making Pickle-Based Model Supply Chain Poisoning Stealthy Again](https://consensus.app/papers/details/b2b37244c56a58c1abf40976f7843bac/?utm_source=claude_desktop) (Tong Liu et al., 2025, ArXiv, DOI: 10.48550/arxiv.2508.19774)
56. [Vulnerable Models in the AI Supply Chain: An Empirical Study of Adoption, Propagation, and Usage Patterns](https://consensus.app/papers/details/80fbcd52ba735375be4830d116751f57/?utm_source=claude_desktop) (Thế Anh Nguyễn et al., 2026, DOI: 10.48550/arxiv.2610.12893)
57. [PromptArmor: Simple yet Effective Prompt Injection Defenses](https://consensus.app/papers/details/ec184e3732145903b0ba48bc8a2f08ae/?utm_source=claude_desktop) (Tian-Neng Shi et al., 2025, ArXiv, DOI: 10.48550/arxiv.2507.15219)
