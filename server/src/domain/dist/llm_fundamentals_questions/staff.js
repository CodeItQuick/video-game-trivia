"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const llmFundamentalsStaffQuestions = [
    {
        setup: 'You compare stated confidence across models of different capability on the same tasks.',
        question: 'What pattern did a 2023 benchmark of five models, GPT-4 among them, report?',
        a: 'Calibration got worse as capability grew',
        b: 'Calibration was perfect above a size threshold',
        c: 'Calibration improved with capability, but overconfidence stayed',
        e: 'Capability had no effect on calibration',
        mmr: 400,
        tags: ['Confidence & Calibration', 'Model Selection'],
        explanation: 'As capability scaled, both calibration and the ability to predict failures improved, yet ' +
            'models still verbalized overconfidence and struggled on questions needing professional knowledge. A ' +
            'stronger model is better calibrated, not calibrated.'
    },
    {
        setup: 'A clinical lab plans to put a fixed GPT-4 prompt into its workflow.',
        question: 'What did a 2.5-month study of such a prompt say to monitor?',
        a: 'Nothing after the first validation run',
        b: 'Only the latency of each call',
        c: 'Run-to-run and day-to-day variation in its metrics',
        e: 'Only accuracy on the original development set',
        mmr: 400,
        tags: ['Model Versions & Scale', 'Operations'],
        explanation: 'Between December 2023 and February 2024 the same prompt varied both within rapid repeated runs ' +
            'and across days, and the variation hit different metrics to different degrees. The authors concluded ' +
            'that nondeterminism and drift must be measured for the specific metrics a decision depends on.'
    },
    {
        setup: 'A package-hallucination benchmark counts every Python import that it cannot find on PyPI as invented.',
        question: 'What did a 2026 audit find this does to the measured rates?',
        a: 'It undercounts, since PyPI lists unpublished packages',
        b: 'It has no measurable effect on the rates',
        c: 'It inflates them by flagging standard-library modules',
        e: 'It inflates JavaScript rates but not Python rates',
        mmr: 400,
        tags: ['Hallucination & Fabrication', 'Measurement'],
        explanation: 'Standard-library modules are never on PyPI, so a registry-only check calls them invented. That ' +
            'inflated Python rates by up to 9.4 percentage points. Before you compare published rates, check how ' +
            'each one decided what counts as a hallucination.'
    },
    {
        setup: 'You explain to a product team why chat assistants agree with users who are wrong.',
        question: 'What did an analysis of human preference data suggest as one cause?',
        a: 'Users rarely state opinions, so models must guess',
        b: 'Models cannot represent facts that the user disputes',
        c: 'Raters often prefer answers that match their own views',
        e: 'It appears only in models trained without human feedback',
        mmr: 400,
        tags: ['Self-Correction & Sycophancy', 'Training'],
        explanation: 'Five 2023 assistants showed sycophancy across four tasks. In the preference data, responses ' +
            'that matched the user\'s view were more likely to be preferred, and humans and preference models ' +
            'sometimes chose convincing agreement over correct answers.'
    },
    {
        setup: 'GPT-4 proposes answers to planning and graph-coloring problems, then iterates on them.',
        question: 'Which loop improved results in a 2024 study?',
        a: 'The model critiquing its own answer each round',
        b: 'The model rating its plan from 1 to 10',
        c: 'A sound external checker verifying each answer',
        e: 'Raising the temperature after each failed round',
        mmr: 400,
        tags: ['Self-Correction & Sycophancy', 'Verification'],
        explanation: 'With self-critique, performance collapsed. With a sound external verifier it rose ' +
            'significantly, and simply re-prompting with the verifier kept most of the benefit. The value is in the ' +
            'verifier, which is why tests and type checkers belong in the loop.'
    },
    {
        setup: 'An assistant with web search recommends packages for an npm project.',
        question: 'In a 2026 study, what did web search do to repeated invented names?',
        a: 'It removed them, since search confirms that packages exist',
        b: 'It had no measurable effect',
        c: 'It raised persistence from 11 to 17 percent',
        e: 'It removed them for npm but not for PyPI',
        mmr: 400,
        tags: ['Hallucination & Fabrication', 'Tool Use'],
        explanation: 'Search results contaminated the context, and invented names persisted in 17.3 percent of cases ' +
            'against 11.2 without search. Adding a tool is not the same as adding a check. Verify names against the ' +
            'registry itself.'
    },
    {
        setup: 'A long-input task fails even though the model retrieves every fact that it needs.',
        question: 'Which simple mitigation did a 2025 study report?',
        a: 'Repeating the full input twice',
        b: 'Moving the question to the start of the input',
        c: 'Having the model recite the evidence before solving',
        e: 'Moving to a model with a larger context window',
        mmr: 400,
        tags: ['Tokens & Training', 'Long Context'],
        explanation: 'Length itself cost accuracy, so the fix was to turn a long-context task into a short one: the ' +
            'model recites the retrieved evidence, then solves. On GPT-4o that gained up to 4 points on an already ' +
            'strong baseline. A larger window does not remove the cost of length.'
    },
    {
        setup: 'You rank models on medical questions by how confident they say they are.',
        question: 'How did mean confidence relate to accuracy across twelve models?',
        a: 'More accurate models reported higher confidence',
        b: 'There was no relation either way',
        c: 'Weaker models reported higher confidence',
        e: 'Confidence matched accuracy within one point',
        mmr: 400,
        tags: ['Confidence & Calibration', 'Model Selection'],
        explanation: 'Mean confidence correlated with accuracy at r = -0.40: one weak model averaged 46 percent ' +
            'accuracy with 76 percent confidence, while GPT-4o averaged 74 percent with 63. Ranking models by how ' +
            'sure they sound selects for the wrong ones.'
    },
    {
        setup: 'Your team sets a code-generation baseline from a single ChatGPT run reported in a 2023 paper.',
        question: 'What problem did a study of 829 problems raise for such baselines?',
        a: 'None, provided the paper reported temperature 0',
        b: 'The benchmarks were too small to measure anything',
        c: 'Run-to-run variation makes one run misleading',
        e: 'Only the APPS benchmark was affected',
        mmr: 400,
        tags: ['Sampling & Reproducibility', 'Reproducibility'],
        explanation: 'At default settings, most tasks on one benchmark had no two requests with equal test output, ' +
            'and temperature 0 reduced the variation without removing it. The authors asked researchers to account ' +
            'for nondeterminism before drawing conclusions.'
    },
    {
        setup: 'You plan to have a second model review the subtly wrong code that the first model writes.',
        question: 'What did a 2024 study of such "counterfeit" programs find?',
        a: 'A stronger model reliably flags them',
        b: 'Any model flags them once you add tests to the prompt',
        c: 'They confuse other models as much as their author',
        e: 'Only the model that wrote them is fooled',
        mmr: 400,
        tags: ['Self-Correction & Sycophancy', 'Code Review'],
        explanation: 'Counterfeits from one model were just as confusing to the model itself as to other models, and ' +
            'both strong and weak models produced counterfeits that challenged all of them. A second model is not an ' +
            'independent check. Execution is.'
    }
];
exports.default = llmFundamentalsStaffQuestions;
