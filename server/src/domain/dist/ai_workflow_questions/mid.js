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
];
exports.default = aiWorkflowMidQuestions;
