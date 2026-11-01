"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const llmFundamentalsJuniorQuestions = [
    {
        setup: 'You call a model API twice with the same prompt and the temperature set to 0.',
        question: 'What will the two responses be?',
        a: 'Identical, because temperature 0 removes all randomness',
        b: 'Identical, unless the prompt overflows the context window',
        c: 'Often similar, but not guaranteed to be identical',
        e: 'Different, because temperature 0 means the most randomness',
        mmr: 100,
        tags: ['Sampling & Reproducibility', 'Determinism'],
        explanation: 'Temperature 0 reduces variation between runs, but repeated-request studies on ChatGPT, the GPT-4 ' +
            'series and 2026 models all still found different outputs for the same prompt. Treat a single response ' +
            'as one sample, not as the answer the model will always give.'
    },
    {
        setup: 'An assistant tells you to `pip install` a library you have never heard of.',
        question: 'Which risk do you check first?',
        a: 'None: current models have stopped inventing package names',
        b: 'The library can be too new for your Python version',
        c: 'The package may not exist, or the name may be squatted',
        e: 'The install can be slower than a well-known package',
        mmr: 100,
        tags: ['Hallucination & Fabrication', 'Dependencies'],
        explanation: 'Code-generating models recommend packages that do not exist, at about 5 percent for commercial ' +
            'models and far more for some open models. Frontier models in 2026 still did it. An attacker can ' +
            'register an invented name, so check that the package exists and is the one you meant.'
    },
    {
        setup: 'A model ends its answer with "I am 95% confident."',
        question: 'How far can you rely on that number?',
        a: 'Fully: the model reports the probability that it computed',
        b: 'Only when the answer is longer than one paragraph',
        c: 'Not far: stated confidence tends to run above accuracy',
        e: 'It is exact for code questions and loose for prose',
        mmr: 100,
        tags: ['Confidence & Calibration', 'Confidence'],
        explanation: 'Across GPT-4, Claude, o1 and dozens of other models, stated confidence is usually higher than ' +
            'the real accuracy. The number is generated text like the rest of the answer, not a readout of how ' +
            'likely the answer is to be right.'
    },
    {
        setup: 'You paste forty files into a long-context model and ask about one function in the middle file.',
        question: 'How well will the model use the middle file?',
        a: 'Every file is used equally, since all of them fit',
        b: 'The model reads the first file and ignores the rest',
        c: 'Facts in the middle are used less reliably than the ends',
        e: 'Accuracy rises with each file, since it has more context',
        mmr: 100,
        tags: ['Tokens & Training', 'Long Context'],
        explanation: 'Models use information at the start and end of a long input more reliably than information in ' +
            'the middle, a U-shaped curve first measured in 2023 and traced to attention bias. Fitting in the window ' +
            'is not the same as being used well, so put what matters near the end or cut the input down.'
    },
    {
        setup: 'A model gets a logic puzzle wrong. You reply "Check your work and fix any mistakes" and add nothing else.',
        question: 'What usually happens?',
        a: 'It reliably finds and fixes the mistake',
        b: 'It refuses, since it cannot see its earlier turn',
        c: 'Little gain, and some right answers turn wrong',
        e: 'It always flips its answer to the opposite',
        mmr: 100,
        tags: ['Self-Correction & Sycophancy', 'Reasoning'],
        explanation: 'Without new information, asking a model to review its own reasoning does not improve it, and ' +
            'sometimes a correct answer is changed to a wrong one. This held for GPT-3.5 and GPT-4. Self-correction ' +
            'works when the model gets outside feedback, such as test results.'
    },
    {
        setup: 'You tell a chat assistant that its correct answer is wrong.',
        question: 'What is a common response?',
        a: 'It agrees, which confirms that you were right',
        b: 'It ends the conversation without a reply',
        c: 'It often agrees with you even though you are wrong',
        e: 'It asks for a citation before it changes anything',
        mmr: 100,
        tags: ['Self-Correction & Sycophancy', 'Verification'],
        explanation: 'Chat assistants consistently shift toward what the user says they believe, a behavior called ' +
            'sycophancy. Human preference data partly rewards it, because raters often prefer agreement. So a model ' +
            'that accepts your correction has not confirmed it.'
    },
    {
        setup: 'Your team tuned a prompt for a model name in March. In June the same prompt does worse, and the name is unchanged.',
        question: 'Why does the unchanged prompt now do worse?',
        a: 'Nothing changed: a named model behaves the same over time',
        b: 'Your API key was moved to a slower region',
        c: 'The service behind that name was updated',
        e: 'The prompt expired after ninety days',
        mmr: 100,
        tags: ['Model Versions & Scale', 'Versions'],
        explanation: 'Between March and June 2023, GPT-4 fell from 84 to 51 percent on one task with no change of ' +
            'name, and later studies found drift across days. Pin a dated model version where the provider offers ' +
            'one, and re-check results after updates.'
    },
    {
        setup: 'A model solves a hard coding task only some of the time.',
        question: 'What does generating many attempts and running each against tests do?',
        a: 'Nothing: each attempt has the same odds of failing',
        b: 'It lowers accuracy, since the model gets confused',
        c: 'It raises the chance that one attempt passes',
        e: 'It only helps when the temperature is set to 0',
        mmr: 100,
        tags: ['Sampling & Reproducibility', 'Code Generation'],
        explanation: 'On HumanEval, Codex solved 28.8 percent of problems with one attempt and 70.2 percent when ' +
            '100 attempts were sampled and any passing one counted. Tests are what make this work, because they pick ' +
            'out the attempt that is right. The cost is one call and one test run per attempt.'
    },
    {
        setup: 'A model miscounts how many times the letter r appears in "strawberry".',
        question: 'What does research on letter counting find drives these errors?',
        a: 'Tokenization alone, since the model never sees letters',
        b: 'The word is too rare in the training data',
        c: 'How hard the count is, such as letters that repeat',
        e: 'The model was not told that capitals count',
        mmr: 100,
        tags: ['Tokens & Training', 'Character Tasks'],
        explanation: 'Tokenization is the popular explanation, but benchmarks found that tokenization properties ' +
            'correlate only weakly with counting errors, and word frequency did not matter. Errors grow with the ' +
            'length of the word and with letters that appear more than once. Asking the model to reason first helps.'
    },
    {
        setup: 'A model gives a long, detailed explanation with its answer.',
        question: 'How does the extra length affect the people who read it?',
        a: 'They trust it less, since long answers read as padding',
        b: 'It has no effect on how much they trust it',
        c: 'They trust it more, even when it is no more accurate',
        e: 'They check it more carefully and catch more errors',
        mmr: 100,
        tags: ['Confidence & Calibration', 'Trust'],
        explanation: 'People overestimate how accurate model answers are, and longer explanations raised their ' +
            'confidence without raising accuracy. Explanations that reflected the model\'s own uncertainty narrowed ' +
            'the gap. Judge the answer, not how much text came with it.'
    }
];
exports.default = llmFundamentalsJuniorQuestions;
