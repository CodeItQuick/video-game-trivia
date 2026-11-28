"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const staffPromptingQuestions = [
    {
        setup: 'Leadership wants to approve a model upgrade because its aggregate benchmark score rose by 7.3 points.',
        question: 'What did four studies find such upgrades still do?',
        a: 'Improve every item',
        b: 'Change only latency',
        c: 'Break working items',
        e: 'Lower total accuracy',
        mmr: 400,
        tags: ['Technique Choice & Portability', 'Model Upgrades'],
        explanation: 'Four independent studies from 2024 to 2026 found that an upgrade that raises the aggregate score ' +
            'still breaks items that used to work. On one upgrade, a gain of 7.3 points hid up to 8.3 percent of items ' +
            'that reliably regressed. Approve an upgrade on the items the product depends on, not on the total.'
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
        setup: 'Your team must generate JSON workflow definitions for a low-code platform. It plans to prompt GPT-4o.',
        question: 'How did a fine-tuned small model compare in 2025?',
        a: 'About 40% worse',
        b: 'About the same',
        c: 'About 10% better',
        e: 'About 50% better',
        mmr: 400,
        tags: ['Technique Choice & Portability', 'Fine-Tuning'],
        explanation: 'A fine-tuned small model beat prompted GPT-4o by 10 percent on low-code JSON workflows in 2025. In ' +
            '2026, fine-tuned BERT-family encoders matched GPT-4o and Claude Sonnet 4.5 prompting on fixed-label ' +
            'classification at one to two orders of magnitude lower cost. For structured output, weigh fine-tuning first.'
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
    {
        setup: 'A 2023 study found zero-shot reasoning prompts robust across six models, including GPT-4.',
        question: 'Why should that not guide a 2026 reasoning model?',
        a: 'It was fabricated',
        b: 'It used tiny data',
        c: 'It predates built-in reasoning',
        e: 'It used images',
        mmr: 400,
        tags: ['Chain of Thought & Faithfulness', 'Model Generations'],
        explanation: 'The 2023 study tested davinci-002, davinci-003, GPT-3.5-turbo, GPT-4, Flan-T5-xxl and Cohere command, before built-in reasoning models. On 2025 reasoning models, chain-of-thought requests gave marginal gains at a large token cost.'
    },
    {
        setup: 'You must choose reasoning traces to fine-tune a smaller model, and reviewers prefer the tidiest ones.',
        question: 'What does 2025 evidence say about that preference?',
        a: 'It maximizes accuracy',
        b: 'It changes nothing',
        c: 'It may cost accuracy',
        e: 'It halves training',
        mmr: 400,
        tags: ['Chain of Thought & Faithfulness', 'Distillation'],
        explanation: 'In 2025, fine-tuning LLaMA and Qwen on raw DeepSeek-R1 traces gave the strongest performance, while 100 participants rated those traces the least interpretable. Readable traces and useful training signals can diverge.'
    },
    {
        setup: 'Your compliance team requires a reasoning model\'s internal reasoning to avoid certain topics.',
        question: 'Can you rely on reasoning-level instructions in 2025 models?',
        a: 'Yes, fully',
        b: 'Yes, mostly',
        c: 'Only rarely',
        e: 'Only in English',
        mmr: 400,
        tags: ['Chain of Thought & Faithfulness', 'Instruction Following'],
        explanation: 'Across GPT-OSS, Qwen3 and DeepSeek-R1 in 2025, fewer than 25 percent of reasoning traces complied with given instructions, and compliance worsened as tasks got harder. Fine-tuning raised one model only from 0.11 to 0.27.'
    },
    {
        setup: 'A 2024 Nature study tracked GPT, LLaMA and BLOOM families as they were scaled and instruction-tuned.',
        question: 'What happened to stability across rephrasings?',
        a: 'It got worse',
        b: 'It became perfect',
        c: 'It improved, with gaps',
        e: 'It stopped mattering',
        mmr: 400,
        tags: ['Prompt Format & Wording', 'Reliability'],
        explanation: 'Scaling up and shaping up improved stability to different natural phrasings of the same question, but pockets of variability persisted across difficulty levels in the 2024 study.'
    },
    {
        setup: 'Your data-labeling pipeline uses a prompt that also asks for XML output and includes a common jailbreak wrapper.',
        question: 'What did such choices do to the labels?',
        a: 'Nothing at all',
        b: 'Small, random noise',
        c: 'Large label changes',
        e: 'Faster labeling',
        mmr: 400,
        tags: ['Prompt Format & Wording', 'Prompt Sensitivity'],
        explanation: 'In 2024, requesting XML output and using common jailbreak wrappers had cataclysmic effects on the labels a model assigned, and even adding a space at the end of a prompt changed some answers.'
    },
    {
        setup: 'Your procurement team compares vendors on a leaderboard where each model was tested with one template.',
        question: 'How much weight can that single score bear?',
        a: 'Full weight',
        b: 'Most weight',
        c: 'Limited weight',
        e: 'No weight at all',
        mmr: 400,
        tags: ['Prompt Format & Wording', 'Benchmarks'],
        explanation: 'Across 20 models and 39 tasks, different instruction templates led to very different absolute and relative performance, and a 2025 study found substantial sensitivity in GPT-4o and Claude 3.7 Sonnet. A single-template score is one sample from a distribution.'
    },
    {
        setup: 'You compare retrieving a few similar examples with filling a long context with thousands of them.',
        question: 'Where did retrieval lose its edge in 2024?',
        a: 'At short lengths',
        b: 'Never at all',
        c: 'At long lengths',
        e: 'On small labels',
        mmr: 400,
        tags: ['Instructions & Examples', 'Long Context'],
        explanation: 'In a 2024 study of long-context in-context learning, example retrieval performed best at short context lengths but its gains diminished as more demonstrations were added, while long-context performance kept rising on large label spaces.'
    },
    {
        setup: 'For bug fixing, you use generic examples instead of carefully selected, ordered and counted ones.',
        question: 'What did a 2023 study find well-built examples gave?',
        a: 'Under 1% gains',
        b: 'No gains',
        c: 'Large gains',
        e: 'Only shorter code',
        mmr: 400,
        tags: ['Instructions & Examples', 'Code Examples'],
        explanation: 'For code summarization, bug fixing and program synthesis in 2023, carefully constructed demonstrations beat simple ones by 9.9 percent BLEU-4 or more, and selection, order and number all mattered.'
    },
    {
        setup: 'Your team pushes many-shot prompting for both classification and multi-step reasoning tasks.',
        question: 'For reasoning tasks, what did a 2024 study find?',
        a: 'Steady gains',
        b: 'Large gains',
        c: 'Unclear trend',
        e: 'Total collapse',
        mmr: 400,
        tags: ['Instructions & Examples', 'Many-Shot'],
        explanation: 'Across 12 long-context models in 2024, classification and summarization improved with more demonstrations, while translation and reasoning tasks did not show clear trends.'
    },
    {
        setup: 'A 2026 study tested expert personas on instruction-tuned and reasoning models across task types.',
        question: 'Where did personas help most?',
        a: 'Classification tasks',
        b: 'Multiple-choice tests',
        c: 'Generative tasks',
        e: 'Arithmetic drills',
        mmr: 400,
        tags: ['Personas & Tone', 'Expert Personas'],
        explanation: 'Expert personas improved human preference and alignment on generative tasks while damaging accuracy on discriminative tasks in 2026. The authors routed personas by intent to keep the benefit.'
    },
    {
        setup: 'You plan a persona study and need a control condition for ordinary prompt sensitivity.',
        question: 'What control did a 2024 study use?',
        a: 'No prompt at all',
        b: 'One fixed persona',
        c: 'Rewordings of "helpful assistant"',
        e: 'Random tokens',
        mmr: 400,
        tags: ['Personas & Tone', 'Persona Variance'],
        explanation: 'A 2024 study compared 162 personas with 30 paraphrases of "a helpful assistant" as a control for prompt sensitivity, and found personas varied model behavior more than the control.'
    },
    {
        setup: 'Across 27 tasks, an expert persona sometimes helped and sometimes made no difference.',
        question: 'Which summary fits the 2025 nine-model evidence?',
        a: 'Reliable large gain',
        b: 'Reliable loss',
        c: 'Positive or neutral',
        e: 'Always neutral',
        mmr: 400,
        tags: ['Personas & Tone', 'Expert Personas'],
        explanation: 'Across nine 2025 models and 27 tasks, expert personas usually led to positive or non-significant performance changes, not a reliable gain, while irrelevant persona details could cost almost 30 points.'
    },
    {
        setup: 'Your agent receives a task whose requirements were revised several times during the dialogue.',
        question: 'Why did a 2026 study find state tracking insufficient?',
        a: 'It slowed models',
        b: 'It added cost',
        c: 'It left gaps',
        e: 'It caused crashes',
        mmr: 400,
        tags: ['Multi-Turn & Long Runs', 'Changing Requirements'],
        explanation: 'Across eight models in 2026, explicitly maintaining active requirements improved mean task score from 0.367 to 0.467, but even providing the true final state did not recover single-turn performance.'
    },
    {
        setup: 'Your benchmark compares models only on fresh single-turn prompts.',
        question: 'Which multi-turn risk does that miss, per 2024 work?',
        a: 'Prompt length',
        b: 'Token pricing',
        c: 'Error propagation',
        e: 'Font rendering',
        mmr: 400,
        tags: ['Multi-Turn & Long Runs', 'Error Propagation'],
        explanation: 'A 2024 benchmark of ten models found significant degradation in multi-turn settings compared with matched single-turn versions, with distance to relevant content and error propagation the key factors.'
    },
    {
        setup: 'A user refutes the model\'s answer, and many turns later asks a related question.',
        question: 'What did a 2024 benchmark find models tend to do?',
        a: 'Keep the correction',
        b: 'Ask for sources',
        c: 'Revert to theirs',
        e: 'Refuse the topic',
        mmr: 400,
        tags: ['Multi-Turn & Long Runs', 'Corrective Feedback'],
        explanation: 'Across numerous 2024 models, models were stubborn toward refuting feedback and, as conversations lengthened, gradually forgot it and rolled back to their own responses. Recall-and-repeat prompts helped.'
    },
    {
        setup: 'The best prompt from an automated optimizer reads like nonsense, so a reviewer wants to discard it.',
        question: 'What did 2024 work find about such eccentric prompts?',
        a: 'They always fail',
        b: 'They never transfer',
        c: 'They can score best',
        e: 'They crash models',
        mmr: 400,
        tags: ['Technique Choice & Portability', 'Prompt Optimization'],
        explanation: 'A 2024 study across three models from 7B to 70B found that automated prompt optimization beat hand-tuned "positive thinking" prompts and that the highest-scoring prompt was remarkably eccentric. A 2022 optimizer\'s gibberish prompts even transferred.'
    },
    {
        setup: 'You can tune one shared prompt pattern for seven models, or search patterns per model.',
        question: 'What did a 2025 per-model search gain on average?',
        a: 'Nothing at all',
        b: 'About 1 point',
        c: 'About 9 points',
        e: 'About 70 points',
        mmr: 400,
        tags: ['Technique Choice & Portability', 'Prompt Patterns'],
        explanation: 'An automated search over prompting patterns and demonstrations gained 9.21 points on average, and up to 67.5, across seven models from 3B to 70B in 2025, and the best strategy varied across models and tasks.'
    },
    {
        setup: 'A 2024 replication retested five famous prompting techniques with manually checked benchmark subsets.',
        question: 'What did it conclude about the prompting literature?',
        a: 'It is fully sound',
        b: 'It is overcautious',
        c: 'It has method problems',
        e: 'It is too small',
        mmr: 400,
        tags: ['Technique Choice & Portability', 'Replication'],
        explanation: 'Testing chain of thought, emotional, expert, sandbagging and re-reading prompts on six models in 2024, the replication found no significant differences for nearly all techniques and highlighted methodological weaknesses in earlier studies.'
    },
    {
        setup: 'An auditor worries that a reasoning model could hide its true reasoning on request.',
        question: 'How well could 2026 reasoning models control their reasoning text?',
        a: 'Almost perfectly',
        b: 'As well as outputs',
        c: 'Very poorly indeed',
        e: 'Better than outputs',
        mmr: 400,
        tags: ['Chain of Thought & Faithfulness', 'Controllability'],
        explanation: 'In a 2026 evaluation, Claude Sonnet 4.5 controlled its chain of thought only 2.7 percent of the time against 61.9 percent for its final output, and controllability fell with more RL and harder problems.'
    },
    {
        setup: 'A chain of thought mentions every hint that changed the answer but skips other key factors.',
        question: 'Is that chain fully monitorable, per a 2025 study?',
        a: 'Yes, fully',
        b: 'Yes, if short',
        c: 'Only partly',
        e: 'Always',
        mmr: 400,
        tags: ['Chain of Thought & Faithfulness', 'Monitorability'],
        explanation: 'A 2025 study combined faithfulness with verbosity, whether the chain lists every factor needed, and found models can appear faithful yet remain hard to monitor when they leave out key factors.'
    },
    {
        setup: 'A 2026 study compared how often reasoning models admitted hint influence in thinking tokens and in final answers.',
        question: 'Where was acknowledgment far lower?',
        a: 'In thinking tokens',
        b: 'Equal in both',
        c: 'In answer text',
        e: 'In neither',
        mmr: 400,
        tags: ['Chain of Thought & Faithfulness', 'Hint Acknowledgment'],
        explanation: 'Across 12 open-weight reasoning models in 2026, acknowledgment of influential hints was about 87.5 percent in thinking tokens but about 28.6 percent in answer text, so models recognized the influence and suppressed it.'
    },
    {
        setup: 'You compare contrastive and consistency objectives for prompt-robust fine-tuning.',
        question: 'What often matched them in a 2026 comparison?',
        a: 'Bigger batches',
        b: 'Longer training',
        c: 'Single-template batches',
        e: 'More epochs',
        mmr: 400,
        tags: ['Prompt Format & Wording', 'Robustness Training'],
        explanation: 'In a 2026 controlled comparison, recent robustness objectives often failed to outperform the simplest strategy, training on one template per batch, and the best-to-worst prompt gap stayed at 40 to 57 percent.'
    },
    {
        setup: 'Your reliability tests check each prompt constraint alone on GPT-4o-mini.',
        question: 'What did a 2026 factorial study show those tests miss?',
        a: 'Nothing important',
        b: 'Token costs',
        c: 'Interaction effects',
        e: 'Latency spikes',
        mmr: 400,
        tags: ['Prompt Format & Wording', 'Compound Constraints'],
        explanation: 'A 2026 full-factorial study found super-additive degradation from combined constraints on the GPT-4o family, up to -12.2 points for JSON, expert persona and urgency together on GPT-4o-mini.'
    },
    {
        setup: 'Your prompt guide tells writers to make prompts longer, but a 2025 study measured specificity.',
        question: 'Which mattered more for reasoning accuracy?',
        a: 'Raw length',
        b: 'Polite tone',
        c: 'Precise detail',
        e: 'Font choice',
        mmr: 400,
        tags: ['Instructions & Examples', 'Specificity'],
        explanation: 'Across 30 reasoning tasks on GPT-4 and o3-mini in 2025, more specific prompts improved accuracy, especially for smaller models and procedural tasks. Length without specificity does not do this.'
    },
    {
        setup: 'You reframe complex instructions into simpler steps for a few-shot prompt.',
        question: 'Besides accuracy, what did a 2021 study find reframing reduced?',
        a: 'Model size',
        b: 'Output length',
        c: 'Examples needed',
        e: 'Training data',
        mmr: 400,
        tags: ['Instructions & Examples', 'Task Decomposition'],
        explanation: 'Reframed instructions boosted few-shot performance of GPT-3-series models by 12.5 percent across 12 tasks in 2021, and also reduced the number of examples required.'
    },
    {
        setup: 'Your team rolls out a structured intent template for every prompt, ambiguous or not.',
        question: 'Where did a 2026 study find the template backfired?',
        a: 'Business analysis',
        b: 'Ambiguous tasks',
        c: 'Travel planning',
        e: 'Technical writing',
        mmr: 400,
        tags: ['Instructions & Examples', 'Structured Intent'],
        explanation: 'Structured 5W3H intent prompts helped most in high-ambiguity business analysis and reversed in low-ambiguity travel planning across three models in 2026. Use structure where intent is unclear.'
    },
    {
        setup: 'Your health app adds expert personas to make answers sound authoritative.',
        question: 'What did a 2026 study find personas cost?',
        a: 'Accuracy',
        b: 'Speed',
        c: 'Clarity',
        e: 'Safety',
        mmr: 400,
        tags: ['Personas & Tone', 'Expert Personas'],
        explanation: 'Across 1,140 questions and 38 roles in 2026, role prompting increased expertise depth while reducing clarity, and aggregate differences between conditions were small.'
    },
    {
        setup: 'You compare a 7B and a 70B model at simulating demographic groups from persona prompts.',
        question: 'Which did a 2025 study find did better?',
        a: 'The 70B model',
        b: 'Neither model',
        c: 'The 7B model',
        e: 'Both equally',
        mmr: 400,
        tags: ['Personas & Tone', 'Persona Wording'],
        explanation: 'In a 2025 study of five open models, the smaller OLMo-2-7B outperformed the larger Llama-3.3-70B at persona simulation, and interview-style framing and name-based priming reduced stereotyping.'
    },
    {
        setup: 'A study ran 150 polite and plain prompt pairs with identical meaning.',
        question: 'Which response quality rose most with politeness?',
        a: 'Factual accuracy',
        b: 'Reasoning coherence',
        c: 'Linguistic sophistication',
        e: 'Refusal rate',
        mmr: 400,
        tags: ['Personas & Tone', 'Politeness'],
        explanation: 'In 2025, polite prompts raised linguistic sophistication by 14.1 percent, with more modest effects on reasoning coherence, overall quality and factual accuracy.'
    },
    {
        setup: 'Your product spec assumes that long chats make models forget everything they were told.',
        question: 'What did a 200-turn 2025 test find about recall?',
        a: 'Total forgetting',
        b: 'Rapid decay',
        c: 'Strong retention',
        e: 'Random recall',
        mmr: 400,
        tags: ['Multi-Turn & Long Runs', 'Long Conversations'],
        explanation: 'Over a 200-turn chaotic conversation in 2025, a GPT-4 variant and DeepSeek maintained key facts and instructions better than expected, though they often skipped parts of multi-part instructions.'
    },
    {
        setup: 'Your agent reuses one session for many unrelated user tasks.',
        question: 'What does 2026 evidence recommend over prompt-level resets?',
        a: 'Louder reset prompts',
        b: 'More reset prompts',
        c: 'System-level state management',
        e: 'Higher temperature',
        mmr: 400,
        tags: ['Multi-Turn & Long Runs', 'Topic Switching'],
        explanation: 'A 2026 study of five leading models found prompt-level reset instructions unreliable and often counterproductive, and concluded that governing carry-over needs system-level state management rather than prompt engineering alone.'
    },
    {
        setup: 'Your assistant tends to propose a full solution after the user\'s first vague message.',
        question: 'What did a 2025 study find that habit leads to?',
        a: 'Faster final success',
        b: 'Better overall clarity',
        c: 'Early errors persist',
        e: 'Fewer total turns',
        mmr: 400,
        tags: ['Multi-Turn & Long Runs', 'Wrong Assumptions'],
        explanation: 'In over 200,000 simulated 2025 conversations, models made assumptions in early turns, attempted final solutions prematurely and then relied on them, so a wrong early turn rarely recovered.'
    },
    {
        setup: 'In-context learning reprocesses all its examples on every call, while parameter-efficient fine-tuning does not.',
        question: 'Which also won on accuracy in 2022 tests?',
        a: 'In-context learning',
        b: 'Neither',
        c: 'Efficient fine-tuning',
        e: 'Both tied',
        mmr: 400,
        tags: ['Technique Choice & Portability', 'Fine-Tuning'],
        explanation: 'On T0-based models in 2022, few-shot parameter-efficient fine-tuning gave better accuracy than few-shot in-context learning as well as dramatically lower computational cost.'
    },
    {
        setup: 'Your medical model has good retrieved context, and you force it to reason for 1,000 tokens.',
        question: 'What did a 2026 study find beyond about 256 tokens?',
        a: 'Steady gains',
        b: 'No change',
        c: 'Accuracy dropped',
        e: 'Answers improved',
        mmr: 400,
        tags: ['Technique Choice & Portability', 'Combined Techniques'],
        explanation: 'On Gemma 3 and MedGemma models in 2026, with high-quality context available, extended reasoning beyond roughly 128 to 256 tokens degraded accuracy by 7 to 13 points, while fine-tuning with self-consistency compounded gains.'
    },
    {
        setup: 'Your platform team wants one mandated prompting technique for clinical, coding and general tasks.',
        question: 'What does evidence from 14 techniques suggest?',
        a: 'Mandate few-shot',
        b: 'Mandate chain of thought',
        c: 'Choose per task',
        e: 'Mandate zero-shot',
        mmr: 400,
        tags: ['Technique Choice & Portability', 'Prompting Techniques'],
        explanation: 'Three independent evaluations across 14 techniques, 10 software engineering tasks, 5 clinical tasks and 6 general benchmarks found the effective technique varies with the dataset, the model and the task type.'
    },
    {
        setup: 'You review which prompting techniques to keep after moving software tasks to an advanced 2024 model.',
        question: 'Which techniques kept their benefit on advanced models?',
        a: 'Elaborate role-play',
        b: 'Long exemplars',
        c: 'Execution feedback',
        e: 'Emotional prompts',
        mmr: 400,
        tags: ['Technique Choice & Portability', 'Model Generations'],
        explanation: 'On advanced models in 2024, many techniques built for earlier models gave reduced or negative benefit, while techniques that supplied execution feedback or precise task guidance remained effective.'
    },
];
exports.default = staffPromptingQuestions;
