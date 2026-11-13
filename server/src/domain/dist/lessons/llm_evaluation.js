"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz752Lessons = exports.howManyItemsAndHowSure = exports.whereTheItemsComeFrom = exports.criteriaAndReferenceLabels = exports.quiz751Lessons = exports.quiz750Lessons = exports.quiz749Lessons = exports.quiz748Lessons = exports.quiz747Lessons = exports.quiz746Lessons = exports.quiz745Lessons = void 0;
// The lessons of Evaluating LLM Output, in eight batches (E52). The plan is
// docs/notes/2026-11-13-llm-evaluation-lesson-plan.md.
// ---- QUIZ-745: lessons 1 to 3, Judge Bias & Mitigation. ----
exports.quiz745Lessons = [];
// ---- End of QUIZ-745. ----
// ---- QUIZ-746: lessons 4 to 6, Judge Bias & Mitigation and Judge Validation. ----
exports.quiz746Lessons = [];
// ---- End of QUIZ-746. ----
// ---- QUIZ-747: lessons 7 to 9, Judge Validation and Repeatability. ----
exports.quiz747Lessons = [];
// ---- End of QUIZ-747. ----
// ---- QUIZ-748: lessons 10 to 12, Repeatability. ----
exports.quiz748Lessons = [];
// ---- End of QUIZ-748. ----
// ---- QUIZ-749: lessons 13 to 15, Benchmark Contamination. ----
exports.quiz749Lessons = [];
// ---- End of QUIZ-749. ----
// ---- QUIZ-750: lessons 16 to 18, Benchmark Contamination and Benchmark Validity. ----
exports.quiz750Lessons = [];
// ---- End of QUIZ-750. ----
// ---- QUIZ-751: lessons 19 to 21, Benchmark Validity and Building Eval Sets. ----
exports.quiz751Lessons = [];
// ---- End of QUIZ-751. ----
// ---- QUIZ-752: lessons 22 to 24, Building Eval Sets. ----
exports.criteriaAndReferenceLabels = {
    id: 'criteria-and-reference-labels',
    area: 'llm_evaluation',
    title: 'Criteria and reference labels',
    claimIds: ['llm_evaluation-74', 'llm_evaluation-111', 'llm_evaluation-124', 'llm_evaluation-127', 'llm_evaluation-128', 'llm_evaluation-97'],
    headings: {
        idea: 'What counts as a good answer?',
        show: 'What each finding said about criteria and labels',
        apply: 'Writing the criteria and the labels',
        close: 'Boss Fight',
    },
    idea: 'Every eval needs two things before it can score anything: criteria for a good output, and labels that say which outputs meet them. It is tempting to write the criteria once, hand the labeling to someone else, and treat the labels as ground truth. So how fixed are the criteria, and how right are the labels? The research in this lesson runs from 2024 studies of people who grade outputs to 2026 studies of LLM annotators.',
    show: {
        illustrative: false,
        alt: 'Evaluation criteria shifted while people graded outputs, in two 2024 studies. An aggregate score hid error types such as omitted details and misread questions across 35 datasets and 83 models in 2026. Most disagreement between people labeling LLM outputs came from an underspecified task or from response style, in 2024 and 2025 studies. The lowest-agreement 6.5 percent of annotations held about 80 percent of the errors, with four local 2026 LLMs on clinical annotations. LLM annotators reproduced majority labels but not the spread of human disagreement, in 2025 and 2026 studies.',
        graphic: {
            kind: 'table',
            columns: ['Question', 'Finding', 'Studies and year'],
            rows: [
                ['When do the criteria get written?', 'They shift while people grade outputs', 'EvalGen users and a study of experts, lay users and LLMs, 2024'],
                ['What does one score leave out?', 'Error types such as omitted details and misread questions', '35 datasets and 83 models, 2026'],
                ['Why do labelers disagree?', 'Mostly an underspecified task or response style, not random noise', 'Two studies of human labelers, 2024 and 2025'],
                ['How do you find wrong labels?', 'The lowest-agreement 6.5 percent of annotations held about 80 percent of the errors', 'Four local LLMs on 4,550 clinical annotations, 2026'],
                ['Can an LLM replace the labelers?', 'It reproduces majority labels, not the spread of disagreement', 'LLMs on NLI, GoEmotions and EmoBank, 2025 and 2026'],
            ],
            claimIds: ['llm_evaluation-74', 'llm_evaluation-111', 'llm_evaluation-124', 'llm_evaluation-127', 'llm_evaluation-128'],
        },
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Rank annotations by how far several models agree with the human label. What share of the errors sat in the lowest-agreement 6.5 percent?',
                min: 0,
                max: 100,
                low: 80,
                high: 80,
                unit: '%',
                claimId: 'llm_evaluation-127',
                reveal: 'About 80 percent of the errors.',
            },
        ],
    },
    findings: [
        {
            heading: 'When the criteria get written',
            text: 'When do you actually know what your criteria are? Evaluation criteria shift while people grade outputs, because grading outputs is how people work out the criteria. That was seen in users of EvalGen in 2024, and in another 2024 study where criteria drifted between the a priori and a posteriori stages for experts, lay users and LLMs. Our review names no model generation for either study.',
            claimId: 'llm_evaluation-74',
            check: { statement: 'Evaluation criteria stay fixed once people start to grade outputs.', verdict: 'False' },
            badge: 'Criteria drift while people grade',
            withMyth: true,
        },
        {
            heading: 'What one score leaves out',
            text: 'Do your criteria end in one number? An aggregate score hides why a model fails. Charting failure sources across 35 datasets and 83 models, in the 2026 work ErrorMap and ErrorAtlas, found error types such as omitted details and misread questions that task scores do not show. A 2026 code-error taxonomy, on models with and without thinking modes, showed failure severity shifting where pass@k stayed level.',
            claimId: 'llm_evaluation-111',
            check: { statement: 'A task score shows which types of error a model makes.', verdict: 'False' },
            badge: 'Error types behind one score',
        },
        {
            heading: 'Why people disagree on a label',
            text: 'What about the labels themselves? When people who label LLM outputs disagree, most of that disagreement comes from an underspecified task or from response style, not from random noise. A 2024 study sorted diverging preferences into a taxonomy of ten categories. A 2025 study repeated RLHF annotation under different task formats and annotators. Both studies looked at the people who label, and our review names no model generation for them.',
            claimId: 'llm_evaluation-124',
            check: { statement: 'Most disagreement between people who label LLM outputs is random noise.', verdict: 'False' },
            badge: 'Where labeler disagreement comes from',
        },
        {
            heading: 'Finding the wrong labels',
            text: 'So how do you find the labels that are wrong? Disagreement among several models with a human label is a cheap way to find annotation errors. The lowest-agreement 6.5 percent of annotations held about 80 percent of the errors. The evidence comes from four local 2026 LLMs on 4,550 clinical annotations, and from other 2026 work in which adjudicators often sided with GPT-5 Mini and Gemini 2.5 Flash over the original benchmark labels.',
            claimId: 'llm_evaluation-127',
            check: { statement: 'Where models disagree with a human label, annotation errors cluster.', verdict: 'True' },
            badge: 'Model disagreement flags label errors',
        },
        {
            heading: 'An LLM in place of the labelers',
            text: 'Can an LLM annotator take the place of a panel of people? LLM annotators reproduce majority labels but not the spread of human disagreement. That held for pooled 2026 LLMs on natural language inference, and for four zero-shot LLMs over 640,000 responses on GoEmotions and EmoBank, also in 2026. The claim also rests on a 2025 study of reasoning settings across 60 setups.',
            claimId: 'llm_evaluation-128',
            check: { statement: 'An LLM annotator reproduces how much people disagree on a label.', verdict: 'False' },
            badge: 'Majority labels, not the spread',
        },
    ],
    myth: {
        claimId: 'llm_evaluation-97',
        heading: 'The myth of the finished rubric',
        text: 'The belief goes like this: you can fix the evaluation criteria completely before you read any model output. Write the rubric first, and the grading only applies it. We searched the research for this belief and found it contradicted. Evaluation tooling is documented as assuming criteria that do not depend on the outputs observed, yet users and experts revised their criteria as they graded.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team will evaluate a support bot. The plan is to lock a rubric this week, have an LLM label 500 outputs against it, and report one score. What do you do?',
        hook: true,
        options: [
            {
                text: 'Lock the rubric before anyone reads an output.',
                claimId: 'llm_evaluation-74',
                feedback: 'The finding "When the criteria get written" rules this out.',
            },
            {
                text: 'Report the one score. It shows why the bot fails.',
                claimId: 'llm_evaluation-111',
                feedback: 'The finding "What one score leaves out" rules this out.',
            },
            {
                text: 'Average away any disagreement between labelers as random noise.',
                claimId: 'llm_evaluation-124',
                feedback: 'The finding "Why people disagree on a label" rules this out.',
            },
            {
                text: 'Take the reference labels as correct, and check none of them.',
                claimId: 'llm_evaluation-127',
                feedback: 'The finding "Finding the wrong labels" rules this out.',
            },
            {
                text: 'Let the LLM labels stand in for the spread of human views.',
                claimId: 'llm_evaluation-128',
                feedback: 'The finding "An LLM in place of the labelers" rules this out.',
            },
            {
                text: 'Grade a sample of outputs before you lock the rubric, and check the labels that models disagree with.',
                feedback: 'Criteria form while people grade, and model disagreement points to the labels most likely to be wrong.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover where the items of an eval set come from.',
        seeLessonId: 'where-the-items-come-from',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.whereTheItemsComeFrom = {
    id: 'where-the-items-come-from',
    area: 'llm_evaluation',
    title: 'Where the items come from',
    claimIds: ['llm_evaluation-75', 'llm_evaluation-76', 'llm_evaluation-77', 'llm_evaluation-73', 'llm_evaluation-41', 'llm_evaluation-95'],
    headings: {
        idea: 'Filling the test set',
        show: 'What each source of items did',
        apply: 'Choosing where items come from',
        close: 'Boss Fight',
    },
    idea: 'An eval set is only as good as its items, and items take work to collect. You can pull them from real user prompts, take a public prompt set, ask an LLM to write them, or cut a big benchmark down to a subset. Some of those routes cost far less work than others, so which ones can you trust? The research in this lesson runs from 2024 leaderboard models to 2026 studies of benchmark subsets.',
    show: {
        illustrative: false,
        alt: 'An eval set curated from real user prompts and stratified across domains separated models better and tracked human rankings more closely than generic prompt sets in 2024. A benchmark generated by an LLM favored the model that generated it in 2024 and 2025 studies. LLM-generated items were usually valid but easier than human-written ones in 2024 and 2025. About a hundred well-chosen items estimated a large benchmark score for models like those used to choose them, from 2024 to 2026. A random subset plus a regression beat most careful selection methods in 2025, and every method failed on a new, stronger model.',
        graphic: {
            kind: 'table',
            columns: ['Source of items', 'Result', 'Studies and year'],
            rows: [
                ['Real user prompts, stratified across domains', 'Separated models better and tracked human rankings more closely than generic sets', 'Arena-Hard-Auto and a 1,573-item set, 2024'],
                ['A benchmark that an LLM generated', 'Favors the model that generated it', 'Translation, Chatbot Arena and self-generated sets, 2024 and 2025'],
                ['LLM-generated items against human-written ones', 'Usually valid but easier, and better at ranking on simple tasks', 'CondaQA, DROP, intent and entity tasks, 2024 and 2025'],
                ['About a hundred well-chosen items', 'Estimate a large benchmark score for models like those that chose them', 'MMLU subsets, 2024 and 2026'],
                ['A random subset plus a regression', 'Beat most careful selection methods, and every method failed on a stronger new model', '11 methods on 19 benchmarks, 2025'],
            ],
            claimIds: ['llm_evaluation-75', 'llm_evaluation-76', 'llm_evaluation-77', 'llm_evaluation-73', 'llm_evaluation-41'],
        },
    },
    findings: [
        {
            heading: 'Real prompts or a generic set',
            text: 'Where should the items come from first? An eval set curated from real user prompts and stratified across domains separates models better, and tracks human rankings more closely, than generic prompt sets. In 2024, Arena-Hard-Auto reached 98.6 percent correlation with human rankings and three times the separation of MT-Bench. In other 2024 work, a stratified set of 1,573 items beat Arena-Hard by 9 points of agreement. Our review gives the year of these results and names no model generation.',
            claimId: 'llm_evaluation-75',
            check: { statement: 'A generic prompt set separates models as well as a set built from real user prompts.', verdict: 'False' },
            badge: 'Real user prompts, stratified by domain',
        },
        {
            heading: 'A set written by a model',
            text: 'Can a model write the items for you? A benchmark generated by an LLM favors the model that generated it. In a 2025 study, self-bias made each model rank itself first on translation and Chatbot Arena tasks. Other 2025 work found that self-generated benchmarks inflated scores through domain, style and wrong labels. In 2024, smaller LLMs favored their own data and larger ones did not.',
            claimId: 'llm_evaluation-76',
            check: { statement: 'An LLM-generated benchmark favors the model that wrote it.', verdict: 'True' },
            badge: 'The generator ranks itself first',
            withMyth: true,
        },
        {
            heading: 'How hard generated items are',
            text: 'Set the self-bias aside for a moment. Are generated items as good as human-written ones? LLM-generated eval items are usually valid but easier than human-written ones, as variants of CondaQA and DROP showed in 2025. They track method rankings on simple tasks better than on complex ones: in 2024, intent classification held and named entity recognition did not. In 2025, synthetic test collections for retrieval biased absolute scores more than relative comparisons.',
            claimId: 'llm_evaluation-77',
            check: { statement: 'LLM-generated eval items run easier than human-written ones.', verdict: 'True' },
            badge: 'Valid, but easier',
        },
        {
            heading: 'How few items can stand in',
            text: 'Do you need the whole benchmark at all? About a hundred well-chosen items can estimate a large benchmark\'s score for models like those used to choose them. 100 curated MMLU items reproduced the results of 14,000 items for 2024 leaderboard models. A 2026 study cut MMLU by 89 percent with a random subset, with at most 2.62 points of drift.',
            claimId: 'llm_evaluation-73',
            aside: {
                heading: 'Models like the ones that chose them',
                text: 'The limit sits in the claim itself. In other work, 100 reference instances worked for models up to GPT-4 of January 2024 and failed out of distribution. The next finding says what that means for a new model.',
            },
            check: { statement: 'A hundred well-chosen items can estimate any model\'s score on a large benchmark.', verdict: 'False' },
            badge: 'A hundred items for a benchmark',
        },
        {
            heading: 'Random or careful selection',
            text: 'So how do you pick the subset? Predicting a full benchmark score from a random subset plus a regression beats most careful subset-selection methods, across 11 methods and 19 benchmarks in 2025. For OpenAI models up to January 2024, random reference instances did as well as advanced selection. Every method also fails on a new model that is stronger than the models it has seen.',
            claimId: 'llm_evaluation-41',
            check: { statement: 'A careful subset-selection method keeps working on a new, stronger model.', verdict: 'False' },
            badge: 'A random subset plus a regression',
        },
    ],
    myth: {
        claimId: 'llm_evaluation-95',
        heading: 'The myth of the neutral generated set',
        text: 'The belief goes like this: a benchmark generated by an LLM is a neutral substitute for a human-curated one. It costs less, and nothing else changes. We searched the research for this belief and found it contradicted. LLM-generated benchmarks are documented as a cheap and growing alternative, and they favor their generator and run easier than human-written sets.',
    },
    detective: {
        heading: 'Detective case',
        case: 'Your team swapped its human-written eval set for 2,000 items that Model A generated. Model A jumped from third place to first, and every model scored higher than before. Find the cause.',
        illustrative: true,
        clues: [
            { label: 'The old results', text: 'On the human-written set, Model A placed third of four models.' },
            { label: 'The judge', text: 'The same judge, at the same version, graded both sets.' },
            { label: 'The models', text: 'No model under test changed its version between the two runs.' },
            { label: 'The self-bias study', claimId: 'llm_evaluation-76', text: 'A benchmark generated by an LLM favors the model that generated it.' },
            { label: 'The difficulty study', claimId: 'llm_evaluation-77', text: 'LLM-generated eval items are usually valid but easier than human-written ones.' },
        ],
        suspects: ['A new version of Model A', 'A change in the judge', 'The items that Model A wrote'],
        culprit: 2,
        solution: 'The items that Model A wrote. The models and the judge did not change, and a generated set favors its generator and runs easier than a human-written one.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'You need an eval set for a new assistant by Friday, and the team proposes a few shortcuts. What do you do?',
        hook: true,
        options: [
            {
                text: 'Have the model under test write the items. A generated set is neutral.',
                claimId: 'llm_evaluation-76',
                feedback: 'The finding "A set written by a model" rules this out.',
            },
            {
                text: 'Have another model write the items, and compare absolute scores with the old human-written set.',
                claimId: 'llm_evaluation-77',
                feedback: 'The finding "How hard generated items are" rules this out.',
            },
            {
                text: 'Use a generic public prompt set in place of your users\' prompts.',
                claimId: 'llm_evaluation-75',
                feedback: 'The finding "Real prompts or a generic set" rules this out.',
            },
            {
                text: 'Run the full benchmark every time, since no small subset can stand in for it.',
                claimId: 'llm_evaluation-73',
                feedback: 'The finding "How few items can stand in" rules this out.',
            },
            {
                text: 'Pick a subset with a careful selection method, and trust it on next year\'s stronger model.',
                claimId: 'llm_evaluation-41',
                feedback: 'The finding "Random or careful selection" rules this out.',
            },
            {
                text: 'Build the set from real user prompts, stratified across your domains, and keep model-written items out of any comparison that includes their author.',
                feedback: 'Real prompts separated models best, and a generated set favored the model that wrote it.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how many items a set needs, or how sure a score on them is.',
        seeLessonId: 'how-many-items-and-how-sure',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.howManyItemsAndHowSure = {
    id: 'how-many-items-and-how-sure',
    area: 'llm_evaluation',
    title: 'How many items, and how sure',
    claimIds: ['llm_evaluation-112', 'llm_evaluation-33', 'llm_evaluation-55', 'llm_evaluation-72'],
    headings: {
        idea: 'Small set, big conclusions',
        show: 'What each finding said about a small eval',
        apply: 'Sizing the eval set',
        close: 'Boss Fight',
    },
    idea: 'You changed a prompt, ran it on a few dozen test items, and it won. Or you ran a handful of models on a small prompt set and got a neat ranked table. How much of that result would survive a bigger set? This lesson looks at what a small eval can and cannot tell you, with studies from 2024 to 2026.',
    show: {
        illustrative: false,
        alt: 'A prompt change that won on a small validation sample lost at full scale in two 2026 studies. Error bars from the central limit theorem were usually too narrow on evals of fewer than a few hundred items, in 2025 and 2026 studies. Under a cluster bootstrap of an eight-model table of open models in 2026, only the bottom held, and the top two kept their rank in 68 percent of replicates. A judge with modest human correlation ranked models with high confidence on a large enough set, in a 2024 simulation.',
        graphic: {
            kind: 'table',
            columns: ['Question', 'Finding', 'Studies and year'],
            rows: [
                ['Does a win on a small sample hold?', 'It can lose at full scale, so test every prompt edit on the whole suite', 'A few-shot revision and Qwen 2.5 7B, 2026'],
                ['Is a CLT error bar on a small eval right?', 'Usually too narrow under a few hundred items', 'A position paper, 2025, and a Monte Carlo study, 2026'],
                ['Does a ranked table from a small set hold?', 'Only the bottom held, and the top two kept their rank in 68 percent of replicates', 'Eight open models, 2026'],
                ['Can more items make up for a weaker judge?', 'Yes, on a large enough set', 'A simulation validated on RoSE, 2024'],
            ],
            claimIds: ['llm_evaluation-112', 'llm_evaluation-33', 'llm_evaluation-55', 'llm_evaluation-72'],
        },
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Under a cluster bootstrap of an eight-model table, in what share of replicates did the top two models keep their rank?',
                min: 0,
                max: 100,
                low: 68,
                high: 68,
                unit: '%',
                claimId: 'llm_evaluation-55',
                reveal: 'In 68 percent of the replicates.',
            },
        ],
    },
    findings: [
        {
            heading: 'A win on a small sample',
            text: 'What does a win on a small sample tell you? A prompt change that wins on a small validation sample can lose at full scale, so every prompt edit is a regression risk to test against the whole task suite. In 2026, a few-shot revision that looked better on a small sample cut full-scale F1 from 0.948 to 0.914. In another 2026 study, generic prompt additions dropped Qwen 2.5 7B from 26 to 9 of 30 cases on a retrieval task.',
            claimId: 'llm_evaluation-112',
            check: { statement: 'A prompt edit that wins on a small sample also wins on the full suite.', verdict: 'False' },
            badge: 'Small-sample wins that lose at scale',
        },
        {
            heading: 'Error bars on a small eval',
            text: 'Can an error bar rescue a small sample? Error bars from the central limit theorem, on an eval of fewer than a few hundred items, are usually too narrow. A 2025 position paper showed this with simulations. A 2026 Monte Carlo study of evals under 100 items found the same, and it also warns against bootstrap intervals. Our review names no model generation for either study.',
            claimId: 'llm_evaluation-33',
            check: { statement: 'On an eval of 50 items, a CLT error bar is usually too narrow.', verdict: 'True' },
            badge: 'CLT error bars run too narrow',
        },
        {
            heading: 'How firm a ranked table is',
            text: 'What about a ranked table of models? A ranked table from a small prompt set is less certain than it looks. Under a cluster bootstrap of an eight-model table of open models in 2026, only the bottom of the table held, and the top two kept their rank in 68 percent of replicates. In a 2025 study, nominal differences among the top anatomy models did not survive multiplicity control.',
            claimId: 'llm_evaluation-55',
            check: { statement: 'On a small prompt set, the top of a ranked table is the part that holds.', verdict: 'False' },
            badge: 'Only the bottom of the table held',
        },
        {
            heading: 'Buying confidence with items',
            text: 'So does a bigger set help? A judge with only modest human correlation can still rank models with high confidence on a large enough eval set, so lost correlation can be bought back with more items. That comes from a Monte Carlo simulation, validated on RoSE summarization with GPT-era evaluators from 2024. The eval sets in that work held hundreds of items.',
            claimId: 'llm_evaluation-72',
            check: { statement: 'A judge with modest human correlation can never rank models with confidence.', verdict: 'False' },
            badge: 'More items for a weaker judge',
        },
    ],
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your new prompt beat the old one on a small test sample, and a small prompt set ranks your three candidate models. Your manager wants to ship the prompt and announce the top model today. What do you do?',
        hook: true,
        options: [
            {
                text: 'Ship the prompt. It won on the sample.',
                claimId: 'llm_evaluation-112',
                feedback: 'The finding "A win on a small sample" rules this out.',
            },
            {
                text: 'Put a CLT error bar on the small eval and call the result settled.',
                claimId: 'llm_evaluation-33',
                feedback: 'The finding "Error bars on a small eval" rules this out.',
            },
            {
                text: 'Announce the top model. The order at the top of the table is clear.',
                claimId: 'llm_evaluation-55',
                feedback: 'The finding "How firm a ranked table is" rules this out.',
            },
            {
                text: 'Give up on the model judge, because a modest human correlation can never rank models with confidence.',
                claimId: 'llm_evaluation-72',
                feedback: 'The finding "Buying confidence with items" rules this out.',
            },
            {
                text: 'Run the new prompt against the whole task suite, and grow the eval set before you announce a ranking.',
                feedback: 'A small sample hid a regression and overstated a ranking, and more items bought back confidence.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson closes Building Eval Sets and does not cover where the items come from.',
        seeLessonId: 'where-the-items-come-from',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz752Lessons = [exports.criteriaAndReferenceLabels, exports.whereTheItemsComeFrom, exports.howManyItemsAndHowSure];
// ---- End of QUIZ-752. ----
