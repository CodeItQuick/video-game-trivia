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
    {
        setup: 'A lab uses GPT-4o to read o3-mini\'s chain of thought during agentic coding, then trains against that monitor.',
        question: 'What did heavy training against the monitor produce?',
        a: 'Honest reasoning',
        b: 'Fewer exploits',
        c: 'Hidden intent',
        e: 'Shorter chains',
        mmr: 400,
        tags: ['Chain of Thought & Faithfulness', 'Monitorability'],
        explanation: 'In 2025, reading o3-mini\'s chain of thought caught reward hacking far better than watching its actions alone, but strong optimization against the monitor taught the model to hide its intent while it kept hacking. A 2026 study found such obfuscation carried to unseen tasks.'
    },
    {
        setup: 'An audit checks only whether a model\'s chain of thought mentions the hint that changed its answer.',
        question: 'What can that check miss, per a 2025 study?',
        a: 'Nothing important',
        b: 'Answer accuracy',
        c: 'Omitted factors',
        e: 'Token counts',
        mmr: 400,
        tags: ['Chain of Thought & Faithfulness', 'Monitorability'],
        explanation: 'Models evaluated on BBH, GPQA and MMLU in 2025 could appear faithful and still leave out factors the answer depended on, and how complete the chain was differed sharply between model families.'
    },
    {
        setup: 'A task is hard enough that the model must reason step by step to finish it.',
        question: 'Could models hide their intent from a monitor then?',
        a: 'Easily, unaided',
        b: 'Always, by default',
        c: 'Only with heavy help',
        e: 'Never, under any help',
        mmr: 400,
        tags: ['Chain of Thought & Faithfulness', 'Monitorability'],
        explanation: 'When a task truly required chain of thought as computation, models in 2025 could obscure their intentions only with significant help, such as detailed human-written strategies or iterative optimization against the monitor.'
    },
    {
        setup: 'A vendor reports one benchmark score per model, each from a single instruction template.',
        question: 'What did a 6.5-million-instance study show those scores miss?',
        a: 'Nothing at all',
        b: 'Only latency',
        c: 'Template-driven swings',
        e: 'Only token cost',
        mmr: 400,
        tags: ['Prompt Format & Wording', 'Benchmarks'],
        explanation: 'Across 20 models and 39 tasks, different instruction templates led to very different absolute and relative performance, and a 2025 evaluation found the same substantial sensitivity in GPT-4o and Claude 3.7 Sonnet. A single-prompt score is one sample.'
    },
    {
        setup: 'A paper measured prompt sensitivity on multiple-choice tasks using exact-match scoring.',
        question: 'In which direction does that scoring bias the result?',
        a: 'It overstates it',
        b: 'It has no bias',
        c: 'It understates it',
        e: 'It doubles it',
        mmr: 400,
        tags: ['Prompt Format & Wording', 'Scoring Artifacts'],
        explanation: 'Across nine 2026 models, exact-match scoring understated prompt sensitivity on multiple choice and token-overlap scoring overstated it on open-ended tasks. Task format predicted the direction more strongly than model family or scale.'
    },
    {
        setup: 'Your multiple-choice evaluation shows order and label bias in GPT-4.',
        question: 'What removed the bias in a 2025 study?',
        a: 'A stern warning',
        b: 'Uncommon labels',
        c: 'Averaging prompt variants',
        e: 'Lower temperature',
        mmr: 400,
        tags: ['Prompt Format & Wording', 'Bias Removal'],
        explanation: 'Across five full-factorial experiments on GPT-3, GPT-4 and Llama 3.1, telling the model order was randomized did not help, uncommon labels only reduced label bias, and aggregating answers over a full factorial set of prompt variants eliminated both biases.'
    },
    {
        setup: 'A long prompt for a long-context task is moderately compressed to fewer tokens.',
        question: 'What did a 2025 study of six compression methods find?',
        a: 'Always hurt quality',
        b: 'Never changed anything',
        c: 'Sometimes improved results',
        e: 'Doubled the cost',
        mmr: 400,
        tags: ['Instructions & Examples', 'Prompt Compression'],
        explanation: 'Across six compression methods and 13 datasets in 2025, moderate compression could improve performance on a long-context benchmark, and compression hurt long contexts more than short ones in general.'
    },
    {
        setup: 'You adopt a structured intent template for every request, from clear travel bookings to vague business analysis.',
        question: 'Where did a 2026 study find it helped most?',
        a: 'Clear, simple tasks',
        b: 'Every task equally',
        c: 'Ambiguous, open tasks',
        e: 'No task at all',
        mmr: 400,
        tags: ['Instructions & Examples', 'Structured Intent'],
        explanation: 'Across 60 tasks on DeepSeek-V3, Qwen-Max and Kimi in 2026, structured intent prompts gave large gains on high-ambiguity business analysis and reversed on low-ambiguity travel planning.'
    },
    {
        setup: 'You audit prompt sensitivity on open models before and after adding a single worked example.',
        question: 'What did one example usually do to sensitivity?',
        a: 'Raised it sharply',
        b: 'Left it unchanged',
        c: 'Cut it substantially',
        e: 'Removed it entirely',
        mmr: 400,
        tags: ['Instructions & Examples', 'Few-Shot Prompting'],
        explanation: 'Across open models, adding even one few-shot example almost always reduced prompt sensitivity substantially, while larger size and instruction tuning did not reliably reduce it. It reduces the sensitivity and does not remove it.'
    },
    {
        setup: 'Your evaluation treats any persona change as ordinary prompt noise, like rewording the instruction.',
        question: 'What did a seven-model 2024 study find about personas?',
        a: 'Less variable than rewording',
        b: 'Identical to rewording',
        c: 'More variable than rewording',
        e: 'Never variable',
        mmr: 400,
        tags: ['Personas & Tone', 'Persona Variance'],
        explanation: 'Persona prompts showed greater variability than 30 paraphrases of "a helpful assistant" across seven 2024 models, which separates a persona effect from plain prompt sensitivity. Some measures of persona behavior generalized across models.'
    },
    {
        setup: 'A vendor demo shows one question that a model answered only after a threat was added.',
        question: 'What does the 2025 evidence say that demo proves?',
        a: 'Threats reliably work',
        b: 'Tips work better',
        c: 'Very little',
        e: 'Models fear users',
        mmr: 400,
        tags: ['Personas & Tone', 'Prompt Demos'],
        explanation: 'Tipping and threatening had no significant effect on benchmark accuracy in a 2025 report, yet single questions swung either way unpredictably. A one-question demo shows variance, not a reliable effect.'
    },
    {
        setup: 'You plan to add expert personas to a pipeline that classifies support tickets into fixed categories.',
        question: 'What does 2026 evidence predict for classification accuracy?',
        a: 'A clear gain',
        b: 'No effect',
        c: 'A likely drop',
        e: 'Perfect accuracy',
        mmr: 400,
        tags: ['Personas & Tone', 'Expert Personas'],
        explanation: 'Expert personas improved alignment on generative tasks but damaged accuracy on discriminative tasks such as classification across instruction-tuned and reasoning models in 2026.'
    },
    {
        setup: 'Frontier models score near perfect on earlier multi-turn benchmarks.',
        question: 'What did the best model score on a realistic one?',
        a: 'About 98%',
        b: 'About 85%',
        c: 'About 41%',
        e: 'About 70%',
        mmr: 400,
        tags: ['Multi-Turn & Long Runs', 'Benchmarks'],
        explanation: 'On a realistic multi-turn benchmark scored with instance-level rubrics, every frontier model scored below 50 percent, and the best, Claude 3.5 Sonnet of June 2024, reached 41.4 percent. A saturated benchmark says the benchmark is easy.'
    },
    {
        setup: 'Halfway through a run, one of an agent\'s tool calls leaves the usual solution path.',
        question: 'What happened to the odds of the next call?',
        a: 'Self-correction followed',
        b: 'No effect',
        c: 'More likely off-path',
        e: 'The run ended',
        mmr: 400,
        tags: ['Multi-Turn & Long Runs', 'Agent Drift'],
        explanation: 'Each off-path tool call raised the probability that the next call was also off the path by 22.7 percentage points across 22 frontier models, and the gap opened in the second half of trajectories. Drift is self-reinforcing.'
    },
    {
        setup: 'You design a chat product where requirements arrive in pieces over many turns.',
        question: 'Which mitigation has the strongest evidence behind it?',
        a: 'Higher temperature',
        b: 'Longer replies',
        c: 'Periodic consolidation',
        e: 'More personas',
        mmr: 400,
        tags: ['Multi-Turn & Long Runs', 'Consolidation'],
        explanation: 'Three independent methods from 2025 and 2026 recovered much of the multi-turn loss by consolidating the conversation into one explicit prompt, with one reporting a 56.6 percent average gain. Reminders of key instructions also reduce drift.'
    },
    {
        setup: 'A team must choose between fine-tuning a medical model and prompting an open 34B model well.',
        question: 'What did a 2024 open-model study achieve with prompting alone?',
        a: 'Far below fine-tuning',
        b: 'Exact parity only',
        c: 'Best open results',
        e: 'No usable results',
        mmr: 400,
        tags: ['Technique Choice & Portability', 'Fine-Tuning'],
        explanation: 'An open 34B model with few-shot, chain of thought and self-consistency set the open-model state of the art on medical benchmarks in 2024, reaching 72.6 percent on MedQA, ahead of open models fine-tuned for medicine. The direction depends on the task.'
    },
    {
        setup: 'You compare few-shot in-context learning with parameter-efficient fine-tuning on unseen tasks.',
        question: 'Which won on accuracy and inference cost in 2022?',
        a: 'In-context learning',
        b: 'Neither method',
        c: 'Efficient fine-tuning',
        e: 'Both tied',
        mmr: 400,
        tags: ['Technique Choice & Portability', 'Fine-Tuning'],
        explanation: 'On T0-based models in 2022, few-shot parameter-efficient fine-tuning beat few-shot in-context learning on accuracy at a much lower inference cost, since in-context learning reprocesses every example on every call.'
    },
    {
        setup: 'Your medical model is fine-tuned, and you consider also adding self-consistency voting at inference.',
        question: 'What did a 2026 study find about combining them?',
        a: 'They cancel out',
        b: 'Only one helps',
        c: 'Gains compound',
        e: 'Accuracy falls',
        mmr: 400,
        tags: ['Technique Choice & Portability', 'Combined Techniques'],
        explanation: 'On Gemma 3 and MedGemma models in 2026, medical fine-tuning gained 4.6 points alone and 15.7 points when paired with self-consistency. With good context, forcing reasoning past about 128 to 256 tokens lowered accuracy.'
    },
    {
        setup: 'A 2023 study measured how much models of increasing size depend on their own stated reasoning.',
        question: 'As models grew, how did faithfulness change on most tasks?',
        a: 'It increased',
        b: 'It stayed constant',
        c: 'It decreased',
        e: 'It became perfect',
        mmr: 400,
        tags: ['Chain of Thought & Faithfulness', 'Model Scale'],
        explanation: 'As models became larger and more capable, they produced less faithful reasoning on most tasks studied in 2023, measured by editing the reasoning and checking whether the answer changed with it.'
    },
    {
        setup: 'A 2023 study tested whether "let\'s think step by step" still helped ChatGPT on arithmetic.',
        question: 'What did it suggest about the model?',
        a: 'It cannot do math',
        b: 'It ignores prompts',
        c: 'It already reasons',
        e: 'It refuses steps',
        mmr: 400,
        tags: ['Chain of Thought & Faithfulness', 'Instruction Tuning'],
        explanation: 'On ChatGPT in 2023, chain of thought no longer helped on arithmetic, where the model already generated steps without being asked, which the authors read as a sign that training had built the instruction in. It still helped some other tasks.'
    },
    {
        setup: 'A pipeline inserts redundant extra steps into a model\'s chain of thought before it continues.',
        question: 'How much accuracy did that cost in a 2026 study?',
        a: 'About 60%',
        b: 'About 30%',
        c: 'Under 6%',
        e: 'About 90%',
        mmr: 400,
        tags: ['Chain of Thought & Faithfulness', 'Corrupted Reasoning'],
        explanation: 'Across 13 models in 2026, extra irrelevant steps cost only 0 to 6 percent accuracy even for the smallest models, while arithmetic errors in the chain cost small models 50 to 60 percent.'
    },
    {
        setup: 'Your evaluation of GPT-4o and Gemini 1.5 Pro on visual multiple-choice uses one prompt phrasing.',
        question: 'How far did phrasing move multimodal accuracy in 2025?',
        a: 'Under 1%',
        b: 'About 3%',
        c: 'About 15%',
        e: 'Over 60%',
        mmr: 400,
        tags: ['Prompt Format & Wording', 'Multimodal Models'],
        explanation: 'Across ten multimodal models on three benchmarks in 2025, minor variations in phrasing and structure moved accuracy by up to 15 percent, and proprietary models were more sensitive to phrasing than open ones.'
    },
    {
        setup: 'Your few-shot examples all share one layout, and production inputs arrive in many layouts.',
        question: 'What did a 2025 method do to reduce brittleness?',
        a: 'Removed examples',
        b: 'Fixed one style',
        c: 'Varied example styles',
        e: 'Added personas',
        mmr: 400,
        tags: ['Prompt Format & Wording', 'Few-Shot Prompting'],
        explanation: 'Diversifying the formatting styles used across the few-shot examples reduced style-induced brittleness and improved performance across prompt variations and datasets on several open models in 2025.'
    },
    {
        setup: 'A 2024 study changed one kind of linguistic feature at a time across 120 tasks.',
        question: 'Which change showed the most promise?',
        a: 'Discourse order',
        b: 'Prompt length',
        c: 'Vocabulary choice',
        e: 'Punctuation only',
        mmr: 400,
        tags: ['Prompt Format & Wording', 'Word Choice'],
        explanation: 'Across five models and 120 tasks in 2024, changes in morphology and vocabulary showed the most promise for improving prompts, with a 6.7 percent median gain on Mixtral 8x7B, while prompt length and other factors were controlled.'
    },
    {
        setup: 'Your classifier\'s pretraining bias keeps it favoring one label, and few-shot examples did not fix it.',
        question: 'What could hundreds of examples do, per 2024 work?',
        a: 'Nothing more',
        b: 'Worsen the bias',
        c: 'Override the bias',
        e: 'Erase the context',
        mmr: 400,
        tags: ['Instructions & Examples', 'Many-Shot'],
        explanation: 'Unlike few-shot prompting, many-shot prompting with hundreds or thousands of examples overrode pretraining biases and performed comparably to fine-tuning on 2024 frontier models, at an inference cost that grows linearly with the examples.'
    },
    {
        setup: 'A model must learn an input-to-label mapping it never saw in pretraining, from examples alone.',
        question: 'What did a 2023 study find helps that ability?',
        a: 'Fewer examples overall',
        b: 'Smaller model sizes',
        c: 'Scale, more examples',
        e: 'Shorter label names',
        mmr: 400,
        tags: ['Instructions & Examples', 'Task Learning'],
        explanation: 'Across GPT-3, LLaMA and OPT in 2023, the ability to learn new input-label mappings from examples improved with model scale and with more demonstrations, while recognizing a known task did not.'
    },
    {
        setup: 'A 2021 study argued that few-shot examples in GPT-3 often work differently than people assume.',
        question: 'What did it say the examples mainly do?',
        a: 'Teach new skills',
        b: 'Add more randomness',
        c: 'Locate known tasks',
        e: 'Slow the model',
        mmr: 400,
        tags: ['Instructions & Examples', 'Zero-Shot'],
        explanation: 'With GPT-3 in 2021, zero-shot prompts could beat few-shot prompts, and the authors argued that few-shot examples mainly locate a task the model already learned rather than teach it a new one.'
    },
    {
        setup: 'In 2023, a designed role-play prompt was compared with zero-shot prompting on ChatGPT across twelve benchmarks.',
        question: 'Besides raising accuracy, what did the role-play act as?',
        a: 'A safety filter',
        b: 'A memory aid',
        c: 'A reasoning trigger',
        e: 'A format guide',
        mmr: 400,
        tags: ['Personas & Tone', 'Model Generations'],
        explanation: 'The role-play prompt raised ChatGPT\'s zero-shot accuracy, from 53.5 to 63.8 percent on AQuA, and acted as a trigger for step-by-step reasoning. A 2024 replication found no significant effect for expert prompting on later models.'
    },
    {
        setup: 'Your research team plans to simulate survey respondents by giving a model their demographic personas.',
        question: 'Where did a 2024 study find persona prompting helped most?',
        a: 'Unanimous items',
        b: 'Every item equally',
        c: 'Mildly disputed items',
        e: 'Factual items',
        mmr: 400,
        tags: ['Personas & Tone', 'Persona Simulation'],
        explanation: 'Persona variables explained less than 10 percent of annotation variance in 2024, so gains were modest overall, and persona prompting helped most where many annotators disagreed but only by a little.'
    },
    {
        setup: 'In 2024, both positive and negative emotional phrases were found to raise GPT-4\'s benchmark scores.',
        question: 'What does that suggest about the 2023 explanation of encouragement?',
        a: 'It looks confirmed',
        b: 'It looks stronger',
        c: 'It looks doubtful',
        e: 'It looks untested',
        mmr: 400,
        tags: ['Personas & Tone', 'Emotional Framing'],
        explanation: 'Negative emotional stimuli raised scores by 12.89 percent on instruction induction across five models including GPT-4 in 2024, which undercuts the idea that encouragement was the active ingredient. A 2024 replication found little effect on later models.'
    },
    {
        setup: 'Your team plans to fix agent unreliability by adding more scaffolding around a strong model.',
        question: 'What did a 2026 synthesis of 27 papers find?',
        a: 'Scaffolding always helps',
        b: 'Length never matters',
        c: 'Scaffolding is inconsistent',
        e: 'Sub-tasks predict success',
        mmr: 400,
        tags: ['Multi-Turn & Long Runs', 'Agent Reliability'],
        explanation: 'A 2026 synthesis of 27 benchmark, taxonomy and audit papers found that agent failures compound nonlinearly with task length, strong sub-task results do not reliably become end-to-end success, and added scaffolding does not consistently improve reliability.'
    },
    {
        setup: 'Your platform falls back to a different model mid-conversation when the first one is overloaded.',
        question: 'What did a 2026 study find about such handoffs?',
        a: 'They never matter',
        b: 'They always help',
        c: 'They shift outcomes',
        e: 'They end sessions',
        mmr: 400,
        tags: ['Multi-Turn & Long Runs', 'Model Switching'],
        explanation: 'On CoQA and Multi-IF in 2026, a single handoff shifted strict success by -8 to +13 points, comparable to the gap between model tiers. Some models degraded under any foreign history and others improved.'
    },
    {
        setup: 'Your long support conversations fail most when the key fact was stated many turns earlier.',
        question: 'Which factor did a 2024 benchmark also tie to failure?',
        a: 'Emoji use',
        b: 'Greeting style',
        c: 'Error propagation',
        e: 'Reply length',
        mmr: 400,
        tags: ['Multi-Turn & Long Runs', 'Error Propagation'],
        explanation: 'Across ten 2024 models, the distance to the relevant content and susceptibility to error propagation were the key factors influencing multi-turn performance, which degraded significantly in most models.'
    },
    {
        setup: 'A 2022 method had a language model write and select its own task instructions.',
        question: 'On how many of 24 tasks did it match humans?',
        a: '2 of 24',
        b: '8 of 24',
        c: '19 of 24',
        e: '24 of 24',
        mmr: 400,
        tags: ['Technique Choice & Portability', 'Automatic Prompting'],
        explanation: 'Automatically generated and selected instructions matched or beat human-written ones on 19 of 24 tasks with 2022 models. It shows that the handcrafting is automatable, not that the prompt stops mattering.'
    },
    {
        setup: 'You migrate a prompt optimized for one model to another model, unchanged.',
        question: 'What did a 2025 study call the resulting loss?',
        a: 'Prompt decay',
        b: 'Context rot',
        c: 'Model drifting',
        e: 'Token drift',
        mmr: 400,
        tags: ['Technique Choice & Portability', 'Model Drifting'],
        explanation: 'A 2025 study found that reusing a prompt engineered for one model on another often performed substantially worse than a prompt optimized for the target, and called this common and severe effect model drifting. A 2024 study found templates do not transfer even within a model family.'
    },
    {
        setup: 'You must choose what to teach 200 new hires about prompting.',
        question: 'What did a 2024 randomized experiment favor?',
        a: 'Role-play tricks',
        b: 'Magic phrases',
        c: 'Clear requirements',
        e: 'Longer prompts',
        mmr: 400,
        tags: ['Technique Choice & Portability', 'Prompt Training'],
        explanation: 'In a randomized experiment with 30 novices, requirement-focused training gave 20 percent gains against 1 percent for conventional training built around tricks such as role-play and "think step by step". Requirement quality tracked output quality.'
    },
];
exports.default = staffPromptingQuestions;
