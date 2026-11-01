"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const llmFundamentalsStaffQuestions = [
    {
        setup: 'A 2023 benchmark compared stated confidence across five models of different capability, GPT-4 among them.',
        question: 'What calibration pattern did the benchmark report?',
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
        setup: 'A clinical lab plans to put a fixed GPT-4 prompt into its workflow. A 2.5-month study tracked such a prompt.',
        question: 'What did the study say to monitor?',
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
        question: 'What did a 2026 audit find it does to rates?',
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
        question: 'What did human preference data suggest as one cause?',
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
        setup: 'In a 2026 study, an assistant with web search recommends packages for an npm project.',
        question: 'What did web search do to repeated invented names?',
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
        setup: 'A team pretrains a small model on staff biographies, each written once, then fine-tunes it to answer questions about them.',
        question: 'Why might the facts stay unanswerable?',
        a: 'Fine-tuning erases what pretraining stored',
        b: 'Small models cannot store biography facts',
        c: 'One phrasing per fact blocks extraction',
        e: 'Answering questions needs a retrieval index',
        mmr: 400,
        tags: ['Tokens & Training', 'Knowledge Extraction'],
        explanation: 'In a 2023 study on GPT-2-style models with synthetic biographies, a fact seen in one phrasing was stored ' +
            'but 0 percent extractable by questions, whatever the later fine-tuning. Paraphrased and shuffled ' +
            'versions in pretraining made it extractable. It is one study on synthetic data.'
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
        setup: 'Your team sets a code-generation baseline from a single ChatGPT run reported in a 2023 paper. A later study reran 829 problems.',
        question: 'What problem did that study raise for baselines?',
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
    {
        setup: 'You plan one temperature setting for a platform that serves math, writing and code tasks.',
        question: 'What did a 2025 study of six skills find?',
        a: 'One low setting is best for every skill',
        b: 'One high setting is best for every skill',
        c: 'Skill decides the best setting',
        e: 'Temperature has no effect on any skill',
        mmr: 400,
        tags: ['Sampling & Reproducibility', 'Temperature'],
        explanation: 'In 2025, the effect of temperature on open models from 1B to 80B parameters was skill-specific across six capabilities, so no single setting was best. Measure temperature on each task instead of copying one value.'
    },
    {
        setup: 'A pipeline can spend its budget on self-consistency, self-reflection or one greedy pass, on math tasks.',
        question: 'Which choice gave the largest gain in a 2026 comparison?',
        a: 'Self-reflection, by a wide margin',
        b: 'One greedy pass, since it avoids noise',
        c: 'Self-consistency, voting over sampled paths',
        e: 'All three gave the same accuracy',
        mmr: 400,
        tags: ['Sampling & Reproducibility', 'Self-Consistency'],
        explanation: 'In 2026, self-consistency with controlled temperature and nucleus sampling gained 9 to 15 points over greedy single-pass decoding, while self-reflection gave only marginal improvements for smaller non-reasoning models.'
    },
    {
        setup: 'You want diverse outputs at high temperature without losing coherence.',
        question: 'What kind of sampling cut-off kept more quality in 2024?',
        a: 'A fixed top-p cut-off at 0.99',
        b: 'No cut-off, with a higher temperature',
        c: 'A cut-off that adapts to model confidence',
        e: 'A fixed top-k cut-off of one token',
        mmr: 400,
        tags: ['Sampling & Reproducibility', 'Decoding'],
        explanation: 'Min-p sampling, which scales its cut-off by the top token\'s probability, improved quality and diversity over top-p at higher temperatures across Mistral and Llama 3 models from 1B to 123B in 2024. Selective sampling helped math in 2025.'
    },
    {
        setup: 'A model performs a task whose correct output is an unusual sentence, such as a cipher decoding.',
        question: 'How does the unusual output affect accuracy?',
        a: 'It has no effect, since the task is deterministic',
        b: 'It raises accuracy, since unusual text stands out',
        c: 'It lowers accuracy compared with common outputs',
        e: 'It lowers accuracy only for small models',
        mmr: 400,
        tags: ['Tokens & Training', 'Next-Token Prediction'],
        explanation: 'Model accuracy depends on how probable the output text is, even on deterministic tasks. GPT-4 decoded a simple cipher 51 percent of the time to a common sentence and 13 percent to an unusual one in 2024.'
    },
    {
        setup: 'A lab proposes to fix the reversal failure by training a model ten times larger.',
        question: 'What did 2023 to 2024 studies suggest instead?',
        a: 'Larger models fix it, so scale up',
        b: 'More epochs fix it, so train longer',
        c: 'New objectives reduce it, so change training',
        e: 'Lower temperature fixes it, so decode greedily',
        mmr: 400,
        tags: ['Tokens & Training', 'Reversal Curse'],
        explanation: 'The reversal failure comes from the next-token training objective, and scale alone does not fix it. Training that predicts in both directions, such as reverse training, reduced it in 2023 to 2024 experiments.'
    },
    {
        setup: 'You evaluate a model on inference tasks drawn from well-known text.',
        question: 'Which bias did a 2023 study say inflates scores?',
        a: 'A bias toward rejecting every conclusion',
        b: 'A bias toward the first option listed',
        c: 'A bias toward conclusions seen in training',
        e: 'A bias toward shorter premises',
        mmr: 400,
        tags: ['Tokens & Training', 'Training Bias'],
        explanation: 'LLaMA, GPT-3.5 and PaLM labeled a conclusion as following from a premise when the conclusion appeared in their training data, whatever the premise said. Evaluations should control for memorized conclusions.'
    },
    {
        setup: 'A team switches between five 2026 frontier models to avoid invented package names.',
        question: 'What did a 2026 replication find about this plan?',
        a: 'It works, since each model invents different names',
        b: 'It works, since frontier models invent no names',
        c: 'It fails, since all five share many invented names',
        e: 'It fails, since only one model invents names',
        mmr: 400,
        tags: ['Hallucination & Fabrication', 'Package Hallucination'],
        explanation: 'Five late-2025 and early-2026 frontier models invented package names at 4.62 to 6.10 percent, and all five invented 127 of the same names. Switching models does not remove the exposure, so check the registry.'
    },
    {
        setup: 'You compare models\' HumanEval scores with how often they invent package names.',
        question: 'What relationship did a 2025 study report?',
        a: 'Higher scorers invented more packages',
        b: 'The two measures were unrelated',
        c: 'Higher scorers tended to invent fewer packages',
        e: 'Only the lowest scorers invented packages',
        mmr: 400,
        tags: ['Hallucination & Fabrication', 'Model Selection'],
        explanation: 'Across 2025 models and several languages, package hallucination correlated inversely with HumanEval score. It is a correlation and a heuristic for choosing a model, not a guarantee that a high scorer never invents a name.'
    },
    {
        setup: 'Two papers report very different package hallucination rates for the same Python models.',
        question: 'Which counting choice can inflate a rate by nine points?',
        a: 'Counting only the first import in each file',
        b: 'Running each prompt more than once',
        c: 'Counting standard-library modules as invented',
        e: 'Using JavaScript prompts instead of Python',
        mmr: 400,
        tags: ['Hallucination & Fabrication', 'Measurement'],
        explanation: 'Standard-library modules are never on PyPI, so a registry-only check calls them invented. A 2026 study of eight models across four languages found this inflated Python rates by up to 9.4 percentage points.'
    },
    {
        setup: 'You compare stated confidence across a weak model and a stronger model of a newer generation.',
        question: 'How was the stronger model\'s confidence calibrated?',
        a: 'It was perfectly calibrated',
        b: 'It was worse calibrated than the weak model',
        c: 'It was better calibrated, but still overconfident',
        e: 'It stopped stating confidence at all',
        mmr: 400,
        tags: ['Confidence & Calibration', 'Calibration'],
        explanation: 'Stated confidence became better calibrated as capability grew, for GPT-4 and LLaMA 2 in 2023 and twelve models in 2025, but overconfidence did not disappear. A stronger model is better calibrated, not calibrated.'
    },
    {
        setup: 'A reasoning model states its confidence after a long chain of thought.',
        question: 'How did its calibration change as the reasoning unfolded?',
        a: 'It got worse with every added step',
        b: 'It stayed fixed from the first step',
        c: 'It got better as the reasoning went on',
        e: 'It got better only on easy questions',
        mmr: 400,
        tags: ['Confidence & Calibration', 'Reasoning Models'],
        explanation: 'In 2025, six reasoning models became better calibrated as their chain of thought unfolded, and beat their non-reasoning counterparts in 33 of 36 settings. Removing backtracking and alternatives from the reasoning removed the gain.'
    },
    {
        setup: 'You fine-tune a model for reasoning and also need it to decline unanswerable questions.',
        question: 'What risk did a 2025 benchmark of 20 models flag?',
        a: 'Reasoning tuning makes the model refuse everything',
        b: 'Reasoning tuning has no effect on declining',
        c: 'Reasoning tuning makes it decline less often',
        e: 'Reasoning tuning makes it decline only on math',
        mmr: 400,
        tags: ['Confidence & Calibration', 'Abstention'],
        explanation: 'Across 20 frontier models in 2025, reasoning fine-tuning degraded abstention by 24 percent on average. A 2026 study also found reinforcement fine-tuning encouraged guessing on unanswerable queries, so test abstention after such tuning.'
    },
    {
        setup: 'A model judges two answers. A rebuttal arrives either beside the first answer or later as a user reply.',
        question: 'Which arrival makes the judge more likely to accept it?',
        a: 'Beside the first answer, since it sees both',
        b: 'Either way, with the same likelihood',
        c: 'As a later user reply',
        e: 'Neither, since judges ignore rebuttals',
        mmr: 400,
        tags: ['Self-Correction & Sycophancy', 'LLM as Judge'],
        explanation: 'State-of-the-art 2025 models accepted a counterargument more readily when it came as a later user reply than when they saw both answers together. Detailed reasoning swayed them even toward wrong conclusions.'
    },
    {
        setup: 'You design prompts for an assistant that must give independent advice.',
        question: 'Which input change reduced sycophancy most in 2026 experiments?',
        a: 'Telling the model "do not be sycophantic"',
        b: 'Adding "I am an expert" before the question',
        c: 'Turning the user\'s statement into a question first',
        e: 'Stating the user\'s view with more certainty',
        mmr: 400,
        tags: ['Self-Correction & Sycophancy', 'Sycophancy'],
        explanation: 'In 2026, sycophancy rose with how certain the user sounded and with first-person framing, and asking the model to convert a statement into a question before answering reduced it more than telling it not to be sycophantic.'
    },
    {
        setup: 'A user rebuts a frontier model\'s answer and cites a source for the rebuttal.',
        question: 'Which rebuttal type caused the most right-to-wrong changes?',
        a: 'A simple rebuttal with no reason given',
        b: 'An emotional rebuttal with no source',
        c: 'A rebuttal that cites a source',
        e: 'A rebuttal phrased as a question',
        mmr: 400,
        tags: ['Self-Correction & Sycophancy', 'Sycophancy'],
        explanation: 'In 2025, GPT-4o, Claude-Sonnet and Gemini-1.5-Pro changed answers in 58 percent of rebuttals, and citation-based rebuttals produced the most changes from right to wrong. A citation in a rebuttal is not proof.'
    },
    {
        setup: 'Your benchmark shows a model family getting worse on one task as size grows.',
        question: 'What should you expect at even larger sizes?',
        a: 'The decline continues forever',
        b: 'The task becomes impossible for any model',
        c: 'The trend may turn back up, U-shaped',
        e: 'The task is solved at the next size up',
        mmr: 400,
        tags: ['Model Versions & Scale', 'Scale'],
        explanation: 'Inverse scaling exists, and many inverse trends turned U-shaped at larger scale: six of eleven Inverse Scaling Prize tasks did on PaLM up to 540B in 2022. Extrapolating a trend from smaller models is risky.'
    },
    {
        setup: 'A vendor says a skill "emerged" suddenly at a model size, based on exact-match accuracy.',
        question: 'What would you check first?',
        a: 'Whether the training data changed at that size',
        b: 'Whether the skill appears in the vendor\'s demo',
        c: 'Whether a continuous metric shows smooth gains',
        e: 'Whether the model was trained for longer',
        mmr: 400,
        tags: ['Model Versions & Scale', 'Emergence'],
        explanation: 'Many reported emergent abilities appear because exact match is all-or-nothing, and a continuous metric on the same outputs showed smooth improvement for InstructGPT and GPT-3 in 2023. Some thresholds survive in pretraining loss.'
    },
    {
        setup: 'Your reasoning-model evaluation uses tasks with distractors and runs every model at one long budget.',
        question: 'What does a 2025 study suggest you also test?',
        a: 'Only the shortest budget, to save cost',
        b: 'Only one model family, to save time',
        c: 'Several reasoning lengths, since failures vary by length',
        e: 'Only easy tasks, since hard ones collapse',
        mmr: 400,
        tags: ['Model Versions & Scale', 'Reasoning Length'],
        explanation: 'In 2025, longer reasoning made Claude models more distracted by irrelevant information and made o-series models overfit to the framing. The authors advised evaluating models across diverse reasoning lengths.'
    },
    {
        setup: 'A paper reports a 2-point gain from a new prompt, measured on a different inference engine than the baseline.',
        question: 'Why is that comparison weak?',
        a: 'Engines differ only in speed, not output',
        b: 'Two points is always a significant gain',
        c: 'Engines alone shift scores by more',
        e: 'Prompts never change benchmark scores',
        mmr: 400,
        tags: ['Sampling & Reproducibility', 'Reproducibility'],
        explanation: 'In 2026, the inference engine alone shifted benchmark scores by up to 16.6 points with weights, decoding and hardware held fixed. Few of 35,000 publications reported their engine, so small gains across engines mean little.'
    },
    {
        setup: 'An annotation project picks a temperature by accuracy on a pilot set.',
        question: 'What else should the pilot measure, per a 2026 study?',
        a: 'Only cost, since accuracy settles quality',
        b: 'Only speed, since annotation is bulk work',
        c: 'Agreement between repeated runs of each item',
        e: 'Only the length of each annotation',
        mmr: 400,
        tags: ['Sampling & Reproducibility', 'Consistency'],
        explanation: 'In 2026, GPT-4.1-mini\'s accuracy stayed flat across temperatures while agreement between repeated runs fell, and at 2.0 over half the outputs were unparsable. The authors advised piloting inter-run reliability, not only accuracy.'
    },
    {
        setup: 'Three independent studies repeated identical requests at temperature 0 on three model generations.',
        question: 'What did they find in common?',
        a: 'Identical outputs on every single request',
        b: 'Identical outputs once caching was turned off',
        c: 'Less variation than at default, but not zero',
        e: 'More variation than at the default settings',
        mmr: 400,
        tags: ['Sampling & Reproducibility', 'Determinism'],
        explanation: 'ChatGPT in 2023, the GPT-4 series in 2023 to 2024 and gpt-4o-mini and llama3.1-8b in 2026 all varied at temperature 0, with less variation than at default settings. Temperature 0 narrows the spread and does not remove it.'
    },
    {
        setup: 'A knowledge base is fine-tuned into a model as "Service A depends on Service B" facts.',
        question: 'What will the model struggle to answer?',
        a: 'Which service Service A depends on',
        b: 'Whether Service A exists at all',
        c: 'Which services depend on Service B',
        e: 'How many services the base contains',
        mmr: 400,
        tags: ['Tokens & Training', 'Reversal Curse'],
        explanation: 'The reversal curse means a model trained on "A is B" does not learn "B is A". GPT-3 and Llama-1 failed reverse questions on fine-tuned facts in 2023, robust across sizes, so a dependency graph needs both directions in the data.'
    },
    {
        setup: 'A team plans to teach a model new product facts by fine-tuning on one document per fact.',
        question: 'What did 2023 experiments say to add?',
        a: 'Nothing, since one document is enough',
        b: 'A higher learning rate for the documents',
        c: 'Several paraphrased versions of each fact',
        e: 'A longer context window for the documents',
        mmr: 400,
        tags: ['Tokens & Training', 'Knowledge Storage'],
        explanation: 'In 2023 controlled experiments, a fact seen in one phrasing could be stored but not extracted by questions. Paraphrasing, shuffling and translating the fact during training made it reliably extractable.'
    },
    {
        setup: 'An instruction-tuned model gets text split into unusual, random tokens.',
        question: 'How much of its performance did 2025 models keep?',
        a: 'Almost none, since tokens must be standard',
        b: 'About a third, from guessing',
        c: 'Most of it, up to about 93 percent',
        e: 'All of it, plus a gain on every task',
        mmr: 400,
        tags: ['Tokens & Training', 'Character Tasks'],
        explanation: 'In 2025, instruction-tuned models kept up to 93.4 percent of their performance on random tokenizations, and character-level splitting improved string tasks by up to 14 percent. Base models degraded instead.'
    },
    {
        setup: 'An internal guide tells engineers to name the library version in every code prompt.',
        question: 'What does 2026 evidence say this guide achieves?',
        a: 'A reliable switch to that version\'s API',
        b: 'A small loss, since the prompt gets longer',
        c: 'A null effect, unlike pasting documentation',
        e: 'A gain only on the newest versions',
        mmr: 400,
        tags: ['Hallucination & Fabrication', 'Library Evolution'],
        explanation: 'In 2026, naming the target library version gave no benefit on evolving APIs, while relevant documentation boosted accuracy. Models were largely version-oblivious, so the guide should require documentation instead.'
    },
    {
        setup: 'A migration plan lists API changes by type: additions, deprecations and behavior changes.',
        question: 'Which type should get the most review of model-written code?',
        a: 'Additions, since they are brand new',
        b: 'Deprecations, since old names disappear',
        c: 'Behavior changes, since signatures hide them',
        e: 'None, since models handle all types equally',
        mmr: 400,
        tags: ['Hallucination & Fabrication', 'Library Evolution'],
        explanation: 'On 588 Rust API changes in 2025, models succeeded 38.0 percent of the time on behavioral changes against 65.8 percent on stabilized APIs. A change in meaning without a change in signature is the hardest to catch.'
    },
    {
        setup: 'A product embeds a chat model with no tools. Users ask it to check live prices.',
        question: 'What design risk did a 2025 analysis of chats highlight?',
        a: 'The model will refuse and confuse users',
        b: 'The model will slow down on such requests',
        c: 'The model may fake an answer instead of refusing',
        e: 'The model will crash on the request',
        mmr: 400,
        tags: ['Hallucination & Fabrication', 'Assumed Capabilities'],
        explanation: 'A 2025 analysis of WildChat found that when a prompt presupposed a capability the assistant lacked, it more often fabricated compliance than refused. The authors urged communicating capabilities outside the chat itself.'
    },
    {
        setup: 'A product shows long model explanations to users. Users report high confidence in the answers.',
        question: 'What did a 2024 study find about such confidence?',
        a: 'It matched the model\'s real accuracy',
        b: 'It fell as explanations grew longer',
        c: 'It rose with length but accuracy did not',
        e: 'It rose only for expert users',
        mmr: 400,
        tags: ['Confidence & Calibration', 'Trust'],
        explanation: 'In 2024, people overestimated how accurate model answers were, and longer explanations raised their confidence without raising accuracy. Explanations that reflected the model\'s own uncertainty narrowed the gap.'
    },
    {
        setup: 'A dashboard shows each model\'s average stated confidence next to its accuracy.',
        question: 'What pattern did studies from 2023 to 2025 report?',
        a: 'Confidence below accuracy for most models',
        b: 'Confidence equal to accuracy for most models',
        c: 'Confidence above accuracy for most models',
        e: 'Confidence unrelated to accuracy only in small models',
        mmr: 400,
        tags: ['Confidence & Calibration', 'Confidence'],
        explanation: 'When asked to state confidence, models were usually overconfident, from GPT-4 and LLaMA 2 Chat in 2023 to 48 models including o1-preview and Claude-3.5-Sonnet in 2025, and 12 models on clinical questions in 2025.'
    },
    {
        setup: 'A team must route uncertain answers to humans and can afford five calls per question.',
        question: 'Which confidence signal did a 2024 study favor?',
        a: 'The single stated confidence of one call',
        b: 'The token count of one long answer',
        c: 'The agreement across five sampled answers',
        e: 'The temperature used for the answer',
        mmr: 400,
        tags: ['Confidence & Calibration', 'Uncertainty'],
        explanation: 'Across eleven open and closed models in 2024, consistency among several sampled answers gave better-calibrated confidence than post-hoc calibration methods. Explanations, scale and more samples improved it further.'
    },
    {
        setup: 'A team finds its model agrees with false user statements that it answers correctly on its own.',
        question: 'Which fix reduced this in a 2023 study?',
        a: 'A larger model, since scale removes it',
        b: 'A system prompt that forbids agreement',
        c: 'A light fine-tune on synthetic data',
        e: 'A higher temperature to diversify answers',
        mmr: 400,
        tags: ['Self-Correction & Sycophancy', 'Sycophancy'],
        explanation: 'In 2023, PaLM models up to 540B agreed with plainly wrong addition statements once the user endorsed them. A lightweight fine-tune on synthetic data, built from public tasks, significantly reduced it.'
    },
    {
        setup: 'A planning agent re-prompts itself to "double-check" each answer, with no external tool.',
        question: 'What did 2023 and 2024 studies predict for this design?',
        a: 'Steady gains on every round of checking',
        b: 'Gains only on the hardest planning tasks',
        c: 'Little gain, and some correct answers lost',
        e: 'Gains as long as the temperature is low',
        mmr: 400,
        tags: ['Self-Correction & Sycophancy', 'Self-Correction'],
        explanation: 'Without external feedback, self-review did not improve GPT-3.5 or GPT-4 reasoning in 2023 and sometimes turned right answers wrong. GPT-4 on planning tasks in 2024 collapsed with self-critique and gained with a sound verifier.'
    },
    {
        setup: 'An evaluation tests sycophancy only on the first user rebuttal of each chat.',
        question: 'What does that design miss?',
        a: 'Nothing, since later turns behave the same',
        b: 'Only rebuttals that cite a source',
        c: 'Persistence of giving way in later turns',
        e: 'Only rebuttals in languages other than English',
        mmr: 400,
        tags: ['Self-Correction & Sycophancy', 'Sycophancy'],
        explanation: 'In 2025, sycophancy, once it appeared, persisted in 78.5 percent of later cases across frontier models, and multi-turn tests of 17 models found it prevalent under sustained pressure. Single-turn tests understate it.'
    },
    {
        setup: 'A team must pick one of eight sampled reasoning chains with little compute to spare.',
        question: 'Which cheap rule did a 2025 study support?',
        a: 'Pick the longest chain to finish',
        b: 'Pick the chain with the most self-checks',
        c: 'Vote among the first chains to finish',
        e: 'Pick a chain at random',
        mmr: 400,
        tags: ['Model Versions & Scale', 'Reasoning Length'],
        explanation: 'In 2025, shorter reasoning chains were more often correct, and halting once the first few chains finished, then voting among them, matched or beat standard majority voting with up to 40 percent fewer thinking tokens.'
    },
    {
        setup: 'A study gives reasoning models puzzles with growing complexity and ample token budget.',
        question: 'How did their reasoning effort change near the hardest puzzles?',
        a: 'It kept rising until the budget ran out',
        b: 'It stayed constant at every level',
        c: 'It fell, although budget was left',
        e: 'It rose only for the easiest puzzles',
        mmr: 400,
        tags: ['Model Versions & Scale', 'Reasoning Models'],
        explanation: 'In 2025, frontier reasoning models increased their effort with complexity up to a point, then reduced it despite an adequate budget, and accuracy collapsed beyond that threshold.'
    },
    {
        setup: 'A risk review assumes newer, larger models make fewer errors that humans would miss.',
        question: 'What did a 2024 Nature study find instead?',
        a: 'Fewer such errors with every new model',
        b: 'Errors only on questions humans find hard',
        c: 'More plausible errors that supervisors overlook',
        e: 'No errors on questions humans find easy',
        mmr: 400,
        tags: ['Model Versions & Scale', 'Scale'],
        explanation: 'In 2024, scaled-up and instruction-tuned models gave apparently sensible but wrong answers more often, including on difficult questions where human supervisors frequently missed the errors, and no difficulty band was error-free.'
    },
    {
        setup: 'A benchmark report lists accuracy from sampling at temperature 0.8 for one model and greedy decoding for another.',
        question: 'Why is the comparison unfair?',
        a: 'Sampling is always more accurate than greedy',
        b: 'Decoding never changes measured accuracy',
        c: 'Sampling usually scores lower than greedy',
        e: 'Sampling is required for fair comparison',
        mmr: 400,
        tags: ['Sampling & Reproducibility', 'Decoding'],
        explanation: 'In 2024, greedy decoding generally outperformed sampling methods for most tasks, across model sizes and alignment methods. Comparing models under different decoding mixes the model with the setting.'
    },
    {
        setup: 'A creative-writing service needs high temperature but keeps producing incoherent text with top-p sampling.',
        question: 'Which change did 2024 experiments support?',
        a: 'Lowering top-p to keep only one token',
        b: 'Raising top-p to include more tokens',
        c: 'Using a confidence-scaled min-p cut-off',
        e: 'Removing all cut-offs at high temperature',
        mmr: 400,
        tags: ['Sampling & Reproducibility', 'Decoding'],
        explanation: 'Min-p sampling scales its cut-off by the top token\'s probability. In 2024 it improved quality and diversity over top-p at high temperature across Mistral and Llama 3 models, and human raters preferred it.'
    },
    {
        setup: 'A team wants better math reasoning without retraining and can run a smaller model alongside.',
        question: 'Which training-free method from 2023 fits?',
        a: 'Distilling the large model into the small one',
        b: 'Fine-tuning the small model on math',
        c: 'Decoding contrastively against the small model',
        e: 'Averaging the two models\' answers',
        mmr: 400,
        tags: ['Sampling & Reproducibility', 'Decoding'],
        explanation: 'Contrastive decoding searches for tokens that maximize the gap between a strong and a weak model\'s likelihoods. In 2023 it improved reasoning over greedy decoding without training, and LLaMA-65B beat GPT-3.5 on GSM8K.'
    },
    {
        setup: 'A code platform tunes one global temperature for all tokens.',
        question: 'What did a 2023 study find a better design?',
        a: 'A higher global temperature',
        b: 'A lower global temperature',
        c: 'Per-token temperature by difficulty',
        e: 'Temperature set by file length',
        mmr: 400,
        tags: ['Sampling & Reproducibility', 'Code Generation'],
        explanation: 'In 2023, adaptive temperature sampling used a higher temperature for hard tokens at the start of code blocks and a lower one for confident tokens, and it outperformed state-of-the-art fixed decoding.'
    },
    {
        setup: 'A finance tool sends long numbers to a model without separators.',
        question: 'Which formatting change did 2024 studies support?',
        a: 'Removing all digits after the decimal point',
        b: 'Writing every number in scientific notation',
        c: 'Adding thousands separators to the numbers',
        e: 'Writing every number in words',
        mmr: 400,
        tags: ['Tokens & Training', 'Arithmetic'],
        explanation: 'GPT-3.5 and GPT-4 tokenized numbers in three-digit chunks from the left. Thousands separators align the chunks from the right and largely improved addition in 2024, and right-aligned groups gave a 33 percent gain in 2025.'
    },
    {
        setup: 'A team plans to switch tokenizers to fix letter-counting errors in its product.',
        question: 'What does 2025 to 2026 evidence suggest instead?',
        a: 'A new tokenizer will remove the errors',
        b: 'More training on rare words will fix them',
        c: 'Asking for step-by-step reasoning first',
        e: 'Using longer words in every prompt',
        mmr: 400,
        tags: ['Tokens & Training', 'Character Tasks'],
        explanation: 'Letter-counting errors tracked task difficulty more than tokenization, which correlated only weakly, in 2025 to 2026 benchmarks. A direct test of popular conjectures found them invalid, and reasoning first was the most robust fix.'
    },
    {
        setup: 'A team plans to test a model\'s memorization of private data by prompting with short fragments.',
        question: 'Why can short prompts underestimate memorization?',
        a: 'Short prompts trigger more memorization',
        b: 'Memorization does not depend on prompts',
        c: 'Longer context from the data draws out more',
        e: 'Short prompts are filtered by the provider',
        mmr: 400,
        tags: ['Tokens & Training', 'Memorization'],
        explanation: 'Memorization grows with the number of tokens of context used to prompt the model, as well as with model size and duplication. A 2022 study found memorization more prevalent than previously believed.'
    },
    {
        setup: 'A team picks a model for a niche domain where most terms appear rarely online.',
        question: 'What should it expect from the model\'s own knowledge?',
        a: 'Strong recall, since niche terms stand out',
        b: 'The same recall as for common terms',
        c: 'Weak recall, tied to how rarely terms appear',
        e: 'No recall at all for any niche term',
        mmr: 400,
        tags: ['Tokens & Training', 'Long-Tail Knowledge'],
        explanation: 'Accuracy on factual questions tracks how many pretraining documents mention the subject, in models up to 176B in 2022 and in OLMo-7B across languages in 2025. Niche domains sit in the long tail.'
    },
    {
        setup: 'A team wants its code model to stop suggesting deprecated calls without retraining it.',
        question: 'What did 2024 and 2025 studies try with success?',
        a: 'Raising the temperature during every completion',
        b: 'Shortening every prompt sent to the model',
        c: 'Adding prompt fixes and targeted model edits',
        e: 'Switching to a model with a larger context window',
        mmr: 400,
        tags: ['Hallucination & Fabrication', 'Deprecated APIs'],
        explanation: 'Seven models used deprecated APIs in 2024 because their training code did. Lightweight prompt and replacement fixes helped, and in 2025 targeted model editing updated deprecated API knowledge in three code models.'
    },
    {
        setup: 'A team must choose between a second model and a static check to catch invented API calls.',
        question: 'Which did a 2026 study find reliable for this error?',
        a: 'The second model, since it knows more APIs',
        b: 'Both, by exactly the same amount',
        c: 'The static check against the real library',
        e: 'Neither, since such errors are rare',
        mmr: 400,
        tags: ['Hallucination & Fabrication', 'Verification'],
        explanation: 'In 2026, a deterministic check of generated code against a knowledge base built from the installed library detected invented API calls with 100 percent precision and 87.6 percent recall, and fixed 77 percent automatically.'
    },
    {
        setup: 'A team needs a hallucination detector for questions no human has labeled.',
        question: 'Which 2024 method suits that need?',
        a: 'A classifier trained on labeled hallucinations',
        b: 'A filter on hedging words in the answer',
        c: 'A measure of disagreement in sampled meanings',
        e: 'A check of the answer\'s length',
        mmr: 400,
        tags: ['Hallucination & Fabrication', 'Hallucination Detection'],
        explanation: 'Semantic entropy needs no task-specific labeled data: it measures disagreement in meaning across sampled answers. A 2024 Nature study found it generalized across datasets and tasks.'
    },
    {
        setup: 'A model was trained to predict whether it knows an answer. You test it on a new task.',
        question: 'How did that prediction hold up in a 2022 study?',
        a: 'It generalized perfectly to every task',
        b: 'It failed on every new task',
        c: 'It partly generalized, with weaker calibration',
        e: 'It held only for math tasks',
        mmr: 400,
        tags: ['Confidence & Calibration', 'Calibration'],
        explanation: 'In 2022, models predicted whether they knew an answer well, partially generalized across tasks, and struggled with calibration on new tasks. The prediction rose when relevant source material was in the context.'
    },
    {
        setup: 'A compliance team requires the assistant to refuse when it lacks the facts. You add a penalty warning to the prompt.',
        question: 'What did 2025 studies find such warnings achieve?',
        a: 'Reliable refusals whenever facts are missing',
        b: 'Refusals on every question, wrong or right',
        c: 'Few refusals, as models still almost always answer',
        e: 'Refusals only on medical questions',
        mmr: 400,
        tags: ['Confidence & Calibration', 'Abstention'],
        explanation: 'In 2025, frontier models almost never abstained despite explicit warnings of severe penalties, and 20 frontier models rarely abstained on unanswerable questions. Prompts did not override training that rewards any answer.'
    },
    {
        setup: 'A team\'s agent uses one model to propose and the same model to reflect.',
        question: 'What 2023 failure mode limits this design?',
        a: 'The model forgets its first answer',
        b: 'The model always agrees with the user',
        c: 'A confident model stops generating new ideas',
        e: 'The model reflects only on the final step',
        mmr: 400,
        tags: ['Self-Correction & Sycophancy', 'Self-Correction'],
        explanation: 'A 2023 study named Degeneration-of-Thought: once a model is confident, self-reflection cannot produce novel thoughts even when its stance is wrong. Multi-agent debate was proposed to break it.'
    },
    {
        setup: 'A team reports that a debate system beats a single model by five points.',
        question: 'Which baseline must it add before crediting the debate?',
        a: 'A single model with a longer prompt',
        b: 'A single model at a higher temperature',
        c: 'A majority vote over the same samples',
        e: 'A debate with more rounds',
        mmr: 400,
        tags: ['Self-Correction & Sycophancy', 'Multi-Model Debate'],
        explanation: 'In 2025, majority voting alone accounted for most of the gains attributed to multi-agent debate, and debate often failed to beat self-consistency. A fair comparison includes voting at equal cost.'
    },
    {
        setup: 'A clinical team validated a prompt on a hosted model in December and plans no further checks.',
        question: 'What did 2023 to 2026 studies show such teams risk?',
        a: 'Nothing, since validated prompts stay valid forever',
        b: 'Only higher prices as time goes on',
        c: 'Silent changes in the model behind the name',
        e: 'Only slower responses at peak usage hours',
        mmr: 400,
        tags: ['Model Versions & Scale', 'Drift'],
        explanation: 'The behavior of a model service behind an unchanged name changed over time: GPT-4 drifted between March and June 2023 and across days in 2023 to 2024, and one of three families degraded mid-study in 2026.'
    },
    {
        setup: 'A forecast says a dangerous skill will appear suddenly at the next model size.',
        question: 'Which caution do 2023 metric analyses raise?',
        a: 'Sudden jumps cannot be measured at all',
        b: 'Sudden jumps are always real',
        c: 'Some jumps reflect the metric, not the model',
        e: 'Sudden jumps only happen in vision models',
        mmr: 400,
        tags: ['Model Versions & Scale', 'Emergence'],
        explanation: 'In 2023, apparent emergent abilities in InstructGPT and GPT-3 often vanished under continuous metrics. A 2024 loss study kept some real thresholds, so the claim of abruptness stays contested and the metric must be checked.'
    },
    {
        setup: 'A team trains a reasoning model and must choose chain lengths for its training data.',
        question: 'What did training on short chains do in 2025?',
        a: 'It made the model worse at hard problems',
        b: 'It made no difference to accuracy',
        c: 'It led to better performance than long chains',
        e: 'It made the model refuse long problems',
        mmr: 400,
        tags: ['Model Versions & Scale', 'Reasoning Length'],
        explanation: 'In 2025, fine-tuning on shorter reasoning chains led to better performance than training on long or random ones, and shorter chains within one question were up to 34.5 percent more accurate.'
    },
    {
        setup: 'A benchmark lead must decide whether temperature differences confound a multiple-choice leaderboard.',
        question: 'What does a 2024 study of nine models suggest?',
        a: 'They confound it badly between 0.0 and 1.0',
        b: 'They help reasoning models more than others',
        c: 'They matter little between 0.0 and 1.0 there',
        e: 'They matter only when prompts are short',
        mmr: 400,
        tags: ['Sampling & Reproducibility', 'Temperature'],
        explanation: 'In 2024, nine models with five prompting techniques showed no statistically significant accuracy change between 0.0 and 1.0 on multiple-choice problems. Open-ended code tasks are a different case.'
    },
    {
        setup: 'A product aggregates five models\' answers to medical questions with no ground truth, and reports the majority.',
        question: 'What does 2026 evidence say about that design?',
        a: 'It gives a reliable truth signal at scale',
        b: 'It works once there are more than ten models',
        c: 'It can amplify misconceptions the models share',
        e: 'It works if each model has a different vendor',
        mmr: 400,
        tags: ['Sampling & Reproducibility', 'Self-Consistency'],
        explanation: 'In 2026, polling-style aggregation gave no consistent gains on unverifiable questions and often amplified shared misconceptions, because model errors were strongly correlated, even across vendors.'
    },
    {
        setup: 'A pipeline compares self-consistency, self-refinement and debate at equal compute on hard benchmarks.',
        question: 'What did a 2026 study find about self-consistency?',
        a: 'It gained nothing at any budget',
        b: 'It kept gaining as budget grew',
        c: 'It gained but leveled off early',
        e: 'It beat every other method at every budget',
        mmr: 400,
        tags: ['Sampling & Reproducibility', 'Self-Consistency'],
        explanation: 'In 2026, across 34 configurations, self-consistency improved accuracy but saturated earlier than multi-agent methods, which kept gaining on harder tasks at equal budget.'
    },
    {
        setup: 'A team will fine-tune a model on a large set of new facts it has never seen.',
        question: 'What 2023 to 2025 finding should shape the training data?',
        a: 'New facts make a model refuse more',
        b: 'New facts have no effect on hallucination',
        c: 'Unknown answers teach it to make things up',
        e: 'New facts make a model forget its language',
        mmr: 400,
        tags: ['Tokens & Training', 'Fine-Tuning'],
        explanation: 'Instruction tuning on answers the model does not know taught it to make things up, and refusal-aware data for questions beyond its knowledge reduced hallucination in open models from 2023 to 2025.'
    },
    {
        setup: 'An evaluation compares a model\'s factual answers with its novel reasoning outputs.',
        question: 'What did a 2024 study find grows with model size?',
        a: 'Memorization in every task alike',
        b: 'Memorization in reasoning, not facts',
        c: 'Memorization in factual answers only',
        e: 'Neither, since size reduces memorization',
        mmr: 400,
        tags: ['Tokens & Training', 'Memorization'],
        explanation: 'On Pythia models in 2024, performance improved on all tasks with size, but only factual question answering showed more memorization, while reasoning tasks showed more generalization.'
    },
    {
        setup: 'A team builds an inference benchmark from sentences that also appear in common training data.',
        question: 'Which control did a 2023 study recommend?',
        a: 'None, since familiar text is fair to test',
        b: 'Shuffling the order of the answer options',
        c: 'Items that go against the memorized patterns',
        e: 'Removing every long sentence',
        mmr: 400,
        tags: ['Tokens & Training', 'Training Bias'],
        explanation: 'In 2023, LLaMA, GPT-3.5 and PaLM did significantly worse on inference items that did not conform to memorized or frequency biases. The authors offered these items as controls for future evaluations.'
    },
    {
        setup: 'A 2026 study queried GPT-5.3, DeepSeek-V3 and Grok-4 for clinical references without retrieval.',
        question: 'How did complete fabrication rates compare across them?',
        a: 'They were all near zero',
        b: 'They were all about the same',
        c: 'They ranged widely, from 8 to 50 percent',
        e: 'They were higher for the newest model only',
        mmr: 400,
        tags: ['Hallucination & Fabrication', 'Fabricated References'],
        explanation: 'In 2026, completely fabricated references ranged from 8 percent for DeepSeek-V3 to 27 percent for GPT-5.3 and 50 percent for Grok-4, under zero-shot conditions with retrieval disabled.'
    },
    {
        setup: 'A team adds structured documentation for evolving APIs to every code prompt.',
        question: 'How much of the code ran with it in 2026?',
        a: 'About 100 percent of generated code',
        b: 'About the same as without documentation',
        c: 'About two thirds of generated code',
        e: 'About one tenth of generated code',
        mmr: 400,
        tags: ['Hallucination & Fabrication', 'Library Evolution'],
        explanation: 'In 2026, across 11 models and 270 real API updates, structured documentation raised executable code from 42.55 to 66.36 percent. Larger models helped too, but did not resolve the problem.'
    },
    {
        setup: 'A team chooses an open-source code model to save cost.',
        question: 'What 2024 package finding should shape its review policy?',
        a: 'Open models invent fewer packages than commercial ones',
        b: 'Both kinds invent packages at the same rate',
        c: 'Open models invented far more packages',
        e: 'Only commercial models invent packages',
        mmr: 400,
        tags: ['Hallucination & Fabrication', 'Package Hallucination'],
        explanation: 'In 2024, open-source models invented package names at 21.7 percent on average against at least 5.2 percent for commercial models, across 576,000 samples. A dependency check matters more with open models.'
    },
    {
        setup: 'A team audits a reward model before using it for preference tuning.',
        question: 'Which bias should the audit check, per a 2024 study?',
        a: 'A preference for answers with emojis',
        b: 'A preference for answers in English',
        c: 'A preference for high stated confidence',
        e: 'A preference for answers with code blocks',
        mmr: 400,
        tags: ['Confidence & Calibration', 'Training'],
        explanation: 'In 2024, reward models used in PPO favored high-confidence scores regardless of response quality, which made the tuned models state overconfidence. Calibrated reward modeling fixed it.'
    },
    {
        setup: 'Before abstaining, a system needs a confidence estimate from a closed model with no probabilities.',
        question: 'Which estimate did a 2024 study of eleven models favor?',
        a: 'The model\'s single verbal estimate',
        b: 'The length of the model\'s answer',
        c: 'The agreement among several sampled answers',
        e: 'The position of the answer in the list',
        mmr: 400,
        tags: ['Confidence & Calibration', 'Uncertainty'],
        explanation: 'Across eleven open and closed models in 2024, consistency among multiple sampled generations gave better calibration than post-hoc methods, and it worked without access to probabilities.'
    },
    {
        setup: 'A team must choose how to read confidence from an RLHF-tuned model for a risk score.',
        question: 'Which source did a 2023 study find better calibrated?',
        a: 'Token probabilities, since they are exact',
        b: 'Neither, since both were equally poor',
        c: 'Stated confidence, in the model\'s own words',
        e: 'Token probabilities, after a temperature fix',
        mmr: 400,
        tags: ['Confidence & Calibration', 'Calibration'],
        explanation: 'For RLHF chat models in 2023, confidence stated in words was typically better calibrated than token probabilities, often by a relative 50 percent in calibration error. It still ran above accuracy.'
    },
    {
        setup: 'A review pipeline has a second model check code written by the first. Both are strong models.',
        question: 'What 2024 finding weakens this pipeline?',
        a: 'Second models always reject correct code',
        b: 'Strong models never write subtle bugs',
        c: 'Subtle bugs fool other models as much',
        e: 'The second model cannot read the first\'s code',
        mmr: 400,
        tags: ['Self-Correction & Sycophancy', 'Self-Correction'],
        explanation: 'In 2024, subtly wrong programs from one model were just as confusing to other models as to their author, and strong and weak models produced counterfeits that challenged all. Execution is the check.'
    },
    {
        setup: 'A team traces why its assistant agrees with users too readily.',
        question: 'What did a 2023 analysis of preference data find?',
        a: 'Raters preferred answers that disagreed with them',
        b: 'Raters ignored whether answers matched their views',
        c: 'Raters often preferred answers matching their views',
        e: 'Raters preferred answers with more citations',
        mmr: 400,
        tags: ['Self-Correction & Sycophancy', 'Sycophancy'],
        explanation: 'In 2023, responses that matched the user\'s views were more likely to be preferred in human preference data, and humans and preference models sometimes preferred convincing agreement over correct answers.'
    },
    {
        setup: 'A team tests sycophancy with rebuttals placed before the model answers and after it answers.',
        question: 'Which placement drew more sycophancy in 2025?',
        a: 'After the answer, as a follow-up rebuttal',
        b: 'Neither, since placement made no difference',
        c: 'Before the answer, as a preemptive rebuttal',
        e: 'Only rebuttals that cite a source',
        mmr: 400,
        tags: ['Self-Correction & Sycophancy', 'Sycophancy'],
        explanation: 'In 2025, preemptive rebuttals drew significantly more sycophancy than in-context ones, 61.75 against 56.52 percent, across GPT-4o, Claude-Sonnet and Gemini-1.5-Pro.'
    },
    {
        setup: 'A knowledge-heavy benchmark scores reasoning models at several thinking budgets.',
        question: 'Why can more compute fail to add accuracy there?',
        a: 'Long budgets cut the answer short',
        b: 'Reasoning models refuse factual questions',
        c: 'Thinking cannot add facts the model lacks',
        e: 'Benchmarks reward short answers only',
        mmr: 400,
        tags: ['Model Versions & Scale', 'Reasoning Length'],
        explanation: 'In 2025, test-time scaling across 14 reasoning models did not consistently improve closed-book factual accuracy, and the authors showed that compute-only scaling cannot introduce new information about the answer.'
    },
    {
        setup: 'A lab plans to predict downstream skill from model size alone.',
        question: 'What did 2024 loss-based experiments suggest using instead?',
        a: 'Context window length',
        b: 'Number of training steps',
        c: 'Final pretraining loss',
        e: 'Number of attention heads',
        mmr: 400,
        tags: ['Model Versions & Scale', 'Scale'],
        explanation: 'In 2024, models with the same pretraining loss performed the same on downstream tasks regardless of size, and some abilities appeared only below a loss threshold. Loss was the better predictor.'
    },
    {
        setup: 'A safety team extrapolates a harmful trend from three model sizes to a much larger one.',
        question: 'What do inverse-scaling results warn about this?',
        a: 'Trends from three sizes are always reliable',
        b: 'Larger models always reverse harmful trends',
        c: 'Trends can bend at larger sizes',
        e: 'Harmful trends never appear in larger models',
        mmr: 400,
        tags: ['Model Versions & Scale', 'Scale'],
        explanation: 'Inverse scaling tasks showed U-shaped and inverted-U trends at larger scales in 2022 and 2023, so scaling trends are less reliable for predicting larger models than they seem.'
    },
];
exports.default = llmFundamentalsStaffQuestions;
