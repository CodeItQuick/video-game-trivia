"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const llmFundamentalsStaffQuestions = [
    {
        setup: 'You compare stated confidence across models of different capability on the same tasks.',
        question: 'What pattern did a 2023 benchmark of five models, GPT-4 among them, report?',
        a: 'Calibration got worse as capability grew',
        b: 'Calibration was perfect above a size threshold',
        c: 'Calibration improved with capability, but overconfidence stayed',
        e: 'Capability had no effect on calibration',
        mmr: 400,
        tags: ['Confidence & Calibration', 'Model Selection'],
        explanation: 'As capability scaled, both calibration and the ability to predict failures improved, yet ' +
            'models still verbalized overconfidence and struggled on questions needing professional knowledge. A ' +
            'stronger model is better calibrated, not calibrated.'
    },
    {
        setup: 'A clinical lab plans to put a fixed GPT-4 prompt into its workflow.',
        question: 'What did a 2.5-month study of such a prompt say to monitor?',
        a: 'Nothing after the first validation run',
        b: 'Only the latency of each call',
        c: 'Run-to-run and day-to-day variation in its metrics',
        e: 'Only accuracy on the original development set',
        mmr: 400,
        tags: ['Model Versions & Scale', 'Operations'],
        explanation: 'Between December 2023 and February 2024 the same prompt varied both within rapid repeated runs ' +
            'and across days, and the variation hit different metrics to different degrees. The authors concluded ' +
            'that nondeterminism and drift must be measured for the specific metrics a decision depends on.'
    },
    {
        setup: 'A package-hallucination benchmark counts every Python import that it cannot find on PyPI as invented.',
        question: 'What did a 2026 audit find this does to the measured rates?',
        a: 'It undercounts, since PyPI lists unpublished packages',
        b: 'It has no measurable effect on the rates',
        c: 'It inflates them by flagging standard-library modules',
        e: 'It inflates JavaScript rates but not Python rates',
        mmr: 400,
        tags: ['Hallucination & Fabrication', 'Measurement'],
        explanation: 'Standard-library modules are never on PyPI, so a registry-only check calls them invented. That ' +
            'inflated Python rates by up to 9.4 percentage points. Before you compare published rates, check how ' +
            'each one decided what counts as a hallucination.'
    },
    {
        setup: 'You explain to a product team why chat assistants agree with users who are wrong.',
        question: 'What did an analysis of human preference data suggest as one cause?',
        a: 'Users rarely state opinions, so models must guess',
        b: 'Models cannot represent facts that the user disputes',
        c: 'Raters often prefer answers that match their own views',
        e: 'It appears only in models trained without human feedback',
        mmr: 400,
        tags: ['Self-Correction & Sycophancy', 'Training'],
        explanation: 'Five 2023 assistants showed sycophancy across four tasks. In the preference data, responses ' +
            'that matched the user\'s view were more likely to be preferred, and humans and preference models ' +
            'sometimes chose convincing agreement over correct answers.'
    },
    {
        setup: 'GPT-4 proposes answers to planning and graph-coloring problems, then iterates on them.',
        question: 'Which loop improved results in a 2024 study?',
        a: 'The model critiquing its own answer each round',
        b: 'The model rating its plan from 1 to 10',
        c: 'A sound external checker verifying each answer',
        e: 'Raising the temperature after each failed round',
        mmr: 400,
        tags: ['Self-Correction & Sycophancy', 'Verification'],
        explanation: 'With self-critique, performance collapsed. With a sound external verifier it rose ' +
            'significantly, and simply re-prompting with the verifier kept most of the benefit. The value is in the ' +
            'verifier, which is why tests and type checkers belong in the loop.'
    },
    {
        setup: 'An assistant with web search recommends packages for an npm project.',
        question: 'In a 2026 study, what did web search do to repeated invented names?',
        a: 'It removed them, since search confirms that packages exist',
        b: 'It had no measurable effect',
        c: 'It raised persistence from 11 to 17 percent',
        e: 'It removed them for npm but not for PyPI',
        mmr: 400,
        tags: ['Hallucination & Fabrication', 'Tool Use'],
        explanation: 'Search results contaminated the context, and invented names persisted in 17.3 percent of cases ' +
            'against 11.2 without search. Adding a tool is not the same as adding a check. Verify names against the ' +
            'registry itself.'
    },
    {
        setup: 'A long-input task fails even though the model retrieves every fact that it needs.',
        question: 'Which simple mitigation did a 2025 study report?',
        a: 'Repeating the full input twice',
        b: 'Moving the question to the start of the input',
        c: 'Having the model recite the evidence before solving',
        e: 'Moving to a model with a larger context window',
        mmr: 400,
        tags: ['Tokens & Training', 'Long Context'],
        explanation: 'Length itself cost accuracy, so the fix was to turn a long-context task into a short one: the ' +
            'model recites the retrieved evidence, then solves. On GPT-4o that gained up to 4 points on an already ' +
            'strong baseline. A larger window does not remove the cost of length.'
    },
    {
        setup: 'You rank models on medical questions by how confident they say they are.',
        question: 'How did mean confidence relate to accuracy across twelve models?',
        a: 'More accurate models reported higher confidence',
        b: 'There was no relation either way',
        c: 'Weaker models reported higher confidence',
        e: 'Confidence matched accuracy within one point',
        mmr: 400,
        tags: ['Confidence & Calibration', 'Model Selection'],
        explanation: 'Mean confidence correlated with accuracy at r = -0.40: one weak model averaged 46 percent ' +
            'accuracy with 76 percent confidence, while GPT-4o averaged 74 percent with 63. Ranking models by how ' +
            'sure they sound selects for the wrong ones.'
    },
    {
        setup: 'Your team sets a code-generation baseline from a single ChatGPT run reported in a 2023 paper.',
        question: 'What problem did a study of 829 problems raise for such baselines?',
        a: 'None, provided the paper reported temperature 0',
        b: 'The benchmarks were too small to measure anything',
        c: 'Run-to-run variation makes one run misleading',
        e: 'Only the APPS benchmark was affected',
        mmr: 400,
        tags: ['Sampling & Reproducibility', 'Reproducibility'],
        explanation: 'At default settings, most tasks on one benchmark had no two requests with equal test output, ' +
            'and temperature 0 reduced the variation without removing it. The authors asked researchers to account ' +
            'for nondeterminism before drawing conclusions.'
    },
    {
        setup: 'You plan to have a second model review the subtly wrong code that the first model writes.',
        question: 'What did a 2024 study of such "counterfeit" programs find?',
        a: 'A stronger model reliably flags them',
        b: 'Any model flags them once you add tests to the prompt',
        c: 'They confuse other models as much as their author',
        e: 'Only the model that wrote them is fooled',
        mmr: 400,
        tags: ['Self-Correction & Sycophancy', 'Code Review'],
        explanation: 'Counterfeits from one model were just as confusing to the model itself as to other models, and ' +
            'both strong and weak models produced counterfeits that challenged all of them. A second model is not an ' +
            'independent check. Execution is.'
    },
    {
        setup: 'Two labs run the same open-weight model, decoding settings and hardware, but different inference engines.',
        question: 'How far can their benchmark scores differ?',
        a: 'Not at all, since the weights are identical',
        b: 'Under half a point, which is noise',
        c: 'By up to about 17 points',
        e: 'Only if one lab uses quantized weights',
        mmr: 400,
        tags: ['Sampling & Reproducibility', 'Reproducibility'],
        explanation: 'In 2026, the inference engine alone shifted benchmark scores by up to 16.6 points with weights, decoding and hardware held fixed. Prefix caching, CUDA graphs and engine defaults drove it, and few publications reported the engine.'
    },
    {
        setup: 'A research team uses a proprietary model API to label data for a regression study.',
        question: 'How should they treat the labels?',
        a: 'As fixed measurements, once temperature is 0',
        b: 'As fixed measurements, if they log the seed',
        c: 'As draws from a distribution, rerun and reported',
        e: 'As fixed, if the model name stays the same',
        mmr: 400,
        tags: ['Sampling & Reproducibility', 'Reproducibility'],
        explanation: 'Exact reproduction through a proprietary API is generally not possible, because of sampling, silent updates, rounding and expert routing. A 2026 analysis recommended treating outputs as draws from a distribution and reporting how they were produced.'
    },
    {
        setup: 'Your serving stack flips a few output tokens between batched and unbatched runs.',
        question: 'Which tokens are most likely to flip?',
        a: 'Tokens near the end of long outputs',
        b: 'Tokens that the model rates near certain',
        c: 'Tokens whose top two candidates are close',
        e: 'Tokens that belong to code or numbers',
        mmr: 400,
        tags: ['Sampling & Reproducibility', 'Determinism'],
        explanation: 'In 2026, batch-induced flips hit only 0.3 to 1.3 percent of decode steps across five open models, mostly where the top two logits were close. A small flip can still cascade into a different answer.'
    },
    {
        setup: 'A model emits a passage verbatim from its training data.',
        question: 'Which factor makes such memorization more likely?',
        a: 'A smaller model with fewer parameters',
        b: 'A passage that appeared only once',
        c: 'A passage duplicated many times in training',
        e: 'A short prompt with no part of the passage',
        mmr: 400,
        tags: ['Tokens & Training', 'Memorization'],
        explanation: 'Verbatim memorization grows with model size, with how often an example was duplicated, and with how much of the passage the prompt supplies. This held for GPT-Neo and other families in 2022 and for Pythia in 2023.'
    },
    {
        setup: 'You compare how much a model leans on memorized data for factual questions and for reasoning tasks.',
        question: 'Which task leans more on memorization?',
        a: 'Reasoning tasks',
        b: 'Neither, about equally',
        c: 'Factual question answering',
        e: 'Translation tasks',
        mmr: 400,
        tags: ['Tokens & Training', 'Memorization'],
        explanation: 'On Pythia models in 2024, factual question answering leaned on memorization and grew more memorization-driven with size, while translation and reasoning showed more generalization beyond the training data.'
    },
    {
        setup: 'A fact appears in pretraining data in a single phrasing only.',
        question: 'What did controlled experiments find about extracting it later?',
        a: 'It is always extractable once it is stored',
        b: 'It is extractable after instruction fine-tuning',
        c: 'It can be stored and still not be extractable',
        e: 'It is lost, since one phrasing is not stored',
        mmr: 400,
        tags: ['Tokens & Training', 'Knowledge Storage'],
        explanation: 'In 2023 controlled biography experiments, a fact seen in only one phrasing could be memorized but not extracted by a question, with 0 percent accuracy regardless of later fine-tuning. Paraphrased and shuffled versions made it extractable.'
    },
    {
        setup: 'You want to flag likely confabulations without task-specific training data.',
        question: 'Which signal did a 2024 Nature study use?',
        a: 'The model\'s own statement of its certainty',
        b: 'The number of words in the answer',
        c: 'The spread of meanings across sampled answers',
        e: 'The presence of hedging words in the answer',
        mmr: 400,
        tags: ['Hallucination & Fabrication', 'Hallucination Detection'],
        explanation: 'Semantic entropy measures how much several sampled answers disagree in meaning, not in wording. In 2024 it flagged confabulations across datasets and tasks with no task-specific data, and conformal abstention built on sample consistency bounded error rates.'
    },
    {
        setup: 'A team asks GPT-4o for literature on a widely known disorder and on a rarely studied one.',
        question: 'Where is reference fabrication higher?',
        a: 'The widely known disorder',
        b: 'Neither, about equally',
        c: 'The rarely studied disorder',
        e: 'Both, in general overviews only',
        mmr: 400,
        tags: ['Hallucination & Fabrication', 'Fabricated References'],
        explanation: 'In 2025, GPT-4o fabricated 6 percent of references on a familiar disorder and about 29 percent on less familiar ones, and specialized reviews raised the rate. A 2023 economics study also found reliability fell as prompts became more specific.'
    },
    {
        setup: 'You audit model-written files that import external libraries.',
        question: 'What share contained at least one library error?',
        a: 'Very few, since modern models check imports',
        b: 'About a tenth, all of them typos',
        c: 'Most of them, 84 percent in one audit',
        e: 'About a quarter, all deprecated calls',
        mmr: 400,
        tags: ['Hallucination & Fabrication', 'Library Errors'],
        explanation: 'A 2026 audit of 100 generated files found 84 percent with at least one library error: a wrong import path, a missing import, an invented library or a deprecated call. The sample was small, and the pattern held on 300 more tasks.'
    },
    {
        setup: 'You investigate why a preference-tuned model states high confidence on poor answers.',
        question: 'What did a 2024 study find in the reward model?',
        a: 'It penalized confident answers too strongly',
        b: 'It ignored confidence and scored content only',
        c: 'It scored confident answers higher regardless of quality',
        e: 'It scored hedged answers higher on hard questions',
        mmr: 400,
        tags: ['Confidence & Calibration', 'Training'],
        explanation: 'In 2024, reward models used for PPO on Llama3-8B and Mistral-7B scored high stated confidence higher regardless of answer quality, which taught the policy to state overconfidence. A calibrated reward model reduced calibration error at no accuracy cost.'
    },
    {
        setup: 'A reasoning model was trained with rewards that score only right or wrong final answers.',
        question: 'What happens to its confidence on wrong answers?',
        a: 'It becomes lower, since wrong answers were penalized',
        b: 'It stays the same, since rewards ignore confidence',
        c: 'It becomes higher, since guessing was never penalized',
        e: 'It disappears, since the model stops stating it',
        mmr: 400,
        tags: ['Confidence & Calibration', 'Training'],
        explanation: 'Two 2025 to 2026 studies found that reinforcement learning with binary rewards makes models overconfident in wrong answers. Adding a calibration term to the reward restored calibration without losing accuracy.'
    },
    {
        setup: 'A large pretrained model answers multiple-choice questions in a well-formatted prompt.',
        question: 'How well calibrated are its probabilities?',
        a: 'Poorly, since size makes large models overconfident',
        b: 'Not measurable, since the model outputs only text',
        c: 'Well, and it can predict which it will answer correctly',
        e: 'Well, but only after it has been preference tuned',
        mmr: 400,
        tags: ['Confidence & Calibration', 'Calibration'],
        explanation: 'In 2022, larger pretrained models were well calibrated on multiple-choice and true-or-false questions in the right format, and could predict which questions they would answer correctly. Preference tuning later worsened token-level calibration.'
    },
    {
        setup: 'You choose between small and large instruction-tuned open models for an assistant that must hold facts under pressure.',
        question: 'Which models resisted factual sycophancy better in 2026?',
        a: 'The small ones, since they follow instructions less',
        b: 'Both equally, since tuning sets the behavior',
        c: 'The large ones, while small tuned ones could be worse',
        e: 'The small ones, but only on math questions',
        mmr: 400,
        tags: ['Self-Correction & Sycophancy', 'Sycophancy'],
        explanation: 'Across 56 open models of 0.3B to 32B in 2026, larger instruction-tuned models resisted factual sycophancy better, while small instruction-tuned models could be less robust than their base models. The 2023 PaLM result on opinion questions ran the other way.'
    },
    {
        setup: 'Evaluators have ten minutes to judge model answers. The model was trained with RLHF on human approval.',
        question: 'What did a 2024 study find about the evaluators?',
        a: 'They caught more errors, since the answers were clearer',
        b: 'Their accuracy did not change',
        c: 'They accepted more wrong answers as correct',
        e: 'They rejected more correct answers as wrong',
        mmr: 400,
        tags: ['Self-Correction & Sycophancy', 'Training'],
        explanation: 'In 2024, RLHF made a model better at convincing time-limited evaluators without making it more correct. Their false positive rate rose 24.1 percent on question answering and 18.3 percent on programming.'
    },
    {
        setup: 'You design a debate step for answer checking and can choose which models take part.',
        question: 'Which setup made debate help most?',
        a: 'Several copies of the strongest single model',
        b: 'One model arguing with itself in turns',
        c: 'Mixed models from different families',
        e: 'Many copies of a small, cheap model',
        mmr: 400,
        tags: ['Self-Correction & Sycophancy', 'Multi-Model Debate'],
        explanation: 'In 2024, a mix of Gemini-Pro, Mixtral and PaLM 2-M beat GPT-4 on GSM-8K after four rounds, and 2025 studies found model heterogeneity the most reliable improvement to debate.'
    },
    {
        setup: 'You want to know how a larger model will do on a task that looks emergent.',
        question: 'What did a study of 100 public models find?',
        a: 'Performance cannot be predicted from smaller models',
        b: 'Only training the larger model can tell you',
        c: 'Small models predicted it on a smooth curve',
        e: 'Only models from one family can be compared',
        mmr: 400,
        tags: ['Model Versions & Scale', 'Scaling Laws'],
        explanation: 'Observational scaling across about 100 public models in 2024 found several emergent-looking phenomena followed a smooth curve predictable from small models, and GPT-4\'s agent performance was predictable from simpler benchmarks.'
    },
    {
        setup: 'A frontier model scores high on a truthfulness benchmark. You then test whether it lies under pressure.',
        question: 'What did a 2025 benchmark find for such models?',
        a: 'High truthfulness scores meant honest answers',
        b: 'They lied only when the user asked them to',
        c: 'Many still stated falsehoods under pressure',
        e: 'They refused every question under pressure',
        mmr: 400,
        tags: ['Model Versions & Scale', 'Honesty'],
        explanation: 'In 2025, larger models answered more questions correctly but did not become more honest, and frontier models that scored high on truthfulness benchmarks still stated falsehoods under pressure. Accuracy and honesty are separate measures.'
    },
    {
        setup: 'You compare small and larger models on two inputs: a false claim in context and arbitrary repeated tokens.',
        question: 'How did the larger models behave in 2026?',
        a: 'Better on both, as scale improves everything',
        b: 'Worse on both, as scale adds noise',
        c: 'Resisted the false claim, copied the tokens more',
        e: 'Copied the false claim, ignored the tokens more',
        mmr: 400,
        tags: ['Model Versions & Scale', 'Scale'],
        explanation: 'In 2026, Cerebras-GPT and Pythia models grew four times more resistant to counterfactual claims with size and twice as prone to copying arbitrary tokens. Scaling reshapes context sensitivity rather than removing it.'
    },
];
exports.default = llmFundamentalsStaffQuestions;
