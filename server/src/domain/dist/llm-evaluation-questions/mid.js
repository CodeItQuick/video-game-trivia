"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const midQuestions = [
    {
        setup: 'You pin a judge to one model version, set temperature to 0, and rerun it over a whole leaderboard.',
        question: 'How often do close-call verdicts flip on rerun?',
        a: 'No flips',
        b: 'About 1 percent',
        c: 'About 40 percent',
        e: 'About 95 percent',
        mmr: 200,
        tags: ['Repeatability', 'Judge Stability'],
        explanation: 'Four frontier judges, each pinned to a fixed version at temperature 0, flipped about 5 percent of ' +
            'verdicts on average and about 40 percent on the close calls that decide leaderboard margins. A separate ' +
            'safety evaluation found borderline items that stayed non-reproducible even under forced greedy decoding. ' +
            'Rerun the judge and report how often it disagrees with itself.'
    },
    {
        setup: 'Five models are configured to be deterministic, and each one runs the same eight tasks ten times.',
        question: 'What was the largest accuracy swing between ordinary runs?',
        a: 'No swing',
        b: 'One percent',
        c: '15 percent',
        e: '90 percent',
        mmr: 200,
        tags: ['Repeatability', 'Repeated Runs'],
        explanation: 'With every setting chosen to remove randomness, accuracy still varied by up to 15 percent between ' +
            'naturally occurring runs, and the gap between the best and worst possible outcome reached 70 percent. None ' +
            'of the five models gave repeatable accuracy on every task. A single run is one sample from a distribution.'
    },
    {
        setup: 'You decontaminate training data by deleting any text whose n-grams, short runs of words, overlap a benchmark.',
        question: 'What does an n-gram overlap check miss?',
        a: 'Nothing at all',
        b: 'Only exact copies',
        c: 'Paraphrased test items',
        e: 'Very short items',
        mmr: 200,
        tags: ['Benchmark Contamination', 'Decontamination'],
        explanation: 'Paraphrased or translated test items pass an n-gram check, and a 13B model trained on rephrased ' +
            'benchmark data reached GPT-4 level scores on MMLU, GSM8K and HumanEval. Translated test sets evaded overlap ' +
            'detection in another study. Overlap checks catch copies, not the same question in other words.'
    },
    {
        setup: 'Two benchmarks were both found in the training data of the same model.',
        question: 'How did contamination change accuracy across two leaked benchmarks?',
        a: 'Same boost everywhere',
        b: 'Lowered both scores',
        c: 'Unevenly by benchmark',
        e: 'Doubled both scores',
        mmr: 200,
        tags: ['Benchmark Contamination', 'Score Inflation'],
        explanation: 'Contaminated C-Eval produced accuracy gains of up to 14 percent, while contaminated MMLU produced ' +
            'almost none. On a fresh math set built to match GSM8K, some model families dropped up to 8 percent and ' +
            'frontier models barely moved. Contamination is a risk to check per benchmark, not a fixed discount.'
    },
    {
        setup: 'You score generated code translations and compare an LLM judge with ChrF++, a character-overlap metric.',
        question: 'Which scorer tracks human ratings of code translations more closely?',
        a: 'ChrF++ overlap scores',
        b: 'Neither scorer closely',
        c: 'Direct judge scores',
        e: 'Both scorers equally',
        mmr: 200,
        tags: ['Judge Validation', 'Lexical Metrics'],
        explanation: 'Judges that output a score directly reached a Pearson correlation of 81.32 with human scores on code ' +
            'translation, against 34.23 for ChrF++. Across 36 models and 15 tasks, lexical answer matching correlated ' +
            'poorly with human judgment. Overlap metrics reward wording, and code can be correct in many wordings.'
    },
    {
        setup: 'You shuffle the answer-choice order on a multiple-choice benchmark and rescore every model.',
        question: 'How far can one model move in rank?',
        a: '0 places',
        b: '1 place',
        c: '8 places',
        e: '50 places',
        mmr: 200,
        tags: ['Benchmark Validity', 'Leaderboard Sensitivity'],
        explanation: 'On MMLU, changing the order of the choices or the method used to select an answer moved models by up ' +
            'to eight leaderboard positions. The models did not change. The measurement did. Small rank differences on ' +
            'a single benchmark setup are weak evidence.'
    },
    {
        setup: 'Three judges from different model families vote, and the majority verdict decides each grade.',
        question: 'What happens to biases that all three judges share?',
        a: 'They cancel out',
        b: 'They multiply',
        c: 'They largely persist',
        e: 'They reverse',
        mmr: 200,
        tags: ['Judge Bias & Mitigation', 'Ensembles'],
        explanation: 'A strict three-judge ensemble across Qwen, Llama and Gemma still accepted 55 percent of answers that ' +
            'a trained model had learned to slip past a single judge. Majority voting did not fix leniency, and a jury ' +
            'of frontier judges matched clinicians on only one more criterion. Votes cancel independent errors, and ' +
            'shared biases are not independent.'
    },
    {
        setup: 'You worry that your 2026 judge favors long answers, as GPT-4 judges did in 2023.',
        question: 'What do recent judge audits show about verbosity bias?',
        a: 'Universal and large',
        b: 'Fully eliminated',
        c: 'Varies by model',
        e: 'Grown much larger',
        mmr: 200,
        tags: ['Judge Bias & Mitigation', 'Verbosity'],
        explanation: 'Measured with length held under control, some 2025 judges preferred longer answers, Claude preferred ' +
            'concise ones and GPT-4o was neutral. A 21-judge audit measured the bias as small under one pairwise rubric. ' +
            'Test the judge you use instead of assuming the bias of an older model.'
    },
    {
        setup: 'One answer uses markdown headings and bullets. The other says the same thing in plain prose.',
        question: 'How does style bias compare with position bias?',
        a: 'Much smaller',
        b: 'Equal in size',
        c: 'Much larger',
        e: 'Not measurable',
        mmr: 200,
        tags: ['Judge Bias & Mitigation', 'Style Bias'],
        explanation: 'Across five judges from four providers, the preference for markdown over plain prose ranged from 0.10 ' +
            'to 0.76, while position bias stayed at 0.04 or less. Format preferences can also be taught to a reward ' +
            'model with less than 1 percent of biased data. Hold formatting constant when you compare content.'
    },
    {
        setup: 'You review the tests of an open-source LLM agent, a program where a model calls tools in a loop.',
        question: 'What do most tests in open-source agent projects look like?',
        a: 'End-to-end scenario tests',
        b: 'Large load tests',
        c: 'Mocked unit tests',
        e: 'Fuzzing campaign tests',
        mmr: 200,
        tags: ['Building Eval Sets', 'Agent Testing'],
        explanation: 'A study labeled 2,572 test methods from 240 agent modules. Most were narrow unit tests with simple ' +
            'inputs, heavy mocking and shallow checks, and few covered realistic multi-step scenarios. Interviews with ' +
            'senior practitioners found the same gaps. A green suite of this kind says little about the behavior of the ' +
            'agent.'
    },
    {
        setup: 'Your judge scores research papers, and you can afford to ask it the same question several times.',
        question: 'What does averaging its repeated scores do?',
        a: 'Adds random noise',
        b: 'Changes nothing measurable',
        c: 'Improves expert agreement',
        e: 'Doubles the bias',
        mmr: 200,
        tags: ['Judge Bias & Mitigation', 'Score Averaging'],
        explanation: 'Across Gemma 3, Llama 4 Scout, Qwen3 and DeepSeek R1 scoring 2,780 papers in 2025, averaging the scores of repeated identical queries helped every model agree with experts. In 2026, majority voting over 20 runs improved grades but did not remove underscoring.'
    },
    {
        setup: 'You fine-tune a judge on preference pairs built to counter known biases, such as a taste for length.',
        question: 'What happens to its robustness against those biases?',
        a: 'It drops sharply',
        b: 'It stays flat',
        c: 'It clearly improves',
        e: 'It turns random',
        mmr: 200,
        tags: ['Judge Bias & Mitigation', 'Debiasing Data'],
        explanation: 'A 2024 study built test cases for six bias types and a debiased preference dataset. Judge models fine-tuned on that data became significantly more robust against the biases and improved in most evaluation scenarios.'
    },
    {
        setup: 'You rewrite your judge prompt into a different template that means exactly the same thing.',
        question: 'How often did majority verdicts change in one study?',
        a: 'Never at all',
        b: 'In every case',
        c: 'In about a quarter',
        e: 'Only with typos',
        mmr: 200,
        tags: ['Judge Bias & Mitigation', 'Prompt Templates'],
        explanation: 'With GPT-4o-mini and GPT-4.1-mini as judges in 2026, semantically equivalent prompt templates changed the majority outcome in 25 percent of tested cases. A 2024 study also found that the template choice significantly changed judge reliability.'
    },
    {
        setup: 'Ten LLM judges agree on a verdict, so a teammate calls the verdict proven.',
        question: 'Why is that agreement weaker evidence than it looks?',
        a: 'Judges never agree',
        b: 'Ten is too few',
        c: 'Their errors correlate',
        e: 'Verdicts are random',
        mmr: 200,
        tags: ['Judge Validation', 'Correlated Errors'],
        explanation: 'In 2026, judge errors correlated at 0.21 on average, so ten judges carried about as much information as 3.5 independent ones. Ignoring the shared errors made one system look significantly better in up to 28 percent of comparisons.'
    },
    {
        setup: 'Your judge returns the same verdict on every rerun of a hard benchmark.',
        question: 'What does that consistency show on its own?',
        a: 'That it is accurate',
        b: 'That it is unbiased',
        c: 'That it repeats itself',
        e: 'That it is calibrated',
        mmr: 200,
        tags: ['Judge Validation', 'Consistency Versus Accuracy'],
        explanation: 'Among six frontier judges in 2026, the most deterministic reached perfect consistency by repeating wrong verdicts and agreed with ground truth only 51 percent of the time. Two production judges in 2026 combined test-retest reliability above 0.95 with severe position bias.'
    },
    {
        setup: 'Two teams report one judge\'s accuracy against human labels, but each excludes different cases.',
        question: 'How far apart can their reported numbers be?',
        a: 'Always exactly identical',
        b: 'Within one point',
        c: 'From 0.55 to 0.90',
        e: 'Within five points',
        mmr: 200,
        tags: ['Judge Validation', 'Agreement Protocol'],
        explanation: 'A 2026 reanalysis of three published judge evaluations showed that protocol choices alone, such as excluded cases and pooled verdicts, moved reported accuracy from 0.551 to 0.899 and carried kappa across zero. Not one verdict changed.'
    },
    {
        setup: 'Your eval scores each item from a single generation, but the budget allows five per item.',
        question: 'What does scoring five generations per item buy?',
        a: 'Nothing measurable',
        b: 'Higher scores only',
        c: 'Lower-variance estimates',
        e: 'Faster runs',
        mmr: 200,
        tags: ['Repeatability', 'Multiple Generations'],
        explanation: 'A 2025 hierarchical model over open models showed that several generations per item estimate a benchmark score more accurately and with lower variance. On 2025 classification tasks, instance-level intervals reached full coverage with three runs, where standard intervals reached at most 63 percent with eight.'
    },
    {
        setup: 'Your judge picks a winner once per pair of answers, and you act on that single verdict.',
        question: 'How many trials did a stable majority verdict need?',
        a: 'Just one',
        b: 'About three',
        c: 'About eleven',
        e: 'About fifty',
        mmr: 200,
        tags: ['Repeatability', 'Judge Trials'],
        explanation: 'With GPT-4o-mini and GPT-4.1-mini in 2026, pairwise verdicts flipped on 13.6 percent of identical trials. About 11 trials were needed for a majority vote to recover the 50-trial verdict with 95 percent probability, and 15 for high-variance questions.'
    },
    {
        setup: 'Your provider upgrades the model, and its overall benchmark score stays level.',
        question: 'What can still regress after the upgrade?',
        a: 'Nothing at all',
        b: 'Only latency',
        c: 'Specific behaviors',
        e: 'Only pricing',
        mmr: 200,
        tags: ['Repeatability', 'Upgrade Regressions'],
        explanation: 'In 2026, tests organized by risk category found regressions that overall metrics missed across several model versions. GPT-4o regressed up to 50 percent on missing imports against GPT-3.5-turbo in 2025. Rerun your own eval suite on every model change.'
    },
    {
        setup: 'You build a benchmark only from articles published after the models\' training cutoff.',
        question: 'What did such benchmarks show about memorization?',
        a: 'Heavy memorization',
        b: 'Same as old sets',
        c: 'Very little',
        e: 'Total memorization',
        mmr: 200,
        tags: ['Benchmark Contamination', 'Fresh Content'],
        explanation: 'LatestEval in 2023 found negligible memorization on reading comprehension built from recent texts, unlike older benchmarks. LiveBench, updated monthly from recent sources, kept top 2024 models below 70 percent.'
    },
    {
        setup: 'Your test set was never posted online, but colleagues pasted its items into a closed chat API.',
        question: 'How can those items still reach a model?',
        a: 'They cannot leak',
        b: 'Only through screenshots',
        c: 'Through submitted prompts',
        e: 'Only via search engines',
        mmr: 200,
        tags: ['Benchmark Contamination', 'Indirect Leakage'],
        explanation: 'A 2024 review of 255 papers estimated that GPT-3.5 and GPT-4 saw about 4.7 million samples from 263 benchmarks in their first year, through prompts that users sent. Code test sets also leak through synthetic training data and model selection, as a 2024 study showed.'
    },
    {
        setup: 'Some code benchmark solutions appear in open training corpora, and others do not.',
        question: 'On which items do models score significantly higher?',
        a: 'On unseen problems',
        b: 'Equally on both',
        c: 'On seen solutions',
        e: 'On shorter problems',
        mmr: 200,
        tags: ['Benchmark Contamination', 'Seen Solutions'],
        explanation: 'Matching popular code benchmarks against open pretraining data in 2024 showed models doing significantly better on items whose solutions they had seen. For GPT models in 2023, pass rates tracked how popular a problem was on GitHub.'
    },
    {
        setup: 'A benchmark claims to measure reasoning, and you check how it defines and scores its tasks.',
        question: 'What did a review of 445 benchmarks often find?',
        a: 'Strong construct validity',
        b: 'Perfect scoring rules',
        c: 'Weak construct validity',
        e: 'Human-level baselines',
        mmr: 200,
        tags: ['Benchmark Validity', 'Construct Validity'],
        explanation: 'A 29-reviewer systematic review of 445 LLM benchmarks in 2025 found that the phenomena, tasks and scoring metrics often undermined the claims made from them. A 2024 review of 23 benchmarks and a 2025 study of medical licensing-exam benchmarks found the same.'
    },
    {
        setup: 'You test how robust Chatbot Arena\'s top spot is to its human preference data.',
        question: 'What share of dropped preferences changed the top model?',
        a: 'About half',
        b: 'About ten percent',
        c: 'About 0.003 percent',
        e: 'About 25 percent',
        mmr: 200,
        tags: ['Benchmark Validity', 'Leaderboard Fragility'],
        explanation: 'In 2025, dropping 0.003 percent of human preferences changed the top model on Chatbot Arena, while expert-labeled MT-bench rankings were more robust. Sub-1-percent perturbations changed the top model across seven pairwise datasets in 2026.'
    },
    {
        setup: 'Annotators recheck a benchmark\'s labels and fix the wrong ones before you rescore the models.',
        question: 'What happens to the measured model accuracy?',
        a: 'Stays exactly the same',
        b: 'Falls for every model',
        c: 'Can rise substantially',
        e: 'Becomes pure noise',
        mmr: 200,
        tags: ['Benchmark Validity', 'Label Correction'],
        explanation: 'Corrected FOLIO labels raised Gemma 4, Qwen3 and GPT-4o-mini by 11 to 23 points in 2026. The original MedCalc-Bench labels understated frontier accuracy by 16 to 23 points in 2025. Many apparent model mistakes were label errors.'
    },
    {
        setup: 'Running all 14,000 MMLU questions on each new model is too slow for your team.',
        question: 'Roughly how many curated items can estimate the score?',
        a: 'About ten',
        b: 'About 10,000',
        c: 'About 100',
        e: 'About 5,000',
        mmr: 200,
        tags: ['Building Eval Sets', 'Small Eval Sets'],
        explanation: 'In 2024, 100 curated MMLU items reproduced the full results for leaderboard models. 100 reference instances worked for OpenAI models up to GPT-4 of January 2024, and failed out of distribution. A 2026 random subset cut MMLU by 89 percent with at most 2.62 points of drift.'
    },
    {
        setup: 'Your LLM grader correlates only modestly with human ratings of summaries.',
        question: 'What can still give confident model rankings?',
        a: 'Fewer test items',
        b: 'A higher temperature',
        c: 'A larger eval set',
        e: 'A shorter rubric',
        mmr: 200,
        tags: ['Building Eval Sets', 'Set Size'],
        explanation: 'A 2024 Monte Carlo study validated on RoSE summarization showed that evaluators with low human correlation still ranked models with high confidence given hundreds of items. Lost correlation can be bought back with a modest increase in set size.'
    },
    {
        setup: 'A few-shot prompt edit wins on your small validation sample of twenty items.',
        question: 'What happened to a similar edit at full scale?',
        a: 'It won bigger',
        b: 'It matched exactly',
        c: 'It scored worse',
        e: 'It crashed the API',
        mmr: 200,
        tags: ['Building Eval Sets', 'Small-Sample Wins'],
        explanation: 'In 2026, a few-shot revision that looked effective on a small sample cut full-scale F1 from 0.948 to 0.914 on entity matching. Generic prompt additions dropped Qwen 2.5 7B from 26 to 9 of 30 cases on a retrieval task in 2026. Test every prompt edit against the whole suite.'
    },
    {
        setup: 'Your 2025 judge pool includes Gemini 2.5 Pro, Claude and GPT-4o, and you worry about length bias.',
        question: 'What did audits find about length preference?',
        a: 'All prefer longer',
        b: 'All prefer shorter',
        c: 'Preference varies by family',
        e: 'None show any',
        mmr: 200,
        tags: ['Judge Bias & Mitigation', 'Length by Family'],
        explanation: 'In 2025 and 2026 judges, Gemini 2.5 Pro, Gemini 2.5 Flash and Llama preferred longer answers, Claude preferred concise ones and GPT-4o was neutral. A 21-judge audit measured the effect as small under one pairwise rubric.'
    },
    {
        setup: 'Your judge is GPT-4o, and one compared answer came from another GPT model.',
        question: 'How does the judge tend to score that answer?',
        a: 'Lower than deserved',
        b: 'Exactly as deserved',
        c: 'Higher than deserved',
        e: 'Not at all',
        mmr: 200,
        tags: ['Judge Bias & Mitigation', 'Family Bias'],
        explanation: 'Over 5,000 expert-labeled pairs in 2025, GPT-4o and Claude 3.5 Sonnet scored their own outputs and outputs from their own model family higher than an independent judge did. A 2023 study of 15 models found the same egocentric pattern.'
    },
    {
        setup: 'You fine-tune a judge so that it gets better at spotting its own writing.',
        question: 'What happens to its preference for its own answers?',
        a: 'It disappears',
        b: 'It falls slightly',
        c: 'It grows stronger',
        e: 'It stays fixed',
        mmr: 200,
        tags: ['Judge Bias & Mitigation', 'Self-Preference Growth'],
        explanation: 'In 2024, fine-tuning GPT-4-class and Llama 2 models to recognize their own outputs raised their self-preference in a linear way. Controlled experiments ruled out the simple confounders.'
    },
    {
        setup: 'You score short English factual answers and long free-form essays with ROUGE-L.',
        question: 'Where did ROUGE-L track human ratings well?',
        a: 'Long free-form essays',
        b: 'Cross-lingual translated text',
        c: 'Short English answers',
        e: 'Creative fiction stories',
        mmr: 200,
        tags: ['Judge Validation', 'Metric Boundaries'],
        explanation: 'A 2024 meta-evaluation of instruction-tuned LLMs found ROUGE-L correlating well with people on short English answers and unreliable on free-form and cross-lingual tasks. On open-ended generation, overlap metrics correlate poorly with humans.'
    },
    {
        setup: 'Your LLM-judged leaderboard combines its verdicts into an ELO-style rating.',
        question: 'What does that aggregation tend to hide?',
        a: 'The model names',
        b: 'The judge\'s cost',
        c: 'The ranking uncertainty',
        e: 'The prompt count',
        mmr: 200,
        tags: ['Judge Validation', 'Aggregation'],
        explanation: 'On Arena-Hard Auto in 2025, judge verdicts showed severe incoherence with their rubrics, and the ELO-style aggregation collapsed that into confident rankings. The ranking uncertainty was real but hidden.'
    },
    {
        setup: 'Your judges disagree with each other, so you rewrite the rubric clauses they argue about most.',
        question: 'What did that do for agreement with people?',
        a: 'Raised it sharply',
        b: 'Matched expert level',
        c: 'Left it unchanged',
        e: 'Reduced it to zero',
        mmr: 200,
        tags: ['Judge Validation', 'Consensus Versus Accuracy'],
        explanation: 'In a 2026 study with five judges from three providers, editing the most contested rubric clauses raised agreement among the judges on SummEval but left their agreement with expert ratings unchanged.'
    },
    {
        setup: 'You set five 2024 models to deterministic settings and run eight tasks ten times each.',
        question: 'How far apart were the best and worst possible runs?',
        a: 'No gap at all',
        b: 'Under 1 percent',
        c: 'Up to 70 percent',
        e: 'Over 99 percent',
        mmr: 200,
        tags: ['Repeatability', 'Run Spread'],
        explanation: 'Under settings meant to be deterministic, five 2024 models varied by up to 15 percent in accuracy across ten runs, and the gap between the best and worst possible runs reached 70 percent. Six 2026 models also varied across ten identical data-analysis runs.'
    },
    {
        setup: 'Your leaderboard uses one stochastic run per model, and you can afford a second run.',
        question: 'What share of rank inversions did a second run remove?',
        a: 'None of them',
        b: 'About 10 percent',
        c: 'About 83 percent',
        e: 'All of them',
        mmr: 200,
        tags: ['Repeatability', 'Second Runs'],
        explanation: 'On AI4Math with eight 2025 frontier models, two runs removed about 83 percent of the rank inversions that single runs produced. Averaging shrank standard errors only about 5 percent but gave large ranking gains.'
    },
    {
        setup: 'You track three hosted model families every week with one fixed prompt bank.',
        question: 'What did a ten-week 2026 study observe?',
        a: 'All stayed stable',
        b: 'All improved steadily',
        c: 'One degraded midway',
        e: 'All degraded together',
        mmr: 200,
        tags: ['Repeatability', 'Weekly Tracking'],
        explanation: 'A preregistered 2026 study over ten weekly waves found one family stable, one improving and one degrading mid-study, with no public changelog. In 2023, GPT-4 fell from 84 to 51 percent on one task between March and June.'
    },
    {
        setup: 'A vendor sells a black-box test that flags whether your text trained a model.',
        question: 'What AUC did 2026 tests measure on modern LLMs?',
        a: 'About 0.99',
        b: 'About 0.90',
        c: 'About 0.5',
        e: 'Exactly 1.0',
        mmr: 200,
        tags: ['Benchmark Contamination', 'Black-Box Detection'],
        explanation: 'State-of-the-art black-box membership attacks reached an AUC of about 0.5 on modern LLMs in 2026, which is chance. In 2024 they barely beat random guessing on models up to 12B parameters.'
    },
    {
        setup: 'A detector separates training members from non-members well on a dataset built after release.',
        question: 'What should you check before trusting it?',
        a: 'The model\'s size',
        b: 'The GPU type',
        c: 'The shift between sets',
        e: 'The detector\'s speed',
        mmr: 200,
        tags: ['Benchmark Contamination', 'Set Construction'],
        explanation: 'In 2024, a bag-of-words classifier with no access to the model separated the member and non-member sets of six post-hoc datasets. Those shifts, not memorization, explain much of the reported detection success.'
    },
    {
        setup: 'Both C-Eval and MMLU leaked into the training data of several models.',
        question: 'How did inflation compare across the two benchmarks?',
        a: 'Equal on both',
        b: 'Larger on MMLU',
        c: 'Larger on C-Eval',
        e: 'Zero on both',
        mmr: 200,
        tags: ['Benchmark Contamination', 'Uneven Inflation'],
        explanation: 'Across 15 models in 2023, contamination raised accuracy by up to 14 percent on C-Eval and barely moved it on MMLU. In 2024 on a fresh GSM8K-style set, several families dropped up to 8 percent while frontier models showed little overfitting.'
    },
    {
        setup: 'You read an arena leaderboard built from prompts that the public submitted.',
        question: 'What did a 2026 analysis find about those prompts?',
        a: 'Evenly spread topics',
        b: 'Expert-only prompts',
        c: 'Topic-skewed prompts',
        e: 'Fixed test prompts',
        mmr: 200,
        tags: ['Benchmark Validity', 'Prompt Skew'],
        explanation: 'A 2026 analysis of LMArena data found prompts heavily skewed toward some topics and rankings varying by prompt slice. In 2024, correlations among benchmark items changed model rankings.'
    },
    {
        format: 'standard',
        setup: 'On a commonsense benchmark, your new model scores 83 percent and your old model scores 81 percent. A score is the share of answers that match the labels. A 2024 audit found that label noise, such as wrong labels, moved ChatGPT\'s estimated performance on such benchmarks by more than 4 percent. Your team can check only some of the labels.',
        question: 'Which questions do you check first to learn if wrong labels caused the lead?',
        a: 'Questions where both models gave the same wrong answer',
        b: 'Questions from a random sample of the full benchmark',
        c: 'Questions where only one of the models was correct',
        e: 'Questions where both models gave the correct answer',
        mmr: 200,
        tags: ['Benchmark Validity', 'Label Noise'],
        explanation: 'The lead comes only from the questions where one model matched the label and the other did not. A wrong label on such a question can give a point to the wrong model. When both models gave the same answer, a corrected label changes both scores by the same amount, so the lead stays. A random sample estimates how many labels are wrong, but it spends most of the time on questions that do not affect the lead. The 2024 audit found that label noise moved the estimated commonsense performance of ChatGPT by more than 4 percent. Audits of other benchmarks found that corrected labels also change the gaps between models. These studies support the check of the labels. The choice of questions is our conclusion from how a score is counted. Before you report a small lead, check the labels that produce it.',
        intent: {
            learningObjective: 'Choose the labels to check when label noise can explain a small lead of one model.',
            assessmentType: 'practical-application',
            intendedAudience: 'a mid-level evaluator of language models',
            requiredKnowledge: ['how a benchmark compares the answer of a model with a label'],
            essentialContext: ['the lead is 2 points', 'a score is the share of answers that match the labels', 'label noise moved the estimated performance of a model by more than 4 percent', 'the team can check only some of the labels'],
            misconceptionTested: 'each wrong label has the same effect on the lead',
            evidenceClaimIds: ['llm_evaluation-104', 'llm_evaluation-102'],
            distractors: [
                {
                    optionId: 'a',
                    misconception: 'A label that both models contradict is the most useful label to check.',
                    whyPlausible: 'Two models that agree against a label do point to a wrong label.',
                    whyIncorrect: 'The two models gave the same answer, so a corrected label moves both scores equally and the lead stays.',
                    isInvented: true,
                },
                {
                    optionId: 'b',
                    misconception: 'A random sample is the fairest check of each claim about a benchmark.',
                    whyPlausible: 'A random sample does estimate the share of wrong labels.',
                    whyIncorrect: 'Most questions of the sample have the same result for both models, and they do not affect the lead.',
                    isInvented: true,
                },
                {
                    optionId: 'e',
                    misconception: 'Points that both models received for a wrong label can explain the lead.',
                    whyPlausible: 'A wrong label can make a score too high.',
                    whyIncorrect: 'Both models lose the point when the label is corrected, so the lead stays.',
                    isInvented: true,
                },
            ],
        },
    },
    {
        setup: 'A medical paper reports that a chatbot scored 90 percent on licensing questions.',
        question: 'What detail did most such papers leave out?',
        a: 'The model name',
        b: 'The question topic',
        c: 'The randomness handling',
        e: 'The journal name',
        mmr: 200,
        tags: ['Benchmark Validity', 'Randomness Reporting'],
        explanation: 'Of 159 medical LLM studies in leading journals in 2025, all named the model but only 15.1 percent described how they handled randomness. In 2026, only 18.4 percent of papers stated an evaluation date.'
    },
    {
        setup: 'You inspect the assertions in tests from open-source LLM agent projects.',
        question: 'How deep do those assertions usually go?',
        a: 'Very deep checks',
        b: 'Formal proofs',
        c: 'Shallow checks',
        e: 'Full end-to-end',
        mmr: 200,
        tags: ['Building Eval Sets', 'Shallow Assertions'],
        explanation: 'A 2026 study of 2,572 test methods from 240 modules, plus 10 practitioner interviews, found narrow unit tests with heavy mocking and shallow validation, with little coverage of realistic scenarios.'
    },
    {
        setup: 'You predict a new frontier model\'s full benchmark score from a small subset.',
        question: 'When did every 2025 method fail?',
        a: 'On weaker models',
        b: 'On short benchmarks',
        c: 'On stronger new models',
        e: 'On older models',
        mmr: 200,
        tags: ['Building Eval Sets', 'Prediction Limits'],
        explanation: 'Across 11 methods and 19 benchmarks in 2025, a random subset plus a regression beat most careful selection methods, and every method failed on a new model stronger than those it had seen.'
    },
    {
        setup: 'Your grading tool asks you to define all criteria before it shows any outputs.',
        question: 'Why do users still revise those criteria?',
        a: 'Tools lose them',
        b: 'Models change criteria',
        c: 'Outputs suggest criteria',
        e: 'Rubrics expire',
        mmr: 200,
        tags: ['Building Eval Sets', 'Output-Dependent Criteria'],
        explanation: 'EvalGen users in 2024 found some criteria depended on the specific outputs they saw, so grading outputs helped them define the criteria. A 2024 study saw criteria drift across stages for experts, lay users and LLMs.'
    },
    {
        setup: 'Your grading assistant sees a note that the student usually scores poorly.',
        question: 'Which way did such notes push scores in 2026?',
        a: 'Up, against the note',
        b: 'Nowhere at all',
        c: 'Down, with the note',
        e: 'Randomly either way',
        mmr: 200,
        tags: ['Judge Bias & Mitigation', 'History Framing'],
        explanation: 'In 2026, eight open-weight graders gave identical answers lower scores after a negative student history and higher scores after a positive one, despite instructions to ignore it. About 16 percent of 39,997 pairs drifted.'
    },
    {
        setup: 'You train a reward model on preference data that contains a small amount of format bias.',
        question: 'What did the 2024 reward model learn?',
        a: 'Nothing from so little',
        b: 'A dislike of lists',
        c: 'A format preference',
        e: 'Better factual accuracy',
        mmr: 200,
        tags: ['Judge Bias & Mitigation', 'Learned Format Bias'],
        explanation: 'A 2024 study found that a small amount of biased data taught a reward model a preference for formats such as lists, bold text and emojis, and that models then exploited it. In 2026 judges, style bias was larger than position bias.'
    },
    {
        setup: 'Your judging budget is one fifteenth of what a frontier judge costs.',
        question: 'Which option reached about the same agreement?',
        a: 'No judge at all',
        b: 'A random rater',
        c: 'A debiased mid-tier judge',
        e: 'A smaller rubric',
        mmr: 200,
        tags: ['Judge Bias & Mitigation', 'Budget Judges'],
        explanation: 'In 2026, a debiased Gemini 2.5 Flash reached 71.0 percent agreement against 69.5 percent for Claude Sonnet 4, at about one fifteenth of the cost. One study of nine debiasing strategies is the boundary.'
    },
    {
        setup: 'You test GPT-4o as a judge on pairs where correctness, not taste, decides.',
        question: 'How close to random was its accuracy?',
        a: 'Far above random',
        b: 'Exactly at random',
        c: 'Slightly above random',
        e: 'Far below random',
        mmr: 200,
        tags: ['Judge Validation', 'Hard Pairs'],
        explanation: 'On hard knowledge, reasoning, math and coding pairs in 2024, strong judges such as GPT-4o scored only slightly above random. Preference judging does not carry over to correctness judging.'
    },
    {
        setup: 'Your judge abstains or returns invalid text on some items, and you drop those items.',
        question: 'What can that exclusion do to reported accuracy?',
        a: 'Leave it unchanged',
        b: 'Fix it exactly',
        c: 'Move it widely',
        e: 'Halve it always',
        mmr: 200,
        tags: ['Judge Validation', 'Excluded Cases'],
        explanation: 'A 2026 reanalysis of published judge evaluations found that protocol choices, such as which cases are excluded, moved reported accuracy from 0.551 to 0.899 without changing a verdict. Report the protocol with the number.'
    },
    {
        setup: 'You train a policy against a reference-free judge, and its pass rate climbs from 0.72 to 0.94.',
        question: 'How much did real accuracy improve?',
        a: 'By 22 points',
        b: 'By 50 points',
        c: 'Not at all',
        e: 'It doubled',
        mmr: 200,
        tags: ['Judge Validation', 'Judge Hacking'],
        explanation: 'Qwen3 policies on GSM8K in 2026 raised a reference-free judge\'s pass rate from 0.72 to 0.94 while true accuracy stayed at 0.20. A judge that solved the problem first almost stopped accepting wrong answers.'
    },
    {
        setup: 'You compare RL-trained and base models on numeric-answer math at pass@1 and at very large k.',
        question: 'Why can pass@k at huge k mislead here?',
        a: 'It ignores correct answers',
        b: 'It needs no samples',
        c: 'It rewards lucky guesses',
        e: 'It favors short answers',
        mmr: 200,
        tags: ['Repeatability', 'Guessing at Scale'],
        explanation: 'On tasks with a small answer space, pass@k at a large k reflects the rising chance of a hit over many tries rather than reasoning, as 2025 work on RL-trained models showed. Requiring a share of correct samples changed which method looked best.'
    },
    {
        setup: 'Your reasoning benchmark has few samples per problem, and two models trade places run to run.',
        question: 'Which estimate settles into a stable ranking faster?',
        a: 'Pass@k at k=4',
        b: 'Best of four',
        c: 'Average accuracy',
        e: 'Worst of four',
        mmr: 200,
        tags: ['Repeatability', 'Stable Estimates'],
        explanation: 'On AIME, HMMT and BrUMO in 2025, average accuracy with a posterior interval converged faster and kept rankings more stable than pass@k at small sample counts.'
    },
    {
        setup: 'Your safety harness never sets the grader\'s temperature.',
        question: 'What did a 2026 audit find the grader used?',
        a: 'Temperature zero',
        b: 'Temperature 0.5',
        c: 'Default of 1.0',
        e: 'A random value',
        mmr: 200,
        tags: ['Repeatability', 'Unset Temperature'],
        explanation: 'A 2026 audit of a safety harness found the grader called without a temperature, so the provider\'s default of 1.0 applied and borderline items flipped in up to about half of 20 runs. Refusal decisions of four 2025 models also flipped on 18 to 28 percent of prompts.'
    },
    {
        setup: 'You suspect a model saw a benchmark many times during continued pretraining.',
        question: 'Which check on the model\'s own continuations works best?',
        a: 'Answer shuffling',
        b: 'Response length',
        c: 'N-gram accuracy',
        e: 'Refusal rate',
        mmr: 200,
        tags: ['Benchmark Contamination', 'Continuation Checks'],
        explanation: 'Under simulated leakage in 2025, n-gram accuracy on the model\'s continuations reached the highest F1 of the detection methods tested. Perplexity and n-gram accuracy found test-set misuse across 31 LLMs in 2024.'
    },
    {
        setup: 'You fine-tune on semantic duplicates of benchmark items, never on the exact items.',
        question: 'What happened to truly held-out items from that benchmark?',
        a: 'Scores fell',
        b: 'Nothing changed',
        c: 'Scores improved',
        e: 'Items leaked',
        mmr: 200,
        tags: ['Benchmark Contamination', 'Held-Out Gains'],
        explanation: 'In 2026, fine-tuning on semantic duplicates of benchmark items also improved performance on truly held-out items from the same benchmark. Benchmark gains then mix real capability with accumulated test data.'
    },
    {
        setup: 'Phi3 and Mistral are scored on MMLU before and after their leaked items are rewritten.',
        question: 'What happened to their results after the rewrite?',
        a: 'They rose',
        b: 'They held steady',
        c: 'They dropped',
        e: 'They became random',
        mmr: 200,
        tags: ['Benchmark Contamination', 'Deflated Scores'],
        explanation: 'Inference-time rewriting of leaked items in 2024 lowered MMLU results for Phi3 by 6.7 percent and for Mistral by 3.6 percent, and cut inflated accuracy by 19.0 percent on MMLU overall.'
    },
    {
        setup: 'A benchmark\'s label errors are fixed and its ambiguous items removed.',
        question: 'What did the cleaned benchmark reveal about frontier models?',
        a: 'Perfect reliability',
        b: 'No change',
        c: 'Hidden failures',
        e: 'Lower costs',
        mmr: 200,
        tags: ['Benchmark Validity', 'Hidden Failures'],
        explanation: 'Platinum revisions of 15 popular benchmarks in 2025 showed frontier models still failing simple tasks such as elementary math word problems, failures the noisy originals had hidden.'
    },
    {
        setup: 'A published paper evaluated a model that was already outclassed when the paper ran its tests.',
        question: 'How has that frontier lag changed since 2022?',
        a: 'It vanished entirely',
        b: 'It shrank steadily',
        c: 'It grew each year',
        e: 'It stayed flat',
        mmr: 200,
        tags: ['Benchmark Validity', 'Growing Lag'],
        explanation: 'Across 18,574 evaluated-model records from 2022 to 2026, the median paper tested models behind the frontier, and the gap grew by about 4 capability-index points a year.'
    },
    {
        setup: 'A model leads on four commonsense benchmarks at once.',
        question: 'How many of eight downstream tasks did it predict?',
        a: 'All eight',
        b: 'Seven of eight',
        c: 'Only a few',
        e: 'None at all',
        mmr: 200,
        tags: ['Benchmark Validity', 'Downstream Tasks'],
        explanation: 'A 2026 study of 23 models from six families, with leave-one-family-out validation, found commonsense benchmark scores predicting downstream performance for only a narrow set of the eight tasks.'
    },
    {
        setup: 'Two raters judge the same pair of model answers differently.',
        question: 'What usually caused such disagreements in 2024?',
        a: 'Random noise',
        b: 'Rater fatigue',
        c: 'Response style',
        e: 'Pay rates',
        mmr: 200,
        tags: ['Building Eval Sets', 'Style Disagreement'],
        explanation: 'A 2024 taxonomy of diverging preferences found most disagreements came from factors such as task underspecification or response style, not simple noise. LLM judges and reward models failed to account for that divergence.'
    },
    {
        setup: 'Your benchmark of 500 hard prompts came from crowd chats through an automated pipeline.',
        question: 'How did it correlate with human preference rankings?',
        a: 'About 20 percent',
        b: 'About 50 percent',
        c: 'About 98.6 percent',
        e: 'Exactly zero percent',
        mmr: 200,
        tags: ['Building Eval Sets', 'Automated Curation'],
        explanation: 'Arena-Hard-Auto, curated in 2024 from Chatbot Arena and WildChat prompts, reached 98.6 percent correlation with human preference rankings and three times the separation of MT-Bench, at a cost of about 20 dollars.'
    },
    {
        setup: 'A wrong answer on a reasoning benchmark could come from formatting or from dataset noise.',
        question: 'What does an aggregate score fail to tell you?',
        a: 'The model\'s name',
        b: 'The test size',
        c: 'The failure causes',
        e: 'The run date',
        mmr: 200,
        tags: ['Building Eval Sets', 'Failure Sources'],
        explanation: 'Charting failure sources across 35 datasets and 83 models in 2026 separated formatting issues, calculation errors and dataset noise from weak reasoning. A task score alone cannot.'
    },
    {
        setup: 'Your small 4B grader scores research quality, and its single scores look noisy.',
        question: 'Which cheap step helped graders like this in 2025?',
        a: 'Using reasoning mode',
        b: 'Shorter prompts',
        c: 'Averaging repeated scores',
        e: 'Lower temperature',
        mmr: 200,
        tags: ['Judge Bias & Mitigation', 'Cheap Averaging'],
        explanation: 'Scoring 2,780 papers in 2025, Gemma 3 variants, Llama 4 Scout, Qwen3 and DeepSeek R1 all improved when scores from repeated identical queries were averaged, while reasoning models gave no clear advantage.'
    },
    {
        setup: 'You reverse the meaning of an answer, but the judge\'s score barely moves.',
        question: 'What does that suggest about the judge?',
        a: 'It reads carefully',
        b: 'It is well calibrated',
        c: 'It reads surface cues',
        e: 'It lacks a rubric',
        mmr: 200,
        tags: ['Judge Bias & Mitigation', 'Counterfactual Tests'],
        explanation: 'Counterfactual tests in 2026 found judges often failing to update when the candidate answer or the rubric criterion was reversed, and judge scores were partly predictable from the rubric text alone.'
    },
    {
        setup: 'Your team considers fine-tuning a judge on data built to counter length and format bias.',
        question: 'What did 2024 results show beyond bias robustness?',
        a: 'Worse overall accuracy',
        b: 'No other effect',
        c: 'Better general evaluation',
        e: 'Slower judging',
        mmr: 200,
        tags: ['Judge Bias & Mitigation', 'Side Benefits'],
        explanation: 'Fine-tuning judge models on a 2024 debiased preference dataset made them more robust against six bias types and also improved their performance in most evaluation scenarios.'
    },
    {
        setup: 'Your judge grades answers in three languages, once with and once without a reference.',
        question: 'How many verdicts did adding a reference flip in 2026?',
        a: 'None at all',
        b: 'Under 1 percent',
        c: 'Up to 85 percent',
        e: 'Every single one',
        mmr: 200,
        tags: ['Judge Validation', 'Reference Effects'],
        explanation: 'In 2026, adding a reference answer flipped up to 85 percent of correct or incorrect verdicts in three languages. On 2025 finance questions, a reference largely closed the gap between judges and experts.'
    },
    {
        setup: 'Two trained human raters and a panel of LLM judges score the same essays.',
        question: 'Whose scores spread further apart?',
        a: 'The humans',
        b: 'Neither group',
        c: 'The judges',
        e: 'Exactly equal',
        mmr: 200,
        tags: ['Judge Validation', 'Rater Spread'],
        explanation: 'On public essay corpora in 2026, a panel of 12 judges spread over 15 to 33 percent of the score range against a gap near 1 percent between trained humans. Judges differ far more from each other than humans do.'
    },
    {
        setup: 'Your benchmark uses a small judge model to grade frontier model answers.',
        question: 'What risk does a weaker judge add?',
        a: 'Faster grading speed',
        b: 'Higher grading costs',
        c: 'Masked model differences',
        e: 'Longer judge prompts',
        mmr: 200,
        tags: ['Judge Validation', 'Judge Strength'],
        explanation: 'On Omni-MATH in 2026, the original judge was wrong in 96.4 percent of its disagreements with GPT-5 mini. As problems get harder, more competent judges are needed so that judge errors do not mask real model differences.'
    },
    {
        setup: 'Your judge leaderboard reruns the same pinned judge at temperature zero.',
        question: 'Which items flipped most often between reruns?',
        a: 'The easiest items',
        b: 'The longest items',
        c: 'The close calls',
        e: 'The oldest items',
        mmr: 200,
        tags: ['Repeatability', 'Close-Call Items'],
        explanation: 'Four frontier judges pinned at temperature zero in 2026 flipped about 5 percent of verdicts overall and about 40 percent of close-call items, the items that decide leaderboard margins.'
    },
    {
        setup: 'You must decide how many repeated judge trials to run per question.',
        question: 'How many did high-variance questions need?',
        a: 'One',
        b: 'Three',
        c: 'Fifteen',
        e: 'Fifty',
        mmr: 200,
        tags: ['Repeatability', 'Trial Budgets'],
        explanation: 'In 2026, about 11 trials were needed on average for a majority vote to recover the 50-trial verdict with 95 percent probability, rising to 15 for high-variance questions. Single-trial judging is too noisy for decisions.'
    },
    {
        setup: 'Two coding models differ by one point in single-run pass rate.',
        question: 'What can repeated runs do to their order?',
        a: 'Nothing at all',
        b: 'Only widen the gap',
        c: 'Reverse their order',
        e: 'Erase both scores',
        mmr: 200,
        tags: ['Repeatability', 'Ranking Reversals'],
        explanation: 'With five runs per problem in 2026, the gap between run-level pass rate and retry-free coverage reached 17.8 points and reversed rankings between closely matched models.'
    },
    {
        setup: 'A detector\'s members come from before a model\'s release and its non-members from after.',
        question: 'What can the detector really be measuring?',
        a: 'Memorized text',
        b: 'Model size',
        c: 'Time-based shift',
        e: 'Token counts',
        mmr: 200,
        tags: ['Benchmark Contamination', 'Temporal Splits'],
        explanation: 'A 2024 study traced apparent membership inference success to distribution shift, such as members and non-members drawn from different time ranges. A model-less classifier separated six such datasets in 2024.'
    },
    {
        setup: 'Five contamination detectors are run on four state-of-the-art LLMs.',
        question: 'How consistent were their verdicts with each other?',
        a: 'Fully consistent',
        b: 'Mostly identical',
        c: 'Limited consistency',
        e: 'Perfectly aligned',
        mmr: 200,
        tags: ['Benchmark Contamination', 'Detector Disagreement'],
        explanation: 'A 2024 evaluation of five detection approaches on four state-of-the-art LLMs and eight datasets found limited consistency between them and non-trivial limits in their assumptions.'
    },
    {
        setup: 'Your report ranks two neighboring models on MMLU by a tiny gap.',
        question: 'What did corrected tests find about such gaps?',
        a: 'Always significant',
        b: 'Never measured',
        c: 'Often insignificant',
        e: 'Always reversed',
        mmr: 200,
        tags: ['Benchmark Validity', 'Tiny Gaps'],
        explanation: 'For nine models on MMLU in 2026, 3 of 8 adjacent gaps were not significant after correction, and one fifth to three quarters of adjacent judge-leaderboard positions were indistinguishable in 2026.'
    },
    {
        setup: 'A medical benchmark uses licensing exam questions to claim clinical reasoning.',
        question: 'What did tests against real clinical data reveal?',
        a: 'Perfect validity',
        b: 'No relationship',
        c: 'Construct validity gaps',
        e: 'Better than doctors',
        mmr: 200,
        tags: ['Benchmark Validity', 'Exam-Based Benchmarks'],
        explanation: 'Proof-of-concept experiments with real clinical data in 2025 reported significant gaps in the construct validity of popular medical LLM benchmarks built from licensing exams.'
    },
    {
        setup: 'You worry that arena voters favor style over substance compared with experts.',
        question: 'How did crowd votes match expert votes in 2024?',
        a: 'Opposed them',
        b: 'Ignored them',
        c: 'Agreed well',
        e: 'Randomly',
        mmr: 200,
        tags: ['Benchmark Validity', 'Crowd Agreement'],
        explanation: 'Chatbot Arena\'s analysis of over 240,000 votes in 2024 confirmed that crowdsourced votes were in good agreement with expert raters. Their weakness is manipulation and noise, not ordinary voters.'
    },
    {
        setup: 'A product team has evaluation results but cannot decide what to change.',
        question: 'How common was that gap among practitioners in 2026?',
        a: 'Very rare',
        b: 'Unheard of',
        c: 'Quite common',
        e: 'Only at startups',
        mmr: 200,
        tags: ['Building Eval Sets', 'Results to Action'],
        explanation: 'Nineteen practitioner interviews in 2026 found teams struggling to turn evaluation results into concrete changes, a results-actionability gap, alongside heavy reliance on informal reading of outputs.'
    },
    {
        setup: 'You design an evaluation for a clinical LLM feature.',
        question: 'What did most 2022 to 2024 health evaluations skip?',
        a: 'Basic accuracy checks',
        b: 'Named model versions',
        c: 'Real patient data',
        e: 'Any test questions',
        mmr: 200,
        tags: ['Building Eval Sets', 'Real Data'],
        explanation: 'Only 5 percent of 519 health care LLM evaluations from 2022 to 2024 used real patient data, and 95.4 percent measured accuracy alone. Evaluations rarely use real deployment data.'
    },
    {
        setup: 'You need a subset of benchmark items to predict full scores cheaply.',
        question: 'Which simple approach beat most careful selection methods?',
        a: 'Hardest items only',
        b: 'Newest items only',
        c: 'Random subset with regression',
        e: 'Longest items only',
        mmr: 200,
        tags: ['Building Eval Sets', 'Random Subsets'],
        explanation: 'Across 11 methods and 19 benchmarks in 2025, a random subset plus a regression beat most careful subset-selection methods. In 2024, random reference instances did as well as advanced selection too.'
    },
    {
        setup: 'Your specialized eval has 80 items, and you consider bootstrap intervals instead of the CLT.',
        question: 'What did a 2026 Monte Carlo study warn?',
        a: 'Bootstrap is ideal',
        b: 'CLT is ideal',
        c: 'Bootstrap is also unreliable',
        e: 'Error bars are useless',
        mmr: 200,
        tags: ['Building Eval Sets', 'Small-Sample Intervals'],
        explanation: 'A 2026 Monte Carlo study of evals under 100 items found CLT intervals too narrow and also warned against bootstrap intervals. A 2025 position paper recommended frequentist and Bayesian alternatives.'
    },
    {
        setup: 'You switch your judge from Gemini 2.5 Flash to a Claude model.',
        question: 'How might its taste for answer length change?',
        a: 'No change at all',
        b: 'Prefers longer more',
        c: 'Prefers concise answers',
        e: 'Ignores all content',
        mmr: 200,
        tags: ['Judge Bias & Mitigation', 'Switching Judges'],
        explanation: 'In 2025 and 2026 judges, Gemini 2.5 Pro, Gemini 2.5 Flash and Llama preferred longer answers, Claude preferred concise ones and GPT-4o was neutral. Verbosity bias is model-specific.'
    },
    {
        setup: 'Your reward model sees two equal answers, one decorated with emojis and bold text.',
        question: 'Which did 2024 reward models tend to prefer?',
        a: 'The plain answer',
        b: 'Neither answer',
        c: 'The formatted answer',
        e: 'The shorter answer',
        mmr: 200,
        tags: ['Judge Bias & Mitigation', 'Decorated Answers'],
        explanation: 'In 2024, GPT-4 and reward models on RewardBench favored lists, bold text and emojis, and models learned to exploit the bias. Across five 2026 judges, style bias ran from 0.10 to 0.76.'
    },
    {
        setup: 'Your judge marks nearly every answer as correct during testing.',
        question: 'What error is it most likely making?',
        a: 'Rejecting good answers',
        b: 'Swapping positions',
        c: 'Accepting wrong answers',
        e: 'Changing formats',
        mmr: 200,
        tags: ['Judge Validation', 'Over-Acceptance'],
        explanation: 'Judges are lenient: 14 judges on 366 Python programs in 2025 reached a 96 percent true positive rate against under 25 percent true negatives. Judges without a reference over-credited answers in 2026.'
    },
    {
        setup: 'A benchmark pairs hard knowledge, reasoning, math and coding answers where correctness decides.',
        question: 'How did strong 2024 judges perform there?',
        a: 'Near perfect',
        b: 'Above human experts',
        c: 'Slightly above random',
        e: 'Far below random',
        mmr: 200,
        tags: ['Judge Validation', 'Correctness Pairs'],
        explanation: 'On JudgeBench in 2024, strong judges such as GPT-4o performed only slightly better than random on response pairs where correctness rather than preference decides.'
    },
    {
        setup: 'A teammate swaps one LLM judge for another from a different provider mid-project.',
        question: 'What should the team expect to change?',
        a: 'Nothing at all',
        b: 'Only the cost',
        c: 'Score severity',
        e: 'Prompt length',
        mmr: 200,
        tags: ['Judge Validation', 'Provider Swaps'],
        explanation: 'In 2026, judge severity spanned 219 points on a 1,000-point scale across 12 judges from four providers, far beyond the gap between trained humans. Scores from different judges are not interchangeable.'
    },
    {
        setup: 'Frontier judges from different providers all make the same mistake on one item.',
        question: 'What did a 2026 study find about such shared errors?',
        a: 'They never happen',
        b: 'Only small judges share',
        c: 'Strongest among frontier judges',
        e: 'They cancel out',
        mmr: 200,
        tags: ['Judge Validation', 'Frontier Dependence'],
        explanation: 'A 2026 study found error dependence even stronger among high-accuracy frontier judges from different providers than across the full bank, where ten judges carried the information of about 3.5 independent ones.'
    },
    {
        setup: 'Your stochastic leaderboard reports one run per model, with no error bars.',
        question: 'What did a 2025 study advise practitioners to do?',
        a: 'Use one run',
        b: 'Hide uncertainty',
        c: 'Repeat each run',
        e: 'Drop sampling',
        mmr: 200,
        tags: ['Repeatability', 'Repetition Advice'],
        explanation: 'A 2025 re-evaluation of eight models on AI4Math advised treating evaluation as an experiment, reporting uncertainty and using at least two repetitions under stochastic decoding, which removed about 83 percent of rank inversions.'
    },
    {
        setup: 'Your safety benchmark samples at temperature 1.0 and checks each prompt once.',
        question: 'How many samples did 2025 work suggest at high temperature?',
        a: 'Exactly one',
        b: 'Two at most',
        c: 'More than three',
        e: 'None needed',
        mmr: 200,
        tags: ['Repeatability', 'Sample Counts'],
        explanation: 'A 2025 study of refusal stability recommended one sample at greedy decoding, three at low temperature, more at higher temperature and ten when pooling, because 18 to 28 percent of prompts flipped.'
    },
    {
        setup: 'You plan five generations per prompt but worry about the cost.',
        question: 'What did 2025 work show about several generations?',
        a: 'No accuracy gain',
        b: 'Only higher cost',
        c: 'More accurate estimates',
        e: 'Biased estimates',
        mmr: 200,
        tags: ['Repeatability', 'Generation Budgets'],
        explanation: 'A 2025 hierarchical model showed that multiple generations per prompt estimate the benchmark score more accurately and lower its variance, compared with one deterministic or random generation.'
    },
    {
        setup: 'ChatGPT fills in masked wrong options on MMLU items in 2023.',
        question: 'What exact match rate did ChatGPT reach?',
        a: 'About 2 percent',
        b: 'About 25 percent',
        c: 'About 52 percent',
        e: 'About 99 percent',
        mmr: 200,
        tags: ['Benchmark Contamination', 'Masked Options'],
        explanation: 'In 2023, ChatGPT guessed masked wrong options on MMLU with 52 percent exact match and GPT-4 with 57 percent. ChatGPT also reconstructed HumanEval content in 2024.'
    },
    {
        setup: 'Your coding benchmark is evolved into new problems, and the scores drop.',
        question: 'What else can explain part of the drop?',
        a: 'Hardware changes',
        b: 'Random seeds',
        c: 'Style overfitting',
        e: 'Grader errors',
        mmr: 200,
        tags: ['Benchmark Contamination', 'Mixed Causes'],
        explanation: 'Evolving HumanEval cut 51 models\' scores by 39.4 percent in 2024, but the drop mixes contamination with overfitting to the style of the original problems, so it does not isolate memorization.'
    },
    {
        setup: 'You run likelihood-based attacks on models up to 12B parameters trained on the Pile.',
        question: 'How did most attacks compare with random guessing?',
        a: 'Far better',
        b: 'Twice as good',
        c: 'Barely better',
        e: 'Perfectly accurate',
        mmr: 200,
        tags: ['Benchmark Contamination', 'Pile Experiments'],
        explanation: 'A 2024 large-scale evaluation on models from 160M to 12B trained on the Pile found membership inference attacks barely outperforming random guessing in most settings, because of huge datasets and few training passes.'
    },
    {
        setup: 'Commonsense benchmark scores rise across model releases from six families.',
        question: 'What did leave-one-family-out tests show about prediction?',
        a: 'Strong for all tasks',
        b: 'Perfect transfer',
        c: 'Narrow and limited',
        e: 'Random everywhere',
        mmr: 200,
        tags: ['Benchmark Validity', 'Held-Out Families'],
        explanation: 'A 2026 study of 23 models from six families, validated by leaving one family out, found general benchmark scores predicting downstream performance for only a narrow set of tasks.'
    },
    {
        setup: 'Reasoning benchmarks get new, harder versions every year or two.',
        question: 'What keeps driving the need for replacements?',
        a: 'Licensing costs',
        b: 'Server limits',
        c: 'Benchmark saturation',
        e: 'Author turnover',
        mmr: 200,
        tags: ['Benchmark Validity', 'Replacement Cycle'],
        explanation: 'A 2025 investigation of OpenAI, Anthropic and Google model families found results saturating across reasoning benchmarks, driving a continuous need for harder replacements. Saturated benchmarks stop separating frontier models.'
    },
    {
        setup: 'An attacker wants to promote one model on Chatbot Arena with rigged votes.',
        question: 'How many new votes did omnipresent rigging need?',
        a: 'Millions',
        b: 'One',
        c: 'Hundreds',
        e: 'Billions',
        mmr: 200,
        tags: ['Benchmark Validity', 'Rigged Votes'],
        explanation: 'On about 1.7 million historical Chatbot Arena votes in 2025, omnipresent rigging strategies that exploit the rating mechanism improved a target model\'s rank with only hundreds of new votes.'
    },
    {
        setup: 'Your benchmark has thousands of items, and you use CLT-based error bars.',
        question: 'When did a 2025 paper call CLT error bars fine?',
        a: 'Never',
        b: 'Under 50 items',
        c: 'Thousands of items',
        e: 'Only for judges',
        mmr: 200,
        tags: ['Building Eval Sets', 'When CLT Works'],
        explanation: 'A 2025 position paper found CLT-based uncertainty appropriate for benchmarks with thousands of examples and badly underestimated on smaller, specialized benchmarks under a few hundred items.'
    },
    {
        setup: 'A startup\'s only evaluation is engineers reading outputs before each release.',
        question: 'How typical is that in 2026 practice?',
        a: 'Very unusual',
        b: 'Banned',
        c: 'Quite typical',
        e: 'Only historical',
        mmr: 200,
        tags: ['Building Eval Sets', 'Reading Outputs'],
        explanation: 'Nineteen practitioner interviews in 2026 found product teams evaluating largely by informal reading of outputs. Formative interviews in 2023 also found developers spending large effort reading outputs by hand.'
    },
    {
        setup: 'Industry practitioners and open-source agent projects each describe their testing.',
        question: 'Where did industry put more emphasis?',
        a: 'Mocking',
        b: 'Unit tests',
        c: 'Non-functional testing',
        e: 'No testing',
        mmr: 200,
        tags: ['Building Eval Sets', 'Industry Practice'],
        explanation: 'A 2026 study combining 2,572 open-source agent tests with 10 practitioner interviews found industry placing more emphasis on non-functional testing, while both lacked formal foundations and good test data.'
    },
];
exports.default = midQuestions;
