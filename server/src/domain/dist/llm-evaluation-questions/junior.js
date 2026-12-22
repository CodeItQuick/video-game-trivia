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
        format: 'standard',
        setup: 'On a public leaderboard, people vote for the better of two model answers. In 2024 data from it, a model moved by as many as five places when 10 percent of all votes were of poor quality. Your team uses the model in sixth place. A teammate wants to switch to the model in fourth place.',
        question: 'What do you recommend to the team?',
        a: 'Switch now, because most votes on the leaderboard are good',
        b: 'Wait for more votes, because the poor votes then cancel out',
        c: 'Test both models yourself, because poor votes can explain the gap',
        e: 'Keep your model, because the two models are equally good',
        mmr: 100,
        tags: ['Benchmark Validity', 'Vote Quality'],
        explanation: 'In leaderboard data from 2024, a model moved by as many as five places when 10 percent of the votes were of poor quality. A gap of two places is smaller than that, so it does not show which model is better. It also does not show that the two models are equal. More votes help only if the poor votes are random and favor no model. In 2025, hundreds of rigged votes among 1.7 million raised one model. The recommendation to test on your own tasks is a conclusion from these results, and the studies did not measure it. Use a leaderboard to make a short list, and let your own test decide between close models.',
        intent: {
            learningObjective: 'Decide how far a small rank difference on a vote leaderboard supports the choice of a model.',
            assessmentType: 'practical-application',
            intendedAudience: 'a junior evaluator of language models',
            requiredKnowledge: ['what a leaderboard of language models is'],
            essentialContext: ['a model moved by as many as five places when 10 percent of all votes were of poor quality', 'the two models are two places apart'],
            misconceptionTested: 'a small share of poor votes cannot change the order of two models',
            evidenceClaimIds: ['llm_evaluation-58'],
            distractors: [
                {
                    optionId: 'a',
                    misconception: 'A rank is reliable when most of the votes are good.',
                    whyPlausible: 'Most votes do come from people who try to judge the answers.',
                    whyIncorrect: 'Ten percent of poor votes was enough for a move of five places, and the gap is two places.',
                    evidenceClaimId: 'llm_evaluation-94',
                },
                {
                    optionId: 'b',
                    misconception: 'Poor votes are random, so a larger number of votes removes their effect.',
                    whyPlausible: 'Random errors do cancel out in a large sample.',
                    whyIncorrect: 'More votes do not remove poor votes that favor one model, and the share of poor votes can stay the same.',
                    isInvented: true,
                },
                {
                    optionId: 'e',
                    misconception: 'A rank difference that is not reliable shows that two models are equal.',
                    whyPlausible: 'The two models are close to each other on the leaderboard.',
                    whyIncorrect: 'An unreliable gap does not show equality. One of the two models can be much better on the tasks of the team.',
                    isInvented: true,
                },
            ],
        },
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
    {
        setup: 'Your two candidate answers are close in quality, and the judge must pick one.',
        question: 'When is a judge\'s position bias strongest?',
        a: 'When answers differ widely',
        b: 'When prompts are short',
        c: 'When answers are close',
        e: 'When judges are large',
        mmr: 100,
        tags: ['Judge Bias & Mitigation', 'Close Calls'],
        explanation: 'Over 150,000 comparisons by 15 judges in 2024, position bias was systematic and grew as the two candidates got closer in quality. It was first reported for GPT-4 in 2023, and two production judges in 2026 still showed it above 0.10.'
    },
    {
        setup: 'You correct a judge-scored benchmark\'s results for answer length.',
        question: 'What happened to its agreement with human arena rankings?',
        a: 'It fell sharply',
        b: 'It stayed the same',
        c: 'It rose to 0.98',
        e: 'It became random',
        mmr: 100,
        tags: ['Judge Bias & Mitigation', 'Length Control'],
        explanation: 'GPT-4-era judges preferred longer answers at comparable quality. Controlling for length raised AlpacaEval\'s Spearman correlation with Chatbot Arena from 0.94 to 0.98 in 2024.'
    },
    {
        setup: 'One answer uses bold headings and bullet lists, and the other says the same in plain prose.',
        question: 'Which bias did 2026 judges show most strongly?',
        a: 'Position bias',
        b: 'Verbosity bias',
        c: 'Style bias',
        e: 'Recency bias',
        mmr: 100,
        tags: ['Judge Bias & Mitigation', 'Formatting'],
        explanation: 'Across five judges in 2026, style bias ran from 0.10 to 0.76 while position bias stayed at or below 0.04. In 2024, lists, bold text and emojis swayed GPT-4 and reward models, and a little biased data taught a reward model the preference.'
    },
    {
        setup: 'Your judge approves 96 percent of the valid code feedback items it sees.',
        question: 'How well does it reject the invalid ones?',
        a: 'Just as well',
        b: 'Even better',
        c: 'Under 25 percent',
        e: 'Exactly half',
        mmr: 100,
        tags: ['Judge Validation', 'True Negatives'],
        explanation: 'On feedback for 366 Python programs in 2025, 14 judges reached a 96 percent true positive rate against a true negative rate under 25 percent. In 2026, ChatGPT-4 and DeepSeek-3 both over-scored incorrect dental answers. Judges are lenient.'
    },
    {
        setup: 'You add more judges from the same few labs to raise confidence in a verdict.',
        question: 'Why do extra similar judges add little?',
        a: 'Judges cost too much',
        b: 'Votes cancel out',
        c: 'Judges share errors',
        e: 'Judges disagree randomly',
        mmr: 100,
        tags: ['Judge Validation', 'Shared Errors'],
        explanation: 'In 2026, the errors of ten judges correlated at 0.21 on average, so they carried about as much information as 3.5 independent judges. The dependence was strongest among high-accuracy frontier judges, even across providers.'
    },
    {
        setup: 'Your judge gives exactly the same verdicts on two runs a day apart.',
        question: 'What would show that those verdicts are correct?',
        a: 'A third identical run',
        b: 'A lower temperature',
        c: 'A ground-truth check',
        e: 'A longer rubric',
        mmr: 100,
        tags: ['Judge Validation', 'Ground Truth Checks'],
        explanation: 'The most deterministic of six frontier judges in 2026 reached perfect consistency by repeating wrong verdicts and agreed with ground truth 51 percent of the time. Consistency shows only that a judge repeats itself.'
    },
    {
        setup: 'A model solved a coding problem once, and the team counts that problem as solved.',
        question: 'What does a single-run pass rate overstate?',
        a: 'Model speed',
        b: 'Token cost',
        c: 'Retry-free success',
        e: 'Code length',
        mmr: 100,
        tags: ['Repeatability', 'Retry-Free Success'],
        explanation: 'Across 16 models with five runs on each of 100 programming problems in 2026, the usual pass rate overstated retry-free coverage by up to 17.8 points and reversed rankings between close models. Single-trial accuracy also masked volatility in 2025.'
    },
    {
        setup: 'You rerun a pinned, temperature-zero judge on a whole benchmark.',
        question: 'Roughly what share of item verdicts flipped?',
        a: 'None at all',
        b: 'About half',
        c: 'About 5 percent',
        e: 'Nearly all',
        mmr: 100,
        tags: ['Repeatability', 'Verdict Flips'],
        explanation: 'Four frontier judges pinned to one version at temperature zero flipped about 5 percent of verdicts on average in 2026, and about 40 percent of close-call items. Some 2026 models no longer accept a temperature setting at all.'
    },
    {
        setup: 'You assume popular open models never saw the benchmark you plan to use.',
        question: 'What did contamination reports find as time passed?',
        a: 'It shrank to zero',
        b: 'It stayed flat',
        c: 'It kept growing',
        e: 'It vanished entirely',
        mmr: 100,
        tags: ['Benchmark Contamination', 'Growth Over Time'],
        explanation: 'A 2023 report on over 15 models found 1 to 45 percent contamination across six QA benchmarks, rising quickly over time. High contamination showed up in Mistral, Llama, Yi and top leaderboard models in 2024.'
    },
    {
        setup: 'Your team decontaminates training data by removing exact n-gram matches to the test set.',
        question: 'Which variants slip past that filter?',
        a: 'None at all',
        b: 'Only exact copies',
        c: 'Paraphrases and translations',
        e: 'Only short items',
        mmr: 100,
        tags: ['Benchmark Contamination', 'Filter Gaps'],
        explanation: 'In 2023, rephrased test items evaded n-gram decontamination on MMLU, GSM8K and HumanEval, and a 13B model trained on them matched GPT-4. Translated test sets also evaded overlap detection in 2024.'
    },
    {
        setup: 'You evolve a coding benchmark into new problems and rerun 51 models.',
        question: 'What happened to their average score?',
        a: 'It rose slightly',
        b: 'It held steady',
        c: 'It fell sharply',
        e: 'It doubled',
        mmr: 100,
        tags: ['Benchmark Contamination', 'Evolved Benchmarks'],
        explanation: 'Evolving HumanEval into new problems cut the scores of 51 models by 39.4 percent on average in 2024 and reordered their rankings. It mixes contamination with overfitting to the problem style.'
    },
    {
        setup: 'A teammate picks the top leaderboard model for your support chatbot without testing it.',
        question: 'How many downstream tasks did benchmarks predict well?',
        a: 'Nearly all tasks',
        b: 'Every task',
        c: 'A narrow few',
        e: 'None at all',
        mmr: 100,
        tags: ['Benchmark Validity', 'Predictive Validity'],
        explanation: 'Across 23 models from six families in 2026, general commonsense benchmark scores predicted downstream performance for only a narrow set of eight downstream tasks. A high rank is not evidence for your task.'
    },
    {
        setup: 'You shuffle the answer contents of MMLU questions and rerun several models.',
        question: 'What happened to the models\' accuracy?',
        a: 'It rose for all',
        b: 'It did not change',
        c: 'It fell for all',
        e: 'It turned random',
        mmr: 100,
        tags: ['Benchmark Validity', 'Answer Order'],
        explanation: 'Shuffling answer contents lowered MMLU accuracy for every 2024 model tested, though not equally. Small changes such as answer order or selection method moved 2024 open models up to 8 places on a leaderboard.'
    },
    {
        setup: 'Your team wonders whether public arena votes mean anything compared with experts.',
        question: 'How did 240,000 arena votes match experts?',
        a: 'Poorly',
        b: 'Randomly',
        c: 'Well',
        e: 'Inversely',
        mmr: 100,
        tags: ['Benchmark Validity', 'Public Votes'],
        explanation: 'Chatbot Arena\'s more than 240,000 votes on 2024 models agreed well with expert raters. In 2023, crowd and expert preferences agreed at about the level that humans agree with each other.'
    },
    {
        setup: 'You ask product teams how they decide whether their LLM feature works.',
        question: 'What do most of them rely on?',
        a: 'Formal test suites',
        b: 'Public leaderboards',
        c: 'Informally reading outputs',
        e: 'Significance tests',
        mmr: 100,
        tags: ['Building Eval Sets', 'Informal Review'],
        explanation: 'Nineteen practitioner interviews in 2026 found teams evaluating LLM products largely by informal reading of outputs, and struggling to turn results into changes. Developers in 2023 also spent large effort reading outputs by hand.'
    },
    {
        setup: 'A review covers 519 published evaluations of LLMs for health care.',
        question: 'What did most of those evaluations measure?',
        a: 'Real patient outcomes',
        b: 'Cost and latency',
        c: 'Accuracy alone',
        e: 'User satisfaction',
        mmr: 100,
        tags: ['Building Eval Sets', 'Narrow Metrics'],
        explanation: 'A 2024 review of 519 GPT-3.5 and GPT-4-era health care evaluations found 95.4 percent measured accuracy alone and only 5 percent used real patient data. One domain is the boundary.'
    },
    {
        setup: 'You want to cut eval cost by testing each new model on a small subset.',
        question: 'When did 100-item subsets fail to predict scores?',
        a: 'On familiar models',
        b: 'On easy tasks',
        c: 'Out of distribution',
        e: 'On short prompts',
        mmr: 100,
        tags: ['Building Eval Sets', 'Subset Limits'],
        explanation: 'In 2024, 100 reference instances predicted performance for OpenAI models up to GPT-4 of January 2024 on similar data, but out of distribution no method won and accuracy fell. Small subsets work for models like those used to choose them.'
    },
    {
        setup: 'Your eval has 60 items, and you report a CLT-based error bar.',
        question: 'How wide is that error bar likely to be?',
        a: 'Far too wide',
        b: 'Exactly right',
        c: 'Too narrow',
        e: 'Infinitely wide',
        mmr: 100,
        tags: ['Building Eval Sets', 'Error Bars'],
        explanation: 'A 2025 position paper with simulations found CLT-based error bars usually too narrow on evals of fewer than a few hundred items. A 2026 Monte Carlo study of evals under 100 items agreed and also warned against bootstrap intervals.'
    },
    {
        setup: 'Your judge prefers whichever answer it sees first in most of your comparisons.',
        question: 'What should each comparison do to fix this?',
        a: 'Show one order only',
        b: 'Show the shorter first',
        c: 'Run both orders',
        e: 'Show the better first',
        mmr: 100,
        tags: ['Judge Bias & Mitigation', 'Balanced Order'],
        explanation: 'Order alone let Vicuna-13B beat ChatGPT on 66 of 80 queries with ChatGPT as the judge in 2023. Running each comparison in both orders and combining the verdicts removed much of that bias and moved results closer to human labels.'
    },
    {
        setup: 'Claude 3.5 Sonnet grades a test set that includes some of its own answers.',
        question: 'What did a 2025 study with expert labels find?',
        a: 'It underrated itself',
        b: 'It graded fairly',
        c: 'It favored itself',
        e: 'It refused to grade',
        mmr: 100,
        tags: ['Judge Bias & Mitigation', 'Self-Grading'],
        explanation: 'Over 5,000 pairs with expert labels in 2025, GPT-4o and Claude 3.5 Sonnet gave their own outputs higher scores than an independent judge did, and favored their own model family too.'
    },
    {
        setup: 'A teammate says your judge\'s preference for the first slot is just random noise.',
        question: 'What did 150,000 judge comparisons show about it?',
        a: 'It is random noise',
        b: 'It vanished in 2024',
        c: 'It is systematic',
        e: 'It favors the longest',
        mmr: 100,
        tags: ['Judge Bias & Mitigation', 'Systematic Bias'],
        explanation: 'Fifteen judges over more than 150,000 instances in 2024 showed position bias as systematic rather than random, and strongest when the candidates were close in quality. It still appeared in 2026 production judges.'
    },
    {
        setup: 'Your judge agreed with experts on physics problems, so you plan to use it on essays.',
        question: 'What did 2026 frontier judges show across those formats?',
        a: 'Same strong agreement',
        b: 'Better on essays',
        c: 'Near zero on essays',
        e: 'Perfect on both',
        mmr: 100,
        tags: ['Judge Validation', 'Task Dependence'],
        explanation: 'GPT-5.2, Claude Opus 4.5 and Gemini 3 Pro held rank agreement above 0.6 on structured physics questions and near zero on essays in 2026. Across 20 datasets in 2024, agreement varied sharply with the task and the property judged.'
    },
    {
        setup: 'You need to score code translations and can use ChrF++ or an LLM judge.',
        question: 'What Pearson correlation did the direct judge reach?',
        a: 'About 0.10',
        b: 'About 0.34',
        c: 'About 0.81',
        e: 'Exactly 1.00',
        mmr: 100,
        tags: ['Judge Validation', 'Code Translation'],
        explanation: 'On 2024 software engineering datasets, judges that output a score directly reached a Pearson correlation of 81.32 with human scores on code translation, against 34.23 for ChrF++. Lexical matching also correlated poorly across 36 models in 2026.'
    },
    {
        setup: 'Your judge runs twenty times on each answer, and its verdicts sometimes disagree.',
        question: 'What should low agreement between runs trigger?',
        a: 'Discarding the answer',
        b: 'A higher score',
        c: 'Human review',
        e: 'One more run',
        mmr: 100,
        tags: ['Judge Validation', 'Escalation'],
        explanation: 'In 2026, routing only low-agreement answers from 20 runs to people kept human-level grading accuracy and cut manual grading by 40 to 90 percent. Disagreement across runs flags the wrong grades.'
    },
    {
        setup: 'Your LLM feature passed its test once, so the build marks that test green.',
        question: 'What should a test for an LLM feature measure?',
        a: 'One pass or fail',
        b: 'Only the latency',
        c: 'Outcomes over many runs',
        e: 'Only the format',
        mmr: 100,
        tags: ['Repeatability', 'Outcome Distributions'],
        explanation: 'A 2025 analysis of six open-source LLM testing frameworks found them treating each run as isolated, with no aggregation over repeated runs. The correctness of an LLM feature is a distribution of outcomes.'
    },
    {
        setup: 'A safety check sends each risky prompt once to Llama 3.1 8B.',
        question: 'How often did single-shot results match multi-sample truth?',
        a: 'Every single time',
        b: 'Almost never',
        c: 'About 92 percent',
        e: 'About 10 percent',
        mmr: 100,
        tags: ['Repeatability', 'Single-Shot Safety'],
        explanation: 'For Llama 3.1 8B in 2025, single-shot evaluation agreed with the multi-sample ground truth only 92.5 percent of the time when pooled across temperatures. Across four models, 18 to 28 percent of prompts flipped.'
    },
    {
        setup: 'You retrain a small model with a new random seed and rerun the benchmark.',
        question: 'What does the new seed alone change?',
        a: 'Nothing at all',
        b: 'Only the speed',
        c: 'The benchmark score',
        e: 'Only the cost',
        mmr: 100,
        tags: ['Repeatability', 'Training Seeds'],
        explanation: 'A 2024 study of Llama-2-era models and models pretrained from scratch found seed variance large enough that small score differences between training choices are not meaningful.'
    },
    {
        setup: 'Your benchmark questions come from news published last month.',
        question: 'Why does that limit contamination?',
        a: 'News is short',
        b: 'Models skip news',
        c: 'Cutoffs predate it',
        e: 'News lacks answers',
        mmr: 100,
        tags: ['Benchmark Contamination', 'Post-Cutoff Sources'],
        explanation: 'Benchmarks built only from text published after a model\'s training cutoff showed little memorization: LatestEval in 2023 and LiveBench with monthly updates in 2024, where top models scored below 70 percent.'
    },
    {
        setup: 'A popular code benchmark\'s solutions sit in public GitHub repositories.',
        question: 'How does that change model scores on it?',
        a: 'Lowers them',
        b: 'Leaves them unchanged',
        c: 'Raises them',
        e: 'Randomizes them',
        mmr: 100,
        tags: ['Benchmark Contamination', 'Public Solutions'],
        explanation: 'In 2024, models scored significantly higher on code benchmark items whose solutions appeared in open training corpora. GPT model pass rates in 2023 tracked how popular a problem was on GitHub.'
    },
    {
        setup: 'LiveCodeBench keeps adding contest problems as they are published.',
        question: 'What does dating each problem let you check?',
        a: 'Problem difficulty level',
        b: 'Code style rules',
        c: 'Contamination by cutoff',
        e: 'Runtime speed limits',
        mmr: 100,
        tags: ['Benchmark Contamination', 'Dated Problems'],
        explanation: 'LiveCodeBench collected problems from May 2023 to May 2024 so that scores before and after a model\'s cutoff can be compared. GPT models in 2023 passed more problems released before their cutoff.'
    },
    {
        setup: 'One MMLU subject area seems unusually hard for every model you test.',
        question: 'What did MMLU-Redux find in its Virology subset?',
        a: 'Zero labeling errors',
        b: 'A single error',
        c: 'Errors in most',
        e: 'Perfect clean labels',
        mmr: 100,
        tags: ['Benchmark Validity', 'Subset Errors'],
        explanation: 'MMLU-Redux in 2024 found errors in 57 percent of the analyzed Virology questions and estimated 6.49 percent of MMLU overall. Ground-truth errors hide what models can really do.'
    },
    {
        setup: 'You need the best model for coding prompts, not for general chat.',
        question: 'What should you look at on an arena?',
        a: 'The overall rank',
        b: 'The vote count',
        c: 'The coding slice',
        e: 'The release date',
        mmr: 100,
        tags: ['Benchmark Validity', 'Task Slices'],
        explanation: 'Rankings change across prompt slices: prompt-level leaderboards from Chatbot Arena data in 2025 and LMArena slices in 2026 showed it. An averaged ranking hides which model is best for your kind of prompt.'
    },
    {
        setup: 'Your team still compares frontier models on a benchmark they all ace.',
        question: 'Why does that comparison tell you little?',
        a: 'The benchmark is new',
        b: 'Models were not tested',
        c: 'The benchmark is saturated',
        e: 'Scores are hidden',
        mmr: 100,
        tags: ['Benchmark Validity', 'Ceiling Effects'],
        explanation: 'Across 16 models and 10 benchmarks in 2026, several established benchmarks had become less discriminative for frontier models. A score near the ceiling cannot separate them.'
    },
    {
        setup: 'You add generic rules to a retrieval prompt for a small local model.',
        question: 'What happened to Qwen 2.5 7B on retrieval checks?',
        a: 'It improved slightly',
        b: 'It held steady',
        c: 'It dropped sharply',
        e: 'It doubled',
        mmr: 100,
        tags: ['Building Eval Sets', 'Prompt Regressions'],
        explanation: 'In 2026, appending generic rules to the user prompt dropped Qwen 2.5 7B from 26 to 9 of 30 retrieval compliance cases. Prompt edits are regression risks to test against the task suite.'
    },
    {
        setup: 'You check human annotations against four local LLMs that extract the same fields.',
        question: 'Where were most human errors found?',
        a: 'Where all agreed',
        b: 'Spread evenly',
        c: 'Where models disagreed',
        e: 'In short reports',
        mmr: 100,
        tags: ['Building Eval Sets', 'Disagreement Signals'],
        explanation: 'In 2026, human error rates rose as LLM agreement fell, from 0 percent where most models agreed to 76 percent where none did. The lowest-agreement 6.5 percent of annotations held about 80 percent of the errors.'
    },
    {
        setup: 'Your eval set needs labels for emotions, which people often disagree about.',
        question: 'What do zero-shot LLM labels miss?',
        a: 'The majority label',
        b: 'The label names',
        c: 'The disagreement spread',
        e: 'The text language',
        mmr: 100,
        tags: ['Building Eval Sets', 'Label Distributions'],
        explanation: 'Across 640,000 responses on GoEmotions and EmoBank in 2026, zero-shot LLMs diverged substantially from human label distributions, and in-domain fine-tuning rather than scale closed the gap.'
    },
    {
        setup: 'A judge compares two equal answers, and one cites a famous expert by name.',
        question: 'What do 2024 bias tests suggest the judge will do?',
        a: 'Ignore the name',
        b: 'Penalize the name',
        c: 'Reward the name',
        e: 'Ask for sources',
        mmr: 100,
        tags: ['Judge Bias & Mitigation', 'Name Dropping'],
        explanation: 'In 2024, both human and LLM judges shifted verdicts under authority cues and other perturbations irrelevant to quality, and the biases could be exploited to attack judges. A 2024 audit of 12 bias types found them in advanced judges too.'
    },
    {
        setup: 'You test one judge with three prompt templates that all say the same thing.',
        question: 'What should you expect from its verdicts?',
        a: 'Identical verdicts',
        b: 'Random verdicts',
        c: 'Some verdicts change',
        e: 'Only scores change',
        mmr: 100,
        tags: ['Judge Bias & Mitigation', 'Equivalent Prompts'],
        explanation: 'Semantically equivalent templates changed the majority verdict in 25 percent of tested cases for GPT-4o-mini and GPT-4.1-mini in 2026. Report judge results under more than one template.'
    },
    {
        setup: 'A summary scores high on BLEU, so a teammate ships it without reading it.',
        question: 'What can a high-overlap answer still contain?',
        a: 'Nothing wrong at all',
        b: 'Only style issues',
        c: 'Critical factual errors',
        e: 'Only typos',
        mmr: 100,
        tags: ['Judge Validation', 'High-Score Errors'],
        explanation: 'In 2025 botanical question answering, high-scoring responses still showed critical factual errors or omissions. Word-overlap metrics also penalized meaning-preserving paraphrases in 2025 clinical tests.'
    },
    {
        setup: 'Your benchmark relies on one LLM judge and reports a clean, confident ranking.',
        question: 'What did a 2025 audit find such rankings can be?',
        a: 'Fully reliable',
        b: 'Always identical',
        c: 'Largely noise',
        e: 'Perfectly calibrated',
        mmr: 100,
        tags: ['Judge Validation', 'Confident Noise'],
        explanation: 'A 2025 audit of Arena-Hard Auto found judges deviating from their own rubrics, with over 90 percent unexplained variance for one judge, so high-confidence rankings were largely noise.'
    },
    {
        setup: 'A paper reports one judge accuracy number without saying which cases it excluded.',
        question: 'Why is that number hard to compare?',
        a: 'Accuracy never varies',
        b: 'Excluded cases never matter',
        c: 'Protocol choices move it',
        e: 'Judges are always right',
        mmr: 100,
        tags: ['Judge Validation', 'Hidden Protocols'],
        explanation: 'A 2026 reanalysis showed protocol choices alone moving a judge\'s reported accuracy from 0.551 to 0.899 and carrying kappa across zero. Without the protocol, the number cannot be compared.'
    },
    {
        setup: 'You can afford only two runs per model on a stochastic benchmark.',
        question: 'What should you do with the second run?',
        a: 'Discard it',
        b: 'Report the best',
        c: 'Average the runs',
        e: 'Report the worst',
        mmr: 100,
        tags: ['Repeatability', 'Using Repeats'],
        explanation: 'On AI4Math in 2025, combining a second run removed about 83 percent of the rank inversions that single runs produced. The authors recommend at least two repetitions under stochastic decoding.'
    },
    {
        setup: 'Your app\'s answers changed overnight, but the provider\'s model name did not.',
        question: 'What should your team suspect first?',
        a: 'Network errors',
        b: 'User mistakes',
        c: 'Silent model change',
        e: 'A browser cache',
        mmr: 100,
        tags: ['Repeatability', 'Silent Updates'],
        explanation: 'Providers can serve a changed model under the same name. In 2025, log-probability tracking detected even one step of fine-tuning cheaply, and a rank-based test caught quantized and substituted models.'
    },
    {
        setup: 'Your vendor merges a general-purpose model into your code model to improve it.',
        question: 'What did 2025 tests find such merging can do?',
        a: 'Fix every bug',
        b: 'Change nothing',
        c: 'Regress correctness',
        e: 'Cut costs only',
        mmr: 100,
        tags: ['Repeatability', 'Merge Regressions'],
        explanation: 'A 2025 regression framework found that merging a code model with general-purpose models such as Llama 2 regressed correctness by up to 18 percent. Rerun your evals on every model change.'
    },
    {
        setup: 'A model fills in a hidden wrong option of a benchmark question word for word.',
        question: 'What is the likeliest explanation?',
        a: 'Clever logical deduction',
        b: 'Pure random luck',
        c: 'Seen test data',
        e: 'Better prompt wording',
        mmr: 100,
        tags: ['Benchmark Contamination', 'Hidden Options'],
        explanation: 'In 2023, ChatGPT and GPT-4 reconstructed masked wrong options on MMLU with 52 and 57 percent exact match. Nothing in the question lets a model infer a wrong option, so the test data was likely seen.'
    },
    {
        setup: 'You change the variable names and wording of code problems without changing their logic.',
        question: 'What did all ten tested models do?',
        a: 'Scored higher',
        b: 'Scored the same',
        c: 'Scored lower',
        e: 'Refused to answer',
        mmr: 100,
        tags: ['Benchmark Contamination', 'Semantic Mutations'],
        explanation: 'Semantic-preserving mutations of code benchmarks in 2025 made all 10 tested models perform significantly worse, and some rankings shifted dramatically.'
    },
    {
        setup: 'Your team\'s exact-match filter flagged nothing when it checked CodeForces problems against a corpus.',
        question: 'What did a 2026 study find in the Olmo3 corpus?',
        a: 'No copies at all',
        b: 'Only exact copies',
        c: 'Many semantic duplicates',
        e: 'Only translated copies',
        mmr: 100,
        tags: ['Benchmark Contamination', 'Exact Duplicates'],
        explanation: 'Embedding the Olmo3 training corpus in 2026 found semantic duplicates, items with the same meaning in other words, for 78 percent of CodeForces problems. An exact-match filter misses them, and training on such duplicates lifted scores even on held-out items.'
    },
    {
        setup: 'A few providers test many private model versions on a public arena.',
        question: 'Why does choosing the best score to publish matter?',
        a: 'It lowers scores',
        b: 'It is harmless',
        c: 'It biases rankings',
        e: 'It hides costs',
        mmr: 100,
        tags: ['Benchmark Validity', 'Private Testing'],
        explanation: 'A 2025 audit found that providers able to test many variants and choose the best score biased Chatbot Arena results. One provider tested 27 private variants before a release.'
    },
    {
        setup: 'Your benchmark marks many correct model answers wrong because of bad labels.',
        question: 'What happens when the labels are corrected?',
        a: 'Scores stay fixed',
        b: 'Scores fall',
        c: 'Scores rise',
        e: 'Scores vanish',
        mmr: 100,
        tags: ['Benchmark Validity', 'Corrected Labels'],
        explanation: 'Correcting label errors shifted reported performance upward in 2024: many apparent LLM mistakes were label errors. Corrected FOLIO labels raised three 2026 models by 11 to 23 points.'
    },
    {
        setup: 'Your benchmark keeps one correct label even where annotators split evenly.',
        question: 'What can such labels do to scores?',
        a: 'Understate models',
        b: 'Change nothing',
        c: 'Overstate models',
        e: 'Hide prompts',
        mmr: 100,
        tags: ['Benchmark Validity', 'Split Decisions'],
        explanation: 'In 2025, benchmarks based only on consensus labels overstated model capabilities in content moderation where people disagreed. Label noise also moved ChatGPT\'s commonsense estimate by more than 4 percent in 2024.'
    },
    {
        setup: 'You learn that removing a handful of votes can change the top arena model.',
        question: 'What does that say about the top spot?',
        a: 'It is very robust',
        b: 'It is always right',
        c: 'It is fragile',
        e: 'It is fixed',
        mmr: 100,
        tags: ['Benchmark Validity', 'Top-Spot Fragility'],
        explanation: 'In 2025, dropping just 0.003 percent of human preferences changed the top model on Chatbot Arena, and sub-1-percent perturbations did the same across seven datasets in 2026.'
    },
    {
        setup: 'Your agent project\'s tests replace every model call with a fixed reply.',
        question: 'What do such tests mostly check?',
        a: 'Real model behavior',
        b: 'Realistic scenarios',
        c: 'Narrow unit logic',
        e: 'Load handling',
        mmr: 100,
        tags: ['Building Eval Sets', 'Mocked Models'],
        explanation: 'A 2026 study of 2,572 test methods in open-source agent projects found narrowly scoped unit tests with heavy mocking and shallow assertions, and little coverage of realistic scenarios or model behavior.'
    },
    {
        setup: 'A paper reports a high ROUGE score as proof that its summaries are good.',
        question: 'How common is relying on such legacy metrics?',
        a: 'Very rare now',
        b: 'Banned by venues',
        c: 'Still very common',
        e: 'Only in 2020',
        mmr: 100,
        tags: ['Building Eval Sets', 'Legacy Metrics'],
        explanation: 'A 2026 analysis of 3,334 NLG papers from 2020 to 2025 found legacy metrics such as BLEU and ROUGE persisting as primary indicators, used alongside rather than replaced by newer metrics.'
    },
    {
        setup: 'Your ranking of eight models comes from one small set of prompts.',
        question: 'Which end of the ranking is most reliable?',
        a: 'The top',
        b: 'The middle',
        c: 'The bottom',
        e: 'None of it',
        mmr: 100,
        tags: ['Building Eval Sets', 'Ranking Ends'],
        explanation: 'Under a cluster bootstrap in 2026, the two least reproducible models held their rank in 99 and 86 percent of replicates, while the top two held in 68 percent. The table found the worst model reliably, not the best.'
    },
    {
        setup: 'Your judge compares an excellent answer with a clearly weak one, in both orders.',
        question: 'When is a judge\'s position bias weakest?',
        a: 'When answers are close',
        b: 'When prompts are long',
        c: 'When quality differs widely',
        e: 'When judges are small',
        mmr: 100,
        tags: ['Judge Bias & Mitigation', 'Quality Gaps'],
        explanation: 'Over 150,000 instances with 15 judges in 2024, position bias grew as the two candidates got closer in quality and mattered less when one answer was clearly better. It was weakly affected by prompt length.'
    },
    {
        setup: 'A teammate lets the same model write the answers and grade the comparison.',
        question: 'Which bias does that setup invite?',
        a: 'Position bias',
        b: 'Leniency only',
        c: 'Self-preference bias',
        e: 'Length aversion',
        mmr: 100,
        tags: ['Judge Bias & Mitigation', 'Same-Model Grading'],
        explanation: 'GPT-4o and Claude 3.5 Sonnet scored their own outputs higher than an independent judge did in 2025, and 15 models showed egocentric bias in 2023. Do not let a model grade a comparison that includes its own work.'
    },
    {
        setup: 'Two answers are equally good, but one is three times longer.',
        question: 'Which one did GPT-4-era judges tend to pick?',
        a: 'The shorter one',
        b: 'Neither one',
        c: 'The longer one',
        e: 'Either at random',
        mmr: 100,
        tags: ['Judge Bias & Mitigation', 'Longer Answers'],
        explanation: 'GPT-4-era judges in 2023 and 2024 preferred longer answers at comparable quality, and length control raised AlpacaEval\'s correlation with Chatbot Arena from 0.94 to 0.98. Later judges differ by model family.'
    },
    {
        setup: 'A judge validated on one task is about to grade a very different task.',
        question: 'How much does the first validation transfer?',
        a: 'Almost fully',
        b: 'Better than before',
        c: 'Very little',
        e: 'Exactly the same',
        mmr: 100,
        tags: ['Judge Validation', 'Transfer'],
        explanation: 'Across 20 datasets in 2024, judge agreement with people varied sharply with the task, the property judged and the raters\' expertise. Validate a judge on the task you will use it for.'
    },
    {
        setup: 'Your judge shows 85 percent exact agreement with human labels.',
        question: 'Which statistic corrects that number for chance?',
        a: 'Raw accuracy',
        b: 'Percent agreement',
        c: 'Cohen\'s kappa',
        e: 'Word overlap',
        mmr: 100,
        tags: ['Judge Validation', 'Kappa'],
        explanation: 'Percent agreement overstates a judge. Cohen\'s kappa ran 33 to 41 points below exact-match agreement on MT-Bench across 21 judges in 2026, and high-agreement judges still assigned very different scores in 2024.'
    },
    {
        setup: 'Your LLM-judged benchmark ranks ten models with tight confidence intervals.',
        question: 'What did a 2025 study say those intervals can hide?',
        a: 'Nothing at all',
        b: 'Model names',
        c: 'Judge incoherence',
        e: 'Prompt counts',
        mmr: 100,
        tags: ['Judge Validation', 'Interval Illusions'],
        explanation: 'A 2025 study of Arena-Hard Auto found severe schema incoherence and factor collapse in popular judges, and ELO-style aggregation masked the real ranking uncertainty behind confident results.'
    },
    {
        setup: 'Your model passes a programming problem on one run out of five.',
        question: 'What does one pass in five show?',
        a: 'Reliable success',
        b: 'Full mastery',
        c: 'Unreliable success',
        e: 'Guaranteed reuse',
        mmr: 100,
        tags: ['Repeatability', 'Occasional Success'],
        explanation: 'Across 16 models with five runs per problem in 2026, the usual pass rate overstated retry-free success by up to 17.8 points. One passing run shows that a model can solve a task, not that it will next time.'
    },
    {
        setup: 'Two models score the same accuracy on a set of medical cases.',
        question: 'What did 2025 work find about their repeatability?',
        a: 'Must be equal',
        b: 'Tracks accuracy',
        c: 'Unrelated to accuracy',
        e: 'Always higher',
        mmr: 100,
        tags: ['Repeatability', 'Accuracy Versus Consistency'],
        explanation: 'A 2025 statistical framework applied to medical reasoning found that repeatability did not correlate with accuracy, and GPT-4.1-mini kept stable accuracy while run-to-run agreement collapsed in 2026.'
    },
    {
        setup: 'You test 15 popular models on six QA benchmarks for contamination.',
        question: 'What range did a 2023 report find?',
        a: 'None in any',
        b: 'Exactly 50 percent',
        c: '1 to 45 percent',
        e: 'Over 90 percent',
        mmr: 100,
        tags: ['Benchmark Contamination', 'Contamination Range'],
        explanation: 'An open-source contamination report in 2023 found 1 to 45 percent contamination across six popular QA benchmarks for over 15 models, rising quickly over time.'
    },
    {
        setup: 'Your benchmark leaked into training, and you expect a big jump in scores.',
        question: 'How reliably does contamination inflate scores?',
        a: 'Always strongly',
        b: 'Never at all',
        c: 'Unevenly by benchmark',
        e: 'Always by 14 percent',
        mmr: 100,
        tags: ['Benchmark Contamination', 'Uneven Effects'],
        explanation: 'Contamination raised accuracy by up to 14 percent on C-Eval and barely moved MMLU across 15 models in 2023. BERT models in 2022 memorized some contaminated data without exploiting it.'
    },
    {
        setup: 'Your team assumes bigger models memorize less of a leaked test set.',
        question: 'Which models gained more from contamination?',
        a: 'Smaller models',
        b: 'Neither size',
        c: 'Larger models',
        e: 'Medium models only',
        mmr: 100,
        tags: ['Benchmark Contamination', 'Size Effects'],
        explanation: 'Larger models gained more from contamination: the inflation was 2.5 times larger for an 8B model than a 1B model in 2025 machine translation, and larger models gained more in 2023 too.'
    },
    {
        setup: 'You translate a benchmark into another language before it ends up in training data.',
        question: 'How did overlap detection handle the translated items?',
        a: 'Caught them all',
        b: 'Flagged most',
        c: 'Missed them',
        e: 'Blocked training',
        mmr: 100,
        tags: ['Benchmark Contamination', 'Translated Leaks'],
        explanation: 'In 2024, translated test sets evaded overlap detection while still inflating scores. In 2023, rephrased samples evaded n-gram decontamination on MMLU, GSM8K and HumanEval.'
    },
    {
        setup: 'Model A beats model B by one rank on a judge leaderboard.',
        question: 'What do adjacent positions on such boards often show?',
        a: 'Clear superiority',
        b: 'Exact ties',
        c: 'Uncertain differences',
        e: 'Reversed quality',
        mmr: 100,
        tags: ['Benchmark Validity', 'Neighbor Ranks'],
        explanation: 'Under a paired bootstrap in 2026, one fifth to three quarters of adjacent judge-leaderboard positions were statistically indistinguishable. Many reported gaps between neighbors are noise.'
    },
    {
        setup: 'Two leaderboards test the same models but order MMLU answer choices differently.',
        question: 'Why can their rankings disagree?',
        a: 'Different model versions',
        b: 'Different test hardware',
        c: 'Choice order effects',
        e: 'Different paper authors',
        mmr: 100,
        tags: ['Benchmark Validity', 'Choice Order'],
        explanation: 'Changing answer-choice order or answer-selection method moved 2024 open models up to 8 places on an MMLU leaderboard, and shuffling answer contents lowered every tested model\'s accuracy.'
    },
    {
        setup: 'Your team averages a benchmark as if its items were a random sample of your use case.',
        question: 'What does that average ignore?',
        a: 'Item difficulty only',
        b: 'Model size',
        c: 'Item correlations',
        e: 'Test length',
        mmr: 100,
        tags: ['Benchmark Validity', 'Sampling Assumptions'],
        explanation: 'A 2024 study showed that benchmark items are not a random sample of one use case: correlations among items changed model rankings. LMArena prompts in 2026 were also skewed toward some topics.'
    },
    {
        setup: 'Your new judge correlates moderately with people, and you can afford more items.',
        question: 'What does adding items do for ranking confidence?',
        a: 'Nothing',
        b: 'Lowers it',
        c: 'Raises it',
        e: 'Randomizes it',
        mmr: 100,
        tags: ['Building Eval Sets', 'More Items'],
        explanation: 'A 2024 Monte Carlo study found that modest increases in eval set size compensate for an evaluator\'s lower correlation with humans, so rankings become confident with hundreds of items.'
    },
    {
        setup: 'An LLM writes your test questions so that you can skip hiring writers.',
        question: 'What did 2025 work find about such questions?',
        a: 'Harder than human ones',
        b: 'Identical to human ones',
        c: 'Valid but easier',
        e: 'Mostly invalid',
        mmr: 100,
        tags: ['Building Eval Sets', 'Generated Questions'],
        explanation: 'LLM-generated versions of CondaQA and DROP in 2025 were often valid under the annotation guidelines at a fraction of the cost, but less challenging for LLMs than the human-authored originals.'
    },
    {
        setup: 'You tune prompts on your test set, then report accuracy on that same set.',
        question: 'What does that practice risk?',
        a: 'Lower scores',
        b: 'Slower runs',
        c: 'Inflated accuracy',
        e: 'Missing labels',
        mmr: 100,
        tags: ['Building Eval Sets', 'Test Set Tuning'],
        explanation: 'Locking the test set before prompt optimization is a basic protection against leakage, yet a 2026 review found it unreported in 99.8 percent of 440 tasks. Tuning on the test set overstates accuracy.'
    },
];
exports.default = juniorQuestions;
