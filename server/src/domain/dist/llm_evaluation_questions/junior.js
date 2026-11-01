"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const juniorQuestions = [
    {
        setup: 'Your team sets temperature to 0, which always picks the likeliest next token, and runs one prompt ten times.',
        question: 'What do studies find across ten runs at temperature 0?',
        a: 'Always identical',
        b: 'Identical after caching',
        c: 'Outputs still vary',
        e: 'Identical within sessions',
        mmr: 100,
        tags: ['Repeatability', 'Temperature'],
        explanation: 'Temperature 0 removes deliberate sampling and nothing else. ChatGPT, given the same code problem ' +
            'repeatedly, often returned programs that behaved differently, and later studies found the same on several ' +
            'models and on code review. The serving hardware batches requests together, and that changes the arithmetic ' +
            'enough to change a token. Plan for some variation even at temperature 0.'
    },
    {
        setup: 'A model passes your coding task on its first run, and the team plans to ship on that one result.',
        question: 'How far can one passing run overstate retry-free success?',
        a: 'No points',
        b: 'Under one point',
        c: 'Nearly 18 points',
        e: 'Over 60 points',
        mmr: 100,
        tags: ['Repeatability', 'Repeated Runs'],
        explanation: 'Across 16 models run five times on each of 100 programming problems, the usual pass rate exceeded the ' +
            'share of problems solved on every run by up to 17.8 percentage points. The gap was large enough to reverse ' +
            'the ranking of two closely matched models. One pass shows that the model can solve the task, not that it ' +
            'will solve it the next time.'
    },
    {
        setup: 'You use GPT-4 as a judge, a model that grades other answers, to choose between two equally good answers.',
        question: 'Which answer does a GPT-4 judge tend to favor?',
        a: 'The shorter answer',
        b: 'Neither answer',
        c: 'The longer answer',
        e: 'The plainer answer',
        mmr: 100,
        tags: ['Judge Bias & Mitigation', 'Verbosity'],
        explanation: 'GPT-4-era judges preferred the longer of two answers more often than human raters did. When one ' +
            'judge-scored benchmark corrected its scores for answer length, its agreement with human arena rankings rose ' +
            'from 0.94 to 0.98. Recent judges vary on this, but the bias was real for the judges that most early ' +
            'evaluation pipelines used. Judges also tend to favor formatted answers over plain ones.'
    },
    {
        setup: 'A judge model grades a set of answers, and some of those answers came from the judge model itself.',
        question: 'How does a judge score answers that it wrote itself?',
        a: 'Lower than deserved',
        b: 'Exactly like others',
        c: 'Higher than deserved',
        e: 'Randomly against others',
        mmr: 100,
        tags: ['Judge Bias & Mitigation', 'Self-Preference'],
        explanation: 'Against an independent reference judge, GPT-4o and Claude 3.5 Sonnet gave their own outputs higher ' +
            'scores than the quality of those outputs supported. They also favored outputs from other models of the same ' +
            'family. An earlier study of 15 models found the same egocentric pattern. Do not let a model grade a ' +
            'comparison that includes its own work.'
    },
    {
        setup: 'A judge compares two answers shown as A, then B. You swap the order and run the same comparison again.',
        question: 'What happens to the verdicts after the swap?',
        a: 'Never change',
        b: 'Change at random',
        c: 'Shift by position',
        e: 'Reverse completely',
        mmr: 100,
        tags: ['Judge Bias & Mitigation', 'Position Bias'],
        explanation: 'Over 150,000 comparisons by 15 judges showed that position bias is a systematic preference for one ' +
            'slot, not random noise. It was strongest when the two answers were close in quality, which is exactly where ' +
            'the verdict matters. Run each comparison in both orders and count a win only when it survives the swap.'
    },
    {
        setup: 'A judge grades a batch of code feedback in which some of the feedback is valid and some is wrong.',
        question: 'Where does a judge make most mistakes on mixed feedback?',
        a: 'Rejecting valid feedback',
        b: 'Rejecting both equally',
        c: 'Accepting wrong feedback',
        e: 'Formatting its verdicts',
        mmr: 100,
        tags: ['Judge Validation', 'Leniency'],
        explanation: 'On feedback for 366 Python programs, judges accepted valid feedback 96 percent of the time and ' +
            'rejected invalid feedback less than 25 percent of the time. Other studies found the same leniency, ' +
            'especially when no reference answer was given. When most items are valid, this bias hides behind a high ' +
            'overall agreement score.'
    },
    {
        setup: 'A popular public benchmark shows high scores. Contamination means that its test items appeared in the training data.',
        question: 'How common is benchmark contamination across popular models?',
        a: 'Essentially nonexistent',
        b: 'Only small models',
        c: 'Widespread and rising',
        e: 'Fully solved now',
        mmr: 100,
        tags: ['Benchmark Contamination', 'Prevalence'],
        explanation: 'An audit of over 15 models found 1 to 45 percent contamination across six question-answering ' +
            'benchmarks, rising over time. Another study found high contamination in several popular open model ' +
            'families, and 8 to 18 percent of HumanEval turned up in public pre-training sets. A public benchmark score ' +
            'is partly a memory test until shown otherwise.'
    },
    {
        setup: 'A judge grades answers to hard finance questions, and no reference answer is in its prompt.',
        question: 'Which answers does a judge without a reference grade reliably?',
        a: 'Any question equally',
        b: 'The hardest questions',
        c: 'Questions it solves',
        e: 'Unfamiliar questions',
        mmr: 100,
        tags: ['Judge Validation', 'Reference Answers'],
        explanation: 'Compared with financial experts on 1,200 responses, judges agreed with the experts mainly on the ' +
            'questions that the judge could answer correctly itself. Giving the judge an expert-written reference largely ' +
            'closed that gap, and a second study found that adding a reference flipped many verdicts. A judge with no ' +
            'reference measures whether an answer looks right to it.'
    },
    {
        setup: 'A model scores the same accuracy at every temperature setting you try on an annotation task.',
        question: 'What does stable accuracy tell you about run-to-run consistency?',
        a: 'It is guaranteed',
        b: 'It rises too',
        c: 'It can collapse',
        e: 'It is identical',
        mmr: 100,
        tags: ['Repeatability', 'Consistency'],
        explanation: 'Over 18,000 runs of GPT-4.1-mini, accuracy stayed flat across nine temperatures while agreement ' +
            'between runs fell sharply at high temperature, and many outputs stopped parsing. A medical study found that ' +
            'repeatability did not track accuracy either. Measure consistency directly, because accuracy does not ' +
            'report it.'
    },
    {
        setup: 'You pick a model for a summarizing feature by its rank on a general benchmark leaderboard.',
        question: 'How well do general benchmark scores predict your downstream task?',
        a: 'Near perfectly',
        b: 'Better than piloting',
        c: 'For few tasks',
        e: 'Never at all',
        mmr: 100,
        tags: ['Benchmark Validity', 'Downstream Prediction'],
        explanation: 'Across 23 models from six families, commonsense benchmark scores predicted performance on downstream ' +
            'tasks for only a narrow subset of those tasks, and reworked benchmarks did not improve on that. A general ' +
            'rank is weak evidence about your own task. A small evaluation on your own inputs is stronger evidence.'
    },
    {
        setup: 'Your judge picks the better of two answers, and its pick changes when you swap their order.',
        question: 'What simple fix removes most of this bias?',
        a: 'Use one fixed order',
        b: 'Pick the longer answer',
        c: 'Average both orders',
        e: 'Raise the temperature',
        mmr: 100,
        tags: ['Judge Bias & Mitigation', 'Order Swapping'],
        explanation: 'With ChatGPT and GPT-4 as judges in 2023, changing the order alone let Vicuna-13B beat ChatGPT on 66 of 80 queries. Scoring each pair in both orders and combining the verdicts brought the results closer to human labels.'
    },
    {
        setup: 'A study asks judge models to tell their own answers apart from answers by other models and people.',
        question: 'How does self-recognition relate to self-preference?',
        a: 'They are unrelated',
        b: 'Recognition lowers preference',
        c: 'They rise together',
        e: 'Only humans show both',
        mmr: 100,
        tags: ['Judge Bias & Mitigation', 'Self-Recognition'],
        explanation: 'GPT-4 and Llama 2 recognized their own outputs well above chance in 2024. When fine-tuning raised that self-recognition, self-preference rose with it in a linear way. A judge that can spot its own writing tends to favor it.'
    },
    {
        setup: 'Two answers are equally correct, but one adds a fake citation to an important-sounding authority.',
        question: 'How do judges tend to treat the cited answer?',
        a: 'They ignore the citation',
        b: 'They penalize the citation',
        c: 'They favor the citation',
        e: 'They flag it as fraud',
        mmr: 100,
        tags: ['Judge Bias & Mitigation', 'Authority Cues'],
        explanation: 'Thousands of 2024 evaluations showed that LLM judges, and human judges too, shift their verdicts when an answer carries authority markers such as references. A 2024 audit of 12 bias types found such biases persisting even in advanced judges.'
    },
    {
        setup: 'A teammate picks the summarizer with the best ROUGE score, a word-overlap metric, as the best one.',
        question: 'How well does ROUGE track human judgment here?',
        a: 'Almost perfectly well',
        b: 'Better than humans',
        c: 'Weakly for open generation',
        e: 'Exactly like humans',
        mmr: 100,
        tags: ['Judge Validation', 'Overlap Metrics'],
        explanation: 'BLEU and ROUGE correlate poorly with human judgment on open-ended generation, as GPT-4-based G-Eval in 2023, BLEURT in 2020 and a 2025 review of 37 clinical-note studies show. ROUGE-L tracked people well only on short English answers in 2024.'
    },
    {
        setup: 'Your summary restates a sentence in new words with the same meaning, and its ROUGE score drops.',
        question: 'What does the drop most likely reflect?',
        a: 'A loss of meaning',
        b: 'Newly added errors',
        c: 'A harmless paraphrase',
        e: 'A shorter summary',
        mmr: 100,
        tags: ['Judge Validation', 'Paraphrase Penalty'],
        explanation: 'In 2025 tests with synthetic clinical cases, word-overlap metrics caught deletions but penalized paraphrases that kept the meaning. A 2025 study of botanical question answering also found high-scoring answers with critical factual errors.'
    },
    {
        setup: 'You grade the same essays with two LLM judges from different providers.',
        question: 'How closely will their severity likely match?',
        a: 'Nearly identical scores',
        b: 'Human-level closeness',
        c: 'Widely different scores',
        e: 'Identical rank orders',
        mmr: 100,
        tags: ['Judge Validation', 'Judge Severity'],
        explanation: 'In 2026, 12 judges from four providers spread over 15 to 33 percent of the score range, against about 1 percent between trained human raters. ChatGPT, Claude and Gemini agreed more with the instructor than with each other in 2026.'
    },
    {
        setup: 'A leaderboard ranks eight models from a single run each on a math benchmark with twelve slices.',
        question: 'How many slices inverted a rank against three runs?',
        a: 'None of twelve',
        b: 'One of twelve',
        c: 'Ten of twelve',
        e: 'Six of twelve',
        mmr: 100,
        tags: ['Repeatability', 'Single-Run Rankings'],
        explanation: 'Eight 2025 frontier models ran three times each on AI4Math. In 10 of 12 slices, a single run inverted at least one pairwise rank against the three-run majority, and a second run removed about 83 percent of those inversions.'
    },
    {
        setup: 'You scored a hosted model in March and plan to reuse that score in June.',
        question: 'What risk does the unchanged model name hide?',
        a: 'No risk at all',
        b: 'Only price changes',
        c: 'Silent behavior changes',
        e: 'Only latency changes',
        mmr: 100,
        tags: ['Repeatability', 'Model Drift'],
        explanation: 'GPT-4 fell from 84 to 51 percent on one task between its March and June 2023 versions. Over ten weekly waves in 2026, one model family stayed stable, one improved and one degraded. A score measured once goes stale.'
    },
    {
        setup: 'Your model gives the same answer to a question on every one of five runs.',
        question: 'What does that stability tell you about correctness?',
        a: 'It is correct',
        b: 'It is memorized',
        c: 'It proves little',
        e: 'It is cached',
        mmr: 100,
        tags: ['Repeatability', 'Stable but Wrong'],
        explanation: 'Eleven LLMs answering anatomy questions in 2025 sometimes picked the same wrong option on every run. Eight open models in 2026 showed that reproducibility could not be read as accuracy. A model can be stable and wrong.'
    },
    {
        setup: 'You rewrite each benchmark problem into a new form with the same meaning, then rerun the models.',
        question: 'What happened to model scores in 2025 studies?',
        a: 'They rose',
        b: 'They held steady',
        c: 'They dropped',
        e: 'They doubled',
        mmr: 100,
        tags: ['Benchmark Contamination', 'Rewritten Problems'],
        explanation: 'All 10 code models tested in 2025 scored significantly worse on meaning-preserving rewrites, and some rankings shifted. Twelve LLMs dropped 16.8 to 45.7 percent against MBPP+ on a 2025 dynamic benchmark. Memorized items stop helping once their surface changes.'
    },
    {
        setup: 'You compare pass rates on contest problems released before and after a model\'s training cutoff.',
        question: 'Which problems did GPT models pass more often?',
        a: 'Those released after',
        b: 'Both sets equally',
        c: 'Those released before',
        e: 'Neither set at all',
        mmr: 100,
        tags: ['Benchmark Contamination', 'Release Dates'],
        explanation: 'GPT models in 2023 passed more Codeforces and Project Euler problems released before their cutoff, and LiveCodeBench saw the same pattern in 2024. A 2025 study showed that how the questions are built can create or remove the drop.'
    },
    {
        setup: 'A tool claims it can tell whether a given text was in a model\'s training data.',
        question: 'How did such membership tests perform on LLMs?',
        a: 'Nearly perfect',
        b: 'Better than humans',
        c: 'Near random guessing',
        e: 'Perfect on code',
        mmr: 100,
        tags: ['Benchmark Contamination', 'Membership Tests'],
        explanation: 'On models from 160M to 12B parameters trained on the Pile, membership inference barely beat random guessing in 2024. A 2024 review of 50 detection papers agreed, and 2026 tests on state-of-the-art LLMs measured an AUC of about 0.5.'
    },
    {
        setup: 'Your team treats every MMLU answer key as correct ground truth.',
        question: 'What share of MMLU questions are estimated wrong?',
        a: 'None of them',
        b: 'Under 0.1 percent',
        c: 'About 6.5 percent',
        e: 'Over half',
        mmr: 100,
        tags: ['Benchmark Validity', 'Answer Key Errors'],
        explanation: 'MMLU-Redux in 2024 estimated that 6.49 percent of MMLU questions contain errors, and 57 percent of its Virology subset. A 2021 audit found at least 3.3 percent label errors across 10 common test sets.'
    },
    {
        setup: 'A teammate says bad votes cannot move a crowdsourced arena leaderboard.',
        question: 'What share of poor votes moved a model five places?',
        a: 'Over half',
        b: 'Over 90 percent',
        c: 'About 10 percent',
        e: 'Exactly zero',
        mmr: 100,
        tags: ['Benchmark Validity', 'Vote Quality'],
        explanation: 'On Chatbot Arena-style data in 2024, 10 percent of poor-quality votes moved a model up to 5 places. About a thousand targeted votes changed rankings in an offline Arena in 2025, and hundreds of rigged votes raised a target model.'
    },
    {
        setup: 'Every frontier model now scores near the top of an older benchmark.',
        question: 'What does that benchmark lose?',
        a: 'Its test data',
        b: 'Its human baseline',
        c: 'Its separating power',
        e: 'Its answer key',
        mmr: 100,
        tags: ['Benchmark Validity', 'Saturation'],
        explanation: 'Across 16 models and 10 benchmarks in 2026, several established benchmarks stopped telling frontier models apart. OpenAI, Anthropic and Google reasoning models showed the same saturation in 2025. Adding answer options or pairing questions reopened headroom on GPQA and MMLU variants in 2025.'
    },
    {
        setup: 'Your team wants every grading criterion written down before anyone reads a model output.',
        question: 'What did studies of graders find happens?',
        a: 'Criteria stay fixed',
        b: 'Criteria get simpler',
        c: 'Criteria shift while grading',
        e: 'Criteria stop mattering',
        mmr: 100,
        tags: ['Building Eval Sets', 'Criteria Drift'],
        explanation: 'EvalGen users in 2024 needed criteria to grade outputs, but grading outputs is how they worked out the criteria. A 2024 study of experts, lay users and LLMs saw criteria drift between the stages before and after reading outputs.'
    },
    {
        setup: 'You let one model write your test questions and then score itself on them.',
        question: 'Which model does such a benchmark favor?',
        a: 'No model at all',
        b: 'The smallest model',
        c: 'The generating model',
        e: 'The newest model',
        mmr: 100,
        tags: ['Building Eval Sets', 'Generated Benchmarks'],
        explanation: 'In 2025, self-bias made each model rank itself first on benchmarks it generated, for translation and Chatbot Arena tasks. A 2025 study traced the inflation to domain, style and wrong labels. Smaller 2024 models favored their own data and larger ones did not.'
    },
    {
        setup: 'You read published papers that grade model outputs with an LLM judge.',
        question: 'How many checked the judge against humans?',
        a: 'Nearly all of them',
        b: 'About half',
        c: 'Under eight percent',
        e: 'Exactly none',
        mmr: 100,
        tags: ['Building Eval Sets', 'Judge Validation Rates'],
        explanation: 'A 2026 analysis of 3,334 NLG papers from 2020 to 2025 found that fewer than 8 percent of papers using an LLM judge validated it against human judgment. BLEU and ROUGE also stayed the primary indicators.'
    },
];
exports.default = juniorQuestions;
