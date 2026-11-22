"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz786Lessons = exports.checkingByRunningTheApp = exports.whatAWorkingBuildNeeds = exports.itBuildsButDoesItDoTheJob = exports.quiz783Lessons = exports.sayingWhatYouWant = exports.programmingKnowledgeStillCounts = exports.whoVibeCodes = void 0;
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
// ---- QUIZ-786: lessons 10 to 12, Whole-App Generation and Checking Unread Code. ----
exports.itBuildsButDoesItDoTheJob = {
    id: 'it-builds-but-does-it-do-the-job',
    area: 'vibe_coding',
    title: 'It builds, but does it do the job',
    claimIds: ['vibe_coding-98', 'vibe_coding-97', 'vibe_coding-96', 'vibe_coding-99'],
    headings: {
        idea: 'A Green Build Is Not a Finish Line',
        show: 'Where Builds and Jobs Part Ways',
        apply: 'Accepting a Generated App',
        close: 'Boss fight',
    },
    idea: 'Suppose that a coding agent hands you an Android app, and the build log is all green. You install it, tap the main button, and nothing useful happens. A green build feels like a finish line, and it is a very convincing one. This lesson looks at the gap between a generated project that builds or runs and one that does the job, in studies from 2024 to 2026.',
    show: {
        illustrative: false,
        alt: 'A successful build hides whether a generated mobile app works: the best of 12 LLMs, GPT-5, made 18.8 percent of 101 Android apps functionally correct in 2025, and OpenHarmony apps built in 95 to 100 percent of tasks while only 48 to 58 percent completed the task, across eight LLMs not named, in 2026. A generated game that runs is often not the game that was asked for, and game rules and ending conditions are the hardest parts, in 2026 benchmarks with the models not named. Turning a mockup into a web page fails mostly on the visual elements, and interaction fails more than layout, in Design2Code, 2024, with GPT-4V, GPT-4o, Gemini and Claude models, a 2024 GPT-4o study, and 2025 studies with the models not named. Agents that build a whole spreadsheet model fall short of professional modeling standards, and the result degrades once it chains more than a few calculations, in 2026 and 2025 studies of 18 agents, GPT models and ChatGPT.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-786. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['A mobile app that builds against one that completes the task', 'The build hides it: 18.8 percent of Android apps functionally correct at best, and OpenHarmony apps built in 95 to 100 percent of tasks but completed 48 to 58 percent', 'GPT-5 and 11 other LLMs 2025, eight LLMs 2026'],
                ['A game that runs against the game that was asked for', 'Running is well ahead of meeting the specification, and rules and endings are hardest', 'Game benchmarks, 2026, models not named'],
                ['A web page from a mockup: elements, layout and interaction', 'Fails mostly on the elements, and interaction fails more than layout', 'GPT-4V, GPT-4o, Gemini and Claude models 2024, 2025 studies'],
                ['A spreadsheet model with more than a few chained calculations', 'Short of professional standards, and degrades past a few chained calculations', '18 agents and GPT models 2026, ChatGPT 2025'],
            ],
            claimIds: ['vibe_coding-98', 'vibe_coding-97', 'vibe_coding-96', 'vibe_coding-99'],
        },
    },
    // QUIZ-786. From the reader's own case (a green build), to a game that runs, to a page from a mockup, to the limit of a long chain of calculations.
    findings: [
        {
            heading: 'A mobile app that builds against one that completes the task',
            text: 'Does a successful build tell you that a generated mobile app works? It does not: a successful build hides whether the app works. In AppForge, a 2025 benchmark of 101 Android apps, the best of 12 LLMs was GPT-5, and it made 18.8 percent of the apps functionally correct. In OpenHarmony Bench, a 2026 benchmark of eight LLMs, the apps built in 95 to 100 percent of tasks, while only 48 to 58 percent completed the task. The row does not name those eight models.',
            claimId: 'vibe_coding-98',
            check: { statement: 'In AppForge, 2025, GPT-5 made most of 101 generated Android apps functionally correct.', verdict: 'False' },
            badge: 'Android and OpenHarmony apps, 2025 and 2026',
            aside: {
                heading: 'Agent design matters too',
                text: 'A third benchmark, SWE-Bench Mobile in 2026, tested 22 agent and model configurations. The best configuration scored 12 percent. Agent design made up to a sixfold gap, and the row does not name the models.',
            },
        },
        {
            heading: 'A game that runs against the game that was asked for',
            text: 'So is a generated game that runs the game that you asked for? Often it is not: whether the project executes runs well ahead of whether it meets the specification. Game rules and ending conditions are the hardest parts. Spec2Game, a 2026 benchmark of 14 LLMs and 3,330 generated projects, and GameXpert-Bench, 97 games across 11 genres in 2026, found this, and the row does not name those models. In GameXpert-Bench, coding agents built playable foundations better than they verified runtime behavior.',
            claimId: 'vibe_coding-97',
            check: { statement: 'In 2026 benchmarks, game rules and ending conditions were the easiest parts of generated games.', verdict: 'False' },
            badge: 'Game benchmarks, 2026, models not named',
        },
        {
            heading: 'A web page from a mockup: elements, layout and interaction',
            text: 'What goes wrong when a model turns a screenshot or a mockup into a web page? It fails mostly on the visual elements themselves, and interaction fails more than layout. Models omit, distort and misplace elements, and they generate interactive behavior worse than the static page. Design2Code tested GPT-4V, GPT-4o, Gemini and Claude models of 2024 on 484 real web pages, and judges found GPT-4V pages fit to replace the original in 49 percent of cases. Interaction2Code, with 127 pages and 374 interactions, and FullFront are 2025 sources of the row, which does not name their models.',
            claimId: 'vibe_coding-96',
            check: { statement: 'In 2024 and 2025 studies, generated web pages handled interaction better than the static page.', verdict: 'False' },
            badge: 'Web pages from mockups, 2024 and 2025 studies',
        },
        {
            heading: 'A spreadsheet model with more than a few chained calculations',
            text: 'What happens when the request is a whole financial model? Agents that build a whole spreadsheet model from a request fall short of professional modeling standards, and the result degrades once the model chains more than a few calculations. WorkstreamBench tested 18 agents on end-to-end finance spreadsheet tasks in 2026, and the row does not name their models. A 2026 study of GPT models and a 2025 evaluation of ChatGPT on spreadsheet modeling assessments are the other sources of the row.',
            claimId: 'vibe_coding-99',
            check: { statement: 'In 2026, agents that built a whole finance spreadsheet model met professional modeling standards.', verdict: 'False' },
            badge: '18 agents and GPT models 2026, ChatGPT 2025',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'In a 2025 benchmark of 101 generated Android apps, what share did the best of 12 LLMs make functionally correct?',
                min: 0, max: 100, low: 18.8, high: 18.8, unit: 'percent', claimId: 'vibe_coding-98',
                reveal: '18.8 percent, by GPT-5, the best of 12 LLMs in AppForge, 2025.',
            },
            {
                question: 'In a 2026 benchmark, generated OpenHarmony apps built in 95 to 100 percent of tasks. In what share did they complete the task?',
                min: 0, max: 100, low: 48, high: 58, unit: 'percent', claimId: 'vibe_coding-98',
                reveal: '48 to 58 percent of tasks, across eight LLMs in OpenHarmony Bench, 2026.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team uses coding agents to build four things for a client: an Android app, a small browser game, a web page from a designer\'s mockup, and a finance spreadsheet model. The team lead proposes one acceptance rule: if it builds and runs, it ships. What do you do?',
        hook: true,
        options: [
            {
                text: 'Accept the Android app on its clean build, because a generated app that builds is an app that works.',
                claimId: 'vibe_coding-98',
                feedback: 'The finding "A mobile app that builds against one that completes the task" rules this out.',
            },
            {
                text: 'Accept the game as soon as it runs without errors, because a game that runs follows its specification.',
                claimId: 'vibe_coding-97',
                feedback: 'The finding "A game that runs against the game that was asked for" rules this out.',
            },
            {
                text: 'Compare only the page layout with the mockup, because interaction is the easy part for the model.',
                claimId: 'vibe_coding-96',
                feedback: 'The finding "A web page from a mockup: elements, layout and interaction" rules this out.',
            },
            {
                text: 'Trust the whole spreadsheet model once its first few calculations check out.',
                claimId: 'vibe_coding-99',
                feedback: 'The finding "A spreadsheet model with more than a few chained calculations" rules this out.',
            },
            {
                text: 'Check each one against the job itself: the app features, the game rules and ending, the page elements and interactions, and every chained calculation.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover what a generated app needs to run on another machine.',
        seeLessonId: 'what-a-working-build-needs',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.whatAWorkingBuildNeeds = {
    id: 'what-a-working-build-needs',
    area: 'vibe_coding',
    title: 'What a working build needs',
    claimIds: ['vibe_coding-14', 'vibe_coding-65'],
    headings: {
        idea: 'It Worked on the Build Machine',
        show: 'Two Signs of a Working Build',
        apply: 'Handing Over a Generated App',
        close: 'Boss fight',
    },
    idea: 'Suppose that a coding agent builds a complete app for a client, and it runs on the machine where the agent built it. You zip it up, send it over, and wait for the thank-you email. Instead you get a stack trace. This lesson looks at one signal that predicts whether a generated app works, and at why some generated apps fail on another machine, in studies of 2026.',
    show: {
        illustrative: false,
        alt: 'Self-testing during generation predicts whether a generated application works, with a Pearson correlation of 0.72 against end-to-end accuracy, across 16 frontier models of 2026 not named, and the finding is correlational. A complete app generated by a coding agent often does not run on another machine: 68.3 percent of artifacts ran out of the box in a clean environment, and half of the failures were missing dependencies and configuration rather than faulty code, in one 2026 study of 300 artifacts from three coding agents not named.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-786. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Self-testing during generation and end-to-end accuracy', 'A Pearson correlation of 0.72, and correlational only', '16 frontier models, 2026, models not named'],
                ['An app on the build machine against a clean environment', '68.3 percent ran out of the box, and half of the failures were missing dependencies and configuration', '300 artifacts, three coding agents, 2026'],
            ],
            claimIds: ['vibe_coding-14', 'vibe_coding-65'],
        },
    },
    // QUIZ-786. From the build itself (does it work as it is made), to the handover (does it run anywhere else).
    findings: [
        {
            heading: 'Self-testing during generation and end-to-end accuracy',
            text: 'Is there a sign during generation that the app will work? Self-testing during generation predicts whether a generated application works, with a Pearson correlation of 0.72 against end-to-end accuracy. Vibe Code Bench found this across 16 frontier models of 2026, and the row does not name them. The finding is correlational, so it does not show that adding self-tests makes an app work. RepoZero independently names self-verification through generated tests as the critical direction.',
            claimId: 'vibe_coding-14',
            check: { statement: 'In Vibe Code Bench, 2026, self-testing during generation correlated at 0.72 with end-to-end accuracy.', verdict: 'True' },
            badge: '16 frontier models, 2026, correlational',
        },
        {
            heading: 'An app on the build machine against a clean environment',
            text: 'So the app works where it was built, but will it run on another machine? A complete app generated by a coding agent often does not. In a clean environment, 68.3 percent of artifacts ran out of the box, and half of the failures were missing dependencies and configuration rather than faulty code. One 2026 study of 300 artifacts from three coding agents across Python, JavaScript and Java found this. The row does not name the agents or their models.',
            claimId: 'vibe_coding-65',
            check: { statement: 'In one 2026 study, most failures of generated apps in a clean environment came from faulty code.', verdict: 'False' },
            badge: '300 artifacts, three coding agents, 2026',
            aside: {
                heading: 'By language',
                text: 'Java artifacts ran out of the box at 44 percent in the 2026 study. The row gives no rate for Python or JavaScript alone.',
            },
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Across 16 frontier models of 2026, how strongly did self-testing during generation correlate with end-to-end accuracy?',
                min: 0, max: 1, low: 0.72, high: 0.72, unit: '', claimId: 'vibe_coding-14',
                reveal: 'A Pearson correlation of 0.72, in Vibe Code Bench, 2026.',
            },
            {
                question: 'In one 2026 study of 300 artifacts from coding agents, what share ran out of the box in a clean environment?',
                min: 0, max: 100, low: 68.3, high: 68.3, unit: 'percent', claimId: 'vibe_coding-65',
                reveal: '68.3 percent of artifacts, across Python, JavaScript and Java, in 2026.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team will hand a generated app to a client, who runs it on their own servers. To save time, the plan drops the tests that the agent writes and runs while it builds, and sends the code exactly as it ran on the build machine. What do you do?',
        hook: true,
        options: [
            {
                text: 'Drop the self-tests, because whether the agent tests its own work says nothing about whether the app works.',
                claimId: 'vibe_coding-14',
                feedback: 'The finding "Self-testing during generation and end-to-end accuracy" rules this out.',
            },
            {
                text: 'Send the code as it is, because a generated app that runs where it was built runs on any machine.',
                claimId: 'vibe_coding-65',
                feedback: 'The finding "An app on the build machine against a clean environment" rules this out.',
            },
            {
                text: 'Keep the self-tests, and run the app in a clean environment, with its dependencies and configuration listed, before you hand it over.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how a builder who does not read the code checks the app.',
        seeLessonId: 'checking-by-running-the-app',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.checkingByRunningTheApp = {
    id: 'checking-by-running-the-app',
    area: 'vibe_coding',
    title: 'Checking by running the app',
    claimIds: ['vibe_coding-06', 'vibe_coding-53', 'vibe_coding-46'],
    headings: {
        idea: 'I Ran It, and It Looked Right',
        show: 'How Builders Check',
        apply: 'Signing Off on a Tool',
        close: 'Boss fight',
    },
    idea: 'Suppose that you ask a colleague how they know that the tool they built with AI works. "I ran it, and it looked right," they say, with total confidence. That answer is so common that it barely sounds like an answer. This lesson looks at how people who build with AI check what it gives them, in studies of 2025 and 2026.',
    show: {
        illustrative: false,
        alt: 'Vibe coders mostly verify by running the app: quality assurance is often skipped, outputs are kept unmodified, or checks are delegated back to the AI, and builders rarely analyze or edit the code, in 2025 studies with the models not named. People who code with AI mostly check its output by running it, automated tests and review by another person are rare, and confidence in the check tracks confidence in the tool and in oneself, not the strategy used, in 527 accounts from a 2025 survey of researchers who write code, with the models not named. Developers in real IDE chat sessions delegate diagnosis, comprehension and validation to the AI, in 11,579 Cursor and GitHub Copilot sessions of 2025 to 2026, with no model named.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-786. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Vibe coders: running the app against reading the code', 'Mostly run the app, and rarely analyze or edit the code', 'Practitioner sources and students, 2025, models not named'],
                ['People who code with AI: confidence in the check against the strategy', 'Tests and review by another person are rare, and confidence tracks the tool and oneself, not the strategy', '527 survey accounts, 2025, models not named'],
                ['Developers in IDE chat: handing the check to the AI', 'Delegate diagnosis, comprehension and validation to the AI', 'Cursor and GitHub Copilot sessions, 2025 to 2026'],
            ],
            claimIds: ['vibe_coding-06', 'vibe_coding-53', 'vibe_coding-46'],
        },
    },
    // QUIZ-786. From the reader's own case (a vibe coder), to how sure a builder feels, to developers who hand the check back to the AI.
    findings: [
        {
            heading: 'Vibe coders: running the app against reading the code',
            text: 'How does a vibe coder check that the app works? Vibe coders mostly verify by running the app. Quality assurance is often skipped, outputs are kept unmodified, or checks are delegated back to the AI, and builders rarely analyze or edit the code. A 2025 grey literature review of 101 practitioner sources, a 2025 Replit think-aloud study with students, and a 2025 hackathon found this. The row does not name the models.',
            claimId: 'vibe_coding-06',
            check: { statement: 'In 2025 studies, vibe coders often analyzed and edited the generated code to check it.', verdict: 'False' },
            badge: 'Practitioner sources and students, 2025, models not named',
        },
        {
            heading: 'People who code with AI: confidence in the check against the strategy',
            text: 'So does a builder who feels sure about the check have a good check? People who code with AI mostly check its output by running it, and automated tests and review by another person are rare. Their confidence in the check tracks confidence in the tool and in themselves, not the strategy used. This comes from 527 accounts in a 2025 survey of researchers who write code, with a 2025 grey literature review of skipped testing. The tools are those of 2025, and the row does not name the models.',
            claimId: 'vibe_coding-53',
            check: { statement: 'In a 2025 survey, confidence in the check tracked the strategy that researchers used.', verdict: 'False' },
            badge: '527 survey accounts, 2025, models not named',
        },
        {
            heading: 'Developers in IDE chat: handing the check to the AI',
            text: 'Do developers in an IDE check the code themselves? In real IDE chat sessions, developers delegate diagnosis, comprehension and validation to the AI rather than checking code and outputs themselves. The data are 11,579 Cursor and GitHub Copilot sessions from 899 developers, committed to public repositories from 2025 to 2026, with a 2025 grey literature review of checks delegated back to the AI. The row names Cursor and GitHub Copilot, which are products, but no model.',
            claimId: 'vibe_coding-46',
            check: { statement: 'In IDE chat sessions of 2025 to 2026, developers delegated validation to the AI.', verdict: 'True' },
            badge: 'Cursor and GitHub Copilot sessions, 2025 to 2026',
        },
    ],
    detective: {
        heading: 'Detective case',
        case: 'A small team built an internal tool with AI help, and a bug reached its users a week after launch. Every builder on the team had said that the tool worked, and each felt sure of it. Find how the team checked the tool before launch.',
        illustrative: true,
        clues: [
            { label: 'The repository', text: 'The repository holds no test files.' },
            { label: 'The pull requests', text: 'No pull request has a comment from a reviewer.' },
            { label: 'The chat log with the AI', text: 'The team asked the AI only to add features, never to review, explain or test the code.' },
            { label: 'The team chat', text: 'After each prompt, a builder posted a screenshot of the running tool and wrote "works".' },
            {
                label: 'The 2025 practitioner review', claimId: 'vibe_coding-06',
                text: 'In 2025 studies, vibe coders mostly verified by running the app, and rarely analyzed or edited the code.',
            },
            {
                label: 'The 2025 survey', claimId: 'vibe_coding-53',
                text: 'In a 2025 survey of researchers who write code, confidence in the check tracked confidence in the tool and in oneself, not the strategy used.',
            },
            {
                label: 'The IDE chat sessions', claimId: 'vibe_coding-46',
                text: 'In IDE chat sessions of 2025 to 2026, developers delegated diagnosis, comprehension and validation to the AI.',
            },
        ],
        suspects: ['Automated tests', 'Review by a colleague', 'A check handed to the AI', 'Running the tool and looking at it'],
        culprit: 3,
        solution: 'Running the tool and looking at it. The repository holds no tests, and no pull request has a reviewer, which rules out the first two. The chat log shows no request to review, explain or test, which rules out a check handed to the AI. The screenshots point to running the tool, the check that 2025 studies found most often, and a 2025 survey found that confidence in a check tracks confidence in the tool and in oneself, not the strategy.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team inherits three internal tools: one vibe coded by a product manager, one written with an AI assistant by a researcher, and one built in Cursor chat sessions by a developer. Each builder says that the tool works, and each feels sure. Your manager wants to sign off on all three today. What do you do?',
        hook: true,
        options: [
            {
                text: 'Sign off on the vibe-coded tool, because its builder will have read and edited the generated code.',
                claimId: 'vibe_coding-06',
                feedback: 'The finding "Vibe coders: running the app against reading the code" rules this out.',
            },
            {
                text: 'Sign off on the researcher\'s tool, because a builder who feels sure shows that the check was a good one.',
                claimId: 'vibe_coding-53',
                feedback: 'The finding "People who code with AI: confidence in the check against the strategy" rules this out.',
            },
            {
                text: 'Sign off on the Cursor tool, because a developer in an IDE chat session checks the code and outputs personally.',
                claimId: 'vibe_coding-46',
                feedback: 'The finding "Developers in IDE chat: handing the check to the AI" rules this out.',
            },
            {
                text: 'Ask how each tool was checked, not how sure its builder feels, and add an automated test or a second reader for the parts that matter before you sign off.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover what a builder who cannot read the code is able to check.',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz786Lessons = [exports.itBuildsButDoesItDoTheJob, exports.whatAWorkingBuildNeeds, exports.checkingByRunningTheApp];
