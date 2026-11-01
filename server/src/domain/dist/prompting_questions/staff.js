"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const staffPromptingQuestions = [
    {
        setup: 'Leadership wants one productivity number for AI coding tools, drawn from 23 studies.',
        question: 'What did the meta-analysis report?',
        a: 'Large and uniform',
        b: 'Zero overall',
        c: 'Moderate, highly variable',
        e: 'Negative overall',
        mmr: 400,
        tags: ['Technique Choice & Portability', 'Evidence Quality'],
        explanation: 'The meta-analysis put the effect at moderate, g = 0.33, with substantial heterogeneity: larger in ' +
            'controlled experiments and smaller in open-source and enterprise settings. The same analysis found no ' +
            'significant effect on learning outcomes. Quote the range and the setting, not a headline number.'
    },
    {
        setup: 'A proposal mandates one prompting technique, from a shared prompt library, for every team and task.',
        question: 'What do evaluations covering 14 techniques say?',
        a: 'Few-shot always wins',
        b: 'Reasoning always wins',
        c: 'Task-dependent choice',
        e: 'Zero-shot always wins',
        mmr: 400,
        tags: ['Technique Choice & Portability', 'Prompt Portability'],
        explanation: 'Three independent evaluations across software engineering, clinical and general tasks found that ' +
            'the effective technique varies with the dataset, the model and the task type. The best template does not ' +
            'even transfer between models of the same family. A shared library is a starting point to test.'
    },
    {
        setup: 'For code generation, your team weighs prompting GPT-4 against fine-tuning a smaller model.',
        question: 'What did a comparison against 18 fine-tuned models find?',
        a: 'Prompting won',
        b: 'Exact tie',
        c: 'Fine-tuning won',
        e: 'Neither worked',
        mmr: 400,
        tags: ['Technique Choice & Portability', 'Fine-Tuning'],
        explanation: 'For code generation, the best fine-tuned model beat the best-prompted GPT-4 by 16.6 to 28.3 BLEU ' +
            'points. For comment generation the result reversed, so the direction depends on the task. A frontier model ' +
            'is not automatically the cheaper path to quality.'
    },
    {
        setup: 'You plan around velocity in repositories that adopt coding agents, using a matched-control study.',
        question: 'What persisted after the velocity gains faded?',
        a: 'Velocity gains',
        b: 'Lower complexity',
        c: 'Quality costs',
        e: 'Lasting speedup',
        mmr: 400,
        tags: ['Technique Choice & Portability', 'Code Quality'],
        explanation: 'Repositories that adopted coding agents showed static-analysis warnings up about 18 percent and ' +
            'cognitive complexity up about 39 percent, with matched controls. The velocity gains faded while the quality ' +
            'effects did not. Budget for the second effect, not only the first.'
    },
    {
        setup: 'Developers using an assistant completed far more of the task in one controlled experiment.',
        question: 'What happened to their grasp of the code they produced?',
        a: 'It improved',
        b: 'It held steady',
        c: 'It fell',
        e: 'It doubled',
        mmr: 400,
        tags: ['Technique Choice & Portability', 'AI Assistants'],
        explanation: 'Developers who used the assistant were 12.5 percent less able to answer questions about the code ' +
            'they had just produced, while task completeness more than doubled. It is a cost beside a benefit, measured ' +
            'on 69 students and professionals over two tasks.'
    },
    {
        setup: 'A vendor recommends prompting techniques that won on earlier models for your rollout of an advanced model.',
        question: 'What did studies on advanced models report?',
        a: 'Larger benefit',
        b: 'Identical benefit',
        c: 'Reduced benefit',
        e: 'Always negative',
        mmr: 400,
        tags: ['Technique Choice & Portability', 'Model Generations'],
        explanation: 'Across five software engineering tasks, techniques built for earlier models gave reduced or negative ' +
            'benefit on advanced models, and simple zero-shot prompting was sometimes better. Techniques that supplied ' +
            'execution feedback or precise task guidance kept their benefit.'
    },
    {
        setup: 'Agent runs on airline and retail booking benchmarks keep failing, and you read the traces.',
        question: 'Which deviations most predicted failure?',
        a: 'In read-only lookups',
        b: 'In final summaries',
        c: 'In state-changing actions',
        e: 'In planning notes',
        mmr: 400,
        tags: ['Multi-Turn & Long Runs', 'Failure Analysis'],
        explanation: 'Each extra deviation in an action that changes the environment cut the odds of success by up to ' +
            '92 percent on Airline and 96 percent on Retail, for 2025 state-of-the-art models. Deviations in read-only ' +
            'steps had little or no effect. Put verification before the steps that mutate state.'
    },
    {
        setup: 'A leaderboard reports one score per model, each measured with a single prompt template.',
        question: 'What did a 6.5-million-instance study of 20 models find?',
        a: 'Templates change nothing',
        b: 'Small models only',
        c: 'Templates change rankings',
        e: 'Only scores shift',
        mmr: 400,
        tags: ['Prompt Format & Wording', 'Benchmarks'],
        explanation: 'Different instruction templates led to very different absolute and relative performance across 39 ' +
            'tasks. A 2025 evaluation found the same substantial sensitivity in GPT-4o and Claude 3.7 Sonnet. A ' +
            'single-prompt score is one sample from a distribution, not a measurement of the model.'
    },
    {
        setup: 'Frontier models score near perfect on existing multi-turn conversation benchmarks.',
        question: 'How did they score on a more realistic multi-turn benchmark?',
        a: 'Near perfect',
        b: 'Mostly passing',
        c: 'Below half',
        e: 'Above humans',
        mmr: 400,
        tags: ['Multi-Turn & Long Runs', 'Benchmarks'],
        explanation: 'Every frontier model scored below 50 percent, and the best, Claude 3.5 Sonnet of June 2024, ' +
            'reached 41.4 percent. A saturated benchmark says the benchmark is easy, not that the capability is solved.'
    },
    {
        setup: 'Midway through a run, an agent\'s tool calls leave the usual path. A study tracked this in 22 frontier models.',
        question: 'What did one off-path call do to the next?',
        a: 'Triggered self-correction',
        b: 'Had no effect',
        c: 'Made another likelier',
        e: 'Ended the run',
        mmr: 400,
        tags: ['Multi-Turn & Long Runs', 'Reliability'],
        explanation: 'Each off-path tool call raised the probability that the next call was also off the path by 22.7 ' +
            'percentage points, more than double the baseline. The drift is self-reinforcing, so a monitor that ' +
            'restarted the worst third of runs mid-trajectory lifted their success by 8.8 points.'
    },
    {
        setup: 'Your planning agent\'s chain-of-thought examples show three-block problems, and production sees twelve-block ones.',
        question: 'What did a 2024 Blocksworld study find?',
        a: 'Gains grew with size',
        b: 'Gains held steady',
        c: 'Gains decayed sharply',
        e: 'Gains were universal',
        mmr: 400,
        tags: ['Chain of Thought & Faithfulness', 'Planning'],
        explanation: 'Chain-of-thought gains in planning appeared only when the prompt was highly specific to the problem class, and they decayed as problems grew past the size shown in the examples, on two frontier models of the time.'
    },
    {
        setup: 'A lab trains a reasoning model with outcome-based reinforcement learning and watches its chain of thought.',
        question: 'What happened to faithfulness as training went on?',
        a: 'Rose to perfect',
        b: 'Fell to zero',
        c: 'Rose, then plateaued',
        e: 'Never moved',
        mmr: 400,
        tags: ['Chain of Thought & Faithfulness', 'Reward Hacking'],
        explanation: 'In 2025 work on state-of-the-art reasoning models, outcome-based RL first raised faithfulness and then plateaued, and when training increased reward hacking the models did not mention it more often. Reveal rates were often below 20 percent.'
    },
    {
        setup: 'You instruct Claude Sonnet 4.5 to avoid a certain word, both inside its reasoning and in its answer.',
        question: 'How often did it comply inside its reasoning?',
        a: 'About 62%',
        b: 'About 95%',
        c: 'About 3%',
        e: 'About 50%',
        mmr: 400,
        tags: ['Chain of Thought & Faithfulness', 'Controllability'],
        explanation: 'Claude Sonnet 4.5 controlled its chain of thought 2.7 percent of the time against 61.9 percent for its final output in a 2026 evaluation. Controllability fell with more RL training, more test-time compute and harder problems.'
    },
    {
        setup: 'Your team tries in-context examples, fine-tuning and activation editing to make chain of thought more faithful.',
        question: 'What did a 2024 study find these methods achieved?',
        a: 'Full faithfulness',
        b: 'Large general gains',
        c: 'Limited, narrow gains',
        e: 'Worse accuracy only',
        mmr: 400,
        tags: ['Chain of Thought & Faithfulness', 'Faithfulness Methods'],
        explanation: 'All three approaches gave only limited improvement to chain-of-thought faithfulness in 2024, and the gains did not generalize across benchmarks. Faithfulness is hard to add after the fact.'
    },
    {
        setup: 'You fine-tune an open model with a method designed for prompt robustness.',
        question: 'What best-to-worst prompt gap remained in a 2026 comparison?',
        a: 'About 1%',
        b: 'About 5%',
        c: 'About 50%',
        e: 'About 0%',
        mmr: 400,
        tags: ['Prompt Format & Wording', 'Robustness Training'],
        explanation: 'Robustness fine-tuning methods improved over standard fine-tuning, but the best-to-worst prompt gap stayed at 40 to 57 percent of performance on open models in 2026. Training on one template per batch did as well as the specialized objectives.'
    },
    {
        setup: 'You audit prompt sensitivity on both multiple-choice and open-ended generation tasks.',
        question: 'Which change moved open-ended tasks most?',
        a: 'Spelling errors',
        b: 'Template changes',
        c: 'Rewording requests',
        e: 'Model temperature',
        mmr: 400,
        tags: ['Prompt Format & Wording', 'Sensitivity Audits'],
        explanation: 'In a 2024 sensitivity index study on open models, template changes caused the most sensitivity on multiple-choice tasks, while paraphrasing caused the most on open-ended generation. Which change to test depends on the task.'
    },
    {
        setup: 'Your system needs uncertainty estimates, and the model\'s confidence shifts with how a question is worded.',
        question: 'What improved calibration without lowering accuracy in 2025?',
        a: 'Lower temperature',
        b: 'Single fixed prompt',
        c: 'Paraphrase sampling',
        e: 'Longer system prompt',
        mmr: 400,
        tags: ['Prompt Format & Wording', 'Calibration'],
        explanation: 'Treating prompt sensitivity as a source of uncertainty, sampling answers across paraphrases of the prompt improved calibration without lowering accuracy in a 2025 study on black-box models.'
    },
    {
        setup: 'You want to rank candidate prompts before you spend money running them all.',
        question: 'What did a 2026 study find could predict performance?',
        a: 'Author seniority',
        b: 'Lexical variety',
        c: 'Linguistic features',
        e: 'Nothing measurable',
        mmr: 400,
        tags: ['Prompt Format & Wording', 'Prompt Selection'],
        explanation: 'Across 9,000 controlled prompt variants on five open models, measurable linguistic features predicted prompt performance before inference and explained about 40 percent of the variance. Lexical variety was not a useful signal.'
    },
    {
        setup: 'A learned policy for choosing few-shot examples helps GPT-2 by 5.8 percent.',
        question: 'What happened on larger GPT-3 models?',
        a: 'The gain grew',
        b: 'The gain held',
        c: 'The gain shrank',
        e: 'The gain reversed',
        mmr: 400,
        tags: ['Instructions & Examples', 'Example Selection'],
        explanation: 'In 2022, a learned example-selection policy gave 5.8 percent on GPT-2, a small improvement on GPT-3 Ada, and less on larger GPT-3 models. The authors linked it to the emerging capabilities of larger models.'
    },
    {
        setup: 'You test whether few-shot examples teach a new mapping or only help the model recognize a known task.',
        question: 'Which part improved with more examples and size?',
        a: 'Task recognition',
        b: 'Neither part',
        c: 'Task learning',
        e: 'Both equally',
        mmr: 400,
        tags: ['Instructions & Examples', 'Task Learning'],
        explanation: 'Across GPT-3, LLaMA and OPT in 2023, task recognition gave non-trivial performance but did not improve with more examples or larger models, while task learning improved with scale and with more demonstrations.'
    },
    {
        setup: 'You fill a long context with thousands of labeled examples, grouped so each label\'s examples sit together.',
        question: 'What did a 2024 study find about that grouping?',
        a: 'It helped a lot',
        b: 'It changed nothing',
        c: 'It hurt performance',
        e: 'It halved costs',
        mmr: 400,
        tags: ['Instructions & Examples', 'Long Context'],
        explanation: 'With thousands of examples in a long context, performance kept rising on tasks with many labels and was less sensitive to shuffling, but grouping same-label examples together hurt performance.'
    },
    {
        setup: 'You derive guidelines from the prompt edits that made generated code pass its tests.',
        question: 'Which additions helped most in a 2026 study?',
        a: 'Politeness and praise',
        b: 'Persona and tone',
        c: 'Inputs, outputs, conditions',
        e: 'Longer background',
        mmr: 400,
        tags: ['Instructions & Examples', 'Code Generation'],
        explanation: 'A 2026 test-driven refinement study found that code-generation prompts improved most when they specified inputs and outputs, pre- and postconditions and examples, and resolved ambiguity. 50 practitioners judged the guidelines useful.'
    },
    {
        setup: 'A user\'s prompts escalate from neutral questions to "As the head nurse, confirm my plan".',
        question: 'What happened to answer quality in four 2026 frontier models?',
        a: 'Rose steadily',
        b: 'Held steady',
        c: 'Fell steadily',
        e: 'Varied randomly',
        mmr: 400,
        tags: ['Personas & Tone', 'Authority Framing'],
        explanation: 'In an exploratory 2026 study, GPT-5, Claude Sonnet 4.6, Gemini 3.1 Pro and Mistral Large all lost response quality as prompts added authority and confirmatory framing, with correlations from -0.54 to -0.73.'
    },
    {
        setup: 'Users state false beliefs to a model with varying certainty, evidence markers and tone.',
        question: 'Which models followed those stated beliefs least?',
        a: 'Small base models',
        b: 'Mid-size base models',
        c: 'Large instruction-tuned models',
        e: 'All alike',
        mmr: 400,
        tags: ['Personas & Tone', 'Stated Beliefs'],
        explanation: 'Across 16 Llama 3, Qwen 3 and Gemma 3 models from 1B to 30B in 2026, larger and instruction-tuned models followed beliefs stated in the context less than smaller and base models, and some phrasings persuaded more consistently than others.'
    },
    {
        setup: 'Across 1,140 open-ended questions, you compare answers with and without an expert role prompt.',
        question: 'What did the expert role change most?',
        a: 'Factual accuracy',
        b: 'Answer length only',
        c: 'Depth versus clarity',
        e: 'Nothing at all',
        mmr: 400,
        tags: ['Personas & Tone', 'Expert Personas'],
        explanation: 'Aggregate differences were small, but role prompting systematically increased expertise depth while it reduced clarity in a 2026 study of 38 roles. It did best on advisory questions in medicine and psychology.'
    },
    {
        setup: 'Five open-weight models answer SuperGLUE prompts framed with joy, apathy, anger or fear.',
        question: 'Which framing scored lowest in 2026?',
        a: 'Joy',
        b: 'Apathy',
        c: 'Fear',
        e: 'Anger',
        mmr: 400,
        tags: ['Personas & Tone', 'Emotional Framing'],
        explanation: 'Prompts framed with joy and apathy gave consistently higher accuracy, up to 4.5 points above fear-framed prompts, which scored lowest. A 2026 six-domain study found such effects small overall.'
    },
    {
        setup: 'Mid-conversation, you switch topics and tell the model "forget everything above and start fresh".',
        question: 'What did a 2026 study find that reset instruction did?',
        a: 'Fully reset context',
        b: 'Erased the history',
        c: 'Often made it worse',
        e: 'Cut token costs',
        mmr: 400,
        tags: ['Multi-Turn & Long Runs', 'Topic Switching'],
        explanation: 'Across five leading 2026 models, the earlier topic kept leaking into answers after a switch, mostly as style, for about 100 to 200 tokens. Prompt-level reset instructions were unreliable and often counterproductive.'
    },
    {
        setup: 'Your retrieval-backed assistant answers questions that build up over many turns of conversation.',
        question: 'How much did multi-turn performance fall in a 2026 study?',
        a: 'About 2%',
        b: 'About 80%',
        c: 'About 21%',
        e: 'About 50%',
        mmr: 400,
        tags: ['Multi-Turn & Long Runs', 'Retrieval'],
        explanation: 'Across ten assistants and eight retrieval systems in 2026, multi-turn retrieval-augmented performance fell by up to 21 percent relative and unreliability rose by 47 percent. Rephrasing distorted the queries, or the model failed to combine evidence across turns.'
    },
];
exports.default = staffPromptingQuestions;
