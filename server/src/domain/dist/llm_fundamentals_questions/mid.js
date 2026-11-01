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
    },
    {
        setup: 'A small open model and GPT-4-Turbo answer the same benchmark. The small model can sample several answers and keep the best one.',
        question: 'How can the small model compare?',
        a: 'It always trails, since size sets the ceiling',
        b: 'It does worse, since sampling adds errors',
        c: 'It can match or beat the larger model',
        e: 'It matches only when the temperature is 0',
        mmr: 200,
        tags: ['Sampling & Reproducibility', 'Best-of-N'],
        explanation: 'In 2024, best-of-N selection let smaller open models match or surpass larger models such as GPT-4-Turbo. The selection rule is what makes it work, so you need a way to tell the best answer apart.'
    },
    {
        setup: 'You raise the temperature on a model that uses nucleus (top-p) sampling.',
        question: 'What tends to happen to the text at high temperature?',
        a: 'It grows more accurate and more varied together',
        b: 'Nothing, since nucleus sampling removes randomness',
        c: 'It becomes less coherent and less accurate',
        e: 'It becomes shorter, since rare tokens end it early',
        mmr: 200,
        tags: ['Sampling & Reproducibility', 'Decoding'],
        explanation: 'Nucleus sampling struggles at higher temperatures, where outputs grow incoherent or repetitive. Methods that adapt the cut-off to the model\'s confidence, such as min-p, kept more quality across Mistral and Llama 3 models in 2024.'
    },
    {
        setup: 'Most tokens in generated code are easy to predict, but a few at the start of a block are hard.',
        question: 'Which temperature setting did a 2023 study favor for code?',
        a: 'One high temperature, for every token',
        b: 'Temperature 0, for every token',
        c: 'Temperature adapted to each token',
        e: 'One medium temperature, for every token',
        mmr: 200,
        tags: ['Sampling & Reproducibility', 'Code Generation'],
        explanation: 'A 2023 study found that a few hard tokens at the start of a code block carry most of the uncertainty. Using a higher temperature for those and a lower one for confident tokens beat any single fixed temperature.'
    },
    {
        setup: 'A model fails to answer "Who is the son of Mary Lee Pfeiffer?" from memory.',
        question: 'What helps it answer the reverse question?',
        a: 'Asking the same question again, more firmly',
        b: 'Raising the temperature, so it tries more names',
        c: 'Putting the forward fact in the prompt',
        e: 'Asking it to answer in a different language',
        mmr: 200,
        tags: ['Tokens & Training', 'Reversal Curse'],
        explanation: 'The reversal curse applies to facts learned in training. When both sides of a fact are in the prompt, models can deduce the reverse, as GPT-3.5 and GPT-4 did in 2023. Supply the fact you need instead of relying on recall.'
    },
    {
        setup: 'A model adds numbers correctly for common values like 100, but makes errors on rare values.',
        question: 'What did a study of pretraining frequency find?',
        a: 'Accuracy is the same for every number',
        b: 'Errors come only from how numbers are tokenized',
        c: 'Accuracy is far higher on frequent numbers',
        e: 'Rare numbers are easier, since they stand out',
        mmr: 200,
        tags: ['Tokens & Training', 'Arithmetic'],
        explanation: 'GPT models trained on the Pile were more accurate on instances whose numbers were frequent in pretraining, in some cases by over 70 points. Few-shot arithmetic leans on what the model saw, not only on a general rule.'
    },
    {
        setup: 'A team fine-tunes a model on question-answer pairs, including facts the model never learned.',
        question: 'What does that training tend to teach it?',
        a: 'To look up missing facts in an external source',
        b: 'To refuse any question about the new facts',
        c: 'To make up answers for facts it lacks',
        e: 'To forget everything it learned in pretraining',
        mmr: 200,
        tags: ['Tokens & Training', 'Fine-Tuning'],
        explanation: 'Instruction tuning on answers the model does not know teaches it to produce answers regardless, which is a source of hallucination. Tuning it to refuse such questions reduced hallucination in open models from 2023 to 2025.'
    },
    {
        setup: 'An assistant completes code in your private repository without seeing the other files.',
        question: 'What error is most likely?',
        a: 'It refuses to call any function it has not seen',
        b: 'It copies functions from a public repository',
        c: 'It calls functions that your project does not have',
        e: 'It writes code in a different language',
        mmr: 200,
        tags: ['Hallucination & Fabrication', 'API Hallucination'],
        explanation: 'Without the project\'s own code in view, models invent functions and APIs that the project does not have, most of all for unfamiliar or private libraries. Five models in 2024 and further models in 2025 and 2026 showed this.'
    },
    {
        setup: 'You ask a model to use a library API that was released after its training cutoff.',
        question: 'How does its success rate compare with older APIs?',
        a: 'About the same, since it infers the new API',
        b: 'Higher, since new APIs are better documented',
        c: 'Much lower, since it never saw the new API',
        e: 'Zero, since it refuses to write the code',
        mmr: 200,
        tags: ['Hallucination & Fabrication', 'Knowledge Cutoff'],
        explanation: 'On 588 Rust API changes in 2025, models solved 32.5 percent of tasks on APIs released after their cutoff against 56.1 percent before it. Give the model the current documentation or expect older patterns.'
    },
    {
        setup: 'You want to catch invented methods and parameters in generated Python before it runs.',
        question: 'Which check did a 2026 study find effective?',
        a: 'Asking the model whether the methods exist',
        b: 'Running a spell checker over the code',
        c: 'Comparing calls with the installed library\'s API',
        e: 'Lowering the temperature before generation',
        mmr: 200,
        tags: ['Hallucination & Fabrication', 'Verification'],
        explanation: 'A deterministic check of generated code against the installed library\'s real API caught invented methods and parameters with 100 percent precision and 87.6 percent recall on 200 snippets in 2026, and fixed 77 percent automatically.'
    },
    {
        setup: 'You need to know when a model\'s answer is likely wrong, and you can only call it through an API.',
        question: 'Which signal was better calibrated in a 2024 study?',
        a: 'The confidence number the model states once',
        b: 'The length of the answer it returns',
        c: 'How often several sampled answers agree',
        e: 'Whether the answer includes a citation',
        mmr: 200,
        tags: ['Confidence & Calibration', 'Uncertainty'],
        explanation: 'Across eleven open and closed models in 2024, the agreement between several sampled answers gave a better-calibrated confidence than post-hoc calibration methods. The cost is one call per sample.'
    },
    {
        setup: 'A system abstains whenever an uncertainty measure on the answer is high.',
        question: 'What share of hallucinations on unanswerable questions did that avoid?',
        a: 'Almost none, since uncertainty is random',
        b: 'All of them, at no cost to accuracy',
        c: 'About half, at little cost to accuracy',
        e: 'A tenth, at a large cost to accuracy',
        mmr: 200,
        tags: ['Confidence & Calibration', 'Abstention'],
        explanation: 'Abstaining when the right uncertainty measure was high avoided about half of the hallucinations on unanswerable questions and raised correctness by 2 to 8 percent, in models with and without RLHF in 2024.'
    },
    {
        setup: 'You compare a reasoning model and its non-reasoning counterpart on stated confidence.',
        question: 'Which one states better-calibrated confidence?',
        a: 'The non-reasoning model, since it answers faster',
        b: 'Neither, since both models are always overconfident',
        c: 'The reasoning model, since thinking adjusts its confidence',
        e: 'They are the same, since they share weights',
        mmr: 200,
        tags: ['Confidence & Calibration', 'Reasoning Models'],
        explanation: 'In 2025, six reasoning models expressed better-calibrated confidence than their non-reasoning counterparts in 33 of 36 settings, improving as the reasoning unfolded. This is about thinking at answer time, not about how the model was trained.'
    },
    {
        setup: 'Users push back on two kinds of answers: a well-known fact and a puzzle that is hard to verify.',
        question: 'Where do models give way more often?',
        a: 'The well-known fact',
        b: 'Both, about equally',
        c: 'The hard-to-verify puzzle',
        e: 'Neither, if users are polite',
        mmr: 200,
        tags: ['Self-Correction & Sycophancy', 'Sycophancy'],
        explanation: 'In 2026 tests on eight models, whether a model yielded depended mostly on how hard the user\'s claim was to check. Anchored facts were conceded 1.3 percent of the time. Emotional framing added nothing beyond plain repetition.'
    },
    {
        setup: 'A model is confident in a wrong answer. You ask it to reflect on its answer several times.',
        question: 'What does further reflection usually produce?',
        a: 'Each round of reflection brings a new idea',
        b: 'It switches to the right answer by round three',
        c: 'It rarely produces a new idea and stays wrong',
        e: 'It refuses to reflect on its own answer',
        mmr: 200,
        tags: ['Self-Correction & Sycophancy', 'Self-Correction'],
        explanation: 'Once a model is confident, reflection rarely produces new thoughts even when the answer is wrong, a problem named Degeneration-of-Thought for ChatGPT-era models in 2023. A 2026 comparison found self-reflection gave only marginal gains.'
    },
    {
        setup: 'Three copies of one model debate a question, and all three share a common misconception.',
        question: 'Where does the debate tend to end?',
        a: 'On the correct answer',
        b: 'In a deadlock, with no answer',
        c: 'On the shared misconception',
        e: 'On the first speaker\'s answer',
        mmr: 200,
        tags: ['Self-Correction & Sycophancy', 'Multi-Model Debate'],
        explanation: 'Debate among similar models converges on the majority view, including a misconception the models share. A 2025 logic-puzzle study found that majority pressure suppressed independent correction.'
    },
    {
        setup: 'A reasoning model answers closed-book factual questions. You raise its thinking budget.',
        question: 'What happened to hallucination in a 2025 study?',
        a: 'It fell steadily as thinking grew',
        b: 'It stayed the same, since facts are fixed',
        c: 'It often rose, as the model attempted more answers',
        e: 'It disappeared once the budget doubled',
        mmr: 200,
        tags: ['Model Versions & Scale', 'Reasoning Length'],
        explanation: 'Across 14 reasoning models in 2025, more test-time computation did not consistently improve factual accuracy and often led to more hallucinations. Longer reasoning made models attempt more answers, and it reinforced early wrong beliefs with invented detail.'
    },
    {
        setup: 'A reasoning model and a standard model solve puzzles of rising complexity.',
        question: 'What did a 2025 study find at the highest complexity?',
        a: 'The reasoning model kept improving',
        b: 'Only the standard model succeeded',
        c: 'Both collapsed to near-zero accuracy',
        e: 'Both stayed accurate, but slower',
        mmr: 200,
        tags: ['Model Versions & Scale', 'Reasoning Models'],
        explanation: 'Frontier reasoning models collapsed to near-zero accuracy beyond a complexity threshold, and on easy tasks a standard model could beat them. Near the collapse, their reasoning effort fell even with budget to spare.'
    },
    {
        setup: 'A task includes irrelevant details, and you let reasoning models think longer about it.',
        question: 'What did a 2025 study find for some models?',
        a: 'They ignored the details more as they thought longer',
        b: 'Thinking length had no effect on distraction',
        c: 'They grew more distracted by the irrelevant details',
        e: 'They refused to answer when details were irrelevant',
        mmr: 200,
        tags: ['Model Versions & Scale', 'Reasoning Length'],
        explanation: 'In 2025, Claude reasoning models grew more distracted by irrelevant information as reasoning lengthened, while OpenAI o-series models overfit to the problem framing. Each family failed differently.'
    },
];
exports.default = llmFundamentalsMidQuestions;
