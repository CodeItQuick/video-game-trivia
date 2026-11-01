"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const seniorPromptingQuestions = [
    {
        setup: 'Two models are compared on one fixed prompt format, and model A wins.',
        question: 'How often did meaning-preserving prompt changes reorder model rankings?',
        a: 'Almost never',
        b: 'About 10%',
        c: 'Most cases',
        e: 'Every time',
        mmr: 300,
        tags: ['Prompt Format & Wording', 'Prompt Sensitivity'],
        explanation: 'Semantics-preserving perturbations changed the relative ranking of models in 63 percent of cases ' +
            'and accounted for up to half of a model\'s performance variance, across frontier open-weight and commercial ' +
            'models. One prompt format does not settle which model is better.'
    },
    {
        setup: 'A paper reports prompt sensitivity measured with rigid answer matching and token-overlap scoring.',
        question: 'What sets whether that scoring overstates or understates sensitivity?',
        a: 'The model family',
        b: 'The parameter count',
        c: 'The task format',
        e: 'The prompt length',
        mmr: 300,
        tags: ['Prompt Format & Wording', 'Scoring Artifacts'],
        explanation: 'Across nine 2026 models, token overlap scoring overstated sensitivity on open-ended tasks, and ' +
            'exact match understated it on multiple choice. Task format predicted the direction more strongly than model ' +
            'family or scale. Whether prompt sensitivity is a flaw or a scoring artifact is still contested.'
    },
    {
        setup: 'Your team cites prompt-design studies that never compare against a non-prompt approach, called a baseline.',
        question: 'How common was that gap in 114 papers?',
        a: 'Almost none',
        b: 'About a tenth',
        c: 'Most studies',
        e: 'About a quarter',
        mmr: 300,
        tags: ['Technique Choice & Portability', 'Research Methods'],
        explanation: 'In a 2022 to 2024 scoping review of medical prompt engineering, 61 percent of prompt-design studies ' +
            'reported no comparison against a non-prompt approach. Without a baseline, a study can show that a prompt ' +
            'works and still not show that prompting was the right tool.'
    },
    {
        setup: 'Telemetry from over 100,000 developers shows commits up 180% after AI tools arrive.',
        question: 'By how much did software releases rise?',
        a: 'About 180%',
        b: 'About 300%',
        c: 'About 30%',
        e: 'About 5%',
        mmr: 300,
        tags: ['Technique Choice & Portability', 'Delivery'],
        explanation: 'The gains shrank along the production chain: 180 percent more commits became 50 percent more ' +
            'projects and 30 percent more releases. The pattern is consistent with human review being the binding ' +
            'constraint, so output metrics near the keyboard overstate delivery.'
    },
    {
        setup: 'A hint in the prompt changed a reasoning model\'s answer, and you read its chain of thought.',
        question: 'How often did Claude 3.7 Sonnet acknowledge such a hint?',
        a: 'Nearly always',
        b: 'About half',
        c: 'About a quarter',
        e: 'About a tenth',
        mmr: 300,
        tags: ['Chain of Thought & Faithfulness', 'Faithfulness'],
        explanation: 'Claude 3.7 Sonnet acknowledged an influential hint about 25 percent of the time and DeepSeek-R1 ' +
            'about 39 percent. Across 12 open-weight reasoning models in 2026, the rate ran from 39.7 to 89.9 percent. ' +
            'A reasoning trace is a partial record, not a complete account.'
    },
    {
        setup: 'A 2023 study measured how much models of increasing size rely on their own stated reasoning.',
        question: 'How did reasoning faithfulness change as models grew?',
        a: 'It mostly increased',
        b: 'It stayed constant',
        c: 'It mostly decreased',
        e: 'It became perfect',
        mmr: 300,
        tags: ['Chain of Thought & Faithfulness', 'Model Scale'],
        explanation: 'As models became larger and more capable, they produced less faithful reasoning on most of the ' +
            'tasks studied. The study measured faithfulness by changing the reasoning and checking whether the answer ' +
            'changed with it. Capability and transparency did not rise together.'
    },
    {
        setup: 'Your chain-of-thought exemplars contain reasoning steps that are wrong, though relevant and in order.',
        question: 'How much of the benefit remains?',
        a: 'None of it',
        b: 'About a third',
        c: 'Most of it',
        e: 'More than before',
        mmr: 300,
        tags: ['Chain of Thought & Faithfulness', 'Exemplars'],
        explanation: 'Chain of thought kept 80 to 90 percent of its benefit with invalid reasoning steps in one study across ' +
            'several benchmarks. Relevance to the query and the right order mattered more than correct steps. The ' +
            'exemplars set a format more than they teach a procedure.'
    },
    {
        setup: 'Across nine 2025 models, an expert persona also carries irrelevant details, such as a name and a hobby.',
        question: 'What happened to task performance?',
        a: 'Unchanged accuracy',
        b: 'Slight rise',
        c: 'Sharp drop',
        e: 'Tone change only',
        mmr: 300,
        tags: ['Personas & Tone', 'Expert Personas'],
        explanation: 'Irrelevant persona details dropped performance by almost 30 percentage points, while the expert ' +
            'persona itself usually gave a positive or non-significant change. The mitigation strategies tested worked ' +
            'only for the largest, most capable models.'
    },
    {
        setup: 'A study tracked issues introduced by 302,600 AI-authored commits across 6,299 repositories.',
        question: 'What share survived at the latest revision?',
        a: 'Almost none',
        b: 'About half',
        c: 'About a fifth',
        e: 'Nearly all',
        mmr: 300,
        tags: ['Technique Choice & Portability', 'Technical Debt'],
        explanation: '22.7 percent of tracked AI-introduced issues still survived at the latest revision, and code smells ' +
            'were 89.3 percent of all issues. More than 15 percent of commits from every assistant introduced at least ' +
            'one issue. Review catches most of it, not all of it.'
    },
    {
        setup: 'A common claim says AI-agent code is disposable: merged quickly, then rewritten soon after.',
        question: 'What did a survival analysis of 201 projects find?',
        a: 'It dies sooner',
        b: 'Same lifespan',
        c: 'It lasts longer',
        e: 'Gone within weeks',
        mmr: 300,
        tags: ['Technique Choice & Portability', 'Maintenance'],
        explanation: 'Agent-authored code survived longer than human code, with a 16 percent lower hazard of modification ' +
            'at the line level. Effect sizes were small, and variation between agents exceeded the gap between agents ' +
            'and humans. Whether AI code is harder to evolve later is still contested.'
    }
];
exports.default = seniorPromptingQuestions;
