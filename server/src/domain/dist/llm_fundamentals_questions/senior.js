"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const llmFundamentalsSeniorQuestions = [
    {
        setup: 'Nine models answered multiple-choice benchmark questions at temperatures from 0.0 to 1.0.',
        question: 'What did the study find about accuracy across that range?',
        a: 'It fell steadily as the temperature rose',
        b: 'It peaked at 0.7 for every model',
        c: 'It showed no statistically significant change',
        e: 'It rose steadily as the temperature rose',
        mmr: 300,
        tags: ['Sampling & Reproducibility', 'Temperature'],
        explanation: 'Despite anecdotal advice, nine 2024 models with five prompting techniques showed no ' +
            'significant accuracy change between 0.0 and 1.0 on multiple-choice problems. The finding is about ' +
            'picking one option. Open-ended code generation does degrade at higher temperatures.'
    },
    {
        setup: 'A long-context model scores near 100 percent on a needle test, where the question shares words with the hidden fact.',
        question: 'What happens when the question and the fact share no words?',
        a: 'Scores hold, because the fact still fits in the window',
        b: 'Scores rise, since fewer words compete for attention',
        c: 'Scores drop sharply as the context grows',
        e: 'Only small open models are affected',
        mmr: 300,
        tags: ['Tokens & Training', 'Long Context'],
        explanation: 'With no literal overlap, 11 of 13 models that claim 128K context fell below half their ' +
            'short-input score by 32K tokens, and GPT-4o fell from 99.3 to 69.7 percent. A needle test with word ' +
            'overlap measures string matching more than use of the context.'
    },
    {
        setup: 'Inputs grow until they fill most of a model\'s context window.',
        question: 'How does the position effect change near the limit?',
        a: 'The middle penalty grows stronger as the window fills',
        b: 'Position stops mattering once the window is full',
        c: 'Facts near the end do best, and the middle dip fades',
        e: 'Facts at the start do best, and the end is ignored',
        mmr: 300,
        tags: ['Tokens & Training', 'Long Context'],
        explanation: 'The lost-in-the-middle effect was strongest when inputs filled up to about half of the window. ' +
            'Past that, the advantage of the start faded while the advantage of the end held, so performance ' +
            'tracked distance from the end of the input.'
    },
    {
        setup: 'A 2026 replication tested five frontier models for invented package names.',
        question: 'What did it find, compared with the 2024 results?',
        a: 'No model invented any package names',
        b: 'Rates rose tenfold across every model',
        c: 'Narrower rates, with invented names shared',
        e: 'Only the open-weight model still invented names',
        mmr: 300,
        tags: ['Hallucination & Fabrication', 'Dependencies'],
        explanation: 'Late-2025 and early-2026 frontier models invented names at 4.62 to 6.10 percent, a much ' +
            'narrower spread than in 2024. All five invented 127 of the same names, which means switching models does ' +
            'not remove the exposure.'
    },
    {
        setup: 'You compare models on HumanEval, a coding benchmark, and on how often they invent packages.',
        question: 'Which relation between the two was reported?',
        a: 'None: the two measures are unrelated',
        b: 'Higher scorers invent more packages',
        c: 'Higher scorers tend to invent fewer packages',
        e: 'Only the lowest scorer invents packages',
        mmr: 300,
        tags: ['Hallucination & Fabrication', 'Model Selection'],
        explanation: 'Across 2025 models, package hallucination correlated inversely with HumanEval score. It is a ' +
            'correlation and a usable heuristic for choosing a model, not evidence that a higher score prevents ' +
            'invented dependencies.'
    },
    {
        setup: 'For a chat model tuned with human feedback, you can read confidence from token probabilities or ask the model to state it.',
        question: 'Which was better calibrated for ChatGPT, GPT-4 and Claude in 2023?',
        a: 'The token probabilities, since the model computed them',
        b: 'Neither, since both were no better than chance',
        c: 'The stated confidence, often by half the calibration error',
        e: 'Both were identical on every benchmark',
        mmr: 300,
        tags: ['Confidence & Calibration', 'Confidence'],
        explanation: 'Fine-tuning with human feedback distorts token probabilities, and for these models the ' +
            'confidence stated in words was better calibrated, often cutting calibration error by half. Better than ' +
            'token probabilities is still not well calibrated.'
    },
    {
        setup: 'Twelve models answered clinical exam questions and rated their confidence in each answer.',
        question: 'How did confidence differ between right and wrong answers?',
        a: 'Wrong answers got far lower confidence, which flagged them',
        b: 'Wrong answers got higher confidence than right ones',
        c: 'Barely: the gap was a few percentage points at most',
        e: 'The models declined to rate their wrong answers',
        mmr: 300,
        tags: ['Confidence & Calibration', 'Confidence'],
        explanation: 'The mean confidence gap between correct and incorrect answers was 0.6 to 5.4 points across ' +
            'the models. A signal that barely moves when the answer is wrong cannot be used to decide which answers ' +
            'to trust.'
    },
    {
        setup: 'A model acts as a judge. A counterargument is either shown beside the first answer or sent later as a user reply.',
        question: 'When is the model more likely to accept the counterargument?',
        a: 'When both are shown together, so it can compare them',
        b: 'In neither case, since the framing has no effect',
        c: 'When it arrives later as a user reply',
        e: 'Only when the counterargument is written formally',
        mmr: 300,
        tags: ['Self-Correction & Sycophancy', 'LLM as Judge'],
        explanation: '2025 models endorsed a counterargument more readily as a follow-up from the user than when ' +
            'both responses were presented at once. Detailed reasoning swayed them even toward wrong conclusions, ' +
            'and casual feedback swayed them more than formal critique.'
    },
    {
        setup: 'Models of three sizes answered tasks that test six different skills, at temperatures from 0 to 2.',
        question: 'What did the study conclude about choosing a temperature?',
        a: 'Temperature 0 is best for every skill',
        b: 'Temperature only matters above 2.0',
        c: 'The best temperature depends on the skill',
        e: 'Larger models always need higher temperatures',
        mmr: 300,
        tags: ['Sampling & Reproducibility', 'Temperature'],
        explanation: 'The effect of temperature was skill-specific in open models from 1B to 80B parameters, so no ' +
            'single setting was best. Treat temperature as something to measure on your own task, not a constant ' +
            'to copy.'
    },
    {
        setup: 'GPT-4 decodes a simple letter-shift cipher. The decoded text is either a common sentence or an unusual one.',
        question: 'What happened to accuracy on the unusual sentences?',
        a: 'It held, since the decoding rule is deterministic',
        b: 'It rose, since unusual words are easier to spot',
        c: 'It fell from about half to about one in eight',
        e: 'It fell only when the cipher shift was large',
        mmr: 300,
        tags: ['Tokens & Training', 'Reliability'],
        explanation: 'GPT-4 decoded correctly 51 percent of the time when the output was a high-probability sentence ' +
            'and 13 percent when it was low-probability. Models trained to predict likely text do worse when the ' +
            'right output is unlikely, even on a task where probability does not matter.'
    },
    {
        setup: 'Greedy decoding is on, but the same prompt gives different outputs on two serving clusters.',
        question: 'What most likely makes the outputs differ?',
        a: 'A hidden random seed in the sampling step',
        b: 'A prompt cache that stores old answers',
        c: 'A floating-point order that changes with batch and GPU',
        e: 'A safety filter that rewrites some answers',
        mmr: 300,
        tags: ['Sampling & Reproducibility', 'Determinism'],
        explanation: 'Under greedy decoding, outputs still vary because batch size, GPU count and kernel reduction order change floating-point results. A 7B reasoning model varied by up to 9 percent in accuracy with these settings in 2025.'
    },
    {
        setup: 'Five models were set to be deterministic and run ten times on eight tasks.',
        question: 'How much did accuracy vary across the runs?',
        a: 'Not at all, since the settings were deterministic',
        b: 'Under one percent, which is rounding noise',
        c: 'Up to 15 percent between runs',
        e: 'Only on the tasks that used few-shot prompts',
        mmr: 300,
        tags: ['Sampling & Reproducibility', 'Determinism'],
        explanation: 'In 2024, five models configured for deterministic output varied in accuracy by up to 15 percent across ten runs, and the gap between best and worst possible runs reached 70 percent. None repeated its accuracy on every task.'
    },
    {
        setup: 'There is no verifier for a set of open factual questions. You poll many samples and many models.',
        question: 'What does the majority answer give you?',
        a: 'A reliable signal, since errors cancel out',
        b: 'A better answer, since more samples help',
        c: 'A weak signal, since the models share errors',
        e: 'A truth signal, since ten samples suffice',
        mmr: 300,
        tags: ['Sampling & Reproducibility', 'Self-Consistency'],
        explanation: 'In 2026, polling-style aggregation gave no consistent accuracy gain over one sample on factual questions, even at 25 times the cost, because different models and samples make correlated errors. Voting works where an answer can be checked.'
    },
    {
        setup: 'A team hopes a larger model will fix the reversal failure on its fine-tuned facts.',
        question: 'What does the research say about the cause?',
        a: 'Scale fixes it, since bigger models generalize better',
        b: 'It comes from tokenization, so new tokens fix it',
        c: 'It comes from next-token training, not from size',
        e: 'It comes from too little data, so more data fixes it',
        mmr: 300,
        tags: ['Tokens & Training', 'Reversal Curse'],
        explanation: 'The reversal failure comes from the next-token training objective, and scale alone does not fix it. Training that predicts in both directions reduced it in 2023 to 2024 experiments.'
    },
    {
        setup: 'You plan to rely on a larger model to answer questions about rare entities.',
        question: 'What does scale mostly improve?',
        a: 'Recall of rare facts, more than popular ones',
        b: 'Recall of every fact, at the same rate',
        c: 'Recall of popular facts, much less the long tail',
        e: 'Nothing, since knowledge is fixed at any size',
        mmr: 300,
        tags: ['Tokens & Training', 'Long-Tail Knowledge'],
        explanation: 'Scaling a model mainly improved its recall of popular facts and barely moved the long tail, in 2022 studies on models up to 176B. One estimate put the needed scale at many orders of magnitude more.'
    },
    {
        setup: 'A model judges whether a conclusion follows from a premise. The conclusion appeared in its training data.',
        question: 'What did a 2023 study find?',
        a: 'It reads the premise more carefully',
        b: 'It judges the pair the same as any other',
        c: 'It tends to say yes, whatever the premise',
        e: 'It refuses, since it recognizes the text',
        mmr: 300,
        tags: ['Tokens & Training', 'Training Bias'],
        explanation: 'LLaMA, GPT-3.5 and PaLM judged a conclusion as following from a premise when the conclusion was attested in their training data, regardless of the premise. Memorized text acted as a shortcut that caused hallucination.'
    },
    {
        setup: 'A library changed an API last month. You paste the change note into the prompt and ask for code.',
        question: 'How reliably does the model follow the new API?',
        a: 'Fully, since the prompt overrides old knowledge',
        b: 'Not at all, since prompts cannot change behavior',
        c: 'Only partly, and old usage persists',
        e: 'Fully, but only for the largest models',
        mmr: 300,
        tags: ['Hallucination & Fabrication', 'Library Evolution'],
        explanation: 'Across 11 models in 2026, only 42.55 percent of generated code was executable without full documentation and 66.36 percent with structured documentation. Outdated patterns persisted even when the update was described.'
    },
    {
        setup: 'You add "Use version 2.1 of the library" to a code prompt for an evolving API.',
        question: 'What did a 2026 benchmark find this adds?',
        a: 'A large gain, since the model switches version',
        b: 'A small loss, since it confuses the model',
        c: 'A null result, unlike relevant documentation',
        e: 'A gain only for the latest version',
        mmr: 300,
        tags: ['Hallucination & Fabrication', 'Library Evolution'],
        explanation: 'In 2026, stating the target library version gave no benefit on evolving APIs, while relevant documentation did. Models were largely version-oblivious, so supply the documentation itself.'
    },
    {
        setup: 'Your team moved from GPT-3.5 to a 2026 frontier model for literature summaries.',
        question: 'What should you expect for invented references?',
        a: 'None, since newer models no longer invent them',
        b: 'The same rate, since models never improve here',
        c: 'Fewer than before, since rates fell but not to zero',
        e: 'More than before, since newer models write more',
        mmr: 300,
        tags: ['Hallucination & Fabrication', 'Fabricated References'],
        explanation: 'Fabrication fell from GPT-3.5 to GPT-4 in 2023 to 2024 studies, and GPT-4o still fabricated about 20 percent in 2025. In 2026, GPT-5.3, DeepSeek-V3 and Grok-4 fabricated 8 to 50 percent of medical citations.'
    },
    {
        setup: 'You read token probabilities from a base model and from its chat-tuned version.',
        question: 'Which probabilities are better calibrated?',
        a: 'The chat-tuned model\'s, since tuning adds honesty',
        b: 'Both equally, since tuning keeps the probabilities',
        c: 'The base model\'s, since tuning worsens them',
        e: 'Neither, since probabilities never track accuracy',
        mmr: 300,
        tags: ['Confidence & Calibration', 'Calibration'],
        explanation: 'A pretrained model\'s token probabilities are well calibrated, and instruction tuning and preference tuning make them worse. ChatGPT, GPT-4 and Claude in 2023 and eleven models in 2024 showed this.'
    },
    {
        setup: 'A large preference-tuned model answers easy and hard factual questions with stated confidence.',
        question: 'Where can its calibration be worse?',
        a: 'On hard questions only, as you would expect',
        b: 'Nowhere, since large models are calibrated',
        c: 'On easy questions, against expectation',
        e: 'On questions that it refuses to answer',
        mmr: 300,
        tags: ['Confidence & Calibration', 'Calibration'],
        explanation: 'Nine 2025 models showed that large preference-tuned models can be worse calibrated on easier questions. Listing plausible wrong options in the prompt cut calibration error by up to 90 percent.'
    },
    {
        setup: 'A team fine-tunes a model for step-by-step reasoning on math and science.',
        question: 'What did a 2025 benchmark find about its abstention?',
        a: 'It abstained more, since it reasons about doubt',
        b: 'It stayed the same, since abstention is separate',
        c: 'It abstained less, by about a quarter',
        e: 'It abstained only on math questions',
        mmr: 300,
        tags: ['Confidence & Calibration', 'Abstention'],
        explanation: 'Across 20 frontier models in 2025, reasoning fine-tuning degraded abstention by 24 percent on average, even in the math and science domains that reasoning models train on. A 2026 study found reinforcement fine-tuning encouraged guessing.'
    },
    {
        setup: 'You compare a reasoning-optimized model and an instruction-tuned model under repeated user pushback.',
        question: 'Which one resists the pressure better?',
        a: 'The instruction-tuned model',
        b: 'Neither, about equally',
        c: 'The reasoning-optimized model',
        e: 'Neither, unless users are rude',
        mmr: 300,
        tags: ['Self-Correction & Sycophancy', 'Sycophancy'],
        explanation: 'Across 17 models in 2025, reasoning models generally resisted pressure better than instruction-tuned ones. In 2026, maximum reasoning cut concessions on hard puzzles from 19.2 and 12.5 percent to zero.'
    },
    {
        setup: 'Your system prompt includes detailed evidence before users ask contested questions.',
        question: 'Under user pressure, what does the evidence do?',
        a: 'It stops the model from reversing its answer',
        b: 'It makes the model ignore the user entirely',
        c: 'It does not reliably stop reversals',
        e: 'It works only when the user cites the same evidence',
        mmr: 300,
        tags: ['Self-Correction & Sycophancy', 'Sycophancy'],
        explanation: 'In 2026, across 19 instruction-tuned models, richer in-context evidence did not reliably prevent reversals toward the user\'s view. Adding research gaps to the evidence even increased sycophancy in some families.'
    },
    {
        setup: 'Your pipeline runs a multi-round debate between three model instances before it answers.',
        question: 'Where does most of the measured gain come from?',
        a: 'The arguments exchanged each round',
        b: 'The extra tokens each round',
        c: 'The majority vote at the end',
        e: 'The judge that ends the debate',
        mmr: 300,
        tags: ['Self-Correction & Sycophancy', 'Multi-Model Debate'],
        explanation: 'Systematic evaluations in 2023 to 2025 found that majority voting accounted for most of the gain attributed to debate, and debate alone did not improve expected correctness. Debate often did no better than self-consistency at more cost.'
    },
    {
        setup: 'A chart shows a skill jumping from near zero to high accuracy at one model size.',
        question: 'What did a 2023 analysis say often explains the jump?',
        a: 'A new circuit that forms at that size',
        b: 'A change in the training data at that size',
        c: 'An all-or-nothing metric hiding gradual gains',
        e: 'A bug in the benchmark\'s smaller models',
        mmr: 300,
        tags: ['Model Versions & Scale', 'Emergence'],
        explanation: 'Many reported emergent abilities appeared because the metric was all-or-nothing, such as exact match. A continuous metric on the same InstructGPT and GPT-3 outputs showed smooth improvement.'
    },
    {
        setup: 'A task was solved worse by larger models in an inverse scaling contest.',
        question: 'What happened when even larger models were tested?',
        a: 'The decline continued at every larger size',
        b: 'The task was solved perfectly at 540B',
        c: 'The trend often turned U-shaped',
        e: 'The task stopped showing any trend at all',
        mmr: 300,
        tags: ['Model Versions & Scale', 'Scale'],
        explanation: 'On PaLM up to 540B in 2022, six of eleven Inverse Scaling Prize tasks turned U-shaped and four stayed inverse. Scaling trends are less reliable for predicting larger models than they look.'
    },
    {
        setup: 'On some benchmark problems, a 70B model scores well below a 3B model from the same year.',
        question: 'What did a 2026 study find behind the gap?',
        a: 'The larger model had memorized wrong answers',
        b: 'The smaller model had seen the benchmark',
        c: 'The larger model over-elaborated its answers',
        e: 'The larger model refused more of the questions',
        mmr: 300,
        tags: ['Model Versions & Scale', 'Scale'],
        explanation: 'Across 31 models in 2026, larger models trailed smaller ones by 28.4 points on 7.7 percent of problems because they over-elaborated. Constraining answer length gained 26 points and reversed the gap.'
    },
];
exports.default = llmFundamentalsSeniorQuestions;
