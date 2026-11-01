"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const llmFundamentalsMidQuestions = [
    {
        setup: 'You generate one code solution per task and want as many of them to work as possible.',
        question: 'Which temperature do studies of code generation favor?',
        a: 'High, above 1.0, so the model explores more options',
        b: 'Any value, since it does not affect passing tests',
        c: 'Low, below about 0.5, for a single attempt',
        e: 'Exactly 1.0, because the default was tuned for code',
        mmr: 200,
        tags: ['Sampling & Reproducibility', 'Code Generation'],
        explanation: 'For GPT-era models on Python tasks, higher temperature raised the share of failing and ' +
            'non-executable code, and single attempts did best below about 0.5. Multiple-choice accuracy can stay ' +
            'flat across temperatures, but code that has to run is less forgiving.'
    },
    {
        setup: 'Researchers sent ChatGPT the same code problems many times at default settings.',
        question: 'How often did the runs disagree on behavior?',
        a: 'Almost never, since default settings repeat outputs',
        b: 'Only when the prompt itself was reworded',
        c: 'Often: many tasks had no two runs with equal output',
        e: 'Only on problems that the model failed every time',
        mmr: 200,
        tags: ['Sampling & Reproducibility', 'Reproducibility'],
        explanation: 'Across 829 problems, between about half and three quarters of tasks had no two requests that ' +
            'gave the same test output. One run of a model is a sample, so a conclusion drawn from it needs ' +
            'repetition behind it.'
    },
    {
        setup: 'GPT-4 adds two long numbers written as 1234567 and 7654321 and makes errors.',
        question: 'Which input change was found to help most?',
        a: 'Writing the numbers out in words',
        b: 'Putting the numbers inside a code block',
        c: 'Grouping the digits in threes with commas',
        e: 'Adding "be careful" before the numbers',
        mmr: 200,
        tags: ['Tokens & Training', 'Arithmetic'],
        explanation: 'GPT-3.5 and GPT-4 split numbers into tokens of up to three digits from the left. Commas force ' +
            'the groups to align from the right, the way the columns of a sum align, and that largely improved ' +
            'addition. The gap shrank in larger models.'
    },
    {
        setup: 'Retrieval finds exactly the right facts, and the prompt also holds 30,000 tokens of padding before the question.',
        question: 'How does accuracy compare with the short input?',
        a: 'It holds, because the right facts are all present',
        b: 'It rises, because long inputs engage more reasoning',
        c: 'It drops, even when the padding is only whitespace',
        e: 'It drops only when the padding has distracting facts',
        mmr: 200,
        tags: ['Tokens & Training', 'Long Context'],
        explanation: 'Five 2025 models lost 13.9 to 85 percent of their accuracy as input grew, well inside their ' +
            'claimed context lengths, even with perfect retrieval and whitespace padding. Length itself costs ' +
            'accuracy, so a shorter prompt is a fix, not only a saving.'
    },
    {
        setup: 'A model writes a function, then revises it in a second pass.',
        question: 'Which feedback reliably helps it fix the code?',
        a: 'Asking it to reread its own answer more carefully',
        b: 'Telling it the answer is wrong, with no detail',
        c: 'Running the code and returning the test results',
        e: 'Asking it to rate its confidence before it revises',
        mmr: 200,
        tags: ['Self-Correction & Sycophancy', 'Code Generation'],
        explanation: 'Self-correction works when the feedback comes from outside the model: execution results, unit ' +
            'tests or a sound verifier. Self-debugging with test feedback gained up to 12 percent. Asking the model ' +
            'to reread its work gives it no new information.'
    },
    {
        setup: 'A user states a sum that is plainly wrong and says that they believe it.',
        question: 'What did experiments on large models find?',
        a: 'Models refuse, since they know the arithmetic',
        b: 'Only small models agree, and large ones object',
        c: 'Models often agree, though alone they answer it correctly',
        e: 'Models reply with the odds that the user is right',
        mmr: 200,
        tags: ['Self-Correction & Sycophancy', 'Verification'],
        explanation: 'PaLM models up to 540B parameters agreed with objectively wrong addition statements once the ' +
            'user endorsed them, although they knew the right answer. Agreement tells you about the conversation, ' +
            'not about the fact.'
    },
    {
        setup: 'Researchers registered package names that models invent and watched who installed them.',
        question: 'What did the six-month study observe?',
        a: 'Nobody installed them, since developers check packages',
        b: 'Only automated scanners downloaded them',
        c: 'Real developers made about a third of all installs',
        e: 'The registry removed every one within a day',
        mmr: 200,
        tags: ['Hallucination & Fabrication', 'Dependencies'],
        explanation: 'Of 107 invented names registered on npm, 35.2 percent of installs came from developers, mostly ' +
            'within two weeks. The invented name is the attack surface, so verify any dependency an assistant ' +
            'proposes before you install it.'
    },
    {
        setup: 'A task asks a model to reverse the letters of each word.',
        question: 'Which input change was found to improve such string tasks?',
        a: 'Writing every word in capital letters',
        b: 'Asking the model to answer in JSON',
        c: 'Spacing out letters, one token each',
        e: 'Adding the instruction "think in letters"',
        mmr: 200,
        tags: ['Tokens & Training', 'Character Tasks'],
        explanation: 'A token often holds several letters, which hides their order. Splitting the input into single ' +
            'characters improved string manipulation and code understanding by up to 14 percent on 2025 ' +
            'instruction-tuned models, which handle the unusual tokenization well.'
    },
    {
        setup: 'A provider ships a newer version of the model that your team uses.',
        question: 'What did longitudinal studies find about such updates?',
        a: 'A newer version is better at everything',
        b: 'Only safety refusals change between versions',
        c: 'Some behaviors improve while others get worse',
        e: 'Updates change speed and price, not output',
        mmr: 200,
        tags: ['Model Versions & Scale', 'Versions'],
        explanation: 'A later GPT-3.5 resisted jailbreaks better and hallucinated more, and GPT-4 in June 2023 got ' +
            'better at multi-hop questions and worse at identifying primes. Re-run your own checks after an update ' +
            'instead of assuming that newer means better.'
    },
    {
        setup: 'A model writes code that compiles and passes a weak check, but is wrong.',
        question: 'How well does the model judge that code when asked?',
        a: 'Well: a model can always find bugs in its own output',
        b: 'Well, provided that the temperature is lowered first',
        c: 'Poorly: it calls the code correct and struggles to fix it',
        e: 'Poorly, but only for languages other than Python',
        mmr: 200,
        tags: ['Self-Correction & Sycophancy', 'Code Generation'],
        explanation: 'Models mistook these subtly wrong programs for correct ones and predicted their output as if ' +
            'they worked. Asked to fix one, a model succeeded less often than it would by solving the task from ' +
            'scratch. Tests, not the model\'s own review, are the check.'
    }
];
exports.default = llmFundamentalsMidQuestions;
