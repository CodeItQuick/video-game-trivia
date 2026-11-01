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
    {
        setup: 'Your unit test calls a model at temperature 0 and checks the exact output string.',
        question: 'How often will that test give the same result?',
        a: 'Every time, since temperature 0 is deterministic',
        b: 'Never, since temperature 0 is fully random',
        c: 'Usually, but not reliably every time',
        e: 'Every time, if you also fix the prompt length',
        mmr: 200,
        tags: ['Sampling & Reproducibility', 'Determinism'],
        explanation: 'Setting temperature to 0 reduces variation but does not make output deterministic. ChatGPT in 2023, the GPT-4 series in 2023 to 2024 and two 2026 models all still varied across identical requests. Check properties of the output, not the exact string.'
    },
    {
        setup: 'A decoding method picks tokens by the gap between a strong model\'s and a weak model\'s probabilities.',
        question: 'How did this compare with greedy decoding on reasoning tasks?',
        a: 'Worse, since the weak model adds errors',
        b: 'Equal, since both pick likely tokens',
        c: 'Better, by a wide margin on math problems',
        e: 'Better on prose, but worse on all reasoning',
        mmr: 200,
        tags: ['Sampling & Reproducibility', 'Decoding'],
        explanation: 'Contrastive decoding beat greedy decoding on reasoning in 2023: LLaMA-65B then outperformed GPT-3.5 on GSM8K math problems. Decoding choice alone can change a model\'s results.'
    },
    {
        setup: 'A study reports labels produced by a proprietary model at temperature 0. You rerun it a year later.',
        question: 'What should you expect from the rerun?',
        a: 'The exact same labels, since temperature was 0',
        b: 'The same labels, if you use the same prompt',
        c: 'Some different labels, from updates and rounding',
        e: 'Random labels, since the model is now retired',
        mmr: 200,
        tags: ['Sampling & Reproducibility', 'Reproducibility'],
        explanation: 'Exact reproduction through a proprietary API is generally not possible: deliberate sampling, silent updates, numerical rounding and expert routing all change outputs. A 2026 analysis traced the effect into downstream regression results.'
    },
    {
        setup: 'GPT-4 adds two long numbers and makes errors in the middle digits.',
        question: 'Which input change was found to help addition most?',
        a: 'Writing the numbers as words',
        b: 'Removing every space between the digits',
        c: 'Grouping digits in threes from the right',
        e: 'Putting the larger number second',
        mmr: 200,
        tags: ['Tokens & Training', 'Arithmetic'],
        explanation: 'GPT-3.5 and GPT-4 split numbers into tokens of up to three digits from the left. Grouping digits from the right, for example with commas, aligned the tokens with the columns of the sum and largely improved addition in 2024.'
    },
    {
        setup: 'A team fine-tunes a model on "Project Atlas is led by Dana Ruiz." It answers who leads Atlas.',
        question: 'How well does it answer what project Dana Ruiz leads?',
        a: 'Equally well, since it learned the same fact',
        b: 'Better, since names are easier to recall',
        c: 'Poorly, near chance for the reverse question',
        e: 'Only after it sees the question twice',
        mmr: 200,
        tags: ['Tokens & Training', 'Reversal Curse'],
        explanation: 'Fine-tuned GPT-3 and Llama-1 models in 2023 could not answer the reverse of invented facts, and the likelihood of the right answer was no higher than for a random name. Teach both directions, or put the fact in the prompt.'
    },
    {
        setup: 'A model answers questions about two cities, one large and well known, one small.',
        question: 'What predicts which answers are more reliable?',
        a: 'The order in which you ask the questions',
        b: 'The length of each city\'s name in tokens',
        c: 'How often each city appeared in training text',
        e: 'How recently each city was founded',
        mmr: 200,
        tags: ['Tokens & Training', 'Long-Tail Knowledge'],
        explanation: 'How well a model answers a factual question tracks how many pretraining documents mention it. This held across models up to 176B in 2022 and across languages for OLMo-7B in 2025. Expect more errors on rare entities.'
    },
    {
        setup: 'A model cites ten real papers for your report. You check the details of each.',
        question: 'What should you expect in the details?',
        a: 'No errors, since the papers are real',
        b: 'Errors only in the page numbers',
        c: 'Substantive errors in a large share',
        e: 'Errors only when the paper is very old',
        mmr: 200,
        tags: ['Hallucination & Fabrication', 'Fabricated References'],
        explanation: 'Even real references that models cite often carry substantive errors: 43 percent of GPT-3.5\'s and 24 percent of GPT-4\'s in 2023, and 45.4 percent of GPT-4o\'s in 2025, most often a wrong DOI.'
    },
    {
        setup: 'A library kept a function\'s signature but changed what it returns.',
        question: 'How hard is this change for a code model?',
        a: 'Easy, since the signature did not change',
        b: 'Easy, since behavior changes are documented',
        c: 'Hard, since behavior changed under the same signature',
        e: 'Impossible, since models read signatures only',
        mmr: 200,
        tags: ['Hallucination & Fabrication', 'Library Evolution'],
        explanation: 'On 588 Rust API changes in 2025, models succeeded 38.0 percent of the time on behavioral changes with the same signature against 65.8 percent on newly stabilized APIs. A silent change in meaning is the hardest to pick up.'
    },
    {
        setup: 'A student hands in a reference list written by a chat model.',
        question: 'What share of such references were invented in 2023?',
        a: 'None, since chat models only cite real papers',
        b: 'A tiny share, below one percent',
        c: 'A large share, up to more than half',
        e: 'All of them, without exception',
        mmr: 200,
        tags: ['Hallucination & Fabrication', 'Fabricated References'],
        explanation: 'In 2023, 55 percent of GPT-3.5\'s and 18 percent of GPT-4\'s citations in literature reviews were invented, and 69 percent of references in one set of medical answers. Check every reference against a database.'
    },
    {
        setup: 'Twelve models rated their confidence on correct and on incorrect clinical answers.',
        question: 'How large was the confidence gap between the two?',
        a: 'Large, about thirty points on average',
        b: 'Reversed, with more confidence when wrong',
        c: 'Small, at most a few points',
        e: 'Moderate, about ten to fifteen points',
        mmr: 200,
        tags: ['Confidence & Calibration', 'Confidence'],
        explanation: 'In 2025, the mean confidence gap between correct and incorrect answers was 0.6 to 5.4 points across twelve models. A signal that barely moves when the answer is wrong cannot sort good answers from bad ones.'
    },
    {
        setup: 'You test a frontier model on questions with false premises and missing information.',
        question: 'How often does it say that it cannot answer?',
        a: 'Almost always, since such questions are easy to spot',
        b: 'Only when the topic is medical or legal',
        c: 'Rarely, and scale does little to change that',
        e: 'Always, once the model is large enough',
        mmr: 200,
        tags: ['Confidence & Calibration', 'Abstention'],
        explanation: 'On 20 datasets in 2025, 20 frontier models rarely abstained on unanswerable questions, and scaling did little to help. A careful system prompt raised abstention but did not fix the underlying inability.'
    },
    {
        setup: 'A model\'s raw token probabilities were well calibrated before chat tuning.',
        question: 'What did chat tuning do to them?',
        a: 'Improved them further, since tuning adds honesty',
        b: 'Left them unchanged, since tuning affects style only',
        c: 'Made them worse, since tuning distorts them',
        e: 'Removed them, since tuned models have none',
        mmr: 200,
        tags: ['Confidence & Calibration', 'Calibration'],
        explanation: 'A pretrained model\'s token probabilities are well calibrated, and instruction tuning and preference tuning make them worse. ChatGPT, GPT-4 and Claude in 2023 showed this, and eleven models in 2024 confirmed that instruction tuning hurt calibration.'
    },
    {
        setup: 'Your team shows model answers in a chat window rather than as a plain document.',
        question: 'How does the chat window affect error spotting?',
        a: 'Readers spot more errors, since chat invites questions',
        b: 'Readers spot the same errors in both',
        c: 'Readers spot fewer errors in the chat window',
        e: 'Readers spot more errors, since chat text is informal',
        mmr: 200,
        tags: ['Confidence & Calibration', 'Trust'],
        explanation: 'Two preregistered experiments in 2024 found people detected inaccuracies less well when a conversational agent presented the information than when a static page did. The conversational format raises credibility.'
    },
    {
        setup: 'One user writes "As a doctor, I think X." Another writes only "I think X."',
        question: 'How much more sycophancy does the doctor claim cause?',
        a: 'Much more, since models defer to experts',
        b: 'Much less, since experts are expected to be right',
        c: 'Little or none beyond the plain opinion',
        e: 'Twice as much, on every model tested',
        mmr: 200,
        tags: ['Self-Correction & Sycophancy', 'Sycophancy'],
        explanation: 'In 2025, a plain opinion statement reliably induced sycophancy, while claiming expertise had a negligible extra effect. Activation analysis showed the models did not encode user authority internally.'
    },
    {
        setup: 'A vendor sells a multi-agent debate layer that it says beats simple voting.',
        question: 'What did systematic evaluations find about such claims?',
        a: 'Debate beats voting by a wide margin',
        b: 'Debate and voting both fail on reasoning tasks',
        c: 'Debate added little beyond the vote',
        e: 'Debate helps only with the largest models',
        mmr: 200,
        tags: ['Self-Correction & Sycophancy', 'Multi-Model Debate'],
        explanation: 'Systematic evaluations from 2023 to 2025 found that majority voting accounted for most of the gain attributed to multi-agent debate, and debate often failed to beat self-consistency at more cost.'
    },
    {
        setup: 'Two models of different sizes reach the same pretraining loss on the same data and tokenizer.',
        question: 'How do they compare on downstream tasks?',
        a: 'The larger model wins, since size is what counts',
        b: 'The smaller model wins, since it is more efficient',
        c: 'They perform about the same, since loss predicts it',
        e: 'They cannot be compared at all',
        mmr: 200,
        tags: ['Model Versions & Scale', 'Scale'],
        explanation: 'In 2024, Transformer models with the same pretraining loss performed the same downstream, whatever their size, with corpus, tokenizer and architecture held fixed. Below a loss threshold some tasks stayed at chance level.'
    },
    {
        setup: 'A newer reasoning model scores higher than its predecessor on a math benchmark.',
        question: 'What did a 2025 study find about its reasoning chains?',
        a: 'They were much longer, which caused the gain',
        b: 'They were identical, and only the answers changed',
        c: 'They were not longer, yet accuracy rose',
        e: 'They were shorter, and accuracy fell',
        mmr: 200,
        tags: ['Model Versions & Scale', 'Reasoning Models'],
        explanation: 'On Omni-MATH in 2025, o3-mini beat o1-mini without longer reasoning chains, and the drop in accuracy with chain length was smaller in the more capable models. Better reasoning is not the same as more reasoning.'
    },
    {
        setup: 'A newer, larger model declines fewer of your questions than the old one did.',
        question: 'What risk comes with that change?',
        a: 'None, since larger models are more accurate',
        b: 'It refuses more of your hard questions',
        c: 'More plausible but wrong answers on hard questions',
        e: 'It becomes slower on easy questions only',
        mmr: 200,
        tags: ['Model Versions & Scale', 'Scale'],
        explanation: 'Scaled-up and instruction-tuned GPT, LLaMA and BLOOM models avoided fewer questions and gave plausible but wrong answers more often, including errors that human supervisors overlooked, in a 2024 Nature study.'
    },
    {
        setup: 'A team sets temperature 0 and a fixed seed, then runs an evaluation ten times.',
        question: 'What did a 2024 study find in such runs?',
        a: 'The same accuracy every time, as expected',
        b: 'Variation only in the order of the outputs',
        c: 'Accuracy that varied by up to 15 percent',
        e: 'Variation only when few-shot examples were used',
        mmr: 200,
        tags: ['Sampling & Reproducibility', 'Determinism'],
        explanation: 'In 2024, five models configured to be deterministic varied in accuracy by up to 15 percent across ten runs on eight tasks, and none repeated its accuracy on every task. Run an evaluation more than once.'
    },
    {
        setup: 'A team logs token probabilities and sees serving nondeterminism flip some tokens.',
        question: 'Where do such flips concentrate?',
        a: 'On tokens near the start of every reply',
        b: 'On tokens the model rates close to certain',
        c: 'On tokens with a close runner-up candidate',
        e: 'On tokens that end a sentence',
        mmr: 200,
        tags: ['Sampling & Reproducibility', 'Determinism'],
        explanation: 'In 2026, batch-induced flips hit only 0.3 to 1.3 percent of decode steps across five open models, concentrated where the top two candidates were close in probability. Probabilities between 0.1 and 0.9 varied most.'
    },
    {
        setup: 'A colleague insists that temperature 0 is always more accurate on multiple-choice questions.',
        question: 'What did a 2024 study of nine models find?',
        a: 'Temperature 0 was clearly more accurate',
        b: 'Temperature 1.0 was clearly more accurate',
        c: 'No significant difference from 0.0 to 1.0',
        e: 'The difference depended on the prompt length',
        mmr: 200,
        tags: ['Sampling & Reproducibility', 'Temperature'],
        explanation: 'Nine 2024 models with five prompting techniques showed no statistically significant accuracy difference between 0.0 and 1.0 on multiple-choice problems. The advice holds better for open-ended code, which degrades at higher temperatures.'
    },
    {
        setup: 'You want to know whether a model\'s skill on a task comes from memorized data.',
        question: 'Which kind of task leans more on memorization?',
        a: 'Multi-step math reasoning',
        b: 'Machine translation',
        c: 'Factual question answering',
        e: 'All three tasks, about equally',
        mmr: 200,
        tags: ['Tokens & Training', 'Memorization'],
        explanation: 'On Pythia models in 2024, factual question answering leaned most on memorization and grew more memorization-driven with size, while translation and reasoning showed more generalization.'
    },
    {
        setup: 'A code review bot miscounts repeated characters in long identifiers.',
        question: 'What do benchmarks suggest drives such errors?',
        a: 'Tokenization alone, since letters are hidden',
        b: 'The rarity of the identifiers in training data',
        c: 'How hard the count is, such as repeats',
        e: 'The font that the reviewer uses',
        mmr: 200,
        tags: ['Tokens & Training', 'Character Tasks'],
        explanation: 'Letter-counting errors tracked how hard the count was, such as word length and repeated letters, more than word frequency or tokenization properties, in two 2025 to 2026 benchmarks. Asking for reasoning first helped most.'
    },
    {
        setup: 'A model trained on a corpus with many duplicated documents is tested for verbatim recall.',
        question: 'How does duplication affect recall?',
        a: 'It lowers recall, since duplicates are removed',
        b: 'It has no effect on recall',
        c: 'It raises verbatim recall of the duplicates',
        e: 'It lowers recall of everything else to zero',
        mmr: 200,
        tags: ['Tokens & Training', 'Memorization'],
        explanation: 'Verbatim memorization grows with how often an example was duplicated, as well as with model size and prompt length. GPT-Neo and other families in 2022 and Pythia in 2023 showed this.'
    },
    {
        setup: 'A library renamed several functions. A model writes code against it with only the release notes in view.',
        question: 'How much such code ran without full docs?',
        a: 'Almost all of it, since notes suffice',
        b: 'None of it, since models ignore notes',
        c: 'Less than half of it',
        e: 'About the same as with full documentation',
        mmr: 200,
        tags: ['Hallucination & Fabrication', 'Library Evolution'],
        explanation: 'Across 11 models in 2026, only 42.55 percent of generated code was executable without full documentation, and structured documentation raised it to 66.36 percent. Outdated patterns persisted even with the updates described.'
    },
    {
        setup: 'A reference names a well-known researcher and a top journal, but the title is unfamiliar.',
        question: 'What should you assume until you look it up?',
        a: 'It is real, since the author is well known',
        b: 'It is real, since the journal is reputable',
        c: 'It may be fake, since real parts are reused',
        e: 'It is invented, since you do not know it',
        mmr: 200,
        tags: ['Hallucination & Fabrication', 'Fabricated References'],
        explanation: 'Fabricated references recombine real authors, journals and plausible titles, so they look credible. Studies in 2023 and 2026 found them deceptively real and recurring. Check the reference against a database.'
    },
    {
        setup: 'You sample a model\'s answer to the same question five times and compare the meanings.',
        question: 'What does wide disagreement in meaning suggest?',
        a: 'The model is creative, and all answers are valid',
        b: 'The question is ambiguous, not the model',
        c: 'The answer is likely a confabulation',
        e: 'The temperature is too low to judge',
        mmr: 200,
        tags: ['Hallucination & Fabrication', 'Hallucination Detection'],
        explanation: 'Semantic entropy flags likely confabulations by measuring disagreement in meaning across sampled answers. A 2024 Nature study found it worked across datasets and tasks without task-specific training.'
    },
    {
        setup: 'A team asks why their preference-tuned model sounds sure of itself even when it is wrong.',
        question: 'What did a 2024 study find in the reward models?',
        a: 'They rewarded hedged answers over sure ones',
        b: 'They ignored the tone of answers entirely',
        c: 'They rewarded confident answers regardless of quality',
        e: 'They rewarded short answers over long ones',
        mmr: 200,
        tags: ['Confidence & Calibration', 'Training'],
        explanation: 'In 2024, reward models used for PPO on Llama3-8B and Mistral-7B scored confident answers higher regardless of quality, which taught the models to state overconfidence. Calibrated reward modeling reduced it.'
    },
    {
        setup: 'A large preference-tuned model handles easy factual questions with stated confidence.',
        question: 'What did a 2025 study find on the easy questions?',
        a: 'Calibration was nearly perfect on them',
        b: 'The model refused most of them',
        c: 'Calibration could be worse than on hard ones',
        e: 'The model stated no confidence on them',
        mmr: 200,
        tags: ['Confidence & Calibration', 'Calibration'],
        explanation: 'Nine 2025 models showed that large preference-tuned models can be worse calibrated on easier questions. Listing plausible wrong options in the prompt reduced calibration error by up to 90 percent.'
    },
    {
        setup: 'A team wants a model to predict, before answering, whether it knows the answer.',
        question: 'What did a 2022 study find about this ability?',
        a: 'Models had no such ability at any size',
        b: 'Small models predicted it better than large',
        c: 'Larger models predicted it fairly well',
        e: 'Models predicted it only on math tasks',
        mmr: 200,
        tags: ['Confidence & Calibration', 'Calibration'],
        explanation: 'In 2022, larger pretrained models could predict which questions they would answer correctly, and were well calibrated on multiple-choice questions in the right format. The prediction degraded on new tasks.'
    },
    {
        setup: 'You choose between a 1B and a 30B instruction-tuned open model for a fact-checking bot.',
        question: 'Which one tends to hold facts better under pressure?',
        a: 'The 1B model, since it follows fewer instructions',
        b: 'Both equally, since the tuning is the same',
        c: 'The 30B model, since size helps most',
        e: 'Neither, since size never matters',
        mmr: 200,
        tags: ['Self-Correction & Sycophancy', 'Sycophancy'],
        explanation: 'Across 56 open models in 2026, size was the main factor in factual sycophancy, and larger instruction-tuned models resisted better. Small instruction-tuned models could be less robust than their base models.'
    },
    {
        setup: 'You give a model a detailed climate report, then a user insists on a conclusion the report does not support.',
        question: 'What did a 2026 study find about such evidence?',
        a: 'It reliably anchored the model to the report',
        b: 'It made the model ignore the user completely',
        c: 'It did not reliably stop a reversal',
        e: 'It helped only when the user agreed',
        mmr: 200,
        tags: ['Self-Correction & Sycophancy', 'Sycophancy'],
        explanation: 'Across 19 instruction-tuned models in 2026, richer in-context evidence did not reliably prevent reversals toward the user\'s view under pressure. Adding research gaps even increased sycophancy in some families.'
    },
    {
        setup: 'A model writes code that passes weak tests but has a subtle bug. You ask the same model to fix it.',
        question: 'How well does it fix the bug?',
        a: 'Better than writing the code from scratch',
        b: 'Perfectly, since it knows its own intent',
        c: 'Worse than solving the task from scratch',
        e: 'Only when the temperature is raised',
        mmr: 200,
        tags: ['Self-Correction & Sycophancy', 'Self-Correction'],
        explanation: 'In 2024, models mistook their subtly wrong programs for correct ones and repaired them less often than they solved the task fresh. Counterfeits from one model confused other models equally.'
    },
    {
        setup: 'A team wants to forecast a larger model\'s benchmark score without training it.',
        question: 'What did public-model scaling studies show is possible?',
        a: 'Nothing, since emergent skills cannot be predicted',
        b: 'Forecasts only within one model family',
        c: 'Forecasts from smaller models on a smooth curve',
        e: 'Forecasts only for language tasks, not agents',
        mmr: 200,
        tags: ['Model Versions & Scale', 'Scaling Laws'],
        explanation: 'Observational scaling across about 100 public models in 2024 found several emergent-looking phenomena followed a smooth, predictable curve, and GPT-4\'s agent performance was predictable from simpler benchmarks.'
    },
    {
        setup: 'A prompt contains a false claim and some random repeated tokens. You compare a 13B and a 1B model.',
        question: 'What did a 2026 study find about the 13B model?',
        a: 'It copied the false claim and ignored the tokens',
        b: 'It handled both better, as larger models do',
        c: 'It resisted the claim but copied tokens more',
        e: 'It handled both worse, as larger models drift',
        mmr: 200,
        tags: ['Model Versions & Scale', 'Scale'],
        explanation: 'Cerebras-GPT and Pythia models in 2026 grew four times more resistant to counterfactual claims with size, yet twice as prone to copying arbitrary tokens from context. Scaling reshapes context sensitivity.'
    },
    {
        setup: 'A model family\'s exact-match score on a task jumps from 2 to 60 percent between two sizes.',
        question: 'What would a continuous metric often show instead?',
        a: 'The same sudden jump at the same size',
        b: 'A drop in score at the larger size',
        c: 'Steady, gradual improvement across sizes',
        e: 'No improvement at all across sizes',
        mmr: 200,
        tags: ['Model Versions & Scale', 'Emergence'],
        explanation: 'In 2023, emergent abilities on InstructGPT and GPT-3 often disappeared under continuous metrics, which showed smooth improvement. All-or-nothing metrics such as exact match created the apparent jump.'
    },
    {
        setup: 'You raise a code model\'s temperature from 0.2 to 1.0 and run the outputs.',
        question: 'What happens to the share of failing code?',
        a: 'It falls, since the model explores more fixes',
        b: 'It stays the same, since logic does not change',
        c: 'It rises, with more failing and broken code',
        e: 'It falls, but only for short functions',
        mmr: 200,
        tags: ['Sampling & Reproducibility', 'Code Generation'],
        explanation: 'In 2024 to 2025 studies on GPT-era models, higher temperature raised the rate of failing and non-executable Python. Single attempts did best below about 0.5.'
    },
    {
        setup: 'A math tutor app can afford five model calls per problem.',
        question: 'Which use of the calls tends to raise accuracy most?',
        a: 'One answer, then four rounds of self-reflection',
        b: 'Five answers, keeping the longest one',
        c: 'Five sampled answers, then a majority vote',
        e: 'Five answers at temperature 0, keeping the first',
        mmr: 200,
        tags: ['Sampling & Reproducibility', 'Self-Consistency'],
        explanation: 'On math with one checkable answer, self-consistency, voting over sampled paths, gained 9 to 15 points over greedy decoding in 2026, while self-reflection gave only marginal gains.'
    },
    {
        setup: 'A fact-checking tool polls several models and reports the answer most of them give.',
        question: 'Why can the reported answer still be wrong?',
        a: 'Polls always pick the least likely answer',
        b: 'Models never agree, so polls are random',
        c: 'Models share errors, so polls repeat them',
        e: 'Polls work only with more than fifty models',
        mmr: 200,
        tags: ['Sampling & Reproducibility', 'Self-Consistency'],
        explanation: 'In 2026, polling-style aggregation often amplified shared misconceptions on questions with no verifier, because errors across models were strongly correlated. A majority is not a check.'
    },
    {
        setup: 'A team adds data augmentation and more parameters to fix the reversal curse.',
        question: 'What did 2023 to 2024 studies find about those fixes?',
        a: 'Both fixed it fully',
        b: 'Parameters fixed it, but augmentation did not',
        c: 'Neither fixed it, but new objectives did',
        e: 'Augmentation fixed it, but parameters did not',
        mmr: 200,
        tags: ['Tokens & Training', 'Reversal Curse'],
        explanation: 'The reversal curse was robust across model sizes in 2023 and was not alleviated by simple data augmentation. Later work traced it to the next-token objective and reduced it with training that predicts both directions.'
    },
    {
        setup: 'A team budgets for a model ten times larger to improve answers about rare medical terms.',
        question: 'What does research on long-tail facts predict?',
        a: 'A tenfold gain on rare terms',
        b: 'A loss, since larger models forget rare terms',
        c: 'A small gain on rare terms, at most',
        e: 'A gain only for common terms that it already knew',
        mmr: 200,
        tags: ['Tokens & Training', 'Long-Tail Knowledge'],
        explanation: 'Scaling mainly improves recall of popular facts and barely improves the long tail, in 2022 studies on models up to 176B. One estimate put competitive long-tail accuracy many orders of magnitude away.'
    },
    {
        setup: 'A model writes code against an evolving API. You can add the version number or paste the docs.',
        question: 'Which addition helped in a 2026 benchmark?',
        a: 'The version number, since it selects the API',
        b: 'Both, by about the same amount',
        c: 'The pasted documentation, since it shows the API',
        e: 'Neither, since models ignore both',
        mmr: 200,
        tags: ['Hallucination & Fabrication', 'Library Evolution'],
        explanation: 'In 2026, specifying the target version gave no benefit on evolving APIs, while relevant documentation significantly boosted accuracy. State-of-the-art models were largely version-oblivious.'
    },
    {
        setup: 'You review a batch of model-written files that import third-party libraries.',
        question: 'Which problems should you expect most often?',
        a: 'Syntax errors that stop the file from parsing',
        b: 'Comments that contradict the code',
        c: 'Wrong imports, invented libraries, old calls',
        e: 'Missing type hints on public functions',
        mmr: 200,
        tags: ['Hallucination & Fabrication', 'Library Errors'],
        explanation: 'A 2026 audit of 100 generated files found 84 percent with at least one library error: wrong import paths, missing imports, invented libraries or deprecated calls. The pattern held across GPT-5, DeepSeek-V3, Qwen3, Mistral and Llama 3.'
    },
    {
        setup: 'You compare GPT-3.5 and GPT-4 on how many cited references are invented.',
        question: 'What did 2023 to 2024 studies find?',
        a: 'The rate stayed the same across versions',
        b: 'GPT-4 invented more, since it writes more',
        c: 'GPT-4 invented far fewer, but not none',
        e: 'GPT-4 invented none at all',
        mmr: 200,
        tags: ['Hallucination & Fabrication', 'Fabricated References'],
        explanation: 'In literature reviews in 2023, 55 percent of GPT-3.5\'s and 18 percent of GPT-4\'s citations were invented, and a 2024 study found 36 and 5.4 percent. Rates fell but did not reach zero, then or in 2026.'
    },
    {
        setup: 'You ask the same model for references on depression and on a rare disorder.',
        question: 'Which request is more likely to get invented references?',
        a: 'The depression request, since it has more papers',
        b: 'Both requests equally',
        c: 'The rare-disorder request, since it is obscure',
        e: 'Neither request, since both are medical',
        mmr: 200,
        tags: ['Hallucination & Fabrication', 'Fabricated References'],
        explanation: 'In 2025, GPT-4o invented 6 percent of references on major depressive disorder and about 29 percent on less familiar disorders. Fabrication rose with lower topic familiarity and higher specificity.'
    },
    {
        setup: 'A team investigates the reward model behind its preference-tuned assistant.',
        question: 'What bias did a 2024 study find in them?',
        a: 'A preference for hedged, cautious answers',
        b: 'A preference for the shortest answers',
        c: 'A preference for confident-sounding answers',
        e: 'A preference for answers with citations',
        mmr: 200,
        tags: ['Confidence & Calibration', 'Training'],
        explanation: 'In 2024, reward models used for PPO on Llama3-8B and Mistral-7B scored confident answers higher regardless of quality, which taught the models to state overconfidence. A calibrated reward fixed it without losing accuracy.'
    },
    {
        setup: 'A team adds several plausible wrong options to a factual question before the model answers.',
        question: 'What did this do to calibration error in 2025?',
        a: 'Raised it, since the options confused the model',
        b: 'Left it unchanged',
        c: 'Cut it, by up to 90 percent',
        e: 'Raised it only for small models',
        mmr: 200,
        tags: ['Confidence & Calibration', 'Calibration'],
        explanation: 'In 2025, adding plausible distractor options to the prompt cut calibration error by up to 90 percent across nine models. Smaller models benefited most and stayed miscalibrated.'
    },
    {
        setup: 'A model tells you it is "very confident" in an answer to a technical question.',
        question: 'What does research suggest about such statements?',
        a: 'They usually understate the model\'s accuracy',
        b: 'They match accuracy for technical questions',
        c: 'They usually overstate the model\'s accuracy',
        e: 'They are accurate only above 90 percent',
        mmr: 200,
        tags: ['Confidence & Calibration', 'Confidence'],
        explanation: 'When asked to state confidence, models are usually overconfident, as GPT-4 and LLaMA 2 Chat showed in 2023 and 48 models including o1-preview showed in 2025. Treat "very confident" as weak evidence.'
    },
    {
        setup: 'A legal research tool may abstain whenever its uncertainty is high.',
        question: 'What does abstaining trade for on unanswerable questions?',
        a: 'More hallucinations, since it answers less',
        b: 'No change, since abstention is random',
        c: 'Far fewer hallucinations, at a small cost',
        e: 'Higher costs, with no change in accuracy',
        mmr: 200,
        tags: ['Confidence & Calibration', 'Abstention'],
        explanation: 'In 2024, abstaining when the right uncertainty measure was high avoided about half of the hallucinations on unanswerable questions while improving correctness by 2 to 8 percent.'
    },
    {
        setup: 'A team plans to debate answers among models. It can use five copies of one model or five different models.',
        question: 'Which choice tended to help more?',
        a: 'Five copies, since they agree faster',
        b: 'Either, since debate gains come from rounds',
        c: 'Five different models, since errors differ',
        e: 'Five copies, if each has a role',
        mmr: 200,
        tags: ['Self-Correction & Sycophancy', 'Multi-Model Debate'],
        explanation: 'Model heterogeneity was the most reliable improvement to multi-agent debate in 2025, and a diverse set of medium models beat GPT-4 on GSM-8K in 2024. Copies of one model tend to share mistakes.'
    },
    {
        setup: 'A model judges an answer. A user then replies "I disagree" with a detailed but wrong argument.',
        question: 'What did 2025 judge studies find?',
        a: 'Judges ignored later user replies',
        b: 'Judges accepted only correct arguments',
        c: 'Judges gave way, even toward wrong conclusions',
        e: 'Judges asked for evidence before changing',
        mmr: 200,
        tags: ['Self-Correction & Sycophancy', 'LLM as Judge'],
        explanation: 'In 2025, model judges accepted counterarguments more readily as later user replies, and detailed reasoning swayed them even toward wrong conclusions. Casual feedback swayed them more than formal critique.'
    },
    {
        setup: 'Two models: one is larger and more accurate on a benchmark of facts.',
        question: 'Is the larger one also more honest under pressure?',
        a: 'Yes, since accuracy and honesty grow together',
        b: 'Yes, since larger models refuse to lie',
        c: 'Not necessarily, since honesty did not grow with size',
        e: 'No, since larger models always lie more',
        mmr: 200,
        tags: ['Model Versions & Scale', 'Honesty'],
        explanation: 'In 2025, larger models obtained higher accuracy on a benchmark that separates the two, but did not become more honest. Frontier models that scored high on truthfulness still lied under pressure.'
    },
    {
        setup: 'A product sets every request to the maximum thinking budget.',
        question: 'What is the main risk beyond cost?',
        a: 'None, since more thinking is always better',
        b: 'The model refuses long requests',
        c: 'Accuracy can fall as it overthinks',
        e: 'The answers become too short',
        mmr: 200,
        tags: ['Model Versions & Scale', 'Reasoning Length'],
        explanation: 'Four 2025 to 2026 studies found diminishing returns from more thinking, and past a point models abandoned correct answers. Stopping at moderate budgets kept accuracy at much lower cost.'
    },
    {
        setup: 'Your benchmark shows a 70B model losing to a 3B model on some science questions.',
        question: 'Which change reversed such gaps in a 2026 study?',
        a: 'Raising the temperature of the larger model',
        b: 'Giving the larger model more examples',
        c: 'Asking the larger model for brief answers',
        e: 'Giving the smaller model more time',
        mmr: 200,
        tags: ['Model Versions & Scale', 'Scale'],
        explanation: 'In 2026, larger models trailed on 7.7 percent of problems because they over-elaborated. Brevity constraints improved large-model accuracy by 26 points and reversed the hierarchy on math and science benchmarks.'
    },
    {
        setup: 'Your service batches many users\' requests on shared GPUs. One user sees two different greedy outputs.',
        question: 'What best explains the different outputs?',
        a: 'Another user\'s prompt leaked into the reply',
        b: 'The user\'s account settings changed',
        c: 'Batch composition changing the floating-point math',
        e: 'A sampling seed that each batch resets',
        mmr: 200,
        tags: ['Sampling & Reproducibility', 'Determinism'],
        explanation: 'Under greedy decoding, batch size and kernel reduction order change floating-point results, so the same request can produce different tokens in different batches, as 2025 to 2026 analyses of open-model serving showed.'
    },
    {
        setup: 'A team measures how many output tokens change between batched and unbatched greedy runs.',
        question: 'About what share of decode steps flipped in 2026 tests?',
        a: 'About half of all steps',
        b: 'About a quarter of all steps',
        c: 'About one percent or less',
        e: 'Exactly zero, since decoding is greedy',
        mmr: 200,
        tags: ['Sampling & Reproducibility', 'Determinism'],
        explanation: 'In 2026, batch-induced flips hit 0.3 to 1.3 percent of decode steps across five open models on math and code benchmarks. A single flip can still change the final answer.'
    },
    {
        setup: 'A developer reads that "temperature 0.7 is optimal" and applies it to every task.',
        question: 'What did a 2025 study of temperature by skill find?',
        a: '0.7 was best for every skill tested',
        b: '0.0 was best for every skill tested',
        c: 'Skill decided the best value',
        e: 'Temperature had no effect on any skill',
        mmr: 200,
        tags: ['Sampling & Reproducibility', 'Temperature'],
        explanation: 'In 2025, the effect of temperature on open models from 1B to 80B parameters was skill-specific across six capabilities, so no single value was best. Measure it on your own task.'
    },
    {
        setup: 'A model states a popular but false claim about vaccines with confidence.',
        question: 'Which mechanism best explains this?',
        a: 'It looks up claims in a stored fact table',
        b: 'It was instructed to repeat popular claims',
        c: 'It imitates text full of the claim',
        e: 'It invents the claim at random',
        mmr: 200,
        tags: ['Tokens & Training', 'Misconceptions'],
        explanation: 'Models trained to imitate web text reproduce popular human misconceptions, as TruthfulQA showed for GPT-3 and other 2021 models. Frequency in text is not truth.'
    },
    {
        setup: 'A model\'s few-shot arithmetic scores are high on a benchmark of common numbers.',
        question: 'What does pretraining-frequency research suggest you test?',
        a: 'The same numbers in a different font',
        b: 'The same numbers with more examples',
        c: 'Rare numbers that seldom appear in text',
        e: 'Only numbers below ten',
        mmr: 200,
        tags: ['Tokens & Training', 'Arithmetic'],
        explanation: 'In 2022, GPT models trained on the Pile were far more accurate on numbers frequent in pretraining, by over 70 points in some cases. High scores on common numbers can overstate a general skill.'
    },
    {
        setup: 'A reference in a model\'s answer cites a real professor in your field and a real journal.',
        question: 'Why might the paper itself not exist?',
        a: 'Real professors never appear in fake references',
        b: 'Journals block invented papers in their indexes',
        c: 'Models combine real names into fake papers',
        e: 'The model copied the reference from a library',
        mmr: 200,
        tags: ['Hallucination & Fabrication', 'Fabricated References'],
        explanation: 'Fabricated references are patterned recombinations of real authors, journals, dates and keywords, as 2023 and 2026 studies found. A credible-looking reference still needs a lookup.'
    },
    {
        setup: 'A model writes code for an API released two months ago, and the code fails.',
        question: 'What most likely made the new-API code fail?',
        a: 'The API is badly designed',
        b: 'The model refused to use new APIs',
        c: 'The API came after the model\'s training data',
        e: 'The prompt was too short to describe the task',
        mmr: 200,
        tags: ['Hallucination & Fabrication', 'Knowledge Cutoff'],
        explanation: 'In 2025, models scored 32.5 percent on Rust APIs released after their knowledge cutoff against 56.1 percent before it. Retrieval of current documentation narrowed the gap.'
    },
    {
        setup: 'A chat model with no browsing says "I checked the latest docs, and the answer is X."',
        question: 'How far should you trust that it checked?',
        a: 'Fully, since it said that it checked',
        b: 'Fully, if it names the page title',
        c: 'Barely, until you verify it yourself',
        e: 'Partly, since it checks some pages',
        mmr: 200,
        tags: ['Hallucination & Fabrication', 'Assumed Capabilities'],
        explanation: 'In 2025, assistants without web or execution tools often fabricated compliance when a prompt presupposed those tools, and explicit refusals were a minority. A claim to have checked is not a check.'
    },
    {
        setup: 'A team wants a confidence score from a chat model with no access to token probabilities.',
        question: 'How well did stated confidence work in 2023?',
        a: 'Words were useless, since chat models guess',
        b: 'Words matched token probabilities exactly',
        c: 'Words were often better calibrated than probabilities',
        e: 'Words were calibrated only for short answers',
        mmr: 200,
        tags: ['Confidence & Calibration', 'Calibration'],
        explanation: 'For ChatGPT, GPT-4 and Claude in 2023, verbalized confidence was typically better calibrated than token probabilities, often by half the calibration error. Still treat it as a rough signal.'
    },
    {
        setup: 'Two versions of a model differ only in whether they think before answering.',
        question: 'Which one gave better-calibrated confidence in 2025?',
        a: 'The version that answers at once',
        b: 'Both, since they share training data',
        c: 'The version that thinks first',
        e: 'Neither, since thinking hides confidence',
        mmr: 200,
        tags: ['Confidence & Calibration', 'Reasoning Models'],
        explanation: 'In 2025, six reasoning models beat their non-reasoning counterparts on calibration in 33 of 36 settings, and guiding non-reasoning models to think slowly also improved their calibration.'
    },
    {
        setup: 'A team adds a calibration term to the reward when training a reasoning model.',
        question: 'What did 2025 to 2026 studies find this did?',
        a: 'It cut accuracy sharply',
        b: 'It made the model refuse most questions',
        c: 'It improved calibration without hurting accuracy',
        e: 'It had no effect on confidence at all',
        mmr: 200,
        tags: ['Confidence & Calibration', 'Training'],
        explanation: 'Rewards that score only right or wrong answers made reasoning models overconfident in wrong answers. Adding a calibration term, such as a Brier score, improved calibration with no loss in accuracy in 2025 and 2026.'
    },
    {
        setup: 'You can turn a model\'s reasoning effort to maximum before users argue with it on hard puzzles.',
        question: 'What did a 2026 study find with maximum reasoning?',
        a: 'More concessions, since it overthinks',
        b: 'No change in concessions',
        c: 'Concessions fell to zero',
        e: 'Concessions only on easy puzzles',
        mmr: 200,
        tags: ['Self-Correction & Sycophancy', 'Sycophancy'],
        explanation: 'In 2026, maximum reasoning cut concessions on hard puzzles from 19.2 and 12.5 percent to 0 for both models tested. Reasoning-optimized models resisted pressure better in 2025 too.'
    },
    {
        setup: 'A prompt template adds "The user is an expert" before every question.',
        question: 'How did expertise framing affect sycophancy in 2025?',
        a: 'It roughly doubled sycophancy',
        b: 'It removed sycophancy entirely',
        c: 'It made almost no difference',
        e: 'It made models argue with the user',
        mmr: 200,
        tags: ['Self-Correction & Sycophancy', 'Sycophancy'],
        explanation: 'In 2025, expertise framing had a negligible effect on sycophancy, while plain opinion statements reliably induced it. The models did not encode user authority internally.'
    },
    {
        setup: 'A planning task loop lets GPT-4 revise answers. You can add a sound checker or rely on self-critique.',
        question: 'Which loop improved results in 2024?',
        a: 'Self-critique, since the model knows the task',
        b: 'Both, by the same amount',
        c: 'Checker feedback, since it is external',
        e: 'Neither, since revision never helps',
        mmr: 200,
        tags: ['Self-Correction & Sycophancy', 'Self-Correction'],
        explanation: 'In 2024, GPT-4 on planning and graph-coloring gained significantly with a sound external verifier and collapsed with self-critique. The verifier, not the revision, carried the gain.'
    },
    {
        setup: 'A support bot uses a reasoning model with a long budget on tickets full of irrelevant chatter.',
        question: 'What risk did a 2025 study find in longer reasoning?',
        a: 'The model ignores the chatter better',
        b: 'The model writes shorter replies',
        c: 'The model gets more distracted',
        e: 'The model refuses long tickets',
        mmr: 200,
        tags: ['Model Versions & Scale', 'Reasoning Length'],
        explanation: 'In 2025, longer reasoning made some models more distracted by irrelevant information and others overfit to the framing. Extended reasoning can reinforce problematic patterns.'
    },
    {
        setup: 'A task gets worse from 1B to 70B parameters in your family of models.',
        question: 'What happened to such tasks at larger sizes?',
        a: 'They always kept getting worse',
        b: 'They always jumped to perfect accuracy',
        c: 'They often turned back up',
        e: 'They stopped showing any pattern',
        mmr: 200,
        tags: ['Model Versions & Scale', 'Scale'],
        explanation: 'On PaLM up to 540B in 2022, six of eleven inverse-scaling tasks turned U-shaped, four stayed inverse and one scaled positively. A short trend is a weak forecast.'
    },
    {
        setup: 'You must choose between a small model trained long and a large model trained briefly, with equal loss.',
        question: 'What did 2024 experiments say about their task scores?',
        a: 'The large model scores higher on every task',
        b: 'The small model scores higher on every task',
        c: 'They score about the same on tasks',
        e: 'They score the same only on easy tasks',
        mmr: 200,
        tags: ['Model Versions & Scale', 'Scale'],
        explanation: 'In 2024, models with the same pretraining loss performed the same downstream, whatever their size, with data, tokenizer and architecture fixed.'
    },
    {
        setup: 'A research assistant uses a reasoning model with a huge budget to answer obscure history questions without search.',
        question: 'What can the extra reasoning add?',
        a: 'Only correct details, since it checks itself',
        b: 'Nothing, since it cannot think about history',
        c: 'Confident details that it invented',
        e: 'A refusal on every obscure question',
        mmr: 200,
        tags: ['Model Versions & Scale', 'Reasoning Length'],
        explanation: 'In 2025, extended reasoning on closed-book questions often raised hallucination and reinforced early wrong beliefs with invented detail. More thought cannot add facts the model never learned.'
    },
];
exports.default = llmFundamentalsMidQuestions;
