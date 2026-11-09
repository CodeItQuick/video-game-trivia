"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const aiWorkflowMidQuestions = [
    {
        setup: 'Experienced maintainers use early-2025 AI tools on randomly assigned tasks in open-source projects they have known for years.',
        question: 'How did their completion time change?',
        a: 'About 40% faster',
        b: 'About 20% faster',
        c: 'About 20% slower',
        e: 'No measurable change',
        mmr: 200,
        tags: ['Task & Setting Fit', 'Experienced Developers'],
        explanation: 'Sixteen experienced developers completed 246 tasks in mature projects they had worked on for about five ' +
            'years, mostly with Cursor and Claude 3.5 and 3.7 Sonnet. Allowing AI increased completion time by 19%. A ' +
            'separate student study also found that experienced participants could take longer with an assistant. Deep ' +
            'familiarity with high-standard code is where the tools helped least.'
    },
    {
        setup: 'One trial times developers who write a small HTTP server from scratch. Another trial times engineers on a complex enterprise task.',
        question: 'Where was the measured speed-up larger?',
        a: 'Enterprise task',
        b: 'Both equally',
        c: 'Small server',
        e: 'Neither task',
        mmr: 200,
        tags: ['Task & Setting Fit', 'Productivity'],
        explanation: 'With 2022 Copilot, developers built the HTTP server 55.8% faster. With Google internal AI features in ' +
            '2024, engineers on a complex enterprise task were about 21% faster, with a wide confidence interval. Bounded ' +
            'greenfield tasks, built from nothing, produce the large numbers, and enterprise work produces smaller ones.'
    },
    {
        setup: 'Engineers answer the same survey twice, six months apart, about how AI assistants changed their working time.',
        question: 'Which activity grew as a share of their work?',
        a: 'Writing code',
        b: 'Writing documentation',
        c: 'Verifying output',
        e: 'Attending meetings',
        mmr: 200,
        tags: ['Workload & Reliance', 'Verification'],
        explanation: 'In a matched longitudinal cohort, 82% reported spending less time writing code, and the focus shifted from ' +
            'creation to verification: directing, evaluating and correcting AI output. An early Copilot study already ' +
            'found developers spending more time reviewing code than writing it. The job moves toward supervision.'
    },
    {
        setup: 'In a controlled study, an assistant cuts the time for each of three Python tasks by about a fifth.',
        question: 'What rose across the tasks anyway?',
        a: 'Defects and rework',
        b: 'Typing and scrolling',
        c: 'Stress and fatigue',
        e: 'Task completion time',
        mmr: 200,
        tags: ['Workload & Reliance', 'Verification'],
        explanation: 'With one model held fixed, AI cut time by 22% and reduced workload, yet stress and fatigue rose across ' +
            'the tasks, partly explained by a verification load index of failures, churn, pauses and switches. A ' +
            'longitudinal survey found flow and cognitive load eroding while perceived productivity held steady. Checking ' +
            'the output is work, and it accumulates.'
    },
    {
        setup: 'One fixed model is used two ways on tasks of rising complexity: inline completion typed into the editor, or chat.',
        question: 'Which mode suits the most complex tasks?',
        a: 'Inline completion',
        b: 'Both combined',
        c: 'Chat prompting',
        e: 'Manual coding',
        mmr: 200,
        tags: ['Task & Setting Fit', 'Interaction Modes'],
        explanation: 'With 60 participants and one fixed model, inline completion was fastest and lowest in workload on simple ' +
            'work, while chat produced more correct code past a complexity threshold at no time cost. A field study found ' +
            'that mixing both modes inside one task reduced the benefit of each. Match the mode to the task.'
    },
    {
        setup: 'A 2025 field study watched developers switch between inline completion and chat inside a single task.',
        question: 'What did mixing both modes in one task do?',
        a: 'Doubled the benefit',
        b: 'Had no effect',
        c: 'Reduced the benefit',
        e: 'Removed every error',
        mmr: 200,
        tags: ['Task & Setting Fit', 'Interaction Modes'],
        explanation: 'A 2025 field study with Copilot found that mixing inline completion and chat inside one task reduced ' +
            'the benefit of each. A controlled study with one fixed model found inline completion best on simple work and ' +
            'chat best on complex work. Pick one mode per task, by its complexity.'
    },
    {
        setup: 'Developers learn a new asynchronous library, some with an AI assistant and some without, and then take a skills test.',
        question: 'How did the assisted group score?',
        a: 'Higher overall',
        b: 'Unchanged overall',
        c: 'Lower on debugging',
        e: 'Higher on reading',
        mmr: 200,
        tags: ['Learning & Skill Formation', 'Skill Formation'],
        explanation: 'In randomized experiments, AI use impaired conceptual understanding, code reading and debugging, and gave ' +
            'no significant speed gain on average. Developers who delegated the whole task were faster but did not learn ' +
            'the library. A quasi-experiment in programming education likewise found weaker long-term transfer with heavy ' +
            'reliance. Faster output is not a shortcut to competence.'
    },
    {
        setup: 'Newcomers learn a 30,000-line legacy finance system from code tours, some written by AI alone and some curated by an expert.',
        question: 'How did comprehension compare?',
        a: 'AI tours higher',
        b: 'Equal comprehension',
        c: 'Expert tours higher',
        e: 'Both very low',
        mmr: 200,
        tags: ['Comprehension & Onboarding', 'Comprehension'],
        explanation: 'In a controlled study at a manufacturer, learners on expert-curated tours scored 83% on comprehension ' +
            'quizzes against 57% for AI-only tours. A systematic review of 31 studies found that AI code explanations are ' +
            'often inaccurate or unclear, and that novices struggle to prompt for better ones. The expert is still the ' +
            'best source of onboarding material.'
    },
    {
        setup: 'Developers at a large company use generative AI coding tools daily for three weeks and keep a diary.',
        question: 'Which belief stayed unchanged?',
        a: 'Tool usefulness',
        b: 'Tool enjoyment',
        c: 'Code trustworthiness',
        e: 'Work practices',
        mmr: 200,
        tags: ['Workload & Reliance', 'Adoption'],
        explanation: 'A randomized trial with a diary study found that sustained use significantly raised how useful and ' +
            'enjoyable developers found the tools, and 84% reported positive changes to their daily work. Their view of ' +
            'how trustworthy the generated code was did not change. Familiarity builds liking, not trust.'
    },
    {
        setup: 'Two years of telemetry, the usage data an editor records, compares 800 developers who use AI or not.',
        question: 'What does the telemetry show beside more code?',
        a: 'Less deletion',
        b: 'Fewer commits',
        c: 'More deletion',
        e: 'Shorter sessions',
        mmr: 200,
        tags: ['Productivity & Measurement', 'Workflow Change'],
        explanation: 'AI users produced substantially more code and also deleted significantly more of it. A survey of the ' +
            'same population reported productivity gains and little change anywhere else. The workflow was restructured ' +
            'in ways the developers did not notice or report.'
    },
    {
        setup: 'Open-source projects adopt 2022 to 2023 GitHub Copilot, and researchers join its usage data to project records.',
        question: 'What rose alongside project code contributions?',
        a: 'Newcomer departures',
        b: 'Build failures',
        c: 'Coordination time',
        e: 'Issue backlog',
        mmr: 200,
        tags: ['Productivity & Measurement', 'Open Source'],
        explanation: 'Joining 2022 to 2023 Copilot usage to public project data, a 2024 preprint found project-level code contributions up 5.9% while coordination time rose 8%. Peripheral developers gained less output and more coordination time than core developers.'
    },
    {
        setup: 'Seven European software companies describe their challenges as they adopt ChatGPT-era and Copilot-era generative AI tools.',
        question: 'Which adoption challenge does this study single out?',
        a: 'Securing hardware',
        b: 'Reducing latency',
        c: 'Measuring impact',
        e: 'Preventing outages',
        mmr: 200,
        tags: ['Productivity & Measurement', 'Measurement'],
        explanation: 'A multiple case study of seven European companies, with 15 interviews and longitudinal observation in 2025, found that organizations adopting generative AI named the difficulty of measuring its positive impact as a key adoption challenge.'
    },
    {
        setup: 'Two teams buy the same AI coding licenses, and one team gets much more value from them.',
        question: 'What does research say decides the difference?',
        a: 'Seat count',
        b: 'Model version',
        c: 'Organizational support',
        e: 'License tier',
        mmr: 200,
        tags: ['Productivity & Measurement', 'Adoption'],
        explanation: 'A Microsoft study with more than 500 survey responses, interviews and observation found that team-level adoption, organizational support and peer learning decide how much value developers get from AI tools. A survey of 412 professionals found governance maturity the key moderator. Buying licenses alone does not deliver the gain.'
    },
    {
        setup: 'A bank surveys thousands of its developers on AI assistant usefulness and gets widely split answers.',
        question: 'What did the follow-up interviews add?',
        a: 'Code volume',
        b: 'Acceptance rates',
        c: 'Long-term factors',
        e: 'Typing speed',
        mmr: 200,
        tags: ['Productivity & Measurement', 'Measurement'],
        explanation: 'At one bank in 2025, 2,989 survey responses disagreed on usefulness, and 11 interviews named long-term factors such as technical expertise and ownership of work. Measuring the productivity effect of AI assistants needs several measures, not one.'
    },
    {
        setup: 'Global firms adopt AI pair coding, and the productivity gain varies widely from firm to firm.',
        question: 'Which firm trait does the gain depend on?',
        a: 'Firm age',
        b: 'Office location',
        c: 'AI capabilities',
        e: 'Revenue growth',
        mmr: 200,
        tags: ['Productivity & Measurement', 'Organizations'],
        explanation: 'A 2024 cross-sectional sample of global firms found the productivity gain from AI pair coding depending on the firm\'s AI capabilities: data, skills upgrade and AI governance. The data are cross-sectional, so the link is not proven causal.'
    },
    {
        setup: 'At one company, developers use GitHub Copilot on large proprietary code bases and report their time savings.',
        question: 'Which work showed the largest reported savings?',
        a: 'Editing multi-file C++',
        b: 'Planning requirements',
        c: 'Writing documentation',
        e: 'Designing systems',
        mmr: 200,
        tags: ['Task & Setting Fit', 'Task Types'],
        explanation: 'GitHub Copilot on large proprietary code bases at one company in 2024 saved up to 50% on documentation and did poorly on C and C++ work across several files. A 2026 survey with a review found most developers reporting halved time for boilerplate and documentation. Savings shrank on planning and requirements.'
    },
    {
        setup: 'Students in coding classes use an LLM and then estimate how much it helped them learn.',
        question: 'How did their estimates compare with measured learning?',
        a: 'Fairly accurate',
        b: 'Too low',
        c: 'Too high',
        e: 'Not measurable',
        mmr: 200,
        tags: ['Learning & Skill Formation', 'Self-Assessment'],
        explanation: 'One paper with three studies in university coding classes, with 2023 to 2024 LLMs, found the self-perceived learning benefit exceeding the measured one. In 21 observed lab sessions, struggling novices with 2023 tools finished with an illusion of competence. A learner\'s sense of what the AI taught them is not a reliable guide.'
    },
    {
        setup: 'In a 2024 Java course, students get feedback on their labs from an instructor or from an LLM, on one rubric.',
        question: 'Whose feedback raised lab scores more?',
        a: 'The LLM',
        b: 'Neither one',
        c: 'The instructor',
        e: 'Both equally',
        mmr: 200,
        tags: ['Learning & Skill Formation', 'Feedback'],
        explanation: 'In a randomized study in a 2024 Java course, instructor feedback raised lab scores more than AI-generated feedback on the same rubric, and students rated it more useful. The gain held after control for initial knowledge.'
    },
    {
        setup: 'Novices program under time pressure with GitHub Copilot or with a human partner, and retest a week later.',
        question: 'Which group lost more of its first advantage?',
        a: 'Human pairs',
        b: 'Neither group',
        c: 'Copilot users',
        e: 'Both equally',
        mmr: 200,
        tags: ['Learning & Skill Formation', 'Retention'],
        explanation: 'In a small 2026 study of 22 participants, novices who programmed with Copilot did better at first, but lost more of that advantage on a retest a week later than novices who paired with a person. The human partner also had a more positive emotional effect.'
    },
    {
        setup: 'A first-year object-oriented course lets some students use 2023 ChatGPT on their practical assignments.',
        question: 'How did their assignment grades and midterms compare?',
        a: 'Clearly higher grades',
        b: 'Clearly lower grades',
        c: 'Similar grades overall',
        e: 'Higher midterms only',
        mmr: 200,
        tags: ['Learning & Skill Formation', 'Course Outcomes'],
        explanation: 'A controlled experiment with 182 first-year students, with 2023 to 2024 ChatGPT, found that ChatGPT use on practical assignments made no significant difference to assignment grades or midterm results. Access alone did not raise learning.'
    },
    {
        setup: 'Across a semester of introductory programming, researchers track which novices turn to ChatGPT-era AI early and often.',
        question: 'Which novices tended to use AI less or later?',
        a: 'Weaker students',
        b: 'Anxious students',
        c: 'Confident students',
        e: 'Disorganized students',
        mmr: 200,
        tags: ['Learning & Skill Formation', 'Self-Efficacy'],
        explanation: 'A repeated-measures study across a 2024 semester found that novices with higher self-efficacy, lower fear of failure or higher prior grades used AI less or later and rated it less useful. Their self-regulation strategies did not predict AI use. The data are correlational.'
    },
    {
        setup: 'Developers do code-understanding tasks with an in-IDE GPT-3.5-turbo explanation plugin or with web search.',
        question: 'Which one helped them understand the code more?',
        a: 'The web search',
        b: 'Neither tool',
        c: 'The plugin',
        e: 'Both equally',
        mmr: 200,
        tags: ['Comprehension & Onboarding', 'Code Explanations'],
        explanation: 'In a 2023 study with 32 participants, an in-IDE GPT-3.5-turbo explanation plugin helped more with code-understanding tasks than web search, and the benefit differed between students and professionals. The tasks were short.'
    },
    {
        setup: 'Novice programmers summarize code with AI help while an eye tracker records where they look.',
        question: 'What happened to the quality of their summaries?',
        a: 'Clearly better',
        b: 'Clearly worse',
        c: 'Essentially unchanged',
        e: 'Much shorter',
        mmr: 200,
        tags: ['Comprehension & Onboarding', 'Code Summaries'],
        explanation: 'A 2026 eye-tracking study found that AI help changed where novices looked in the code and lengthened their summaries without changing summary quality. The least experienced novices asked for a summary outright instead of asking about the code.'
    },
    {
        setup: 'Developers share ChatGPT conversations in GitHub issues, and researchers judge which ones helped resolve the issue.',
        question: 'Which conversations were among the least helpful?',
        a: 'Code generation',
        b: 'Library recommendations',
        c: 'Code explanations',
        e: 'Simple scoped issues',
        mmr: 200,
        tags: ['Comprehension & Onboarding', 'Issue Resolution'],
        explanation: 'In 686 developer conversations with ChatGPT shared in GitHub issues, 2023 to 2024, only 62% helped resolve the issue. Conversations that asked for code explanations were among the least helpful, while code generation and library recommendations on simple, well-scoped issues helped most.'
    },
    {
        setup: 'Developers finish a task with an assistant, then answer technical questions about the code they just wrote.',
        question: 'How did they score against developers without one?',
        a: 'About 12% higher',
        b: 'About the same',
        c: 'About 12% lower',
        e: 'About 50% lower',
        mmr: 200,
        tags: ['Comprehension & Onboarding', 'Code Ownership'],
        explanation: 'In an experiment with 69 students and professionals using a 2024 to 2025 Copilot-class assistant, task completeness more than doubled with AI while scores on technical questions about the code fell by 12.5%. A second study found the AI-steered developers fastest and least comprehending.'
    },
    {
        setup: 'Students report how many tasks they hand to AI and how they check the code it returns.',
        question: 'Which belief predicts less line-by-line checking?',
        a: 'AI often errs',
        b: 'Checking builds skill',
        c: 'Checking is unnecessary',
        e: 'Errors are costly',
        mmr: 200,
        tags: ['Workload & Reliance', 'Verification'],
        explanation: 'Among 294 computer-science students in 2026, those who believed further checking of AI code was unnecessary checked it line by line less and practised less without AI. The number of tasks they handed to AI said nothing about their checking. Cross-sectional and self-reported.'
    },
    {
        setup: 'Surveys of developers model how adopting generative AI relates to burnout through job demands and resources.',
        question: 'What buffered the rise in burnout?',
        a: 'Heavier AI use',
        b: 'Longer hours',
        c: 'Organizational support',
        e: 'Fewer meetings',
        mmr: 200,
        tags: ['Workload & Reliance', 'Burnout'],
        explanation: 'A 2025 survey of 442 developers found that adopting generative AI raised burnout through added job demands, and that job resources and organizational support buffered the effect. In 683 young technology professionals, AI use raised technology stress, then burnout, then turnover intention. Both surveys are cross-sectional.'
    },
    {
        setup: 'A human peer joins a programmer who works with an AI assistant, which forms a group of three.',
        question: 'What happened to reliance on AI-generated code?',
        a: 'It rose',
        b: 'It held',
        c: 'It fell',
        e: 'It doubled',
        mmr: 200,
        tags: ['Workload & Reliance', 'Pair Programming'],
        explanation: 'In a 2026 within-subjects study with 20 participants, adding a human peer to a human-AI pair cut reliance on AI-generated code and raised collaborative learning and social presence. The effect was strongest when the AI was shared, which raised the felt responsibility to understand a suggestion first.'
    },
    {
        setup: 'A 2025 survey of 238 developers models what predicts their adoption of generative AI tools.',
        question: 'What predicted adoption intention together with trust?',
        a: 'Team size',
        b: 'Salary level',
        c: 'Cognitive style',
        e: 'Years of tenure',
        mmr: 200,
        tags: ['Productivity & Measurement', 'Adoption'],
        explanation: 'Structural equation modeling on 238 developers at GitHub and Microsoft, 2025, found trust together with cognitive style predicting adoption intention and then reported use. Risk tolerance, technophilic motivation and computer self-efficacy shaped adoption. Tools not named, self-report.'
    },
    {
        setup: 'A 2025 practitioner survey asks organizations how they adopt generative AI in software work.',
        question: 'What did organizations institutionalize most?',
        a: 'Formal training',
        b: 'AI governance',
        c: 'Tool access',
        e: 'Impact measurement',
        mmr: 200,
        tags: ['Productivity & Measurement', 'Organizations'],
        explanation: 'A 2025 practitioner survey, a preprint with tools not named, found organizations institutionalizing tool access more than training or governance, and objective measurement of productivity and quality rare.'
    },
    {
        setup: 'An IBM report says many developers who used watsonx Code Assistant in 2024 report a net productivity gain.',
        question: 'What does the same study say about every user?',
        a: 'All benefited equally',
        b: 'All gained measurably',
        c: 'Most, not all',
        e: 'All lost time',
        mmr: 200,
        tags: ['Productivity & Measurement', 'Self-Estimates'],
        explanation: 'Surveys of 669 IBM developers and 15 usability sessions with watsonx Code Assistant in 2024 found a net productivity increase reported often, but not every user experienced the benefit. The gains are perceived, not measured.'
    },
    {
        setup: 'Two firms buy the same AI pair-coding tool in 2024, and one gains far more productivity.',
        question: 'What does a cross-firm study tie the gain to?',
        a: 'Licenses alone',
        b: 'Office location',
        c: 'AI capabilities',
        e: 'Company age',
        mmr: 200,
        tags: ['Productivity & Measurement', 'Organizations'],
        explanation: 'A cross-sectional sample of global firms in 2024 found the productivity gain from AI pair coding depending on the firm\'s AI capabilities: data, skills upgrade and AI governance. Buying the same licenses does not buy the same gain.'
    },
    {
        setup: 'Requirements engineering professionals at one manufacturer use generative AI on tasks of varying complexity in 2026.',
        question: 'Where did AI raise requirements quality most?',
        a: 'Complex tasks',
        b: 'Medium tasks',
        c: 'Simpler tasks',
        e: 'Complex and medium',
        mmr: 200,
        tags: ['Task & Setting Fit', 'Requirements'],
        explanation: 'An online experiment with 41 requirements engineering professionals at one manufacturing company, 2026, found generative AI cutting task time at every complexity level and raising requirements quality mainly on the simpler tasks. Not randomized, tool not named.'
    },
    {
        setup: 'German developers interviewed and surveyed in 2026 name the barriers to using generative AI in their work.',
        question: 'What was the largest barrier?',
        a: 'Licence cost',
        b: 'Slow responses',
        c: 'Limited context',
        e: 'Language support',
        mmr: 200,
        tags: ['Task & Setting Fit', 'Context'],
        explanation: '18 interviews and a survey of 109 German developers, 2026, tools not named, found limited awareness of project context the largest barrier. Experience level moderated the perceived benefit, and organization size shaped tool choice.'
    },
    {
        setup: 'Users of NetLogo, a niche agent-based modeling language, try ChatGPT and a purpose-built assistant in 2024.',
        question: 'Who reported more benefit from the LLM assistant?',
        a: 'The novices',
        b: 'Both equally',
        c: 'The experts',
        e: 'Neither group',
        mmr: 200,
        tags: ['Task & Setting Fit', 'Languages'],
        explanation: '30 interviews with users of ChatGPT and a purpose-built NetLogo assistant, 2024, GPT-era models, found experts reporting more benefit than novices and more willing to adopt it. The authors trace the gap to knowledge that novices lack. Perceived benefit only.'
    },
    {
        setup: 'You analyze developer conversations with ChatGPT that were shared on GitHub from 2023 to 2024.',
        question: 'Which activities did they serve far more than others?',
        a: 'Requirements and design',
        b: 'Testing and deployment',
        c: 'Implementation and maintenance',
        e: 'Planning and documentation',
        mmr: 200,
        tags: ['Task & Setting Fit', 'Task Types'],
        explanation: '2,547 shared ChatGPT conversation links, May 2023 to June 2024, were short and task-focused and served implementation and maintenance far more than other activities. Code generation and code modification were the most common tasks. Observational, shared conversations only.'
    },
    {
        setup: 'In a 2024 study, college students get ChatGPT either with guiding prompts or with no guidance.',
        question: 'What did the unguided students tend to do?',
        a: 'Debug it themselves',
        b: 'Ask deeper questions',
        c: 'Paste in code',
        e: 'Code it themselves',
        mmr: 200,
        tags: ['Learning & Skill Formation', 'Usage Patterns'],
        explanation: 'A randomized 2024 study with 30 college students found those given guiding prompts writing and debugging code themselves and asking more complex questions, while unguided students pasted their code into ChatGPT and asked new questions there. Small.'
    },
    {
        setup: 'Learners solve Python graphing problems with ChatGPT in a 2024 quasi-experiment.',
        question: 'Which factor did not predict their success?',
        a: 'AI literacy',
        b: 'Language knowledge',
        c: 'Usage intention',
        e: 'Literacy and knowledge',
        mmr: 200,
        tags: ['Learning & Skill Formation', 'Performance'],
        explanation: 'A 2024 quasi-experiment on Python graphing tasks with ChatGPT found problem-solving success depending on AI literacy and knowledge of the programming language, not on how much learners intended to use it. Learners, not professionals.'
    },
    {
        setup: 'An undergraduate class gets structured guidance on how to use an LLM for its assignments in 2023 to 2024.',
        question: 'What happened to pasting whole assignment questions?',
        a: 'It rose',
        b: 'It doubled',
        c: 'It fell',
        e: 'It stayed level',
        mmr: 200,
        tags: ['Learning & Skill Formation', 'Course Design'],
        explanation: 'A classroom study with 145 undergraduates and an experiment with 356 online participants, 2023 to 2024, GPT-era models, found structured guidance cutting random queries and the pasting of whole assignment questions. Direct LLM answers improved performance only marginally.'
    },
    {
        setup: 'Developers new to an open-source project use a project-specific LLM question-answering tool in 2025.',
        question: 'What did the tool help them write better?',
        a: 'Commit messages',
        b: 'Release notes',
        c: 'Resolution plans',
        e: 'Code reviews',
        mmr: 200,
        tags: ['Comprehension & Onboarding', 'Open Source'],
        explanation: 'A 2025 case study on two open-source projects and an experiment with 10 developers found an author-built project-specific question-answering tool helping newcomers write better plans for resolving real issues. Small, model not named.'
    },
    {
        setup: 'Developers debug an unfamiliar Java codebase with code tours written by open-weight LLMs in 2026.',
        question: 'Which perceived author raised their trust?',
        a: 'AI authors',
        b: 'Neither author',
        c: 'Human authors',
        e: 'Both equally',
        mmr: 200,
        tags: ['Comprehension & Onboarding', 'Code Explanations'],
        explanation: 'A 2026 think-aloud study with 26 developers, a preprint, found developers trusting tour descriptions they believed a human wrote more than the ones they believed were AI-generated. The tours came from open-weight LLMs on real Java bugs.'
    },
    {
        setup: 'An LLM grades students\' plain-English code explanations in 2025 by generating code from them.',
        question: 'How did some students change their explanations?',
        a: 'Stated the purpose',
        b: 'Added test cases',
        c: 'Recited the code',
        e: 'Drew flow diagrams',
        mmr: 200,
        tags: ['Comprehension & Onboarding', 'Assessment'],
        explanation: '177 attempts from 21 students on four explain-in-plain-English exercises, 2025, found some students dropping the purpose and reciting the code line by line once an LLM graded by generating code. Some misconceptions were reinforced. Small, LLM not named.'
    },
    {
        setup: 'First-year computing students get either one generic LLM explanation of a program or several aspect-focused ones in 2026.',
        question: 'How did comprehension accuracy compare?',
        a: 'Generic was higher',
        b: 'Both were equal',
        c: 'Several were higher',
        e: 'Several were lower',
        mmr: 200,
        tags: ['Comprehension & Onboarding', 'Code Explanations'],
        explanation: 'A randomized 2026 study with 971 first-year computing students, a preprint, found several aspect-focused LLM explanations raising open-ended comprehension accuracy by about 7.7% over one generic explanation, with no rise in cognitive load. Both arms used an LLM.'
    },
    {
        setup: 'Novices program under time pressure with AI-driven development environments in a 2026 study.',
        question: 'What did following the AI go with?',
        a: 'Weaker performance',
        b: 'Lower trust',
        c: 'Stronger performance',
        e: 'More errors',
        mmr: 200,
        tags: ['Workload & Reliance', 'Trust'],
        explanation: 'A 2026 preprint with 27 novices at two sites found that trust did not predict how much they followed the AI tool. Following it went with stronger performance, and stronger performance raised trust. Small.'
    },
    {
        setup: 'A 2026 survey asks working developers with under four years of experience about their generative AI use.',
        question: 'What did their AI use raise?',
        a: 'Job satisfaction',
        b: 'Team conflict',
        c: 'Cognitive offloading',
        e: 'AI literacy',
        mmr: 200,
        tags: ['Workload & Reliance', 'Offloading'],
        explanation: 'A 2026 survey of 96 novice developers found generative AI use raising cognitive offloading with no significant direct effect on job satisfaction. AI literacy strengthened the link between offloading and critical thinking. Cross-sectional and self-reported.'
    },
    {
        setup: 'A 2025 study collects 936 examples from 319 knowledge workers who use generative AI.',
        question: 'Which confidence went with less critical thinking?',
        a: 'Confidence in self',
        b: 'Neither kind',
        c: 'Confidence in AI',
        e: 'Both kinds',
        mmr: 200,
        tags: ['Workload & Reliance', 'Verification'],
        explanation: 'A 2025 study of 319 knowledge workers and 936 examples found that more confidence in generative AI went with less critical thinking on AI-assisted tasks, and more self-confidence went with more. Not developers only, self-report.'
    },
    {
        setup: 'Researchers model in 2023 why software engineers first adopt ChatGPT-era generative AI tools.',
        question: 'What drove early adoption more than perceived usefulness?',
        a: 'Social pressure',
        b: 'Management mandates',
        c: 'Workflow compatibility',
        e: 'Vendor marketing',
        mmr: 200,
        tags: ['Productivity & Measurement', 'Adoption'],
        explanation: 'A survey of 100 engineers to build the model and 183 to validate it, 2023, found early adoption of generative AI driven mainly by compatibility with existing workflows, more than by perceived usefulness or social factors. Early adoption only.'
    },
    {
        setup: 'Three field randomized trials at three firms give 4,867 developers a 2022 to 2023 code completion tool.',
        question: 'What did access do to completed tasks?',
        a: 'Rose about 5%',
        b: 'Rose about 80%',
        c: 'Rose about 25%',
        e: 'Fell about 10%',
        mmr: 200,
        tags: ['Productivity & Measurement', 'Measurement'],
        explanation: 'Pooled across three field randomized trials with 4,867 developers and Copilot-era code completion, access raised completed tasks by 26.08%, with a standard error of 10.3 points and results varying between firms.'
    },
    {
        setup: 'A 2025 survey of 868 scientists who program asks how productive their AI assistants make them.',
        question: 'Who reported the highest perceived productivity?',
        a: 'Expert programmers',
        b: 'Careful reviewers',
        c: 'Inexperienced users',
        e: 'Rigorous testers',
        mmr: 200,
        tags: ['Productivity & Measurement', 'Self-Estimates'],
        explanation: '868 scientists who program, 2025, mostly with general-purpose chat tools, reported productivity following how much generated code they accepted. It was highest among inexperienced users and those who skip tests, review and version control. Perceived, not measured.'
    },
    {
        setup: 'Over four months of early 2026, Microsoft engineers adopt the coding agents Claude Code and GitHub Copilot CLI.',
        question: 'How many more pull requests did adopters merge?',
        a: 'About 2% more',
        b: 'About 90% more',
        c: 'About 24% more',
        e: 'About 10% fewer',
        mmr: 200,
        tags: ['Productivity & Measurement', 'Adoption'],
        explanation: 'A preprint on a four-month rollout to tens of thousands of Microsoft engineers in early 2026 found adopters merging about 24% more pull requests. Merged pull requests are an output proxy, not a measure of value.'
    },
    {
        setup: 'Google engineers do one enterprise task with and without 2024 internal AI tools in a randomized trial.',
        question: 'Which engineers gained the most speed?',
        a: 'Most email hours',
        b: 'Most meeting hours',
        c: 'Most coding hours',
        e: 'Most design hours',
        mmr: 200,
        tags: ['Task & Setting Fit', 'Context'],
        explanation: 'A randomized trial with 96 Google engineers on one enterprise task, 2024 internal tools, found those who spent more hours a day on code-related work gaining more speed from AI. The overall gain was about 21%, with a wide interval.'
    },
    {
        setup: 'Engineers translate Java to Python with help from a 2021 code translation model that makes mistakes.',
        question: 'What changed their work more than better translations?',
        a: 'Longer code comments',
        b: 'Faster model responses',
        c: 'Several candidate translations',
        e: 'Stricter style rules',
        mmr: 200,
        tags: ['Task & Setting Fit', 'Task Types'],
        explanation: '32 software engineers with a 2021 code translation model, before chat assistants, made fewer errors with imperfect AI translations than alone, and seeing several candidate translations changed the work more than better ones did. One study.'
    },
    {
        setup: 'Researchers observe 24 professional engineers using ChatGPT in their own work for one week in 2023.',
        question: 'How often did they ask for ready-to-use code?',
        a: 'More than guidance',
        b: 'Same as guidance',
        c: 'Less than guidance',
        e: 'Above all else',
        mmr: 200,
        tags: ['Task & Setting Fit', 'Usage Patterns'],
        explanation: '24 professionals observed over one week of their own work with 2023 ChatGPT used it more often for guidance on how to solve a task or to learn a topic than to generate ready-to-use code. Small and short.'
    },
    {
        setup: 'Data scientists rate AI code recommendations from a research assistant tool across different analysis tasks.',
        question: 'Between which tasks did acceptance differ significantly?',
        a: 'Cleaning and plotting',
        b: 'Loading and exporting',
        c: 'Descriptive and predictive',
        e: 'Short and long',
        mmr: 200,
        tags: ['Task & Setting Fit', 'Task Types'],
        explanation: 'One mixed-methods study with a research assistant interface, 2025, model not named, found the acceptance and usefulness of AI code recommendations differing significantly between descriptive and predictive data science tasks.'
    },
    {
        setup: 'Early-career engineers adopt agentic coding assistants without structured mentorship in a 200-engineer organization.',
        question: 'How fast did they reach competency?',
        a: 'Faster than before',
        b: 'Same as before',
        c: 'Slower than before',
        e: 'Twice as fast',
        mmr: 200,
        tags: ['Learning & Skill Formation', 'Mentorship'],
        explanation: 'A 14-month quasi-experiment in one 200-engineer organization, 2025 to 2026, tools not named, found engineers without structured mentorship taking longer to reach competency than pre-AI baselines, and a mentorship programme cutting that time. Not randomized, effects preliminary.'
    },
    {
        setup: 'Python course novices get AI help, and some also receive process-oriented metacognitive prompts during the work.',
        question: 'Which outcome did the metacognitive prompts improve?',
        a: 'Typing speed',
        b: 'Lecture attendance',
        c: 'Task performance',
        e: 'Only confidence',
        mmr: 200,
        tags: ['Learning & Skill Formation', 'Tutoring Design'],
        explanation: 'Two randomized trials, 2026, with 40 students using customized ChatGPT and 122 undergraduates with an AI agent prompting from activity logs, found process-oriented metacognitive prompts improving novices\' planning, debugging and task performance. Learners, not professionals.'
    },
    {
        setup: 'Two surveys ask programming students how often they use an AI chatbot and compare that with course results.',
        question: 'Did heavier chatbot use predict better results?',
        a: 'Strongly positive',
        b: 'Mildly positive',
        c: 'Negative or absent',
        e: 'Positive for experts',
        mmr: 200,
        tags: ['Learning & Skill Formation', 'Course Outcomes'],
        explanation: '231 students in an object-oriented course, 2023 to 2024 chatbots, showed a negative correlation, and in 855 students in 2025 usage and perceptions explained under 1% of final scores. Cross-sectional, so weaker students may simply use more.'
    },
    {
        setup: 'Interview studies ask developers what changes when they consult AI instead of their colleagues.',
        question: 'Which team practice do they say suffers?',
        a: 'Release cadence',
        b: 'Test coverage',
        c: 'Peer mentoring',
        e: 'Sprint planning',
        mmr: 200,
        tags: ['Comprehension & Onboarding', 'Team Learning'],
        explanation: 'Three interview studies, 2025 to 2026, with 11 to 30 professionals each and ChatGPT-era and Copilot-era assistants, found consulting AI instead of colleagues reported as weakening peer learning, mentoring and team communication. Perceptions, not measured outcomes.'
    },
    {
        setup: 'Developers answer cross-codebase questions with an AI agent that traces program flow or with plain AI question answering.',
        question: 'Which tool left them more familiar with the flow?',
        a: 'The plain tool',
        b: 'Both equally',
        c: 'The tracing agent',
        e: 'Neither tool',
        mmr: 200,
        tags: ['Comprehension & Onboarding', 'Comprehension'],
        explanation: 'One lab study, 2025, with a research tool on 2024 to 2025 models, found an agent returning annotated traces helping developers answer cross-codebase questions faster and leaving them more familiar with the flow than a plain AI question-answering tool.'
    },
    {
        setup: 'Undergraduates add features to a legacy web application they have never seen, some with 2024 to 2025 Copilot.',
        question: 'What did Copilot do to speed and understanding?',
        a: 'Faster, deeper understanding',
        b: 'Slower, deeper understanding',
        c: 'Faster, same understanding',
        e: 'Slower, same understanding',
        mmr: 200,
        tags: ['Comprehension & Onboarding', 'Onboarding'],
        explanation: 'Two small studies with 2024 to 2025 Copilot found undergraduates 34.9% faster on a legacy web application and graduate students faster with no comprehension gain. In an unfamiliar codebase the assistant sped up feature work without improving understanding.'
    },
    {
        setup: 'A 2022 web development e-book offers GPT-3 code explanations, and researchers log how much students use them.',
        question: 'Besides code complexity, what shaped how often they used them?',
        a: 'Browser choice',
        b: 'Screen size',
        c: 'Snippet length',
        e: 'Day of week',
        mmr: 200,
        tags: ['Comprehension & Onboarding', 'Code Explanations'],
        explanation: 'In one 2022 web development course, most students rated GPT-3 code explanations in the e-book helpful, and their use varied with code complexity, snippet length and explanation type. Perceived help, not measured comprehension.'
    },
    {
        setup: 'A 2025 survey of 415 practitioners compares frequent AI users with others on the SPACE framework.',
        question: 'What did frequent use leave unchanged?',
        a: 'Task speed',
        b: 'Review load',
        c: 'Team collaboration',
        e: 'Output volume',
        mmr: 200,
        tags: ['Workload & Reliance', 'Review Load'],
        explanation: 'A 2025 survey of 415 practitioners on the SPACE framework and a Microsoft study of more than 500 developers found frequent AI users faster with more output, offset by heavier review load and verification effort, while collaboration did not change. Self-report.'
    },
    {
        setup: 'Researchers read 74,998 IDE chat messages from developers using Cursor and GitHub Copilot in 2025 to 2026.',
        question: 'How do developers refine the AI\'s output?',
        a: 'In one pass',
        b: 'At the end',
        c: 'Step by step',
        e: 'By hand',
        mmr: 200,
        tags: ['Workload & Reliance', 'Offloading'],
        explanation: '74,998 messages from 11,579 sessions by 899 developers with Cursor and GitHub Copilot, 2025 to 2026, show developers handing diagnosis, comprehension and validation to the AI and refining its output step by step. Descriptive.'
    },
    {
        setup: 'Undergraduates work with a 2025 to 2026 chatbot that carries planted errors, and researchers measure their trust.',
        question: 'How well did trusting students spot the errors?',
        a: 'Much better',
        b: 'Slightly better',
        c: 'Less well',
        e: 'Equally well',
        mmr: 200,
        tags: ['Workload & Reliance', 'Trust'],
        explanation: '432 undergraduates with a 2025 to 2026 chatbot carrying planted errors showed higher trust going with worse discrimination between correct and incorrect suggestions, so they accepted more wrong ones. Students, not professionals.'
    },
    {
        setup: 'Developers using AI coding tools make 180% more commits in a study of over 100,000 developers.',
        question: 'How did the rise in projects compare with commits?',
        a: 'Far larger',
        b: 'Equally large',
        c: 'Far smaller',
        e: 'Slightly larger',
        mmr: 200,
        tags: ['Productivity & Measurement', 'Measurement'],
        explanation: 'A matched event study of over 100,000 developers with usage telemetry, across AI coding tool generations to 2026, found a 180% rise in commits becoming 50% more projects and 30% more releases. Gains attenuate along the chain.'
    },
    {
        setup: 'Participants, 95% of them professional, add a feature to an unfamiliar Java web application in 2026.',
        question: 'What time gain did habitual AI users reach?',
        a: 'About 5%',
        b: 'About 15%',
        c: 'About 56%',
        e: 'About 95%',
        mmr: 200,
        tags: ['Productivity & Measurement', 'Measurement'],
        explanation: '151 participants, 95% professional, 2026, with assistants such as Copilot and Cursor, cut median completion time by 30.7% with AI, and habitual AI users gained an estimated 55.9%. Phase 1 is observational.'
    },
    {
        setup: 'One company rolls out GitHub Copilot and tracks surveys, usage data and engineering metrics.',
        question: 'What happened to the hours engineers worked?',
        a: 'They rose',
        b: 'They doubled',
        c: 'They fell',
        e: 'They held',
        mmr: 200,
        tags: ['Productivity & Measurement', 'Measurement'],
        explanation: 'A field study of one enterprise GitHub Copilot rollout, published 2026, found engineers reporting more motivation and perceived skill and working fewer hours, while monthly pull requests and lines of code did not rise significantly.'
    },
    {
        setup: 'Seventy-two practitioners rate in 2025 how reliable generative AI is across their work.',
        question: 'Which use did they rate the hardest?',
        a: 'Documentation work',
        b: 'Simple boilerplate',
        c: 'Complex generation',
        e: 'Code formatting',
        mmr: 200,
        tags: ['Task & Setting Fit', 'Task Types'],
        explanation: 'A 2025 survey of 72 practitioners, a preprint with tools not named, found documentation rated the most reliable use of generative AI, and complex code generation and debugging the hardest. Self-report.'
    },
    {
        setup: 'Twenty-four programmers try Python tasks with an autocomplete assistant, a chat assistant, or only a browser.',
        question: 'How did the chat assistant compare with the browser?',
        a: 'Less productive',
        b: 'Equally productive',
        c: 'More productive',
        e: 'Far less productive',
        mmr: 200,
        tags: ['Task & Setting Fit', 'Interaction Modes'],
        explanation: '24 programmers with 2022 to 2023 Copilot autocomplete and a GPT-3 chat interface were more productive with either assistant than with a web browser alone, and each assistant produced its own usage pattern. One small study.'
    },
    {
        setup: 'A 2023 survey of 481 programmers asks which activities they most want an AI assistant to take.',
        question: 'Which artifacts besides tests do they want to delegate?',
        a: 'Architecture diagrams',
        b: 'Deployment scripts',
        c: 'Natural-language docs',
        e: 'Database schemas',
        mmr: 200,
        tags: ['Task & Setting Fit', 'Delegation'],
        explanation: 'A survey of 481 programmers on five activities, 2023 assistants, found them most wanting to delegate tests and natural-language artifacts such as docstrings, and naming trust, company policy and missing project context as reasons not to use an assistant.'
    },
    {
        setup: 'A grounded theory of 20 programmers using 2022 Copilot names two modes of interaction.',
        question: 'Which mode did developers use most?',
        a: 'Exploration mode',
        b: 'Review mode',
        c: 'Acceleration mode',
        e: 'Teaching mode',
        mmr: 200,
        tags: ['Task & Setting Fit', 'Usage Patterns'],
        explanation: 'A grounded theory of 20 programmers with 2022 Copilot found acceleration and exploration modes, and a 2023 survey of 410 developers found assistants used mostly to go faster on known work and much less to brainstorm.'
    },
    {
        setup: 'A meta-analysis and two trials study what AI assistance does for programming learners.',
        question: 'What rises with AI help that learning does not?',
        a: 'Conceptual understanding',
        b: 'Code comprehension',
        c: 'Task performance',
        e: 'Knowledge retention',
        mmr: 200,
        tags: ['Learning & Skill Formation', 'Performance'],
        explanation: 'A meta-analysis of learning outcomes, g = 0.14 with an interval crossing zero, a randomized trial with 275 students and 2024 to 2025 ChatGPT, and a 2025 Copilot study agree: exercise scores rise while knowledge gain and comprehension do not.'
    },
    {
        setup: 'Students over a semester pair with Copilot and ChatGPT, with a classmate, or work alone.',
        question: 'How did motivation compare with working alone?',
        a: 'Lower with AI',
        b: 'Equal both ways',
        c: 'Higher with AI',
        e: 'Lower at first',
        mmr: 200,
        tags: ['Learning & Skill Formation', 'Pairing'],
        explanation: '234 undergraduates over two years, GPT-3.5 Turbo in 2023 and Claude 3 Opus in 2024, performed better and were more motivated pairing with AI than alone, but felt less collaboration and social presence than with a human partner.'
    },
    {
        setup: 'In a 2025 course, learners act as teachers for a ChatGPT tutee agent.',
        question: 'What happened to the readability of their code?',
        a: 'It worsened',
        b: 'It stalled',
        c: 'It improved',
        e: 'It collapsed',
        mmr: 200,
        tags: ['Learning & Skill Formation', 'Tutoring Design'],
        explanation: 'A 2025 quasi-experiment with ChatGPT as a teachable agent found students gaining more programming knowledge and writing more readable code, but their error-correction skill did not improve. Learners, not professionals.'
    },
    {
        setup: 'Industrial developers log in 2025 to 2026 whom they ask for help, AI or teammates.',
        question: 'Which need still sends them to teammates?',
        a: 'Syntax lookup questions',
        b: 'Error message decoding',
        c: 'Mentorship and context',
        e: 'API signature checks',
        mmr: 200,
        tags: ['Comprehension & Onboarding', 'Team Learning'],
        explanation: '30 industrial developers by experience sampling and 131 by survey, 2025 to 2026, turned to generative AI instead of teammates for low-level technical questions and still sought colleagues for context, mentorship and social connection.'
    },
    {
        setup: 'Developers explore code with a hierarchical map linked to LLM explanations in a 2025 study.',
        question: 'Compared with chat alone, what did the map improve?',
        a: 'Typing speed',
        b: 'Build times',
        c: 'Code comprehension',
        e: 'Test coverage',
        mmr: 200,
        tags: ['Comprehension & Onboarding', 'Tooling'],
        explanation: 'A within-subjects study with 16 participants against a widely used chat assistant, 2026, and a user study with 15 developers, 2025, found LLM explanations paired with an interactive code map improving comprehension. Author-built tools, models not named.'
    },
    {
        setup: 'Interns and junior developers describe in 2026 when they use AI help instead of working manually.',
        question: 'Which factor mattered more than deadlines?',
        a: 'Team policy',
        b: 'Tool cost',
        c: 'Output verifiability',
        e: 'Peer usage',
        mmr: 200,
        tags: ['Comprehension & Onboarding', 'Onboarding'],
        explanation: '13 interns and junior developers interviewed in 2026, a preprint, chose AI help or manual work by whether they could check the result, more than by deadline or task complexity. Self-report from one small sample.'
    },
    {
        setup: 'Programmers use 2022 Copilot on tasks and later explain the trouble they had.',
        question: 'What could they often not do with its snippets?',
        a: 'Copying or pasting',
        b: 'Saving or sharing',
        c: 'Understanding or debugging',
        e: 'Reading or scrolling',
        mmr: 200,
        tags: ['Comprehension & Onboarding', 'Comprehension'],
        explanation: 'A within-subjects study with 24 participants and 2022 Copilot found programmers often unable to understand, edit or debug its snippets, which hindered their task solving. Most still preferred to use it. Small, and an early generation.'
    },
    {
        setup: 'Developers pair with GitHub Copilot or with a human partner on one task in 2025.',
        question: 'How closely did they scrutinize Copilot\'s suggestions?',
        a: 'More closely',
        b: 'Equally closely',
        c: 'Less closely',
        e: 'Line by line',
        mmr: 200,
        tags: ['Workload & Reliance', 'Collaboration'],
        explanation: 'One 2025 study of developer pairs without AI against single developers with GitHub Copilot found Copilot\'s suggestions accepted with less scrutiny than a human partner\'s, while knowledge transfer happened about as often.'
    },
    {
        setup: 'Scientists who write code report in 2025 how they verify what an AI produced.',
        question: 'Which checks did they rarely use?',
        a: 'Code execution',
        b: 'Output reading',
        c: 'Automated tests',
        e: 'Manual runs',
        mmr: 200,
        tags: ['Workload & Reliance', 'Verification'],
        explanation: '527 free-text accounts from a 2025 survey of researchers who code found that most simply run AI-written code, with automated tests and review by another person rare, and less experienced programmers trusting the AI more than themselves.'
    },
    {
        setup: 'Experienced AI users in 2026 interviews describe whether the tools gave them free time.',
        question: 'How do they describe their working life?',
        a: 'Freer and faster',
        b: 'Slower, not freer',
        c: 'Faster, not freer',
        e: 'Slower and busier',
        mmr: 200,
        tags: ['Workload & Reliance', 'Time Use'],
        explanation: '21 interviews with experienced AI users and developers in Romania, 2026, tools not named, found freed time partly absorbed by rising expectations and by learning and verification overheads, leaving them faster but not freer.'
    },
    {
        setup: 'A 2026 controlled study puts developers under time pressure while they work with AI tools.',
        question: 'By roughly how much did offloading rise?',
        a: 'About 4%',
        b: 'About 400%',
        c: 'About 43%',
        e: 'About 10%',
        mmr: 200,
        tags: ['Workload & Reliance', 'Offloading'],
        explanation: 'One controlled study with 40 developers, 2026, a preprint, found time pressure raising offloaded programming work by 43%, measured with a counterfactual of offloaded steps. Usage counts and self-reports did not detect the rise.'
    },
    {
        setup: 'A 2025 meta-analysis pools 27 effect sizes on AI coding help from labs, open-source projects and enterprises.',
        question: 'In which settings was the effect smaller?',
        a: 'Controlled lab experiments',
        b: 'Short timed tasks',
        c: 'Open-source and enterprise',
        e: 'Student lab studies',
        mmr: 200,
        tags: ['Productivity & Measurement', 'Meta-Analysis'],
        explanation: 'A meta-analysis of 23 studies and 27 effect sizes, 2019 to 2025, found a moderate effect, g = 0.33, larger in controlled experiments and smaller in open-source and enterprise settings, with substantial heterogeneity.'
    },
    {
        setup: 'Before a 2025 trial, outside experts predict how much AI tools will speed up experienced open-source developers.',
        question: 'What speed-up did the experts forecast?',
        a: 'About 38% slower',
        b: 'About 4% faster',
        c: 'About 38% faster',
        e: 'About 19% slower',
        mmr: 200,
        tags: ['Productivity & Measurement', 'Self-Estimates'],
        explanation: 'One trial on early-2025 tools found experts forecasting about 38% faster and developers forecasting 24% faster, while the developers were measured 19% slower.'
    },
    {
        setup: 'A public-sector agile organization tracks 26,317 commits from Copilot adopters and non-users over two years.',
        question: 'How did adopters rate their own productivity?',
        a: 'Lower than before',
        b: 'Same as before',
        c: 'Higher than before',
        e: 'Unsure either way',
        mmr: 200,
        tags: ['Productivity & Measurement', 'Selection Effects'],
        explanation: 'One public-sector organization, 2023 to 2025 Copilot, found adopters more active than non-users before adoption, their commit activity unchanged after it, and their reported productivity higher. Small groups.'
    },
    {
        setup: 'In 2024, GitHub Copilot attempts 2,033 LeetCode problems that are graded easy, medium or hard.',
        question: 'What share of the hard problems did it solve?',
        a: 'About 89%',
        b: 'About 65%',
        c: 'About 43%',
        e: 'About 95%',
        mmr: 200,
        tags: ['Task & Setting Fit', 'Context'],
        explanation: 'GitHub Copilot on 2,033 LeetCode problems, 2024, scored 89.3% on easy and 43.4% on hard problems. Four 2023 assistants on 100 real Java methods fell sharply on code that depended on other classes.'
    },
    {
        setup: 'Developers share their ChatGPT conversations in GitHub issues, and each thread shows whether the issue got resolved.',
        question: 'What did the issues ChatGPT helped less with need?',
        a: 'General language syntax',
        b: 'Library API names',
        c: 'Project-specific understanding',
        e: 'Basic algorithm knowledge',
        mmr: 200,
        tags: ['Task & Setting Fit', 'Issue Resolution'],
        explanation: 'The same 686 shared conversations, 2023 to 2024 ChatGPT, found it helping most with code generation and library recommendations on simple, well-scoped issues and less on complex issues needing project-specific understanding.'
    },
    {
        setup: '16 professionals describe how they used LLM tools in their work during early 2023.',
        question: 'Which project phase got little LLM use?',
        a: 'Feature implementation',
        b: 'Code generation',
        c: 'Requirements gathering',
        e: 'Bug debugging',
        mmr: 200,
        tags: ['Task & Setting Fit', 'Usage Patterns'],
        explanation: '16 interviews with professionals who used LLM tools in early to mid 2023 found heavy use for implementation and debugging, little for requirements gathering and collaborative work, and generated code often discarded.'
    },
    {
        setup: 'One rubric grades a course over four years, two before and two after generative AI tools arrived.',
        question: 'Where on the scale did later marks cluster?',
        a: 'Near the bottom',
        b: 'In the middle',
        c: 'Near the top',
        e: 'Spread evenly',
        mmr: 200,
        tags: ['Learning & Skill Formation', 'Assessment'],
        explanation: 'One retrospective comparison of an engineering course, 2021 to 2022 against 2023 to 2025, found project scores rising and bunching near the top, so the same rubric told students apart less well. Descriptive.'
    },
    {
        setup: 'One large introductory programming course compares semesters before and during the 2023 arrival of ChatGPT.',
        question: 'What happened to presumed plagiarism overall?',
        a: 'It dropped',
        b: 'It stayed flat',
        c: 'It rose',
        e: 'It disappeared',
        mmr: 200,
        tags: ['Learning & Skill Formation', 'Academic Integrity'],
        explanation: 'One large course compared across semesters, ChatGPT 3.5 era, found presumed plagiarism rising and moving from answer sites to ChatGPT, with final-exam losses staying proportional to the amount plagiarized.'
    },
    {
        setup: 'Novices solve programming problems in a 2024 study, some with ChatGPT and some without it.',
        question: 'What did the ChatGPT group do better?',
        a: 'Gained more knowledge',
        b: 'Wrote simpler code',
        c: 'Finished more problems',
        e: 'Scored higher later',
        mmr: 200,
        tags: ['Learning & Skill Formation', 'Performance'],
        explanation: 'A randomized study with 30 sophomores, July 2024, ChatGPT on GPT-4o, found the ChatGPT group finishing more and writing more advanced code, while the group without it gained significantly more on the post-test.'
    },
    {
        setup: 'Late-2025 experiments sort the ways developers interact with an AI assistant while learning a new library.',
        question: 'How many of six interaction patterns preserved learning?',
        a: 'None of six',
        b: 'All six patterns',
        c: 'Three of six',
        e: 'One of six',
        mmr: 200,
        tags: ['Learning & Skill Formation', 'Usage Patterns'],
        explanation: 'Late-2025 randomized experiments found three of six interaction patterns preserving learning through cognitive engagement. A GPT-4 tutor that withheld answers largely removed the harm of plain chat.'
    },
    {
        setup: 'A 2025 Python course compares a graded-hint AI tool, from flowcharts to full solutions, with teaching-assistant support.',
        question: 'How did concept understanding compare?',
        a: 'Clearly higher',
        b: 'Clearly lower',
        c: 'Comparable level',
        e: 'Far lower',
        mmr: 200,
        tags: ['Learning & Skill Formation', 'Tutoring Design'],
        explanation: 'One controlled study in a Python course, 2025, a purpose-built tool, found graded scaffolds raising coding scores over teaching-assistant support, with comparable concept understanding and lower extraneous cognitive load.'
    },
    {
        setup: '603 open-source projects that adopted agents such as Cursor and Claude Code are compared with matched controls.',
        question: 'What happened to newcomer onboarding after adoption?',
        a: 'A sharp decline',
        b: 'A slight decline',
        c: 'An unchanged level',
        e: 'A sharp rise',
        mmr: 200,
        tags: ['Comprehension & Onboarding', 'Open Source'],
        explanation: 'One difference-in-differences study of 603 adopting projects against matched controls, 2025 to 2026, found no significant decline in newcomer inflow, onboarding or retention. Established projects only.'
    },
    {
        setup: 'About 1,000 students rate explanations of short code snippets, some written by GPT-3 and some by classmates.',
        question: 'Which explanations did students rate higher overall?',
        a: 'Classmates\' explanations',
        b: 'Both equally',
        c: 'AI explanations',
        e: 'Neither set',
        mmr: 200,
        tags: ['Comprehension & Onboarding', 'Code Explanations'],
        explanation: 'One course of about 1,000 students, 2023, GPT-3, found LLM-written code explanations rated easier to understand and more accurate than explanations written by students. Ratings, not measured learning.'
    },
    {
        setup: 'An undergraduate C and C++ course adds ChatGPT-enhanced feedback to error output for seven weeks.',
        question: 'Which messages did the students come to understand better?',
        a: 'Commit log messages',
        b: 'Code review comments',
        c: 'Compiler error messages',
        e: 'Linter style warnings',
        mmr: 200,
        tags: ['Comprehension & Onboarding', 'Feedback'],
        explanation: 'One controlled experiment in an undergraduate C and C++ course, 2026, ChatGPT, found enhanced error feedback improving students\' understanding of compiler error messages and the precision of their fixes over seven weeks.'
    },
    {
        setup: 'A panel study of open-source projects follows who does which work after GitHub Copilot arrives.',
        question: 'Which developers took on more code review?',
        a: 'Peripheral developers',
        b: 'New contributors',
        c: 'Core developers',
        e: 'Bot accounts',
        mmr: 200,
        tags: ['Workload & Reliance', 'Review Load'],
        explanation: 'One panel study of open-source projects around the Copilot launch, 2025 preprint, found core developers reviewing 6.5% more code while their own original code output fell 19%.'
    },
    {
        setup: 'Engineering-platform data from four companies compare Copilot users with a control group.',
        question: 'What did the size of the benefit vary by?',
        a: 'By language',
        b: 'By weekday',
        c: 'By company',
        e: 'By editor',
        mmr: 200,
        tags: ['Workload & Reliance', 'Time Allocation'],
        explanation: 'Engineering-platform data from four companies with a control group, 2023 to 2024 Copilot, found coding share down about 3%, ticket size down 16% and cycle time down 8%, with the benefit varying by company.'
    },
    {
        setup: 'A proactive AI agent starts helping from editor activity instead of waiting for a prompt.',
        question: 'How did the proactive agent affect the workflow?',
        a: 'Smoothed it',
        b: 'Left it alone',
        c: 'Disrupted it',
        e: 'Simplified it',
        mmr: 200,
        tags: ['Workload & Reliance', 'Proactive Agents'],
        explanation: 'A within-subjects study with 18 participants, 2025, an LLM design probe, found the proactive agent raising efficiency over prompt-only help but disrupting the workflow. Showing the agent\'s presence and context reduced the disruption.'
    },
    {
        setup: 'Undergraduates with an LLM assistant are compared with peers who rely on documentation and templates.',
        question: 'What did the AI-assisted students do with its output?',
        a: 'Retyped it carefully',
        b: 'Rewrote it fully',
        c: 'Copied it across',
        e: 'Mostly ignored it',
        mmr: 200,
        tags: ['Workload & Reliance', 'Offloading'],
        explanation: 'A survey of 157 undergraduates and a quasi-experiment with 20, 2026, found students with AI entering tasks through the AI, copying its output across and debugging through it. Students without it used documentation and templates.'
    },
];
exports.default = aiWorkflowMidQuestions;
