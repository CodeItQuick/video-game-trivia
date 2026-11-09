"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const aiWorkflowSeniorQuestions = [
    {
        setup: 'A meta-analysis pools 27 effect sizes on AI coding assistants and developer productivity. A meta-analysis combines many studies into one estimate.',
        question: 'What size of productivity effect did it find?',
        a: 'Very large',
        b: 'Negligible overall',
        c: 'Moderate, varying widely',
        e: 'Small, very consistent',
        mmr: 300,
        tags: ['Productivity & Measurement', 'Meta-Analysis'],
        explanation: 'Across 23 studies from 2019 to 2025, the pooled effect was moderate, g = 0.33, with substantial ' +
            'heterogeneity: larger in controlled experiments, smaller in open-source and enterprise settings. A separate ' +
            'review counted 187 different productivity markers across the literature. There is an effect, and it depends ' +
            'heavily on where it is measured.'
    },
    {
        setup: 'Hundreds of open-source projects adopt an AI coding agent, and researchers compare them with matched projects that did not.',
        question: 'What happened to newcomer participation?',
        a: 'Fell sharply',
        b: 'Fell slightly',
        c: 'Held steady',
        e: 'Rose sharply',
        mmr: 300,
        tags: ['Comprehension & Onboarding', 'Open Source'],
        explanation: 'A difference-in-differences study of 603 projects that adopted agents such as Cursor and Claude Code found ' +
            'no evidence of crowding out. Newcomer inflow did not decline significantly, and onboarding and retention were ' +
            'unchanged. The fear that agents absorb the starter tasks and drive beginners away did not show up in the data.'
    },
    {
        setup: 'A classifier estimates that AI writes about 29% of the new Python functions that US developers commit to GitHub.',
        question: 'How much did quarterly output rise?',
        a: 'About 29%',
        b: 'About 15%',
        c: 'About 4%',
        e: 'About 50%',
        mmr: 300,
        tags: ['Productivity & Measurement', 'Population Studies'],
        explanation: 'Across more than 30 million commits by 160,097 developers, the estimated rise in quarterly output was 3.6%. ' +
            'The share of code an AI writes is not the size of the productivity gain. Most of a developer\'s time is not ' +
            'spent typing code, so generating it touches a small part of the job.'
    },
    {
        setup: 'Before a randomized trial of early-2025 AI tools, economists and machine learning experts forecast its result.',
        question: 'How did their forecasts compare with the measurement?',
        a: 'Close to right',
        b: 'Too pessimistic',
        c: 'Wrong in direction',
        e: 'Slightly optimistic',
        mmr: 300,
        tags: ['Productivity & Measurement', 'Forecasting'],
        explanation: 'Economists predicted 39% shorter completion times and machine learning experts 38% shorter. The trial ' +
            'measured 19% longer. The developers themselves also believed they had been sped up. Expertise in AI or in ' +
            'economics did not substitute for measuring.'
    },
    {
        setup: 'A meta-analysis also pools studies of what AI coding assistance does to learning, measured by exam performance.',
        question: 'What effect on learning did it find?',
        a: 'Large positive',
        b: 'Large negative',
        c: 'Statistically null',
        e: 'Moderate positive',
        mmr: 300,
        tags: ['Learning & Skill Formation', 'Meta-Analysis'],
        explanation: 'The learning effect was g = 0.14 with a confidence interval running from -0.18 to 0.47, so it was not ' +
            'significant, while the productivity effect in the same analysis was. A randomized trial with 275 students ' +
            'showed the same split: higher exercise scores and no greater knowledge gain.'
    },
    {
        setup: 'High-school students practice mathematics with GPT-4, either through plain chat or through a tutor prompted to withhold answers.',
        question: 'Which group was hurt once access ended?',
        a: 'Both groups equally',
        b: 'Tutor group only',
        c: 'Plain chat group',
        e: 'Neither group',
        mmr: 300,
        tags: ['Learning & Skill Formation', 'Usage Patterns'],
        explanation: 'With access, grades rose 48% for the plain interface and 127% for the tutor. Once access was removed, the ' +
            'plain-chat group scored 17% lower than students who never had it, and the tutor safeguards largely removed ' +
            'that harm. The domain is mathematics, not code, and the lesson about design carries: an assistant that hands ' +
            'out answers becomes a crutch.'
    },
    {
        setup: 'A study sorts developers who used AI on two realistic change tasks by how they relied on it.',
        question: 'Which reliance pattern finished fast without comprehension?',
        a: 'Verifying each step',
        b: 'Seeking explanations',
        c: 'Following the assistant',
        e: 'Avoiding the assistant',
        mmr: 300,
        tags: ['Comprehension & Onboarding', 'Reliance'],
        explanation: 'Three patterns emerged. Self-sufficient developers understood the code deeply, developers who gated on ' +
            'understanding kept the concepts and let AI execute, and AI-steered developers finished quickly without ' +
            'meaningful comprehension. Averaging AI users against non-users hid these differences, which is how a short-term ' +
            'gain can mask a growing comprehension debt.'
    },
    {
        setup: 'You measure how often an AI assistant solves LeetCode problems, a site of graded coding interview problems, grouped by difficulty.',
        question: 'How does correctness change from easy to hard?',
        a: 'Stays roughly flat',
        b: 'Rises slightly',
        c: 'Falls by half',
        e: 'Falls slightly',
        mmr: 300,
        tags: ['Task & Setting Fit', 'Difficulty'],
        explanation: 'Across 2,033 LeetCode problems, Copilot suggestions passed at 89.3% on easy problems, 72.1% on medium and ' +
            '43.4% on hard. Real Java methods tell the same story: accuracy collapses once a method depends on code outside ' +
            'its class. The harder or less contained the task, the less the tool delivers.'
    },
    {
        setup: 'An early study of an AI pair programmer tracks where developer time goes once a team adopts it.',
        question: 'Which activity takes more of their time than writing?',
        a: 'Searching documentation',
        b: 'Attending meetings',
        c: 'Reviewing suggestions',
        e: 'Running builds',
        mmr: 300,
        tags: ['Workload & Reliance', 'Workflow Change'],
        explanation: 'The 2022 Copilot study found developers spending more time reviewing code than writing it, and predicted ' +
            'that roles would shift toward assessing suggestions. A longitudinal survey in 2025 and 2026 found exactly that ' +
            'shift from creation to verification.'
    },
    {
        setup: 'One trial finds experienced developers slower with AI on mature open-source projects, while other trials report large speed-ups.',
        question: 'Which setting feature best separates the two results?',
        a: 'Tool vendor',
        b: 'Programming language',
        c: 'Deep codebase familiarity',
        e: 'Time of year',
        mmr: 300,
        tags: ['Task & Setting Fit', 'Experienced Developers'],
        explanation: 'The slowdown came from developers with about five years on large, high-standard projects. The large ' +
            'speed-ups came from bounded, greenfield tasks with no prior familiarity to draw on. When the developer already ' +
            'knows the code well, the assistant has less to add and more to check.'
    },
    {
        setup: 'In one public-sector organization, Copilot adopters out-commit non-users. Their commit history goes back two years before adoption.',
        question: 'What does the pre-adoption history reveal?',
        a: 'A tool effect',
        b: 'A novelty effect',
        c: 'A selection effect',
        e: 'A learning effect',
        mmr: 300,
        tags: ['Productivity & Measurement', 'Selection Effects'],
        explanation: 'In 26,317 commits from 25 Copilot users and 14 non-users, 2023 to 2025, the adopters were already more active before adoption, and their commit activity did not change significantly after it, while they reported higher productivity. A comparison of users against non-users overstates the gain.'
    },
    {
        setup: 'Telemetry from 16,223 Microsoft engineers compares heavy-Copilot weeks with weeks without it, for each engineer.',
        question: 'How did pull requests change at equal coding time?',
        a: 'About 4% more',
        b: 'About the same',
        c: 'About 40% more',
        e: 'About 400% more',
        mmr: 300,
        tags: ['Productivity & Measurement', 'Telemetry'],
        explanation: 'Over 43 weeks in 2025 to 2026, heavy GitHub Copilot weeks completed about 40% more pull requests than weeks without it for the same engineer and coding time, with diminishing returns at high use. It is observational, a preprint from the vendor\'s parent company, and pull requests are only an output proxy.'
    },
    {
        setup: 'Programmers solve Python tasks with 2022 Copilot autocomplete, a GPT-3 chat interface, or a web browser alone.',
        question: 'Which tools raised productivity over the browser?',
        a: 'Autocomplete only',
        b: 'Chat only',
        c: 'Both assistants',
        e: 'Neither assistant',
        mmr: 300,
        tags: ['Task & Setting Fit', 'Interaction Modes'],
        explanation: 'In a study of 24 programmers, 2022 to 2023, both Copilot autocomplete and a GPT-3 chat interface raised productivity on Python tasks over a web browser alone, and each produced its own usage pattern. One small study.'
    },
    {
        setup: 'Engineers translate Java to Python with help from a 2021 code translation model whose outputs contain errors.',
        question: 'How did the imperfect translations affect their work?',
        a: 'More errors overall',
        b: 'Unchanged error rate',
        c: 'Fewer errors overall',
        e: 'Errors simply copied',
        mmr: 300,
        tags: ['Task & Setting Fit', 'Code Translation'],
        explanation: 'With 32 software engineers and a 2021 code translation model, even imperfect AI translations helped engineers translate Java to Python with fewer errors than working alone. Several candidate translations changed the work more than better ones did. This study predates chat assistants.'
    },
    {
        setup: 'Models from 2025 attempt thousands of coding tasks across popular and rarely used languages and frameworks.',
        question: 'Where does AI coding help succeed far more often?',
        a: 'Niche frameworks',
        b: 'Newer languages',
        c: 'Mainstream languages',
        e: 'Esoteric languages',
        mmr: 300,
        tags: ['Task & Setting Fit', 'Languages'],
        explanation: 'Experiments with 2025 models on thousands of algorithmic tasks and hundreds of framework-selection tasks found AI coding help succeeding far more often in mainstream languages and frameworks than in niche ones. This is a model experiment, not a developer study, though a 2024 Copilot field evaluation also found C and C++ work lagging.'
    },
    {
        setup: 'Data scientists accept or reject AI code recommendations at different steps of an analysis.',
        question: 'What significantly changed how they rated the recommendations?',
        a: 'Offering alternatives',
        b: 'Dataset size',
        c: 'Task type',
        e: 'Notebook length',
        mmr: 300,
        tags: ['Task & Setting Fit', 'Data Science'],
        explanation: 'A 2025 mixed-methods study with data scientists found the acceptance and usefulness of AI code recommendations differing significantly between descriptive and predictive tasks. Naming the data science step in the prompt also raised acceptance, and offering alternatives did not.'
    },
    {
        setup: 'Python novices get AI help, and half of them also receive prompts that ask them to plan and reflect.',
        question: 'What did the added prompts improve?',
        a: 'Typing speed',
        b: 'Nothing measurable',
        c: 'Planning and debugging',
        e: 'AI usage time',
        mmr: 300,
        tags: ['Learning & Skill Formation', 'Metacognition'],
        explanation: 'Two randomized trials in 2026, with 40 students using customized ChatGPT and 122 undergraduates with an AI agent that prompted from activity logs, found that process-oriented metacognitive prompts improved planning, debugging and task performance. Learners, not professionals.'
    },
    {
        setup: 'A Python course compares teaching-assistant support with an AI hint tool whose graded scaffolds run from flowcharts to full solutions.',
        question: 'How did novices who used the hint tool fare?',
        a: 'Lower scores',
        b: 'Higher load',
        c: 'Higher scores',
        e: 'Weaker understanding',
        mmr: 300,
        tags: ['Learning & Skill Formation', 'Tutoring Design'],
        explanation: 'A controlled study in a 2025 Python course found a generative AI hint tool with graded scaffolds raising novices\' coding scores over teaching-assistant support, with comparable concept understanding and lower extraneous cognitive load. The comparison is against human help, not against no help.'
    },
    {
        setup: 'Hundreds of students report how often they use an AI chatbot in a programming course.',
        question: 'How does reported chatbot use relate to course results?',
        a: 'Strongly positive',
        b: 'Mildly positive',
        c: 'Negative or absent',
        e: 'Positive for all',
        mmr: 300,
        tags: ['Learning & Skill Formation', 'Course Outcomes'],
        explanation: 'A survey of 231 students found a negative correlation between reported chatbot use and results, and in 855 students in 2025 usage and perceptions explained under 1% of final scores. Both are cross-sectional and self-reported, so weaker students may simply use more.'
    },
    {
        setup: 'Developers explore unfamiliar code with LLM explanations, either in a chat assistant or beside an interactive visual map.',
        question: 'Which setup improved their comprehension more?',
        a: 'Chat window alone',
        b: 'Neither setup helped',
        c: 'Map with explanations',
        e: 'Both helped equally',
        mmr: 300,
        tags: ['Comprehension & Onboarding', 'Code Explanations'],
        explanation: 'A 2026 within-subjects study with 16 participants found that pairing LLM explanations with an interactive visual map of the code improved comprehension over a chat-only assistant. In a 2025 study with 15 developers, a hierarchical code map cut reliance on reading LLM responses by 79%. Both tools are author-built.'
    },
    {
        setup: 'An LLM pipeline guided by expert context writes comments for C and C++ code. Developers compare them with plain ChatGPT comments.',
        question: 'How did the guided comments affect comprehension?',
        a: 'Modest loss',
        b: 'Unchanged level',
        c: 'Modest gain',
        e: 'Doubled it',
        mmr: 300,
        tags: ['Comprehension & Onboarding', 'Code Comments'],
        explanation: 'A 2025 study on C and C++ files found that comments generated by an LLM pipeline guided by expert context improved developer comprehension by up to 13%, and developers preferred them to plain ChatGPT comments for most snippets. The gain belongs to the guided pipeline, not to an unguided chat assistant.'
    },
    {
        setup: 'A systematic review covers 31 studies of AI-generated code explanations from 2022 to 2024 models.',
        question: 'What weakness did the review find recurring?',
        a: 'Excessive cost',
        b: 'Slow responses',
        c: 'Frequent inaccuracy',
        e: 'Outdated syntax',
        mmr: 300,
        tags: ['Comprehension & Onboarding', 'Code Explanations'],
        explanation: 'A systematic review of 31 studies with 2022 to 2024 models found AI code explanations often inaccurate or unclear. An industrial study on a legacy system found expert-curated material beating AI explanations, 83% against 57% on comprehension quizzes.'
    },
    {
        setup: 'GitHub Copilot arrives in open-source projects, and a panel study tracks what core developers do afterwards.',
        question: 'What happened to the original code output of core developers?',
        a: 'Rose about 19%',
        b: 'Rose about 6%',
        c: 'Fell about 19%',
        e: 'Fell about 60%',
        mmr: 300,
        tags: ['Workload & Reliance', 'Review Load'],
        explanation: 'A 2025 panel study around the Copilot launch found that core developers reviewed 6.5% more code and their own original code output fell 19%. The rise in rework and technical debt in the same study belongs to code quality.'
    },
    {
        setup: 'Engineering-platform data from four companies compares 2023 to 2024 Copilot users with a control group.',
        question: 'How did their share of time spent coding change?',
        a: 'Fell about 50%',
        b: 'Rose about 3%',
        c: 'Fell about 3%',
        e: 'Fell about 30%',
        mmr: 300,
        tags: ['Workload & Reliance', 'Time Allocation'],
        explanation: 'Across four companies with a control group, 2023 to 2024 Copilot users cut the share of time spent coding by about 3% on average, with ticket size down 16% and cycle time down 8%. The benefit varied by company, and one moved up to 17% of effort from maintenance to product work.'
    },
    {
        setup: 'Researchers analyze 74,998 messages from IDE chat sessions in Cursor and GitHub Copilot, committed to public repositories.',
        question: 'What do developers hand to the AI in these sessions?',
        a: 'Only boilerplate code',
        b: 'Only variable naming',
        c: 'Diagnosis and validation',
        e: 'Release planning work',
        mmr: 300,
        tags: ['Workload & Reliance', 'Delegation'],
        explanation: 'In 11,579 IDE chat sessions by 899 developers with Cursor and GitHub Copilot, 2025 to 2026, developers handed diagnosis, comprehension and validation to the AI instead of engaging with the code directly, and refined the output step by step. The study is descriptive.'
    },
    {
        setup: 'In a small study, a proactive AI agent starts to help from editor activity without a prompt.',
        question: 'What was the cost of its efficiency gain?',
        a: 'More bugs',
        b: 'Slower edits',
        c: 'Workflow disruption',
        e: 'Higher cost',
        mmr: 300,
        tags: ['Workload & Reliance', 'Proactive Agents'],
        explanation: 'In a 2025 within-subjects study with 18 participants, a proactive agent that started helping from editor activity raised efficiency over prompt-only help but disrupted the workflow. Showing the agent\'s presence and context reduced the disruption.'
    },
    {
        setup: 'Under time pressure, developers offloaded 43% more programming steps to AI, by a counterfactual measure.',
        question: 'What did usage counts and self-reports detect?',
        a: 'A full rise',
        b: 'An exaggerated rise',
        c: 'A flat trend',
        e: 'A clear fall',
        mmr: 300,
        tags: ['Workload & Reliance', 'Offloading'],
        explanation: 'In a 2026 controlled study with 40 developers, time pressure raised how much programming work was offloaded to AI by 43%, measured against a counterfactual. Usage counts and self-reports did not detect the rise. A preprint.'
    },
    {
        setup: 'A longitudinal survey follows developers through months of AI assistant use and measures their flow and cognitive load.',
        question: 'What held steady while flow and load eroded?',
        a: 'Code quality',
        b: 'Sleep hours',
        c: 'Perceived productivity',
        e: 'Team trust',
        mmr: 300,
        tags: ['Workload & Reliance', 'Cognitive Load'],
        explanation: 'A longitudinal survey found flow and cognitive load eroding while perceived productivity held. In a controlled study with one fixed 2025 to 2026 model, AI cut task time by 22% while a verification load built up and raised stress and fatigue.'
    },
];
exports.default = aiWorkflowSeniorQuestions;
