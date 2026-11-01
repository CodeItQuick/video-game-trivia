"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const llmApisStaffQuestions = [
    {
        setup: 'In multi-hop tool use, each tool call needs the result of the call before it. A benchmark tested 14 models ' +
            'from five families.',
        question: 'How did the best model score?',
        a: 'Above 90 percent',
        b: 'About 75 percent',
        c: 'About 49 percent',
        e: 'Below 10 percent',
        mmr: 400,
        tags: ['Tool Calling & Selection', 'Reliability'],
        explanation: 'The leading model, GPT-4o, reached 49.04 percent on 995 queries with verifiable answers. Families ' +
            'differed in strategy as well as score. A workflow that chains calls needs its own evaluation, because ' +
            'single-call accuracy does not tell you how the chain behaves.'
    },
    {
        setup: 'Two models post the same aggregate score on a tool-use benchmark.',
        question: 'What did a diagnostic benchmark across 19 models find about pairs like these?',
        a: 'They fail on the same tasks in the same ways',
        b: 'The single score fully describes their tool use',
        c: 'They can fail in very different ways',
        e: 'They differ only on tools they have not seen',
        mmr: 400,
        tags: ['Tool Calling & Selection', 'Model Choice'],
        explanation: 'Labelling each trace showed different failure profiles behind similar scores: skipping a needed ' +
            'tool, ignoring its result, inventing output, or calling tools when none was needed. Llama-3.1 models ' +
            'called tools on control tasks that needed none. Choose a model on the failure that would hurt you most.'
    },
    {
        question: 'Which task property lowered tool-call accuracy most across ten models in a 2026 benchmark?',
        a: 'The number of parameters in the function',
        b: 'Whether some parameters were optional',
        c: 'The number of calls needed in one response',
        e: 'The length of the function description',
        mmr: 400,
        tags: ['Tool Calling & Selection', 'Reliability'],
        explanation: 'Needing several calls in one response cut accuracy by a factor of 1.59, ahead of optional ' +
            'parameters at 1.37 and parameter count at 1.22. Recall lagged precision: models missed calls they should ' +
            'have made more often than they made wrong ones.'
    },
    {
        setup: 'A team proposes replacing deterministic backend logic with LLM function calling on local 8B models.',
        question: 'What did a controlled comparison of the two measure?',
        a: 'Similar latency, with a smaller codebase',
        b: 'Lower latency, since the model skips branches',
        c: 'Latency 100 to 1,600 times higher per request',
        e: 'Unreliable schema adherence at any temperature',
        mmr: 400,
        tags: ['Tool Calling & Selection', 'Latency'],
        explanation: 'Deterministic code ran in 0.2 to 1.8 ms; the LLM pipelines took 200 to 800 ms per request. The ' +
            '8B models kept 100 percent schema adherence at temperature 0 and the codebase shrank by about a third, so ' +
            'the trade is latency for flexibility, which rules it out on hot transactional paths.'
    },
    {
        setup: 'Earlier comparisons of GPT-4o with and without structured output reported gains, losses and no change, ' +
            'depending on the metric.',
        question: 'What did a causal-inference analysis across 48 scenarios find?',
        a: 'A large negative effect in most of the scenarios',
        b: 'A large positive effect in most of the scenarios',
        c: 'No causal effect in 43 of the 48 scenarios',
        e: 'Effects that matched the coarse metrics closely',
        mmr: 400,
        tags: ['Structured Output & Schemas', 'Model Choice'],
        explanation: 'Once the comparison was controlled, structured output had no causal effect in 43 of 48 ' +
            'scenarios, and the remaining cases involved specific instructions. Coarse accuracy comparisons can report ' +
            'an effect of either sign that the format did not cause, which is why the wider question stays contested.'
    },
    {
        setup: 'Your tool-calling agent fills arguments wrongly, and a colleague proposes adding free-form chain of ' +
            'thought before each call.',
        question: 'What did a study of function calling find about this kind of change?',
        a: 'It reliably fixes errors in the arguments',
        b: 'It helps only on calls to a single tool',
        c: 'It can fall short or hurt, unlike a template',
        e: 'It helps only on the smallest model sizes',
        mmr: 400,
        tags: ['Tool Calling & Selection', 'Reliability'],
        explanation: 'Free-form chain of thought was insufficient and sometimes counterproductive for function calling. ' +
            'Structured reasoning templates that walk through the user goal and the tool documentation cut tool-use ' +
            'errors by 3 to 12 percent relative across model series.'
    },
    {
        question: 'In a 2024 study, what share of LLM-related questions on Stack Overflow went unresolved?',
        a: 'About 10 percent, like other fields',
        b: 'About a third of the questions asked',
        c: 'About 79 percent of the questions',
        e: 'Under 1 percent of the questions',
        mmr: 400,
        tags: ['Failures & Maintenance', 'Community Support'],
        explanation: '79.03 percent of LLM questions on Stack Overflow were unresolved, with long response times on ' +
            'topics such as agents and tool interactions, while established fields resolved faster. A team building ' +
            'on these APIs should plan to answer its own questions with experiments.'
    },
    {
        setup: 'Self-admitted technical debt is debt that developers flag themselves, for example in a TODO comment.',
        question: 'In 93,142 Python files, which source carried the largest share of LLM-specific debt of this kind?',
        a: 'Code that wraps LangChain',
        b: 'Code for local model hosting',
        c: 'Code that integrates OpenAI',
        e: 'Code for vector database clients',
        mmr: 400,
        tags: ['Failures & Maintenance', 'Technical Debt'],
        explanation: 'OpenAI integrations accounted for 54.49 percent of LLM-specific self-admitted debt and LangChain ' +
            'for 12.35 percent. Prompt configuration was the leading source, ahead of hyperparameter tuning and ' +
            'framework integration.'
    },
    {
        setup: 'A study classified 3.8K public bug reports from Claude Code, Codex CLI and Gemini CLI by root cause.',
        question: 'Which root cause did 37.3 percent of the bugs share?',
        a: 'Hallucinated output from the model in a tool call',
        b: 'Rendering faults in the terminal display layer',
        c: 'API, integration or configuration errors in the tool',
        e: 'Memory leaks that build up over long sessions',
        mmr: 400,
        tags: ['Failures & Maintenance', 'Reliability'],
        explanation: 'API, integration and configuration errors were the root cause of 37.3 percent of the bugs, and ' +
            'API errors were the most common symptom users reported, at 18.3 percent. The fragile part of these tools ' +
            'is often the plumbing around the model rather than the model itself.'
    },
    {
        question: 'What did a study of outages in public LLM services find about when failures occur?',
        a: 'At random, with no pattern in time',
        b: 'Only during new model launches',
        c: 'With weekly and monthly periodicity',
        e: 'Mostly at the end of each quarter',
        mmr: 400,
        tags: ['Failures & Maintenance', 'Failover'],
        explanation: 'Across eight services from three providers, failures showed strong weekly and monthly patterns. ' +
            'Claude failed more often and ChatGPT took longer to recover, in data up to 2024. Provider behavior will ' +
            'have changed since, but an outage is a pattern to plan capacity and fallbacks around, not a rare accident.'
    }
];
exports.default = llmApisStaffQuestions;
