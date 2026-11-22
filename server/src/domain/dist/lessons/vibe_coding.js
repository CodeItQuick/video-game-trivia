"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz789Lessons = exports.whereTheWaitingSits = exports.fixingItOrAskingAgain = exports.explainingTheError = exports.quiz783Lessons = exports.sayingWhatYouWant = exports.programmingKnowledgeStillCounts = exports.whoVibeCodes = void 0;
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
// ---- QUIZ-789: lessons 19 to 21, Iteration & Repair. ----
exports.explainingTheError = {
    id: 'explaining-the-error',
    area: 'vibe_coding',
    title: 'Explaining the error',
    claimIds: ['vibe_coding-82', 'vibe_coding-27', 'vibe_coding-83', 'vibe_coding-47', 'vibe_coding-28'],
    headings: {
        idea: 'Help That Feels Clear',
        show: 'What Error Help Did',
        apply: 'Building Error Help',
        close: 'Boss fight',
    },
    idea: 'Suppose that a new developer on your team pastes an error from generated code into a chat window and asks what it means. The model answers in friendly plain language, and the developer nods along. Twenty minutes later the error is still there. This lesson looks at what kind of error help speeds the repair of a novice, in studies from 2023 to 2026.',
    show: {
        illustrative: false,
        alt: 'Novices who ask an AI for debugging help mostly send short requests with little context, in a 2023 semester of the GPT-3.5 era and a 2025 lab study with ChatGPT, with no model version named. A plain-language LLM explanation makes novices feel that an error is clearer without making them fix it faster: GPT-4 explanations beat compiler messages in 1 of 6 tasks in 2024, and perceived gains did not reach debugging performance in a 2026 study. Error help shaped like an expert explanation speeds novice repair where a stock LLM explanation does not, with GPT-4 in 2024 and GPT-4o in 2025. In one 2025 study, students who asked the LLM to fix errors were more likely to end with runnable code, with the models not named.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-789. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Short debugging requests against requests with context', 'Mostly short, with little context, and the 2025 ChatGPT users rarely refined them', 'Students, 2023 GPT-3.5 era and 2025 ChatGPT'],
                ['A plain-language explanation against a faster fix', 'Felt clearer, and GPT-4 beat compiler messages in 1 of 6 tasks', 'GPT-4, 2024, and 103 participants, 2026'],
                ['An expert-style explanation against a stock LLM explanation', 'Expert-shaped help sped repair, although 2025 students preferred the baseline', 'CS1 students, GPT-4 2024 and GPT-4o 2025'],
                ['Queries that ask for a fix against queries that do not', 'More likely to end with runnable code, regardless of prior knowledge', 'One 2025 study, models not named'],
            ],
            claimIds: ['vibe_coding-82', 'vibe_coding-27', 'vibe_coding-83', 'vibe_coding-47'],
        },
    },
    // QUIZ-789. From the reader's own case (what a novice sends), to a plain explanation, to an expert-shaped one, to a request for the fix itself.
    findings: [
        {
            heading: 'Short debugging requests against requests with context',
            text: 'What does a novice actually send when they ask an AI for debugging help? Novices who ask an AI for debugging help mostly send short requests with little context. Many debugging queries gave no description of the problem or of the intended behavior, and ChatGPT users wrote brief zero-shot prompts and rarely refined them. The sources are more than 2,500 queries from 52 students to an LLM teaching assistant over a 2023 semester, in the GPT-3.5 era, and a 2025 lab study of 20 introductory students with ChatGPT, with no model version named. These were students on course tasks, not builders of whole apps.',
            claimId: 'vibe_coding-82',
            check: { statement: 'In a 2023 semester of the GPT-3.5 era, novices mostly sent long debugging requests full of context.', verdict: 'False' },
            badge: 'Students, 2023 GPT-3.5 era and 2025 ChatGPT',
        },
        {
            heading: 'A plain-language explanation against a faster fix',
            text: 'So does a plain-language explanation of the error help? An LLM\'s plain-language explanation of an error makes novices feel that the error is clearer, without making them fix it faster. In a 2024 within-subjects study of 106 students, GPT-4 explanations beat compiler messages in 1 of 6 tasks. A 2026 crowdsourced study of 103 participants found that the perceived gains did not reach objective debugging performance, and the row does not name its model.',
            claimId: 'vibe_coding-27',
            check: { statement: 'In a 2024 study, GPT-4 error explanations beat compiler messages in 1 of 6 tasks.', verdict: 'True' },
            badge: 'GPT-4, 2024, and 103 participants, 2026',
            withMyth: true,
        },
        {
            heading: 'An expert-style explanation against a stock LLM explanation',
            text: 'What kind of explanation does speed up the repair? Error help shaped like an expert\'s explanation speeds novice repair where a stock LLM explanation does not. Handwritten expert explanations beat GPT-4 in 2024, and GPT-4o tuned to the expert style beat baseline GPT-4o in 2025, although the students preferred the baseline. Both were within-subjects studies of CS1 students on six debugging tasks each, 106 students with GPT-4 and 80 with GPT-4o.',
            claimId: 'vibe_coding-83',
            check: { statement: 'In 2025, students preferred GPT-4o tuned to an expert\'s style over baseline GPT-4o.', verdict: 'False' },
            badge: 'CS1 students, GPT-4 2024 and GPT-4o 2025',
            aside: {
                heading: 'What Moved Reruns and Failures More',
                text: 'In these studies, the task itself affected reruns and failures more than the message style did. The message style still moved the repair, but it was not the largest effect on reruns and failures.',
            },
        },
        {
            heading: 'Queries that ask for a fix against queries that do not',
            text: 'And what about asking the model to fix the error outright? Students building a frontend through an LLM alone were more likely to end with runnable code when their queries asked it to fix errors, regardless of prior knowledge. One 2025 study found this, with students restricted to LLM-written code on a frontend framework. The row does not name or compare the models. It holds for runnable code at the end of that task, and it does not say that the code was correct.',
            claimId: 'vibe_coding-47',
            check: { statement: 'In one 2025 study, models not named, fix requests helped only students with prior programming knowledge.', verdict: 'False' },
            badge: 'One 2025 study, models not named',
        },
    ],
    myth: {
        claimId: 'vibe_coding-28',
        heading: 'The myth of the explanation that fixes the bug',
        text: 'The belief goes like this: asking the AI to explain an error in plain language is enough for a novice to fix it. We searched for this belief and found it contradicted by two controlled studies, in 2024 with GPT-4 and in 2026. The explanations felt better and did not reliably speed up repair.',
    },
    detective: {
        heading: 'Detective case',
        case: 'Your team gave two groups of junior developers an AI help button for errors in generated code, for one month. One group fixed its errors faster, and the other group did not. Find what set the groups apart.',
        illustrative: true,
        clues: [
            { label: 'The model version', text: 'Both help buttons ran the same model version.' },
            { label: 'The survey', text: 'Both groups rated their help as clear and easy to read.' },
            { label: 'The message templates', text: 'The button of the faster group shaped each explanation like an expert\'s, and the button of the other group gave the stock explanation.' },
            {
                label: 'The 2024 and 2026 studies', claimId: 'vibe_coding-27',
                text: 'In a 2024 study with GPT-4 and a 2026 study with no model named, a plain-language LLM explanation made novices feel that the error was clearer, without making them fix it faster.',
            },
            {
                label: 'The 2025 GPT-4o study', claimId: 'vibe_coding-83',
                text: 'In a 2025 study of 80 CS1 students, GPT-4o tuned to an expert\'s style beat baseline GPT-4o, and expert-shaped help speeds novice repair.',
            },
        ],
        suspects: ['A newer model', 'Help that felt clearer', 'Help shaped like an expert\'s explanation'],
        culprit: 2,
        solution: 'Help shaped like an expert\'s explanation. Both buttons ran the same model, which rules out a newer model, and both groups found their help clear, which rules out clarity. In a 2024 study with GPT-4 and a 2026 study with no model named, help that felt clearer did not make novices fix errors faster, and in 2024 and 2025 studies with GPT-4 and GPT-4o, expert-shaped help sped repair where a stock LLM explanation did not.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team builds a help button for new developers who hit errors in generated code. The draft sends the bare error to a stock model, shows its plain-language explanation, and tells the developer not to ask the model for a fix. What do you do?',
        hook: true,
        options: [
            {
                text: 'Keep the request box as it is. Novices describe the problem and the intended behavior when they ask for help.',
                claimId: 'vibe_coding-82',
                feedback: 'The finding "Short debugging requests against requests with context" rules this out.',
            },
            {
                text: 'Ship the stock plain-language explanation, because help that feels clearer makes novices fix errors faster.',
                claimId: 'vibe_coding-27',
                feedback: 'The finding "A plain-language explanation against a faster fix" rules this out.',
            },
            {
                text: 'Pick the message style that students say they prefer, because the preferred style speeds repair.',
                claimId: 'vibe_coding-83',
                feedback: 'The finding "An expert-style explanation against a stock LLM explanation" rules this out.',
            },
            {
                text: 'Keep the rule against fix requests, because asking the model to fix errors made no difference to runnable code.',
                claimId: 'vibe_coding-47',
                feedback: 'The finding "Queries that ask for a fix against queries that do not" rules this out.',
            },
            {
                text: 'Ask the developer for the problem and the intended behavior, shape the explanation like an expert\'s, allow fix requests, and measure repair time, not how clear the help felt.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover when a builder must stop asking the AI and fix the code by hand.',
        seeLessonId: 'fixing-it-or-asking-again',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.fixingItOrAskingAgain = {
    id: 'fixing-it-or-asking-again',
    area: 'vibe_coding',
    title: 'Fixing it or asking again',
    claimIds: ['vibe_coding-89', 'vibe_coding-23', 'vibe_coding-61', 'vibe_coding-24', 'vibe_coding-59'],
    headings: {
        idea: 'Ask Again or Open the Code?',
        show: 'What the Repair Studies Found',
        apply: 'Choosing the Repair',
        close: 'Boss fight',
    },
    idea: 'Suppose that your vibe-coded app breaks, and the first fix from the AI does not work. The obvious next move is to paste the error back and ask again, and then again. At some point you start to wonder whether the tool fixes the code or only rearranges it. This lesson looks at when to keep asking the AI and when to fix the code yourself, in studies from 2024 to 2026.',
    show: {
        illustrative: false,
        alt: 'Novices given a task that the AI cannot solve outright loop on submitting the wrong generated code and asking the AI to fix it, instead of diagnosing the fault, with GPT-4o in 2024, ChatGPT in 2025 and one 2025 study with the model not named. Fixing a vibe-coded app by prompting alone is a roll of the dice, and debugging pulls the builder back into programming concepts and manual practice, in three 2025 sources with the models not named. Learners who meet a runnable bug in generated code tend to edit the code directly and succeed more often on the next attempt, while a wrong program caused by the prompt leads them to refine the prompt, in a 2026 course with the models not named. Builders move from prompting to manual editing as tasks get harder, and most edits are short last-mile repairs, often a single line, in 2025 with the models not named.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-789. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Diagnosing the fault against a loop of fix requests', 'A loop of submitting the wrong code and asking the AI to fix it', 'Novices, GPT-4o 2024, ChatGPT 2025 and one 2025 study, model not named'],
                ['Prompting alone against debugging by hand', 'A roll of the dice, and debugging pulls the builder back into programming', 'Three 2025 sources, models not named'],
                ['A bug in the code against a bug in the prompt', 'Edit a runnable bug directly, refine the prompt for a wrong program', '917 students, 2026, models not named'],
                ['Prompting on easy tasks against hand edits on hard ones', 'More hand edits as tasks get harder, mostly short, often one line', '355 students, 2025, models not named'],
            ],
            claimIds: ['vibe_coding-89', 'vibe_coding-23', 'vibe_coding-61', 'vibe_coding-24'],
        },
    },
    // QUIZ-789. From the reader's own case (the loop), to whether asking again is reliable, to where the bug came from, to the size of the hand edits.
    findings: [
        {
            heading: 'Diagnosing the fault against a loop of fix requests',
            text: 'What happens when a novice meets a task that the AI cannot solve outright? Novices given such a task fall into a loop of submitting the wrong generated code and asking the AI to fix it, instead of diagnosing the fault. Three groups showed this: 37 students with ChatGPT in 2025, 30 novices with GPT-4o in 2024 who relied on repeated prompting instead of independent debugging, and 2025 engineering students who could not find and fix bugs in generated MATLAB code. The 2025 ChatGPT study names no model version, and the MATLAB study names no model.',
            claimId: 'vibe_coding-89',
            check: { statement: 'In 2024 and 2025 studies, novices facing a task the AI could not solve diagnosed the fault themselves.', verdict: 'False' },
            badge: 'GPT-4o 2024, ChatGPT 2025, one unnamed 2025',
        },
        {
            heading: 'Prompting alone against debugging by hand',
            text: 'So is asking again a reliable way to fix a vibe-coded app? Fixing a vibe-coded app by prompting alone is a roll of the dice, and debugging pulls the builder back into programming concepts and manual practice. A 2025 grounded-theory study, a 2025 framework analysis of 8 hours of sessions, and a 2025 case of a non-programmer who built a 3D simulator with Cursor found this. The row does not name the models.',
            claimId: 'vibe_coding-23',
            check: { statement: 'In 2025 studies, models not named, prompting alone reliably fixed vibe-coded apps without programming concepts.', verdict: 'False' },
            badge: 'Three 2025 sources, models not named',
            withMyth: true,
        },
        {
            heading: 'A bug in the code against a bug in the prompt',
            text: 'Does it matter where the bug came from? Learners who meet a runnable bug in generated code tend to edit the code directly, and they succeed more often on the next attempt. A wrong program caused by the prompt leads them to refine the prompt instead. This comes from 2,636 sessions of 917 introductory students in a 2026 prompt-centered course with injected bugs, and the row does not name the models.',
            claimId: 'vibe_coding-61',
            check: { statement: 'In a 2026 course, models not named, learners who met a runnable bug in generated code mostly refined the prompt.', verdict: 'False' },
            badge: '917 students, 2026, models not named',
        },
        {
            heading: 'Prompting on easy tasks against hand edits on hard ones',
            text: 'And how big are the hand edits once they start? Builders move from prompting to manual editing as tasks get harder, and most of those edits are short last-mile repairs, often a single line. A study of 13,305 interactions from 355 introductory students in 2025 found this, and the row does not name the models. A 2025 framework analysis names the decision of when to edit by hand as a core vibe coding skill.',
            claimId: 'vibe_coding-24',
            check: { statement: 'In a 2025 study, models not named, most hand edits were short last-mile repairs, often a single line.', verdict: 'True' },
            badge: '355 students, 2025, models not named',
        },
    ],
    myth: {
        claimId: 'vibe_coding-59',
        heading: 'The myth of the fix that always helps',
        text: 'The belief goes like this: each round of asking the AI to find and fix bugs leaves the code better than before. We searched for this belief and found it contradicted. In 2025 accounts, builders applied fixes without comprehension and delegated the checks to the AI. In 2026, blind iterative fixing damaged correct code and cycled, and revision without failure detail rarely repaired.',
    },
    detective: {
        heading: 'Detective case',
        case: 'Two new developers met a bug in the same generated report. One fixed it in one try, and the other was still asking the AI an hour later. Find what set them apart.',
        illustrative: true,
        clues: [
            { label: 'The bug', text: 'Both developers met the same bug: the generated code ran, but one line gave the wrong total.' },
            { label: 'The tool', text: 'Both developers used the same vibe coding tool and the same model.' },
            { label: 'The session logs', text: 'The first developer opened the code and changed one line. The second pasted the code back with "fix it" ten times.' },
            {
                label: 'The 2026 course', claimId: 'vibe_coding-61',
                text: 'In a 2026 course of 917 students, with the models not named, learners who met a runnable bug in generated code tended to edit it directly and succeeded more often on the next attempt.',
            },
            {
                label: 'The 2024 and 2025 novices', claimId: 'vibe_coding-89',
                text: 'In 2024 and 2025 studies, with GPT-4o in 2024, ChatGPT in 2025 and one 2025 study with no model named, novices looped on submitting the wrong code and asking the AI to fix it, instead of diagnosing the fault.',
            },
            {
                label: 'The 2025 hand edits', claimId: 'vibe_coding-24',
                text: 'In a 2025 study, with the models not named, most hand edits were short last-mile repairs, often a single line.',
            },
        ],
        suspects: ['A harder bug', 'A weaker model', 'Asking the AI again instead of editing the code'],
        culprit: 2,
        solution: 'Asking the AI again instead of editing the code. The bug and the model were the same, which rules out the other two suspects. In a 2026 course with the models not named, learners who edited a runnable bug directly succeeded more often on the next attempt, and in 2024 and 2025 studies with GPT-4o, ChatGPT and one model not named, novices who looped on fix requests did not diagnose the fault.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your new teammate builds an internal tool with a vibe coding tool, and the first AI fix for a bug did not work. The plan is to keep pasting the broken code back with "fix it" until it works, and never to open the code. What do you do?',
        hook: true,
        options: [
            {
                text: 'Keep pasting the code back. Repeated fix requests are how a novice finds the fault.',
                claimId: 'vibe_coding-89',
                feedback: 'The finding "Diagnosing the fault against a loop of fix requests" rules this out.',
            },
            {
                text: 'Rely on prompting alone, because it repairs a vibe-coded app reliably without any programming.',
                claimId: 'vibe_coding-23',
                feedback: 'The finding "Prompting alone against debugging by hand" rules this out.',
            },
            {
                text: 'Treat every bug as a prompt problem and only refine the prompt, even when the generated code runs with a bug in it.',
                claimId: 'vibe_coding-61',
                feedback: 'The finding "A bug in the code against a bug in the prompt" rules this out.',
            },
            {
                text: 'Plan to rewrite whole files by hand once the task gets hard, because hand edits at that point are large.',
                claimId: 'vibe_coding-24',
                feedback: 'The finding "Prompting on easy tasks against hand edits on hard ones" rules this out.',
            },
            {
                text: 'Ask whether the bug sits in the code or in the prompt: edit a runnable bug by hand, often one line, refine the prompt when the program does the wrong thing, and stop when the AI repeats a failed fix.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how a model checks and corrects its own work, which a lesson of LLM Fundamentals covers.',
        seeLessonId: 'checking-its-own-work',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.whereTheWaitingSits = {
    id: 'where-the-waiting-sits',
    area: 'vibe_coding',
    title: 'Where the waiting sits',
    claimIds: ['vibe_coding-07', 'vibe_coding-49'],
    headings: {
        idea: 'Is the Model Keeping You Waiting?',
        show: 'Where the Time Went',
        apply: 'Cutting the Wait',
        close: 'Boss fight',
    },
    idea: 'Suppose that your team feels slow in its vibe coding sessions, and someone says that the fix is obvious: buy a faster model. Before you sign the order, it helps to know where the time in a session actually goes. Is it the model that keeps you waiting, or something else? This lesson looks at the waiting in a session, in a 2025 study of streamed chat sessions and in 2026 agent workloads.',
    show: {
        illustrative: false,
        alt: 'Much of a vibe coding session is waiting and repetition: builders spent over 20 percent of session time waiting for the model, and for some participants nearly 40 percent of prompts repeated an earlier intent, in one 2025 study of 7 live-streamed sessions with the models not named. In 2026 agent workloads the long waits sit at the user: agent turns complete quickly, and the gaps between turns are user idle periods of minutes, in GitHub Copilot traces and Claude Code and Codex sessions, with no model named.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-789. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Waiting for the model in 2025 streamed sessions', 'Over 20 percent of session time waiting, and nearly 40 percent of prompts repeated for some', '7 streamed sessions, 2025, models not named'],
                ['Waiting at the user in 2026 agent workloads', 'Agent turns complete quickly, and the gaps are user idle periods of minutes', 'GitHub Copilot traces and agent sessions, 2026, models not named'],
            ],
            claimIds: ['vibe_coding-07', 'vibe_coding-49'],
        },
    },
    // QUIZ-789. From the 2025 chat session, where the model kept the builder waiting, to 2026 agent workloads, where the waits sit at the user.
    findings: [
        {
            heading: 'Waiting for the model in 2025 streamed sessions',
            text: 'Where did the time go in a 2025 vibe coding session? Much of a vibe coding session is waiting and repetition. Builders spent over 20 percent of session time waiting for the model, and for some participants nearly 40 percent of prompts repeated an earlier intent. One 2025 grounded-theory study of 7 live-streamed sessions and 254 prompts found this, and the row does not name the models. It is a small sample, and the tools are the ones that the streamers chose in 2025.',
            claimId: 'vibe_coding-07',
            check: { statement: 'In one 2025 study, models not named, builders spent over 20 percent of session time waiting for the model.', verdict: 'True' },
            badge: '7 streamed sessions, 2025, models not named',
        },
        {
            heading: 'Waiting at the user in 2026 agent workloads',
            text: 'So is the model still the one that keeps you waiting? In 2026 agent workloads the long waits sit at the user. Agent turns complete quickly, and the gaps between turns are user idle periods of minutes. This comes from production GitHub Copilot traces of 3.2 million users in June 2026 and from 4,300 Claude Code and Codex sessions in 2026, and the row names the tools but no model. It measured agent workloads, not the 2025 streamed chat sessions of the first finding.',
            claimId: 'vibe_coding-49',
            check: { statement: 'In 2026 agent workloads, models not named, the long waits sat with the agent turns, not the user.', verdict: 'False' },
            badge: 'GitHub Copilot and agent sessions, 2026, models unnamed',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'In 2025 live-streamed vibe coding sessions, with the models not named, builders spent over what share of session time waiting for the model?',
                min: 0, max: 100, low: 20, high: 20, unit: 'percent', claimId: 'vibe_coding-07',
                reveal: 'Over 20 percent of session time, in one 2025 study of 7 live-streamed sessions, with the models not named.',
            },
            {
                question: 'For some participants in the same sessions, with the models not named, nearly what share of prompts repeated an earlier intent?',
                min: 0, max: 100, low: 40, high: 40, unit: 'percent', claimId: 'vibe_coding-07',
                reveal: 'Nearly 40 percent of prompts, for some participants in the same 2025 study.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team works in two ways: vibe coding in a chat tool, and coding agents in 2026. A colleague wants to cut the time lost in both, and proposes one fix for everything: buy a faster model tier. What do you do?',
        hook: true,
        options: [
            {
                text: 'Treat the chat sessions as useful work from start to end, with no waiting and no repeated prompts worth a look.',
                claimId: 'vibe_coding-07',
                feedback: 'The finding "Waiting for the model in 2025 streamed sessions" rules this out.',
            },
            {
                text: 'Buy the faster model tier for the agents too, because the long waits in agent workloads are the agent turns.',
                claimId: 'vibe_coding-49',
                feedback: 'The finding "Waiting at the user in 2026 agent workloads" rules this out.',
            },
            {
                text: 'Measure where the time goes in each way of working: the waits for the model and the repeated prompts in chat, and the idle gaps between turns at the user with the agents.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover where the evidence for vibe coding stops on the way to production.',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz789Lessons = [exports.explainingTheError, exports.fixingItOrAskingAgain, exports.whereTheWaitingSits];
