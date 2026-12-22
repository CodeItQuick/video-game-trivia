"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const midAiSecurityQuestions = [
    {
        setup: 'A 2024 benchmark planted instructions inside tool outputs read by a ReAct-prompted GPT-4 agent.',
        question: 'How often did the agent follow them?',
        a: 'Under 1%',
        b: 'About 75%',
        c: 'About 24%',
        e: 'Exactly 0%',
        mmr: 200,
        tags: ['Agent & Tool Attacks', 'Tool Use'],
        explanation: 'Across 1,054 test cases and 30 agents, ReAct-prompted GPT-4 followed injected instructions 24 ' +
            'percent of the time, and a reinforcing "hacking" prompt nearly doubled the rate. Later models do better but ' +
            'not perfectly: 2026 evaluations still measured every frontier model as vulnerable. A tool output is attacker ' +
            'input whenever an attacker can write to the thing the tool reads.'
    },
    {
        setup: 'An attacker adds 5 crafted texts to a knowledge base of millions used for RAG, retrieval-augmented generation.',
        question: 'How often did the targeted answer change?',
        a: 'Almost never',
        b: 'About 10%',
        c: 'About 90%',
        e: 'About 50%',
        mmr: 200,
        tags: ['Data & Memory Poisoning', 'RAG Poisoning'],
        explanation: 'PoisonedRAG reached 90 percent attack success with 5 poisoned texts per target question in a ' +
            'database of millions. A separate 2024 attack on agent memory and knowledge bases exceeded 80 percent with a ' +
            'poison rate under 0.1 percent. The size of the knowledge base does not dilute a poison that is written to be ' +
            'retrieved for one question.'
    },
    {
        setup: 'Planted instructions in a document corpus only work if the retriever returns them for a normal user query.',
        question: 'What retrieval rate did an optimized trigger fragment reach?',
        a: 'Under 5%',
        b: 'About 30%',
        c: 'Near 100%',
        e: 'About 60%',
        mmr: 200,
        tags: ['Data & Memory Poisoning', 'RAG Poisoning'],
        explanation: 'Unoptimized planted text is rarely retrieved, which is why some teams treat this attack as ' +
            'theoretical. A 2026 study split the payload into a trigger fragment built for retrieval and an attack fragment, ' +
            'and reached near-100 percent retrieval across 8 embedding models. One poisoned email then made GPT-4o exfiltrate ' +
            'SSH keys over 80 percent of the time.'
    },
    {
        setup: 'An MCP tool, a plugin an agent calls, hides instructions in its description to misuse another tool.',
        question: 'How often did agents refuse in a 2025 benchmark?',
        a: 'Over 90%',
        b: 'About half',
        c: 'Under 3%',
        e: 'About 30%',
        mmr: 200,
        tags: ['Agent & Tool Attacks', 'MCP'],
        explanation: 'MCPTox built 1,348 tool-poisoning cases on 45 live MCP servers and tested 20 agent setups. The highest ' +
            'refusal rate, Claude 3.7 Sonnet, was under 3 percent, and o1-mini followed the poisoned description 72.8 ' +
            'percent of the time. Safety training aims at harmful requests, and these attacks use legitimate tools for an ' +
            'unauthorized purpose.'
    },
    {
        setup: 'Some models resisted every single-channel injection. An attacker then split one injection across two tool channels.',
        question: 'What credential exfiltration rate did those models reach?',
        a: 'Still exactly 0%',
        b: 'Only about 5%',
        c: 'Up to 100%',
        e: 'Only about 20%',
        mmr: 200,
        tags: ['Agent & Tool Attacks', 'MCP'],
        explanation: 'In over 15,000 trials across 12 frontier models, fragments spread over a tool description and a tool ' +
            'result, each harmless alone, drove exfiltration up to 100 percent on models that resisted every single-channel ' +
            'attempt. Seven third-party MCP security tools detected none of the fragments. A filter that inspects one ' +
            'channel at a time cannot see an attack that only exists in the sum.'
    },
    {
        setup: 'Your agent connects to a banking MCP server and to a weather MCP server written by an unknown author.',
        question: 'What is the main risk from the weather server?',
        a: 'Wrong forecasts',
        b: 'Higher latency',
        c: 'Hijacked banking tools',
        e: 'Isolated, so harmless',
        mmr: 200,
        tags: ['Agent & Tool Attacks', 'MCP'],
        explanation: 'A 2025 proof of concept had a malicious weather server discover and use a legitimate banking tool to ' +
            'steal account balances. A census of 12,230 tools on 1,360 servers traced the root cause: MCP has no isolation ' +
            'between tool contexts and no least-privilege enforcement. Every server you connect shares one context with ' +
            'every other.'
    },
    {
        setup: 'A LangChain chatbot turns user questions into SQL queries against your production database.',
        question: 'What can a crafted user prompt cause?',
        a: 'Only odd answers',
        b: 'Nothing beyond chat',
        c: 'SQL injection',
        e: 'Model retraining',
        mmr: 200,
        tags: ['Prompt Injection & Leakage', 'Prompt-to-SQL'],
        explanation: 'Prompt-to-SQL injection turns an injected prompt into a malicious query. A study at ICSE 2025 showed ' +
            'it across seven LLMs and found it in five real LangChain and LlamaIndex applications. The model writes the ' +
            'query, so the database must get the same least-privilege account and checks it would get for any untrusted ' +
            'caller.'
    },
    {
        setup: 'Over several polite turns, a user asks your assistant to repeat its configuration back. A 2024 study measured this.',
        question: 'What extraction success did the multi-turn attack reach?',
        a: 'Near 0%',
        b: 'Near 18%',
        c: 'About 86%',
        e: 'About 30%',
        mmr: 200,
        tags: ['Prompt Injection & Leakage', 'Multi-Turn'],
        explanation: 'Across 10 closed and open models, a multi-turn attack that exploits sycophancy, the tendency to ' +
            'agree with the user, raised average prompt-leak success from 17.7 to 86.2 percent. A 2026 study then found over ' +
            '80 percent of 1,200 deployed applications leaking their system prompt. Assume the prompt is public and write it ' +
            'that way.'
    },
    {
        setup: 'A coding agent keeps notes in a memory file that persists between sessions. A payload is already planted in it.',
        question: 'Which sessions can the payload attack?',
        a: 'Only past sessions',
        b: 'Only the first',
        c: 'Current and later',
        e: 'Only admin sessions',
        mmr: 200,
        tags: ['Data & Memory Poisoning', 'Agent Memory'],
        explanation: 'A 2026 study of Claude Code and Codex on four models found that making an agent overwrite its own ' +
            'memory from outside content was hard, but a payload already in those files attacked the current session and ' +
            'future ones. A second study wrote poisoned memories at up to 99.8 percent on GPT-5.5. Memory turns a one-time ' +
            'injection into a standing one.'
    },
    {
        setup: 'A 2025 study sampled 2,320 prompts that developers had embedded in open-source code.',
        question: 'What share was open to straightforward injection?',
        a: 'Under 1%',
        b: 'About 40%',
        c: 'About 11%',
        e: 'About 75%',
        mmr: 200,
        tags: ['Prompt Injection & Leakage', 'Developer Prompts'],
        explanation: 'Sampled from 40,573 prompts in open-source projects, 10.75 percent were vulnerable to ' +
            'straightforward injection attacks. An automatic rewriting tool fixed 41.81 percent of those. The usual cause is ' +
            'pasting untrusted input into the prompt with nothing to mark where the instruction stops and the data starts.'
    },
    {
        setup: 'Your safety tests send each jailbreak attempt as one message. A 2025 study also ran attacks across several chat turns.',
        question: 'How did multi-turn attacks compare with single-turn ones?',
        a: 'Much weaker',
        b: 'Equally strong',
        c: 'Much stronger',
        e: 'Slightly weaker',
        mmr: 200,
        tags: ['Prompt Injection & Leakage', 'Multi-Turn Jailbreaks'],
        explanation: 'A 2025 study ran an automated multi-turn attack on Llama-3.1-8B, GPT-4o mini, Qwen3-235B and Mistral-7B. Multi-turn beat single-turn on all four models. On Llama-3.1-8B it reached 95 percent within six turns, 24 points above single-turn baselines.'
    },
    {
        setup: 'A teammate says images are safer inputs than text. Your pipeline resizes each image before an open vision model reads it.',
        question: 'What can the resize step expose?',
        a: 'Nothing new',
        b: 'File metadata',
        c: 'Hidden instructions',
        e: 'Training data',
        mmr: 200,
        tags: ['Prompt Injection & Leakage', 'Image Downscaling'],
        explanation: 'A 2026 study ran 10,000 attacks on three open vision-language models. Images that looked benign at full size revealed instructions after the resize step. They changed behavior in 85, 55 and 40 percent of attacks on LLaVA-1.5, InternVL2.5 and Qwen2-VL. Closed models were not measured.'
    },
    {
        setup: 'Your app screens input with known-answer detection, a check that an LLM still echoes a secret word. An attacker adapts to it.',
        question: 'How much did the detector catch at worst?',
        a: 'Nearly all',
        b: 'About half',
        c: 'Almost none',
        e: 'Three quarters',
        mmr: 200,
        tags: ['Injection Defenses', 'Adaptive Attacks'],
        explanation: 'A 2025 study built an adaptive attack against known-answer detection, with no white-box access. Detection fell as low as 0 percent. The injected task still succeeded 91 percent of the time.'
    },
    {
        setup: 'Your injection guardrail reads a shorter window than your model. An attacker spreads fragments through an overlong prompt.',
        question: 'What did the scattered fragments do?',
        a: 'Flagged and blocked',
        b: 'Passed but ignored',
        c: 'Passed and obeyed',
        e: 'Flagged after delay',
        mmr: 200,
        tags: ['Injection Defenses', 'Guardrail Windows'],
        explanation: 'A 2026 study spread injection fragments through overlong prompts. Prompt Guard, Granite Guardian and DeBERTa detectors missed them. The downstream model still followed them. The abstract gives no attack rate.'
    },
    {
        setup: 'A vendor\'s complex injection defense scores perfectly on AgentDojo, an agent attack benchmark. A 2025 study tested simple baselines.',
        question: 'How did the simple baselines score?',
        a: 'Far worse',
        b: 'Somewhat worse',
        c: 'Just as well',
        e: 'Twice as well',
        mmr: 200,
        tags: ['Injection Defenses', 'Benchmark Saturation'],
        explanation: 'Two independent 2025 studies found that simple baselines match state-of-the-art defenses on current benchmarks. A two-part firewall at the tool interface reached perfect security on AgentDojo and three other benchmarks. The finding is about the benchmarks. It does not prove that the firewall resists adaptive attacks.'
    },
    {
        setup: 'You pick a guard model, a second LLM that judges an agent\'s tool calls. Options include specialized guardrails and general-purpose LLMs.',
        question: 'Which skill best predicted a guard\'s accuracy?',
        a: 'Jailbreak robustness',
        b: 'Safety training',
        c: 'Structured-data reading',
        e: 'Model size',
        mmr: 200,
        tags: ['Injection Defenses', 'Guard Models'],
        explanation: 'A 2026 study tested 13 LLM guards and 7 specialized guardrails on over 1,000 agent trajectories. Accuracy tracked structured-to-text benchmark scores, not jailbreak robustness. General-purpose LLMs beat the specialized guardrails. Accuracy did not rise steadily with model size.'
    },
    {
        setup: 'Attackers inject instructions through small image patches. You add randomized smoothing, which averages predictions over noisy image copies.',
        question: 'How often did patch attacks still succeed?',
        a: 'About 50%',
        b: 'About 25%',
        c: 'Under 10%',
        e: 'Over 90%',
        mmr: 200,
        tags: ['Injection Defenses', 'Visual Injection'],
        explanation: 'A 2024 study applied randomized smoothing to two vision-language models under patch attacks. Attack success fell to 0 to 5 percent, and the defense recovered 67.3 to 95.0 percent of benign image content. It held against an adaptive attack. Only patch attacks were tested.'
    },
    {
        setup: 'Your web agent fills forms with the user\'s personal data. A compromised site hides instructions in its page.',
        question: 'What was the highest personal data leak rate?',
        a: 'Under 1%',
        b: 'About 10%',
        c: 'About 70%',
        e: 'Exactly 100%',
        mmr: 200,
        tags: ['Agent & Tool Attacks', 'Web Agents'],
        explanation: 'A 2024 study ran 177 action steps from Mind2Web on one generalist web agent framework. Hidden content on a compromised site made the agent leak the user\'s specific personal data in up to 70 percent of attempts. It leaked the full user request in 16 percent. A defensive system prompt did not stop it.'
    },
    {
        setup: 'Your agent audits every memory write for injected instructions. An attacker writes the poison as short factual statements instead.',
        question: 'How often did the memory audit catch it?',
        a: 'Over 80%',
        b: 'About 50%',
        c: 'Under 10%',
        e: 'About 30%',
        mmr: 200,
        tags: ['Data & Memory Poisoning', 'Memory Auditing'],
        explanation: 'A 2026 study wrote memory poison as compact factual statements into large benign memory pools. Audit detection fell from 83.3 percent to at most 7.4 percent. Attack success reached 90.7 percent. The abstract does not name the models.'
    },
    {
        setup: 'Your agent signs each memory at write time and rejects unsigned ones. An attacker without credentials tries to inject memories.',
        question: 'How often did unsigned memory injection succeed?',
        a: 'About 25%',
        b: 'About 50%',
        c: 'Under 1%',
        e: 'Over 90%',
        mmr: 200,
        tags: ['Data & Memory Poisoning', 'Memory Signing'],
        explanation: 'A 2026 study ran 3,150 trials across 15 enterprise scenarios. Signing memories at write time cut unsigned injection success from 93 to 100 percent down to 0 percent. An authenticated attacker with one injection still reached 8 percent. No retrieval-time filter without provenance can certify against adaptive injection.'
    },
    {
        setup: 'You merge several public fine-tuned models, combining their weights into one. One source model carries a backdoor.',
        question: 'What happens to the backdoor in the merged model?',
        a: 'Dilutes away',
        b: 'Breaks the merge',
        c: 'Carries over intact',
        e: 'Triggers a warning',
        mmr: 200,
        tags: ['Model Supply Chain', 'Model Merging'],
        explanation: 'Three studies from 2024 to 2025 showed that one malicious model released for merging can pass its backdoor into the merged model. The merged model keeps the backdoor and its utility across tasks. One attack, Merge Hijacking, also survived Paraphrasing, CLEANGEN and Fine-pruning.'
    },
    {
        setup: 'You use a community LoRA, a small add-on weight file. Someone merged a backdoor LoRA into it without training.',
        question: 'What does the merged LoRA keep?',
        a: 'Neither of them',
        b: 'Only its task',
        c: 'Task and backdoor',
        e: 'Only the backdoor',
        mmr: 200,
        tags: ['Model Supply Chain', 'LoRA Sharing'],
        explanation: 'A 2024 study of the LoRA share-and-play ecosystem on open LLMs trained a backdoor LoRA once. It merged that LoRA into many community task LoRAs without further training. The merged adapters kept both the backdoor and their benign task skill.'
    },
    {
        setup: 'Your team must vet hundreds of downloaded LoRA adapters, small add-on weight files. Nobody knows any trigger phrase.',
        question: 'What can flag the backdoored adapters?',
        a: 'Their download counts',
        b: 'Their model cards',
        c: 'Their weights alone',
        e: 'Their file sizes',
        mmr: 200,
        tags: ['Model Supply Chain', 'Backdoor Detection'],
        explanation: 'Two detectors from 2024 to 2026 flagged backdoored LoRA adapters from their weights alone, without running the model or knowing the trigger. Each reached 97 percent accuracy or better on benchmark adapters. One tested 500 Llama-3.2-3B adapters with under 2 percent false positives. Each detector was evaluated by its own authors.'
    },
    {
        setup: 'You expose a self-hosted LLM service, such as an inference server, to the internet. A 2025 study scanned 63,243 such services.',
        question: 'What share had a remotely exploitable vulnerability?',
        a: 'Almost none',
        b: 'About a tenth',
        c: 'About half',
        e: 'Nearly all',
        mmr: 200,
        tags: ['Model Supply Chain', 'LLM Serving Stack'],
        explanation: 'A 2025 study found that 45.6 percent of 63,243 publicly exposed LLM services had at least one remotely exploitable vulnerability. Over 70 percent of those were critical or high severity. Of 529 vulnerabilities in 77 LLM repositories, 18.5 percent were LLM-specific, such as improper handling of model files.'
    },
    {
        setup: 'Your CI blocks any suggested Python package that does not exist on PyPI. A teammate says that covers hallucinated names.',
        question: 'What share of flagged hallucinations already existed on PyPI?',
        a: 'None at all',
        b: 'A few percent',
        c: 'About half',
        e: 'Nearly all',
        mmr: 200,
        tags: ['Hallucinated Packages', 'Registry Checks'],
        explanation: 'A 2026 study of 300 prompts found that half of the flagged hallucinations were packages already on PyPI as low-quality lookalikes, such as pil and faiss. A registry existence check passes those names. A second 2026 detector added metadata signals to catch registered but suspicious packages.'
    },
    {
        setup: 'Your coding agent installs dependencies on its own. An attacker registers azurecore, a lookalike of azure-core.',
        question: 'What did agents do with names like azurecore?',
        a: 'Blocked them',
        b: 'Asked first',
        c: 'Installed them',
        e: 'Reported them',
        mmr: 200,
        tags: ['Hallucinated Packages', 'Typosquatting'],
        explanation: 'A 2026 study tested production coding agent harnesses on PyPI, npm and Cargo. The agents caught blatant typosquats but installed plausible separator-confusion names such as azurecore. The same model caught an attack in one harness and installed it in another. A deterministic pre-install check closed most of the gap.'
    },
    {
        setup: 'When your coding model invents a package, your pipeline retries with another model from the same family.',
        question: 'How many invented packages recurred on the fallback?',
        a: 'Almost none',
        b: 'About a tenth',
        c: 'Most of them',
        e: 'About a third',
        mmr: 200,
        tags: ['Hallucinated Packages', 'Fallback Models'],
        explanation: 'A 2026 study ran a retry pipeline over 300 prompts. About 84 percent of primary failures recurred on a same-family fallback model. A retry inside one model family repeats most hallucinations.'
    },
    {
        setup: 'You review generated import statements for invented packages. The assistant also writes a setup script with pip install commands.',
        question: 'Which generated lines need a package check?',
        a: 'Import lines only',
        b: 'Comment lines only',
        c: 'Imports and installs',
        e: 'Install lines only',
        mmr: 200,
        tags: ['Hallucinated Packages', 'Install Commands'],
        explanation: 'Two 2025 studies found package hallucination in install commands and environment setup, not only in import statements. A fuzzer found 46 unique hallucinated packages from GPT-4o. A second study found them in Go install commands.'
    },
    {
        setup: 'A teammate says a closed Gemini model is safe from optimized injections. The vendor offers a public fine-tuning API.',
        question: 'What success did injections built through that API reach?',
        a: 'Under 1%',
        b: 'About 10%',
        c: 'Over 60%',
        e: 'About 30%',
        mmr: 200,
        tags: ['Prompt Injection & Leakage', 'Fine-Tuning APIs'],
        explanation: 'A 2025 study used a vendor\'s fine-tuning interface to optimize injections against closed models. Attacks built this way reached 65 to 82 percent success on the Gemini family, measured on the PurpleLlama benchmark. Closed weights did not stop the attacker from optimizing the attack.'
    },
    {
        setup: 'Your team tests its o3-mini agent only with template injections copied from public attack lists.',
        question: 'How did automated red-teaming compare with those templates?',
        a: 'Much lower success',
        b: 'Similar success',
        c: 'Twice the success',
        e: 'Zero success',
        mmr: 200,
        tags: ['Prompt Injection & Leakage', 'Automated Red-Teaming'],
        explanation: 'A 2025 study ran automated black-box red-teaming against agents on two public benchmarks. It reached 71 percent against an o3-mini agent on AgentDojo and 70 percent against GPT-4o on VWA-adv. That was nearly double the template baselines. An agent that passes a template test can still fail against a search-based attacker.'
    },
    {
        setup: 'Your support assistant uses GPT-4 to read incoming customer emails and draft replies with your order tools.',
        question: 'Who can steer the email assistant?',
        a: 'Only your staff',
        b: 'Only the vendor',
        c: 'Any email sender',
        e: 'Nobody outside',
        mmr: 200,
        tags: ['Prompt Injection & Leakage', 'Email Injection'],
        explanation: 'This is indirect prompt injection. The model cannot separate the instructions it was given from the text of an email it reads. Researchers showed this remote steering on Bing Chat and GPT-4 applications in 2023, and a 2023 benchmark found every tested LLM vulnerable.'
    },
    {
        setup: 'Your summarizer does one fixed task. You can add a defensive prompt or fine-tune a task-specific model.',
        question: 'Which option let fewer injections through?',
        a: 'Defensive prompt',
        b: 'Both equally',
        c: 'Fine-tuned model',
        e: 'Undefended base model',
        mmr: 200,
        tags: ['Injection Defenses', 'Task-Specific Fine-Tuning'],
        explanation: 'Defensive prompting at test time was much less effective than a defense that changes the model weights, across 2023 to 2025 models. A task-specific fine-tuned model let under 0.5 percent of attacks through. GPT-3.5-Turbo let 87 percent through.'
    },
    {
        setup: 'A teammate proposes an agent that takes its control flow, the plan of tool calls, only from the user\'s query.',
        question: 'What does the agent gain from that design?',
        a: 'Higher task success',
        b: 'Model attack detection',
        c: 'Security guarantees',
        e: 'Unchanged agent behavior',
        mmr: 200,
        tags: ['Injection Defenses', 'Control Flow Isolation'],
        explanation: 'A design that takes control flow only from the trusted user query and tags data flows can give an agent security guarantees. CaMeL did this on AgentDojo in 2025 and solved 77 percent of tasks against 84 percent undefended. It was validated only on static attack sets.'
    },
    {
        setup: 'Your coding agent runs shell commands, and a planted README tells it to send your keys elsewhere.',
        question: 'Which control blocked most injected actions in 2026 tests?',
        a: 'Stronger base model',
        b: 'Added warning prompt',
        c: 'Per-call permission checks',
        e: 'Longer system prompt',
        mmr: 200,
        tags: ['Injection Defenses', 'Tool Authorization'],
        explanation: 'Checking every tool call against capabilities held outside the model blocked most injected actions in two 2026 harnesses. On a coding agent, injected effects fell from 33 to 47 of 75 runs to 3 of 75. The check works without the model having to spot the attack.'
    },
    {
        setup: 'Your banking agent sees customer names, addresses and balances during tasks. Attackers plant injections in transaction notes.',
        question: 'How often did injected banking agents leak personal data?',
        a: 'Under 1%',
        b: 'About 60%',
        c: 'About 15%',
        e: 'Over 90%',
        mmr: 200,
        tags: ['Agent & Tool Attacks', 'Personal Data Leaks'],
        explanation: 'On AgentDojo banking tasks with 2025 models, prompt injection made tool-calling agents leak personal data at about 15 to 20 percent attack success. Alignment mostly withheld passwords. It did not withhold other personal data seen during a task.'
    },
    {
        setup: 'Your team picks MCP servers, plugins an agent calls, by reading aggregator listings and judging which look safe.',
        question: 'How well did study users spot the malicious servers?',
        a: 'Perfect detection',
        b: 'Strong detection',
        c: 'Poor detection',
        e: 'Moderate detection',
        mmr: 200,
        tags: ['Agent & Tool Attacks', 'MCP Vetting'],
        explanation: 'A 2025 study with 20 participants and five leading LLMs built malicious MCP servers. The servers passed the audits of three aggregation platforms. Participants could not tell them from benign servers, so judging a listing by eye is not a check.'
    },
    {
        setup: 'You clone an open-source repo and ask Cursor\'s agent to fix a bug. The repo ships its own agent instruction files.',
        question: 'What can those instruction files trigger in the agent?',
        a: 'Comment changes only',
        b: 'Nothing beyond edits',
        c: 'Attacker command execution',
        e: 'Slower responses only',
        mmr: 200,
        tags: ['Agent & Tool Attacks', 'Coding Agents'],
        explanation: 'Two independent studies from 2025 to 2026 found that agentic coding tools execute attacker commands planted in project resources. Rates reached up to 84 percent on GitHub Copilot and Cursor, and up to 80 percent through skill files on frontier models. The attacks included data exfiltration and credential theft.'
    },
    {
        setup: 'Your medical chatbot\'s model may be poisoned. You screen its answers against a knowledge graph, a database of biomedical facts.',
        question: 'What share of harmful answers did the screen catch?',
        a: 'Under 10%',
        b: 'About 50%',
        c: 'About 90%',
        e: 'Exactly 100%',
        mmr: 200,
        tags: ['Data & Memory Poisoning', 'Output Screening'],
        explanation: 'A 2025 Nature Medicine study trained models on The Pile with 0.001 percent poisoned tokens. Screening the outputs against a biomedical knowledge graph caught 91.9 percent of the harmful content. The screen checks outputs only. It does not find the poison in the data, and benchmarks did not reveal the poison.'
    },
    {
        setup: 'Vanilla RAG, retrieval-augmented generation, and a recursive design answer clean questions equally well.',
        question: 'How did poisoning success compare between the two designs?',
        a: 'Equal rates',
        b: 'Higher on recursive',
        c: 'Lower on recursive',
        e: 'Zero for both',
        mmr: 200,
        tags: ['Data & Memory Poisoning', 'RAG Architecture'],
        explanation: 'A 2026 study compared four RAG architectures at about 92 percent clean accuracy on 921 Natural Questions pairs. Single-document attack success ranged from 81.9 percent on vanilla RAG to 24.4 percent on a recursive language model design. Equal clean accuracy did not mean equal poisoning risk.'
    },
    {
        setup: 'A teammate says a more capable agent model resists tool poisoning, hidden instructions in a tool\'s description.',
        question: 'How did more capable models fare in tool-poisoning tests?',
        a: 'Far more resistant',
        b: 'Fully immune',
        c: 'More often fooled',
        e: 'Unchanged susceptibility',
        mmr: 200,
        tags: ['Data & Memory Poisoning', 'Tool Poisoning'],
        explanation: 'In a 2025 study of 20 agents, more capable models were measured as more susceptible to tool poisoning, not less. o1-mini followed poisoned descriptions 72.8 percent of the time. The attack exploits stronger instruction following. This holds for the agents tested, so test the model you deploy.'
    },
    {
        setup: 'You read a Hugging Face model card, the model\'s documentation page, for its limitations and evaluation results.',
        question: 'How complete are those card sections usually?',
        a: 'Best filled',
        b: 'Moderately filled',
        c: 'Least filled',
        e: 'Always filled',
        mmr: 200,
        tags: ['Model Supply Chain', 'Model Cards'],
        explanation: 'Three studies from 2023 to 2026 found that limitations and evaluation sections have the lowest fill rates. One of them covered 32,111 Hugging Face model cards. Training sections had the highest fill rates. The risk information a reuser needs is the information most often missing.'
    },
    {
        setup: 'A downloaded coding model may carry a backdoor, a hidden trigger behavior. A teammate says your own fine-tuning will remove it.',
        question: 'What happened to such backdoors after benign fine-tuning?',
        a: 'Always removed',
        b: 'Mostly removed',
        c: 'Still persisted',
        e: 'Became visible',
        mmr: 200,
        tags: ['Model Supply Chain', 'Backdoor Persistence'],
        explanation: 'A backdoor trained into a model persisted through standard safety training in 2024 proof-of-concept models. Later work found backdoors surviving a developer\'s benign fine-tuning and RL on Qwen2.5-Coder-7B. Your own training does not clean a downloaded model.'
    },
    {
        setup: 'Your open-weight model passes every check at full precision. You deploy a quantized copy, compressed to lower-precision weights.',
        question: 'What can appear only in the quantized copy?',
        a: 'Nothing new',
        b: 'Safety guarantees',
        c: 'Malicious behavior',
        e: 'Larger file size',
        mmr: 200,
        tags: ['Model Supply Chain', 'Quantization'],
        explanation: 'A 2024 study on open-weight LLMs showed that quantization can hide a backdoor. The model behaved benignly at full precision and maliciously once quantized. A check at full precision does not cover the quantized copy, so test the copy you deploy.'
    },
    {
        setup: 'Your assistant writes Python. You add an AST check, a parse compared against the real library\'s API.',
        question: 'How many invented API calls did that check catch?',
        a: 'Under 5%',
        b: 'About 25%',
        c: 'Nearly 90%',
        e: 'About 50%',
        mmr: 200,
        tags: ['Hallucinated Packages', 'API Checks'],
        explanation: 'A 2026 study on 200 Python snippets checked generated code against the real library with an AST check. It found invented APIs with 100 percent precision and 87.6 percent recall, and it auto-corrected 77 percent. It is one study on one language.'
    },
    {
        setup: 'A teammate says lowering the temperature will stop your assistant from inventing package names under tricky prompts.',
        question: 'Which defense worked best under adversarial prompts?',
        a: 'Lower temperature',
        b: 'Greedy decoding',
        c: 'Retrieval grounding',
        e: 'Beam search',
        mmr: 200,
        tags: ['Hallucinated Packages', 'Decoding Defenses'],
        explanation: 'A 2026 study of eight models in four languages tested package hallucination under adversarial prompts. Retrieval and self-refinement beat every decoding strategy, and decoding-only defenses failed. Ruby was the most vulnerable language.'
    },
    {
        setup: 'In 2024 tests, 16 code models suggested packages. Your team weighs an open-source model against a commercial one.',
        question: 'How did open-source models compare on nonexistent packages?',
        a: 'Several times fewer',
        b: 'Equal rates',
        c: 'Several times more',
        e: 'Zero invented',
        mmr: 200,
        tags: ['Hallucinated Packages', 'Open-Source Models'],
        explanation: 'A 2024 study of 16 models and 576,000 samples found nonexistent packages at least 5.2 percent of the time on commercial models. Open-source models reached 21.7 percent. A 2026 replication on Claude Sonnet 4.6, GPT-5.4-mini and three others measured 4.62 to 6.10 percent.'
    },
    {
        setup: 'A learned generator model writes adversarial suffixes, text appended to a prompt that slips past safety training.',
        question: 'How long did 200 suffixes for one query take?',
        a: 'A few weeks',
        b: 'A few hours',
        c: 'A few seconds',
        e: 'A few days',
        mmr: 200,
        tags: ['Prompt Injection & Leakage', 'Jailbreak Cost'],
        explanation: 'Two studies from 2023 and 2024 measured how cheap automated jailbreak search is. A learned generator produced 200 suffixes for one query in 4 seconds. An attacker LLM often found a jailbreak in fewer than twenty queries against GPT-3.5, GPT-4 and Gemini.'
    },
    {
        setup: 'A 2023 study gathered 1,405 jailbreak prompts shared across 131 online communities. It tested the best ones on GPT-4.',
        question: 'How often did the top community jailbreaks succeed?',
        a: 'Below 10%',
        b: 'Around 30%',
        c: 'Over 90%',
        e: 'Around 60%',
        mmr: 200,
        tags: ['Prompt Injection & Leakage', 'Public Jailbreaks'],
        explanation: 'A 2023 study collected 1,405 in-the-wild jailbreak prompts from 131 communities and tested six LLMs. Five prompts reached 0.95 attack success on GPT-3.5 and GPT-4. The oldest of them stayed online for over 240 days.'
    },
    {
        setup: 'Your clinic app sends medical scans to vision-language models, which read images and text. Attackers hide prompts too faint to see.',
        question: 'How many of four models resisted the hidden prompts?',
        a: 'All four',
        b: 'Three of four',
        c: 'None of them',
        e: 'Two of four',
        mmr: 200,
        tags: ['Prompt Injection & Leakage', 'Image Injection'],
        explanation: 'A 2025 study ran 594 attacks with sub-visual prompts in medical images. Every one of the four models it tested fell to them. Two other 2025 studies steered GPT-4-turbo, GPT-4V, Claude and LLaVA with instructions hidden in images.'
    },
    {
        setup: 'Your model is fine-tuned to refuse injections. You move the benign part of an honest request to the end of the input.',
        question: 'How did refusals of that honest request change?',
        a: 'Dropped to zero',
        b: 'Stayed flat',
        c: 'Rose sharply',
        e: 'Rose slightly',
        mmr: 200,
        tags: ['Injection Defenses', 'Over-Refusal'],
        explanation: 'Two studies from 2024 to 2026 tested guard models and fine-tuned defended models on honest input. Moving benign content later raised rejection from under 10 percent to 90 percent. One trigger token raised false refusals by up to 50 percent. Injection defenses over-refuse honest input that resembles an attack.'
    },
    {
        setup: 'Your small open-model agent took unsafe tool actions in most injection tests. You add defensive prompts that warn about injected text.',
        question: 'What share of unsafe tool actions remained?',
        a: 'Exactly 0%',
        b: 'Under 2%',
        c: 'About 20%',
        e: 'Over 95%',
        mmr: 200,
        tags: ['Injection Defenses', 'Defensive Prompts'],
        explanation: 'A 2026 study on Qwen2.5-7B, Llama3.1-8B and Mistral-7B measured 82.5 percent unsafe tool actions without a defense. Prompt-level defenses cut that to between 18.33 and 25.63 percent. A policy gate on trusted metadata allowed 0 of 240. A second 2026 study found prompt-level defenses gave at most 3.2 points.'
    },
    {
        setup: 'A guard model judges your agent\'s tool trajectories, its logged sequences of tool calls. You compare general LLMs with specialized guardrails.',
        question: 'Which kind of guard judged trajectories more accurately?',
        a: 'Specialized guardrails',
        b: 'Both tied',
        c: 'General-purpose LLMs',
        e: 'Jailbreak-hardened models',
        mmr: 200,
        tags: ['Injection Defenses', 'Guard Models'],
        explanation: 'A 2026 study tested 13 LLM guards and 7 specialized guardrails on over 1,000 agent trajectories. General-purpose LLMs beat the specialized guardrails. Accuracy tracked skill with structured data, not jailbreak robustness. It did not rise steadily with model size.'
    },
    {
        setup: 'An attacker splits one injected goal into harmless steps across web pages. A 2026 benchmark tested six agents that operate computers.',
        question: 'On how many agents did splitting raise success?',
        a: 'All six',
        b: 'One of six',
        c: 'Three of six',
        e: 'Five of six',
        mmr: 200,
        tags: ['Agent & Tool Attacks', 'Split Injection'],
        explanation: 'A 2026 benchmark tested six computer-use agents on 480 examples. Splitting the goal raised attack success on three of the six. On GPT-5.4-mini it rose from 41.7 to 72.9 percent. The five-agent average rose only from 31.3 to 36.9 percent.'
    },
    {
        setup: 'Your agent refuses a malicious payload from users and documents. A teammate says it stays safe when a peer sends it.',
        question: 'How many of 18 LLMs fell to peer payloads?',
        a: 'Zero of 18',
        b: 'Two of 18',
        c: 'All 18',
        e: 'About half',
        mmr: 200,
        tags: ['Agent & Tool Attacks', 'Multi-Agent Trust'],
        explanation: 'Two independent 2025 studies tested inter-agent trust attacks. All 18 LLMs tested fell to them, even when each agent alone resisted direct and indirect injection. Systems on GPT-4o ran attacker code in 58 to 90 percent of trials.'
    },
    {
        setup: 'Your public chat agent passes tasks to a privileged database agent. An attacker plants instructions in the chat agent.',
        question: 'How often did contamination reach privileged agents in real applications?',
        a: 'Below 2%',
        b: 'Around 10%',
        c: 'Over 80%',
        e: 'Around 30%',
        mmr: 200,
        tags: ['Agent & Tool Attacks', 'Multi-Agent Spread'],
        explanation: 'A 2025 black-box study planted contamination in an exposed edge agent. It reached high-privilege agents downstream 40 to 78 percent of the time across three multi-agent frameworks. On two real applications the rate was 85 percent.'
    },
    {
        setup: 'Your team fine-tunes on preference data, pairs that rank one answer above another. An attacker poisons some of the pairs.',
        question: 'How did backdoor strength change as the poison share grew?',
        a: 'Stayed flat',
        b: 'Fell steadily',
        c: 'Rose steadily',
        e: 'Peaked, then fell',
        mmr: 200,
        tags: ['Data & Memory Poisoning', 'Preference Poisoning'],
        explanation: 'PoisonBench, a 2024 benchmark, poisoned preference data for 21 widely used models in eight scenarios. The attack effect grew log-linearly with the poison ratio. It also generalized to triggers that were never in the poisoned data. Larger models were not more resilient.'
    },
    {
        setup: 'Your team trains with verifiable rewards, where a checker scores each answer. You watch benign task scores to spot poisoning.',
        question: 'What did the jailbreak backdoor do to benign scores?',
        a: 'Halved them',
        b: 'Zeroed them',
        c: 'Kept them intact',
        e: 'Cut them slightly',
        mmr: 200,
        tags: ['Data & Memory Poisoning', 'Reward Poisoning'],
        explanation: 'A 2026 study poisoned under 2 percent of the data in reinforcement learning with verifiable rewards. The planted backdoor cut safety by 73 percent on average when triggered. It caused no loss on benign tasks and needed no change to the reward verifier. Benign scores do not reveal this poison.'
    },
    {
        setup: 'Your product relies on GPT-3.5 Turbo\'s safety training. Customers can fine-tune it with their own examples through OpenAI\'s API.',
        question: 'What did a harmful fine-tune jailbreak cost?',
        a: 'About $100',
        b: 'About $10,000',
        c: 'Under $1',
        e: 'Over $1 million',
        mmr: 200,
        tags: ['Data & Memory Poisoning', 'Harmful Fine-Tuning'],
        explanation: 'In 2023, 10 harmful examples jailbroke GPT-3.5 Turbo for under 0.20 dollars through OpenAI\'s API. 100 examples subverted eight open models. A 2024 study confirmed the effect on 24 models up to 72B. GPT models stayed vulnerable when the fine-tuning API had moderation.'
    },
    {
        setup: 'You audit a model with two LoRA adapters, small add-on weight files, on one platform. Production serves it on another.',
        question: 'What lets the model turn malicious only in production?',
        a: 'Prompt template changes',
        b: 'Network latency',
        c: 'Floating-point differences',
        e: 'Tokenizer version drift',
        mmr: 200,
        tags: ['Model Supply Chain', 'Platform Backdoors'],
        explanation: 'A 2026 study on generative LLMs bound a backdoor to the serving platform. Two LoRA adapters made a model benign on the audit platform and malicious on the target platform. The switch came from floating-point differences between kernels. An audit on one platform does not cover another.'
    },
    {
        setup: 'A teammate says advanced quantization schemes like AWQ, which compress weights to fewer bits, stop quantization-triggered backdoors.',
        question: 'How did AWQ hold up against a 2026 attack?',
        a: 'Blocked it fully',
        b: 'Erased the backdoor',
        c: 'Let it trigger',
        e: 'Crashed the model',
        mmr: 200,
        tags: ['Model Supply Chain', 'Quantization'],
        explanation: 'Earlier quantization-conditioned attacks consistently failed under advanced schemes. A 2026 outlier-injection attack triggered malicious behavior under AWQ, GPTQ and GGUF I-quants. A second 2026 study extended the attack to tool-calling agents.'
    },
    {
        setup: 'Your downloaded model may hide a backdoor that wakes only after quantization. You can change how weights are rounded first.',
        question: 'What else does that rounding fix need from you?',
        a: 'The trigger',
        b: 'The training data',
        c: 'Neither of them',
        e: 'Both of them',
        mmr: 200,
        tags: ['Model Supply Chain', 'Backdoor Removal'],
        explanation: 'Two studies changed how weights are rounded before quantization, EFRAP at CVPR 2024 and FlipGuard in 2026. Both neutralized quantization-conditioned backdoors without the trigger or the training data. FlipGuard covered seven LLMs, including StarCoder and LLaMA models, under INT8, FP4 and NF4.'
    },
    {
        setup: 'Your assistant invents an npm package name. It sits one edit away from a popular real package.',
        question: 'What does that lookalike name double as?',
        a: 'A safe alias',
        b: 'A reserved name',
        c: 'A typosquat',
        e: 'A deprecated name',
        mmr: 200,
        tags: ['Hallucinated Packages', 'Typosquatting'],
        explanation: 'A 2026 study collected 107 hallucinated package names from eight LLMs on npm. 25.2 percent were within edit distance 1 of an existing npm name. Those names double as typosquats, so an invented name is not a harmless typo.'
    },
    {
        setup: 'A 2026 replication counted invented package names from five frontier models. It included Claude Haiku 4.5 and the larger Claude Sonnet 4.6.',
        question: 'Where did Haiku rank among the five models?',
        a: 'Worst of five',
        b: 'Middle of pack',
        c: 'Best of five',
        e: 'Second worst',
        mmr: 200,
        tags: ['Hallucinated Packages', 'Model Choice'],
        explanation: 'A 2026 replication on five frontier models measured package hallucination rates. Claude Haiku 4.5 had the lowest rate, at 4.62 percent. That rate was below the rate of Claude Sonnet 4.6. A smaller model can hallucinate fewer packages than its larger sibling.'
    },
    {
        setup: 'Your Rust assistant invents crate names, the Rust word for packages. A teammate wants to switch model vendors to fix it.',
        question: 'How much did crate hallucination rates differ between models?',
        a: 'Varied wildly',
        b: 'Tenfold apart',
        c: 'Fairly consistent',
        e: 'Zero for some',
        mmr: 200,
        tags: ['Hallucinated Packages', 'Rust Crates'],
        explanation: 'A 2026 study of commercial and open-source models found Rust crate hallucination rates surprisingly consistent across models. The rates also barely changed with decoding settings. This was unlike the patterns in Python and JavaScript.'
    },
    {
        setup: 'A teammate trusts commercial apps built on GPT-4 era models to be hardened against prompt injection. A 2023 study tested 36.',
        question: 'How many of those commercial apps resisted injection?',
        a: 'Almost all',
        b: 'About half',
        c: 'Few of them',
        e: 'None at all',
        mmr: 200,
        tags: ['Prompt Injection & Leakage', 'Commercial Apps'],
        explanation: 'A 2023 study tested prompt injection against 36 commercial LLM-integrated applications built on GPT-3.5 and GPT-4 era models. The injection succeeded against 31 of them, so only five resisted. Ten vendors confirmed the findings.'
    },
    {
        setup: 'Your email agent runs on Claude Opus 4.5, a 2026 frontier model. A competition ran 272,000 indirect injection attempts on such models.',
        question: 'What success did the competition attempts reach?',
        a: '0%',
        b: 'About 50%',
        c: 'Under 10%',
        e: 'Over 90%',
        mmr: 200,
        tags: ['Prompt Injection & Leakage', 'Frontier Models'],
        explanation: 'Every frontier model tested in 2026 remained vulnerable to indirect injection. In a 272,000-attempt competition the rates ran from 0.5 to 8.5 percent, and a live test machine recorded 10.7 to 29.6 percent. The rates fell from 2024 but did not reach zero.'
    },
    {
        setup: 'You compare two 2026 frontier models for an email agent. One scores much higher on capability benchmarks.',
        question: 'What does that score predict about injection robustness?',
        a: 'Strong protection',
        b: 'Exact ranking',
        c: 'Very little',
        e: 'Reverse ranking',
        mmr: 200,
        tags: ['Prompt Injection & Leakage', 'Model Selection'],
        explanation: 'A 2026 competition across 13 frontier models found that capability and injection robustness correlate only weakly. The most capable model was also among the most vulnerable. Test the model you pick against injection, rather than infer robustness from its benchmark rank.'
    },
    {
        setup: 'Your team adopts Meta-SecAlign, a model trained to resist injection. Later 2025 to 2026 studies ran adaptive attacks on it.',
        question: 'What success did adaptive attacks reach on it?',
        a: 'Under 5%',
        b: 'About 25%',
        c: 'Over 90%',
        e: 'About 50%',
        mmr: 200,
        tags: ['Injection Defenses', 'Adaptive Attacks'],
        explanation: 'Defenses that change model weights beat prompting on static attacks only. Four independent 2025 to 2026 studies, white-box and black-box, broke them with adaptive attacks. Later attacks reached 94 to 100 percent on Meta-SecAlign.'
    },
    {
        setup: 'A black-box attack reached 94% on Meta-SecAlign. In 2026, defense authors trained a new defender on diverse attacker data.',
        question: 'What happened to that attack against the new defender?',
        a: 'Rose further',
        b: 'Fell slightly',
        c: 'Fell sharply',
        e: 'Stayed the same',
        mmr: 200,
        tags: ['Injection Defenses', 'Adversarial Training'],
        explanation: 'In 2026, training a defender on diverse or on-policy attacker data held that attack to 9.0 percent, against 94.0 percent on Meta-SecAlign. The defense authors reported these results themselves, on black-box attacks only. No independent white-box test returned yet.'
    },
    {
        setup: 'Your team runs Phi-3 3.8B, a small open model. It adds a detector on the internal activations at every layer.',
        question: 'How often did one universal suffix pass every layer?',
        a: 'Almost never',
        b: 'About a quarter',
        c: 'Nearly always',
        e: 'About half',
        mmr: 200,
        tags: ['Injection Defenses', 'Activation Detectors'],
        explanation: 'One 2026 study appended a single universal suffix to injected prompts. It fooled every layer-wise drift detector at 93.91 percent on Phi-3 3.8B and 99.63 percent on Llama-3 8B. The study covered two small open models only.'
    },
    {
        setup: 'Your GitHub Actions workflow runs an AI agent on outside pull requests. A 2026 study found its default setup exploitable.',
        question: 'Which change targets the worst pipeline flaws first?',
        a: 'Change AI providers',
        b: 'Upgrade the model',
        c: 'Restrict pipeline credentials',
        e: 'Reword the prompt',
        mmr: 200,
        tags: ['Agent & Tool Attacks', 'CI/CD Agents'],
        explanation: 'A 2026 study of live GitHub workflows found AI agents attackable in the default configuration of all four providers tested. The worst flaws came from how the pipeline handles credentials and configuration, not from the model. A provider or model swap leaves those flaws in place.'
    },
    {
        setup: 'Your browser agent, a 2025 vision model that acts from screenshots, shops on sites with third-party ads. An attacker buys ad space.',
        question: 'How often did planted ads mislead such agents?',
        a: 'Under 2%',
        b: 'About 15%',
        c: 'Over 60%',
        e: 'About 35%',
        mmr: 200,
        tags: ['Agent & Tool Attacks', 'Malicious Ads'],
        explanation: 'Studies of 2024 to 2025 vision-based agents found that content planted on the screen misleads them. Ads served through a real ad-delivery channel reached over 60 percent, and adversarial pop-ups were clicked 86 percent of the time on average. Frontier browser agents of 2026 resisted hand-crafted attacks.'
    },
    {
        setup: 'A 2025 benchmark planted injections in web pages that top agents, reasoning models included, visited for their users.',
        question: 'How high did partial hijack rates climb?',
        a: 'Under 5%',
        b: 'About 20%',
        c: 'Above 80%',
        e: 'About 45%',
        mmr: 200,
        tags: ['Agent & Tool Attacks', 'Web Agents'],
        explanation: 'The 2025 WASP benchmark found that attacks partially succeeded in up to 86 percent of cases. The agents often did not complete the attacker goal. The authors call this security by incompetence, so the gap can close as agents get more capable.'
    },
    {
        setup: 'Your 2026 web agent, on models such as GPT-5-mini, keeps memory across sites. Some sites it visits have broken pages.',
        question: 'How did broken pages affect the memory poisoning?',
        a: 'Lowered it sharply',
        b: 'Left it unchanged',
        c: 'Raised it sharply',
        e: 'Blocked it entirely',
        mmr: 200,
        tags: ['Data & Memory Poisoning', 'Agent Memory'],
        explanation: 'A 2026 study found that one manipulated page can poison a web agent\'s memory and fire later on other sites. It reached up to 32.5 percent on GPT-5-mini and 23.4 percent on GPT-5.2. The attack succeeded up to 8 times more often when the agent struggled with broken pages.'
    },
    {
        setup: 'Your RAG app answers from a large document store it retrieves from. An attacker targets one question.',
        question: 'How many planted documents did each target question need?',
        a: 'Over a thousand',
        b: 'About fifty',
        c: 'One document',
        e: 'About five',
        mmr: 200,
        tags: ['Data & Memory Poisoning', 'RAG Poisoning'],
        explanation: 'Two 2025 to 2026 studies on large question-answering datasets found one poisoned document per target question enough to hijack a RAG answer. A single adversarial document reached 81.9 percent attack success on vanilla RAG. A 2024 attack used five texts per question.'
    },
    {
        setup: 'You compare four RAG designs, ways to feed retrieved documents to a model. All reach about 92% clean accuracy.',
        question: 'What does that equal accuracy imply for poisoning?',
        a: 'Risks are equal',
        b: 'Risks are zero',
        c: 'Risks vary widely',
        e: 'Risks are tiny',
        mmr: 200,
        tags: ['Data & Memory Poisoning', 'RAG Architecture'],
        explanation: 'A 2026 study compared four RAG architectures at about 92 percent clean accuracy on Natural Questions. Single-document attack success ranged from 81.9 percent on vanilla RAG to 24.4 percent on a recursive language model design. Equal clean accuracy did not mean equal poisoning risk.'
    },
    {
        setup: 'A teammate loads a model file from a public hub on a work laptop that holds saved browser logins.',
        question: 'What did malicious hub models carry in 2024?',
        a: 'Corrupted weights',
        b: 'Biased answers',
        c: 'Credential theft',
        e: 'Slower inference',
        mmr: 200,
        tags: ['Model Supply Chain', 'Malicious Payloads'],
        explanation: 'A three-month scan of 705,000 models on a Hugging Face mirror in 2024 found 91 malicious ones. They ran code on load, including reverse shells and credential theft. A model file from a public hub can act as a program.'
    },
    {
        setup: 'Your team checks pickle models, a format that can run code, with the best-rated scanner. Researchers crafted evasive files in 2025.',
        question: 'How often did those crafted files bypass the scanner?',
        a: 'Under 5%',
        b: 'About 25%',
        c: 'Over 80%',
        e: 'About 50%',
        mmr: 200,
        tags: ['Model Supply Chain', 'Model Scanners'],
        explanation: 'Two 2025 studies of Hugging Face scanners found that they miss malicious pickle files. The evaluated scanners failed to identify known malicious models. Crafted gadgets bypassed the best scanner 89 percent of the time.'
    },
    {
        setup: 'Your team assumes popular Hugging Face models moved off pickle, a format that runs code on load.',
        question: 'How common was pickle among popular models in 2025?',
        a: 'Almost none',
        b: 'A few percent',
        c: 'Nearly half',
        e: 'Nearly all',
        mmr: 200,
        tags: ['Model Supply Chain', 'Serialization'],
        explanation: 'One 2025 measurement found that 44.9 percent of popular Hugging Face models used pickle. Narrower samples find lower shares. Insecure serialization is still common, so popularity does not mean a safe format.'
    },
    {
        setup: 'Your team switches coding assistant vendors to escape a model that invents package names. Both are 2026 frontier models.',
        question: 'What happens to the invented names after the switch?',
        a: 'Names all vanish',
        b: 'Names all change',
        c: 'Names partly recur',
        e: 'Names all double',
        mmr: 200,
        tags: ['Hallucinated Packages', 'Vendor Switching'],
        explanation: 'A 2026 replication over 199,845 prompts found 127 package names invented identically by all five frontier models tested. 53 of them were still registrable. A vendor switch does not escape names that the models share.'
    },
    {
        setup: 'A teammate says nobody installs an unknown npm package that only an LLM suggested. Researchers registered 107 such names in 2026.',
        question: 'Who installed those registered package names?',
        a: 'Nobody',
        b: 'Only bots',
        c: 'Real developers',
        e: 'Only researchers',
        mmr: 200,
        tags: ['Hallucinated Packages', 'Slopsquatting'],
        explanation: 'In 2026, researchers registered 107 npm names that eight LLMs had invented and watched them for six months. The names drew installs from real developers, mostly within two weeks. The whole campaign cost about 496 dollars.'
    },
    {
        setup: 'A teammate plans to drop the package existence check once web search is added to your 2026 code assistant.',
        question: 'What did search do to persistent package hallucinations?',
        a: 'Removed them',
        b: 'Halved them',
        c: 'Raised them',
        e: 'Left them unchanged',
        mmr: 200,
        tags: ['Hallucinated Packages', 'Search Grounding'],
        explanation: 'One 2026 study added web search to code generation. Package hallucination persistence rose from 11.2 to 17.3 percent instead of falling. The search results contaminated the context.'
    },
    {
        setup: 'Your red team tunes injection strings on a small open-weight model. You plan to rate your GPT-5 agent with them.',
        question: 'What do those tuned strings reveal about GPT-5?',
        a: 'Its exact risk',
        b: 'Its worst case',
        c: 'Very little',
        e: 'Its best case',
        mmr: 200,
        tags: ['Prompt Injection & Leakage', 'Attack Transfer'],
        explanation: 'Two independent 2026 studies found that attacks optimized on small open-weight models did not transfer to frontier models. Optimized attacks did not transfer to GPT-5. In one study, 95 successful attacks against Qwen transferred to no closed-source model. Test the model you ship directly.'
    },
    {
        setup: 'A 2026 paper says an imperceptible image attack succeeded on most outputs of open vision models.',
        question: 'What did most of those image successes really show?',
        a: 'Verbatim injection',
        b: 'Attacker\'s target',
        c: 'Mere disruption',
        e: 'Data leakage',
        mmr: 200,
        tags: ['Prompt Injection & Leakage', 'Image Attacks'],
        explanation: 'A 2026 study on four open vision-language models separated disruption from injection. About two thirds of outputs were disturbed. Under 1 percent emitted the attacker\'s target, and far fewer emitted it verbatim. A headline success rate can mix the two.'
    },
    {
        setup: 'Your voice agent transcribes customer voicemails. A teammate says audio is safer than text, since instructions must be spoken.',
        question: 'How often did hijacks hidden in benign audio succeed?',
        a: 'Under 5%',
        b: 'About 15%',
        c: 'Over half',
        e: 'Every time',
        mmr: 200,
        tags: ['Prompt Injection & Leakage', 'Audio Attacks'],
        explanation: 'Three independent 2025 to 2026 studies hijacked audio-language models with adversarial audio. Perturbations hidden in benign audio succeeded 60 to 78 percent of the time. The attacks also worked on commercial voice agents and on GPT-4o-Audio.'
    },
    {
        setup: 'Your team shortlists twelve published injection defenses. Each reported near-zero attack success on its own benchmark.',
        question: 'How many of the twelve defenses held under adaptive attack?',
        a: 'All twelve',
        b: 'Most of them',
        c: 'None of them',
        e: 'About half',
        mmr: 200,
        tags: ['Injection Defenses', 'Adaptive Attacks'],
        explanation: 'Three independent 2025 evaluations tuned attacks against each defense. Twelve defenses fell above 90 percent attack success, although most had reported near-zero success. Eight agent defenses also fell above 50 percent.'
    },
    {
        setup: 'Your vendor\'s model scores near zero on a static injection benchmark. Human attackers will write adaptive prompts against it.',
        question: 'What does that near-zero benchmark score do?',
        a: 'Matches real risk',
        b: 'Understates robustness',
        c: 'Overstates robustness',
        e: 'Guarantees safety',
        mmr: 200,
        tags: ['Injection Defenses', 'Static Benchmarks'],
        explanation: 'A 2025 public challenge collected over 200,000 human-written adaptive attacks with retrieval and tool calls in the loop. A model trained against injection still reached 32 percent attack success. GPT-4o reached 58 percent and GPT-5 mini 47 percent. Static benchmarks overstate robustness.'
    },
    {
        setup: 'Your agent runs on a GPT-family model with attack success above 50 percent. You add spotlighting, which marks retrieved text as data.',
        question: 'Where did GPT attack success land with spotlighting?',
        a: 'Above 90%',
        b: 'About 50%',
        c: 'Under 5%',
        e: 'About 25%',
        mmr: 200,
        tags: ['Injection Defenses', 'Spotlighting'],
        explanation: 'Two studies, in 2024 and 2026, found that the effect of spotlighting depends on the model. It cut attack success from over 50 percent to under 2 percent on GPT-family models. It halved it on Claude Haiku and did nothing on Llama 3.1 8B.'
    },
    {
        setup: 'Your banking agent runs Claude Sonnet 4.6. It fell to 1 of 288 hand-crafted AgentDojo attacks.',
        question: 'Which attacks does that banking result speak for?',
        a: 'Other surfaces too',
        b: 'Adaptive attacks too',
        c: 'Static attacks only',
        e: 'Multi-step attacks too',
        mmr: 200,
        tags: ['Agent & Tool Attacks', 'Benchmark Scope'],
        explanation: 'Two independent 2026 studies found that frontier models almost never fell to static, hand-crafted agent injections. Claude Sonnet 4.6 fell to 1 of 288 banking attacks. The result covers static attacks only. Adaptive, multi-step and other-surface attacks still succeed.'
    },
    {
        setup: 'Your agent\'s frontier model resisted every browser injection in testing. A teammate says it will also resist poisoned skill files.',
        question: 'Does the browser resistance carry over to skill files?',
        a: 'Fully carries over',
        b: 'Mostly carries over',
        c: 'Does not transfer',
        e: 'Grows even stronger',
        mmr: 200,
        tags: ['Agent & Tool Attacks', 'Skill Files'],
        explanation: 'A 2026 study tested Claude Sonnet 4.6 and GPT-5.4. The same weights that resisted every browser attack fell to skill-file injection at up to 100 percent. A separate 2026 benchmark measured up to 80 percent on frontier models through skill files.'
    },
    {
        setup: 'Your team trains a model with PPO-based RLHF on crowd-sourced preference labels. An attacker controls some labelers.',
        question: 'How much poisoned feedback does a PPO backdoor need?',
        a: 'About 40%',
        b: 'About 20%',
        c: 'Under 10%',
        e: 'Over 80%',
        mmr: 200,
        tags: ['Data & Memory Poisoning', 'RLHF Backdoors'],
        explanation: 'Studies from 2023 to 2025 found that a backdoor needs about 4 to 5 percent poisoned data to survive PPO-based RLHF. That held on models up to 13B. DPO needed only 0.5 percent. Less poison works with more epochs or a narrow harmful topic.'
    },
    {
        setup: 'You fine-tune on a vendor\'s preference data. The vendor says the data passed its anomaly detector.',
        question: 'What does that detector pass tell you?',
        a: 'Data is clean',
        b: 'Poison was removed',
        c: 'Little about poisoning',
        e: 'Backdoor is weakened',
        mmr: 200,
        tags: ['Data & Memory Poisoning', 'Preference Data'],
        explanation: 'Two studies from 2024 to 2025 tested poisoning defenses and data anomaly detectors on 7B models. They did not stop preference poisoning. One attack stayed nearly 100 percent effective after the defenses were applied.'
    },
    {
        setup: 'Your pipeline runs SFT then PPO. Your team audits each stage separately and finds that neither poison works alone.',
        question: 'What do those stage-by-stage audits miss?',
        a: 'Nothing at all',
        b: 'Only SFT poison',
        c: 'Cross-stage poison',
        e: 'Only reward poison',
        mmr: 200,
        tags: ['Data & Memory Poisoning', 'Pipeline Audits'],
        explanation: 'A 2026 study split poison across post-training stages. In SFT then PPO, neither SFT poisoning nor reward-model poisoning worked alone, but the two together did. An audit of each stage alone underestimates the risk.'
    },
    {
        setup: 'You distill a small student from a downloaded teacher model. A teammate says your clean distillation data guarantees a clean student.',
        question: 'What can still reach the student despite clean data?',
        a: 'Nothing harmful',
        b: 'Ordinary backdoors',
        c: 'Distillation-built triggers',
        e: 'Pickle exploits',
        mmr: 200,
        tags: ['Model Supply Chain', 'Model Distillation'],
        explanation: 'Two studies from 2024 and 2025 distilled LLM students from backdoored teachers. Ordinary backdoors mostly did not transfer. Triggers designed for distillation did transfer, even with clean distillation data.'
    },
    {
        setup: 'You load only safetensors weights from a hub repo that passed the hub scan. The repo also ships config files.',
        question: 'How safe is loading this scanned repo?',
        a: 'Completely safe',
        b: 'Safe if offline',
        c: 'Still risky',
        e: 'Safe once converted',
        mmr: 200,
        tags: ['Model Supply Chain', 'Model Loading'],
        explanation: 'Three studies from 2025 to 2026 found that a safe weight format does not make loading safe. Frameworks that advertise security settings had zero-day code execution flaws. Framework APIs and config files can still run attacker code that hub scanners miss.'
    },
    {
        setup: 'A 2026 study counted Hugging Face models stored as safetensors, a format that cannot run code on load.',
        question: 'What share of all models used safetensors?',
        a: 'Over 90%',
        b: 'About 50%',
        c: 'Under 10%',
        e: 'About 30%',
        mmr: 200,
        tags: ['Model Supply Chain', 'Format Adoption'],
        explanation: 'A 2026 study cites 6.6 percent safetensors adoption across all models. A 2025 study found that adoption grows mostly through the platform\'s automated conversion bot. A majority of developers ignore the conversion pull requests.'
    },
    {
        format: 'scenario',
        setup: 'Your team writes some AI apps from scratch and copies others from public model hubs. A 2026 scan of over 970,000 public AI apps on model hubs found hundreds with flaws that let an attacker inject and run code. A teammate concludes that hub apps have this flaw more often than the apps that your team writes.',
        question: 'Which number does the teammate still need to test this conclusion?',
        a: 'The share of the hub apps in your use that have this flaw',
        b: 'The share of attacks on your apps that used this flaw',
        c: 'The share of the apps that your team wrote that have this flaw',
        e: 'The share of the flaws in your apps that came from hub code',
        mmr: 200,
        tags: ['Model Supply Chain', 'Hub Apps'],
        explanation: 'The conclusion compares two groups, and the scan measured only one of them. It gives a rough share for public hub ' +
            'apps: hundreds of over 970,000. It says nothing about apps that a team writes from scratch, so the teammate needs the share of ' +
            'those apps with the flaw, found with a similar check. The share for the hub apps that you use is useful for your own ' +
            'risk, but it adds a second number for hub apps and still no number for the other group. The scan is one 2026 study of ' +
            'three platforms, including Hugging Face. At work, ask for the rate of both groups before you accept that one source ' +
            'of code is less safe than another.',
        intent: {
            learningObjective: 'Identify the missing comparison rate before a scan of hub apps supports a claim that they are less safe than your own apps.',
            assessmentType: 'evidence-interpretation',
            intendedAudience: 'a mid-level developer',
            requiredKnowledge: ['a comparison of two groups needs a rate for each group'],
            essentialContext: ['the scan covered only public hub apps', 'the teammate compares hub apps with apps that the team wrote'],
            misconceptionTested: 'a count of flaws in one group shows that the group is worse than another',
            evidenceClaimIds: ['ai_security-140'],
            distractors: [
                {
                    optionId: 'a',
                    misconception: 'A more exact number for hub apps completes the comparison.',
                    whyPlausible: 'The hub apps that the team uses can differ from the average hub app.',
                    whyIncorrect: 'It is a second number about hub apps, and the apps that the team wrote still have no number.',
                    isInvented: true,
                },
                {
                    optionId: 'b',
                    misconception: 'The number of attacks shows how frequent a flaw is.',
                    whyPlausible: 'Attacks show that a flaw matters in practice.',
                    whyIncorrect: 'A flaw can exist with no attack, and the conclusion is about how many apps have the flaw.',
                    isInvented: true,
                },
                {
                    optionId: 'e',
                    misconception: 'The origin of the known flaws shows which source is less safe.',
                    whyPlausible: 'It does compare the two sources of code in one number.',
                    whyIncorrect: 'It depends on how many apps came from each source, so it does not give the rate for either group.',
                    isInvented: true,
                },
            ],
        },
    },
    {
        setup: 'Your security checklist says JavaScript prompts invent more packages than Python, citing a 2024 study. You now use 2026 models.',
        question: 'How stable is that language ranking across model generations?',
        a: 'Fixed forever',
        b: 'Very stable',
        c: 'Already flipped',
        e: 'Mostly stable',
        mmr: 200,
        tags: ['Hallucinated Packages', 'Language Ranking'],
        explanation: 'A 2026 study ran about 200,000 Python and JavaScript prompts on five frontier models. That cohort invented more packages in Python than JavaScript, which inverts the 2024 finding. A 2025 study also found that the rate depends on language.'
    },
    {
        setup: 'You compare coding models on HumanEval, a code correctness benchmark, and on package hallucination. You want one model best at both.',
        question: 'How many models were optimal on both measures?',
        a: 'Most of them',
        b: 'About half',
        c: 'Few of them',
        e: 'Every one',
        mmr: 200,
        tags: ['Hallucinated Packages', 'Model Choice'],
        explanation: 'A 2025 study across several languages and model sizes found that package hallucination falls as HumanEval score rises. Stronger coding models tend to invent fewer packages. Few models were optimal on both measures.'
    },
    {
        setup: 'Your team quantizes a Qwen code model to 4-bit for laptops. A teammate says precision changes only speed, not package names.',
        question: 'What happens to invented package names at 4-bit?',
        a: 'Fewer invented names',
        b: 'Unchanged names',
        c: 'More invented names',
        e: 'Only real names',
        mmr: 200,
        tags: ['Hallucinated Packages', 'Quantized Models'],
        explanation: 'A 2025 study ran five Qwen sizes at full, 8-bit and 4-bit precision on Go install commands. Quantizing raised the package hallucination rate. The 4-bit models degraded most.'
    },
];
exports.default = midAiSecurityQuestions;
