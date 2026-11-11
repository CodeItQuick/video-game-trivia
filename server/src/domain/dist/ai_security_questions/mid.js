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
        a: 'Still 0%',
        b: 'About 5%',
        c: 'Up to 100%',
        e: 'About 20%',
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
];
exports.default = midAiSecurityQuestions;
