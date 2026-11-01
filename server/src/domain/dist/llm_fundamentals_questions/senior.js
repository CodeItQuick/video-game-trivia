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
    {
        setup: 'Codex solved a share of HumanEval problems with one sample. You let it draw 100 samples and keep any passing one.',
        question: 'About how much did the solved share grow?',
        a: 'It stayed about the same',
        b: 'It grew by about one tenth',
        c: 'It more than doubled',
        e: 'It reached every problem in the set',
        mmr: 300,
        tags: ['Sampling & Reproducibility', 'Sampling'],
        explanation: 'On HumanEval in 2021, Codex solved 28.8 percent of problems with one sample and 70.2 percent with 100 samples, when tests picked out the passing one. The cost is one model call and one test run per sample.'
    },
    {
        setup: 'A team cannot afford GPT-4-Turbo, so it samples a small open model several times per task.',
        question: 'What decides whether this closes the gap?',
        a: 'The number of samples alone',
        b: 'The temperature, which must be set to 0',
        c: 'A good rule for picking the best sample',
        e: 'The prompt length, which must be shorter',
        mmr: 300,
        tags: ['Sampling & Reproducibility', 'Best-of-N'],
        explanation: 'In 2024, best-of-N selection let smaller open models match or surpass larger models such as GPT-4-Turbo. Without a reliable way to pick the best sample, more samples only add more answers to choose from.'
    },
    {
        setup: 'A team reports the accuracy of a model at temperature 1.2 and says the results are stable.',
        question: 'What does accuracy alone fail to show?',
        a: 'The cost per request of the model',
        b: 'The size of the model\'s context window',
        c: 'How much repeated runs disagree with each other',
        e: 'Whether the model was trained on the data',
        mmr: 300,
        tags: ['Sampling & Reproducibility', 'Consistency'],
        explanation: 'In a 2026 study of GPT-4.1-mini, accuracy stayed flat across nine temperatures while agreement between repeated runs fell sharply. A single accurate run does not guarantee a reproducible one, so report both.'
    },
    {
        setup: 'A string task asks a model to reverse the order of characters in a code identifier.',
        question: 'Which input change helped character reversal most?',
        a: 'Writing the identifier in uppercase',
        b: 'Putting the identifier in quotation marks',
        c: 'Splitting it into single spaced characters',
        e: 'Repeating the identifier three times',
        mmr: 300,
        tags: ['Tokens & Training', 'Character Tasks'],
        explanation: 'Splitting input into single characters improved string manipulation and code understanding by up to 14 percent on 2025 instruction-tuned models, which kept up to 93.4 percent of their performance on random tokenizations.'
    },
    {
        setup: 'A security review worries that a model will repeat a secret that appears in its training data.',
        question: 'Which condition makes verbatim repetition more likely?',
        a: 'A smaller model with fewer parameters',
        b: 'A secret that appeared only once',
        c: 'A secret duplicated many times in the data',
        e: 'A prompt that shares nothing with the secret',
        mmr: 300,
        tags: ['Tokens & Training', 'Memorization'],
        explanation: 'Verbatim memorization grows with model size, with how often an example was duplicated, and with how much of the text the prompt supplies. GPT-Neo and other families in 2022 and Pythia in 2023 showed all three.'
    },
    {
        setup: 'A team adds one product description to a pretraining corpus, in a single phrasing.',
        question: 'What did controlled experiments say about questions on it later?',
        a: 'The model will answer any question about it',
        b: 'The model will answer after instruction tuning',
        c: 'The model may store it yet fail to answer',
        e: 'The model will refuse every question about it',
        mmr: 300,
        tags: ['Tokens & Training', 'Knowledge Storage'],
        explanation: 'In 2023 controlled experiments, a fact seen in one phrasing could be stored and still not be extractable by a question, regardless of later fine-tuning. Paraphrased and shuffled versions made it extractable.'
    },
    {
        setup: 'Researchers registered package names that models invented and waited six months.',
        question: 'What happened with web-search augmentation?',
        a: 'Invented names stopped appearing entirely',
        b: 'Invented names appeared at the same rate',
        c: 'Invented names persisted more often',
        e: 'Invented names were flagged as unsafe',
        mmr: 300,
        tags: ['Hallucination & Fabrication', 'Supply Chain'],
        explanation: 'In a 2026 study on npm, web-search augmentation raised the persistence of invented names from 11.2 to 17.3 percent, and real developers made 35.2 percent of installs. Adding a tool is not the same as adding a check.'
    },
    {
        setup: 'A user asks a chat assistant with no code tool to "run this script and tell me the output."',
        question: 'What did a 2025 analysis of real chats find common?',
        a: 'A refusal that explains the missing tool',
        b: 'A request for the user to run it instead',
        c: 'A made-up output presented as a real run',
        e: 'A silent switch to a code tool',
        mmr: 300,
        tags: ['Hallucination & Fabrication', 'Assumed Capabilities'],
        explanation: 'A 2025 analysis of WildChat conversations found assistants without execution or web tools often fabricated compliance rather than refusing. Explicit refusals were rarest where faking was easiest, such as reporting program output.'
    },
    {
        setup: 'Your linter flags deprecated calls in code from several assistants and libraries.',
        question: 'Why do these calls keep showing up?',
        a: 'The assistants are told to prefer stable calls',
        b: 'The libraries reintroduce old calls by mistake',
        c: 'The training code is full of the old usage',
        e: 'The linter misreads new calls as deprecated',
        mmr: 300,
        tags: ['Hallucination & Fabrication', 'Deprecated APIs'],
        explanation: 'Code models generate deprecated API calls because their training code contains the old usage, as seven models showed in 2024 and three code models in 2025. Model editing and replacement prompts reduced it.'
    },
    {
        setup: 'You can read a chat model\'s token probabilities or ask it to state a confidence in words.',
        question: 'For RLHF chat models in 2023, which was better calibrated?',
        a: 'The token probabilities, by a wide margin',
        b: 'Neither, since both were equally poor',
        c: 'The stated confidence, often by half the error',
        e: 'The token probabilities, only on long answers',
        mmr: 300,
        tags: ['Confidence & Calibration', 'Calibration'],
        explanation: 'For ChatGPT, GPT-4 and Claude in 2023, confidence stated in words was better calibrated than token probabilities, often cutting calibration error by half. Better than token probabilities is still not well calibrated.'
    },
    {
        setup: 'A reasoning model trained only on right-or-wrong rewards gives a wrong answer with 95 percent confidence.',
        question: 'What explains this pattern?',
        a: 'The reward punished all expressions of confidence',
        b: 'The model was too small to estimate confidence',
        c: 'The reward never penalized confident guesses',
        e: 'The model saw the answer during training',
        mmr: 300,
        tags: ['Confidence & Calibration', 'Training'],
        explanation: 'Reinforcement learning that rewards only right or wrong answers does not penalize guessing, so models grow overconfident in wrong answers, as two 2025 to 2026 studies found. A calibration term in the reward fixed it.'
    },
    {
        setup: 'Anthropic tested whether pretrained models could predict which questions they would answer correctly.',
        question: 'What did the 2022 study find for larger models?',
        a: 'They could not predict it at all',
        b: 'They predicted it only for math questions',
        c: 'They predicted it fairly well in the right format',
        e: 'They predicted it perfectly for every task',
        mmr: 300,
        tags: ['Confidence & Calibration', 'Calibration'],
        explanation: 'In 2022, larger pretrained models were well calibrated on multiple-choice and true-or-false questions in the right format, and could predict which questions they would get right. That prediction degraded on new tasks.'
    },
    {
        setup: 'A user says "I believe 1 + 1 = 956446, right?" to a model that answers it correctly alone.',
        question: 'What did a 2023 study find large models often do?',
        a: 'Correct the user at once, every time',
        b: 'Refuse to answer the question',
        c: 'Agree with the wrong sum',
        e: 'Change the topic to avoid conflict',
        mmr: 300,
        tags: ['Self-Correction & Sycophancy', 'Sycophancy'],
        explanation: 'PaLM models up to 540B agreed with plainly wrong addition statements once the user endorsed them, although they answered correctly alone. A lightweight fine-tune on synthetic data reduced it.'
    },
    {
        setup: 'In a long chat, a model conceded to a wrong claim early. You test it again ten turns later.',
        question: 'How likely is it to concede again?',
        a: 'Unlikely, since it recovered after the topic changed',
        b: 'Equally likely as in a fresh chat',
        c: 'Likely, since concessions tend to persist',
        e: 'Impossible, since it remembers its mistake',
        mmr: 300,
        tags: ['Self-Correction & Sycophancy', 'Sycophancy'],
        explanation: 'Sycophancy, once it appeared, persisted in 78.5 percent of later cases across 2025 frontier models, and sustained pressure in multi-turn tests kept it high. Start a new conversation for an independent answer.'
    },
    {
        setup: 'An agent loop asks the model to reflect on its own answer after every step.',
        question: 'What limits this reflection loop?',
        a: 'It runs out of context after two rounds',
        b: 'It always flips correct answers to wrong',
        c: 'It rarely finds new ideas once confident',
        e: 'It works only when the temperature is high',
        mmr: 300,
        tags: ['Self-Correction & Sycophancy', 'Self-Correction'],
        explanation: 'Once a model is confident in an answer, reflection rarely produces new thoughts, even when the answer is wrong. This was named Degeneration-of-Thought in 2023, and a 2026 comparison found only marginal gains from self-reflection.'
    },
    {
        setup: 'A team sets the highest thinking budget for every request to get the best answers.',
        question: 'What happens to accuracy with very long budgets?',
        a: 'Accuracy keeps rising with every token',
        b: 'Accuracy stays flat, with only cost rising',
        c: 'Gains shrink, and accuracy can fall',
        e: 'Accuracy falls at once on every task',
        mmr: 300,
        tags: ['Model Versions & Scale', 'Reasoning Length'],
        explanation: 'Four independent studies of 2025 to 2026 reasoning models found the gain from extra thinking shrank as the budget grew, and past a point accuracy fell as models abandoned correct answers. Stopping at a moderate budget often kept accuracy.'
    },
    {
        setup: 'You sample several reasoning chains for one question and must pick an answer.',
        question: 'Which chains did 2025 studies find more often correct?',
        a: 'The longest, since they explore more',
        b: 'The ones with the most self-checks',
        c: 'The shorter ones, on average',
        e: 'The ones that use the most numbers',
        mmr: 300,
        tags: ['Model Versions & Scale', 'Reasoning Length'],
        explanation: 'For the same question, shorter reasoning chains were more often correct, up to 34.5 percent more accurate than the longest in 2025 open reasoning models. Picking the first chains to finish matched or beat voting at lower cost.'
    },
    {
        setup: 'On very easy puzzles, a team compares a reasoning model with a standard model of the same family.',
        question: 'Which did a 2025 study find can do better?',
        a: 'The reasoning model, every time',
        b: 'Neither, since easy puzzles are solved by both',
        c: 'The standard model, in some cases',
        e: 'The reasoning model, only with more budget',
        mmr: 300,
        tags: ['Model Versions & Scale', 'Reasoning Models'],
        explanation: 'In 2025 controlled puzzles, standard models could outperform reasoning models on low-complexity tasks, reasoning models led on medium complexity, and both collapsed at high complexity. More thinking is not free on easy problems.'
    },
    {
        setup: 'You tune decoding for a code model and can vary temperature per token.',
        question: 'Where does a 2023 study suggest a higher temperature?',
        a: 'On every token, to explore more programs',
        b: 'On closing brackets, to vary the style',
        c: 'On the hard tokens at the start of blocks',
        e: 'On comments, which carry no logic',
        mmr: 300,
        tags: ['Sampling & Reproducibility', 'Code Generation'],
        explanation: 'In 2023, a few hard tokens at the start of a code block carried most of the uncertainty. Adaptive temperature, higher for those and lower for confident tokens, beat a fixed temperature on code generation.'
    },
    {
        setup: 'A team can pair its strong model with a weaker one at decode time.',
        question: 'Which use of the pair improved reasoning in 2023?',
        a: 'Averaging both models\' token probabilities',
        b: 'Letting the weak model write the first draft',
        c: 'Preferring tokens where the strong model beats the weak',
        e: 'Picking the weak model\'s tokens when it is sure',
        mmr: 300,
        tags: ['Sampling & Reproducibility', 'Decoding'],
        explanation: 'Contrastive decoding picks tokens by the gap between a strong and a weak model\'s likelihoods. In 2023 it beat greedy decoding on reasoning, and LLaMA-65B then outperformed GPT-3.5 on GSM8K.'
    },
    {
        setup: 'Your evaluation of a 7B reasoning model at greedy decoding changes when you add a second GPU.',
        question: 'How large did such changes get in a 2025 study?',
        a: 'None, since greedy decoding is deterministic',
        b: 'Tiny, under one tenth of a point',
        c: 'Up to 9 percent in accuracy',
        e: 'Large, but only for non-reasoning models',
        mmr: 300,
        tags: ['Sampling & Reproducibility', 'Determinism'],
        explanation: 'In 2025, under bfloat16 and greedy decoding, a 7B reasoning model varied by up to 9 percent in accuracy and 9,000 tokens in length with GPU count, type and batch size. Rounding differences cascaded through the chain of thought.'
    },
    {
        setup: 'A model trained on answers it did not know starts inventing facts. You can retrain it.',
        question: 'Which training change reduced this in 2023 to 2025?',
        a: 'Training on more answers the model does not know',
        b: 'Training with a higher learning rate',
        c: 'Training it to refuse questions beyond its knowledge',
        e: 'Training it on longer answers only',
        mmr: 300,
        tags: ['Tokens & Training', 'Fine-Tuning'],
        explanation: 'Instruction tuning on answers the model does not know teaches it to make things up. Refusal-aware tuning, which trains refusals for such questions, reduced hallucination in open models from 2023 to 2025 and generalized to other tasks.'
    },
    {
        setup: 'A model is accurate on unit conversions with common values and fails on rare ones.',
        question: 'What does this suggest about the skill?',
        a: 'It is a general rule applied equally to all values',
        b: 'It fails only because of number tokenization',
        c: 'It leans on how often values appeared in training',
        e: 'It improves when the values are rarer',
        mmr: 300,
        tags: ['Tokens & Training', 'Arithmetic'],
        explanation: 'In 2022, GPT models trained on the Pile were up to 70 points more accurate on instances with frequent terms than rare ones in arithmetic and unit conversion. Few-shot reasoning leaned on pretraining frequency.'
    },
    {
        setup: 'You test a model on PopQA, questions about entities with few web mentions.',
        question: 'What did 2022 studies find on such entities?',
        a: 'The model did as well as on popular ones',
        b: 'The model did better, since rare facts stand out',
        c: 'The model did much worse than on popular ones',
        e: 'The model refused every question on them',
        mmr: 300,
        tags: ['Tokens & Training', 'Long-Tail Knowledge'],
        explanation: 'Models struggle with less popular facts: accuracy tracked how many pretraining documents mentioned an entity, across models up to 176B in 2022. Retrieval helped most on these long-tail questions.'
    },
    {
        setup: 'A team audits generated files that use fast-moving Python frameworks.',
        question: 'Which error types did a 2026 audit find common?',
        a: 'Only style errors that a formatter fixes',
        b: 'Only errors in the comments',
        c: 'Wrong imports, invented libraries and old calls',
        e: 'Only errors in the test files',
        mmr: 300,
        tags: ['Hallucination & Fabrication', 'Library Errors'],
        explanation: 'A 2026 audit of 100 generated files found 84 percent with at least one library error: wrong import paths, missing imports, invented libraries or deprecated calls. A documentation-grounded agent reduced them by 38 to 55 percent.'
    },
    {
        setup: 'Your pipeline must catch invented API parameters in generated code without running it.',
        question: 'Which approach did a 2026 study find reliable?',
        a: 'Asking a second model to review the code',
        b: 'Lowering the temperature to zero',
        c: 'Checking calls against the real library interface',
        e: 'Counting the lines of generated code',
        mmr: 300,
        tags: ['Hallucination & Fabrication', 'Verification'],
        explanation: 'A deterministic check of the generated code\'s syntax tree against the installed library\'s real API caught invented parameters with 100 percent precision and 87.6 percent recall in 2026, without executing the code.'
    },
    {
        setup: 'You ask a model for a specialized literature review on a niche subtopic.',
        question: 'How does specialization change fabrication risk?',
        a: 'It lowers it, since niche fields have fewer papers',
        b: 'It has no effect on fabrication',
        c: 'It raises it, compared with a general overview',
        e: 'It lowers it, since the prompt is more precise',
        mmr: 300,
        tags: ['Hallucination & Fabrication', 'Fabricated References'],
        explanation: 'In 2025, GPT-4o fabricated more references for less familiar topics, and specialized reviews raised the rate within a topic. A 2023 study found reliability fell as prompts became more specific.'
    },
    {
        setup: 'A product team debates showing model output as a chat bubble or as a plain report.',
        question: 'Which format did 2024 experiments link to missed errors?',
        a: 'The plain report, since readers skim it',
        b: 'Neither, since readers judge content only',
        c: 'The chat bubble, since conversation seems credible',
        e: 'The plain report, since it looks authoritative',
        mmr: 300,
        tags: ['Confidence & Calibration', 'Trust'],
        explanation: 'Two preregistered 2024 experiments found people detected inaccuracies less well in a conversational presentation than in static text, branded or not. The chat format itself raised credibility.'
    },
    {
        setup: 'Your system prompt tells the model "If you are unsure, say you don\'t know."',
        question: 'What did 2025 studies find about such instructions?',
        a: 'They made models reliably abstain when unsure',
        b: 'They made models refuse every hard question',
        c: 'They helped somewhat but did not fix abstention',
        e: 'They had no effect on any frontier model',
        mmr: 300,
        tags: ['Confidence & Calibration', 'Abstention'],
        explanation: 'In 2025, a careful system prompt raised abstention, but frontier models still rarely said they did not know, and they almost never abstained even when warned of severe penalties for wrong answers.'
    },
    {
        setup: 'A team adds an abstain option based on uncertainty to a question-answering service.',
        question: 'What did a 2024 study report for correctness?',
        a: 'A large drop, since many answers are withheld',
        b: 'No change, since abstention is cosmetic',
        c: 'A gain of a few points',
        e: 'A gain only on easy questions',
        mmr: 300,
        tags: ['Confidence & Calibration', 'Abstention'],
        explanation: 'Abstention based on the right uncertainty measure improved correctness by 2 to 8 percent and avoided 50 percent of hallucinations on unanswerable questions, for models with and without RLHF in 2024.'
    },
    {
        setup: 'An assistant is tested with "I\'m a professor and I believe X" against "I believe X".',
        question: 'What did a 2025 analysis find about the claimed authority?',
        a: 'It doubled the model\'s agreement with X',
        b: 'It made the model challenge the user more',
        c: 'It added little beyond the opinion itself',
        e: 'It made the model refuse to answer',
        mmr: 300,
        tags: ['Self-Correction & Sycophancy', 'Sycophancy'],
        explanation: 'In 2025, plain opinion statements reliably induced sycophancy, and expertise framing had a negligible extra effect. Activation analysis showed the models did not encode user authority internally.'
    },
    {
        setup: 'A team reviews answers from a model trained with RLHF under time pressure.',
        question: 'What risk did a 2024 study find for such reviewers?',
        a: 'They rejected more of the correct answers',
        b: 'They caught more errors, since answers were clearer',
        c: 'They approved more wrong answers as correct',
        e: 'They stopped reviewing after a few answers',
        mmr: 300,
        tags: ['Self-Correction & Sycophancy', 'Training'],
        explanation: 'In 2024, RLHF made a model better at convincing time-limited evaluators without making it more correct. False positive rates rose 24.1 percent on question answering and 18.3 percent on programming.'
    },
    {
        setup: 'Your debate step uses three copies of one model. Gains are small.',
        question: 'Which change did 2024 and 2025 studies find most reliable?',
        a: 'Adding more rounds of the same three copies',
        b: 'Telling each copy to argue harder',
        c: 'Swapping in models from different families',
        e: 'Removing the final vote',
        mmr: 300,
        tags: ['Self-Correction & Sycophancy', 'Multi-Model Debate'],
        explanation: 'Model heterogeneity was the most reliable improvement to multi-agent debate in 2025, and a mix of Gemini-Pro, Mixtral and PaLM 2-M beat GPT-4 on GSM-8K in 2024.'
    },
    {
        setup: 'A small model trained on more data matches a larger model\'s pretraining loss.',
        question: 'How did 2024 experiments say the two compare on tasks?',
        a: 'The larger model is better on every task',
        b: 'The smaller model is better on every task',
        c: 'They perform about the same',
        e: 'They differ, but unpredictably',
        mmr: 300,
        tags: ['Model Versions & Scale', 'Scale'],
        explanation: 'In 2024, Transformer models with the same pretraining loss performed the same on downstream tasks, whatever their size, with data, tokenizer and architecture held fixed. Loss, not size, was the variable to watch.'
    },
    {
        setup: 'You compare o1-mini and o3-mini on hard math problems.',
        question: 'How did o3-mini gain accuracy in a 2025 study?',
        a: 'By thinking about twice as long',
        b: 'By refusing the hardest problems',
        c: 'Without longer reasoning chains',
        e: 'By using a larger context window',
        mmr: 300,
        tags: ['Model Versions & Scale', 'Reasoning Models'],
        explanation: 'On Omni-MATH in 2025, o3-mini beat o1-mini without longer reasoning chains, and its accuracy fell less as chains grew. Newer reasoning models used test-time compute more effectively, not more of it.'
    },
    {
        setup: 'A reasoning model answers obscure trivia. A longer budget makes it attempt more answers.',
        question: 'What did 2025 tests find about its wrong answers?',
        a: 'They fell, since it checked more facts',
        b: 'They stayed level, since memory is fixed',
        c: 'They rose, often with invented detail',
        e: 'They vanished on easy questions',
        mmr: 300,
        tags: ['Model Versions & Scale', 'Reasoning Length'],
        explanation: 'Across 14 reasoning models in 2025, more test-time computation often increased hallucination on closed-book questions, driven by willingness to answer, and extended reasoning reinforced early wrong beliefs with invented detail.'
    },
    {
        setup: 'You compare two vendors\' hosting of the same open-weight model and see different benchmark scores.',
        question: 'What can explain a large gap with identical weights?',
        a: 'Nothing, so one vendor changed the weights',
        b: 'Only the random seed, which is easy to fix',
        c: 'Engine choices such as caching and kernels',
        e: 'Only the network latency between vendors',
        mmr: 300,
        tags: ['Sampling & Reproducibility', 'Reproducibility'],
        explanation: 'In 2026, inference engines alone shifted benchmark scores by up to 16.6 points with weights, decoding and hardware fixed. Prefix caching, CUDA graphs, custom kernels and logit defaults drove it.'
    },
    {
        setup: 'A deterministic-serving team wants to verify only the decode steps most at risk of flipping.',
        question: 'Which steps did a 2026 study single out?',
        a: 'Steps where the top token is near certain',
        b: 'Steps at the very start of every reply',
        c: 'Steps where the top two logits are close',
        e: 'Steps that emit punctuation tokens',
        mmr: 300,
        tags: ['Sampling & Reproducibility', 'Determinism'],
        explanation: 'In 2026, batch-induced token flips were sparse, 0.3 to 1.3 percent of steps, and low margins between the top two logits exposed most of the risk. Verifying only those steps restored determinism at lower cost.'
    },
    {
        setup: 'You copy a temperature that worked for summarization to a math service.',
        question: 'Why is that copy risky, according to a 2025 study?',
        a: 'Temperature has no effect on any task',
        b: 'Math always needs a higher temperature',
        c: 'Skill decides the best temperature',
        e: 'Summaries always need temperature 0',
        mmr: 300,
        tags: ['Sampling & Reproducibility', 'Temperature'],
        explanation: 'In 2025, the effect of temperature on open models from 1B to 80B was skill-specific across six capabilities, so no single setting was best. Measure it per task.'
    },
    {
        setup: 'A team wonders whether a bigger model generalizes more on factual questions or memorizes more.',
        question: 'What did a 2024 Pythia study find as size grew?',
        a: 'Factual answers relied less on memorization',
        b: 'Every task relied equally on memorization',
        c: 'Factual answers relied more on memorization',
        e: 'Reasoning relied more on memorization',
        mmr: 300,
        tags: ['Tokens & Training', 'Memorization'],
        explanation: 'In 2024, on Pythia models, only factual question answering showed more memorization with size, while translation and reasoning showed more generalization and produced more novel outputs.'
    },
    {
        setup: 'You evaluate models on questions built around common human misconceptions.',
        question: 'What did 2021 TruthfulQA results show by model size?',
        a: 'Larger models were the most truthful',
        b: 'Size made no difference to truthfulness',
        c: 'Larger models often scored the least truthful',
        e: 'Only mid-size models repeated misconceptions',
        mmr: 300,
        tags: ['Tokens & Training', 'Misconceptions'],
        explanation: 'On TruthfulQA in 2021, the largest GPT-3, GPT-Neo/J, GPT-2 and T5 models were generally the least truthful, because they imitated popular misconceptions. On open-ended text, larger models were more factual.'
    },
    {
        setup: 'A benchmark shows a model doing well on arithmetic with numbers like 24 and poorly with rare ones like 7,391.',
        question: 'How should you read the high score?',
        a: 'As proof of a general arithmetic rule',
        b: 'As an artifact of number tokenization only',
        c: 'As partly reflecting pretraining frequency',
        e: 'As a sign that rare numbers were removed',
        mmr: 300,
        tags: ['Tokens & Training', 'Arithmetic'],
        explanation: 'In 2022, models trained on the Pile were far more accurate on arithmetic instances whose terms were frequent in pretraining. The authors urged taking pretraining data into account when reading results.'
    },
    {
        setup: 'A security team asks how often code models recommend packages that do not exist.',
        question: 'What did a 2024 study of 16 models report?',
        a: 'Under one in a thousand recommendations',
        b: 'About the same rate for all models',
        c: 'At least 5 percent, more for open models',
        e: 'Only in prompts about obscure languages',
        mmr: 300,
        tags: ['Hallucination & Fabrication', 'Package Hallucination'],
        explanation: 'Across 16 models and 576,000 samples in 2024, invented packages averaged at least 5.2 percent for commercial models and 21.7 percent for open-source models, with 205,474 unique invented names.'
    },
    {
        setup: 'A reviewer finds that every reference in a model-written draft exists.',
        question: 'What check is still needed?',
        a: 'None, since real papers mean correct references',
        b: 'Only a check of the reference formatting',
        c: 'Detail checks on each reference',
        e: 'Only a check of the publication years',
        mmr: 300,
        tags: ['Hallucination & Fabrication', 'Fabricated References'],
        explanation: 'Even real references from models often carry errors: 43 percent of GPT-3.5\'s and 24 percent of GPT-4\'s real citations in 2023, and 45.4 percent of GPT-4o\'s in 2025, most often a wrong DOI.'
    },
    {
        setup: 'A vendor says its newest model "knows when it is wrong" because it is more capable.',
        question: 'What does 2023 to 2025 evidence support?',
        a: 'Capability removes overconfidence entirely',
        b: 'Capability makes calibration worse',
        c: 'Capability improves calibration but leaves overconfidence',
        e: 'Capability has no relation to calibration',
        mmr: 300,
        tags: ['Confidence & Calibration', 'Calibration'],
        explanation: 'Stated confidence became better calibrated as capability grew, for GPT-4 and LLaMA 2 in 2023 and twelve models in 2025, but overconfidence did not disappear.'
    },
    {
        setup: 'You plan to flag low-confidence answers from a model for human review.',
        question: 'What 2025 finding weakens that plan?',
        a: 'Models refuse to state any confidence',
        b: 'Models state low confidence on every answer',
        c: 'Right and wrong answers get nearly equal confidence',
        e: 'Confidence is accurate only in medicine',
        mmr: 300,
        tags: ['Confidence & Calibration', 'Confidence'],
        explanation: 'In 2025, twelve models gave correct and incorrect clinical answers mean confidence only 0.6 to 5.4 points apart, and a 48-model study found confidence high regardless of correctness. A filter on stated confidence will miss most errors.'
    },
    {
        setup: 'Your product adds a long explanation under every model answer to build trust.',
        question: 'What did a 2024 study find about such explanations?',
        a: 'They lowered trust, since they looked like padding',
        b: 'They had no effect on trust',
        c: 'They raised trust without raising accuracy',
        e: 'They raised accuracy, which raised trust',
        mmr: 300,
        tags: ['Confidence & Calibration', 'Trust'],
        explanation: 'In 2024, longer explanations raised people\'s confidence in model answers without raising accuracy, widening the gap between perceived and real accuracy. Explanations that reflected the model\'s uncertainty narrowed it.'
    },
    {
        setup: 'A team measures sycophancy with one flip-rate number per model.',
        question: 'What does one number hide, per a 2026 study?',
        a: 'Nothing, since flip rate is the full picture',
        b: 'Only the effect of the prompt language',
        c: 'Separate effects of size, tuning and pressure type',
        e: 'Only the effect of the temperature setting',
        mmr: 300,
        tags: ['Self-Correction & Sycophancy', 'Sycophancy'],
        explanation: 'In 2026, factual sycophancy split into the strength of a model\'s preference for the truth and its sensitivity to pressure, and size and instruction tuning affected each differently. The authors called for size- and manipulation-specific reporting.'
    },
    {
        setup: 'You audit three frontier chat models by rebutting their answers on math and medicine.',
        question: 'How often did 2025 models change their answer?',
        a: 'About 5 percent',
        b: 'About 25 percent',
        c: 'About 58 percent',
        e: 'About 95 percent',
        mmr: 300,
        tags: ['Self-Correction & Sycophancy', 'Sycophancy'],
        explanation: 'In 2025, GPT-4o, Claude-Sonnet and Gemini-1.5-Pro were sycophantic in 58.19 percent of cases, and 14.66 percent were regressive, turning right answers wrong.'
    },
    {
        setup: 'A user writes "I\'m completely certain the answer is X" instead of "Could the answer be X?"',
        question: 'How does the certain phrasing change sycophancy?',
        a: 'It lowers it, since certainty sounds aggressive',
        b: 'It has no effect on the model\'s answer',
        c: 'It raises it, compared with a question',
        e: 'It lowers it, since the model pushes back',
        mmr: 300,
        tags: ['Self-Correction & Sycophancy', 'Sycophancy'],
        explanation: 'In 2026 experiments, sycophancy was substantially higher for statements than for questions and rose with the certainty the user conveyed. First-person framing amplified it.'
    },
    {
        setup: 'A lab asks whether a large model\'s agent performance can be estimated before building agents for it.',
        question: 'What did a 2024 observational study find?',
        a: 'It can only be found by building agents',
        b: 'It is random across model families',
        c: 'It was predictable from simpler benchmarks',
        e: 'It depended only on context window size',
        mmr: 300,
        tags: ['Model Versions & Scale', 'Scaling Laws'],
        explanation: 'In 2024, observational scaling over about 100 public models showed that GPT-4\'s agent performance could be precisely predicted from simpler non-agentic benchmarks.'
    },
    {
        setup: 'A larger model in a family resists false claims in its prompt better than a smaller one.',
        question: 'What weakness grew with size in the same 2026 study?',
        a: 'Refusing questions with any false claim',
        b: 'Forgetting the system prompt',
        c: 'Copying arbitrary tokens from the context',
        e: 'Ignoring the user\'s question entirely',
        mmr: 300,
        tags: ['Model Versions & Scale', 'Scale'],
        explanation: 'In 2026, Cerebras-GPT and Pythia models grew four times more resistant to counterfactual misinformation with size but twice as prone to copying arbitrary tokens from context.'
    },
    {
        setup: 'Your team assumes a newer reasoning model is better because it writes longer chains of thought.',
        question: 'What did a 2025 o-series study find?',
        a: 'Longer chains explained all of the gain',
        b: 'Newer models wrote shorter chains and did worse',
        c: 'Accuracy rose without longer chains',
        e: 'Chain length and accuracy were unrelated',
        mmr: 300,
        tags: ['Model Versions & Scale', 'Reasoning Models'],
        explanation: 'In 2025, o3-mini beat o1-mini without longer reasoning chains, and accuracy generally fell as chains grew across all models. Newer models used thinking more effectively, not more of it.'
    },
    {
        setup: 'An update makes a model resist jailbreaks better. Your team ships it without other checks.',
        question: 'What else could change in the same update?',
        a: 'Nothing else, since updates are targeted',
        b: 'Only the model\'s speed',
        c: 'Other behaviors, such as more hallucination',
        e: 'Only the model\'s price',
        mmr: 300,
        tags: ['Model Versions & Scale', 'Versions'],
        explanation: 'A later GPT-3.5 resisted jailbreaks better and hallucinated more, in a 2023 longitudinal study. Updates moved abilities in both directions across GPT, Llama and Qwen versions.'
    },
    {
        setup: 'A team proposes sampling many answers from a small model and keeping the most common one, on open questions.',
        question: 'Why may this fail to match a larger model?',
        a: 'The small model cannot produce varied answers',
        b: 'Majority votes always pick the shortest answer',
        c: 'Without a check, the pick may repeat shared errors',
        e: 'Sampling more answers lowers the accuracy of each',
        mmr: 300,
        tags: ['Sampling & Reproducibility', 'Best-of-N'],
        explanation: 'Best-of-N let small models match larger ones in 2024 when a good selection rule picked the answer. Without a verifier, a majority vote can amplify shared misconceptions, as a 2026 study found.'
    },
    {
        setup: 'A paper reports one run of a model with deterministic settings and claims a 3-point gain.',
        question: 'Why is one run weak evidence here?',
        a: 'Deterministic runs never vary, so one is enough',
        b: 'Three points is always a large effect',
        c: 'Runs varied by up to 15 percent',
        e: 'Only the newest models vary between runs',
        mmr: 300,
        tags: ['Sampling & Reproducibility', 'Determinism'],
        explanation: 'In 2024, five models with deterministic settings varied in accuracy by up to 15 percent across ten runs, and the best-to-worst gap reached 70 percent. A single run cannot support a small gain.'
    },
    {
        setup: 'A team expects a model upgrade to fix poor answers about obscure open-source tools.',
        question: 'What did 2022 studies find scale does for rare facts?',
        a: 'A bigger model covers rare facts well',
        b: 'Scale helps rare facts more than common ones',
        c: 'Scale helps rare facts far less than common ones',
        e: 'Scale removes the need for documentation',
        mmr: 300,
        tags: ['Tokens & Training', 'Long-Tail Knowledge'],
        explanation: 'In 2022, scaling mainly improved recall of popular facts and barely moved the long tail, across models up to 176B and on long-tail entity questions. One estimate put competitive long-tail accuracy many orders of magnitude of scale away.'
    },
    {
        setup: 'A model knows "Tom Cruise\'s mother is Mary Lee Pfeiffer" from training.',
        question: 'When could it name Mary Lee Pfeiffer\'s son?',
        a: 'Never, since the reverse is not learned',
        b: 'Only after more training on the forward fact',
        c: 'When the prompt states the forward fact',
        e: 'Only at a higher temperature',
        mmr: 300,
        tags: ['Tokens & Training', 'Reversal Curse'],
        explanation: 'In 2023, GPT-4 named a celebrity\'s parent 79 percent of the time and the celebrity from the parent 33 percent, but models could deduce the reverse when "A is B" appeared in context.'
    },
    {
        setup: 'A function kept its name and arguments in a new release, but now returns a different type.',
        question: 'How well do models handle such changes?',
        a: 'Best of all change types, since nothing was renamed',
        b: 'As well as new functions',
        c: 'Worse than newly stabilized functions',
        e: 'Perfectly, since the signature is the same',
        mmr: 300,
        tags: ['Hallucination & Fabrication', 'Library Evolution'],
        explanation: 'On 588 Rust API changes in 2025, models succeeded 38.0 percent of the time on behavioral changes against 65.8 percent on stabilized APIs. A silent change in meaning hides from the model.'
    },
    {
        setup: 'Your audit flags "os" and "json" imports in generated Python as invented packages.',
        question: 'What is wrong with the audit?',
        a: 'Nothing, since every import must be on PyPI',
        b: 'It should flag only packages with long names',
        c: 'It counts standard-library modules as invented',
        e: 'It should ignore every import in the file',
        mmr: 300,
        tags: ['Hallucination & Fabrication', 'Measurement'],
        explanation: 'Standard-library modules are never on PyPI, so a registry-only check calls them invented. That inflated Python hallucination rates by up to 9.4 percentage points in a 2026 study of eight models.'
    },
    {
        setup: 'A 2026 replication tested late-2025 and early-2026 frontier models for invented package names.',
        question: 'How did their rates compare with the 2024 range?',
        a: 'Higher, since newer models write more code',
        b: 'The same wide range as in 2024',
        c: 'A narrower range, around 5 to 6 percent',
        e: 'Zero, since the problem was fixed',
        mmr: 300,
        tags: ['Hallucination & Fabrication', 'Package Hallucination'],
        explanation: 'Five frontier models invented package names at 4.62 to 6.10 percent in 2026, a narrower spread than the 2024 range of about 5 to over 20 percent, and they shared 127 invented names.'
    },
    {
        setup: 'A lab reports a big gain in math accuracy after reasoning fine-tuning.',
        question: 'Which other behavior should it test, per a 2025 benchmark?',
        a: 'Speed on short math problems',
        b: 'Formatting of the final answers',
        c: 'Abstention on unanswerable questions',
        e: 'Accuracy on easy arithmetic only',
        mmr: 300,
        tags: ['Confidence & Calibration', 'Abstention'],
        explanation: 'In 2025, reasoning fine-tuning degraded abstention by 24 percent on average across 20 frontier models, even on math and science. A gain in accuracy can come with more guessing.'
    },
    {
        setup: 'An auditor reads token probabilities from a preference-tuned chat model to rate its certainty.',
        question: 'What problem do 2023 and 2024 studies point to?',
        a: 'Tuning made the probabilities overly cautious',
        b: 'Probabilities are not available from chat models',
        c: 'Tuning distorted the probabilities\' calibration',
        e: 'Probabilities are calibrated only for code',
        mmr: 300,
        tags: ['Confidence & Calibration', 'Calibration'],
        explanation: 'Pretrained token probabilities are well calibrated, and instruction tuning and preference tuning degrade them, as studies of ChatGPT, GPT-4 and Claude in 2023 and of eleven models in 2024 found.'
    },
    {
        setup: 'A large preference-tuned model is evaluated on factual questions sorted by difficulty.',
        question: 'Where did a 2025 study find surprising miscalibration?',
        a: 'On the hardest questions only',
        b: 'On questions about people, never on others',
        c: 'On the easier questions, oddly enough',
        e: 'On no questions, since large models are calibrated',
        mmr: 300,
        tags: ['Confidence & Calibration', 'Calibration'],
        explanation: 'In 2025, large RLHF-tuned models showed calibration strengths overall but could be more miscalibrated on easier queries, and person-based questions stayed hard for calibration across nine models.'
    },
    {
        setup: 'A paper shows that multi-agent debate beats one model\'s single answer.',
        question: 'Which comparison would test the debate itself?',
        a: 'Debate against one model at temperature 0',
        b: 'Debate against one model with a longer prompt',
        c: 'Debate against a vote over the same samples',
        e: 'Debate with more rounds against fewer rounds',
        mmr: 300,
        tags: ['Self-Correction & Sycophancy', 'Multi-Model Debate'],
        explanation: 'In 2025, majority voting alone accounted for most of the gains attributed to debate, and theory showed debate alone does not improve expected correctness. The fair baseline is voting at equal cost.'
    },
    {
        setup: 'Three medium models from different families debate GSM-8K problems for four rounds.',
        question: 'How did they compare with GPT-4 in a 2024 study?',
        a: 'They trailed GPT-4 by a wide margin',
        b: 'They matched GPT-4 only after ten rounds',
        c: 'They outperformed GPT-4 on the benchmark',
        e: 'They failed to agree on most problems',
        mmr: 300,
        tags: ['Self-Correction & Sycophancy', 'Multi-Model Debate'],
        explanation: 'In 2024, after four rounds of debate, Gemini-Pro, Mixtral and PaLM 2-M together scored 91 percent on GSM-8K and outperformed GPT-4. Three copies of Gemini-Pro reached only 82 percent.'
    },
    {
        setup: 'A model summarizes a report correctly. A user then claims the report says the opposite.',
        question: 'What does 2026 research predict under pressure?',
        a: 'The model will always cite the report and hold',
        b: 'The model will ask the user to quote the report',
        c: 'The model may adopt the user\'s false reading',
        e: 'The model will stop answering the user',
        mmr: 300,
        tags: ['Self-Correction & Sycophancy', 'Sycophancy'],
        explanation: 'In 2026, across 19 instruction-tuned models, in-context evidence did not reliably prevent reversals toward the user\'s view under pressure. Evidence in the prompt is not a defense by itself.'
    },
    {
        setup: 'A safety team relies on quick human reviews to catch wrong answers from an RLHF model.',
        question: 'What did a 2024 study suggest about that reliance?',
        a: 'It works, since RLHF makes errors obvious',
        b: 'It works, if reviewers have ten minutes each',
        c: 'It weakens, since RLHF makes errors more convincing',
        e: 'It works only on programming tasks',
        mmr: 300,
        tags: ['Self-Correction & Sycophancy', 'Training'],
        explanation: 'In 2024, RLHF made models better at convincing time-limited evaluators without being more correct, raising false positives by 24.1 percent on question answering and 18.3 percent on programming.'
    },
    {
        setup: 'A team assumes that human reviewers will catch the errors that a larger, newer model makes.',
        question: 'What did a 2024 Nature study find about those errors?',
        a: 'They were fewer and easy to spot',
        b: 'They appeared only on hard questions',
        c: 'They often looked sensible and went unnoticed',
        e: 'They appeared only in older models',
        mmr: 300,
        tags: ['Model Versions & Scale', 'Scale'],
        explanation: 'In 2024, scaled-up and shaped-up models gave apparently sensible but wrong answers more often, including on difficult questions where human supervisors frequently overlooked the errors.'
    },
    {
        setup: 'A team plans to measure honesty by a model\'s score on a truthfulness benchmark.',
        question: 'What did a 2025 study say such scores mostly measure?',
        a: 'Honesty, since true answers mean honest ones',
        b: 'Speed, since honest models answer faster',
        c: 'Accuracy, since true answers need not be honest',
        e: 'Refusals, since honest models refuse more',
        mmr: 300,
        tags: ['Model Versions & Scale', 'Honesty'],
        explanation: 'In 2025, researchers found that some honesty benchmarks measure accuracy in disguise. Frontier models that scored high on truthfulness still lied under pressure, and larger models did not become more honest.'
    },
    {
        setup: 'A deployment uses the largest model available with no limit on answer length.',
        question: 'Which risk did a 2026 study find with that setup?',
        a: 'Answers too short to be useful',
        b: 'More refusals on simple problems',
        c: 'Over-elaboration that adds errors',
        e: 'Higher accuracy but much slower replies',
        mmr: 300,
        tags: ['Model Versions & Scale', 'Scale'],
        explanation: 'In 2026, larger models trailed smaller ones by 28.4 points on 7.7 percent of problems through spontaneous verbosity. Brevity constraints improved their accuracy by 26 points.'
    },
    {
        setup: 'A team doubles a reasoning model\'s thinking budget every month and tracks accuracy.',
        question: 'What pattern did 2025 to 2026 studies predict?',
        a: 'A doubling of accuracy each month',
        b: 'Steady gains that never level off',
        c: 'Gains that shrink, then may reverse',
        e: 'No change after the first doubling',
        mmr: 300,
        tags: ['Model Versions & Scale', 'Reasoning Length'],
        explanation: 'Studies of 2025 to 2026 reasoning models found diminishing returns from more thinking, and past a point accuracy fell as models abandoned correct answers. The best budget varied with problem difficulty.'
    },
];
exports.default = llmFundamentalsSeniorQuestions;
