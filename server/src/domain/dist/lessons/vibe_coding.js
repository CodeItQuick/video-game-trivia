"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz791Lessons = exports.accessibilityOfGeneratedApps = exports.whatFailsOnTheWayLive = exports.quiz783Lessons = exports.sayingWhatYouWant = exports.programmingKnowledgeStillCounts = exports.whoVibeCodes = void 0;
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
// ---- QUIZ-791: lessons 25 and 26, Prototype to Production. ----
exports.whatFailsOnTheWayLive = {
    id: 'what-fails-on-the-way-live',
    area: 'vibe_coding',
    title: 'What fails on the way live',
    claimIds: ['vibe_coding-80', 'vibe_coding-79'],
    headings: {
        idea: 'The Tests Pass. Ship It Friday?',
        show: 'What Failed on the Way Live',
        apply: 'Going Live',
        close: 'Boss fight',
    },
    idea: 'Suppose that your team built a backend service from prompts, and it passes every functional test on a laptop. The plan is to put it live on Friday and enjoy a quiet weekend. What could go wrong between a green test run and a service that stays up? This lesson looks at two steps on the way live, deployment configuration and sustained load, in studies from 2025 and 2026.',
    show: {
        illustrative: false,
        alt: 'Deployment configuration is a weak step in going live: six LLMs produced deployable infrastructure templates on the first attempt 20.8 to 30.2 percent of the time in a 2025 benchmark, and seven models later resolved 52.9 to 75 percent of deployment tasks in a 2026 benchmark, with service readiness the largest failure stage, with the models not named. Generated service applications that pass their functional tests degrade under sustained load: in 48- to 50-hour runs, memory grew steadily in most application and environment combinations, in two studies from one group in 2025 and 2026 with Bolt and other platforms, with the models not named. The 2026 study found the same aging in human-written implementations, so functional tests miss it.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-791. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Deployment configuration on the first attempt and later', 'Deployable templates on the first attempt 20.8 to 30.2 percent of the time, and 52.9 to 75 percent of deployment tasks resolved later, with service readiness the largest failure stage', 'Six LLMs, 2025, and seven models, 2026, models not named'],
                ['Passing functional tests against running for two days', 'Memory grew steadily in most combinations in 48- to 50-hour runs, and the 2026 study found the same aging in human-written code', 'Two studies from one group, 2025 and 2026, Bolt and other platforms, models not named'],
            ],
            claimIds: ['vibe_coding-80', 'vibe_coding-79'],
        },
    },
    // QUIZ-791. From the reader's own case (the first step live, the deployment files), to what happens after the service is up.
    findings: [
        {
            heading: 'Deployment configuration on the first attempt and later',
            text: 'How well do models write the deployment files? Deployment configuration is a weak step in going live. Six LLMs produced deployable infrastructure templates on the first attempt 20.8 to 30.2 percent of the time, in DPIaC-Eval with 153 cloud scenarios in 2025. Seven models later resolved 52.9 to 75 percent of deployment tasks in FDE-Bench, with 136 Docker, Compose and Kubernetes tasks in 2026, and service readiness was the largest failure stage. The row does not name the models.',
            claimId: 'vibe_coding-80',
            check: { statement: 'In a 2025 benchmark, six LLMs produced deployable templates on the first attempt most of the time.', verdict: 'False' },
            badge: 'Two benchmarks, 2025 and 2026, models not named',
        },
        {
            heading: 'Passing functional tests against running for two days',
            text: 'So once the service is up and passes its tests, is it done? Generated service applications that pass their functional tests degrade under sustained load. In 48- to 50-hour runs, memory grew steadily in most application and environment combinations. Two studies from one group found this in 2025 and 2026, with Bolt and other LLM generation platforms on BaxBench backend scenarios, and the row does not name the models. The 2026 study found the same aging patterns in human-written implementations, so the finding is that functional tests miss it, not that generated code ages worse.',
            claimId: 'vibe_coding-79',
            check: { statement: 'In a 2026 study, generated services aged worse under sustained load than human-written ones.', verdict: 'False' },
            badge: 'One group, 2025 and 2026, models not named',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'On the first attempt, how often did six LLMs produce a deployable infrastructure template?',
                min: 0, max: 100, low: 20.8, high: 30.2, unit: 'percent', claimId: 'vibe_coding-80',
                reveal: '20.8 to 30.2 percent of the time, in a 2025 benchmark of 153 cloud scenarios.',
            },
            {
                question: 'In a 2026 benchmark, what share of deployment tasks did seven models resolve?',
                min: 0, max: 100, low: 52.9, high: 75, unit: 'percent', claimId: 'vibe_coding-80',
                reveal: '52.9 to 75 percent of the tasks, in 136 Docker, Compose and Kubernetes tasks.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team built a backend service with a vibe coding platform, and it passes all of its functional tests. The plan is to ask the model for the Docker and Kubernetes files, run them once, and call the service ready for production. What do you do?',
        hook: true,
        options: [
            {
                text: 'Trust the first deployment files that the model writes, because generated infrastructure templates usually deploy on the first attempt.',
                claimId: 'vibe_coding-80',
                feedback: 'The finding "Deployment configuration on the first attempt and later" rules this out.',
            },
            {
                text: 'Call the service ready, because passing its functional tests shows that it stays healthy under sustained load.',
                claimId: 'vibe_coding-79',
                feedback: 'The finding "Passing functional tests against running for two days" rules this out.',
            },
            {
                text: 'Treat the deployment files as a draft, check that each service starts and becomes ready, and run a long load test that watches memory before you call it ready.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover the accessibility of a generated app.',
        seeLessonId: 'accessibility-of-generated-apps',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.accessibilityOfGeneratedApps = {
    id: 'accessibility-of-generated-apps',
    area: 'vibe_coding',
    title: 'Accessibility of generated apps',
    claimIds: ['vibe_coding-77', 'vibe_coding-102', 'vibe_coding-78', 'vibe_coding-103'],
    headings: {
        idea: 'Who Can Use What You Built?',
        show: 'Accessibility in Generated Apps',
        apply: 'Shipping an Accessible App',
        close: 'Boss fight',
    },
    idea: 'Suppose that you build a booking site from prompts, and it looks great on your screen. Then a customer who uses a screen reader writes in to say that they cannot book anything. Did the model know about accessibility, and did anyone ask it to care? This lesson looks at the accessibility of generated websites and Android screens, in studies from 2024 to 2026.',
    show: {
        illustrative: false,
        alt: 'Websites built from prompts mostly ship with accessibility failures: 84 percent of ChatGPT-built sites from 88 developers had violations with GPT-3.5 in 2024, and AI design tools and website builders produced contrast, target size and screen reader problems in 2024 and 2025. Developers without accessibility training rarely ask an AI coding assistant for accessible code and skip the manual steps it suggests, with GitHub Copilot in 2024 and 2025, with no model named. Asking for accessibility in the prompt reduced violations with ChatGPT and Claude but semantic barriers persisted, and it did not improve compliance across five AI design tools, in 2025. Generated Android screens carry faults too, and Jetpack Compose screens were more accessible than other layout methods, in one 2026 paper with no model version named.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-791. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Generated websites against accessibility checks', 'Mostly ship with failures: 84 percent of the ChatGPT-built sites had violations', 'GPT-3.5, 2024, tools and builders, 2024 and 2025, and developer-built sites, 2026'],
                ['Developers without accessibility training and the assistant', 'Rarely ask for accessible code, and skip the manual steps it suggests', 'GitHub Copilot, 2024 and 2025, one research group, no model named'],
                ['An accessibility request in the prompt against a checked site', 'Fewer violations with ChatGPT and Claude, but semantic barriers persisted, and no gain across five design tools', 'Two 2025 evaluations against WCAG 2.1, no model version named'],
                ['Jetpack Compose screens against other layout methods', 'Android screens carry faults too, and Compose screens were more accessible', 'One 2026 paper, ChatGPT, Sabiá and GitHub Copilot, no model version'],
            ],
            claimIds: ['vibe_coding-77', 'vibe_coding-102', 'vibe_coding-78', 'vibe_coding-103'],
        },
    },
    // QUIZ-791. From the reader's own case (a generated website), to one cause, to the prompt fix and its limit, to native mobile screens.
    findings: [
        {
            heading: 'Generated websites against accessibility checks',
            text: 'How accessible is a site built from prompts? Websites built from prompts mostly ship with accessibility failures. In a 2024 study with GPT-3.5, 84 percent of the ChatGPT-built sites from 88 developers had violations. Five AI design tools with 50 UIs in 2025, and three generative website builders tested with a screen reader in 2024, produced contrast, target size and screen reader problems. The LLM-built sites of 20 professional developers in 2026 had consistent structural failures, and the row does not name the models of the other studies.',
            claimId: 'vibe_coding-77',
            check: { statement: 'In a 2024 study with GPT-3.5, most ChatGPT-built sites had accessibility violations.', verdict: 'True' },
            badge: 'GPT-3.5 in 2024, and other studies to 2026',
        },
        {
            heading: 'Developers without accessibility training and the assistant',
            text: 'Why do so many of those sites fail? One cause is the developer at the keyboard. Developers without accessibility training rarely ask an AI coding assistant for accessible code, and they skip the manual steps that it suggests, such as replacing placeholder alt text. A 2024 formative study of 16 developers and a 2025 controlled study of 20 novice developers, both by one research group, found this with GitHub Copilot. The row names GitHub Copilot, a product, but no model.',
            claimId: 'vibe_coding-102',
            check: { statement: 'In 2024 and 2025 studies, untrained developers usually replaced the placeholder alt text that the assistant suggested.', verdict: 'False' },
            badge: 'GitHub Copilot, 2024 and 2025, one group',
        },
        {
            heading: 'An accessibility request in the prompt against a checked site',
            text: 'So can you just ask for accessibility in the prompt? Asking for accessibility in the prompt does not make a generated site accessible. With ChatGPT and Claude, the request reduced violations, but semantic barriers persisted. Across five AI design tools, the request did not improve compliance. Two 2025 evaluations against WCAG 2.1 found this, and the row names ChatGPT and Claude, products, but no model version.',
            claimId: 'vibe_coding-78',
            check: { statement: 'In 2025 evaluations, asking ChatGPT and Claude for accessibility removed the semantic barriers.', verdict: 'False' },
            badge: 'ChatGPT, Claude and design tools, 2025',
        },
        {
            heading: 'Jetpack Compose screens against other layout methods',
            text: 'Do native mobile apps escape the problem? Generated native Android screens carry accessibility faults too, and the layout toolkit matters. Across 702 issues in four studies, Jetpack Compose screens were more accessible than screens built with other layout methods. One 2026 paper with four studies of seven mobile UI types found this, with ChatGPT, Sabiá and GitHub Copilot, and the row names no model version. The same paper found that explicit requests for accessibility often added problems.',
            claimId: 'vibe_coding-103',
            check: { statement: 'In one 2026 paper, generated Jetpack Compose screens were more accessible than screens from other layout methods.', verdict: 'True' },
            badge: 'One 2026 paper, Android, no model version',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Of the ChatGPT-built sites from 88 developers, what share had accessibility violations?',
                min: 0, max: 100, low: 84, high: 84, unit: 'percent', claimId: 'vibe_coding-77',
                reveal: '84 percent, in a 2024 study with GPT-3.5.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team ships a booking site and an Android app, both generated with AI tools by developers with no accessibility training. The plan is to add "make it accessible" to each prompt, leave the developers to it, and skip any accessibility test before launch. What do you do?',
        hook: true,
        options: [
            {
                text: 'Skip the test, because a site built from prompts is accessible by default.',
                claimId: 'vibe_coding-77',
                feedback: 'The finding "Generated websites against accessibility checks" rules this out.',
            },
            {
                text: 'Leave it to the developers, because they will ask the assistant for accessible code and follow the manual steps that it suggests.',
                claimId: 'vibe_coding-102',
                feedback: 'The finding "Developers without accessibility training and the assistant" rules this out.',
            },
            {
                text: 'Keep the line in the prompt as the fix, because asking for accessibility makes a generated site accessible.',
                claimId: 'vibe_coding-78',
                feedback: 'The finding "An accessibility request in the prompt against a checked site" rules this out.',
            },
            {
                text: 'Leave the Android app alone, because generated native screens carry no accessibility faults, whatever the layout toolkit.',
                claimId: 'vibe_coding-103',
                feedback: 'The finding "Jetpack Compose screens against other layout methods" rules this out.',
            },
            {
                text: 'Test the site and the app with an accessibility checker and a screen reader before launch, fix what the test finds, and build the Android screens with Jetpack Compose.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover the vulnerability rate of generated code, which the security area grades.',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz791Lessons = [exports.whatFailsOnTheWayLive, exports.accessibilityOfGeneratedApps];
