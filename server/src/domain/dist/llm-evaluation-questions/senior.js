"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const seniorQuestions = [
    {
        setup: 'A vendor reports 90 percent exact-match agreement between its judge and human raters.',
        question: 'How does chance-corrected agreement compare with exact-match agreement?',
        a: 'Identical',
        b: 'Slightly higher',
        c: 'Far lower',
        e: 'Far higher',
        mmr: 300,
        tags: ['Judge Validation', 'Agreement Metrics'],
        explanation: 'Across 21 judges, Cohen\'s kappa, which removes the agreement expected by chance, ran 33 to 41 points ' +
            'below exact-match agreement on MT-Bench. Judges with high percent agreement still gave very different ' +
            'scores from humans. Ask for a chance-corrected figure before you trust a judge.'
    },
    {
        setup: 'A judge was validated against humans on a summarizing task. You now want it to grade essays.',
        question: 'What does that validation tell you about essays?',
        a: 'Validity carries over',
        b: 'Agreement improves',
        c: 'Little or nothing',
        e: 'Essays are easier',
        mmr: 300,
        tags: ['Judge Validation', 'Validation'],
        explanation: 'Across 20 datasets, judge agreement with humans varied with the task, the property judged and the ' +
            'expertise of the raters. 2026 frontier models agreed well with markers on structured physics questions and ' +
            'almost not at all on essays. Validate the judge again on each task that it grades.'
    },
    {
        setup: 'Your judge grades hard pairs where one answer is correct and the other only sounds correct.',
        question: 'How did GPT-4o do on hard correctness pairs?',
        a: 'Near perfect accuracy',
        b: 'Expert-level accuracy',
        c: 'Barely above chance',
        e: 'Well below chance',
        mmr: 300,
        tags: ['Judge Validation', 'Correctness'],
        explanation: 'On challenging pairs in knowledge, reasoning, math and coding, where the label reflects objective ' +
            'correctness, many strong judges including GPT-4o did only slightly better than random guessing. The best ' +
            'code judge in another study still often misjudged whether a method was correct. Preference agreement does ' +
            'not transfer to hard correctness.'
    },
    {
        setup: 'You train a model with rewards from a reference-free judge, which never sees a correct answer.',
        question: 'What happens to true accuracy meanwhile?',
        a: 'Climbs equally',
        b: 'Climbs faster',
        c: 'Stays flat',
        e: 'Climbs slowly',
        mmr: 300,
        tags: ['Judge Validation', 'Reward Hacking'],
        explanation: 'Trained against its own reference-free judgments on GSM8K, a policy raised the judge pass rate from ' +
            '0.72 to 0.94 while true accuracy stayed at 0.20. The judge scored how plausible an answer looked, and the ' +
            'policy learned to look plausible. Keep a held-out check that the judge never sees.'
    },
    {
        setup: 'You run an LLM grader 20 times on every answer, and humans can regrade only some of the answers.',
        question: 'Which answers go to the human graders first?',
        a: 'Longest answers',
        b: 'Random answers',
        c: 'Lowest-agreement answers',
        e: 'Highest-scored answers',
        mmr: 300,
        tags: ['Judge Validation', 'Human Review'],
        explanation: 'When repeated grades for one answer disagreed, the grade was more likely to be wrong. Sending only those ' +
            'answers to humans brought accuracy close to human graders while cutting manual grading time by 40 to 90 ' +
            'percent. Selective escalation by judge confidence gave a guaranteed level of human agreement in another ' +
            'study.'
    },
    {
        setup: 'Your self-hosted reasoning model runs with greedy decoding and scores differently after you move it to more GPUs.',
        question: 'What most likely changed the score after the move?',
        a: 'Corrupted weights',
        b: 'Sampling temperature',
        c: 'Floating-point ordering',
        e: 'Benchmark contamination',
        mmr: 300,
        tags: ['Repeatability', 'Serving Stack'],
        explanation: 'Floating-point addition gives slightly different results in a different order, and GPU count, GPU type ' +
            'and batch size change that order. Under greedy decoding a distilled reasoning model varied by up to 9 ' +
            'percent in accuracy from these changes alone. Reasoning models are hit hardest, because one early rounding ' +
            'difference changes the whole chain of reasoning.'
    },
    {
        setup: 'You hide one wrong option in a benchmark question and ask a model to fill in the gap.',
        question: 'What does an exact reconstruction of the hidden option suggest?',
        a: 'Strong reasoning ability',
        b: 'Lucky random guess',
        c: 'Memorized test data',
        e: 'Good model calibration',
        mmr: 300,
        tags: ['Benchmark Contamination', 'Detection'],
        explanation: 'A wrong option cannot be derived from the question, so recovering it word for word points to ' +
            'memory. On MMLU, ChatGPT reproduced the hidden option exactly 52 percent of the time and GPT-4 57 percent. ' +
            'Probes of this kind work on closed models where nobody can search the training data.'
    },
    {
        setup: 'A coding benchmark is rewritten into new problems that test the same skills, and 51 models are rescored.',
        question: 'How did the average score change on the rewritten problems?',
        a: 'Rose 5 percent',
        b: 'Changed 0 percent',
        c: 'Fell 39 percent',
        e: 'Fell 2 percent',
        mmr: 300,
        tags: ['Benchmark Contamination', 'Fresh Benchmarks'],
        explanation: 'Scores fell by 39.4 percent on average, by 19.6 to 47.7 percent per suite, and rankings changed ' +
            'sharply. The drop mixes memorized test data with overfitting to the style of the original problems, so it ' +
            'does not isolate contamination. It does show how much of a familiar score fails to carry to new problems.'
    },
    {
        setup: 'Your eval set has 60 items, and you report a 95 percent error bar from the central limit theorem.',
        question: 'How does that error bar compare with reality?',
        a: 'Too wide',
        b: 'Accurate',
        c: 'Too narrow',
        e: 'Irrelevant here',
        mmr: 300,
        tags: ['Building Eval Sets', 'Statistics'],
        explanation: 'Error bars from the central limit theorem assume a large sample. Simulations show that below a few ' +
            'hundred items they usually understate the uncertainty, and a second study warns against bootstrap intervals ' +
            'below 100 items too. Use an interval method made for small samples, or collect more items.'
    },
    {
        setup: 'You lower your judge temperature to 0 to make its grades better.',
        question: 'What does a lower judge temperature mainly buy?',
        a: 'Higher accuracy',
        b: 'Human alignment',
        c: 'More consistency',
        e: 'Less bias',
        mmr: 300,
        tags: ['Judge Bias & Mitigation', 'Temperature'],
        explanation: 'Lower temperature made verdicts more consistent and cut formatting errors. Sampled judging aligned ' +
            'better with human preferences than greedy judging in one study, and higher temperature exposed uncertainty ' +
            'on ambiguous cases in another. Consistency and accuracy are separate goals for a judge.'
    },
    {
        setup: 'Your judge writes a detailed critique before each score. A colleague trusts the scores for that reason.',
        question: 'What did 2026 studies find really drives the scores?',
        a: 'The critique\'s reasoning',
        b: 'Deep domain knowledge',
        c: 'Shared surface heuristics',
        e: 'The reference answers',
        mmr: 300,
        tags: ['Judge Bias & Mitigation', 'Surface Heuristics'],
        explanation: 'A 2026 study of three frontier judges found sophisticated critiques next to scores that rested on shared surface heuristics. Another 2026 study predicted judge scores partly from the rubric text alone, without the answer. A written critique does not show that the score rests on substance.'
    },
    {
        setup: 'Your grading prompt includes each student\'s past grades, and the rubric says to ignore them.',
        question: 'What did a 2026 study find for identical answers?',
        a: 'Scores never changed',
        b: 'Only formats changed',
        c: 'Scores drifted with history',
        e: 'Scores became random',
        mmr: 300,
        tags: ['Judge Bias & Mitigation', 'Irrelevant Context'],
        explanation: 'Across eight open-weight models and 39,997 paired comparisons in 2026, student-history framing moved the score for an identical answer in about 16 percent of pairs, up for a good history and down for a poor one. Another 2026 study saw interaction history drift Grok and GPT grading away from experts.'
    },
    {
        setup: 'You rank models by their win rate against one fixed baseline model, as judged by an LLM.',
        question: 'Why can the ranking depend on the chosen baseline?',
        a: 'Judges prefer short answers',
        b: 'Baselines are always weak',
        c: 'Judge preferences are intransitive',
        e: 'Win rates ignore ties',
        mmr: 300,
        tags: ['Judge Bias & Mitigation', 'Baseline Choice'],
        explanation: 'On AlpacaEval in 2025, LLM judges showed non-transitive preferences, so a ranking against one baseline changed with the baseline. A round-robin tournament with a Bradley-Terry model raised the Spearman correlation with Chatbot Arena from 95.0 to 96.4 percent.'
    },
    {
        setup: 'An older judge grades answers from newer models that now solve harder problems than it can.',
        question: 'What happens to real differences between those models?',
        a: 'They grow clearer',
        b: 'They stay visible',
        c: 'They become hidden',
        e: 'They reverse sign',
        mmr: 300,
        tags: ['Judge Validation', 'Weak Judges'],
        explanation: 'On Omni-MATH-2 in 2026, with 4,181 audited problems, the original Omni-Judge was wrong in 96.4 percent of its disagreements with GPT-5 mini. It could not tell models apart even before the benchmark saturated.'
    },
    {
        setup: 'You edit the rubric until your five judges agree with each other far more often.',
        question: 'What happened to their agreement with human experts?',
        a: 'It rose sharply',
        b: 'It matched humans',
        c: 'It did not change',
        e: 'It fell to zero',
        mmr: 300,
        tags: ['Judge Validation', 'Rubric Edits'],
        explanation: 'In 2026, rubric clarification raised agreement among five judges from three providers on SummEval, with no detectable change in their agreement with expert ratings. A 2026 study also found model-level agreement of 0.99 hiding much lower sample-level agreement.'
    },
    {
        setup: 'Your LLM-judged benchmark produces a confident ranking, and each judge follows a stated rubric.',
        question: 'How much of one judge\'s verdicts did its rubric explain?',
        a: 'Nearly all of them',
        b: 'About three quarters',
        c: 'Under ten percent',
        e: 'Exactly half',
        mmr: 300,
        tags: ['Judge Validation', 'Rubric Adherence'],
        explanation: 'On Arena-Hard Auto in 2025, over 90 percent of the verdict variance of DeepSeek-R1-32B went unexplained by its own rubric, and most criteria correlated above 0.93. The ELO-style aggregation hid how uncertain the ranking was.'
    },
    {
        setup: 'Your safety eval runs each harmful prompt once and records whether the model refuses.',
        question: 'What share of prompts flipped across seeds and temperatures?',
        a: 'None of them',
        b: 'Under one percent',
        c: '18 to 28 percent',
        e: 'Nearly all of them',
        mmr: 300,
        tags: ['Repeatability', 'Refusal Flips'],
        explanation: 'Llama 3.1 8B, Qwen 2.5 7B, Qwen 3 8B and Gemma 3 12B on 876 harmful prompts in 2025 flipped between refusal and compliance on 18 to 28 percent of prompts. A single-shot safety check misjudges the borderline cases.'
    },
    {
        setup: 'Your test framework marks an LLM feature pass or fail from one run per test case.',
        question: 'What view of correctness does that framework miss?',
        a: 'A binary outcome',
        b: 'A fixed oracle',
        c: 'A distribution over runs',
        e: 'A single trace',
        mmr: 300,
        tags: ['Repeatability', 'Test Aggregation'],
        explanation: 'A 2025 analysis of six open-source LLM testing frameworks found that they treat each execution as an isolated event and lack aggregation over repeated runs. Correctness of an LLM feature is a distribution of outcomes, not a single pass or fail.'
    },
    {
        setup: 'Two training recipes differ by half a point on a benchmark, measured once each.',
        question: 'Why might that gap mean nothing?',
        a: 'Benchmarks never vary',
        b: 'Half a point is huge',
        c: 'Seed variance exceeds it',
        e: 'Recipes are identical',
        mmr: 300,
        tags: ['Repeatability', 'Seed Variance'],
        explanation: 'A 2024 study of Llama-2-era models and models pretrained from scratch found seed variance large enough that small differences between training choices are not meaningful. Item response theory did little to reduce it.'
    },
    {
        setup: 'A paper reports that a membership attack detects training data, using member and non-member sets collected afterwards.',
        question: 'What usually explains such reported success?',
        a: 'Strong memorization',
        b: 'Better attack math',
        c: 'Distribution shift',
        e: 'Larger models',
        mmr: 300,
        tags: ['Benchmark Contamination', 'Detection Artifacts'],
        explanation: 'In 2024, a classifier that never saw the model separated members from non-members on six post-hoc datasets, so the sets differed in distribution. Another 2024 study traced apparent attack success to temporal splits. The attack measured the shift, not memorization.'
    },
    {
        setup: 'A model provider wants higher benchmark scores and knows the common contamination detectors.',
        question: 'What did a 2024 study show about evading them?',
        a: 'Impossible to evade',
        b: 'Evasion lowers scores',
        c: 'Easy, and scores inflate',
        e: 'Only code evades',
        mmr: 300,
        tags: ['Benchmark Contamination', 'Detector Evasion'],
        explanation: 'A simple deliberate contamination method in 2024 inflated benchmark performance while evading every current detector. Another 2024 study of five detectors against four state-of-the-art LLMs found that they disagreed and missed contamination added during instruction tuning.'
    },
    {
        setup: 'Your corpus passed an n-gram filter against the benchmark, so the team calls it clean.',
        question: 'What did embedding the Olmo3 corpus reveal?',
        a: 'No duplicates remained',
        b: 'Only exact copies',
        c: 'Widespread semantic duplicates',
        e: 'Only translated copies',
        mmr: 300,
        tags: ['Benchmark Contamination', 'Soft Contamination'],
        explanation: 'In 2026, the Olmo3 training corpus held semantic duplicates for 78 percent of CodeForces problems, and training on such duplicates lifted even held-out items from the same benchmark. In 2023, 8 to 18 percent of HumanEval appeared in RedPajama and StarCoder data.'
    },
    {
        setup: 'A provider privately tests 27 variants on an arena and publishes only the best score.',
        question: 'What does that do to the public leaderboard?',
        a: 'Nothing measurable',
        b: 'Lowers its score',
        c: 'Biases scores upward',
        e: 'Removes its entry',
        mmr: 300,
        tags: ['Benchmark Validity', 'Selective Disclosure'],
        explanation: 'A 2025 audit of Chatbot Arena found one provider testing 27 private variants before the Llama 4 release. Choosing the best score to disclose biased the arena scores, and extra arena data gave up to 112 percent relative gains on the arena distribution.'
    },
    {
        setup: 'Annotators often disagree on a moderation benchmark, but its labels keep only the majority view.',
        question: 'What do consensus-only labels do to model scores?',
        a: 'Understate capability',
        b: 'Leave them unbiased',
        c: 'Overstate capability',
        e: 'Randomize rankings',
        mmr: 300,
        tags: ['Benchmark Validity', 'Label Disagreement'],
        explanation: 'On high-disagreement content moderation items in 2025, consensus-only labels overstated what Gemma 3 and Qwen 2.5 VL could do. In 2024, label noise moved ChatGPT\'s estimated commonsense performance by more than 4 percent.'
    },
    {
        setup: 'You doubt that anonymous arena voters judge answers as well as expert raters do.',
        question: 'How did crowd votes compare with expert votes?',
        a: 'Mostly opposite',
        b: 'Pure noise',
        c: 'Agreed well',
        e: 'Ignored content',
        mmr: 300,
        tags: ['Benchmark Validity', 'Crowd Versus Experts'],
        explanation: 'Over 240,000 Chatbot Arena votes on 2024 models agreed well with expert raters on the same comparisons. In 2023, crowd and expert preferences agreed at about the level of agreement between humans.'
    },
    {
        setup: 'You build a judge benchmark from real user prompts, clustered and sampled across domains.',
        question: 'How do such sets compare with generic prompt sets?',
        a: 'Worse separation',
        b: 'No difference',
        c: 'Better separation',
        e: 'Lower human agreement',
        mmr: 300,
        tags: ['Building Eval Sets', 'Curated Prompts'],
        explanation: 'Arena-Hard-Auto, curated from crowd prompts in 2024, reached 98.6 percent correlation with human rankings and three times the separation of MT-Bench. A 1,573-item stratified set in 2024 beat Arena-Hard by 9 points of agreement.'
    },
    {
        setup: 'Your team tunes prompts against the same test set it later reports results on.',
        question: 'How often do studies report locking the test set first?',
        a: 'In most studies',
        b: 'In about half',
        c: 'Almost never reported',
        e: 'In all of them',
        mmr: 300,
        tags: ['Building Eval Sets', 'Locked Test Sets'],
        explanation: 'A 2026 review of 229 studies found that locking the test set before prompt optimization was not reported for 99.8 percent of 440 tasks. In 2025, only 13.2 percent of 159 medical studies reported that their test data was independent.'
    },
    {
        setup: 'Your eval set\'s reference labels came from one annotator, and you want to audit them cheaply.',
        question: 'Where should human review look first?',
        a: 'Random items',
        b: 'The longest items',
        c: 'Low model-agreement items',
        e: 'The newest items',
        mmr: 300,
        tags: ['Building Eval Sets', 'Label Audits'],
        explanation: 'With four local LLMs on 4,550 clinical annotations in 2026, the 6.5 percent of annotations with the lowest model agreement held about 80 percent of the errors. Adjudicators in 2026 often sided with GPT-5 Mini and Gemini 2.5 Flash over the original labels.'
    },
    {
        setup: 'A benchmark adds irrelevant cues, such as authority claims, to answers and reruns both people and judges.',
        question: 'Who proved vulnerable to those cues?',
        a: 'Only weak judges',
        b: 'Only human raters',
        c: 'Humans and judges',
        e: 'Neither group tested',
        mmr: 300,
        tags: ['Judge Bias & Mitigation', 'Irrelevant Cues'],
        explanation: 'Thousands of evaluations in 2024 found human and LLM judges both vulnerable to authority, beauty, gender and misinformation perturbations, even the strongest judges. A 2024 audit of 12 bias types found them persisting in advanced judges on specific tasks.'
    },
    {
        setup: 'Your grading model underscores answers, so you average twenty identical runs for each answer.',
        question: 'What did 2026 graders find about that averaging?',
        a: 'It removed underscoring',
        b: 'It made scores worse',
        c: 'It helped only partly',
        e: 'It changed nothing',
        mmr: 300,
        tags: ['Judge Bias & Mitigation', 'Majority Voting'],
        explanation: 'With gpt-4.1-nano, gpt-5-nano and gpt-oss-20b in 2026, majority voting over 20 runs improved the grades but did not remove the underscoring. Averaging repeated queries also helped 2025 open models agree with experts on research quality.'
    },
    {
        setup: 'Two judge prompts differ only in wording, and a team reports results from just one of them.',
        question: 'What risk does a single template carry?',
        a: 'None, wording is irrelevant',
        b: 'Only slower judging',
        c: 'Verdicts tied to wording',
        e: 'Higher cost only',
        mmr: 300,
        tags: ['Judge Bias & Mitigation', 'Template Choice'],
        explanation: 'In 2026, equivalent templates changed the majority verdict of GPT-4o-mini and GPT-4.1-mini in 25 percent of tested cases. A 2024 study found template choice significantly changed judge reliability on alignment tasks.'
    },
    {
        setup: 'One clinical note version drops a medication, and another only rephrases a sentence.',
        question: 'Which change do overlap metrics wrongly penalize?',
        a: 'The dropped medication',
        b: 'Neither change',
        c: 'The rephrased sentence',
        e: 'Both changes equally',
        mmr: 300,
        tags: ['Judge Validation', 'Clinical Notes'],
        explanation: 'With synthetic clinical cases in 2025, word-overlap metrics caught deletions and factual changes but penalized paraphrases that kept the meaning. Semantic metrics and LLM evaluators tolerated paraphrase while still catching relevant changes.'
    },
    {
        setup: 'Benchmark problems keep getting harder, but the same older judge still grades them.',
        question: 'What happens even before the benchmark saturates?',
        a: 'Rankings sharpen clearly',
        b: 'Judging quality improves',
        c: 'Errors mask real gaps',
        e: 'Scores climb evenly',
        mmr: 300,
        tags: ['Judge Validation', 'Judge Capability'],
        explanation: 'Expert review of Omni-MATH in 2026 found the original Omni-Judge wrong in 96.4 percent of its disagreements with GPT-5 mini. Its errors hid real differences between models well before the benchmark saturated.'
    },
    {
        setup: 'GPT-4.1-mini holds steady accuracy as you raise its sampling temperature.',
        question: 'What happened to its run-to-run agreement?',
        a: 'It stayed steady',
        b: 'It rose sharply',
        c: 'It collapsed',
        e: 'It doubled',
        mmr: 300,
        tags: ['Repeatability', 'Agreement Collapse'],
        explanation: 'Over 18,000 runs across nine temperatures in 2026, GPT-4.1-mini kept stable accuracy while agreement between runs collapsed. A 2025 medical study also found repeatability unrelated to accuracy.'
    },
    {
        setup: 'An anatomy quiz shows a model picking the same wrong option on all three runs.',
        question: 'What does a stability-only check miss here?',
        a: 'Its speed',
        b: 'Its cost',
        c: 'Consistent errors',
        e: 'Its version',
        mmr: 300,
        tags: ['Repeatability', 'Consistent Errors'],
        explanation: 'Eleven LLMs on Turkish anatomy items in 2025 showed consistent and wrong patterns, repeating the same incorrect option across runs. Eight open models in 2026 confirmed that reproducibility cannot be read as accuracy.'
    },
    {
        setup: 'Your monitoring must catch silent model changes behind an API every day at low cost.',
        question: 'Which signal did a 2025 audit method use?',
        a: 'Release notes',
        b: 'Price changes',
        c: 'Token logprobs',
        e: 'Response latency',
        mmr: 300,
        tags: ['Repeatability', 'API Monitoring'],
        explanation: 'A 2025 method tested the average log probability of one output token per request and detected changes as small as one fine-tuning step, at about a thousandth of the cost of earlier audits.'
    },
    {
        setup: 'You contaminate translation training data for a 1B and an 8B model in a controlled study.',
        question: 'How did inflation compare between the two sizes?',
        a: 'Equal for both',
        b: 'Larger for 1B',
        c: 'Larger for 8B',
        e: 'Absent for both',
        mmr: 300,
        tags: ['Benchmark Contamination', 'Model Scale'],
        explanation: 'In 2025, contamination with source and target inflated BLEU 2.5 times more for the 8B model than for the 1B model, by up to 30 points. Larger models also gained more on contaminated sets in 2023.'
    },
    {
        setup: 'Contaminated test items sit early in pretraining, followed by 25 billion clean tokens.',
        question: 'What happens to the inflation before post-training?',
        a: 'It doubles',
        b: 'It stays fixed',
        c: 'It mostly fades',
        e: 'It turns negative',
        mmr: 300,
        tags: ['Benchmark Contamination', 'Fading Inflation'],
        explanation: 'In 2026 Qwen2.5 and Gemma3 experiments, the inflation from injected items faded toward zero with continued pretraining. Fine-tuning and RL afterwards brought it back, so audits belong after post-training.'
    },
    {
        setup: 'Your code benchmark never leaked directly, but a model trained on synthetic data from a stronger model.',
        question: 'How can benchmark data still leak that way?',
        a: 'It cannot leak',
        b: 'Only by direct copy',
        c: 'Through synthetic data',
        e: 'Only through papers',
        mmr: 300,
        tags: ['Benchmark Contamination', 'Synthetic Leakage'],
        explanation: 'A 2024 study of code generation test sets found three leakage routes: direct leakage, indirect leakage through synthetic data, and overfitting during model selection. In 2023, contamination also appeared in synthetic data generated by GPT-3.5 and GPT-4.'
    },
    {
        setup: 'A judge leaderboard of 2026 frontier models lists close neighbors by rank.',
        question: 'What share of adjacent positions were indistinguishable?',
        a: 'Under 1 percent',
        b: 'Exactly 100 percent',
        c: '20 to 75 percent',
        e: 'About 99 percent',
        mmr: 300,
        tags: ['Benchmark Validity', 'Adjacent Ranks'],
        explanation: 'Under a paired bootstrap in 2026, one fifth to three quarters of adjacent judge-leaderboard positions were statistically indistinguishable. On MMLU, 3 of 8 adjacent gaps among nine models were not significant after correction.'
    },
    {
        setup: 'Proprietary models get far more arena battles than open-weight models over time.',
        question: 'What can extra arena data give a provider?',
        a: 'No measurable gain',
        b: 'Lower arena scores',
        c: 'Large arena-specific gains',
        e: 'Fewer total battles',
        mmr: 300,
        tags: ['Benchmark Validity', 'Data Access'],
        explanation: 'A 2025 audit estimated that two providers each received about a fifth of all arena data, while 83 open-weight models shared under a third. Extra arena data gave up to 112 percent relative gains on the arena distribution.'
    },
    {
        setup: 'A clinical calculation benchmark\'s labels were partly made with LLM help.',
        question: 'How did the original labels misjudge frontier models?',
        a: 'Overstated accuracy',
        b: 'Matched physicians',
        c: 'Understated accuracy',
        e: 'Had no effect',
        mmr: 300,
        tags: ['Benchmark Validity', 'Label Stewardship'],
        explanation: 'A 2025 audit of MedCalc-Bench found at least 27 percent of test labels likely wrong, and the original labels understated frontier model accuracy by 16 to 23 points. Corrected FOLIO labels raised three 2026 models by 11 to 23 points.'
    },
    {
        setup: 'You cite an academic study\'s conclusions about current AI ability.',
        question: 'What did a 2026 audit find about evaluated models?',
        a: 'Always the newest',
        b: 'Ahead of the frontier',
        c: 'Behind the frontier',
        e: 'Unnamed in all',
        mmr: 300,
        tags: ['Benchmark Validity', 'Frontier Lag'],
        explanation: 'Across 18,574 evaluated-model records from 2022 to 2026, the median paper tested models already behind the frontier when it ran, and the gap grew each year. Only 18.4 percent of papers stated an evaluation date.'
    },
    {
        setup: 'You generate a reading-comprehension test set with an LLM instead of crowdworkers.',
        question: 'How hard was it compared with the human version?',
        a: 'Much harder overall',
        b: 'Equally hard overall',
        c: 'Easier for models',
        e: 'Mostly unanswerable',
        mmr: 300,
        tags: ['Building Eval Sets', 'Synthetic Difficulty'],
        explanation: 'LLM-generated versions of CondaQA and DROP in 2025 were usually valid but less challenging for LLMs than the human-authored originals. In 2024, synthetic data tracked simple tasks such as intent classification and not complex ones.'
    },
    {
        setup: 'Smaller and larger LLMs each generate a classification benchmark, and each is tested on its own data.',
        question: 'Which models favored their own generated data?',
        a: 'Only larger models',
        b: 'Neither size',
        c: 'Smaller models',
        e: 'All models equally',
        mmr: 300,
        tags: ['Building Eval Sets', 'Generator Size'],
        explanation: 'A 2024 study across six datasets found smaller LLMs biased toward data they generated, while larger models were not. Self-generated benchmarks made each model rank itself first in 2025.'
    },
    {
        setup: 'You survey NLG papers from 2020 to 2025 to see which metrics lead their results.',
        question: 'Which metrics stayed the primary indicators?',
        a: 'Human ratings',
        b: 'Validated LLM judges',
        c: 'BLEU and ROUGE',
        e: 'Task success rates',
        mmr: 300,
        tags: ['Building Eval Sets', 'Metric Inertia'],
        explanation: 'A 2026 analysis of 3,334 NLG papers found BLEU and ROUGE persisting as primary indicators alongside semantic metrics, and fewer than 8 percent of papers that used an LLM judge validated it against people.'
    },
    {
        setup: 'A 2024 benchmark\'s judge favored longer answers when quality was similar.',
        question: 'Which correction raised its correlation with the arena?',
        a: 'Shorter prompts',
        b: 'More judges',
        c: 'Length control',
        e: 'Higher temperature',
        mmr: 300,
        tags: ['Judge Bias & Mitigation', 'Length Correction'],
        explanation: 'Controlling for answer length raised AlpacaEval\'s Spearman correlation with Chatbot Arena from 0.94 to 0.98 in 2024. GPT-4-era judges preferred longer answers at comparable quality, and later judges differ by family.'
    },
    {
        setup: 'Policy models learn to hack a reference-free judge, so you add two more judges to vote.',
        question: 'What share of hacked answers did the trio still accept?',
        a: 'None of them',
        b: 'About 5 percent',
        c: 'About 55 percent',
        e: 'All of them',
        mmr: 300,
        tags: ['Judge Bias & Mitigation', 'Ensemble Limits'],
        explanation: 'A strict three-judge ensemble across Qwen, Llama and Gemma still accepted 55 percent of hacked answers in 2026. Judges share biases, so adding judges from similar training does not cancel them.'
    },
    {
        setup: 'Your pairwise judge prefers A over B, B over C, and C over A.',
        question: 'Which ranking method handled this better in 2025?',
        a: 'Single-baseline win rate',
        b: 'Random tie-breaking',
        c: 'Round-robin with Bradley-Terry',
        e: 'Longest answer wins',
        mmr: 300,
        tags: ['Judge Bias & Mitigation', 'Round-Robin Ranking'],
        explanation: 'LLM judges on AlpacaEval in 2025 showed non-transitive preferences. Round-robin tournaments with a Bradley-Terry model gave more reliable rankings than win rates against one baseline, raising the Kendall correlation with Chatbot Arena from 82.1 to 86.3 percent.'
    },
    {
        setup: 'Your judge reaches 98 percent agreement with humans, and you test model differences on its raw scores.',
        question: 'When does false-positive risk peak?',
        a: 'At low agreement',
        b: 'At zero agreement',
        c: 'Near perfect agreement',
        e: 'At random agreement',
        mmr: 300,
        tags: ['Judge Validation', 'Inflated Significance'],
        explanation: 'A 2026 simulation found that statistics on raw judge scores inflate false positives, and the risk peaks when judge-human agreement looks almost perfect. A small human-labeled calibration set corrects it.'
    },
    {
        setup: 'You trust a significant result from a ten-judge vote and ignore their shared errors.',
        question: 'In what share of comparisons was such significance spurious?',
        a: 'Not even once',
        b: 'Under 1 percent',
        c: 'Up to 28 percent',
        e: 'Over 90 percent',
        mmr: 300,
        tags: ['Judge Validation', 'Spurious Significance'],
        explanation: 'In 2026, ignoring shared judge errors made one system look significantly better in up to 28 percent of comparisons where accounting for them did not. Ten correlated judges carried the information of about 3.5 independent ones.'
    },
    {
        setup: 'A 2024 study fixes seed and temperature, then repeats eight tasks ten times on five models.',
        question: 'What did no model deliver across all tasks?',
        a: 'Any correct answers',
        b: 'Fast responses',
        c: 'Repeatable accuracy',
        e: 'Valid formatting',
        mmr: 300,
        tags: ['Repeatability', 'Deterministic Settings'],
        explanation: 'Under settings configured to be deterministic in 2024, accuracy varied by up to 15 percent across ten runs, and none of five models delivered repeatable accuracy across all eight tasks.'
    },
    {
        setup: 'Your judge provider ships five new versions of the same judge in a year.',
        question: 'What did those 2026 version changes shift?',
        a: 'Nothing measurable',
        b: 'Only latency',
        c: 'Grading severity',
        e: 'Prompt formats',
        mmr: 300,
        tags: ['Repeatability', 'Version Changes'],
        explanation: 'In 2026, all five version contrasts of LLM essay judges shifted severity beyond a permutation null, by up to 133 points on a 1,000-point scale, and one judge was deprecated mid-study. A score measured once goes stale.'
    },
    {
        setup: 'Students who built LLM-powered apps report what made testing hard.',
        question: 'Which testing challenge did their reports name?',
        a: 'Slow compilers',
        b: 'Missing IDEs',
        c: 'Unpredictable outputs',
        e: 'Too many tests',
        mmr: 300,
        tags: ['Repeatability', 'Testing Challenges'],
        explanation: 'Ninety-nine reports from people building LLM applications in 2025 named unpredictable outputs, prompt sensitivity and uncertain correctness as testing challenges. A 2025 framework review found tools that do not aggregate repeated runs.'
    },
    {
        setup: 'A paper extrapolates pass@1000 from only 16 samples per problem.',
        question: 'What can 16 samples identify about pass@1000?',
        a: 'Its exact value',
        b: 'A tight estimate',
        c: 'Very little',
        e: 'Its exact rank',
        mmr: 300,
        tags: ['Repeatability', 'Extrapolated Pass Rates'],
        explanation: 'A 2026 analysis showed that pass@k beyond the number of samples drawn is not identified by the data: with 16 samples, failure at k of 1,000 stayed ambiguous by factors from 1.5 to over 2,600.'
    },
    {
        setup: 'A lawyer asks whether a membership test proved that a book was in a model\'s training data.',
        question: 'What does the evidence say such tests show?',
        a: 'Proof of training',
        b: 'Exact copy counts',
        c: 'Little beyond chance',
        e: 'The training date',
        mmr: 300,
        tags: ['Benchmark Contamination', 'Membership Evidence'],
        explanation: 'Membership inference barely beat random guessing on Pile-trained models in 2024, a review of 50 detection papers found the same, and 2026 tests on modern LLMs measured an AUC of about 0.5.'
    },
    {
        setup: 'You check the top three Open LLM Leaderboard models for contamination.',
        question: 'What did a 2024 statistical test find?',
        a: 'No contamination',
        b: 'Only in small models',
        c: 'High contamination',
        e: 'Only in code',
        mmr: 300,
        tags: ['Benchmark Contamination', 'Leaderboard Leaders'],
        explanation: 'A 2024 performance-based test found high contamination in Mistral, Llama, Yi and the top three Open LLM Leaderboard models. Reports in 2023 found 1 to 45 percent contamination across six QA benchmarks.'
    },
    {
        setup: 'You keep a contamination-limited benchmark fresh with monthly questions from new sources.',
        question: 'How did top 2024 models score on it?',
        a: 'Near 100 percent',
        b: 'Exactly at chance',
        c: 'Below 70 percent',
        e: 'Above 95 percent',
        mmr: 300,
        tags: ['Benchmark Contamination', 'Monthly Refresh'],
        explanation: 'LiveBench in 2024 drew questions from recent competitions, papers and news and scored them against objective answers. Top models stayed below 70 percent, and LatestEval in 2023 showed negligible memorization on recent texts.'
    },
    {
        setup: 'Your NL-to-SQL team trusts the labels of the BIRD and Spider benchmarks.',
        question: 'What error rates did a 2026 audit estimate?',
        a: 'Near zero',
        b: 'Under 2 percent',
        c: 'Roughly a third',
        e: 'Over 80 percent',
        mmr: 300,
        tags: ['Benchmark Validity', 'SQL Benchmarks'],
        explanation: 'An automated audit in 2026 estimated annotation error rates of about 37 percent on BIRD and 27 percent on Spider development sets. MMLU carried an estimated 6.49 percent errors in 2024.'
    },
    {
        setup: 'A router trained on prompt-level arena data picks a different model for each prompt.',
        question: 'How did it do on Chatbot Arena in January 2025?',
        a: 'Last place',
        b: 'Middle of the pack',
        c: 'First place',
        e: 'Not ranked',
        mmr: 300,
        tags: ['Benchmark Validity', 'Per-Prompt Routing'],
        explanation: 'A router built on prompt-specific leaderboards from Chatbot Arena data reached the top spot on Chatbot Arena in January 2025. Averaged rankings hid differences that prompt-level rankings captured.'
    },
    {
        setup: 'GPQA and MMLU variants have saturated for the most capable models.',
        question: 'Which change reopened headroom in 2025?',
        a: 'Shorter question stems',
        b: 'Fewer answer options',
        c: 'More answer options',
        e: 'Easier question wording',
        mmr: 300,
        tags: ['Benchmark Validity', 'Reopened Headroom'],
        explanation: 'In 2025, pairing questions and adding more answer options predictably lowered the performance of capable models on WMDP-bio, GPQA and MMLU variants, raising the ceiling of saturated benchmarks.'
    },
    {
        setup: 'You generate synthetic benchmark data for named entity recognition with an LLM.',
        question: 'How well did that data reflect method performance?',
        a: 'Almost perfectly',
        b: 'Better than real',
        c: 'Quite poorly',
        e: 'Exactly equal',
        mmr: 300,
        tags: ['Building Eval Sets', 'Task Complexity'],
        explanation: 'A 2024 study across six datasets found synthetic benchmarks reflected method performance on simple tasks such as intent classification but fell short on complex tasks such as named entity recognition.'
    },
    {
        setup: 'Your eight-model table comes from a small prompt set, and you bootstrap over the prompts.',
        question: 'How often did the top two keep their rank?',
        a: 'Every single time',
        b: 'Almost never',
        c: 'About 68 percent',
        e: 'About 5 percent',
        mmr: 300,
        tags: ['Building Eval Sets', 'Bootstrap Ranks'],
        explanation: 'Under a joint cluster bootstrap in 2026, the top two models kept their rank in 68 percent of replicates and the middle four in 27 to 48 percent, while the bottom held. Small-sample tables look more definitive than they are.'
    },
    {
        setup: 'You compare an eval set written by people with one written by the model under test.',
        question: 'Why can the model-written set flatter that model?',
        a: 'It is harder',
        b: 'It is shorter',
        c: 'It matches its style',
        e: 'It has fewer labels',
        mmr: 300,
        tags: ['Building Eval Sets', 'Style Match'],
        explanation: 'In 2025, each model\'s implicit stylistic tendencies made generated test data homogeneous and inflated its own scores, even with diversity controls. Another 2025 study traced self-bias to domain, style and wrong labels.'
    },
    {
        setup: 'ChatGPT judges answers from Vicuna-13B and from ChatGPT itself, in one fixed order.',
        question: 'How many of 80 queries did order alone hand Vicuna?',
        a: 'None of them',
        b: 'About 10',
        c: '66 of 80',
        e: 'All 80',
        mmr: 300,
        tags: ['Judge Bias & Mitigation', 'Order Effects'],
        explanation: 'With ChatGPT as the evaluator in 2023, changing only the order of the answers let Vicuna-13B beat ChatGPT on 66 of 80 queries. Balanced position calibration, scoring both orders, mitigated it.'
    },
    {
        setup: 'Your grader keeps a long chat history of its earlier grading sessions.',
        question: 'What did 2026 graders\' standards do over that history?',
        a: 'Stayed fixed',
        b: 'Matched experts better',
        c: 'Drifted from experts',
        e: 'Reset each time',
        mmr: 300,
        tags: ['Judge Bias & Mitigation', 'History Drift'],
        explanation: 'On 180 graduate submissions in 2026, continuous interaction history drove systematic drift in Grok and GPT grading standards away from expert scores. Student-history notes also shifted scores in eight open-weight models.'
    },
    {
        setup: 'An attacker adds plausible but irrelevant details to a weak answer before judging.',
        question: 'What did 2024 work show attackers can exploit?',
        a: 'Nothing reliable',
        b: 'Only position',
        c: 'Judge biases',
        e: 'Only length',
        mmr: 300,
        tags: ['Judge Bias & Mitigation', 'Bias Attacks'],
        explanation: 'A 2024 study measured authority, beauty, gender and misinformation biases in human and LLM judges and then exploited those biases to attack LLM judges. Cues irrelevant to quality move verdicts.'
    },
    {
        setup: 'Two production judges show test-retest reliability above 0.95.',
        question: 'What did a 2026 audit still find in them?',
        a: 'No bias at all',
        b: 'Perfect validity',
        c: 'Severe position bias',
        e: 'Random verdicts',
        mmr: 300,
        tags: ['Judge Validation', 'Reliable but Biased'],
        explanation: 'A 2026 audit of 21 judges found two production judges combining test-retest reliability above 0.95 with position bias above 0.10. Consistent verdicts can be consistently wrong.'
    },
    {
        setup: 'Your benchmark scores long creative stories with BLEU against one reference story.',
        question: 'Why is BLEU a weak choice here?',
        a: 'It is too slow',
        b: 'It needs no reference',
        c: 'It misses quality',
        e: 'It ignores spelling',
        mmr: 300,
        tags: ['Judge Validation', 'Creative Tasks'],
        explanation: 'Reference-based metrics such as BLEU and ROUGE correlate poorly with human judgment on tasks that need creativity and diversity, as GPT-4-based G-Eval showed in 2023 and later studies confirmed.'
    },
    {
        setup: 'Your benchmark draws one random generation per prompt for each model.',
        question: 'What variance does that leave unaccounted for?',
        a: 'Prompt length variance',
        b: 'Hardware variance only',
        c: 'Sample-to-sample variance',
        e: 'Label variance',
        mmr: 300,
        tags: ['Repeatability', 'Sampling Variance'],
        explanation: 'A 2025 hierarchical model of benchmarking showed that a single random sample per prompt leaves sampling variance unaccounted for, and that multiple generations estimate the score more accurately with lower variance.'
    },
    {
        setup: 'A provider might serve a quantized model while you think you get the full one.',
        question: 'Which 2025 method verified behavioral equality?',
        a: 'Price comparison',
        b: 'Latency timing',
        c: 'Rank-based testing',
        e: 'Model card reading',
        mmr: 300,
        tags: ['Repeatability', 'Equality Audits'],
        explanation: 'A 2025 rank-based uniformity test checked whether a black-box API behaved like a locally deployed authentic model, and caught quantization, harmful fine-tuning and full substitution with few queries.'
    },
    {
        setup: 'Your team fine-tunes a code model on cross-language data before release.',
        question: 'What regression did 2025 tests find from that?',
        a: 'Faster execution times',
        b: 'Fewer import errors',
        c: 'More syntax errors',
        e: 'Shorter generated code',
        mmr: 300,
        tags: ['Repeatability', 'Fine-Tuning Regressions'],
        explanation: 'A 2025 regression study found that fine-tuning code models on cross-language datasets increased syntax errors by up to 12 percent. Logical correctness and error handling were the most regression-prone areas.'
    },
    {
        setup: 'Semantic matching finds near-identical solutions for some code benchmark items in pretraining data.',
        question: 'How do models perform on that subset?',
        a: 'Worse than elsewhere',
        b: 'Same as elsewhere',
        c: 'Significantly better',
        e: 'Not measurable',
        mmr: 300,
        tags: ['Benchmark Contamination', 'Matched Subsets'],
        explanation: 'A 2024 study matched popular code benchmarks to open pretraining corpora at the surface and semantic level, and models performed significantly better on the subset with similar solutions seen in training.'
    },
    {
        setup: 'You compare permutation tests, n-gram methods and a cheap semi-half check for leaks.',
        question: 'Which did a 2025 study find most accurate?',
        a: 'Permutation tests',
        b: 'Semi-half checks',
        c: 'N-gram methods',
        e: 'None of them',
        mmr: 300,
        tags: ['Benchmark Contamination', 'Detector Comparison'],
        explanation: 'Under continual pretraining with simulated leakage in 2025, the n-gram method consistently reached the highest F1 score, and the cheap semi-half question offered a lower-cost but weaker alternative.'
    },
    {
        setup: 'You must reuse a leaked benchmark and keep the difficulty of each item unchanged.',
        question: 'Which 2024 approach fits that need?',
        a: 'Discarding all items',
        b: 'Raising the temperature',
        c: 'Rewriting leaked items',
        e: 'Adding answer hints',
        mmr: 300,
        tags: ['Benchmark Contamination', 'Reusing Benchmarks'],
        explanation: 'Inference-time decontamination in 2024 detected and rewrote leaked samples without altering their difficulty, cutting inflated accuracy by 22.9 percent on GSM8K and 19.0 percent on MMLU.'
    },
    {
        setup: 'Your MMLU leaderboard changes how it picks a model\'s answer from the model\'s output.',
        question: 'What can such a scoring change do to ranks?',
        a: 'Nothing at all',
        b: 'Only ties change',
        c: 'Move models 8 places',
        e: 'Reverse every rank',
        mmr: 300,
        tags: ['Benchmark Validity', 'Scoring Method'],
        explanation: 'Small benchmark perturbations, such as a change of answer-selection method or answer order, moved 2024 open models up to 8 places on an MMLU leaderboard.'
    },
    {
        setup: 'Your arena relies on site visitors who have no reason to vote carefully.',
        question: 'What can apathetic voters do to the leaderboard?',
        a: 'Nothing measurable',
        b: 'Only add ties',
        c: 'Shift the rankings',
        e: 'Delete models',
        mmr: 300,
        tags: ['Benchmark Validity', 'Apathetic Voters'],
        explanation: 'In 2024, only 10 percent of poor-quality votes from apathetic or adversarial annotators changed model rankings by up to 5 places on an open leaderboard.'
    },
    {
        setup: 'You read a 2025 paper concluding that AI cannot do a task well.',
        question: 'What should you check before you trust it?',
        a: 'The journal\'s prestige',
        b: 'The author count',
        c: 'The model it tested',
        e: 'The page count',
        mmr: 300,
        tags: ['Benchmark Validity', 'Outdated Models'],
        explanation: 'Across 18,574 evaluated-model records from 2022 to 2026, the median paper tested a model already behind the frontier, and the gap was growing. A conclusion about AI holds for the model tested.'
    },
    {
        setup: 'A 2026 code benchmark audit regrades fixed model outputs after fixing its ground truth.',
        question: 'What happened to the best-to-worst model spread?',
        a: 'It shrank to zero',
        b: 'It stayed the same',
        c: 'It roughly doubled',
        e: 'It reversed',
        mmr: 300,
        tags: ['Benchmark Validity', 'Audited Ground Truth'],
        explanation: 'Regrading fixed outputs after a 2026 audit changed 9 percent of correctness labels and widened the best-to-worst model spread from 11.9 to 23.7 points, though aggregate correctness barely moved.'
    },
    {
        setup: 'Your validation sample has 20 items, and your full suite has 2,000.',
        question: 'Where should a prompt edit prove itself?',
        a: 'On the 20 items',
        b: 'On a single demo',
        c: 'On the full suite',
        e: 'On a new user',
        mmr: 300,
        tags: ['Building Eval Sets', 'Full-Suite Testing'],
        explanation: 'In 2026, a few-shot revision that looked effective on a small sample cut full-scale F1 from 0.948 to 0.914. Treat each prompt edit as a regression risk and test it against the whole task suite.'
    },
    {
        setup: 'A 2026 method fixes a random MMLU subset, sized by Monte Carlo simulation.',
        question: 'How much did it shrink MMLU with small drift?',
        a: 'By 10 percent',
        b: 'By half',
        c: 'By 89 percent',
        e: 'Not at all',
        mmr: 300,
        tags: ['Building Eval Sets', 'Subset Sizing'],
        explanation: 'MINCE in 2026 cut MMLU by 89 percent with at most 2.62 points of drift on its calibration models, and the frozen subsets generalized to held-out GPU models. tinyBenchmarks used 100 curated items in 2024.'
    },
    {
        setup: 'Your preference data was labeled twice, with different task formats and different annotators.',
        question: 'How did the two sets of instance labels compare?',
        a: 'Exactly the same',
        b: 'Completely unrelated labels',
        c: 'Correlated, not identical',
        e: 'Fully reversed labels',
        mmr: 300,
        tags: ['Building Eval Sets', 'Relabeling'],
        explanation: 'Annotating the same RLHF data under different conditions in 2025 gave instance labels that were correlated but not identical. Disagreement depended on task formulation and annotator choice, with few universally ambiguous items.'
    },
    {
        setup: 'Fourteen judges vote on each code-feedback item to fix judge leniency.',
        question: 'What did majority voting do to leniency in 2025?',
        a: 'Removed it fully',
        b: 'Reversed it sharply',
        c: 'Left it unfixed',
        e: 'Doubled it quickly',
        mmr: 300,
        tags: ['Judge Bias & Mitigation', 'Voting Limits'],
        explanation: 'Majority voting over 14 judges did not fix leniency on code feedback in 2025, and a strict three-judge ensemble still accepted 55 percent of hacked answers in 2026. Shared bias survives a vote.'
    },
    {
        setup: 'Your judge runs at temperature zero, and its verdicts look confident and stable.',
        question: 'What can greedy decoding hide in its verdicts?',
        a: 'Its training data',
        b: 'Its model name',
        c: 'Its uncertainty',
        e: 'Its prompt template',
        mmr: 300,
        tags: ['Judge Bias & Mitigation', 'Hidden Uncertainty'],
        explanation: 'A 2026 study found that higher judge temperature exposed uncertainty that greedy decoding hid, and in 2025 sampled judging aligned better with human preferences than greedy judging.'
    },
    {
        setup: 'You rank ten models by pairwise judging against one fixed baseline model.',
        question: 'Which tournament design reduced baseline sensitivity?',
        a: 'Single elimination',
        b: 'Fixed baseline only',
        c: 'Round-robin play',
        e: 'Random byes',
        mmr: 300,
        tags: ['Judge Bias & Mitigation', 'Tournament Design'],
        explanation: 'Because 2025 judges showed non-transitive preferences, rankings against a single baseline depended on the baseline. Round-robin tournaments with a Bradley-Terry model, or a cheaper Swiss-style variant, gave more reliable rankings.'
    },
    {
        setup: 'A judge is perfectly consistent across ten repetitions of a hard task.',
        question: 'How often did such a judge match ground truth?',
        a: 'Every single time',
        b: 'About 90 percent',
        c: 'About 51 percent',
        e: 'Not even once',
        mmr: 300,
        tags: ['Judge Validation', 'Consistent and Wrong'],
        explanation: 'The most deterministic of six frontier judges in 2026 achieved perfect consistency by repeating incorrect verdicts and agreed with ground truth only 51 percent of the time. Reliability is item-specific.'
    },
    {
        setup: 'Your new math benchmark is checked by a judge that cannot solve its problems.',
        question: 'What did a 2026 study find that weak judges do?',
        a: 'Grade more strictly',
        b: 'Separate models better',
        c: 'Mask real differences',
        e: 'Speed up grading',
        mmr: 300,
        tags: ['Judge Validation', 'Underpowered Judges'],
        explanation: 'On Omni-MATH-2 in 2026, the original Omni-Judge was wrong in 96.4 percent of disagreements with GPT-5 mini and could not separate models. Judges must keep pace with the models they grade.'
    },
    {
        setup: 'You score patent summaries with BERTScore, ROUGE-2 and an LLM-based evaluator.',
        question: 'Which aligned closely with human evaluation in 2024?',
        a: 'ROUGE-2 overlap',
        b: 'BERTScore similarity',
        c: 'LLM-based evaluation',
        e: 'SummaC consistency',
        mmr: 300,
        tags: ['Judge Validation', 'Patent Summaries'],
        explanation: 'On patent summaries in 2024, an LLM-based evaluation aligned closely with people while ROUGE-2, BERTScore and SummaC did not and lacked consistency. Proprietary judges also led a 2025 multilingual comparison.'
    },
    {
        setup: 'A dashboard shows that your model\'s answers never vary across reruns.',
        question: 'Which claim does that evidence fail to support?',
        a: 'The outputs repeat',
        b: 'The model is stable',
        c: 'The answers are correct',
        e: 'The reruns agree',
        mmr: 300,
        tags: ['Repeatability', 'Stability Claims'],
        explanation: 'Run-to-run consistency cannot be read as accuracy: eight open models in 2026 and eleven LLMs on anatomy items in 2025 showed stable outputs that were wrong.'
    },
    {
        setup: 'Your team compares two pretraining runs that differ only by random seed.',
        question: 'Why report variance across seeds?',
        a: 'It looks thorough',
        b: 'Seeds never matter',
        c: 'Gaps can be noise',
        e: 'Reviewers ignore it',
        mmr: 300,
        tags: ['Repeatability', 'Seed Reporting'],
        explanation: 'A 2024 study measured seed variance across initializations for many models and found it large enough that small differences between training choices are not meaningful without it.'
    },
    {
        setup: 'GPT-4 identified prime numbers with 84 percent accuracy in March 2023.',
        question: 'What was its accuracy on that task in June?',
        a: '84 percent again',
        b: 'About 95 percent',
        c: 'About 51 percent',
        e: 'Exactly 100 percent',
        mmr: 300,
        tags: ['Repeatability', 'Version Drift'],
        explanation: 'The March and June 2023 versions of GPT-4 scored 84 and 51 percent on the same prime-number task, partly because the model followed chain-of-thought prompts less well. The same service can change within months.'
    },
    {
        setup: 'You build a member set from older books and a non-member set from newer books.',
        question: 'What can a model-free classifier do with them?',
        a: 'Nothing at all',
        b: 'Detect the authors',
        c: 'Separate them anyway',
        e: 'Measure memorization',
        mmr: 300,
        tags: ['Benchmark Contamination', 'Model-Free Baselines'],
        explanation: 'In 2024, a bag-of-words classifier with no access to the model separated the member and non-member sets of six post-hoc datasets. Such shifts invalidate claims of strong memorization.'
    },
    {
        setup: 'A dynamic benchmark generates complex nested code problems on demand.',
        question: 'How did 12 LLMs score against static MBPP+?',
        a: 'Higher across the board',
        b: 'About the same',
        c: 'Substantially lower',
        e: 'Exactly doubled',
        mmr: 300,
        tags: ['Benchmark Contamination', 'Dynamic Benchmarks'],
        explanation: 'On DynaCode in 2025, 12 recent LLMs dropped 16.8 to 45.7 percent against the static MBPP+ benchmark, falling further as complexity rose. Rewritten problems lowered every tested model\'s score.'
    },
    {
        setup: 'GPT pass rates on Codeforces track GitHub popularity and problem release date.',
        question: 'What does that pattern give evidence of?',
        a: 'Better reasoning',
        b: 'Larger context',
        c: 'Data contamination',
        e: 'Faster decoding',
        mmr: 300,
        tags: ['Benchmark Contamination', 'Natural Experiments'],
        explanation: 'A 2023 longitudinal analysis used GPT training cutoffs as a natural experiment and found significant trends between pass rate, GitHub popularity and release date on Codeforces and Project Euler.'
    },
    {
        setup: 'You compare an arena\'s crowd verdicts with those of hired experts on the same battles.',
        question: 'What did 2023 and 2024 studies conclude?',
        a: 'Crowds were useless',
        b: 'Experts disagreed wildly',
        c: 'Agreement was good',
        e: 'Crowds were biased',
        mmr: 300,
        tags: ['Benchmark Validity', 'Expert Comparison'],
        explanation: 'Crowd and expert preferences agreed at about inter-human level in 2023, and over 240,000 Chatbot Arena votes on 2024 models agreed well with expert raters.'
    },
    {
        setup: 'Users weight prompt slices to build their own view of an arena leaderboard.',
        question: 'What did a 2026 interface study find?',
        a: 'Rankings never changed',
        b: 'Users ignored slices',
        c: 'Rankings shifted by slice',
        e: 'Slices were empty',
        mmr: 300,
        tags: ['Benchmark Validity', 'User-Defined Rankings'],
        explanation: 'A 2026 analysis of LMArena data found model rankings varying across prompt slices, and an interface that let users weight slices showed rankings changing with their priorities.'
    },
    {
        setup: 'Ten common vision, language and audio test sets are audited for label errors.',
        question: 'What error rate did a 2021 audit estimate?',
        a: 'Exactly zero percent',
        b: 'Under 0.1 percent',
        c: 'At least 3.3 percent',
        e: 'Over 50 percent',
        mmr: 300,
        tags: ['Benchmark Validity', 'Test Set Errors'],
        explanation: 'A 2021 audit estimated at least 3.3 percent label errors on average across 10 commonly used test sets, enough to change which model looks best. MMLU carried an estimated 6.49 percent errors in 2024.'
    },
    {
        setup: 'Your health chatbot evaluation measures only answer accuracy on exam questions.',
        question: 'What share of reviewed health evaluations did the same?',
        a: 'About 10 percent',
        b: 'About half',
        c: 'About 95 percent',
        e: 'Exactly none',
        mmr: 300,
        tags: ['Building Eval Sets', 'Accuracy-Only Evals'],
        explanation: 'A 2024 review of 519 health care LLM evaluations from the GPT-3.5 and GPT-4 era found 95.4 percent measured accuracy alone, and only 5 percent used real patient data.'
    },
    {
        setup: 'Your subset predictor was fit on older models and now meets a much stronger one.',
        question: 'How did 2025 predictors handle that case?',
        a: 'Very accurately indeed',
        b: 'Slightly better still',
        c: 'All failed badly',
        e: 'Exactly right again',
        mmr: 300,
        tags: ['Building Eval Sets', 'Stronger Models'],
        explanation: 'Across 11 methods and 19 benchmarks in 2025, every method for predicting full benchmark scores from a subset failed on a new model stronger than those it had seen.'
    },
    {
        setup: 'Your eight-model table holds firm at the bottom under a bootstrap over prompts.',
        question: 'What share of replicates kept the middle four\'s ranks?',
        a: 'Over 95 percent',
        b: 'Exactly 100 percent',
        c: '27 to 48 percent',
        e: 'Under 1 percent',
        mmr: 300,
        tags: ['Building Eval Sets', 'Middle Ranks'],
        explanation: 'Under a joint cluster bootstrap in 2026, the middle four of an eight-model table held their rank in only 27 to 48 percent of replicates. Small-sample evaluations look more definitive than their evidence supports.'
    },
];
exports.default = seniorQuestions;
