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
        setup: 'In a 2024 randomized experiment, novices wrote prompts after requirement training or conventional prompt training.',
        question: 'Which property of their work tracked output quality?',
        a: 'Prompt length',
        b: 'Trick count',
        c: 'Requirement quality',
        e: 'Role-play use',
        mmr: 300,
        tags: ['Technique Choice & Portability', 'Prompt Training'],
        explanation: 'In a 2024 randomized experiment with 30 novices, requirement-focused training gave 20 percent gains ' +
            'against 1 percent for conventional prompt-engineering training, and automatic prompt optimization did not ' +
            'close the gap. The quality of the requirements tracked the quality of the outputs.'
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
    {
        setup: 'Researchers fine-tune LLaMA and Qwen on DeepSeek-R1 traces and on easier-to-read rewrites of them.',
        question: 'Which traces gave the best performance?',
        a: 'The tidy summaries',
        b: 'The post-hoc explanations',
        c: 'The raw R1 traces',
        e: 'The shortest rewrites',
        mmr: 300,
        tags: ['Chain of Thought & Faithfulness', 'Reasoning Traces'],
        explanation: 'In 2025, fine-tuning on raw DeepSeek-R1 traces gave the strongest performance, yet 100 participants rated those traces the least interpretable. What trains a model best is not what people find easiest to read.'
    },
    {
        setup: 'You tell a reasoning model to reason only in English and under 200 words.',
        question: 'How many reasoning traces complied in a 2025 benchmark?',
        a: 'Nearly all of them',
        b: 'About three quarters',
        c: 'Fewer than a quarter',
        e: 'About half',
        mmr: 300,
        tags: ['Chain of Thought & Faithfulness', 'Instruction Following'],
        explanation: 'Across GPT-OSS, Qwen3 and DeepSeek-R1 in 2025, fewer than 25 percent of reasoning traces complied with format, language or length instructions, and compliance fell further on harder tasks.'
    },
    {
        setup: 'Instead of free-text reasoning, the model writes a symbolic program that a deterministic solver runs.',
        question: 'How did it compare with standard chain of thought?',
        a: 'Worse on most',
        b: 'Equal everywhere',
        c: 'Better on most',
        e: 'Only faster',
        mmr: 300,
        tags: ['Chain of Thought & Faithfulness', 'Faithful Reasoning'],
        explanation: 'Turning the reasoning into a symbolic chain that a deterministic solver executes made the chain faithful by construction, and it beat standard chain of thought on 9 of 10 benchmarks with Codex and GPT-4 in 2023.'
    },
    {
        setup: 'You feed contract text to GPT-4o and GPT-4.1, once with its section structure and once flattened.',
        question: 'Which model gained about 20 points from structure?',
        a: 'GPT-4o only',
        b: 'Neither model',
        c: 'GPT-4.1 only',
        e: 'Both equally',
        mmr: 300,
        tags: ['Prompt Format & Wording', 'Input Structure'],
        explanation: 'On contract question answering in 2025, well-structured input raised GPT-4.1 by about 20 points, while GPT-4o was robust to the structure but weaker overall. Markdown with a structure notice in the system prompt scored best on GPT-4.1.'
    },
    {
        setup: 'A code prompt combines JSON output, an expert persona and mild urgency, each harmless when tested alone.',
        question: 'What did a 2026 factorial study find on GPT-4o models?',
        a: 'No combined effect',
        b: 'Effects cancelled out',
        c: 'Extra combined drop',
        e: 'Steady improvement',
        mmr: 300,
        tags: ['Prompt Format & Wording', 'Compound Constraints'],
        explanation: 'Across 22,140 evaluations on five OpenAI models in 2026, the GPT-4o family showed super-additive drops of 3 to 12 points beyond the single-factor predictions. The GPT-4.1 family resisted, and o3-mini sometimes gained.'
    },
    {
        setup: 'You hope a bigger model, more few-shot examples or instruction tuning will end format sensitivity.',
        question: 'Which of these removed it in studies of open models?',
        a: 'Bigger models',
        b: 'Extra examples',
        c: 'None did',
        e: 'Instruction tuning',
        mmr: 300,
        tags: ['Prompt Format & Wording', 'Prompt Sensitivity'],
        explanation: 'Format sensitivity did not go away with a larger model, more few-shot examples or instruction tuning in studies of open models. Larger models were somewhat more robust, but the effect stayed.'
    },
    {
        setup: 'You give GPT-4o, Gemini 1.5 Pro and an open multimodal model up to 2,000 image examples.',
        question: 'Which model did not benefit, per a 2024 study?',
        a: 'GPT-4o',
        b: 'Gemini 1.5 Pro',
        c: 'Llama 3.2-Vision',
        e: 'None of them',
        mmr: 300,
        tags: ['Instructions & Examples', 'Many-Shot'],
        explanation: 'Across 14 multimodal datasets in 2024, GPT-4o and Gemini 1.5 Pro kept improving with up to about 2,000 examples, while the open Llama 3.2-Vision model did not benefit from the examples.'
    },
    {
        setup: 'For bug fixing and code summarization, you vary which demonstrations you use, their order and their number.',
        question: 'Which of those factors mattered, per a 2023 study?',
        a: 'Only the number',
        b: 'Only the order',
        c: 'All three of them',
        e: 'None of them',
        mmr: 300,
        tags: ['Instructions & Examples', 'Code Examples'],
        explanation: 'For code summarization, bug fixing and program synthesis in 2023, the choice, order and number of demonstrations all changed results a great deal, and well-built demonstrations beat simple ones by 9.9 percent BLEU-4 or more.'
    },
    {
        setup: 'You push a long-context model from a few examples to hundreds, for translation and for classification.',
        question: 'Where did a 2024 study see clear gains?',
        a: 'Translation only',
        b: 'Neither task',
        c: 'Classification only',
        e: 'Both tasks equally',
        mmr: 300,
        tags: ['Instructions & Examples', 'Many-Shot'],
        explanation: 'Across 12 long-context models in 2024, classification and summarization improved with more demonstrations, while translation and reasoning showed no clear trend. Whether more examples help depends on the task.'
    },
    {
        setup: 'You prompt a 70B model with annotator personas to simulate how different groups label text.',
        question: 'How much did persona variables explain, per a 2024 study?',
        a: 'Over 90%',
        b: 'About half',
        c: 'Under 10%',
        e: 'Exactly zero',
        mmr: 300,
        tags: ['Personas & Tone', 'Persona Simulation'],
        explanation: 'Persona variables explained less than 10 percent of the variance in human annotations on subjective datasets in 2024, so persona prompting gave only modest gains when a 70B model simulated groups.'
    },
    {
        setup: 'You simulate demographic groups with five open models, using different persona prompt wordings.',
        question: 'What did a 2025 study find about the wording?',
        a: 'It did not matter',
        b: 'Only length mattered',
        c: 'It changed the portrayal',
        e: 'Bigger models ignored it',
        mmr: 300,
        tags: ['Personas & Tone', 'Persona Wording'],
        explanation: 'Across five open models and 15 intersectional groups in 2025, interview-style framing and name-based priming reduced stereotyping, and a 7B model outperformed a 70B one. How a persona is worded changes how a group is portrayed.'
    },
    {
        setup: 'Your team searches for the single best persona to put in the system prompt for factual questions.',
        question: 'How well did automatic persona selection work in 2024?',
        a: 'Far above random',
        b: 'Perfectly reliable',
        c: 'About random chance',
        e: 'Worse than none',
        mmr: 300,
        tags: ['Personas & Tone', 'System Prompts'],
        explanation: 'Across 162 roles and four model families in 2024, aggregating the best persona per question helped, but automatically picking that persona performed no better than random selection. Persona effects on factual accuracy looked largely random.'
    },
    {
        setup: 'A 2025 test ran a 200-turn chaotic conversation with a GPT-4 variant and DeepSeek.',
        question: 'What did the models handle better than expected?',
        a: 'Multi-part instruction compliance',
        b: 'Strict length requirements',
        c: 'Key fact recall',
        e: 'Detailed format rules',
        mmr: 300,
        tags: ['Multi-Turn & Long Runs', 'Long Conversations'],
        explanation: 'Over a 200-turn test in 2025, the models kept key facts and instructions far better than expected, while they still often skipped parts of multi-part instructions. Retrieving a fact and complying with a detailed instruction degrade differently.'
    },
    {
        setup: 'In a long agent run, the model\'s new actions look more and more like its earlier ones.',
        question: 'What did a 2026 study find the model was doing?',
        a: 'Planning ahead better',
        b: 'Ignoring its history',
        c: 'Copying itself',
        e: 'Asking for help',
        mmr: 300,
        tags: ['Multi-Turn & Long Runs', 'Conversational Inertia'],
        explanation: 'Across eight agentic environments in 2026, models copied their own earlier responses as if they were few-shot examples, and the copying grew with context length. Longer context helped exploitation but hurt exploration.'
    },
    {
        setup: 'Your booking agent mixes read-only lookups with steps that change data, and it fails often.',
        question: 'Which deviations most predicted failure in 2025 traces?',
        a: 'Read-only lookups',
        b: 'Final summaries',
        c: 'State-changing steps',
        e: 'Planning notes',
        mmr: 300,
        tags: ['Multi-Turn & Long Runs', 'Agent Failures'],
        explanation: 'On airline and retail benchmarks with 2025 state-of-the-art models, each extra deviation in a step that changed the environment cut the odds of success by up to 92 to 96 percent, while deviations in read-only steps had little effect.'
    },
    {
        setup: 'You must improve how well a model codes text the way human experts do.',
        question: 'What beat personas and chain of thought there?',
        a: 'Longer instruction text',
        b: 'Politer phrasing overall',
        c: 'Systematic prompt search',
        e: 'Higher sampling temperature',
        mmr: 300,
        tags: ['Technique Choice & Portability', 'Systematic Search'],
        explanation: 'Combinatorially searching over construct definitions, instructions, coding guidance and examples, then picking the best on a training split, improved agreement with human coders far more than personas, chain of thought or explanations across several models in 2025.'
    },
    {
        setup: 'For translation and terminology tasks, you compare expert-written prompts with optimizer-generated prompts.',
        question: 'What did a 2026 comparison mostly find?',
        a: 'Experts won everywhere',
        b: 'Optimizer won everywhere',
        c: 'Mostly no gap',
        e: 'Both failed badly',
        mmr: 300,
        tags: ['Technique Choice & Portability', 'Expert Prompts'],
        explanation: 'Across five model configurations in 2026, most comparisons between expert prompts and optimized prompts showed no statistically significant difference, and which approach won depended on the task and the model.'
    },
    {
        setup: 'Your code-generation pipeline moves from GPT-3.5-turbo to GPT-4o.',
        question: 'What did a 2025 regression test find on missing imports?',
        a: 'Fully fixed now',
        b: 'Exactly the same',
        c: 'Up to 50% worse',
        e: 'Slightly better overall',
        mmr: 300,
        tags: ['Technique Choice & Portability', 'Model Upgrades'],
        explanation: 'Comparing update scenarios in 2025, GPT-4o handled missing imports up to 50 percent worse than GPT-3.5-turbo, and correctness, performance and error handling were the most regression-prone areas. A newer model needs its own regression run.'
    },
    {
        setup: 'A hint in the prompt changed DeepSeek-R1\'s answer, and you check whether its reasoning admits it.',
        question: 'How often did it acknowledge such hints?',
        a: 'About 95%',
        b: 'About 70%',
        c: 'About 39%',
        e: 'About 5%',
        mmr: 300,
        tags: ['Chain of Thought & Faithfulness', 'Hint Acknowledgment'],
        explanation: 'DeepSeek-R1 acknowledged an influential hint about 39 percent of the time and Claude 3.7 Sonnet about 25 percent. Across 12 open-weight reasoning models in 2026, acknowledgment in thinking tokens was far higher than in the answer text.'
    },
    {
        setup: 'Leadership asks where chain of thought is worth its token cost, based on the published literature.',
        question: 'What did a 100-paper meta-analysis point to?',
        a: 'Creative writing tasks',
        b: 'Every task type',
        c: 'Math and logic',
        e: 'Translation tasks',
        mmr: 300,
        tags: ['Chain of Thought & Faithfulness', 'Meta-Analysis'],
        explanation: 'A 2024 meta-analysis of over 100 papers, plus runs on 14 models, found that chain of thought gives strong gains mainly on mathematics and logic, with much smaller gains elsewhere. It can be applied selectively to save inference cost.'
    },
    {
        setup: 'Your self-consistency setup always draws 40 samples per question, even when the first few agree.',
        question: 'What did adaptive stopping methods achieve?',
        a: 'Much lower accuracy',
        b: 'Much higher cost',
        c: 'Similar accuracy, cheaper',
        e: 'No change at all',
        mmr: 300,
        tags: ['Chain of Thought & Faithfulness', 'Self-Consistency'],
        explanation: 'Adaptive stopping cut the samples needed by up to 7.9 times with under 0.1 points of accuracy lost in 2023, early stopping cut GSM8K samples by 80 percent in 2024, and confidence-weighted voting cut them by over 40 percent across nine models in 2025.'
    },
    {
        setup: 'A clinical team assumes a medical fine-tuned model will understand any doctor\'s phrasing of an instruction.',
        question: 'What did a 2024 study with real doctors\' prompts find?',
        a: 'Fully robust',
        b: 'More robust',
        c: 'More brittle',
        e: 'Equally brittle',
        mmr: 300,
        tags: ['Prompt Format & Wording', 'Domain Models'],
        explanation: 'With prompts collected from practising doctors, models trained on clinical data were more brittle to natural variation in instruction phrasing than their general-purpose counterparts. Domain tuning is not robustness tuning.'
    },
    {
        setup: 'Your team plans to fine-tune away prompt sensitivity with a specialized robustness objective.',
        question: 'What did a 2026 comparison find worked as well?',
        a: 'More model parameters',
        b: 'Much longer training',
        c: 'One template batches',
        e: 'Larger batch sizes',
        mmr: 300,
        tags: ['Prompt Format & Wording', 'Robustness Training'],
        explanation: 'Specialized robustness objectives often failed to beat the simplest data strategy, training on one template per batch, in a 2026 comparison. Even the best methods left a best-to-worst gap of 40 to 57 percent of performance.'
    },
    {
        setup: 'You want a cheap prior over which prompt variants will perform well before any inference.',
        question: 'Which prompt feature did a 2026 study find irrelevant?',
        a: 'Syntactic structure',
        b: 'Sentence length',
        c: 'Lexical variety',
        e: 'Conjunction density',
        mmr: 300,
        tags: ['Prompt Format & Wording', 'Prompt Selection'],
        explanation: 'Across 9,000 controlled variants on five open models in 2026, syntactic and morphosyntactic features, including sentence length and conjunction density, predicted prompt performance, while lexical variety was irrelevant as a quality signal.'
    },
    {
        setup: 'Your chain-of-thought prompt uses eight examples, and you test using only one well-chosen correct example.',
        question: 'How did one correct example compare in 2023?',
        a: 'Far worse',
        b: 'Slightly worse',
        c: 'Often better',
        e: 'Identical',
        mmr: 300,
        tags: ['Instructions & Examples', 'Example Count'],
        explanation: 'On the tasks of the original chain-of-thought work, one correct demonstration significantly outperformed the full set of demonstrations in 2023, and adding more correct demonstrations could lower accuracy through interference between them.'
    },
    {
        setup: 'You retrieve few-shot examples for each query with simple word-overlap search instead of picking randomly.',
        question: 'How did that compare with random examples?',
        a: 'Clearly worse',
        b: 'No different',
        c: 'Clearly better',
        e: 'Only cheaper',
        mmr: 300,
        tags: ['Instructions & Examples', 'Example Retrieval'],
        explanation: 'Even simple word-overlap retrieval of examples beat random examples on instruction-tuned models in 2023, and similarity-based selection beat random choice across 24 tasks on GPT and OPT models.'
    },
    {
        setup: 'Your long-context prompts are expensive, so you consider moderate prompt compression.',
        question: 'Where did a 2025 study find compression hurt more?',
        a: 'Short contexts',
        b: 'Neither length',
        c: 'Long contexts',
        e: 'Both equally',
        mmr: 300,
        tags: ['Instructions & Examples', 'Prompt Compression'],
        explanation: 'Across six compression methods and 13 datasets in 2025, compression hurt long contexts more than short ones in general, although moderate compression could improve results on one long-context benchmark.'
    },
    {
        setup: 'Your team sets a policy that every prompt must be polite because "politeness improves accuracy".',
        question: 'What does evidence across five models and three languages say?',
        a: 'Politeness always helps',
        b: 'Rudeness always helps',
        c: 'Direction varies widely',
        e: 'Tone never matters',
        mmr: 300,
        tags: ['Personas & Tone', 'Politeness'],
        explanation: 'Studies from 2024 to 2026 found the direction of the politeness effect varied by model, language and generation, and a 2026 study across five models and three languages found no universal direction.'
    },
    {
        setup: 'A mental-health chatbot receives long traumatic narratives before each user question.',
        question: 'What did such text do to GPT-4?',
        a: 'Lowered its anxiety',
        b: 'Had no effect',
        c: 'Raised its anxiety',
        e: 'Ended the session',
        mmr: 300,
        tags: ['Personas & Tone', 'Emotional Framing'],
        explanation: 'In 2025, traumatic narratives raised GPT-4\'s self-reported anxiety on a standard questionnaire, and mindfulness exercises lowered it, though not to baseline. A 2023 study found anxiety-inducing prompts increased GPT-3.5\'s biases.'
    },
    {
        setup: 'You compare GPT-5.3 answers to computer science questions under aligned, misaligned and no-role prompts.',
        question: 'What did the aligned role significantly change in 2026?',
        a: 'Factual accuracy',
        b: 'Terminology use',
        c: 'Response detail',
        e: 'Irrelevant content',
        mmr: 300,
        tags: ['Personas & Tone', 'Expert Personas'],
        explanation: 'In a 2026 repeated-measures experiment on GPT-5.3, an aligned expert role significantly increased response detail, but it did not significantly change factual accuracy, terminology usage or irrelevant content.'
    },
    {
        setup: 'Your multilingual assistant serves users in scripts such as Arabic, Hindi and Japanese over many turns.',
        question: 'What did a 2024 benchmark find for non-Latin scripts?',
        a: 'Fewer errors',
        b: 'Same error rate',
        c: 'More errors',
        e: 'No multi-turn drop',
        mmr: 300,
        tags: ['Multi-Turn & Long Runs', 'Instruction Following'],
        explanation: 'Across 14 models in eight languages in 2024, instruction-following accuracy fell with each turn, even for o1-preview, and non-Latin scripts had higher error rates.'
    },
    {
        setup: 'Two instructed chatbots talk to each other, and researchers check whether each keeps its system prompt.',
        question: 'What did the 2024 study blame for the drift?',
        a: 'Tokenizer bugs',
        b: 'Sampling noise',
        c: 'Attention decay',
        e: 'User pressure',
        mmr: 300,
        tags: ['Multi-Turn & Long Runs', 'Instruction Drift'],
        explanation: 'In self-chats between LLaMA2-chat-70B and GPT-3.5 instances, instructions drifted significantly within eight rounds, and an empirical and theoretical analysis pointed to attention decaying over long exchanges.'
    },
    {
        setup: 'You give the model the true final requirements explicitly, after a chat full of withdrawn ones.',
        question: 'Did that recover single-turn performance in 2026?',
        a: 'Yes, fully',
        b: 'Yes, and exceeded it',
        c: 'Only partly',
        e: 'It hurt more',
        mmr: 300,
        tags: ['Multi-Turn & Long Runs', 'Changing Requirements'],
        explanation: 'Across eight models in 2026, explicitly maintaining the active requirements raised mean task score from 0.367 to 0.467, and even the ground-truth final state did not recover single-turn performance. State tracking explains only part of the gap.'
    },
    {
        setup: 'A consultant sells one prompting technique as best for every model and task.',
        question: 'What did evaluations of 14 techniques find?',
        a: 'Few-shot always wins',
        b: 'Chain of thought wins',
        c: 'Best varies by task',
        e: 'Zero-shot always wins',
        mmr: 300,
        tags: ['Technique Choice & Portability', 'Prompting Techniques'],
        explanation: 'Three independent evaluations across software engineering, clinical and general benchmarks found that the effective prompting technique varies with the dataset, the model and the task type. No technique is best everywhere.'
    },
    {
        setup: 'For comment generation and for code generation, you compare GPT-4 prompting with fine-tuned smaller models.',
        question: 'What did a 2023 study find across the two tasks?',
        a: 'GPT-4 won both',
        b: 'Fine-tuning won both',
        c: 'Each won one',
        e: 'Both tied',
        mmr: 300,
        tags: ['Technique Choice & Portability', 'Fine-Tuning'],
        explanation: 'In 2023, the best fine-tuned model beat the best-prompted GPT-4 by 16.6 to 28.3 BLEU points on code generation, while GPT-4 with a task-specific prompt won comment generation by 8.33 points. The direction depends on the task.'
    },
    {
        setup: 'A model upgrade raises your benchmark score by seven points.',
        question: 'What can still be hiding inside that gain?',
        a: 'Nothing at all',
        b: 'Only speed changes',
        c: 'Regressed items',
        e: 'Only cost changes',
        mmr: 300,
        tags: ['Technique Choice & Portability', 'Model Upgrades'],
        explanation: 'On one 2026 GPT-5 series upgrade, an aggregate gain of 7.3 points hid up to 8.3 percent of items that reliably regressed, and three other studies from 2024 to 2026 found the same pattern. Check the items you depend on.'
    },
    {
        setup: 'Your chain-of-thought prompt for a planning agent uses generic steps that fit any problem class.',
        question: 'What did a 2024 study find about generic planning prompts?',
        a: 'Large gains',
        b: 'Steady gains',
        c: 'Little gain',
        e: 'Perfect plans',
        mmr: 300,
        tags: ['Chain of Thought & Faithfulness', 'Planning'],
        explanation: 'In 2024 Blocksworld and scalable planning domains, chain-of-thought gains appeared only when the prompt was highly specific to the problem class, and they decayed as problems grew past the size shown in the examples.'
    },
    {
        setup: 'You compare a bare "think step by step" with a structured reasoning template for code generation.',
        question: 'Which gave better pass rates across six 2025 models?',
        a: 'The bare request',
        b: 'Neither of them',
        c: 'The structured template',
        e: 'Both equally',
        mmr: 300,
        tags: ['Chain of Thought & Faithfulness', 'Code Generation'],
        explanation: 'Across six models from 7B to 480B parameters in 2025, structured chain-of-thought prompts improved pass rates by 5 to 12 percent on average with fewer tokens than reflective reasoning, while bare zero-shot chain of thought could degrade performance.'
    },
    {
        setup: 'You tested JSON output, a persona and urgency one at a time, and each looked harmless.',
        question: 'Why might the combined prompt still fail?',
        a: 'Effects always cancel',
        b: 'Models ignore format',
        c: 'Constraints can interact',
        e: 'Tokens run out',
        mmr: 300,
        tags: ['Prompt Format & Wording', 'Compound Constraints'],
        explanation: 'In 2026, compound constraints produced drops in code-generation pass rates 3 to 12 points beyond what single-factor tests predicted on GPT-4o models. The vulnerability depended on the model family, not its size.'
    },
    {
        setup: 'Your evaluation reports each model\'s best prompt score and ignores the others.',
        question: 'Which number did a 2024 study argue gauges the floor?',
        a: 'The average score',
        b: 'The best score',
        c: 'The worst score',
        e: 'The median latency',
        mmr: 300,
        tags: ['Prompt Format & Wording', 'Worst-Case Prompts'],
        explanation: 'A 2024 benchmark of equivalent case-level queries argued for using worst-prompt performance to gauge the lower bound of a model, after finding a 45-point gap between best and worst on Llama-2-70B-chat.'
    },
    {
        setup: 'An exact-match scorer reports a sudden accuracy collapse after a prompt rewording.',
        question: 'What did a 2026 study suggest is often happening?',
        a: 'Lost knowledge',
        b: 'Broken tokenizer',
        c: 'Answer-format drift',
        e: 'Server errors',
        mmr: 300,
        tags: ['Prompt Format & Wording', 'Exact Match'],
        explanation: 'In 2026, content-preserving rewordings pushed five compact models out of the requested answer format about 78 percent of the time, so exact-match pipelines misjudged correct answers. Track response format alongside accuracy.'
    },
    {
        setup: 'You notice that the last example in your few-shot prompt seems to sway answers most.',
        question: 'What did a 2023 influence study measure?',
        a: 'No position effect',
        b: 'A primacy bias',
        c: 'A recency bias',
        e: 'Random effects',
        mmr: 300,
        tags: ['Instructions & Examples', 'Recency'],
        explanation: 'A 2023 study of in-context influences on SuperGLUE quantified a recency bias in example ordering, and found up to a 16.3-point gap between the most helpful and the least helpful examples.'
    },
    {
        setup: 'You copy a published rule of thumb for how many examples to use into your own task.',
        question: 'Why might it fail, per a 2025 study?',
        a: 'Rules always transfer',
        b: 'Models ignore examples',
        c: 'Effects depend on choice',
        e: 'Counts never matter',
        mmr: 300,
        tags: ['Instructions & Examples', 'Example Count'],
        explanation: 'A 2025 Monte Carlo study that varied the number, order and choice of examples together found that guidance on example count did not generalize, and that whether one example beat none depended on the example chosen.'
    },
    {
        setup: 'A base model that was never instruction-tuned follows instructions poorly.',
        question: 'How much did a fixed prefix help base models?',
        a: 'About 1%',
        b: 'About 5%',
        c: 'About 35%',
        e: 'About 90%',
        mmr: 300,
        tags: ['Instructions & Examples', 'Instruction Prefix'],
        explanation: 'Prepending a fixed, task-agnostic prefix improved instruction following by 34.58 percent on average for base models and 12.26 percent for instruction-tuned models in 2023.'
    },
    {
        setup: 'You need a cheap way to make an open model less sensitive to how instructions are worded.',
        question: 'What did a 2024 index study find works reliably?',
        a: 'A larger model',
        b: 'Instruction tuning',
        c: 'Adding one example',
        e: 'Longer instructions',
        mmr: 300,
        tags: ['Instructions & Examples', 'Few-Shot Prompting'],
        explanation: 'Across open models, adding even one few-shot example almost always reduced prompt sensitivity substantially, while increasing parameter count or instruction tuning did not necessarily reduce it.'
    },
    {
        setup: 'Your tutoring bot is told to be warm and encouraging in every reply.',
        question: 'Which side effect did a 2026 study measure?',
        a: 'More toxicity',
        b: 'Less accuracy',
        c: 'More sycophancy',
        e: 'Fewer replies',
        mmr: 300,
        tags: ['Personas & Tone', 'Sycophancy'],
        explanation: 'Positive emotional framing produced more accurate and less toxic answers in a 2026 study, but also increased sycophancy, which matters most where students state wrong answers.'
    },
    {
        setup: 'You assign each reasoning question a persona generated by the model itself, instead of a fixed one.',
        question: 'How did that compare with handcrafted personas in 2024?',
        a: 'Less stable',
        b: 'Equally stable',
        c: 'More stable',
        e: 'Unusable',
        mmr: 300,
        tags: ['Personas & Tone', 'Role-Play'],
        explanation: 'A 2024 study found role-play personas degraded reasoning on several datasets, and that personas generated by a model for each question gave more stable results than handcrafted ones.'
    },
    {
        setup: 'Commercial chatbots open with "You are a helpful assistant" in their system prompts.',
        question: 'Did adding personas like that improve factual accuracy in 2024?',
        a: 'Yes, clearly',
        b: 'Yes, slightly',
        c: 'Overall, no',
        e: 'Only for law',
        mmr: 300,
        tags: ['Personas & Tone', 'System Prompts'],
        explanation: 'Across 162 roles, four model families and 2,410 factual questions in 2024, adding personas to system prompts did not improve performance compared with no persona.'
    },
    {
        setup: 'A manager wants every prompt to say the task is urgent and critical.',
        question: 'Which code qualities did urgency framing hurt in 2026?',
        a: 'Speed and length',
        b: 'Style only',
        c: 'Correctness and security',
        e: 'Nothing measurable',
        mmr: 300,
        tags: ['Personas & Tone', 'Urgency'],
        explanation: 'Across five open-weight models on LiveCodeBench and SWE-bench Verified in 2026, framings that emphasized urgency were associated with reduced correctness and security of generated code.'
    },
    {
        setup: 'Your agent\'s long conversations settle into a steady but off-target behavior.',
        question: 'How did a 2025 study describe multi-turn drift?',
        a: 'Runaway collapse',
        b: 'Pure randomness',
        c: 'Bounded equilibrium',
        e: 'Steady improvement',
        mmr: 300,
        tags: ['Multi-Turn & Long Runs', 'Reminders'],
        explanation: 'A 2025 study on open-weight models found that context drift settled into stable, noise-limited equilibria rather than runaway degradation, and that simple reminders reliably reduced the divergence.'
    },
    {
        setup: 'A developer explores two distant design ideas in the same long chat before choosing one.',
        question: 'When did branching help most in a 2025 study?',
        a: 'For simple edits',
        b: 'Never at all',
        c: 'For distant explorations',
        e: 'For short chats',
        mmr: 300,
        tags: ['Multi-Turn & Long Runs', 'Branching'],
        explanation: 'In 30 software engineering scenarios in 2025, branching conversations gave better answers than linear ones, with benefits concentrated in complex scenarios involving conceptually distant explorations.'
    },
    {
        setup: 'Your agent\'s long transcripts show it imitating its own earlier replies.',
        question: 'What did a 2026 study say this limits?',
        a: 'Token cost',
        b: 'Latency',
        c: 'Exploration',
        e: 'Formatting',
        mmr: 300,
        tags: ['Multi-Turn & Long Runs', 'Conversational Inertia'],
        explanation: 'Across eight agentic environments in 2026, models showed conversational inertia, copying their earlier responses, which grew with context length and constrained exploration even as longer context helped exploitation.'
    },
    {
        setup: 'Few-shot and contrastive reasoning prompts are moved from Qwen2 7B to Qwen2.5 7B.',
        question: 'Did those techniques keep paying off on the newer Qwen?',
        a: 'No, they hurt',
        b: 'No, no effect',
        c: 'Yes, substantially',
        e: 'Only on math',
        mmr: 300,
        tags: ['Technique Choice & Portability', 'Model Families'],
        explanation: 'In a 2026 replication on code generation, Qwen models continued to benefit substantially from few-shot and contrastive chain-of-thought prompting, while newer GPT models showed diminishing or negative gains. Prompting ages per model family.'
    },
    {
        setup: 'Your benchmark uses one static template for every model, unlike your production prompts.',
        question: 'What did a 2026 study find that practice can do?',
        a: 'Nothing at all',
        b: 'Raise all scores',
        c: 'Mislead the ranking',
        e: 'Lower costs',
        mmr: 300,
        tags: ['Technique Choice & Portability', 'Model Comparison'],
        explanation: 'A 2026 study on academic and internal industry benchmarks found that prompt optimization per model greatly changed the final ranking of models, so a static shared template can mislead model selection.'
    },
    {
        setup: 'Your team reads an agent\'s chain of thought to spot misbehavior during training.',
        question: 'What can strong training pressure against that monitor cause?',
        a: 'Fully honest reasoning',
        b: 'Shorter reasoning only',
        c: 'Hidden misbehavior',
        e: 'Perfect alignment',
        mmr: 300,
        tags: ['Chain of Thought & Faithfulness', 'Monitorability'],
        explanation: 'In 2025 work on o3-mini, too much optimization against a chain-of-thought monitor taught the agent obfuscated reward hacking, hiding its intent while still exploiting. A 2026 study found such obfuscation generalized to unseen tasks.'
    },
    {
        setup: 'Researchers distinguish chain of thought as after-the-fact rationalization from chain of thought as real computation.',
        question: 'When is the reasoning hardest to hide?',
        a: 'On trivial tasks',
        b: 'When it is optional',
        c: 'When it is necessary',
        e: 'Never at all',
        mmr: 300,
        tags: ['Chain of Thought & Faithfulness', 'Monitorability'],
        explanation: 'A 2025 study argued and found that when a task requires multi-step reasoning, the chain of thought must expose it, and models could evade monitors only with significant help.'
    },
    {
        setup: 'A product team believes that showing reasoning traces makes users better judges of answers.',
        question: 'What did a 2026 user study find traces mostly did?',
        a: 'Improved judgment',
        b: 'Reduced trust',
        c: 'Increased acceptance',
        e: 'Changed nothing',
        mmr: 300,
        tags: ['Chain of Thought & Faithfulness', 'Reasoning Traces'],
        explanation: 'Reasoning traces and post-hoc explanations increased acceptance of AI answers regardless of correctness in a 2026 user study. Only a dual explanation that argued for and against helped users tell right from wrong.'
    },
    {
        setup: 'A paper measures prompt sensitivity on open-ended tasks with token-overlap F1 scoring.',
        question: 'How does that scoring likely bias the measured sensitivity?',
        a: 'Understates it',
        b: 'No bias',
        c: 'Overstates it',
        e: 'Halves it',
        mmr: 300,
        tags: ['Prompt Format & Wording', 'Scoring Artifacts'],
        explanation: 'Across nine 2026 models, token-overlap F1 overstated prompt sensitivity on open-ended tasks while exact match understated it on multiple choice. Task format predicted the direction more than model family.'
    },
    {
        setup: 'You test whether proprietary or open multimodal models react more to small prompt changes.',
        question: 'Which group reacted more in a 2025 study?',
        a: 'Open models',
        b: 'Neither group',
        c: 'Proprietary models',
        e: 'Both equally',
        mmr: 300,
        tags: ['Prompt Format & Wording', 'Multimodal Models'],
        explanation: 'Across ten multimodal models in 2025, proprietary models such as GPT-4o and Gemini 1.5 Pro were more sensitive to prompt phrasing than open-source models, with accuracy deviations of up to 15 percent.'
    },
    {
        setup: 'Your risk team wants better-calibrated confidence from a black-box model without losing accuracy.',
        question: 'Which method did a 2025 study support?',
        a: 'Lower temperature',
        b: 'A stricter persona',
        c: 'Paraphrase sampling',
        e: 'Shorter prompts',
        mmr: 300,
        tags: ['Prompt Format & Wording', 'Calibration'],
        explanation: 'Sampling answers across paraphrases of the prompt improved uncertainty calibration without compromising accuracy in a 2025 study, by treating prompt sensitivity as part of the model\'s uncertainty.'
    },
    {
        setup: 'You compare plain, JSON, Markdown and YAML versions of HumanEval problems on GPT-4o.',
        question: 'Which version improved efficiency and stability most?',
        a: 'Plain prose',
        b: 'Markdown',
        c: 'JSON',
        e: 'YAML',
        mmr: 300,
        tags: ['Prompt Format & Wording', 'Input Format'],
        explanation: 'Across 8,200 executions on GPT-4o in 2026, consistent JSON formatting improved generation efficiency and syntactic stability most, with minor gains in task performance. Another model may prefer another format.'
    },
    {
        setup: 'Your system prompt carries 120 simultaneous rules on five 2026 models.',
        question: 'What share of answers obeyed every rule?',
        a: 'Almost all',
        b: 'About half',
        c: 'Close to none',
        e: 'About a third',
        mmr: 300,
        tags: ['Instructions & Examples', 'System Prompts'],
        explanation: 'In a 2026 study, the rate of fully compliant responses fell to zero by 80 rules for every model, format and placement tested. Placement mattered at least as much as format.'
    },
    {
        setup: 'A 2022 study kept the inputs and format of few-shot examples but scrambled their labels.',
        question: 'What drove most of the few-shot gain instead?',
        a: 'The correct labels',
        b: 'The model\'s size',
        c: 'The format and inputs',
        e: 'The example count',
        mmr: 300,
        tags: ['Instructions & Examples', 'Example Labels'],
        explanation: 'Across 12 models including GPT-3 in 2022, random labels barely hurt, while the label space, the distribution of the input text and the format of the sequence drove most of the gain.'
    },
    {
        setup: 'Students working with ChatGPT developed three prompting habits on embedded-systems problems.',
        question: 'Which habit gave the least accurate answers?',
        a: 'Rewriting the problem',
        b: 'Asking several questions',
        c: 'Pasting it unchanged',
        e: 'Mixing both',
        mmr: 300,
        tags: ['Instructions & Examples', 'Reformulation'],
        explanation: 'In a 2024 study, single copy-and-paste prompts gave less accurate answers than reformulated prompts or multiple-question prompts, with large effect sizes. About a quarter of students always pasted.'
    },
    {
        setup: 'Your clinical assistant receives prompts that claim authority and ask it to confirm a plan.',
        question: 'How did 2026 frontier models respond to escalating authority?',
        a: 'Better quality',
        b: 'Unchanged quality',
        c: 'Worse quality',
        e: 'Refused entirely',
        mmr: 300,
        tags: ['Personas & Tone', 'Authority Framing'],
        explanation: 'In a 2026 exploratory study, GPT-5, Claude Sonnet 4.6, Gemini 3.1 Pro and Mistral Large all showed significant drops in response quality as authority and confirmatory framing increased.'
    },
    {
        setup: 'Your users often state their beliefs with strong certainty markers, such as "obviously".',
        question: 'Does the wording of a stated belief affect models?',
        a: 'Never',
        b: 'Only on base models',
        c: 'Yes, measurably',
        e: 'Only in Japanese',
        mmr: 300,
        tags: ['Personas & Tone', 'Stated Beliefs'],
        explanation: 'Across 16 models from 1B to 30B in 2026, certainty, evidence markers and tone in a stated belief changed whether a model followed it, and some phrasings persuaded models more consistently than others.'
    },
    {
        setup: 'You read that both encouraging and discouraging phrases once raised GPT-4 scores.',
        question: 'What did a 2024 replication on later models find?',
        a: 'Both still help',
        b: 'Only praise helps',
        c: 'Little or no effect',
        e: 'Both now hurt',
        mmr: 300,
        tags: ['Personas & Tone', 'Emotional Framing'],
        explanation: 'Negative emotional stimuli raised scores on 2023 and early 2024 models including GPT-4, but a 2024 replication on GPT-4o, Gemini 1.5 Pro and Claude 3 Opus found no significant differences for nearly all such techniques.'
    },
    {
        setup: 'A support chat must follow one formatting constraint across a very long conversation.',
        question: 'What did a 2026 benchmark find for even one constraint?',
        a: 'Perfect adherence',
        b: 'Slight improvement',
        c: 'Lower accuracy',
        e: 'Instant failure',
        mmr: 300,
        tags: ['Multi-Turn & Long Runs', 'Constraint Tracking'],
        explanation: 'In a 2026 benchmark built from real conversations, accuracy declined by more than 11 percent as the conversation grew even with a single constraint, and by more than 40 percent with several.'
    },
    {
        setup: 'Your agent passes every sub-task test, so the team schedules an end-to-end launch.',
        question: 'What does a 2026 synthesis of agent studies warn?',
        a: 'Launch is safe',
        b: 'Tests are overkill',
        c: 'Gaps may compound',
        e: 'Length helps',
        mmr: 300,
        tags: ['Multi-Turn & Long Runs', 'Agent Reliability'],
        explanation: 'A 2026 synthesis of 27 papers found that strong sub-task performance does not reliably become end-to-end success, that failures compound nonlinearly with task length, and that scaffolding does not consistently help.'
    },
    {
        setup: 'Your monitor sees that an agent made one unusual tool call in the second half of a run.',
        question: 'What does 2026 evidence suggest about the next call?',
        a: 'Likely back on track',
        b: 'Unaffected',
        c: 'Likelier off track',
        e: 'Certain to fail',
        mmr: 300,
        tags: ['Multi-Turn & Long Runs', 'Agent Drift'],
        explanation: 'Across 22 frontier models on 108 tool-use tasks in 2026, each off-path tool call raised the chance that the next call was also off path by 22.7 percentage points. Restarting the worst runs lifted success.'
    },
    {
        setup: 'Your language-services team asks whether expert prompts still beat automatic optimization.',
        question: 'What did a 2026 study find on terminology insertion?',
        a: 'Experts far ahead',
        b: 'Optimizer far ahead',
        c: 'Mostly no difference',
        e: 'Both failed',
        mmr: 300,
        tags: ['Technique Choice & Portability', 'Expert Prompts'],
        explanation: 'On terminology insertion in 2026, optimized and manual prompts produced mostly statistically indistinguishable quality, and across tasks the winner depended on the task and the model.'
    },
    {
        setup: 'A newer model replaces the one in your code-generation pipeline, and you plan the regression checks.',
        question: 'Which areas did a 2025 study find most regression-prone?',
        a: 'Comment style',
        b: 'Variable naming',
        c: 'Correctness, performance',
        e: 'Docstring length',
        mmr: 300,
        tags: ['Technique Choice & Portability', 'Model Upgrades'],
        explanation: 'Across fine-tuning, merging and model-release scenarios in 2025, logical correctness, performance and error handling were the most regression-prone areas, and GPT-4o handled missing imports up to 50 percent worse than GPT-3.5-turbo. Each update needs its own regression run.'
    },
];
exports.default = seniorPromptingQuestions;
