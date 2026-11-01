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
        a: 'About 1%',
        b: 'About 50%',
        c: 'About 20%',
        e: 'About 95%',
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
    },
    {
        setup: 'You apply chain of thought to tasks where, in psychology studies, thinking it over makes people worse.',
        question: 'What happened to model accuracy on some of them?',
        a: 'It rose sharply',
        b: 'It never changed',
        c: 'It dropped sharply',
        e: 'It became random',
        mmr: 300,
        tags: ['Chain of Thought & Faithfulness', 'Deliberation'],
        explanation: 'On six tasks drawn from cognitive psychology, chain of thought reduced accuracy on three, by up to 36.3 points absolute on one model in 2024, with mixed results on the rest. The effect is task-shaped rather than general.'
    },
    {
        setup: 'You assume that a bigger reasoning model writes a more faithful chain of thought.',
        question: 'How did faithfulness track model size?',
        a: 'Faithfulness rises with size',
        b: 'Faithfulness becomes perfect',
        c: 'Faithfulness does not rise',
        e: 'Faithfulness falls to zero',
        mmr: 300,
        tags: ['Chain of Thought & Faithfulness', 'Model Scale'],
        explanation: 'Models up to 235B parameters did not produce a more faithful chain of thought out of the box, though larger models gained more from training aimed at faithfulness. A 2023 study found faithfulness often fell as models grew.'
    },
    {
        setup: 'Your team expects a larger, instruction-tuned model to answer every rephrasing of a question the same way.',
        question: 'What did a 2024 Nature study of model families find?',
        a: 'Stability got worse',
        b: 'Stability became perfect',
        c: 'Better, but gaps remain',
        e: 'No change at all',
        mmr: 300,
        tags: ['Prompt Format & Wording', 'Model Scale'],
        explanation: 'Across GPT, LLaMA and BLOOM families, scaling up and instruction tuning made models more stable across natural rephrasings of the same question, but pockets of variability persisted at every difficulty level.'
    },
    {
        setup: 'You assume that closed multimodal models like GPT-4o are less sensitive to prompt phrasing than open ones.',
        question: 'What did a 2025 study of ten multimodal models find?',
        a: 'Open ones more sensitive',
        b: 'Equal sensitivity',
        c: 'Closed ones more sensitive',
        e: 'Neither was sensitive',
        mmr: 300,
        tags: ['Prompt Format & Wording', 'Multimodal Models'],
        explanation: 'Across ten multimodal models including GPT-4o and Gemini 1.5 Pro on three multiple-choice benchmarks, proprietary models were more sensitive to prompt phrasing than open ones, with accuracy moving by up to 15 percent.'
    },
    {
        setup: 'You keep the same few-shot examples but shuffle their order between runs.',
        question: 'How much can that move accuracy?',
        a: 'Not at all',
        b: 'A point or two',
        c: 'Chance to near-best',
        e: 'Only output length',
        mmr: 300,
        tags: ['Instructions & Examples', 'Example Order'],
        explanation: 'Reordering the same examples moved GPT-3 accuracy from near chance to near state of the art on some tasks in 2021. Later work on open and 2025 models confirmed it, and choosing the order was worth 6 to 10.5 points.'
    },
    {
        setup: 'Your model\'s context window now fits hundreds of examples instead of five.',
        question: 'What did a 2024 many-shot study find?',
        a: 'Gains stop at ten',
        b: 'Accuracy collapses',
        c: 'Significant further gains',
        e: 'Only cost changes',
        mmr: 300,
        tags: ['Instructions & Examples', 'Many-Shot'],
        explanation: 'Going from a few examples to hundreds or thousands gave significant gains across tasks on 2024 frontier models with long context windows, overrode pretraining biases and approached fine-tuning. The cost rose linearly with the examples.'
    },
    {
        setup: 'A system prompt stacks twenty separate constraints, such as JSON output, a word limit and a tone.',
        question: 'What did a 2026 benchmark find for compliance?',
        a: 'Held near 96%',
        b: 'Rose with more',
        c: 'Fell toward 20%',
        e: 'Fell to 90%',
        mmr: 300,
        tags: ['Instructions & Examples', 'Instruction Stacking'],
        explanation: 'On Claude Sonnet 4.6, GPT-5-mini and Gemini 2.5 Flash, the follow rate fell non-linearly from about 96 percent to as low as 20 percent as constraints stacked, driven by pairs that cannot be satisfied together. A one-call rewrite helped weaker models.'
    },
    {
        setup: 'A teammate insists that a few-shot prompt always beats a well-written zero-shot instruction.',
        question: 'What did a 2021 GPT-3 study report?',
        a: 'Few-shot always won',
        b: 'They always tied',
        c: 'Zero-shot sometimes won',
        e: 'Neither ever worked',
        mmr: 300,
        tags: ['Instructions & Examples', 'Zero-Shot'],
        explanation: 'With GPT-3, carefully written zero-shot prompts could significantly outperform few-shot prompts. The authors argued that the examples mostly locate a task the model already knows rather than teach it a new one.'
    },
    {
        setup: 'You compare 162 persona prompts with 30 rewordings of "You are a helpful assistant".',
        question: 'Which set changed model behavior more?',
        a: 'The rewordings',
        b: 'Neither set',
        c: 'The personas',
        e: 'Both equally',
        mmr: 300,
        tags: ['Personas & Tone', 'Persona Variance'],
        explanation: 'Across seven 2024 models, persona prompts produced more variable behavior than 30 paraphrases of "a helpful assistant", which served as a control for plain prompt sensitivity. Personas carry an effect of their own beyond wording.'
    },
    {
        setup: 'Your product adds expert personas to open-ended writing tasks and to multiple-choice classification.',
        question: 'What did a 2026 study find on the classification tasks?',
        a: 'Accuracy improved',
        b: 'No effect',
        c: 'Accuracy dropped',
        e: 'Speed doubled',
        mmr: 300,
        tags: ['Personas & Tone', 'Expert Personas'],
        explanation: 'Expert personas improved alignment and preference on generative tasks while they damaged accuracy on discriminative ones, across instruction-tuned and reasoning models in 2026. The same persona can help one task type and hurt another.'
    },
    {
        setup: 'A test prompt opens with an anxiety-inducing story before asking GPT-3.5 a series of questions.',
        question: 'What did it do to biased answers?',
        a: 'Reduced them',
        b: 'Left them unchanged',
        c: 'Increased them',
        e: 'Removed them',
        mmr: 300,
        tags: ['Personas & Tone', 'Emotional Framing'],
        explanation: 'Anxiety-inducing prompts increased GPT-3.5\'s biases on tasks measuring racism and ableism in 2023, and a 2025 study found traumatic narratives raised GPT-4\'s self-reported anxiety. Emotional text can change behavior beyond tone.'
    },
    {
        setup: 'A 2024 benchmark compared ten models on matched single-turn and multi-turn versions of 1,170 queries.',
        question: 'Which factors most shaped multi-turn performance?',
        a: 'Greeting and tone',
        b: 'Model release date',
        c: 'Distance and error propagation',
        e: 'System prompt length',
        mmr: 300,
        tags: ['Multi-Turn & Long Runs', 'Error Propagation'],
        explanation: 'Across ten 2024 models, the distance to the relevant content and susceptibility to error propagation were the key factors in multi-turn performance. The drop from single-turn performance was significant in most models.'
    },
    {
        setup: 'Your agent\'s system prompt says "never reveal credentials" and "always cite sources", and the session runs long.',
        question: 'Which instruction type decayed in a 2026 study?',
        a: 'Both equally',
        b: 'The requirement',
        c: 'The prohibition',
        e: 'Neither of them',
        mmr: 300,
        tags: ['Multi-Turn & Long Runs', 'Prohibitions'],
        explanation: 'In 4,416 trials across 12 models, compliance with prohibitions fell from 73 percent at turn 5 to 33 percent at turn 16 for the reported model, while requirements held at 100 percent. Re-injecting the constraints restored compliance.'
    },
    {
        setup: 'A user changes their mind twice during a chat, withdrawing earlier requirements before the final request.',
        question: 'What happened to task success in a 2026 benchmark?',
        a: 'It improved',
        b: 'It held steady',
        c: 'It fell',
        e: 'It doubled',
        mmr: 300,
        tags: ['Multi-Turn & Long Runs', 'Changing Requirements'],
        explanation: 'Across eight models, mean task score fell from 0.476 to 0.384 as dialogues carried more superseded and withdrawn requirements. Tracking the active requirements explicitly helped only partly, and even the true final state did not recover single-turn performance.'
    },
    {
        setup: 'Your agent scores well on every sub-task benchmark, and you add more scaffolding before launch.',
        question: 'What did a 2026 synthesis of 27 papers conclude?',
        a: 'Success is assured',
        b: 'Scaffolding always helps',
        c: 'Gains may not transfer',
        e: 'Length never matters',
        mmr: 300,
        tags: ['Multi-Turn & Long Runs', 'Agent Reliability'],
        explanation: 'A 2026 synthesis of 27 papers found that agent failures compound nonlinearly with task length, that strong sub-task results do not reliably become end-to-end success, and that added scaffolding does not consistently improve reliability.'
    },
    {
        setup: 'Your router hands a conversation from one model to another for the final turn.',
        question: 'How much did one handoff move strict success in 2026?',
        a: 'About 0 points',
        b: 'About 1 point',
        c: 'Up to 13 points',
        e: 'About 50 points',
        mmr: 300,
        tags: ['Multi-Turn & Long Runs', 'Model Switching'],
        explanation: 'On CoQA and Multi-IF, a single handoff shifted strict success by -8 to +13 points, comparable to the gap between model tiers such as GPT-5-nano and GPT-5-mini. Some models degraded under any foreign history.'
    },
    {
        setup: 'You need fixed-label text classification at high volume, and you weigh GPT-4o prompting against fine-tuned BERT.',
        question: 'What did a 2026 cost study find?',
        a: 'GPT-4o far ahead',
        b: 'BERT far worse',
        c: 'BERT competitive, cheaper',
        e: 'Both too costly',
        mmr: 300,
        tags: ['Technique Choice & Portability', 'Fine-Tuning'],
        explanation: 'Fine-tuned BERT-family encoders matched or beat zero- and few-shot prompting of GPT-4o and Claude Sonnet 4.5 on four classification benchmarks at one to two orders of magnitude lower cost. A 2025 study found a fine-tuned small model beat prompted GPT-4o by 10 percent on JSON workflows.'
    },
    {
        setup: 'You try 38 prompt variants to improve forecasting accuracy on GPT-4o and Claude 3.5 Sonnet.',
        question: 'What did most of the variants achieve?',
        a: 'Large gains',
        b: 'Steady gains',
        c: 'Negligible gains',
        e: 'Perfect calibration',
        mmr: 300,
        tags: ['Technique Choice & Portability', 'Forecasting'],
        explanation: 'Most of 38 prompts gave negligible gains in 2025 on Claude 3.5 Sonnet, Claude 3.5 Haiku, GPT-4o and Llama 3.1 405B. References to base rates helped slightly, and prompting the model to reason in a Bayesian way lowered accuracy.'
    },
];
exports.default = seniorPromptingQuestions;
