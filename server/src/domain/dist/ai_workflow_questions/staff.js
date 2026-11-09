"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const aiWorkflowStaffQuestions = [
    {
        setup: 'Your board asks for one productivity number for AI coding tools, and the vendor quotes its controlled experiment.',
        question: 'How will the gain likely compare inside your enterprise?',
        a: 'Larger',
        b: 'Equal',
        c: 'Smaller',
        e: 'Negative',
        mmr: 400,
        tags: ['Productivity & Measurement', 'Measurement'],
        explanation: 'A meta-analysis of 23 studies found gains larger in controlled experiments and smaller in open-source and ' +
            'enterprise settings, with substantial heterogeneity. A lab number describes a bounded task under ideal ' +
            'conditions. Expect less in production, and measure your own.'
    },
    {
        setup: 'You must decide whether to renew AI coding licenses, and the only evidence is a developer survey on time saved.',
        question: 'What should you add before deciding?',
        a: 'Larger survey',
        b: 'Vendor case studies',
        c: 'Measured task times',
        e: 'Expert forecasts',
        mmr: 400,
        tags: ['Productivity & Measurement', 'Self-Estimates'],
        explanation: 'In the one trial that measured both, developers believed they were 20% faster and were measured 19% ' +
            'slower, and expert forecasts were wrong in the same direction. Reviews find positive effects stronger in ' +
            'perceived findings than in objective ones. A larger survey only measures the same belief more precisely.'
    },
    {
        setup: 'A dashboard shows that 30% of your committed code is now AI-generated.',
        question: 'What does that share tell you about productivity?',
        a: 'Strong gain evidence',
        b: 'Proportional output gain',
        c: 'Weak gain evidence',
        e: 'Proven quality loss',
        mmr: 400,
        tags: ['Productivity & Measurement', 'Population Studies'],
        explanation: 'At population scale, AI writing about 29% of new Python functions went with a 3.6% rise in quarterly ' +
            'output. Developers spend a small part of their time writing code, so a large share of generated code moves ' +
            'the whole job far less than the share suggests.'
    },
    {
        setup: 'Your developers report in a survey that AI changed little about how they edit and reuse code.',
        question: 'What does long-run editor telemetry suggest instead?',
        a: 'Nothing changed',
        b: 'Less code written',
        c: 'More code deleted',
        e: 'Less code deleted',
        mmr: 400,
        tags: ['Productivity & Measurement', 'Workflow Change'],
        explanation: 'Two years of telemetry from 800 developers showed AI users writing substantially more code and deleting ' +
            'significantly more, while a survey of the same population perceived minimal change beyond productivity. ' +
            'Self-report misses churn that the tools record.'
    },
    {
        setup: 'A safety-critical team wants juniors to learn a new framework faster by pairing them with an AI assistant from day one.',
        question: 'What does the evidence predict for their skills?',
        a: 'Faster mastery',
        b: 'Same mastery, sooner',
        c: 'Weaker debugging skills',
        e: 'Stronger reading skills',
        mmr: 400,
        tags: ['Learning & Skill Formation', 'Skill Formation'],
        explanation: 'Randomized experiments on learning a new library found that AI use impaired conceptual understanding, code ' +
            'reading and debugging, with no significant average speed gain. The authors single out safety-critical domains, ' +
            'where the people supervising AI output need exactly those skills. Productivity with AI is not a route to ' +
            'competence without it.'
    },
    {
        setup: 'Maintainers of a large open-source project fear that adopting a coding agent will drive away new contributors.',
        question: 'What do causal studies of adopting projects show?',
        a: 'Newcomers leave',
        b: 'Retention collapses',
        c: 'Newcomers stay',
        e: 'Newcomers double',
        mmr: 400,
        tags: ['Comprehension & Onboarding', 'Open Source'],
        explanation: 'Comparing 603 adopting projects with matched controls, newcomer inflow showed no significant decline, ' +
            'and onboarding and retention were unchanged. The concern is reasonable, and the data from established ' +
            'open-source projects does not support it.'
    },
    {
        setup: 'You are choosing how to evaluate a new AI coding interface across your engineering teams.',
        question: 'Which measure belongs beside task time?',
        a: 'Lines generated',
        b: 'Suggestion count',
        c: 'Verification load',
        e: 'License cost',
        mmr: 400,
        tags: ['Workload & Reliance', 'Verification'],
        explanation: 'A controlled study found AI cutting task time by 22% while stress and fatigue rose across tasks, partly ' +
            'explained by verification load: failures, churn, pauses and switches. Its authors recommend reporting ' +
            'verification load beside outcomes. Time saved writing can be spent again checking.'
    },
    {
        setup: 'Telemetry from over 100,000 developers shows commits up 180% after AI tools arrived. Your board wants a release forecast.',
        question: 'How much did releases rise in that study?',
        a: 'About 180%',
        b: 'About 120%',
        c: 'About 30%',
        e: 'About 5%',
        mmr: 400,
        tags: ['Productivity & Measurement', 'Delivery'],
        explanation: 'In a matched event study of over 100,000 developers, a 180% rise in commits became 50% more projects and ' +
            '30% more releases. The gain shrinks along the production chain, consistent with human review being the ' +
            'binding constraint. Forecast delivery from delivery data, not from activity at the keyboard.'
    },
    {
        setup: 'You plan to replace the onboarding walkthroughs that senior engineers give with AI-generated codebase explanations.',
        question: 'What does the evidence predict for newcomer comprehension?',
        a: 'Clearly higher',
        b: 'Essentially unchanged',
        c: 'Clearly lower',
        e: 'Higher, then lower',
        mmr: 400,
        tags: ['Comprehension & Onboarding', 'Comprehension'],
        explanation: 'On a legacy finance system, learners on expert-curated code tours scored 83% on comprehension quizzes ' +
            'against 57% for AI-only tours. AI code explanations are often inaccurate or unclear. Capturing the expert once ' +
            'and reusing the capture scales the walkthrough without dropping the expert.'
    },
    {
        setup: 'An executive cites a 26% gain from AI coding tools and expects it to arrive once licenses are bought.',
        question: 'How precise was that pooled estimate?',
        a: 'Tightly bounded',
        b: 'Identical across firms',
        c: 'Noisy across firms',
        e: 'Exactly replicated',
        mmr: 400,
        tags: ['Productivity & Measurement', 'Field Trials'],
        explanation: 'The 26.08% figure pools three field experiments with 4,867 developers, carries a standard error of 10.3 ' +
            'points, and comes from experiments whose results varied. A meta-analysis finds enterprise effects smaller than ' +
            'lab effects. The number is real, and it is neither precise nor automatic.'
    },
    {
        setup: 'In a 2024 enterprise trial at Google, engineers differ in how many hours a day they spend on code.',
        question: 'Which engineers gained more speed from AI?',
        a: 'Most planning hours',
        b: 'Most meeting hours',
        c: 'Most coding hours',
        e: 'Most email hours',
        mmr: 400,
        tags: ['Task & Setting Fit', 'Enterprise Trials'],
        explanation: 'In a randomized trial with 96 Google engineers on one enterprise task, with 2024 internal tools, developers who spent more hours a day on code-related work gained more speed from AI. The same trial gives a gain of about 21% with a wide interval.'
    },
    {
        setup: 'You pick which GitHub issues to try first with ChatGPT, based on 686 conversations that developers shared.',
        question: 'Which issues does that evidence favor?',
        a: 'Complex architectural issues',
        b: 'Large cross-project refactors',
        c: 'Simple, well-scoped issues',
        e: 'Urgent security fixes',
        mmr: 400,
        tags: ['Task & Setting Fit', 'Issue Resolution'],
        explanation: 'In 686 developer conversations shared in GitHub issues, 2023 to 2024 ChatGPT helped most with code generation and library recommendations on simple, well-scoped issues, and less on complex issues that need project-specific understanding. The data cover only the conversations that developers chose to share.'
    },
    {
        setup: 'You interview developers on your teams about where they deliberately limit their use of AI coding tools.',
        question: 'Where do they hold back most?',
        a: 'Writing documentation',
        b: 'Boilerplate code',
        c: 'Security-critical work',
        e: 'Test scaffolding',
        mmr: 400,
        tags: ['Task & Setting Fit', 'Accountability'],
        explanation: 'Interviews with 11 developers in teams in 2026 found that they rely on AI mainly for low-complexity, low-accountability tasks and deliberately limit it in security-critical or system-defining work, because they hold responsibility for correctness. Self-report.'
    },
    {
        setup: 'Your rollout plan quotes a 56% speed-up from a 2022 Copilot trial on a from-scratch HTTP server.',
        question: 'What gain is likelier on your enterprise tasks?',
        a: 'A larger gain',
        b: 'An equal gain',
        c: 'A smaller gain',
        e: 'A certain loss',
        mmr: 400,
        tags: ['Task & Setting Fit', 'Greenfield Tasks'],
        explanation: 'Measured speed-ups are largest on bounded greenfield tasks: 55.8% on a from-scratch HTTP server with 2022 Copilot. On a complex enterprise task with 2024 Google internal tools the gain was about 21%, with a wide interval. The two designs differ in more than task type.'
    },
    {
        setup: 'A systematic review of 39 studies, up to 2024, lists the gains that developers report from AI assistants.',
        question: 'Which reported gain is among the most common?',
        a: 'Improving system architecture',
        b: 'Reducing meeting load',
        c: 'Automating trivial tasks',
        e: 'Accelerating team hiring',
        mmr: 400,
        tags: ['Task & Setting Fit', 'Reported Gains'],
        explanation: 'A systematic review of 39 studies to 2024 lists automation of trivial and repetitive tasks among the most reported gains, and a 2025 Copilot field study found developers valuing assistants most on monotonous, repetitive and structured tasks. These are reported gains and satisfaction, not measured speed.'
    },
    {
        setup: 'Most tasks in your backlog change methods that depend on code in other classes.',
        question: 'How will assistant accuracy compare with self-contained methods?',
        a: 'Clearly higher',
        b: 'Essentially equal',
        c: 'Clearly lower',
        e: 'Slightly higher',
        mmr: 400,
        tags: ['Task & Setting Fit', 'Context'],
        explanation: 'Four 2023 assistants on 100 real Java methods lost accuracy sharply when a method depended on code outside its class, and 2024 Copilot solved 89.3% of easy LeetCode problems against 43.4% of hard ones. Accuracy falls as a task gets harder or reaches beyond the immediate class.'
    },
    {
        setup: 'You design a programming course around a generative AI tool and must choose how students use it.',
        question: 'Which approach produced better programming learning?',
        a: 'Open use',
        b: 'Peer-only use',
        c: 'Structured design',
        e: 'Answer-first use',
        mmr: 400,
        tags: ['Learning & Skill Formation', 'Course Design'],
        explanation: 'Two studies found a structured teaching design around a generative AI tool producing better programming learning than open use: 111 seventh-graders with mind maps and a chatbot in 2025, and 124 undergraduates over seven weeks in 2026, with Hedges g of 0.80 on higher-order thinking and 0.36 on programming logic.'
    },
    {
        setup: 'Since generative AI arrived, the project scores in your course have risen and bunched near the top.',
        question: 'What has happened to how well the rubric separates students?',
        a: 'Discriminates more',
        b: 'Discriminates equally',
        c: 'Discriminates less',
        e: 'Discriminates perfectly',
        mmr: 400,
        tags: ['Learning & Skill Formation', 'Assessment'],
        explanation: 'A retrospective comparison of one engineering course, 2021 to 2022 against 2023 to 2025, found project scores rising and bunching near the top after generative AI arrived, so the same rubric told students apart less well. The comparison is descriptive, with no control for other changes.'
    },
    {
        setup: 'Your organization gives agentic coding assistants to early-career engineers and decides whether to add structured mentorship.',
        question: 'What does a quasi-experiment link to mentorship?',
        a: 'Slower competency',
        b: 'Equal competency',
        c: 'Faster competency',
        e: 'Less tool use',
        mmr: 400,
        tags: ['Learning & Skill Formation', 'Mentorship'],
        explanation: 'A 14-month quasi-experiment in a 200-engineer organization, 2025 to 2026, found early-career engineers who adopted agentic assistants without structured mentorship taking longer to reach competency than before AI, while a structured mentorship programme cut that time. It was not randomized, and the effect sizes are preliminary.'
    },
    {
        setup: 'After ChatGPT 3.5 arrived, presumed plagiarism in an introductory programming course moved from answer sites to ChatGPT.',
        question: 'How did exam losses relate to the plagiarism?',
        a: 'Vanished entirely',
        b: 'Doubled in size',
        c: 'Stayed proportional',
        e: 'Reversed direction',
        mmr: 400,
        tags: ['Learning & Skill Formation', 'Academic Integrity'],
        explanation: 'Comparing semesters of one large course before and during 2023, presumed plagiarism rose and moved from answer sites to ChatGPT, and final-exam losses stayed proportional to the amount plagiarized. The loss per unit of plagiarism did not change. Plagiarism is inferred from markers.'
    },
    {
        setup: 'You set an AI policy for engineers who learn a new library, and you want their skills preserved.',
        question: 'What does the evidence say decides their learning?',
        a: 'Tool access',
        b: 'Model size',
        c: 'Interaction pattern',
        e: 'License tier',
        mmr: 400,
        tags: ['Learning & Skill Formation', 'Usage Patterns'],
        explanation: 'Late-2025 randomized experiments found three of six interaction patterns preserving learning through cognitive engagement, and a GPT-4 tutor prompted to withhold answers largely removed the harm of plain chat. How the assistant is used, not whether it is used, decides whether learning survives.'
    },
    {
        setup: 'Your engineers ask an AI assistant more and their colleagues less. Interview studies report the cost practitioners see.',
        question: 'What do practitioners say this weakens?',
        a: 'Typing speed',
        b: 'Build stability',
        c: 'Peer learning',
        e: 'Code formatting',
        mmr: 400,
        tags: ['Comprehension & Onboarding', 'Team Knowledge'],
        explanation: 'Three interview studies, 2025 to 2026, with 11 to 30 professionals each and ChatGPT-era and Copilot-era assistants, found practitioners reporting that consulting AI instead of colleagues weakens peer learning, mentoring and team communication. These are perceptions, not measured outcomes.'
    },
    {
        setup: 'Your seniors now finish entry-level tickets themselves with generative AI instead of passing them to juniors.',
        question: 'What do juniors and seniors say juniors lose?',
        a: 'Job titles',
        b: 'Tool access',
        c: 'Productive struggle',
        e: 'Meeting time',
        mmr: 400,
        tags: ['Comprehension & Onboarding', 'Junior Developers'],
        explanation: 'Interviews with 14 juniors and seniors in South Korea, and a 13-junior study, both 2026 preprints, describe generative AI absorbing entry-level tasks into senior-plus-AI workflows. That removes the productive struggle that juniors learned from. Perceptions only, assistants not named.'
    },
    {
        setup: 'You give new hires an AI assistant so they ship features in an unfamiliar legacy codebase sooner.',
        question: 'What does the assistant leave unimproved?',
        a: 'Feature speed',
        b: 'Typing volume',
        c: 'Code understanding',
        e: 'Commit count',
        mmr: 400,
        tags: ['Comprehension & Onboarding', 'Comprehension'],
        explanation: 'Two small studies with 2024 to 2025 Copilot found students faster on feature work in unfamiliar codebases, 34.9% faster on a legacy web application, with no gain in understanding of the code. Speed arrived without comprehension.'
    },
    {
        setup: 'Your developers answer cross-codebase questions with a plain AI question-answering tool or with an agent that traces program flow.',
        question: 'How did the flow-tracing agent compare?',
        a: 'Slower, less familiar',
        b: 'Faster, less familiar',
        c: 'Faster, more familiar',
        e: 'Slower, more familiar',
        mmr: 400,
        tags: ['Comprehension & Onboarding', 'Code Navigation'],
        explanation: 'In a 2025 lab study on 2024 to 2025 models, an agent that traced program flow and returned annotated traces helped developers answer cross-codebase questions faster, and left them more familiar with the flow, than a plain AI question-answering tool. Both arms used AI.'
    },
    {
        setup: 'You expect AI tools to free the time of your engineers for deeper work.',
        question: 'What do experienced AI users report about freed time?',
        a: 'Doing design work',
        b: 'Taking extra rest',
        c: 'Rising expectations',
        e: 'Mentoring the team',
        mmr: 400,
        tags: ['Workload & Reliance', 'Time Allocation'],
        explanation: 'Interviews with 21 experienced AI users and developers in 2026 found freed time partly absorbed by rising expectations and by learning and verification overheads, which left them faster but not freer. Qualitative.'
    },
    {
        setup: 'You reshape engineering roles for a team that now uses AI assistants every day.',
        question: 'Where does evidence say developer time shifts?',
        a: 'Toward writing code',
        b: 'Toward more meetings',
        c: 'Toward verifying output',
        e: 'Toward writing docs',
        mmr: 400,
        tags: ['Workload & Reliance', 'Workflow Change'],
        explanation: 'A 2022 Copilot study found developers spending more time reviewing suggestions than writing code, and a 2025 to 2026 cohort of 95 engineers reported a shift from creation to verification, with 82% spending less time writing code.'
    },
    {
        setup: 'A three-week pilot shows engineers rating AI tools more useful and enjoyable. You consider lighter code review.',
        question: 'Does the pilot evidence justify lighter review?',
        a: 'Justified, trust rose',
        b: 'Justified, usefulness rose',
        c: 'Unjustified, trust flat',
        e: 'Unjustified, usefulness fell',
        mmr: 400,
        tags: ['Workload & Reliance', 'Adoption'],
        explanation: 'In a randomized trial with a three-week diary study at a large company, 2024 tools, sustained use raised how useful and enjoyable developers found AI tools but did not change how trustworthy they found the generated code. Rising usefulness ratings are not evidence that the code deserves less review.'
    },
    {
        setup: 'Practitioners at your company report cycle time and quality gains from generative AI tools.',
        question: 'What does a 2025 survey find stays rare?',
        a: 'Tool access',
        b: 'Reported gains',
        c: 'Objective measurement',
        e: 'License purchases',
        mmr: 400,
        tags: ['Productivity & Measurement', 'Measurement'],
        explanation: 'A 2025 practitioner survey, a preprint, found reported gains in cycle time, quality and productivity, while objective measurement of productivity and quality stayed rare. Organizations institutionalized tool access more than training or governance.'
    },
    {
        setup: 'Copilot raised project-level contributions in open-source projects by 5.9% in 2022 to 2023.',
        question: 'What rose alongside the contributions?',
        a: 'Test failures',
        b: 'Fork counts',
        c: 'Coordination time',
        e: 'Star counts',
        mmr: 400,
        tags: ['Productivity & Measurement', 'Open Source'],
        explanation: 'GitHub Copilot usage data joined to public project data, 2022 to 2023, found project-level contributions up 5.9% while coordination time rose 8%. Peripheral developers gained less output and more coordination time than core developers. Timely merges still rose. A 2024 preprint.'
    },
    {
        setup: 'Seven European software companies adopt ChatGPT-era and Copilot-era tools, and researchers follow them over time.',
        question: 'Which adoption challenge do they name as key?',
        a: 'Hardware shortages',
        b: 'Vendor lock-in',
        c: 'Impact measurement',
        e: 'Licence pricing',
        mmr: 400,
        tags: ['Productivity & Measurement', 'Measurement'],
        explanation: 'A 2025 multiple case study of seven European companies, with 15 interviews and longitudinal observation, found the difficulty of measuring the positive impact of generative AI named as a key adoption challenge.'
    },
    {
        setup: 'You plan where to push generative AI first, and a 2025 practitioner survey reports who uses it beyond documentation.',
        question: 'Who also used it for debugging and review?',
        a: 'The least proficient',
        b: 'Only newcomers',
        c: 'The more proficient',
        e: 'Only managers',
        mmr: 400,
        tags: ['Task & Setting Fit', 'Task Types'],
        explanation: 'A 2025 survey of 72 practitioners, a preprint, found documentation rated the most reliable use and complex code generation and debugging the hardest. The more proficient practitioners also used generative AI for debugging and code review.'
    },
    {
        setup: 'You set generative AI policy for German engineering teams in both small and large companies.',
        question: 'What did organization size shape?',
        a: 'Hiring rates',
        b: 'Salary levels',
        c: 'Tool choice',
        e: 'Team morale',
        mmr: 400,
        tags: ['Task & Setting Fit', 'Context'],
        explanation: '18 interviews and a survey of 109 German developers, 2026, tools not named, found organization size shaping tool choice and intensity of use, experience moderating the perceived benefit, and missing project context the largest barrier.'
    },
    {
        setup: 'You deploy an LLM assistant for NetLogo, a niche modeling language, to experts and novices alike.',
        question: 'Why did novices report less benefit?',
        a: 'Slower hardware',
        b: 'Older models',
        c: 'Knowledge gaps',
        e: 'Stricter policies',
        mmr: 400,
        tags: ['Task & Setting Fit', 'Languages'],
        explanation: '30 interviews with users of ChatGPT and a purpose-built NetLogo assistant, 2024, found experts reporting more benefit than novices. The authors trace the gap to the knowledge that novices lack. Perceived benefit only.'
    },
    {
        setup: 'Your team members say they keep AI out of security-critical and system-defining work.',
        question: 'What reason do interviewed developers give?',
        a: 'Tool cost',
        b: 'Slow output',
        c: 'Own accountability',
        e: 'Vendor rules',
        mmr: 400,
        tags: ['Task & Setting Fit', 'Accountability'],
        explanation: '11 interviews with developers in teams, 2026, tools not named, found AI used mainly for low-complexity, low-accountability tasks and deliberately limited in security-critical or system-defining work, because the developers hold responsibility for correctness themselves.'
    },
    {
        setup: 'You give students ChatGPT for a programming course and consider guiding prompts, as a 2024 trial did.',
        question: 'What did the guided students do?',
        a: 'Pasted in code',
        b: 'Skipped debugging',
        c: 'Debugged code themselves',
        e: 'Copied full solutions',
        mmr: 400,
        tags: ['Learning & Skill Formation', 'Usage Patterns'],
        explanation: 'A randomized 2024 study with 30 college students found those given guiding prompts writing and debugging code themselves and asking more complex questions. Unguided students pasted their code into ChatGPT. Small.'
    },
    {
        setup: 'You plan a ChatGPT programming module and measure how much learners intend to use it.',
        question: 'What does a 2024 study say predicts success instead?',
        a: 'Usage intention',
        b: 'Typing speed',
        c: 'AI literacy',
        e: 'Session length',
        mmr: 400,
        tags: ['Learning & Skill Formation', 'Performance'],
        explanation: 'A 2024 quasi-experiment on Python graphing tasks with ChatGPT found success depending on AI literacy and knowledge of the programming language, not on intention to use. Learners, not professionals.'
    },
    {
        setup: 'Your course offers direct LLM answers, and you weigh structured guidance on LLM use instead.',
        question: 'How much did direct answers improve performance?',
        a: 'Very substantially',
        b: 'Doubled it',
        c: 'Only marginally',
        e: 'Not at all',
        mmr: 400,
        tags: ['Learning & Skill Formation', 'Course Design'],
        explanation: 'A classroom study with 145 undergraduates and an experiment with 356 online participants, 2023 to 2024, GPT-era models, found direct LLM answers improving performance only marginally, while structured guidance cut random queries and pasted assignment questions.'
    },
    {
        setup: 'You onboard newcomers to two open-source projects with a project-specific LLM question-answering tool.',
        question: 'What did a 2025 experiment find it improved?',
        a: 'Review speed',
        b: 'Test coverage',
        c: 'Resolution plans',
        e: 'Commit volume',
        mmr: 400,
        tags: ['Comprehension & Onboarding', 'Issue Resolution'],
        explanation: 'A 2025 case study on two open-source projects and an experiment with 10 developers found the author-built tool helping newcomers write better plans for resolving real issues. Small, model not named.'
    },
    {
        setup: 'Developers will debug an unfamiliar codebase with LLM-written code tours that you label as AI-generated.',
        question: 'Against a human-author label, what happens to trust?',
        a: 'Higher trust',
        b: 'Equal trust',
        c: 'Lower trust',
        e: 'Accuracy alone decides',
        mmr: 400,
        tags: ['Comprehension & Onboarding', 'Code Explanations'],
        explanation: 'A 2026 think-aloud study with 26 developers debugging real Java bugs with tours from open-weight LLMs, a preprint, found them trusting descriptions they believed human-written more than ones they believed AI-generated.'
    },
    {
        setup: 'You consider grading code explanations by having an LLM generate code from them, as a 2025 study did.',
        question: 'What did the study see reinforced in some students?',
        a: 'Correct models',
        b: 'Good habits',
        c: 'Student misconceptions',
        e: 'Code style',
        mmr: 400,
        tags: ['Comprehension & Onboarding', 'Assessment'],
        explanation: '177 attempts from 21 students on explain-in-plain-English exercises, 2025, found that grading by generated code led some students to recite code line by line and reinforced some misconceptions. Small, LLM not named.'
    },
    {
        setup: 'You plan to raise novices\' trust in an AI tool so they follow its suggestions under time pressure.',
        question: 'What raised the novices\' trust in the tool?',
        a: 'Tool branding',
        b: 'Peer advice',
        c: 'Stronger performance',
        e: 'Longer sessions',
        mmr: 400,
        tags: ['Workload & Reliance', 'Trust'],
        explanation: 'A 2026 preprint with 27 novices at two sites found that trust did not predict how much they followed the AI tool. Following it went with stronger performance, and stronger performance raised trust. Small.'
    },
    {
        setup: 'A 2026 quasi-experiment watches students with LLM assistants work through and debug programming tasks.',
        question: 'What did they debug through?',
        a: 'Through documentation',
        b: 'Through classmates',
        c: 'Through AI',
        e: 'Through trial runs',
        mmr: 400,
        tags: ['Workload & Reliance', 'Offloading'],
        explanation: 'A 2026 survey of 157 undergraduates and a quasi-experiment with 20 found students with AI help entering tasks through the AI, copying its output across and debugging through the AI. Students without it relied on documentation, templates and trial and error.'
    },
    {
        setup: 'Your junior developers offload more thinking to generative AI, and you consider AI literacy training.',
        question: 'Which link to offloading did AI literacy strengthen?',
        a: 'Satisfaction link',
        b: 'Productivity link',
        c: 'Critical-thinking link',
        e: 'Learning link',
        mmr: 400,
        tags: ['Workload & Reliance', 'Offloading'],
        explanation: 'A 2026 survey of 96 developers with under four years of experience found AI use raising cognitive offloading, with no significant direct effect on job satisfaction, and AI literacy strengthening the link between offloading and critical thinking. Cross-sectional.'
    },
    {
        setup: 'You want engineers to stay critical when they use generative AI on everyday tasks.',
        question: 'Which confidence went with more critical thinking?',
        a: 'Confidence in AI',
        b: 'Neither kind',
        c: 'Own self-confidence',
        e: 'Both kinds',
        mmr: 400,
        tags: ['Workload & Reliance', 'Verification'],
        explanation: 'A 2025 study of 319 knowledge workers and 936 examples found more self-confidence going with more critical thinking and more confidence in generative AI going with less. Not developers only, self-report.'
    },
    {
        setup: 'You expect students with prior AI experience to stay engaged though they trust and use AI routinely.',
        question: 'What does a 2026 survey of 299 students find?',
        a: 'Full protection',
        b: 'Partial protection',
        c: 'Zero protection',
        e: 'Higher engagement',
        mmr: 400,
        tags: ['Workload & Reliance', 'Trust'],
        explanation: 'A 2026 survey of 299 STEM students found routine, trusting use of generative AI going with lower cognitive engagement, and prior AI experience did not protect them. Students with higher risk tolerance and self-efficacy were more affected. Cross-sectional.'
    },
    {
        setup: 'You roll out AI coding tools to several teams and plan how to get value from them.',
        question: 'What does a Microsoft study say decides that value?',
        a: 'Model version',
        b: 'Seat count',
        c: 'Team-level adoption',
        e: 'Prompt templates',
        mmr: 400,
        tags: ['Productivity & Measurement', 'Organizations'],
        explanation: 'A Microsoft study with more than 500 survey responses, interviews and observation, 2025, found team-level adoption, organizational support and peer learning deciding the value developers got. A 2026 survey of 412 professionals found governance maturity the key moderator.'
    },
    {
        setup: 'You want a team to adopt AI tools fast and expect quick gains with no time set aside to learn.',
        question: 'What do paired interviews say that pressure does?',
        a: 'Speeds adoption',
        b: 'Has no effect',
        c: 'Undermines adoption',
        e: 'Evens out use',
        mmr: 400,
        tags: ['Productivity & Measurement', 'Adoption'],
        explanation: 'Paired interviews with 54 developers in 27 teams, 2025, tools not named, found uneven use following how each developer saw the tool and met early failures, and pressure for quick gains without time to learn undermining adoption. Qualitative.'
    },
    {
        setup: 'You compare firms to predict what your company will gain from AI pair coding.',
        question: 'What does a cross-firm study list as AI capabilities?',
        a: 'Seats, licences, models',
        b: 'Hardware, cloud, budget',
        c: 'Data, skills, governance',
        e: 'Headcount, revenue, age',
        mmr: 400,
        tags: ['Productivity & Measurement', 'Organizations'],
        explanation: 'A cross-sectional sample of global firms, 2024, tools not named, found the productivity gain from AI pair coding depending on the firm\'s AI capabilities: data, skills upgrade and AI governance.'
    },
    {
        setup: 'You read 43 weeks of telemetry on 16,223 Microsoft engineers to decide how hard to push Copilot use.',
        question: 'Which comparison did the study make?',
        a: 'Users versus non-users',
        b: 'Teams versus teams',
        c: 'Same engineer\'s weeks',
        e: 'Firms versus firms',
        mmr: 400,
        tags: ['Productivity & Measurement', 'Measurement'],
        explanation: '43 weeks of telemetry from 16,223 Microsoft engineers with 2025 to 2026 Copilot compared each engineer\'s heavy-use weeks with their weeks without it, at the same coding time. Heavy weeks completed about 40% more pull requests, with diminishing returns. Observational.'
    },
    {
        setup: 'You plan where AI will save your team time on a large proprietary C and C++ code base.',
        question: 'Where will reported savings likely shrink?',
        a: 'Documentation work',
        b: 'Boilerplate code',
        c: 'Multi-file changes',
        e: 'Test generation',
        mmr: 400,
        tags: ['Task & Setting Fit', 'Task Types'],
        explanation: 'Copilot on large proprietary code bases at one company, 2024, saved up to 50% on documentation and was weak on C and C++ across several files. A 2026 survey of 65 developers reported halving the time for boilerplate and documentation.'
    },
    {
        setup: 'Your team uses both inline completion and chat, and you write guidance on which mode suits which task.',
        question: 'Which mode suits simple tasks best?',
        a: 'Chat prompting',
        b: 'Both combined',
        c: 'Inline completion',
        e: 'Either equally',
        mmr: 400,
        tags: ['Task & Setting Fit', 'Interaction Modes'],
        explanation: 'A controlled study with 60 participants and one fixed 2025 to 2026 model, and a 2025 Copilot field study, found inline completion winning on simple work and chat on complex work. Mixing both modes in one task reduced the benefit.'
    },
    {
        setup: 'You give requirements engineers generative AI for tasks of mixed complexity and track both time and quality.',
        question: 'On complex tasks, what did AI do to task time?',
        a: 'Raised it',
        b: 'Doubled it',
        c: 'Cut it',
        e: 'Held it level',
        mmr: 400,
        tags: ['Task & Setting Fit', 'Task Types'],
        explanation: 'An online experiment with 41 requirements engineering professionals at one manufacturing company, 2026, found generative AI cutting task time at every complexity level and raising requirements quality mainly on the simpler tasks. Not randomized.'
    },
    {
        setup: 'You choose between a full-solution chat assistant and a hint-only tutor for your course.',
        question: 'Which one did students rate more helpful?',
        a: 'The hint-only tutor',
        b: 'Both equally',
        c: 'The full-solution assistant',
        e: 'Neither one',
        mmr: 400,
        tags: ['Learning & Skill Formation', 'Tutoring Design'],
        explanation: 'One three-arm randomized trial with 275 CS1 students, 2024 to 2025 ChatGPT, found learners rating unrestricted ChatGPT easier and more helpful than a hint-only tutor, and neither produced more learning than no AI. The authors call it a comfort trap.'
    },
    {
        setup: 'You consider pairing novices with Copilot instead of with each other under time pressure.',
        question: 'How did Copilot pairs fare on a one-week retest?',
        a: 'Kept the advantage',
        b: 'Matched human pairs',
        c: 'Lost more ground',
        e: 'Gained further',
        mmr: 400,
        tags: ['Learning & Skill Formation', 'Pairing'],
        explanation: '22 novices under time pressure with GitHub Copilot, 2026, did better at first than novices pairing with a person but lost more of that advantage on a retest a week later. A small study.'
    },
    {
        setup: 'You weigh a generative AI hint tool with graded scaffolds against teaching-assistant support for novices.',
        question: 'How did the hint tool affect cognitive load?',
        a: 'Raised extraneous load',
        b: 'Left load unchanged',
        c: 'Lowered extraneous load',
        e: 'Doubled total load',
        mmr: 400,
        tags: ['Learning & Skill Formation', 'Tutoring Design'],
        explanation: 'One controlled study in a 2025 Python course, a purpose-built tool, model not named, found graded scaffolds from flowcharts to full solutions raising coding scores over teaching-assistant support, with comparable concept understanding and lower extraneous cognitive load.'
    },
    {
        setup: 'You choose an onboarding tool and compare a chat-only assistant with LLM explanations tied to a visual code map.',
        question: 'Which one improves comprehension more?',
        a: 'Chat-only assistant',
        b: 'Neither tool',
        c: 'Map-linked explanations',
        e: 'Both equally',
        mmr: 400,
        tags: ['Comprehension & Onboarding', 'Tooling'],
        explanation: 'A within-subjects study with 16 participants against a widely used chat assistant, 2026, and a user study with 15 developers, 2025, found LLM explanations paired with an interactive code map improving comprehension. Author-built tools, models not named.'
    },
    {
        setup: 'You set AI guidance for interns and junior developers, who choose between AI help and manual work.',
        question: 'What do juniors say drives that choice most?',
        a: 'Deadline pressure',
        b: 'Task complexity',
        c: 'Result verifiability',
        e: 'Peer usage',
        mmr: 400,
        tags: ['Comprehension & Onboarding', 'Onboarding'],
        explanation: '13 interns and junior developers interviewed in 2026, a preprint, chose AI help or manual work by whether they could check the result, more than by deadline or task complexity. They felt more capable yet less in ownership. Self-report.'
    },
    {
        setup: 'You consider pointing newcomers to ChatGPT for code explanations when they work through GitHub issues.',
        question: 'How helpful were explanation conversations in issue threads?',
        a: 'Among the most',
        b: 'In the middle',
        c: 'Among the least',
        e: 'Universally helpful',
        mmr: 400,
        tags: ['Comprehension & Onboarding', 'Issue Resolution'],
        explanation: '686 developer conversations with ChatGPT shared in GitHub issues, 2023 to 2024, judged from the thread, found conversations asking for code explanations among the least helpful for resolving the issue. Only 62% of all conversations helped.'
    },
    {
        setup: 'You give first-year students several LLM explanations, each stressing a different aspect of a program.',
        question: 'By about how much did comprehension accuracy rise?',
        a: 'About 40%',
        b: 'About 80%',
        c: 'About 8%',
        e: 'About 1%',
        mmr: 400,
        tags: ['Comprehension & Onboarding', 'Code Explanations'],
        explanation: 'A randomized study with 971 first-year computing students, 2026, a preprint, model not named, found several aspect-focused LLM explanations raising open-ended comprehension accuracy by about 7.7% over one generic explanation, with no rise in cognitive load.'
    },
    {
        setup: 'You adopt Copilot in an open-source project and plan the time of its core developers.',
        question: 'What happened to core developers\' review work?',
        a: 'Fell about 6%',
        b: 'Rose about 60%',
        c: 'Rose about 6%',
        e: 'Fell about 60%',
        mmr: 400,
        tags: ['Workload & Reliance', 'Review Load'],
        explanation: 'One panel study of open-source projects around the Copilot launch, a 2025 preprint, found core developers reviewing 6.5% more code and their own original code output falling 19%.'
    },
    {
        setup: 'You compare developer pairs without AI against single developers working with GitHub Copilot on one task.',
        question: 'How often did knowledge transfer happen with Copilot?',
        a: 'Half as often',
        b: 'Roughly double that',
        c: 'About as often',
        e: 'Almost never',
        mmr: 400,
        tags: ['Workload & Reliance', 'Collaboration'],
        explanation: 'One 2025 study of developer pairs without AI against single developers with GitHub Copilot found Copilot\'s suggestions accepted with less scrutiny than a human partner\'s, while knowledge transfer happened about as often.'
    },
    {
        setup: 'You consider a proactive AI agent that starts helping from editor activity instead of waiting for prompts.',
        question: 'What reduced the disruption it caused?',
        a: 'Hiding its presence',
        b: 'Longer suggestions',
        c: 'Showing its context',
        e: 'Louder notifications',
        mmr: 400,
        tags: ['Workload & Reliance', 'Proactive Agents'],
        explanation: 'A within-subjects study with 18 participants and an LLM design probe, 2025, found a proactive agent raising efficiency over prompt-only help but disrupting the workflow. Showing the agent\'s presence and context reduced the disruption.'
    },
    {
        setup: 'You give students about to join the workforce GitHub Copilot for ten days on a legacy code base.',
        question: 'What happened to their trust by day ten?',
        a: 'It had fallen',
        b: 'It stayed flat',
        c: 'It had risen',
        e: 'It had collapsed',
        mmr: 400,
        tags: ['Workload & Reliance', 'Trust'],
        explanation: '71 upper-division students surveyed after one hour and after ten days with 2025 GitHub Copilot on a legacy code base trusted it more over time. Incorrect suggestions were their main reason for trusting it less.'
    },
    {
        setup: 'You weigh a survey of 868 scientists before using perceived productivity as a rollout metric.',
        question: 'Which practices did the most productive-feeling users skip?',
        a: 'Writing clear prompts',
        b: 'Reading the docs',
        c: 'Testing and review',
        e: 'Pair programming sessions',
        mmr: 400,
        tags: ['Productivity & Measurement', 'Self-Estimates'],
        explanation: '868 scientists who program, 2025, mostly with general-purpose chat tools, reported productivity following how much generated code they accepted. It was highest among inexperienced users and those who skip tests, review and version control.'
    },
    {
        setup: 'You plan a generative AI rollout and want early adoption across engineering.',
        question: 'What does a 2023 model say drives early adoption?',
        a: 'Perceived usefulness',
        b: 'Social influence',
        c: 'Workflow compatibility',
        e: 'Management mandates',
        mmr: 400,
        tags: ['Productivity & Measurement', 'Adoption'],
        explanation: 'A survey of 100 engineers to build the model and 183 to validate it, 2023, found early adoption of generative AI driven mainly by compatibility with existing workflows, more than by perceived usefulness or social factors.'
    },
    {
        setup: 'Copilot adopters at a public-sector organization commit more than non-users, and you consider citing that gap.',
        question: 'Why might that gap overstate the gain?',
        a: 'Tool novelty effects',
        b: 'Seasonal release cycles',
        c: 'Prior higher activity',
        e: 'Smaller team sizes',
        mmr: 400,
        tags: ['Productivity & Measurement', 'Measurement'],
        explanation: 'One public-sector agile organization, 26,317 commits over two years, 2023 to 2025 Copilot, found adopters more active than non-users before adoption and their commit activity flat after it, while they reported higher productivity.'
    },
    {
        setup: 'You pick a stack for a team that will lean on AI coding help.',
        question: 'Where will AI help likely succeed more often?',
        a: 'Niche languages',
        b: 'Newest frameworks',
        c: 'Mainstream languages',
        e: 'Esoteric frameworks',
        mmr: 400,
        tags: ['Task & Setting Fit', 'Languages'],
        explanation: 'Thousands of algorithmic tasks and hundreds of framework-selection tasks with 2025 models found AI coding help succeeding far more often in mainstream languages and frameworks than in niche ones. A model experiment.'
    },
    {
        setup: 'You plan where early LLM adopters on your team will use the tools.',
        question: 'What did early adopters often do with generated code?',
        a: 'Shipped it directly',
        b: 'Merged it unread',
        c: 'Discarded it',
        e: 'Kept it all',
        mmr: 400,
        tags: ['Task & Setting Fit', 'Usage Patterns'],
        explanation: '16 interviews with professionals who used LLM tools in early to mid 2023 found heavy use for implementation and debugging and little for requirements and collaboration. They often discarded the generated code. Self-report.'
    },
    {
        setup: 'You compare ChatGPT and Stack Overflow as help sources, as a 2023 student study did.',
        question: 'On which tasks was ChatGPT both better and faster?',
        a: 'Library tasks',
        b: 'Debugging tasks',
        c: 'Algorithmic tasks',
        e: 'Database tasks',
        mmr: 400,
        tags: ['Task & Setting Fit', 'Task Types'],
        explanation: 'An exploratory 2023 user study, a preprint, found ChatGPT giving better code on algorithmic and library tasks and faster only on algorithmic ones, while Stack Overflow did better on debugging. Small and not randomized.'
    },
    {
        setup: 'You let students use ChatGPT-4.5 on introductory C tasks instead of web search.',
        question: 'How do task scores compare with search users?',
        a: 'Clearly lower',
        b: 'Statistically equal',
        c: 'Clearly higher',
        e: 'Slightly lower',
        mmr: 400,
        tags: ['Learning & Skill Formation', 'Performance'],
        explanation: '55 undergraduates on introductory C tasks with ChatGPT-4.5 against web search, 2026, scored 89% against 69% on the tasks but recalled less, and claimed less of the submitted code as their own. Students, not professionals.'
    },
    {
        setup: 'You ask learners in a coding class how much an LLM taught them.',
        question: 'How do those self-reports compare with measured benefit?',
        a: 'They run lower',
        b: 'They match',
        c: 'They run higher',
        e: 'They vary randomly',
        mmr: 400,
        tags: ['Learning & Skill Formation', 'Self-Estimates'],
        explanation: 'One paper with three studies in university coding classes, 2023 to 2024 LLMs, found the self-perceived learning benefit exceeding the measured one, and 21 observed lab sessions found struggling novices left with an illusion of competence.'
    },
    {
        setup: 'You choose between instructor feedback and LLM feedback on the same Java lab rubric.',
        question: 'What does a 2024 trial say about LLM feedback?',
        a: 'Stronger than instructors\'',
        b: 'Equal to instructors\'',
        c: 'Weaker than instructors\'',
        e: 'Rated more useful',
        mmr: 400,
        tags: ['Learning & Skill Formation', 'Feedback'],
        explanation: 'One randomized study in a Java course, 2024, LLM not named, found instructor feedback raising lab scores more than AI-generated feedback on the same rubric, and students rated the instructor feedback more useful.'
    },
    {
        setup: 'Your seven-week programming course adds ChatGPT support for sophomores.',
        question: 'Which outcomes will likely rise?',
        a: 'Programming knowledge',
        b: 'Exam scores',
        c: 'Motivation and engagement',
        e: 'Knowledge and engagement',
        mmr: 400,
        tags: ['Learning & Skill Formation', 'Course Outcomes'],
        explanation: 'A randomized 2025 study with 83 sophomores in three arms found ChatGPT support raising motivation and engagement over seven weeks but making no difference to programming knowledge. Learners, not professionals.'
    },
    {
        setup: 'You let novices request AI help while they summarize unfamiliar code.',
        question: 'What did AI help change in how they read?',
        a: 'Their typing speed',
        b: 'Their language choice',
        c: 'Their gaze pattern',
        e: 'Their editor choice',
        mmr: 400,
        tags: ['Comprehension & Onboarding', 'Comprehension'],
        explanation: 'One eye-tracking study of novice programmers, 2026, model not named, found AI help changing where they looked in the code and lengthening their summaries without changing summary quality.'
    },
    {
        setup: 'You plan to replace student-written code explanations with GPT-3 ones in an introductory course.',
        question: 'How did students rate GPT-3 explanations for ease?',
        a: 'Harder to understand',
        b: 'Equally understandable',
        c: 'Easier to understand',
        e: 'Too simplistic',
        mmr: 400,
        tags: ['Comprehension & Onboarding', 'Code Explanations'],
        explanation: 'In one course of about 1,000 students, 2023, GPT-3 code explanations were rated easier to understand and more accurate than student-written ones. Ratings on short introductory snippets, not measured learning.'
    },
    {
        setup: 'You add ChatGPT-enhanced compiler error feedback to a C and C++ course for seven weeks.',
        question: 'What does a 2026 experiment say improves?',
        a: 'Compile speed',
        b: 'Code length',
        c: 'Patch precision',
        e: 'Lecture attendance',
        mmr: 400,
        tags: ['Comprehension & Onboarding', 'Feedback'],
        explanation: 'A 2026 controlled experiment in an undergraduate C and C++ course found ChatGPT-enhanced error feedback improving students\' understanding of compiler error messages and the precision of their fixes over seven weeks.'
    },
    {
        setup: 'You survey your frequent AI users about productivity on the SPACE framework.',
        question: 'What offsets their faster task completion?',
        a: 'Longer meetings',
        b: 'Slower builds',
        c: 'Review load',
        e: 'More onboarding',
        mmr: 400,
        tags: ['Workload & Reliance', 'Review Load'],
        explanation: 'A 2025 survey of 415 practitioners on the SPACE framework and a Microsoft study of more than 500 developers found frequent AI users faster with more output, offset by heavier review load and verification effort. Self-report.'
    },
    {
        setup: 'You see AI adoption rising across your teams and worry about developer burnout.',
        question: 'What does a 2025 survey say buffers the effect?',
        a: 'Stricter deadlines',
        b: 'More AI tools',
        c: 'Organizational support',
        e: 'Solo work',
        mmr: 400,
        tags: ['Workload & Reliance', 'Wellbeing'],
        explanation: 'A survey of 442 developers with structural equation modeling, 2025, found generative AI adoption raising burnout through added job demands, and job resources and organizational support buffering the effect. Cross-sectional.'
    },
    {
        setup: 'Some of your students say AI code needs no further checking once it runs.',
        question: 'What does a 2026 survey find about their checking?',
        a: 'Thorough, as claimed',
        b: 'More line-by-line checking',
        c: 'Less line-by-line checking',
        e: 'Unchanged line-by-line checking',
        mmr: 400,
        tags: ['Workload & Reliance', 'Verification'],
        explanation: '294 computer-science students at one university, 2026, who believed further checking of AI code unnecessary checked line by line less and practised less without AI. Cross-sectional and self-reported.'
    },
    {
        setup: 'You compare Copilot users with a control group across four companies.',
        question: 'How did ticket size change for Copilot users?',
        a: 'Rose about 16%',
        b: 'Fell about 60%',
        c: 'Fell about 16%',
        e: 'Rose about 60%',
        mmr: 400,
        tags: ['Workload & Reliance', 'Time Use'],
        explanation: 'Engineering-platform data from four companies with a control group, 2023 to 2024 Copilot, found the share of coding time down about 3%, ticket size down 16% and cycle time down 8%, with the benefit varying by company.'
    },
    {
        setup: 'You read 74,998 IDE chat messages to see how developers use Cursor and Copilot.',
        question: 'What do they do instead of engaging with code?',
        a: 'Manual rewrites',
        b: 'Colleague consultations',
        c: 'AI handoffs',
        e: 'Documentation reading',
        mmr: 400,
        tags: ['Workload & Reliance', 'Offloading'],
        explanation: '74,998 messages from 11,579 sessions by 899 developers with Cursor and GitHub Copilot, 2025 to 2026, show developers handing diagnosis, comprehension and validation to the AI instead of engaging with the code directly. Descriptive.'
    },
    {
        setup: 'You plan to judge your AI rollout by one survey question on how useful developers find it.',
        question: 'Which long-term factors did interviewed developers name?',
        a: 'Typing and speed',
        b: 'Licences and seats',
        c: 'Expertise and ownership',
        e: 'Meetings and email',
        mmr: 400,
        tags: ['Productivity & Measurement', 'Measurement'],
        explanation: '2,989 survey responses and 11 interviews at one bank, 2025, found developers disagreeing on usefulness and naming long-term factors such as technical expertise and ownership of work. One measure cannot capture the effect.'
    },
    {
        setup: 'You want evidence on AI help for feature work before contractors join your Java web application.',
        question: 'Where was the 30.7% time cut measured?',
        a: 'A familiar codebase',
        b: 'A greenfield project',
        c: 'An unfamiliar codebase',
        e: 'A toy exercise',
        mmr: 400,
        tags: ['Productivity & Measurement', 'Unfamiliar Code'],
        explanation: '151 participants, 95% professional, 2026, Copilot and Cursor, found AI assistance cutting median completion time by 30.7% on a feature task in an unfamiliar Java web application. Phase 1 is observational.'
    },
    {
        setup: 'You roll out Copilot company-wide and survey engineers alongside your usage data and engineering metrics.',
        question: 'What will engineers likely report rising?',
        a: 'Pull request volume',
        b: 'Lines of code',
        c: 'Motivation and skill',
        e: 'Working hours',
        mmr: 400,
        tags: ['Productivity & Measurement', 'Measurement'],
        explanation: 'One enterprise field study of a GitHub Copilot rollout, 2026, found engineers reporting more motivation and perceived skill and working fewer hours, while monthly pull requests and lines of code did not rise significantly.'
    },
    {
        setup: 'You deploy an enterprise LLM code assistant, as IBM did, and expect a uniform productivity lift.',
        question: 'How will the benefit spread across developers?',
        a: 'Uniform across users',
        b: 'Absent for most',
        c: 'Uneven across users',
        e: 'Universal after training',
        mmr: 400,
        tags: ['Productivity & Measurement', 'Self-Estimates'],
        explanation: 'Surveys of 669 IBM developers and 15 usability sessions, watsonx Code Assistant, 2024, found developers often reporting a net productivity increase, but not every user experienced the benefit.'
    },
    {
        setup: 'You plan to give AI tools to your most experienced maintainers on the mature codebase they know well.',
        question: 'What does a 2025 trial predict for their speed?',
        a: 'Much faster',
        b: 'Unchanged speed',
        c: 'Slower overall',
        e: 'Slightly faster',
        mmr: 400,
        tags: ['Task & Setting Fit', 'Experienced Developers'],
        explanation: '16 experienced developers on 246 randomized tasks in mature open-source projects they knew well, Cursor with Claude 3.5 and 3.7 Sonnet, February to June 2025, were 19% slower with AI tools.'
    },
    {
        setup: 'You survey your programmers about delegating work to an AI assistant, as a 2023 study of 481 did.',
        question: 'Besides trust and context, which reason holds them back?',
        a: 'Licence cost',
        b: 'Slow responses',
        c: 'Company policy',
        e: 'Editor support',
        mmr: 400,
        tags: ['Task & Setting Fit', 'Delegation'],
        explanation: 'A survey of 481 programmers, 2023 assistants, found tests and natural-language artifacts most wanted for delegation, and trust, company policy and missing project context named as reasons not to use an assistant.'
    },
    {
        setup: 'You hope an AI code assistant will help your team explore new solution designs.',
        question: 'What do developers mostly use assistants for instead?',
        a: 'Exploring design options',
        b: 'Brainstorming new approaches',
        c: 'Accelerating known work',
        e: 'Reviewing teammate code',
        mmr: 400,
        tags: ['Task & Setting Fit', 'Usage Patterns'],
        explanation: 'A grounded theory of 20 programmers with 2022 Copilot and a survey of 410 developers, 2023, found assistants used mostly to go faster on known work and much less to explore or brainstorm.'
    },
    {
        setup: 'You plan developer training around long, exploratory ChatGPT dialogues.',
        question: 'What do 2,547 shared conversations show instead?',
        a: 'Long exploratory dialogues',
        b: 'Open-ended design debates',
        c: 'Short task-focused exchanges',
        e: 'Mostly social chat',
        mmr: 400,
        tags: ['Task & Setting Fit', 'Usage Patterns'],
        explanation: '2,547 ChatGPT conversation links shared on GitHub, May 2023 to June 2024, were short and task-focused, mostly one to three turns, and served implementation and maintenance far more than other activities.'
    },
    {
        setup: 'You plan to allow ChatGPT on practical assignments in your first-year object-oriented programming course.',
        question: 'What does a controlled experiment predict for grades?',
        a: 'Clearly higher grades',
        b: 'Clearly lower grades',
        c: 'Statistically similar grades',
        e: 'Higher midterms only',
        mmr: 400,
        tags: ['Learning & Skill Formation', 'Course Outcomes'],
        explanation: 'A controlled experiment with 182 students, 2023 to 2024 ChatGPT, found its use on practical assignments making no significant difference to assignment grades or midterm exam results. One course.'
    },
    {
        setup: 'You replace human pair partners with an AI pair partner in your programming course.',
        question: 'What will students lose against a human partner?',
        a: 'Task performance',
        b: 'Syntax help',
        c: 'Felt collaboration',
        e: 'Nothing measurable',
        mmr: 400,
        tags: ['Learning & Skill Formation', 'Pair Programming'],
        explanation: '234 undergraduates over two years with GPT-3.5 Turbo and Claude 3 Opus, and 39 students with Copilot and ChatGPT, found AI pairing beating solo work but giving less collaboration and social presence than a human.'
    },
    {
        setup: 'You add AI help to your Python course and consider adding prompts about planning and reflection.',
        question: 'What does a 2026 trial say the prompts add?',
        a: 'Slower task progress',
        b: 'Faster typing',
        c: 'Better debugging skills',
        e: 'Nothing measurable',
        mmr: 400,
        tags: ['Learning & Skill Formation', 'Metacognition'],
        explanation: 'Two randomized trials, 2026, with 40 students using customized ChatGPT and 122 undergraduates with an AI agent, found process-oriented metacognitive prompts improving novices\' planning, debugging and task performance.'
    },
    {
        setup: 'You consider having students teach a ChatGPT agent as a tutee in your programming course.',
        question: 'Which gain will learning by teaching likely bring?',
        a: 'Error correction',
        b: 'Debugging speed',
        c: 'Programming knowledge',
        e: 'Typing accuracy',
        mmr: 400,
        tags: ['Learning & Skill Formation', 'Tutoring Design'],
        explanation: 'A quasi-experiment in a programming course, 2025, found students who taught a ChatGPT agent gaining more programming knowledge and writing more readable code, while their error-correction skill did not improve.'
    },
    {
        setup: 'You compare 69 developers with and without a Copilot-class assistant on completeness and on explaining their code.',
        question: 'How did task completeness change with the assistant?',
        a: 'Fell by half',
        b: 'Stayed level',
        c: 'More than doubled',
        e: 'Rose slightly',
        mmr: 400,
        tags: ['Comprehension & Onboarding', 'Code Ownership'],
        explanation: '69 students and professionals with a 2024 to 2025 Copilot-class assistant were 12.5% less able to explain the code they had just produced, while task completeness more than doubled.'
    },
    {
        setup: 'You expect AI assistants to replace most of the questions your developers ask teammates.',
        question: 'What will developers still seek from colleagues?',
        a: 'Syntax answers',
        b: 'API lookups',
        c: 'Social connection',
        e: 'Error decoding',
        mmr: 400,
        tags: ['Comprehension & Onboarding', 'Team Knowledge'],
        explanation: '30 developers by experience sampling and 131 by survey, 2025 to 2026, turned to AI for low-level technical questions and still sought colleagues for context, mentorship and social connection.'
    },
    {
        setup: 'You plan one LLM explanation rollout for both student interns and professional developers.',
        question: 'What does the evidence say about the benefit?',
        a: 'Identical for all',
        b: 'Only for students',
        c: 'Differs by group',
        e: 'Only for professionals',
        mmr: 400,
        tags: ['Comprehension & Onboarding', 'Code Explanations'],
        explanation: 'A 2023 study with 32 participants and an in-IDE GPT-3.5-turbo plugin found it helping code understanding more than web search, with the benefit differing between students and professionals. Short tasks.'
    },
    {
        setup: 'You add GPT-3 code explanations to your web development course e-book and plan to track their use.',
        question: 'Besides complexity and length, what shaped their use?',
        a: 'Student age',
        b: 'Device type',
        c: 'Explanation type',
        e: 'Time of day',
        mmr: 400,
        tags: ['Comprehension & Onboarding', 'Code Explanations'],
        explanation: 'One web development course, 2022, GPT-3 explanations, found most students rating them helpful, with their use varying with code complexity, snippet length and explanation type. Perceived help.'
    },
    {
        setup: 'You notice your most trusting developers accept AI suggestions faster than anyone else.',
        question: 'What does higher trust do to error detection?',
        a: 'Sharpens it',
        b: 'Leaves it unchanged',
        c: 'Weakens it',
        e: 'Speeds it up',
        mmr: 400,
        tags: ['Workload & Reliance', 'Trust'],
        explanation: '432 undergraduates with a 2025 to 2026 chatbot carrying planted errors showed higher trust going with worse discrimination between correct and incorrect suggestions, so more wrong suggestions were accepted.'
    },
    {
        setup: 'You consider adding a second developer to each developer-plus-AI pair on your team.',
        question: 'What does a 2026 study say this does to reliance?',
        a: 'Higher AI reliance',
        b: 'Unchanged reliance',
        c: 'Lower AI reliance',
        e: 'Doubled AI reliance',
        mmr: 400,
        tags: ['Workload & Reliance', 'Pair Programming'],
        explanation: 'A within-subjects study with 20 participants, 2026, found adding a human peer to a human-AI pair cutting reliance on AI-generated code and raising collaborative learning and social presence.'
    },
];
exports.default = aiWorkflowStaffQuestions;
