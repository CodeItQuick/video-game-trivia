"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz752Lessons = exports.quiz751Lessons = exports.howTeamsEvaluateToday = exports.arenaLeaderboards = exports.errorsInTheAnswerKey = exports.quiz750Lessons = exports.quiz749Lessons = exports.quiz748Lessons = exports.quiz747Lessons = exports.quiz746Lessons = exports.quiz745Lessons = void 0;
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
exports.errorsInTheAnswerKey = {
    id: 'errors-in-the-answer-key',
    area: 'llm_evaluation',
    title: 'Errors in the answer key',
    claimIds: ['llm_evaluation-101', 'llm_evaluation-102', 'llm_evaluation-104', 'llm_evaluation-103'],
    headings: {
        idea: 'Who grades the grader?',
        show: 'What each audit of the key found',
        apply: 'Checking the key before the gap',
        close: 'Boss fight',
    },
    idea: 'A benchmark score counts how often a model matches the answer key. So what happens when the key itself is wrong? Nobody likes to grade a test and then find a typo in the answers. This lesson looks at errors in the ground-truth labels of popular benchmarks, and at what fixing them does to a score. The research runs from a 2021 audit of common test sets to 2026 audits of models such as Gemma 4 and Qwen3.',
    show: {
        illustrative: false,
        alt: 'An estimated 6.49 percent of MMLU questions are wrong, and 57 percent of its Virology subset, with audits from 2021 to 2026 in agreement. Corrected FOLIO labels raised Gemma 4, Qwen3 and GPT-4o-mini by 11 to 23 points in 2026, and a 2026 code benchmark audit doubled the best-to-worst spread. Label noise moved ChatGPT\'s estimated commonsense performance by more than 4 percent in 2024, and consensus-only labels overstated Gemma 3 and Qwen 2.5 VL on high-disagreement items in 2025. Platinum revisions of 15 popular benchmarks showed 2025 frontier models still failing simple tasks.',
        graphic: {
            kind: 'table',
            columns: ['Audit of the key', 'Result', 'Models and year'],
            rows: [
                ['Wrong ground-truth labels in popular benchmarks', 'An estimated 6.49 percent of MMLU, and 57 percent of its Virology subset', 'MMLU-Redux, 2024, and audits from 2021 to 2026'],
                ['Corrected labels', 'Scores and the gaps between models changed', 'Gemma 4, Qwen3 and GPT-4o-mini on FOLIO, 2026, and frontier models on MedCalc-Bench, 2025'],
                ['Noisy labels, and labels where people disagree', 'Estimates moved, and consensus-only labels overstated the models', 'ChatGPT, 2024, and Gemma 3 and Qwen 2.5 VL, 2025'],
                ['A cleaned version of a saturated benchmark', 'Models still failed simple tasks', 'Platinum revisions of 15 benchmarks, 2025 frontier models'],
            ],
            claimIds: ['llm_evaluation-101', 'llm_evaluation-102', 'llm_evaluation-104', 'llm_evaluation-103'],
        },
    },
    findings: [
        {
            heading: 'How wrong a popular key can be',
            text: 'How many errors can a popular benchmark carry? Popular benchmarks carry many ground-truth errors: an estimated 6.49 percent of MMLU questions are wrong, and 57 percent of its Virology subset. The evidence includes MMLU-Redux, in 2024. Other audits agree, with at least 3.3 percent across 10 common test sets in 2021, and about 37 percent of BIRD and 27 percent of Spider in 2026.',
            claimId: 'llm_evaluation-101',
            aside: {
                heading: 'Many models, one audit',
                text: 'An item response theory audit of seven benchmarks with 114 models, in 2026, is also part of this evidence.',
            },
            check: { statement: 'The answer keys of popular benchmarks have almost no errors.', verdict: 'False' },
            badge: 'Wrong labels in popular benchmarks',
        },
        {
            heading: 'What a fix does to the score',
            text: 'Does fixing the key change anything? Correcting a benchmark\'s label errors changes the measured scores and the gaps between models. In 2026, corrected FOLIO labels raised Gemma 4, Qwen3 and GPT-4o-mini by 11 to 23 points. In 2025, the original MedCalc-Bench labels understated frontier accuracy by 16 to 23 points. A 2026 audit of a code benchmark changed 9 percent of its labels and doubled the best-to-worst spread.',
            claimId: 'llm_evaluation-102',
            aside: { heading: 'Mistakes that were not mistakes', text: 'In 2024, many apparent LLM mistakes on TRUE and SummEval were label errors.' },
            check: { statement: 'Fixing the label errors of a benchmark can change the gap between two models.', verdict: 'True' },
            badge: 'Corrected labels, new scores',
        },
        {
            heading: 'When the people disagree',
            text: 'What about items where the human raters disagree? Noise and disagreement in human labels move benchmark estimates, and consensus-only labels overstate models where people disagree. In 2024, label noise moved ChatGPT\'s estimated commonsense performance by more than 4 percent. In 2025, the overstatement showed for Gemma 3 and Qwen 2.5 VL on content moderation items with high disagreement.',
            claimId: 'llm_evaluation-104',
            check: { statement: 'Labels that keep only the consensus give a fair estimate where people disagree.', verdict: 'False' },
            badge: 'Label noise and disagreement',
        },
        {
            heading: 'A benchmark that looks solved',
            text: 'And what about a benchmark that the top models nearly ace? A benchmark that looks saturated can hide unreliable behavior that a cleaned version exposes. Platinum revisions of 15 popular benchmarks showed 2025 frontier models still failing simple tasks, such as elementary math word problems.',
            claimId: 'llm_evaluation-103',
            check: { statement: 'A benchmark that top models nearly ace has nothing left to show.', verdict: 'False' },
            badge: 'Cleaned versions of saturated benchmarks',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'What share of MMLU questions is estimated to be wrong?',
                min: 0,
                max: 20,
                low: 6.49,
                high: 6.49,
                unit: '%',
                claimId: 'llm_evaluation-101',
                reveal: 'An estimated 6.49 percent.',
            },
            {
                question: 'And what share of the MMLU Virology subset?',
                min: 0,
                max: 100,
                low: 57,
                high: 57,
                unit: '%',
                claimId: 'llm_evaluation-101',
                reveal: 'An estimated 57 percent.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team must pick one of two models, and one of them leads by 2 points on a popular public benchmark. What do you do?',
        hook: true,
        options: [
            {
                text: 'Take the leader. The answer key of a popular benchmark is right.',
                claimId: 'llm_evaluation-101',
                feedback: 'The finding "How wrong a popular key can be" rules this out.',
            },
            {
                text: 'Take the leader. A fix to a few wrong labels cannot change the gap.',
                claimId: 'llm_evaluation-102',
                feedback: 'The finding "What a fix does to the score" rules this out.',
            },
            {
                text: 'Score only the items where all raters agreed, so that the noise goes away.',
                claimId: 'llm_evaluation-104',
                feedback: 'The finding "When the people disagree" rules this out.',
            },
            {
                text: 'Take either one. Both score near the top, so both are reliable on this kind of task.',
                claimId: 'llm_evaluation-103',
                feedback: 'The finding "A benchmark that looks solved" rules this out.',
            },
            {
                text: 'Check a sample of the answer key on the items that your task needs, and then compare the two models.',
                feedback: 'Errors in the key can move both scores and the gap, so the key comes first.',
            },
        ],
    },
    bossFight: { notCovered: 'This lesson does not cover test items that leaked into the training data of a model.' },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.arenaLeaderboards = {
    id: 'arena-leaderboards',
    area: 'llm_evaluation',
    title: 'Arena leaderboards',
    claimIds: ['llm_evaluation-61', 'llm_evaluation-59', 'llm_evaluation-58', 'llm_evaluation-60', 'llm_evaluation-62', 'llm_evaluation-94'],
    headings: {
        idea: 'The crowd picks a winner',
        show: 'What each arena study found',
        apply: 'Reading an arena rank',
        close: 'Boss fight',
    },
    idea: 'An arena leaderboard ranks models by votes: two answers side by side, and a person picks the better one. A big pile of votes sounds like a solid result, and the top spot makes a fine headline. So how much can you read into it? This lesson looks at whether crowd votes agree with experts, how easily the ranking moves, and what one averaged rank hides. The research covers Chatbot Arena and similar leaderboards from 2023 to 2026.',
    show: {
        illustrative: false,
        alt: 'Crowdsourced arena votes agreed well with expert raters, over 240,000 votes on 2024 models. Dropping 0.003 percent of human preferences changed the top model on Chatbot Arena in 2025. 10 percent of poor-quality votes moved a model up to 5 places on Chatbot Arena-style data in 2024. Undisclosed private testing and selective disclosure biased Chatbot Arena scores toward a few providers in a 2025 audit. Rankings changed across prompt slices in 2025 and 2026.',
        graphic: {
            kind: 'table',
            columns: ['Question', 'Result', 'Data and year'],
            rows: [
                ['Do crowd votes agree with experts?', 'They agree well on the same comparisons', 'Over 240,000 votes on 2024 models'],
                ['How much data changes the winner?', 'Dropping 0.003 percent of preferences changed the top model', 'Chatbot Arena, 2025'],
                ['Can bad votes move a model?', '10 percent of poor-quality votes moved a model up to 5 places', 'Chatbot Arena-style data, 2024'],
                ['Do all providers enter on the same terms?', 'Private testing and selective disclosure biased the scores toward a few providers', 'One large audit, 2025'],
                ['Is the top model best for every prompt?', 'Rankings changed across prompt slices', 'Chatbot Arena data, 2025, and LMArena slices, 2026'],
            ],
            claimIds: ['llm_evaluation-61', 'llm_evaluation-59', 'llm_evaluation-58', 'llm_evaluation-60', 'llm_evaluation-62'],
        },
    },
    findings: [
        {
            heading: 'Do the crowd and the experts agree?',
            text: 'Can a crowd of strangers judge models at all? Crowdsourced arena votes agree well with expert raters on the same comparisons. The evidence includes over 240,000 votes on 2024 models. On 2023 models, crowd and expert preferences agreed at the level of inter-human agreement.',
            claimId: 'llm_evaluation-61',
            check: { statement: 'Crowdsourced arena votes agree well with expert raters on the same comparisons.', verdict: 'True' },
            badge: 'Crowd votes against expert raters',
        },
        {
            heading: 'How little it takes to change the winner',
            text: 'How much data does it take to change the winner? Arena-style Bradley-Terry rankings are fragile at the top. On Chatbot Arena and its derivatives in 2025, dropping 0.003 percent of human preferences changed the top model. In 2026, perturbations of under 1 percent changed the top model across seven pairwise datasets. Expert-labeled MT-bench rankings were more robust.',
            claimId: 'llm_evaluation-59',
            check: { statement: 'An arena ranking keeps its top model when a tiny share of the votes is dropped.', verdict: 'False' },
            badge: 'Fragile at the top',
        },
        {
            heading: 'What bad votes can do',
            text: 'What if some of the voters are careless, or rigged? A small share of bad votes can move an open preference leaderboard. On Chatbot Arena-style data in 2024, 10 percent of poor-quality votes moved a model up to 5 places. In 2025, about a thousand targeted votes changed rankings in an offline Arena, and hundreds of rigged votes among 1.7 million historical votes raised a target model.',
            claimId: 'llm_evaluation-58',
            check: { statement: 'A small share of bad votes can move a model on an open leaderboard.', verdict: 'True' },
            badge: 'Bad and rigged votes',
            withMyth: true,
        },
        {
            heading: 'Who tests before the scores go public',
            text: 'Does every provider enter the arena on the same terms? Undisclosed private testing and selective disclosure biased Chatbot Arena scores toward a few providers. One large 2025 audit found that one provider tested 27 private variants before the Llama 4 release. In the same audit, extra arena data gave up to 112 percent relative gains on the arena distribution.',
            claimId: 'llm_evaluation-60',
            check: { statement: 'Every provider on Chatbot Arena entered on the same terms.', verdict: 'False' },
            badge: 'Private testing and selective disclosure',
        },
        {
            heading: 'The best model for your prompts',
            text: 'So is the top model the best model for you? Model rankings change across prompt slices, so one averaged leaderboard hides which model is best for a kind of prompt. Prompt-level leaderboards from Chatbot Arena data showed this in 2025, and LMArena slices showed it in 2026.',
            claimId: 'llm_evaluation-62',
            check: { statement: 'The top model on an averaged leaderboard is the best model for every kind of prompt.', verdict: 'False' },
            badge: 'Rankings across prompt slices',
        },
    ],
    myth: {
        claimId: 'llm_evaluation-94',
        heading: 'The myth of the fair crowd',
        text: 'The belief goes like this: a crowdsourced arena leaderboard is a fair measure, and bad votes cannot move it. We searched the research for this belief and found it contradicted. Three 2025 papers describe Chatbot Arena as widely trusted as fair and accurate. Then each one moves the rankings with small shares of bad or rigged votes.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'What share of human preferences, dropped from Chatbot Arena, changed the top model?',
                min: 0,
                max: 1,
                low: 0.003,
                high: 0.003,
                unit: '%',
                claimId: 'llm_evaluation-59',
                reveal: 'Only 0.003 percent, on Chatbot Arena in 2025.',
            },
            {
                question: 'With 10 percent of poor-quality votes, how many places could a model move on an arena-style leaderboard?',
                min: 0,
                max: 20,
                low: 5,
                high: 5,
                unit: ' places',
                claimId: 'llm_evaluation-58',
                reveal: 'Up to 5 places, on Chatbot Arena-style data in 2024.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team must pick a chat model for a support bot, and a teammate wants the model at the top of a public arena leaderboard. What do you do?',
        hook: true,
        options: [
            {
                text: 'Ignore the arena. Votes from a crowd say nothing that experts would agree with.',
                claimId: 'llm_evaluation-61',
                feedback: 'The finding "Do the crowd and the experts agree?" rules this out.',
            },
            {
                text: 'Take the top model. A ranking built on that many votes cannot flip on a tiny share of them.',
                claimId: 'llm_evaluation-59',
                feedback: 'The finding "How little it takes to change the winner" rules this out.',
            },
            {
                text: 'Take the top model. Bad or rigged votes cannot move an open leaderboard.',
                claimId: 'llm_evaluation-58',
                feedback: 'The finding "What bad votes can do" rules this out.',
            },
            {
                text: 'Take the top model. Every provider enters the arena on the same terms.',
                claimId: 'llm_evaluation-60',
                feedback: 'The finding "Who tests before the scores go public" rules this out.',
            },
            {
                text: 'Take the top model. The best model overall is the best for support prompts too.',
                claimId: 'llm_evaluation-62',
                feedback: 'The finding "The best model for your prompts" rules this out.',
            },
            {
                text: 'Use the leaderboard as a shortlist, and compare the top few models on your own support prompts.',
                feedback: 'The top spot can move on small changes, and an averaged rank hides the best model for your prompts.',
            },
        ],
    },
    bossFight: { notCovered: 'This lesson does not cover a leaderboard where an LLM judge votes in place of people.' },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.howTeamsEvaluateToday = {
    id: 'how-teams-evaluate-today',
    area: 'llm_evaluation',
    title: 'How teams evaluate today',
    claimIds: ['llm_evaluation-38', 'llm_evaluation-39', 'llm_evaluation-123', 'llm_evaluation-109', 'llm_evaluation-40'],
    headings: {
        idea: 'What teams actually do',
        show: 'What each audit of practice found',
        apply: 'Measuring your own process',
        close: 'Boss fight',
    },
    idea: 'Most advice on evaluation describes what a team ought to do. This lesson asks a plainer question: what do teams and researchers actually do? If your process looks like everyone else\'s, is that good news? The research here audits practice, from interviews with the people who build LLM products to reviews of published studies. It runs from 2020 to 2026.',
    show: {
        illustrative: false,
        alt: 'Teams that build LLM products evaluate largely by informal reading of outputs, from interviews in 2023 and 2026. Tests in open-source LLM agent applications are mostly narrow unit tests with heavy mocking, from a 2026 study. Locking the test set was not reported for 99.8 percent of 440 tasks in 2026. Fewer than 8 percent of NLG papers that used an LLM judge checked it against human judgment, 2020 to 2025. 5 percent of 519 health care LLM evaluations used real patient data, 2022 to 2024.',
        graphic: {
            kind: 'table',
            columns: ['Practice', 'What the audit found', 'Source and year'],
            rows: [
                ['Evaluating a product', 'Largely informal reading of outputs, and results that are hard to turn into changes', 'Practitioner interviews, 2023 and 2026'],
                ['Testing an agent application', 'Mostly narrow unit tests with heavy mocking and shallow assertions', '2,572 test methods and 10 interviews, 2026'],
                ['Locking the test set before tuning', 'Not reported for 99.8 percent of 440 tasks', '229 studies, 2026, and 159 medical studies, 2025'],
                ['Validating an LLM judge', 'Fewer than 8 percent of papers checked it against human judgment', '3,334 NLG papers, 2020 to 2025'],
                ['Using real deployment data', '5 percent used real patient data, and 95.4 percent measured accuracy alone', '519 health care evaluations, 2022 to 2024'],
            ],
            claimIds: ['llm_evaluation-38', 'llm_evaluation-39', 'llm_evaluation-123', 'llm_evaluation-109', 'llm_evaluation-40'],
        },
    },
    findings: [
        {
            heading: 'Reading the outputs by hand',
            text: 'How does a team that ships an LLM product check its output? Teams that build LLM products evaluate largely by informal reading of outputs, and they struggle to turn evaluation results into concrete changes. That comes from 19 practitioner interviews in 2026. Formative interviews in 2023 found developers spending large effort on reading outputs by hand.',
            claimId: 'llm_evaluation-38',
            check: { statement: 'Most teams that build LLM products evaluate with a structured, automated process.', verdict: 'False' },
            badge: 'Reading outputs by hand',
        },
        {
            heading: 'What the tests check',
            text: 'What about the automated tests? Tests in open-source LLM agent applications are mostly narrow unit tests with heavy mocking and shallow assertions. A 2026 study examined 2,572 test methods from 240 modules, and it added 10 practitioner interviews.',
            claimId: 'llm_evaluation-39',
            check: { statement: 'Tests in open-source LLM agent applications rely on heavy mocking.', verdict: 'True' },
            badge: 'Tests in agent applications',
        },
        {
            heading: 'Locking the test set',
            text: 'Is the test set kept apart from the prompt tuning? Teams rarely lock the test set before they tune prompts, which lets the test data leak into the setup. In a 2026 review of 229 studies, locking was not reported for 99.8 percent of 440 tasks. A 2025 review of 159 medical studies found that test-data independence was reported in 13.2 percent.',
            claimId: 'llm_evaluation-123',
            check: { statement: 'Most studies report that they locked the test set before they tuned prompts.', verdict: 'False' },
            badge: 'Locking the test set',
        },
        {
            heading: 'Checking the judge',
            text: 'When a model grades the output, does anyone check the grader? Published work rarely validates its LLM judges. Across 3,334 NLG papers from four major NLP conferences, from 2020 to 2025, fewer than 8 percent of papers that used an LLM judge checked it against human judgment. BLEU and ROUGE stayed the primary indicators.',
            claimId: 'llm_evaluation-109',
            check: { statement: 'Most papers that use an LLM judge check it against human judgment.', verdict: 'False' },
            badge: 'Validating the judge',
        },
        {
            heading: 'Real deployment data',
            text: 'Do the test items look like real use? Evaluations rarely use real deployment data. Of 519 health care LLM evaluations, 5 percent used real patient data, and 95.4 percent measured accuracy alone. Those studies were from 2022 to 2024, in the GPT-3.5 and GPT-4 era, and they cover one domain, so the figures speak for health care only.',
            claimId: 'llm_evaluation-40',
            check: { statement: 'Most of the health care LLM evaluations in the review measured accuracy alone.', verdict: 'True' },
            badge: 'Real deployment data',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Of 519 health care LLM evaluations, what percent used real patient data?',
                min: 0,
                max: 100,
                low: 5,
                high: 5,
                unit: '%',
                claimId: 'llm_evaluation-40',
                reveal: '5 percent.',
            },
            {
                question: 'And what percent of them measured accuracy alone?',
                min: 0,
                max: 100,
                low: 95.4,
                high: 95.4,
                unit: '%',
                claimId: 'llm_evaluation-40',
                reveal: '95.4 percent.',
            },
            {
                question: 'Of the NLG papers that used an LLM judge, what percent checked it against human judgment?',
                min: 0,
                max: 100,
                low: 8,
                high: 8,
                unit: '%',
                claimId: 'llm_evaluation-109',
                reveal: 'Fewer than 8 percent, in papers from 2020 to 2025.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'You join a team that ships an LLM feature, and its lead says that the team evaluates the way most teams do, so the process is fine. What do you do?',
        hook: true,
        options: [
            {
                text: 'Agree. Most teams run a structured evaluation and turn its results into changes.',
                claimId: 'llm_evaluation-38',
                feedback: 'The finding "Reading the outputs by hand" rules this out.',
            },
            {
                text: 'Agree. Most LLM applications have tests that check the model in depth.',
                claimId: 'llm_evaluation-39',
                feedback: 'The finding "What the tests check" rules this out.',
            },
            {
                text: 'Agree. Teams usually lock the test set before they tune the prompts.',
                claimId: 'llm_evaluation-123',
                feedback: 'The finding "Locking the test set" rules this out.',
            },
            {
                text: 'Agree. A team that grades with an LLM judge usually checks it against people first.',
                claimId: 'llm_evaluation-109',
                feedback: 'The finding "Checking the judge" rules this out.',
            },
            {
                text: 'Agree. Evaluations usually run on real deployment data.',
                claimId: 'llm_evaluation-40',
                feedback: 'The finding "Real deployment data" rules this out.',
            },
            {
                text: 'Ask what the evaluation uses: a locked test set, real user data, and a judge checked against people.',
                feedback: 'Common practice often skips these steps, so a typical process is no evidence of a sound one.',
            },
        ],
    },
    bossFight: { notCovered: 'This lesson does not cover how to choose the criteria and the items of your own eval set.' },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz751Lessons = [exports.errorsInTheAnswerKey, exports.arenaLeaderboards, exports.howTeamsEvaluateToday];
// ---- End of QUIZ-751. ----
// ---- QUIZ-752: lessons 22 to 24, Building Eval Sets. ----
exports.quiz752Lessons = [];
// ---- End of QUIZ-752. ----
