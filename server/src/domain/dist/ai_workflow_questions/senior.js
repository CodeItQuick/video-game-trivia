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
    {
        setup: 'After a 2026 Copilot rollout, engineers report more motivation and fewer hours, yet pull requests stay flat.',
        question: 'What gap did the field study name?',
        a: 'Skill-confidence gap',
        b: 'Speed-quality gap',
        c: 'Efficiency-throughput gap',
        e: 'Adoption-usage gap',
        mmr: 300,
        tags: ['Productivity & Measurement', 'Measurement'],
        explanation: 'A field study of one enterprise GitHub Copilot rollout, published 2026, found more motivation and perceived skill and fewer hours worked, while monthly pull requests and lines of code did not rise significantly. The authors call it an efficiency-throughput gap.'
    },
    {
        setup: 'You run a four-month rollout of Claude Code and GitHub Copilot CLI to thousands of engineers.',
        question: 'What did retention follow more than demographics?',
        a: 'Team seniority',
        b: 'Job title',
        c: 'Development activity',
        e: 'Office region',
        mmr: 300,
        tags: ['Productivity & Measurement', 'Adoption'],
        explanation: 'In an early-2026 rollout to tens of thousands of Microsoft engineers, first use spread through social networks and retention followed coding activity more than demographics. Adopters merged about 24% more pull requests. A preprint, and merged pull requests are an output proxy.'
    },
    {
        setup: 'In a public-sector agency, developers who adopt Copilot during 2023 to 2025 report higher productivity.',
        question: 'What happened to their commits after adoption?',
        a: 'Rose sharply',
        b: 'Fell sharply',
        c: 'Stayed flat',
        e: 'Doubled quickly',
        mmr: 300,
        tags: ['Productivity & Measurement', 'Selection Effects'],
        explanation: 'In one public-sector agile organization, 26,317 commits over two years with 2023 to 2025 Copilot showed adopters already more active before adoption, and their commit activity did not change significantly after it, while they reported higher productivity. Small groups.'
    },
    {
        setup: 'Microsoft telemetry tracks 16,223 engineers who use GitHub Copilot over 43 weeks of 2025 to 2026.',
        question: 'How did returns change at very high use?',
        a: 'Linear returns',
        b: 'Negative returns',
        c: 'Diminishing returns',
        e: 'Accelerating returns',
        mmr: 300,
        tags: ['Productivity & Measurement', 'Telemetry'],
        explanation: 'Within the same engineer, weeks of heavy 2025 to 2026 Copilot use completed about 40% more pull requests than weeks without it at the same coding time, with diminishing returns at high use. Observational, a vendor-affiliated preprint, and pull requests are an output proxy.'
    },
    {
        setup: 'Early adopters of 2023 ChatGPT-era tools describe in interviews which parts of their work they skipped the LLM for.',
        question: 'Which work did they use LLMs for little?',
        a: 'Implementation work',
        b: 'Debugging work',
        c: 'Collaborative work',
        e: 'Implementation and debugging',
        mmr: 300,
        tags: ['Task & Setting Fit', 'Usage Patterns'],
        explanation: '16 interviews with professionals using LLM tools in early to mid 2023 found heavy use for implementation and debugging and little use for requirements gathering and collaborative work. They often discarded the generated code. Self-report.'
    },
    {
        setup: 'A 2023 user study compares ChatGPT and Stack Overflow for students on algorithmic, library and debugging tasks.',
        question: 'Where was ChatGPT faster?',
        a: 'Library tasks',
        b: 'Debugging tasks',
        c: 'Algorithmic tasks',
        e: 'Library and debugging',
        mmr: 300,
        tags: ['Task & Setting Fit', 'Task Types'],
        explanation: 'An exploratory 2023 study, a preprint with small non-randomized groups, found ChatGPT giving better code on algorithmic and library tasks but faster only on algorithmic ones. Stack Overflow did better on debugging.'
    },
    {
        setup: 'Requirements engineering professionals use generative AI on simple and complex tasks in a 2026 experiment.',
        question: 'Where did AI cut task time?',
        a: 'Half the levels',
        b: 'One level only',
        c: 'Every complexity level',
        e: 'No complexity level',
        mmr: 300,
        tags: ['Task & Setting Fit', 'Requirements'],
        explanation: 'An online experiment with 41 requirements engineering professionals at one manufacturing company, 2026, found generative AI cutting task time at every complexity level, while it raised quality mainly on simpler tasks. Not randomized.'
    },
    {
        setup: 'Your 2025 course has students teach ChatGPT as a tutee. Knowledge and readability rise, but error correction does not.',
        question: 'What do the authors link this to?',
        a: 'Too few sessions',
        b: 'Weak student prompts',
        c: 'Correct ChatGPT code',
        e: 'Buggy ChatGPT code',
        mmr: 300,
        tags: ['Learning & Skill Formation', 'Tutoring Design'],
        explanation: 'A 2025 quasi-experiment with ChatGPT as a teachable agent found gains in programming knowledge and readable code but none in error correction. The authors link the missing gain to ChatGPT writing correct code, which left students nothing to correct.'
    },
    {
        setup: 'You add ChatGPT support to a seven-week programming course and see motivation and engagement rise.',
        question: 'What does a 2025 trial say about knowledge?',
        a: 'Rose with motivation',
        b: 'Rose sharply',
        c: 'Matched the control',
        e: 'Fell sharply',
        mmr: 300,
        tags: ['Learning & Skill Formation', 'Course Outcomes'],
        explanation: 'A randomized 2025 study with 83 sophomores found ChatGPT support raising motivation and engagement over seven weeks but making no difference to programming knowledge. Engagement is not evidence of learning.'
    },
    {
        setup: 'Novices with GPT-4o ChatGPT finish more problems and write more advanced code than novices without it.',
        question: 'What does the post-test show?',
        a: 'Users gained more',
        b: 'Equal gains',
        c: 'Non-users gained more',
        e: 'Nobody gained',
        mmr: 300,
        tags: ['Learning & Skill Formation', 'Performance'],
        explanation: 'A randomized July 2024 study with 30 sophomores and ChatGPT defaulting to GPT-4o found the ChatGPT group finishing more and writing more advanced code, while novices without it gained significantly more on the post-test. Finishing more is not learning more.'
    },
    {
        setup: 'Across a 2024 semester, novices with ChatGPT-era tools differ in how early they turn to AI.',
        question: 'Which trait did not predict their AI use?',
        a: 'Self-efficacy level',
        b: 'Fear of failure',
        c: 'Self-regulation strategies',
        e: 'Prior grades',
        mmr: 300,
        tags: ['Learning & Skill Formation', 'Self-Efficacy'],
        explanation: 'A repeated-measures study across a 2024 introductory programming semester found novices with higher self-efficacy, lower fear of failure or higher prior grades using AI less or later. Their self-regulation strategies did not predict their AI use. Correlational.'
    },
    {
        setup: 'You consider adding ChatGPT explanations to compiler errors in a C and C++ course, as a 2026 experiment did.',
        question: 'What else improved besides error understanding?',
        a: 'Typing speed',
        b: 'Lecture attendance',
        c: 'Patch precision',
        e: 'Code style',
        mmr: 300,
        tags: ['Comprehension & Onboarding', 'Feedback'],
        explanation: 'A 2026 controlled experiment in an undergraduate C and C++ course found ChatGPT-enhanced error feedback improving both understanding of compiler error messages and the precision of fixes over seven weeks. Learners, not professionals.'
    },
    {
        setup: 'You replace one generic LLM program explanation with several that each stress a different aspect.',
        question: 'What happened to cognitive load in a 2026 trial?',
        a: 'Rose sharply',
        b: 'Rose slightly',
        c: 'Stayed level',
        e: 'Doubled quickly',
        mmr: 300,
        tags: ['Comprehension & Onboarding', 'Code Explanations'],
        explanation: 'A randomized 2026 study with 971 first-year computing students, a preprint, found several aspect-focused LLM explanations raising comprehension accuracy by about 7.7% over one generic explanation, with no rise in cognitive load.'
    },
    {
        setup: 'Students use GPT-3 code explanations embedded in a 2022 web development e-book.',
        question: 'What did their use of the explanations vary with?',
        a: 'Student age',
        b: 'Device type',
        c: 'Code complexity',
        e: 'Time of day',
        mmr: 300,
        tags: ['Comprehension & Onboarding', 'Code Explanations'],
        explanation: 'In one 2022 web development course, students rated GPT-3 code explanations mostly helpful, and how much they used them varied with code complexity, snippet length and explanation type. Perceived help, not measured comprehension.'
    },
    {
        setup: 'You compare LLM comments guided by expert context with plain ChatGPT comments on C and C++ files.',
        question: 'Which comments did developers prefer for most snippets?',
        a: 'Plain ChatGPT comments',
        b: 'Either equally',
        c: 'Expert-guided comments',
        e: 'Uncommented code',
        mmr: 300,
        tags: ['Comprehension & Onboarding', 'Code Comments'],
        explanation: 'A 2025 study with a pipeline built on 2024 LLMs found expert-context comments improving comprehension by up to 13%, and developers preferred them to plain ChatGPT comments for most snippets. The gain belongs to the guided pipeline.'
    },
    {
        setup: 'A 2026 survey of 299 STEM students asks about trust in generative AI and engagement in coursework.',
        question: 'Who reported lower cognitive engagement?',
        a: 'Occasional skeptical users',
        b: 'Skeptical non-users',
        c: 'Routine, trusting users',
        e: 'First-time users',
        mmr: 300,
        tags: ['Workload & Reliance', 'Trust'],
        explanation: 'A 2026 survey of 299 STEM students at five North American universities found those who trusted generative AI and used it routinely reporting lower cognitive engagement, and prior AI experience did not protect them. Cross-sectional.'
    },
    {
        setup: 'Students about to enter the workforce use 2025 GitHub Copilot on a legacy code base for ten days.',
        question: 'How did their trust in Copilot change?',
        a: 'It fell',
        b: 'It stayed flat',
        c: 'It rose',
        e: 'It collapsed',
        mmr: 300,
        tags: ['Workload & Reliance', 'Trust'],
        explanation: '71 upper-division students surveyed after one hour and after ten days with 2025 GitHub Copilot trusted it more over the ten days, and incorrect suggestions were their main reason for trusting it less.'
    },
    {
        setup: 'Your developers work under a deadline, and dashboards of AI usage counts show no change.',
        question: 'What does a 2026 controlled study say about offloading?',
        a: 'It stayed level',
        b: 'It fell slightly',
        c: 'It rose substantially',
        e: 'It halved',
        mmr: 300,
        tags: ['Workload & Reliance', 'Offloading'],
        explanation: 'A 2026 controlled study with 40 developers, a preprint, found time pressure raising offloaded programming work by 43%, measured by a counterfactual count of offloaded steps. Usage counts and self-reports did not detect the rise.'
    },
    {
        setup: 'A bank surveys 2,989 developers on AI assistants, and they disagree widely on how useful the tools are.',
        question: 'What does the study say measurement needs?',
        a: 'Survey scores alone',
        b: 'Acceptance rates alone',
        c: 'Several distinct measures',
        e: 'Lines of code',
        mmr: 300,
        tags: ['Productivity & Measurement', 'Measurement'],
        explanation: '2,989 survey responses and 11 interviews at one bank, 2025, assistants not named, found developers disagreeing on usefulness and naming long-term factors such as expertise and ownership in interviews. One measure cannot capture the effect.'
    },
    {
        setup: 'Professionals add a feature to an unfamiliar Java web application, with and without assistants such as Copilot.',
        question: 'Which participants gained the most time?',
        a: 'Occasional AI users',
        b: 'Brand-new AI users',
        c: 'Habitual AI users',
        e: 'Lapsed AI users',
        mmr: 300,
        tags: ['Productivity & Measurement', 'Measurement'],
        explanation: '151 participants, 95% professional, 2026, with assistants such as Copilot and Cursor, cut median completion time by 30.7% with AI, and habitual AI users gained an estimated 55.9%. Phase 1 is observational.'
    },
    {
        setup: 'Two years of IDE telemetry from 800 developers show AI users writing substantially more code.',
        question: 'What did the developers\' own self-reports show?',
        a: 'Large gains',
        b: 'Large losses',
        c: 'Little change',
        e: 'Moderate gains',
        mmr: 300,
        tags: ['Productivity & Measurement', 'Self-Estimates'],
        explanation: 'Two years of IDE telemetry from 800 developers with 2023 to 2025 in-IDE assistants, and a survey of 62, found AI users producing more code and deleting more of it, while their self-reports showed little change.'
    },
    {
        setup: 'A 2025 survey of 238 GitHub and Microsoft developers models what builds their trust in generative AI tools.',
        question: 'Besides output quality, what shaped their trust?',
        a: 'Vendor reputation',
        b: 'Colleague popularity',
        c: 'Functional value',
        e: 'Low price',
        mmr: 300,
        tags: ['Productivity & Measurement', 'Adoption'],
        explanation: 'Structural equation modeling on 238 developers at GitHub and Microsoft, 2025, tools not named, found trust following output quality, functional value and goal maintenance. Trust with cognitive style then predicted adoption intention and reported use. Self-report.'
    },
    {
        setup: 'A 2023 survey asks 481 programmers which activities they would hand to an AI assistant, and why not.',
        question: 'Which reason did they give for not using one?',
        a: 'Slow response times',
        b: 'Excessive licence costs',
        c: 'Absent project context',
        e: 'Poor editor integration',
        mmr: 300,
        tags: ['Task & Setting Fit', 'Delegation'],
        explanation: 'A survey of 481 programmers on five activities, 2023 assistants, found them most wanting to delegate tests and natural-language artifacts such as docstrings, and naming trust, company policy and missing project context as reasons not to use an assistant.'
    },
    {
        setup: 'A 2023 survey of 410 developers asks what they use code assistants for.',
        question: 'What did they use the assistants for less?',
        a: 'Saving keystrokes',
        b: 'Recalling syntax',
        c: 'Brainstorming solutions',
        e: 'Finishing faster',
        mmr: 300,
        tags: ['Task & Setting Fit', 'Usage Patterns'],
        explanation: 'A grounded theory of 20 programmers with 2022 Copilot and a survey of 410 developers in 2023 found assistants used mostly to go faster on known work: saving keystrokes, finishing faster and recalling syntax. Exploring or brainstorming a solution came much less.'
    },
    {
        setup: 'One trial times a from-scratch HTTP server task and another a complex enterprise task, both with AI.',
        question: 'Which task type showed the larger speed-up?',
        a: 'Complex enterprise task',
        b: 'Both about equal',
        c: 'Bounded greenfield task',
        e: 'Neither showed one',
        mmr: 300,
        tags: ['Task & Setting Fit', 'Task Types'],
        explanation: 'A cross-study comparison found 55.8% on a from-scratch HTTP server with 2022 Copilot and about 21%, with a wide interval, on an enterprise task with 2024 Google internal tools. The two designs differ in more than task type.'
    },
    {
        setup: 'Interviews and a survey of German software engineers in 2026 ask who benefits from generative AI.',
        question: 'What moderated the perceived benefit?',
        a: 'Programming language',
        b: 'Office location',
        c: 'Experience level',
        e: 'Operating system',
        mmr: 300,
        tags: ['Task & Setting Fit', 'Context'],
        explanation: '18 interviews and a survey of 109 German developers, 2026, tools not named, found experience moderating the perceived benefit of generative AI, organization size shaping tool choice and intensity of use, and missing project context the largest barrier.'
    },
    {
        setup: 'Undergraduates code introductory C tasks with ChatGPT-4.5 or with web search in 2026.',
        question: 'How did their ownership claims compare with searchers\'?',
        a: 'Claimed more',
        b: 'Claimed the same',
        c: 'Claimed less',
        e: 'Claimed all',
        mmr: 300,
        tags: ['Learning & Skill Formation', 'Performance'],
        explanation: '55 undergraduates on introductory C tasks with ChatGPT-4.5 against web search, 2026, scored 89% against 69% on the tasks but recalled less, and claimed 45% against 81% of the submitted code as their own. Students, not professionals.'
    },
    {
        setup: 'An engineering course compares programming project scores from 2021 to 2022 with those after generative AI arrived.',
        question: 'What happened to the project scores?',
        a: 'Fell and spread',
        b: 'Stayed level',
        c: 'Rose and bunched',
        e: 'Rose and spread',
        mmr: 300,
        tags: ['Learning & Skill Formation', 'Assessment'],
        explanation: 'One retrospective comparison of an engineering course, 2021 to 2022 against 2023 to 2025, tools not named, found project scores rising and bunching near the top, so the same rubric told students apart less well. Descriptive, with no control.'
    },
    {
        setup: 'Undergraduates pair-program with GPT-3.5 Turbo or Claude 3 Opus, with a human partner, or work alone.',
        question: 'How did pairing with AI compare with working alone?',
        a: 'Worse performance',
        b: 'Equal performance',
        c: 'Better performance',
        e: 'Lower motivation',
        mmr: 300,
        tags: ['Learning & Skill Formation', 'Pairing'],
        explanation: '234 undergraduates over two years, GPT-3.5 Turbo in 2023 and Claude 3 Opus in 2024, performed better and were more motivated pairing with AI than alone, but felt less collaboration and social presence than with a human partner.'
    },
    {
        setup: 'In a 2024 trial, some students get guiding prompts for using ChatGPT and others use it unguided.',
        question: 'What kind of questions did the guided students ask?',
        a: 'Simpler ones',
        b: 'The same ones',
        c: 'More complex ones',
        e: 'Fewer, shorter ones',
        mmr: 300,
        tags: ['Learning & Skill Formation', 'Tutoring Design'],
        explanation: 'A randomized study with 30 college students, 2024 ChatGPT, found students given guiding prompts writing and debugging code themselves and asking more complex questions. Unguided students pasted their code into ChatGPT. Small.'
    },
    {
        setup: 'Experience sampling follows industrial developers who ask generative AI instead of teammates for some questions.',
        question: 'Which questions do they now take to AI?',
        a: 'Project context questions',
        b: 'Mentorship questions',
        c: 'Low-level technical questions',
        e: 'Social questions',
        mmr: 300,
        tags: ['Comprehension & Onboarding', 'Team Learning'],
        explanation: '30 industrial developers by experience sampling and 131 by survey, 2025 to 2026, turned to generative AI instead of teammates for low-level technical questions and still sought colleagues for context, mentorship and social connection.'
    },
    {
        setup: 'A course of about 1,000 students rates code explanations written by GPT-3 against ones written by students.',
        question: 'Which explanations did students rate more accurate?',
        a: 'The students\' ones',
        b: 'Both equally',
        c: 'The model\'s ones',
        e: 'Neither set',
        mmr: 300,
        tags: ['Comprehension & Onboarding', 'Code Explanations'],
        explanation: 'In one course of about 1,000 students, 2023, GPT-3 code explanations were rated easier to understand and more accurate than student-written ones. Ratings on short introductory snippets, not measured learning.'
    },
    {
        setup: 'Juniors and seniors in South Korea describe how generative AI changes the entry-level work at their companies.',
        question: 'Where are entry-level tasks moving?',
        a: 'Offshore contractors',
        b: 'Junior-only teams',
        c: 'Senior-plus-AI workflows',
        e: 'Dedicated AI teams',
        mmr: 300,
        tags: ['Comprehension & Onboarding', 'Onboarding'],
        explanation: '14 interviews with juniors and seniors in South Korea and a 13-junior interview study, 2026, describe generative AI absorbing entry-level tasks into senior-plus-AI workflows, removing the productive struggle juniors learned from. Perceptions only.'
    },
    {
        setup: 'Surveys of developers and young technology professionals in 2025 model how generative AI adoption affects wellbeing.',
        question: 'What did adoption raise through added job demands?',
        a: 'Job satisfaction',
        b: 'Team cohesion',
        c: 'Developer burnout',
        e: 'Salary growth',
        mmr: 300,
        tags: ['Workload & Reliance', 'Wellbeing'],
        explanation: 'A survey of 442 developers with structural equation modeling and a survey of 683 technology professionals aged 21 to 35, 2025, found AI adoption raising burnout through added job demands, buffered by job resources and organizational support. Cross-sectional.'
    },
    {
        setup: 'A 2026 survey asks 294 computer-science students how they check AI-written code.',
        question: 'How did tasks handed to AI relate to checking?',
        a: 'Inversely related',
        b: 'Directly related',
        c: 'Essentially unrelated',
        e: 'Strongly related',
        mmr: 300,
        tags: ['Workload & Reliance', 'Verification'],
        explanation: '294 computer-science students at one university, 2026, who believed further checking of AI code unnecessary checked line by line less and practised less without AI. The number of tasks they handed to AI said nothing about their checking. Self-reported.'
    },
    {
        setup: 'In 2025, 319 knowledge workers describe 936 AI-assisted tasks and how they handled each one.',
        question: 'Whose critical thinking was higher?',
        a: 'AI-confident workers',
        b: 'Self-doubting workers',
        c: 'Self-confident workers',
        e: 'Neither group',
        mmr: 300,
        tags: ['Workload & Reliance', 'Verification'],
        explanation: '319 knowledge workers with 936 examples, 2025, generative AI tools not named, enacted less critical thinking with more confidence in generative AI and more with more self-confidence. Not developers only. Self-report.'
    },
    {
        setup: 'A Microsoft study of more than 500 developers asks what decides the value they get from AI tools.',
        question: 'Which source of learning raised that value?',
        a: 'Vendor webinars',
        b: 'Solo trial runs',
        c: 'Peer learning',
        e: 'Formal certification',
        mmr: 300,
        tags: ['Productivity & Measurement', 'Organizations'],
        explanation: 'A Microsoft study with more than 500 survey responses, interviews and observation, 2025, found team-level adoption, organizational support and peer learning deciding the value developers got from AI tools.'
    },
    {
        setup: 'Interviewers talk to one frequent and one infrequent AI user from each of 27 teams.',
        question: 'What shaped how much each developer used the tool?',
        a: 'Salary bands',
        b: 'Hardware specs',
        c: 'Tool perceptions',
        e: 'Office location',
        mmr: 300,
        tags: ['Productivity & Measurement', 'Adoption'],
        explanation: 'Paired interviews with 54 developers in 27 teams, 2025, tools not named, found uneven use following how each developer saw the tool and responded to early failures, and pressure for quick gains undermining adoption.'
    },
    {
        setup: 'Researchers follow seven European companies as they adopt generative AI in their software work.',
        question: 'Which part of adoption did they find hard?',
        a: 'Buying licences',
        b: 'Installing tools',
        c: 'Proving impact',
        e: 'Hiring vendors',
        mmr: 300,
        tags: ['Productivity & Measurement', 'Organizations'],
        explanation: 'A 2025 multiple case study of seven European companies, with 15 interviews and longitudinal observation, found the difficulty of measuring the positive impact of generative AI named as a key adoption challenge.'
    },
    {
        setup: 'IBM surveys two cohorts of 669 developers using watsonx Code Assistant in 2024.',
        question: 'What did developers often report?',
        a: 'Net productivity loss',
        b: 'Unchanged productivity',
        c: 'Net productivity increase',
        e: 'Doubled output',
        mmr: 300,
        tags: ['Productivity & Measurement', 'Self-Estimates'],
        explanation: 'Surveys of two cohorts of 669 IBM developers and 15 usability sessions with watsonx Code Assistant in 2024 found developers often reporting a net productivity increase, but not every user experienced the benefit. Perceived.'
    },
    {
        setup: 'A 2025 field study with Copilot asks developers which tasks feel most worthwhile to hand over.',
        question: 'Which task traits drew the highest value?',
        a: 'Novel and ambiguous',
        b: 'Creative and open',
        c: 'Repetitive and structured',
        e: 'Risky and unclear',
        mmr: 300,
        tags: ['Task & Setting Fit', 'Task Types'],
        explanation: 'A 2025 field study with Copilot and a systematic review of 39 studies to 2024 found developers valuing AI assistants most on monotonous, repetitive and structured tasks. Satisfaction and reported gains, not measured speed.'
    },
    {
        setup: 'Professional engineers log a week of their own ChatGPT use in 2023.',
        question: 'Which request type led their ChatGPT use?',
        a: 'Ready-to-use code',
        b: 'Test data',
        c: 'Solution guidance',
        e: 'Commit messages',
        mmr: 300,
        tags: ['Task & Setting Fit', 'Usage Patterns'],
        explanation: '24 professionals observed over one week of their own work with 2023 ChatGPT used it more often for guidance on how to solve a task or to learn a topic than to generate ready-to-use code. Small and short.'
    },
    {
        setup: 'Researchers judge shared ChatGPT conversations in GitHub issues for whether they helped resolve the issue.',
        question: 'Which request types helped most?',
        a: 'Explanations and design',
        b: 'Architecture and planning',
        c: 'Generation and libraries',
        e: 'Reviews and testing',
        mmr: 300,
        tags: ['Task & Setting Fit', 'Task Types'],
        explanation: '686 shared conversations, 2023 to 2024 ChatGPT, found it most helpful for code generation and library recommendations on simple, well-scoped issues, and less on complex issues that need project-specific understanding.'
    },
    {
        setup: 'A 2024 analysis reads 2,547 public chat links that developers posted to GitHub.',
        question: 'How focused were the exchanges?',
        a: 'Broadly wide-ranging',
        b: 'Mostly social',
        c: 'Narrowly task-focused',
        e: 'Purely exploratory',
        mmr: 300,
        tags: ['Task & Setting Fit', 'Usage Patterns'],
        explanation: 'An analysis of 2,547 shared ChatGPT conversation links, May 2023 to June 2024, found them short and task-focused, mostly one to three turns, serving implementation and maintenance far more than other activities.'
    },
    {
        setup: 'Students use either unrestricted ChatGPT or a hint-only tutor that withholds full solutions.',
        question: 'Which did students find easier to use?',
        a: 'The hint tutor',
        b: 'Both equally',
        c: 'Unrestricted ChatGPT',
        e: 'Neither tool',
        mmr: 300,
        tags: ['Learning & Skill Formation', 'Tutoring Design'],
        explanation: 'One three-arm randomized trial with 275 CS1 students, 2024 to 2025 ChatGPT, found learners rating unrestricted ChatGPT easier and more helpful than a hint-only tutor, and neither produced more learning than no AI.'
    },
    {
        setup: 'A middle-school class combines mind maps with a chatbot, and another class uses only the chatbot.',
        question: 'What did the structured design beat?',
        a: 'No-AI classroom teaching',
        b: 'One-on-one human tutoring',
        c: 'Open chatbot use',
        e: 'Independent textbook study',
        mmr: 300,
        tags: ['Learning & Skill Formation', 'Course Design'],
        explanation: '111 seventh-graders with mind maps and a chatbot against a plain chatbot, 2025, and 124 undergraduates with a structured framework, 2026, learned more programming with the structured design than with open use of the tool.'
    },
    {
        setup: 'A course coaches students in 2023 to 2024 on how to use an LLM for programming work.',
        question: 'What happened to random queries?',
        a: 'They increased',
        b: 'They doubled',
        c: 'They decreased',
        e: 'They held steady',
        mmr: 300,
        tags: ['Learning & Skill Formation', 'Course Design'],
        explanation: 'A classroom study with 145 undergraduates and an experiment with 356 online participants, 2023 to 2024, GPT-era models, found structured guidance cutting random queries and pasted assignment questions, while direct LLM answers improved performance only marginally.'
    },
    {
        setup: 'Developers in a 2023 study use an in-IDE GPT-3.5-turbo plugin or web search for code tasks.',
        question: 'Which source served code-understanding tasks better?',
        a: 'Web search',
        b: 'Both equally',
        c: 'IDE plugin',
        e: 'Neither source',
        mmr: 300,
        tags: ['Comprehension & Onboarding', 'Code Explanations'],
        explanation: '32 participants with an in-IDE GPT-3.5-turbo plugin, 2023, did better on code-understanding tasks than with web search, and the benefit differed between students and professionals. Short tasks.'
    },
    {
        setup: 'A 2025 lab study compares a flow-tracing AI agent with plain AI question answering.',
        question: 'Which tool answered cross-codebase questions faster?',
        a: 'Plain question answering',
        b: 'Equally fast',
        c: 'Flow tracer',
        e: 'Neither one',
        mmr: 300,
        tags: ['Comprehension & Onboarding', 'Comprehension'],
        explanation: 'One lab study, 2025, with a research tool on 2024 to 2025 models, found an agent returning annotated traces helping developers answer cross-codebase questions faster and leaving them more familiar with the flow than a plain AI tool.'
    },
    {
        setup: 'Researchers judge 686 ChatGPT conversations shared in GitHub issues against the outcome of each thread.',
        question: 'Which request type rarely resolved the issue?',
        a: 'Code generation',
        b: 'Library recommendations',
        c: 'Code explanations',
        e: 'Scoped bug fixes',
        mmr: 300,
        tags: ['Comprehension & Onboarding', 'Issue Resolution'],
        explanation: '686 developer conversations with ChatGPT shared in GitHub issues, 2023 to 2024, found conversations asking for code explanations among the least helpful for resolving the issue. Only 62% of all conversations helped.'
    },
    {
        setup: 'An LLM scores plain-English descriptions of code by turning each one back into code.',
        question: 'What did some learners begin writing?',
        a: 'Purpose statements',
        b: 'Test cases',
        c: 'Line-by-line recitals',
        e: 'Flow diagrams',
        mmr: 300,
        tags: ['Comprehension & Onboarding', 'Assessment'],
        explanation: '177 attempts from 21 students on explain-in-plain-English exercises, 2025, found that grading by generated code led some students to stop describing purpose and recite code line by line, and reinforced some misconceptions.'
    },
    {
        setup: 'Programmers working with an AI assistant gain a human peer in a 2026 within-subjects study.',
        question: 'What happened to social presence?',
        a: 'It decreased',
        b: 'It stayed level',
        c: 'It increased',
        e: 'It disappeared',
        mmr: 300,
        tags: ['Workload & Reliance', 'Collaboration'],
        explanation: 'A within-subjects study with 20 participants, 2026, model not named, found adding a human peer to a human-AI pair cutting reliance on AI-generated code and raising collaborative learning and social presence.'
    },
    {
        setup: 'Students without AI help work through programming tasks in a 2026 quasi-experiment.',
        question: 'What did students without AI rely on?',
        a: 'Classmates and tutors',
        b: 'Videos and forums',
        c: 'Documentation and templates',
        e: 'Notes and flashcards',
        mmr: 300,
        tags: ['Workload & Reliance', 'Offloading'],
        explanation: 'A 2026 survey of 157 undergraduates and a quasi-experiment with 20 found students with AI help entering tasks through the AI, while students without it relied on documentation, templates and trial and error.'
    },
    {
        setup: 'Developers with under four years of experience report on their generative AI use in 2026.',
        question: 'Which effect of AI use was significant?',
        a: 'Raised satisfaction',
        b: 'Lowered satisfaction',
        c: 'Raised offloading',
        e: 'Lowered offloading',
        mmr: 300,
        tags: ['Workload & Reliance', 'Offloading'],
        explanation: 'A 2026 survey of 96 developers with under four years of experience found AI use raising cognitive offloading, with no significant direct effect on job satisfaction, and AI literacy strengthening the link between offloading and critical thinking. Cross-sectional.'
    },
    {
        setup: 'Three field randomized trials at large firms give 4,867 developers access to an AI code completion tool.',
        question: 'Which outcome rose about 26% in the pooled result?',
        a: 'Lines written',
        b: 'Code reviews',
        c: 'Completed tasks',
        e: 'Test coverage',
        mmr: 300,
        tags: ['Productivity & Measurement', 'Field Trials'],
        explanation: 'Three field randomized trials with 4,867 developers, Copilot-era completion in 2022 to 2023, found completed tasks up 26.08% when pooled, with a standard error of 10.3 points and results varying between firms.'
    },
    {
        setup: 'A matched event study follows over 100,000 developers using AI coding tools, from commits through to releases.',
        question: 'How much did commits rise at the chain\'s start?',
        a: 'About 18%',
        b: 'About 30%',
        c: 'About 180%',
        e: 'About 1,800%',
        mmr: 300,
        tags: ['Productivity & Measurement', 'Delivery'],
        explanation: 'Over 100,000 developers with usage telemetry, a matched event study to 2026, found a 180% rise in commits becoming 50% more projects and 30% more releases, consistent with human review being the binding constraint.'
    },
    {
        setup: 'A 2022 Copilot study compares the acceptance rate with how long completions persist in the code.',
        question: 'Which one tracked perceived productivity more?',
        a: 'Persistence time',
        b: 'Both equally',
        c: 'Acceptance rate',
        e: 'Neither one',
        mmr: 300,
        tags: ['Productivity & Measurement', 'Self-Estimates'],
        explanation: 'A GitHub Copilot study, 2022, found the acceptance rate driving perceived productivity more than how long completions persisted. A 2025 survey of 868 scientists found perceived productivity following accepted code.'
    },
    {
        setup: 'Experts and newcomers in a rarely used simulation language interview about LLM help in 2024.',
        question: 'Which group wanted to keep using the assistant?',
        a: 'The novice users',
        b: 'Both groups equally',
        c: 'The expert users',
        e: 'Neither user group',
        mmr: 300,
        tags: ['Task & Setting Fit', 'Languages'],
        explanation: '30 interviews with users of ChatGPT and a purpose-built NetLogo assistant, 2024, found experts reporting more benefit and more willing to adopt it, a gap the authors trace to knowledge that novices lack.'
    },
    {
        setup: 'Before an enterprise AI trial, researchers record how 96 Google engineers spend a typical working day.',
        question: 'Which daily pattern predicted a bigger AI speed gain?',
        a: 'More meeting hours',
        b: 'Fewer coding hours',
        c: 'More coding hours',
        e: 'More planning hours',
        mmr: 300,
        tags: ['Task & Setting Fit', 'Enterprise Trials'],
        explanation: 'A randomized trial with 96 Google engineers on one enterprise task, 2024 internal tools, found those who spent more hours a day on code-related work gaining more speed from AI.'
    },
    {
        setup: 'A 2026 survey of 65 developers asks where AI cuts their time and where it barely helps.',
        question: 'Which work shows small reported savings?',
        a: 'Writing documentation',
        b: 'Generating tests',
        c: 'Requirements planning',
        e: 'Boilerplate code',
        mmr: 300,
        tags: ['Task & Setting Fit', 'Task Types'],
        explanation: 'A survey of 65 developers with a review, 2026, and a 2024 Copilot field study found reported savings concentrated in documentation, boilerplate and tests, and shrinking on multi-file work and on planning and requirements.'
    },
    {
        setup: '22 novices program under time pressure, some with GitHub Copilot and some paired with a person.',
        question: 'How did the Copilot group perform at first?',
        a: 'Worse at first',
        b: 'Equal at first',
        c: 'Better at first',
        e: 'Never ahead',
        mmr: 300,
        tags: ['Learning & Skill Formation', 'Retention'],
        explanation: 'A 2026 study with 22 participants under time pressure found novices with Copilot doing better at first but losing more of that advantage on a retest a week later than novices who paired with a person.'
    },
    {
        setup: 'Some developers learn an asynchronous Python library with a late-2025 chat assistant, and others learn it without one.',
        question: 'Besides debugging, which skill scored lower with the assistant?',
        a: 'Typing speed',
        b: 'Task speed',
        c: 'Code reading',
        e: 'Prompt writing',
        mmr: 300,
        tags: ['Learning & Skill Formation', 'Skill Formation'],
        explanation: 'Randomized experiments on an asynchronous Python library with a late-2025 chat assistant found the assisted group scoring lower on conceptual understanding, code reading and debugging, with no significant average speed gain.'
    },
    {
        setup: 'Researchers observe 21 lab sessions in which struggling novices use 2023 generative AI tools.',
        question: 'What did the struggling novices finish with?',
        a: 'Accurate self-knowledge',
        b: 'Excess self-doubt',
        c: 'Illusory competence',
        e: 'Measured mastery',
        mmr: 300,
        tags: ['Learning & Skill Formation', 'Self-Assessment'],
        explanation: 'One paper with three studies in coding classes and 21 observed lab sessions with 2023 tools found self-perceived learning benefit exceeding the measured benefit and struggling novices finishing with an illusion of competence.'
    },
    {
        setup: 'Two learners solve Python graphing tasks with ChatGPT. One is eager to use it, the other is AI-literate.',
        question: 'Whose problem solving will likely go better?',
        a: 'The eager one',
        b: 'Both the same',
        c: 'The AI-literate one',
        e: 'Neither one',
        mmr: 300,
        tags: ['Learning & Skill Formation', 'Performance'],
        explanation: 'A quasi-experiment on Python graphing tasks, 2024, ChatGPT, found success depending on AI literacy and programming language knowledge, not on how much learners intended to use it.'
    },
    {
        setup: 'Undergraduates add features to an unfamiliar legacy web application with GitHub Copilot.',
        question: 'What did Copilot do to their understanding of the code?',
        a: 'Improved it greatly',
        b: 'Improved it slightly',
        c: 'Left it unimproved',
        e: 'Doubled it',
        mmr: 300,
        tags: ['Comprehension & Onboarding', 'Comprehension'],
        explanation: 'Two small studies with 2024 to 2025 Copilot found undergraduates 34.9% faster on a legacy web application and graduate students faster with no comprehension gain. Students, the onboarding population.'
    },
    {
        setup: 'An eye-tracking study watches novice programmers summarize code with and without AI help.',
        question: 'How did their summaries change with AI help?',
        a: 'Shorter and better',
        b: 'Longer and better',
        c: 'Longer, not better',
        e: 'Shorter, not better',
        mmr: 300,
        tags: ['Comprehension & Onboarding', 'Code Summaries'],
        explanation: 'One eye-tracking study of novice programmers, 2026, found AI help changing where they looked in the code and lengthening their summaries without changing summary quality.'
    },
    {
        setup: 'Interns and junior developers explain how they decide between AI help and doing a task by hand.',
        question: 'Which factor mattered more than task complexity?',
        a: 'Team policy',
        b: 'Tool cost',
        c: 'Checkable results',
        e: 'Peer usage',
        mmr: 300,
        tags: ['Comprehension & Onboarding', 'Junior Developers'],
        explanation: '13 interns and junior developers interviewed, 2026, a preprint, chose between AI help and manual work by whether they could check the result, more than by deadline or task complexity. Self-report.'
    },
    {
        setup: 'A project-specific LLM question-answering tool is tested on real issues in two open-source projects.',
        question: 'Which developers wrote better issue plans with it?',
        a: 'Core maintainers',
        b: 'Release managers',
        c: 'Project newcomers',
        e: 'Security reviewers',
        mmr: 300,
        tags: ['Comprehension & Onboarding', 'Open Source'],
        explanation: 'A case study on two open-source projects and an experiment with 10 developers, 2025, found the tool helping developers new to the project write better plans for resolving real issues. Small.'
    },
    {
        setup: 'In a three-week diary study at a large company, developers use AI coding tools every day.',
        question: 'What happened to how enjoyable they found the tools?',
        a: 'It went down',
        b: 'It stayed flat',
        c: 'It went up',
        e: 'It vanished',
        mmr: 300,
        tags: ['Workload & Reliance', 'Adoption'],
        explanation: 'One randomized trial with a three-week diary study at a large company, 2024 tools, found sustained use raising how useful and enjoyable developers found the tools, with trust in the generated code unchanged.'
    },
    {
        setup: 'Some developers pair with another person, and others work alone with GitHub Copilot, on the same task.',
        question: 'Whose suggestions got the closer scrutiny?',
        a: 'GitHub Copilot\'s',
        b: 'Both got equal',
        c: 'Human partner\'s',
        e: 'Neither got any',
        mmr: 300,
        tags: ['Workload & Reliance', 'Pair Programming'],
        explanation: 'One 2025 study found developers accepting Copilot\'s suggestions with less scrutiny than a human partner\'s, while knowledge transfer happened about as often.'
    },
    {
        setup: 'Developers interviewed in Romania in 2026 describe what happened to the time that AI saved them.',
        question: 'What took up much of that saved time?',
        a: 'Longer breaks',
        b: 'Side projects',
        c: 'Higher expectations',
        e: 'Family time',
        mmr: 300,
        tags: ['Workload & Reliance', 'Time Allocation'],
        explanation: '21 interviews with experienced AI users and developers in Romania, 2026, found freed time partly absorbed by rising expectations and by learning and verification overheads, leaving them faster but not freer.'
    },
    {
        setup: 'A 2025 survey of 415 practitioners on the SPACE framework compares frequent and infrequent AI users.',
        question: 'What effort persisted alongside their faster work?',
        a: 'Documentation effort',
        b: 'Design effort',
        c: 'Verification effort',
        e: 'Estimation effort',
        mmr: 300,
        tags: ['Workload & Reliance', 'Review Load'],
        explanation: 'A survey of 415 practitioners on the SPACE framework, 2025, and a Microsoft study of more than 500 developers found frequent AI users faster with more output, offset by heavier review load and persistent verification effort. Self-report.'
    },
];
exports.default = aiWorkflowSeniorQuestions;
