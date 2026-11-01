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
    }
];
exports.default = juniorQuestions;
