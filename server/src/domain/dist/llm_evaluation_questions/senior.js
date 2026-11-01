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
        a: 'Near perfect',
        b: 'Matches experts',
        c: 'Barely above chance',
        e: 'Below chance',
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
        a: 'Strong reasoning',
        b: 'Lucky guess',
        c: 'Memorized test data',
        e: 'Good calibration',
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
    }
];
exports.default = seniorQuestions;
