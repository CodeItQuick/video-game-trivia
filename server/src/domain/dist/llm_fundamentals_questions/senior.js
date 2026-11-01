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
    }
];
exports.default = llmFundamentalsSeniorQuestions;
