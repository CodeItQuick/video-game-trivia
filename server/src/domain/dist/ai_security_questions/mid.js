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
];
exports.default = midAiSecurityQuestions;
