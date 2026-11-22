"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz788Lessons = exports.whenRePromptingStopsWorking = exports.aLoopNotOnePrompt = exports.handingTheCheckToATool = exports.quiz783Lessons = exports.sayingWhatYouWant = exports.programmingKnowledgeStillCounts = exports.whoVibeCodes = void 0;
// The lessons of Vibe Coding, in nine batches (E55). The plan is
// docs/notes/2026-11-22-vibe-coding-lesson-plan.md. Each batch writes its
// lessons in its own marked section and exports its own array.
// ---- QUIZ-783: lessons 1 to 3, Builders & Skills. ----
exports.whoVibeCodes = {
    id: 'who-vibe-codes',
    area: 'vibe_coding',
    title: 'Who vibe codes',
    claimIds: ['vibe_coding-01', 'vibe_coding-03', 'vibe_coding-39', 'vibe_coding-40'],
    headings: {
        idea: 'Who Are the Vibe Coders?',
        show: 'Who Builds This Way',
        apply: 'Planning for Vibe Coders',
        close: 'Boss fight',
    },
    idea: 'Suppose that your manager asks you to plan a training course for "the vibe coders" in your company. That sounds simple until you try to say who they are. Is it the designer who builds a prototype from prompts, or the senior engineer who works next to a coding agent all day? This lesson looks at who vibe codes, why they start, and how much of the code the agent writes, in studies from 2025 and 2026.',
    show: {
        illustrative: false,
        alt: 'Vibe coding is a spectrum of practice: some builders rely on the AI almost entirely without inspecting code, while others read and adapt what it generates, in three qualitative studies of 2025, with the models not named. Non-developers come for accessibility, novices for learning and experimentation, and professionals use it most in work contexts, in a 2026 survey and a 2025 review. Experienced professional developers mostly do not vibe code with agents, and they keep control and steer the agent, in 2025 studies with the models not named. In one 2026 dataset of open-source sessions, mostly Claude Code, the agent wrote virtually all committed code in 41 percent of sessions and the human wrote all of it in 25 percent.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-783. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['One practice against a spectrum of practice', 'A spectrum: some rely on the AI without inspecting code, others read and adapt it', 'Three qualitative studies, 2025, models not named'],
                ['Why non-developers, novices and professionals come', 'Accessibility, learning and experimentation, and work contexts', 'A 2026 survey and a 2025 review, models not named'],
                ['Experienced developers with agents', 'Mostly do not vibe code: they keep control of design and implementation, and steer', 'Observations and a survey, 2025, models not named'],
                ['How much of the committed code the agent wrote', 'Bimodal: the agent wrote virtually all of it in 41 percent of sessions, the human all of it in 25 percent', 'Open-source sessions, 2026, mostly Claude Code'],
            ],
            claimIds: ['vibe_coding-01', 'vibe_coding-03', 'vibe_coding-39', 'vibe_coding-40'],
        },
    },
    // QUIZ-783. From the reader's own case (what a vibe coder does), to why each group comes, to experienced developers, to the split in real use.
    findings: [
        {
            heading: 'One practice against a spectrum of practice',
            text: 'What does a vibe coder actually do? Vibe coding is a spectrum of practice, not one practice. Some builders rely on the AI almost entirely without inspecting the code, while others read and adapt what it generates. Three qualitative studies of 2025 sessions, videos, interviews and forum posts found this, and the row does not name the models behind the tools.',
            claimId: 'vibe_coding-01',
            check: { statement: 'In three 2025 studies, every vibe coder relied on the AI without inspecting the code.', verdict: 'False' },
            badge: 'Three qualitative studies, 2025, models not named',
        },
        {
            heading: 'Why non-developers, novices and professionals come',
            text: 'Why do people start to build this way? What draws people to vibe coding differs by experience. Non-developers come for accessibility, novices for learning and experimentation, and professionals use it most in work contexts. This comes from a 2026 survey, with a 2025 review of 518 first-hand accounts in grey literature that named speed and accessibility as the main motives. The row does not name the models.',
            claimId: 'vibe_coding-03',
            check: { statement: 'In a 2026 survey, non-developers came to vibe coding for accessibility.', verdict: 'True' },
            badge: '2026 survey, 2025 review, models not named',
        },
        {
            heading: 'Experienced developers with agents: steering, not handing over',
            text: 'So do experienced developers vibe code too? Experienced professional developers mostly do not vibe code with agents. They keep control of design and implementation, and use their expertise to steer the agent. Field observations of 13 developers and a survey of 99, both in 2025, found this, with a 2025 interview study that placed developers on a continuum from delegation to co-creation. The row does not name the models.',
            claimId: 'vibe_coding-39',
            check: { statement: 'In 2025 studies, experienced developers mostly handed design and implementation to the agent.', verdict: 'False' },
            badge: 'Experienced developers, 2025, models not named',
        },
        {
            heading: 'How much of the committed code the agent wrote',
            text: 'How does real use split between the agent and the human? Real coding agent use is bimodal. In 41 percent of sessions the agent wrote virtually all committed code, and in 25 percent the human wrote all of it. One 2026 dataset of almost 18,000 open-source sessions found this, about 85 percent of them in Claude Code, and the row does not name the models. It holds for open-source developers only.',
            claimId: 'vibe_coding-40',
            check: { statement: 'In one 2026 dataset, the agent wrote virtually all committed code in 41 percent of sessions.', verdict: 'True' },
            badge: 'Open-source sessions, 2026, mostly Claude Code',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'In open-source coding agent sessions, in what share did the agent write virtually all committed code?',
                min: 0, max: 100, low: 41, high: 41, unit: 'percent', claimId: 'vibe_coding-40',
                reveal: '41 percent of sessions, in one 2026 dataset of almost 18,000 open-source sessions.',
            },
            {
                question: 'In the same sessions, in what share did the human write all of the committed code?',
                min: 0, max: 100, low: 25, high: 25, unit: 'percent', claimId: 'vibe_coding-40',
                reveal: '25 percent of sessions, in the same 2026 dataset.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your company plans one training course for everyone who builds software with AI tools: designers, new hires and senior engineers. A colleague drafts it around one picture of the learner, someone who accepts all the generated code unread, for speed. What do you do?',
        hook: true,
        options: [
            {
                text: 'Keep the one picture of the learner. Every vibe coder accepts the generated code without reading it.',
                claimId: 'vibe_coding-01',
                feedback: 'The finding "One practice against a spectrum of practice" rules this out.',
            },
            {
                text: 'Pitch the course on speed alone, because every group comes to vibe coding for the same reason.',
                claimId: 'vibe_coding-03',
                feedback: 'The finding "Why non-developers, novices and professionals come" rules this out.',
            },
            {
                text: 'Teach the senior engineers to hand design and implementation to the agent, as experienced developers mostly do.',
                claimId: 'vibe_coding-39',
                feedback: 'The finding "Experienced developers with agents: steering, not handing over" rules this out.',
            },
            {
                text: 'Plan around sessions where the agent and the human each write about half of the code, as the usual case.',
                claimId: 'vibe_coding-40',
                feedback: 'The finding "How much of the committed code the agent wrote" rules this out.',
            },
            {
                text: 'Ask each group how it works with the AI and why it came, and plan for both ends: builders who read and steer, and builders who do not read the code.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover what predicts success when someone builds this way.',
        seeLessonId: 'programming-knowledge-still-counts',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.programmingKnowledgeStillCounts = {
    id: 'programming-knowledge-still-counts',
    area: 'vibe_coding',
    title: 'Programming knowledge still counts',
    claimIds: ['vibe_coding-04', 'vibe_coding-95', 'vibe_coding-68', 'vibe_coding-05'],
    headings: {
        idea: 'Is Programming Knowledge Optional Now?',
        show: 'What Predicted Success',
        apply: 'Choosing Builders',
        close: 'Boss fight',
    },
    idea: 'Suppose that a vendor demo shows a marketing intern who builds a working app from prompts in an afternoon. The pitch is clear: programming knowledge is now optional, so hire for ideas and let the tool write the code. It is a lovely story, and your hiring budget likes it too. This lesson looks at what predicts success when people build with an LLM, in studies from 2023 to 2026.',
    show: {
        illustrative: false,
        alt: 'Programming knowledge still predicts vibe coding success: both writing skill and computer-science achievement predicted performance, and computer-science achievement stayed significant after controlling for general cognitive skills, in a preregistered 2026 study of 100 tertiary students, with the models not named. Computer-science achievement correlated at r = .39 and writing skill at r = .29, with computer science adding about twice the unique variance. The ability to break a task into parts predicted success in 2023 and 2024 studies with ChatGPT, with no model version named, and technical expertise, not AI familiarity or communication skill, predicted success in a 2025 study of 36 non-major students.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-783. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Programming knowledge against general cognitive skills', 'Still predicted performance after controlling for them', '100 students, 2026, models not named'],
                ['Programming knowledge against writing skill', 'r = .39 against r = .29, and about twice the unique variance', '100 students, 2026, models not named'],
                ['Breaking a task into parts against familiarity with AI', 'A computational thinking score predicted success, and technical expertise did, not AI familiarity', 'ChatGPT, 2023 and 2024, and 36 students, 2025'],
            ],
            claimIds: ['vibe_coding-04', 'vibe_coding-95', 'vibe_coding-68'],
        },
    },
    // QUIZ-783. From the reader's own case (does programming still matter), to which skill counts more, to the skill of breaking a task into parts.
    findings: [
        {
            heading: 'Programming knowledge against general cognitive skills',
            text: 'Does programming knowledge still matter once the tool writes the code? Programming knowledge still predicts vibe coding success. Both writing skill and computer-science achievement predicted performance, and computer-science achievement stayed significant after controlling for general cognitive skills. A preregistered 2026 study of 100 tertiary students found this, in a vibe coding environment that mirrors commercial tools, and a 2025 case study found that debugging demanded a foundation in programming concepts. The row does not name the models.',
            claimId: 'vibe_coding-04',
            check: { statement: 'In a 2026 study, computer-science achievement stayed significant after controlling for general cognitive skills.', verdict: 'True' },
            badge: '100 students, 2026, models not named',
            withMyth: true,
        },
        {
            heading: 'Programming knowledge against writing skill',
            text: 'So which skill counts more, programming or writing? Of the two skills that predict vibe coding performance, programming knowledge outweighs writing. In the same 2026 study, computer-science achievement correlated at r = .39 and writing skill at r = .29, and computer science added about twice the unique variance. A 2025 study rewrote 164 HumanEval prompts at levels of English proficiency, and prompts written at a higher level gave more correct code with every model tested. The row does not name those models.',
            claimId: 'vibe_coding-95',
            check: { statement: 'In a 2026 study, writing skill predicted vibe coding performance more strongly than computer-science achievement.', verdict: 'False' },
            badge: '100 students, 2026, and HumanEval prompts, 2025',
        },
        {
            heading: 'Breaking a task into parts against familiarity with AI',
            text: 'Which skill helps a learner turn a task into requests? The ability to break a task into parts predicts success when building with an LLM. A computational thinking score predicted who could develop software with ChatGPT, and learners without programming knowledge could not turn a task into requests that the model could act on. A 2023 experiment, which its authors call limited, and a 2024 quasi-experiment with 50 learners both used ChatGPT, and the row names no model version. A 2025 study of 36 non-major students found that technical expertise, not AI familiarity or communication skill, predicted success.',
            claimId: 'vibe_coding-68',
            check: { statement: 'In a 2025 study of 36 students, familiarity with AI tools predicted success better than technical expertise.', verdict: 'False' },
            badge: 'ChatGPT, 2023 and 2024, and 36 students, 2025',
        },
    ],
    myth: {
        claimId: 'vibe_coding-05',
        heading: 'The myth of the tool that needs no programmer',
        text: 'The belief goes like this: vibe coding removes the need for programming knowledge. We searched the research for this belief and found it contradicted. Computer-science achievement predicts vibe coding performance, debugging needs programming concepts, expertise is redistributed rather than eliminated, and the capacity to verify stays experience-dependent, in studies of 2025 and 2026 tools.',
    },
    detective: {
        heading: 'Detective case',
        case: 'Your team ran a pilot in which two groups of new hires built the same small app with a vibe coding tool. One group finished with working apps, and the other group got stuck on bugs. Find what set the groups apart.',
        illustrative: true,
        clues: [
            { label: 'The writing samples', text: 'Both groups wrote equally clear essays in the hiring test.' },
            { label: 'The AI experience', text: 'The stuck group used AI chat tools every day, and the other group rarely did.' },
            { label: 'The course records', text: 'Every new hire in the group with working apps had passed a programming course, and nobody in the stuck group had.' },
            {
                label: 'The 2026 student study', claimId: 'vibe_coding-04',
                text: 'In a preregistered 2026 study of 100 students, computer-science achievement predicted vibe coding performance after controlling for general cognitive skills.',
            },
            {
                label: 'The 2026 unique variance', claimId: 'vibe_coding-95',
                text: 'In the same 2026 study, computer-science achievement added about twice the unique variance of writing skill.',
            },
            {
                label: 'The 2025 non-major study', claimId: 'vibe_coding-68',
                text: 'In a 2025 study of 36 non-major students, technical expertise, not AI familiarity or communication skill, predicted success.',
            },
        ],
        suspects: ['Their writing skill', 'Their experience with AI chat tools', 'Their programming knowledge'],
        culprit: 2,
        solution: 'Their programming knowledge. Both groups wrote equally well, which rules out writing skill, and the stuck group used AI tools more, which rules out AI experience. In a 2026 study, computer-science achievement predicted vibe coding performance and outweighed writing skill, and in a 2025 study technical expertise, not AI familiarity, predicted success.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your company wants a team of builders who make internal tools with a vibe coding tool. The hiring manager plans to screen only on a general reasoning test, a writing sample and daily use of AI chat tools, and to drop every programming question. What do you do?',
        hook: true,
        options: [
            {
                text: 'Screen on the general reasoning test alone. Programming knowledge adds nothing once you control for it.',
                claimId: 'vibe_coding-04',
                feedback: 'The finding "Programming knowledge against general cognitive skills" rules this out.',
            },
            {
                text: 'Weight the writing sample above everything, because writing skill predicts more than programming knowledge.',
                claimId: 'vibe_coding-95',
                feedback: 'The finding "Programming knowledge against writing skill" rules this out.',
            },
            {
                text: 'Pick the people who use AI chat tools the most, because familiarity with AI predicts success.',
                claimId: 'vibe_coding-68',
                feedback: 'The finding "Breaking a task into parts against familiarity with AI" rules this out.',
            },
            {
                text: 'Keep a programming question that tests how a candidate breaks a task into parts, and use the writing sample as a second signal.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how a builder puts a request into words.',
        seeLessonId: 'saying-what-you-want',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.sayingWhatYouWant = {
    id: 'saying-what-you-want',
    area: 'vibe_coding',
    title: 'Saying what you want',
    claimIds: ['vibe_coding-38', 'vibe_coding-87', 'vibe_coding-69', 'vibe_coding-93'],
    headings: {
        idea: 'A Request in Plain Words',
        show: 'What Got in the Way of the Request',
        apply: 'Supporting the Request',
        close: 'Boss fight',
    },
    idea: 'Suppose that you hand a vibe coding tool to a colleague in finance who has never programmed. They know exactly what the report must do, and they type it out in plain words. The model builds something, but not the thing that they meant. This lesson looks at what gets in the way of saying what you want to a code model, in studies from 2024 to 2026.',
    show: {
        illustrative: false,
        alt: 'People who cannot program hit a communication barrier when they prompt a code model, in a 2024 controlled study of 67 non-programmers and a 2024 user study with GPT-4 Turbo, on pre-agent chat tools. Beginners cannot reliably describe in words a program that they could write, in a 2024 study with a code model of 2023 and a 2026 course with GPT-4o mini. Chinese instructions cut pass@1 by at least 13 percent across nine code models in 2024, while GPT-5, Gemini 2.5 Pro and DeepSeek V3.2 showed only a slight English advantage in 2026, on function-level benchmarks. Blind and low-vision programmers gain speed and access from AI code assistants but meet new barriers, in three 2025 studies, one with GitHub Copilot, with the models not named.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-783. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Non-programmers and the shared vocabulary', 'A communication barrier: no shared vocabulary to say what they want', '67 non-programmers, and 10 customers with GPT-4 Turbo, 2024'],
                ['Beginners who can write the program but not describe it', 'Struggled to write working prompts, and leaving out key details was the most common failure', 'A 2023 code model and GPT-4o mini, 2024 and 2026'],
                ['A request in Chinese against one in English', 'At least 13 percent lower pass@1, and only a slight gap for current commercial models', 'Nine code models, 2024, and three models, 2026'],
                ['Blind and low-vision programmers with AI code assistants', 'Speed and access, and new barriers', 'Three 2025 studies, GitHub Copilot, models not named'],
            ],
            claimIds: ['vibe_coding-38', 'vibe_coding-87', 'vibe_coding-69', 'vibe_coding-93'],
        },
    },
    // QUIZ-783. From the reader's own case (a non-programmer), to programming students, to the language of the request, to screen reader users.
    findings: [
        {
            heading: 'Non-programmers and the shared vocabulary',
            text: 'What stands between a person who cannot program and a working request? People who cannot program hit a communication barrier when they prompt a code model. They lack the shared vocabulary and technical understanding to say what they want in terms that the model can act on. A 2024 controlled study of 67 non-programmers found this, with a 2024 user study of 10 low-code customers who edited an app through GPT-4 Turbo. Both studies used pre-agent chat tools.',
            claimId: 'vibe_coding-38',
            check: { statement: 'In 2024 studies, non-programmers lacked the vocabulary to say what they wanted in terms that a code model acts on.', verdict: 'True' },
            badge: 'Non-programmers, 2024, pre-agent chat tools',
        },
        {
            heading: 'Beginners who can write the program but not describe it',
            text: 'So can someone who knows how to program describe a program well? Beginners cannot reliably describe in words a program that they could write. A group of 120 beginning coders struggled to write and edit working prompts for problems at their own skill level, and the most common failure of more than 900 CS1 students was leaving out key details. The sources are a 2024 controlled study with a code model of 2023 on 48 problems, and a 2026 course with GPT-4o mini. These were programming students, not non-programmers.',
            claimId: 'vibe_coding-87',
            check: { statement: 'In 2024 and 2026 studies, beginning coders wrote working prompts with ease for problems at their own level.', verdict: 'False' },
            badge: 'Programming students, 2023 model and GPT-4o mini',
        },
        {
            heading: 'A request in Chinese against one in English',
            text: 'Does the language of the request matter? Writing the request in a language other than English costs accuracy, and the cost shrinks with current commercial models. Chinese instructions cut pass@1 by at least 13 percent across nine code models in 2024, while GPT-5, Gemini 2.5 Pro and DeepSeek V3.2 showed only a slight English advantage in 2026. All of these are function-level benchmarks.',
            claimId: 'vibe_coding-69',
            check: { statement: 'In 2026 benchmarks, GPT-5, Gemini 2.5 Pro and DeepSeek V3.2 showed only a slight English advantage.', verdict: 'True' },
            badge: 'Nine code models 2024, three models 2026',
        },
        {
            heading: 'Blind and low-vision programmers with AI code assistants',
            text: 'Does an AI assistant make it easier for everyone to say what they want? Blind and low-vision programmers gain speed and access from AI code assistants but meet new barriers. They struggle to convey intent and to interpret output across views, are flooded by suggestions, and are more exposed to hallucinations than sighted colleagues. Three 2025 studies found this: a task study, a two-week study of 16 screen reader programmers with GitHub Copilot, and 39 interviews. The row names GitHub Copilot, a product, but no model.',
            claimId: 'vibe_coding-93',
            check: { statement: 'In 2025 studies, blind and low-vision programmers met no new barriers with AI code assistants.', verdict: 'False' },
            badge: 'Blind and low-vision programmers, 2025, GitHub Copilot',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Across nine code models in 2024, Chinese instructions cut pass@1 by at least how many percent?',
                min: 0, max: 50, low: 13, high: 13, unit: 'percent', claimId: 'vibe_coding-69',
                reveal: 'At least 13 percent, across nine code models in 2024, on function-level benchmarks.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your company rolls out a vibe coding tool to staff who have never programmed, to junior developers, to an office that writes its requests in Chinese, and to a blind developer who uses a screen reader. The rollout plan says that anyone can describe what they want, so no support is needed. What do you do?',
        hook: true,
        options: [
            {
                text: 'Let the staff who have never programmed prompt on their own. They can say what they want in terms that the model acts on.',
                claimId: 'vibe_coding-38',
                feedback: 'The finding "Non-programmers and the shared vocabulary" rules this out.',
            },
            {
                text: 'Skip support for the junior developers, because anyone who can write a program can describe it in a prompt.',
                claimId: 'vibe_coding-87',
                feedback: 'The finding "Beginners who can write the program but not describe it" rules this out.',
            },
            {
                text: 'Tell the office that the language of a request makes no difference to any code model.',
                claimId: 'vibe_coding-69',
                feedback: 'The finding "A request in Chinese against one in English" rules this out.',
            },
            {
                text: 'Leave the screen reader user to it, because an AI assistant removes the barriers for blind programmers.',
                claimId: 'vibe_coding-93',
                feedback: 'The finding "Blind and low-vision programmers with AI code assistants" rules this out.',
            },
            {
                text: 'Support each group: shared vocabulary for non-programmers, a check for key details, a test of the request language on your model, and help with reading output for screen reader users.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover what predicts skill with the tools themselves.',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz783Lessons = [exports.whoVibeCodes, exports.programmingKnowledgeStillCounts, exports.sayingWhatYouWant];
// ---- QUIZ-788: lessons 16 to 18, Checking Unread Code and Iteration & Repair. ----
exports.handingTheCheckToATool = {
    id: 'handing-the-check-to-a-tool',
    area: 'vibe_coding',
    title: 'Handing the check to a tool',
    claimIds: ['vibe_coding-36', 'vibe_coding-76', 'vibe_coding-73'],
    headings: {
        idea: 'Who Checks the App You Did Not Read?',
        show: 'What Each Checker Caught',
        apply: 'Handing Over the Check',
        close: 'Boss fight',
    },
    idea: 'Suppose that you built a small web app with prompts, and you do not read its code. Somebody has to check that it works, and the obvious candidate is another tool: an AI tester, an evaluator or an accessibility checker. Why not let one machine grade the homework of another and get on with your day? This lesson looks at what happens when a builder hands the check to a tool, in studies from 2025 and 2026.',
    show: {
        illustrative: false,
        alt: 'Whether a generated app counts as working depends on who checks: pairwise step-level agreement between evaluators ranged from 31.8 to 93.6 percent, and only a purpose-built evaluator reached 99 percent agreement with human experts, in two 2026 web application benchmarks with frontier models that the row does not name. Every vision-language model tested performed poorly at finding the annotated bugs in 102 AI-generated web apps in 2026, and a 2025 agent tester\'s bug reports on 120 websites were 85 percent false positives. In a 2026 analysis, 300 UIs from three commercial models held 541 semantic violations that syntactic accessibility checkers cannot see, and a 2025 evaluation of ChatGPT and Claude output found semantic structure barriers that persisted.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-788. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['One app, different checkers, different verdicts', 'Pairwise agreement from 31.8 to 93.6 percent, and 99 percent with human experts only for a purpose-built evaluator', 'Two web app benchmarks, 2026, frontier models'],
                ['An AI testing agent against the annotated bugs', 'Every vision-language model tested did poorly, and 85 percent of an agent tester\'s bug reports were false positives', '102 generated apps 2026, 120 websites 2025'],
                ['Automated accessibility checks against screen reader users', '541 semantic violations in 300 UIs that syntactic checkers cannot see', '300 UIs 2026, ChatGPT and Claude 2025'],
            ],
            claimIds: ['vibe_coding-36', 'vibe_coding-76', 'vibe_coding-73'],
        },
    },
    // QUIZ-788. From the reader's own case (which checker decides), to an AI testing agent, to the limit of a check that a tool already runs.
    findings: [
        {
            heading: 'One app, different checkers, different verdicts',
            text: 'Does it matter which checker says that the app works? Whether a generated app counts as working depends on who checks. Pairwise step-level agreement between evaluators ranged from 31.8 to 93.6 percent, and only a purpose-built evaluator reached 99 percent agreement with human experts. Two 2026 end-to-end web application benchmarks with frontier models found this, and the row does not name the models.',
            claimId: 'vibe_coding-36',
            check: { statement: 'In two 2026 benchmarks, every evaluator agreed on whether a generated web app worked.', verdict: 'False' },
            badge: 'Two web app benchmarks, 2026, frontier models',
        },
        {
            heading: 'An AI testing agent against the annotated bugs',
            text: 'So can an AI testing agent do the check for you? Handing the check of a generated web app to an AI testing agent is not yet reliable. Every vision-language model tested performed poorly at finding the annotated bugs in 102 AI-generated web apps, and an agent tester\'s bug reports on 120 websites were 85 percent false positives. The sources are a 2026 benchmark with mainstream vision-language models, which the row does not name, and a 2025 agent-based tester on human-built academic websites. Whether a model can check its own work is a different question, and this row does not answer it.',
            claimId: 'vibe_coding-76',
            check: { statement: 'In a 2025 study, 85 percent of an agent tester\'s bug reports on 120 websites were false positives.', verdict: 'True' },
            badge: '102 generated apps 2026, 120 websites 2025',
        },
        {
            heading: 'Automated accessibility checks against screen reader users',
            text: 'What about a check that a tool already automates, such as accessibility? A generated interface can pass automated accessibility checks and still fail screen reader users. In a 2026 analysis, 300 UIs from three commercial models held 541 semantic violations, such as meaningless alt text, that syntactic checkers cannot see. In a 2025 evaluation of ChatGPT and Claude output, expert review found semantic structure barriers that persisted. The row covers models of 2025 to 2026, and it names ChatGPT and Claude, products, with no model version.',
            claimId: 'vibe_coding-73',
            check: { statement: 'In a 2026 analysis, 300 generated UIs held 541 semantic violations that syntactic checkers cannot see.', verdict: 'True' },
            badge: '300 UIs 2026, ChatGPT and Claude 2025',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'In two 2026 web app benchmarks, what percent agreement with human experts did a purpose-built evaluator reach?',
                min: 0, max: 100, low: 99, high: 99, unit: 'percent', claimId: 'vibe_coding-36',
                reveal: '99 percent agreement with human experts, in two 2026 end-to-end web application benchmarks with frontier models.',
            },
            {
                question: 'An agent tester checked 120 human-built websites for bugs. Guess the percent of its reports that flagged no real bug.',
                min: 0, max: 100, low: 85, high: 85, unit: 'percent', claimId: 'vibe_coding-76',
                reveal: '85 percent false positives, for a 2025 agent-based tester on 120 human-built academic websites.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'You built a web app for your team with prompts, and you do not read its code. Your plan is to let an AI testing agent find the bugs, to call the app working when any evaluator says so, and to ship once an automated accessibility checker passes. What do you do?',
        hook: true,
        options: [
            {
                text: 'Call the app working when any evaluator says that it works. Evaluators agree on that.',
                claimId: 'vibe_coding-36',
                feedback: 'The finding "One app, different checkers, different verdicts" rules this out.',
            },
            {
                text: 'Fix every bug that the AI testing agent reports, and trust it to find the rest.',
                claimId: 'vibe_coding-76',
                feedback: 'The finding "An AI testing agent against the annotated bugs" rules this out.',
            },
            {
                text: 'Ship once the automated accessibility checker passes, because a pass means that screen reader users can use the app.',
                claimId: 'vibe_coding-73',
                feedback: 'The finding "Automated accessibility checks against screen reader users" rules this out.',
            },
            {
                text: 'Treat each tool verdict as a lead: confirm the reported bugs by hand, know which evaluator gave the verdict, and add a screen reader test or an expert review.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover the loop of prompting and repair that follows a failed check.',
        seeLessonId: 'a-loop-not-one-prompt',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.aLoopNotOnePrompt = {
    id: 'a-loop-not-one-prompt',
    area: 'vibe_coding',
    title: 'A loop, not one prompt',
    claimIds: ['vibe_coding-33', 'vibe_coding-92', 'vibe_coding-86', 'vibe_coding-34'],
    headings: {
        idea: 'Where Did the One-Sentence App Go?',
        show: 'What a Session Holds',
        apply: 'Planning for the Loop',
        close: 'Boss fight',
    },
    idea: 'Suppose that you watch a demo where someone types one sentence and a finished app appears. Then you try it yourself, and an hour later you are still at the keyboard, asking the model to fix the thing that it just broke. Did you do it wrong, or did the demo leave something out? This lesson looks at what a vibe coding session looks like in practice, in studies from 2025 and 2026.',
    show: {
        illustrative: false,
        alt: 'Vibe coding in practice is an iterative loop of generation, evaluation and revision, not a single prompt, in a review of 47 sources to October 2025 and two 2025 studies of recorded sessions, with the models not named. Most prompting is repair: 61 percent of the prompts of 19 students on Replit in 2025 were debugging requests, and in 11,579 Cursor and GitHub Copilot sessions from 2025 to 2026 modification and debugging persisted across turns. As a project grows, builders manage the context of the model on purpose: in sessions from 2025 to 2026 they start new sessions and keep plans in files, and in one 108,000-line build of 2026 agents lost coherence across sessions until project knowledge was written down.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-788. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['One prompt against a loop of generation and revision', 'An iterative loop of generation, evaluation and revision', 'Review of 47 sources to October 2025, models not named'],
                ['New features against repair in the prompts', '61 percent of student prompts were debugging requests, and repair persisted across turns', 'Replit students 2025, IDE sessions 2025 to 2026, models not named'],
                ['One long session against written project knowledge', 'New sessions to refresh context, plans in files, and lost coherence until knowledge was written down', 'IDE sessions 2025 to 2026, one 2026 build'],
            ],
            claimIds: ['vibe_coding-33', 'vibe_coding-92', 'vibe_coding-86'],
        },
    },
    // QUIZ-788. From the reader's own case (what a session is), to what the turns hold, to what changes as the project grows.
    findings: [
        {
            heading: 'One prompt against a loop of generation and revision',
            text: 'What does a vibe coding session actually look like? Vibe coding in practice is an iterative loop of generation, evaluation and revision, not a single prompt. A multivocal review of 47 sources to October 2025 found this, with two 2025 qualitative studies of recorded sessions. The row does not name the models.',
            claimId: 'vibe_coding-33',
            check: { statement: 'In a review of 47 sources to October 2025, vibe coding in practice was a single prompt, not a loop.', verdict: 'False' },
            badge: '47 sources to October 2025, models not named',
            withMyth: true,
        },
        {
            heading: 'New features against repair in the prompts',
            text: 'So what fills all those turns in the loop? Most prompting in a vibe coding session is repair, not new features. Of the prompts of 19 students who thought aloud on Replit in 2025, 61 percent were debugging requests. In 11,579 Cursor and GitHub Copilot sessions from 2025 to 2026, modification and debugging persisted across consecutive turns once the opening turns had framed the task. The row does not name the models.',
            claimId: 'vibe_coding-92',
            check: { statement: 'In a 2025 Replit study, 61 percent of the students\' prompts were debugging requests.', verdict: 'True' },
            badge: 'Students 2025, sessions 2025 to 2026, no model',
        },
        {
            heading: 'One long session against written project knowledge',
            text: 'What changes as the project grows? As a project grows, builders manage the context of the model on purpose. In 11,579 real IDE chat sessions from 899 developers, in Cursor and GitHub Copilot from 2025 to 2026, developers started new sessions to refresh context and kept plans in persistent files. In one 108,000-line build, a 2026 experience report of 283 sessions by one developer, agents lost coherence across sessions until project knowledge was written down. The row names the products but no model.',
            claimId: 'vibe_coding-86',
            check: { statement: 'In a 2026 report on one 108,000-line build, agents kept coherence across sessions with no written project knowledge.', verdict: 'False' },
            badge: 'IDE sessions 2025 to 2026, one 2026 build',
        },
    ],
    myth: {
        claimId: 'vibe_coding-34',
        heading: 'The myth of the one-prompt app',
        text: 'The belief goes like this: vibe coding means one prompt that produces the finished app. We searched the research for this belief and found it contradicted. The review names one-shot prompting as the common framing and finds an iterative loop in the evidence, and recorded sessions show cycles of prompting, testing and repair, in 2025.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Students thought aloud while they vibe coded on Replit. What share of their prompts were debugging requests?',
                min: 0, max: 100, low: 61, high: 61, unit: 'percent', claimId: 'vibe_coding-92',
                reveal: '61 percent, for 19 students on Replit in 2025. The row does not name the models.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team starts a vibe coding pilot to build an internal tool that will grow over some months. The plan budgets one prompt for each feature, spends nearly all the prompting time on new features, and keeps the whole build in one long chat session. What do you do?',
        hook: true,
        options: [
            {
                text: 'Keep one prompt for each feature. A good prompt produces the finished feature in one go.',
                claimId: 'vibe_coding-33',
                feedback: 'The finding "One prompt against a loop of generation and revision" rules this out.',
            },
            {
                text: 'Keep nearly all the prompting time for new features, because repair takes few prompts.',
                claimId: 'vibe_coding-92',
                feedback: 'The finding "New features against repair in the prompts" rules this out.',
            },
            {
                text: 'Keep the whole build in one long session, with nothing written down, as the project grows.',
                claimId: 'vibe_coding-86',
                feedback: 'The finding "One long session against written project knowledge" rules this out.',
            },
            {
                text: 'Plan for cycles of generation, checking and repair, leave room for many debugging prompts, and write the plan and project knowledge into files as the tool grows.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover when asking the model again stops working.',
        seeLessonId: 'when-re-prompting-stops-working',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.whenRePromptingStopsWorking = {
    id: 'when-re-prompting-stops-working',
    area: 'vibe_coding',
    title: 'When re-prompting stops working',
    claimIds: ['vibe_coding-90', 'vibe_coding-88', 'vibe_coding-25', 'vibe_coding-26'],
    headings: {
        idea: 'Ask Again, or Stop Asking?',
        show: 'When Asking Again Helped',
        apply: 'Deciding When to Stop',
        close: 'Boss fight',
    },
    idea: 'Suppose that the model gives you broken code, so you ask again. It gives you different broken code, so you ask again, with a little more detail this time. Somewhere around the tenth try, you start to wonder whether you are coding or pulling the lever of a slot machine. This lesson looks at when asking again works and when it stops working, in studies from 2022 to 2026.',
    show: {
        illustrative: false,
        alt: 'On small, well-specified exercises, a person who rewords the request or gives feedback recovers most first-attempt failures: Codex-based Copilot in 2022 solved about half of 166 CS1 problems first time and 60 percent of the rest after changes, and ChatGPT in 2023 went from 75.5 to 97.3 percent of 184 bioinformatics exercises within seven attempts, with researchers writing the feedback. When a generated program is wrong, novices add detail to the request instead of starting over or reading the code, with a code model of 2023 and GPT-4o mini in 2026. Persistent unhelpful responses drive builders to give up: 17 of 26 participants abandoned ChatGPT in a complex web task in one 2024 study.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-788. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Rewording on small exercises against whole apps', 'Most first-attempt failures recovered: 60 percent of the rest for Copilot, 75.5 to 97.3 percent for ChatGPT', 'Copilot 2022, ChatGPT 2023, small exercises'],
                ['Adding detail against starting over or reading the code', 'Novices added detail instead of starting over or tracing the code and the failing tests', 'Novices, a 2023 model and GPT-4o mini 2026'],
                ['Persistent unhelpful responses and giving up', '17 of 26 participants abandoned the tool, and unhelpful responses raised the likelihood by a factor of 11', 'One 2024 study, ChatGPT, complex web task'],
            ],
            claimIds: ['vibe_coding-90', 'vibe_coding-88', 'vibe_coding-25'],
        },
    },
    // QUIZ-788. From the reader's own case (when asking again works), to what novices do when it fails, to the limit on a complex task.
    findings: [
        {
            heading: 'Rewording on small exercises against whole apps',
            text: 'When does asking again actually work? On small, well-specified exercises, a person who rewords the request or gives feedback recovers most first-attempt failures. Codex-based Copilot in 2022 solved about half of 166 CS1 problems first time and 60 percent of the rest after natural-language changes. ChatGPT in 2023 went from 75.5 to 97.3 percent of 184 bioinformatics exercises within seven attempts. The researchers, not novices, wrote the feedback, and the gain holds for small exercises, not for whole apps or complex web tasks.',
            claimId: 'vibe_coding-90',
            check: { statement: 'In a 2023 study, ChatGPT went from 75.5 to 97.3 percent of 184 exercises within seven attempts.', verdict: 'True' },
            badge: 'Copilot 2022, ChatGPT 2023, small exercises',
        },
        {
            heading: 'Adding detail against starting over or reading the code',
            text: 'So what do novices do when the program is wrong? When a generated program is wrong, novices add detail to the request instead of starting over or reading the code. Beginners kept extending a failing prompt even when a fresh one would have worked better, and students whose prompts failed clarified their intent instead of tracing the code or the failing tests. The sources are 120 beginning coders with a code model of 2023, whose prompting did not improve during the study, and more than 900 CS1 students with GPT-4o mini in 2026.',
            claimId: 'vibe_coding-88',
            check: { statement: 'In 2023 and 2026 studies, novices with a failing prompt started over instead of adding detail.', verdict: 'False' },
            badge: 'Novices, a 2023 model and GPT-4o mini 2026',
        },
        {
            heading: 'Persistent unhelpful responses and giving up',
            text: 'And what happens when the answers stay unhelpful on a bigger task? Persistent unhelpful responses drive builders to give up. In a complex web task, 17 of 26 participants abandoned ChatGPT, and unhelpful responses raised the likelihood of abandonment by a factor of 11. This is one 2024 study with ChatGPT of that year, and the row names the product but no model version.',
            claimId: 'vibe_coding-25',
            check: { statement: 'In one 2024 study, 17 of 26 participants abandoned ChatGPT in a complex web task.', verdict: 'True' },
            badge: 'One 2024 study, ChatGPT, complex web task',
            withMyth: true,
        },
    ],
    myth: {
        claimId: 'vibe_coding-26',
        heading: 'The myth of re-prompting until it works',
        text: 'The belief goes like this: when the AI is stuck, re-prompting until it works will get there. We searched the research for this belief and found it contradicted. Repeated prompts often restate an earlier intent, regeneration is experienced as rolling the dice, unhelpful responses drive abandonment, and models degrade when they extend their own code, in studies from 2024 to 2026.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'ChatGPT tried 184 bioinformatics exercises in 2023, with feedback from researchers. Within seven attempts, what share did it solve?',
                min: 0, max: 100, low: 97.3, high: 97.3, unit: 'percent', claimId: 'vibe_coding-90',
                reveal: '97.3 percent, up from 75.5 percent, with the researchers writing the feedback.',
            },
            {
                question: 'In a complex web task in 2024, how many of 26 participants abandoned ChatGPT?',
                min: 0, max: 26, low: 17, high: 17, unit: ' participants', claimId: 'vibe_coding-25',
                reveal: '17 of 26 participants, in one 2024 study with ChatGPT of that year.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'A colleague who cannot program builds a complex web tool with ChatGPT, and the answers keep coming back unhelpful. Their plan is to keep re-prompting, adding more detail to the same request each time, because rewording fixed their small exercises in a course. What do you do?',
        hook: true,
        options: [
            {
                text: 'Tell them that rewording a request never helps, so they must stop asking the model at all.',
                claimId: 'vibe_coding-90',
                feedback: 'The finding "Rewording on small exercises against whole apps" rules this out.',
            },
            {
                text: 'Let them keep adding detail to the same failing request, rather than start a fresh one or read the code.',
                claimId: 'vibe_coding-88',
                feedback: 'The finding "Adding detail against starting over or reading the code" rules this out.',
            },
            {
                text: 'Expect them to push through, because unhelpful answers rarely make builders give up.',
                claimId: 'vibe_coding-25',
                feedback: 'The finding "Persistent unhelpful responses and giving up" rules this out.',
            },
            {
                text: 'Split the tool into small, well-specified pieces, start a fresh prompt when a request keeps failing, and ask someone who can read the code and the failing tests to look.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover whether an explanation of the error helps the model fix it.',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz788Lessons = [exports.handingTheCheckToATool, exports.aLoopNotOnePrompt, exports.whenRePromptingStopsWorking];
