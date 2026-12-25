"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz791Lessons = exports.accessibilityOfGeneratedApps = exports.whatFailsOnTheWayLive = exports.quiz790Lessons = exports.nonCodersPastThePrototype = exports.theProductionReadinessCliff = exports.whereTheEvidenceStops = exports.quiz789Lessons = exports.whereTheWaitingSits = exports.fixingItOrAskingAgain = exports.explainingTheError = exports.quiz788Lessons = exports.whenRePromptingStopsWorking = exports.aLoopNotOnePrompt = exports.handingTheCheckToATool = exports.quiz787Lessons = exports.checkingWithoutReadingTheCode = exports.silentFailures = exports.cannotReadCannotCheck = exports.quiz786Lessons = exports.checkingByRunningTheApp = exports.whatAWorkingBuildNeeds = exports.itBuildsButDoesItDoTheJob = exports.quiz785Lessons = exports.extendingCodeVersusBuildingIt = exports.aFrontendOverAnEmptyBackend = exports.benchmarkScoresDoNotCarryOver = exports.quiz784Lessons = exports.aWholeAppFromASpec = exports.whoLeadsTheBuild = exports.whatPredictsSkillWithTheTools = exports.quiz783Lessons = exports.sayingWhatYouWant = exports.programmingKnowledgeStillCounts = exports.whoVibeCodes = void 0;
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
                min: 0, max: 100, low: 41, high: 41, unit: '%', claimId: 'vibe_coding-40',
                reveal: '41 percent of sessions, in one 2026 dataset of almost 18,000 open-source sessions.',
            },
            {
                question: 'In the same sessions, in what share did the human write all of the committed code?',
                min: 0, max: 100, low: 25, high: 25, unit: '%', claimId: 'vibe_coding-40',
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
                min: 0, max: 50, low: 13, high: 13, unit: '%', claimId: 'vibe_coding-69',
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
        seeLessonId: 'what-predicts-skill-with-the-tools',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz783Lessons = [exports.whoVibeCodes, exports.programmingKnowledgeStillCounts, exports.sayingWhatYouWant];
// ---- QUIZ-784: lessons 4 to 6, Builders & Skills and Whole-App Generation. ----
exports.whatPredictsSkillWithTheTools = {
    id: 'what-predicts-skill-with-the-tools',
    area: 'vibe_coding',
    title: 'What predicts skill with the tools',
    claimIds: ['vibe_coding-84', 'vibe_coding-85', 'vibe_coding-02'],
    headings: {
        idea: 'Who Gets Good with the Tools?',
        show: 'What Marked the Skilled Users',
        apply: 'Spotting Skill with the Tools',
        close: 'Boss fight',
    },
    idea: 'Suppose that you run a course where students build with an AI coding assistant, and you want to know early who will do well. The easy signals are close at hand: a score on an AI literacy survey, or how good each student says their app is. Surveys are cheap, and students are rarely shy about their own work. This lesson looks at what marked the students who succeeded with LLM tools, in studies from 2023 to 2026.',
    show: {
        illustrative: false,
        alt: 'General AI familiarity did not predict success with LLM tools, but knowing how the models work did: knowledge of AI technology predicted prompt quality where overall AI literacy did not, in three small studies of 2024 to 2026, one with ChatGPT and the models not named. Planning before prompting marked the students who succeeded with an AI coding assistant, and struggling students used it reactively for answers, in studies of 2023 to 2026 with the models mostly not named. Non-coders, novices and professional developers perceived the quality of vibe-coded software similarly, but their capacity to evaluate, debug and verify it differed with experience, in a 2026 survey and a 2025 study on Replit, with the models not named.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-784. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['General AI literacy against knowing how the models work', 'Knowledge of AI technology predicted prompt quality, and overall AI literacy did not', 'Three small studies, 2024 to 2026, ChatGPT in one, models not named'],
                ['Planning first against prompting for answers', 'Successful students planned more and reflected, and struggling students used the assistant reactively', 'Students and novices, 2023 to 2026, models mostly not named'],
                ['How good the app looks against the skill to check it', 'Quality perceived similarly, and the capacity to evaluate, debug and verify differed with experience', 'A 2026 survey and a 2025 study on Replit, models not named'],
            ],
            claimIds: ['vibe_coding-84', 'vibe_coding-85', 'vibe_coding-02'],
        },
    },
    // QUIZ-784. From the reader's own case (an AI literacy score), to what successful students did, to the limit of a self-rating.
    findings: [
        {
            heading: 'General AI literacy against knowing how the models work',
            text: 'Does a high score on AI familiarity mean that a student will do well with the tools? General AI familiarity does not predict success with LLM tools, but knowing how the models work does. Knowledge of AI technology predicted prompt quality where overall AI literacy did not, and the students who best understood the models used them most deliberately and scored highest. Three small studies found this: 45 students with ChatGPT on non-coding tasks in 2024, 36 non-major students who analyzed data with an LLM in 2025, and a 2026 randomized pilot of 33 master\'s students, a preprint. The row names ChatGPT, a product, but no model.',
            claimId: 'vibe_coding-84',
            check: { statement: 'In three small studies of 2024 to 2026, overall AI literacy predicted prompt quality.', verdict: 'False' },
            badge: 'Small studies, 2024 to 2026, models not named',
        },
        {
            heading: 'Planning first against prompting for answers',
            text: 'So what do the students who succeed do differently? Planning before prompting marks the students who succeed with an AI coding assistant. High-resilience students planned significantly more and worked in a reflective cycle, high computational-thinking students used the assistant to understand code, and struggling students used it reactively for answers. The sources are 50 senior students in 2025, 52 eighth graders with an AI coding assistant in 2026, and 21 observed novices with 2023 tools, and a 2025 log study of 2,376 ChatGPT interactions found reflection and evaluation rare. The row mostly does not name the models.',
            claimId: 'vibe_coding-85',
            check: { statement: 'In studies of 2023 to 2026, struggling students used an AI coding assistant reactively for answers.', verdict: 'True' },
            badge: 'Students and novices, 2023 to 2026',
        },
        {
            heading: 'How good the app looks against the skill to check it',
            text: 'Can you ask builders how good their app is, and read their skill from the answer? Non-coders, novices and professional developers perceive the quality of vibe-coded software similarly. Their capacity to evaluate, debug and verify it differs with experience. A 2026 survey of 162 vibe coders found this, with a 2025 think-aloud study in which advanced students gave far more codebase context than introductory students on Replit. The row names Replit, a product, but no model.',
            claimId: 'vibe_coding-02',
            check: { statement: 'In a 2026 survey, non-coders and professional developers perceived the quality of vibe-coded software similarly.', verdict: 'True' },
            badge: 'Vibe coders 2026, Replit 2025, models not named',
        },
    ],
    detective: {
        heading: 'Detective case',
        case: 'Your course ran two groups of students who built the same app with an AI coding assistant. One group scored well, and the other group struggled. Find what set the groups apart.',
        illustrative: true,
        clues: [
            { label: 'The intake survey', text: 'Both groups had the same overall AI literacy score when the course started.' },
            { label: 'The self-ratings', text: 'Both groups rated the quality of their own apps about the same.' },
            { label: 'The session notes', text: 'The group that scored well wrote a plan before each prompt and asked the assistant to explain code, and the other group pasted each error and asked for the answer.' },
            {
                label: 'The AI literacy studies', claimId: 'vibe_coding-84',
                text: 'In three small studies of 2024 to 2026, knowledge of AI technology predicted prompt quality where overall AI literacy did not.',
            },
            {
                label: 'The planning studies', claimId: 'vibe_coding-85',
                text: 'In studies of 2023 to 2026, successful students planned more and worked in a reflective cycle, and struggling students used the assistant reactively for answers.',
            },
            {
                label: 'The 2026 survey', claimId: 'vibe_coding-02',
                text: 'In a 2026 survey of 162 vibe coders, non-coders, novices and professional developers alike perceived quality similarly, but their capacity to verify differed.',
            },
        ],
        suspects: ['Their overall AI literacy', 'How good they rated their own apps', 'How deliberately they planned and used the assistant'],
        culprit: 2,
        solution: 'How deliberately they planned and used the assistant. Both groups had the same AI literacy score and rated their apps the same, which rules out those two. In studies of 2023 to 2026, high-resilience students planned before prompting, and students strong in computational thinking used the assistant to understand code, and struggling students used it reactively for answers.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your company picks a few staff to build internal tools with an AI coding assistant. The plan ranks the candidates by an AI literacy survey, lets the chosen builders start prompting at once with no plan, and judges their progress by how good they say their apps are. What do you do?',
        hook: true,
        options: [
            {
                text: 'Keep the ranking by the AI literacy survey, because general familiarity with AI predicts success with the tools.',
                claimId: 'vibe_coding-84',
                feedback: 'The finding "General AI literacy against knowing how the models work" rules this out.',
            },
            {
                text: 'Let the builders prompt at once and ask for answers as problems come up, because planning only slows them down.',
                claimId: 'vibe_coding-85',
                feedback: 'The finding "Planning first against prompting for answers" rules this out.',
            },
            {
                text: 'Judge each builder by how good they say their app is, because that rating shows their skill.',
                claimId: 'vibe_coding-02',
                feedback: 'The finding "How good the app looks against the skill to check it" rules this out.',
            },
            {
                text: 'Test what candidates know about how the models work, ask each builder for a plan before the first prompt, and judge progress with a debugging task, not a self-rating.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover who leads a build, a person or an AI.',
        seeLessonId: 'who-leads-the-build',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.whoLeadsTheBuild = {
    id: 'who-leads-the-build',
    area: 'vibe_coding',
    title: 'Who leads the build',
    claimIds: ['vibe_coding-29', 'vibe_coding-94', 'vibe_coding-70', 'vibe_coding-30'],
    headings: {
        idea: 'A Person, an AI or a Team?',
        show: 'Which Side Came Out Higher',
        apply: 'Setting Up the Build',
        close: 'Boss fight',
    },
    idea: 'Suppose that your company runs an internal hackathon where every team builds with AI tools. Someone suggests that the AI gives the instructions too, since it knows the code better than most of us. Another person wants to form the teams by coding skill alone, and trusts the tools to give everyone the same chance. This lesson looks at who leads a build and who does the technical work, in studies from 2024 to 2026.',
    show: {
        illustrative: false,
        alt: 'Human-led instruction beat AI-led instruction in vibe coding, and AI-provided instructions often collapsed performance, in 20 experiments with 737 participants in 2026, with the models not named. Hackathon success depended on team structure and communication, not computational expertise, and strong teamwork beat AI access, in team studies of 2025 and 2026 with the models mostly not named. In a large 2025 hackathon, women used generative AI less than men for coding, prototyping and API integration, in self-reported use, with the models not named.',
        graphic: {
            kind: 'lineup',
            prompt: 'Each card compares two sides on one measure. Was the first side higher on it, or the second side?',
            bins: ['The first side was higher', 'The second side was higher'],
            // QUIZ-784. The recap after the findings, one card for each finding, in their order.
            cards: [
                { label: 'Performance: human-led instruction, against AI-led instruction', bin: 0, result: 'Human-led instruction beat AI-led instruction, and AI-provided instructions often collapsed performance, in 20 experiments in 2026, models not named.' },
                { label: 'Influence on hackathon success: team structure and communication, against computational expertise', bin: 0, result: 'Success depended on team structure and communication, not computational expertise, in a 2025 student hackathon, models mostly not named.' },
                { label: 'Use of AI for coding, prototyping and API integration: women, against men', bin: 1, result: 'Women used it less than men for these tasks, in one of the largest hackathons in 2025, in self-reported use, models not named.' },
            ],
        },
    },
    // QUIZ-784. From the reader's own case (who gives the instructions), to how a team works, to who does the technical building.
    findings: [
        {
            heading: 'Human-led against AI-led instruction',
            text: 'Should the person or the AI give the instructions in a build? Human-led instruction beats AI-led instruction in vibe coding. AI-provided instructions often collapsed performance, and hybrids did best when humans gave the instructions and the AI evaluated. A 2026 framework of 20 experiments with 737 participants found this, and the row does not name the models.',
            claimId: 'vibe_coding-29',
            check: { statement: 'In 20 experiments in 2026, hybrids did best when the AI gave the instructions and humans evaluated.', verdict: 'False' },
            badge: '20 experiments, 2026, models not named',
            withMyth: true,
        },
        {
            heading: 'How the team works against technical expertise and AI access',
            text: 'So in a team, do the strongest coders or the best tools win? In teams that build with generative AI, how the team works decides the result more than technical expertise or access to AI. Hackathon success depended on team structure and communication, not computational expertise, and strong teamwork beat AI access in team experiments. The sources are a four-week student hackathon in 2025, a 2026 multi-institution study with team experiments of 47 students, and ten design teams of 40 students in 2026. The row mostly does not name the models, and it holds for teams, not solo builders.',
            claimId: 'vibe_coding-94',
            check: { statement: 'In a 2025 student hackathon, success depended on computational expertise more than on team structure.', verdict: 'False' },
            badge: 'Teams, 2025 and 2026, models mostly not named',
        },
        {
            heading: 'Women and men in the technical building with AI',
            text: 'Do the tools give everyone the same share of the technical work? Generative AI has not evened out who does the technical building. In a large hackathon, women used it less than men for coding, prototyping and API integration, with minimal or reversed gaps for brainstorming and market research. A 2025 quantitative study of one of the largest hackathons found this, with a 2024 survey of 2,692 Norwegian students in which men used chatbots more often and for more kinds of task. The row does not name the models, and it measures self-reported use, not build outcomes.',
            claimId: 'vibe_coding-70',
            check: { statement: 'In one large 2025 hackathon, women used generative AI less than men for coding and prototyping.', verdict: 'True' },
            badge: 'Self-reported use, 2024 and 2025, models not named',
        },
    ],
    myth: {
        claimId: 'vibe_coding-30',
        heading: 'The myth of the AI that directs the build',
        text: 'The belief goes like this: an AI can direct a vibe coding build as well as a person can. We searched the research for this belief and found it contradicted. In a 20-experiment controlled framework in 2026, AI-led instruction often ended in performance collapse.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your company plans an internal hackathon where every team builds with AI tools. The draft plan lets an AI agent give each team its instructions while the people check the results, forms the teams by coding skill and AI access alone, and assumes that the tools spread the coding work evenly. What do you do?',
        hook: true,
        options: [
            {
                text: 'Let the AI agent give the instructions and have the people evaluate, because an AI directs a build as well as a person.',
                claimId: 'vibe_coding-29',
                feedback: 'The finding "Human-led against AI-led instruction" rules this out.',
            },
            {
                text: 'Form each team from the strongest coders with the best AI access, and spend no time on team structure.',
                claimId: 'vibe_coding-94',
                feedback: 'The finding "How the team works against technical expertise and AI access" rules this out.',
            },
            {
                text: 'Trust the AI tools to even out who does the coding and prototyping, so nobody needs to watch who takes that work.',
                claimId: 'vibe_coding-70',
                feedback: 'The finding "Women and men in the technical building with AI" rules this out.',
            },
            {
                text: 'Have people give the instructions and let the AI evaluate, set up team roles and communication, and watch who takes the coding and prototyping work.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover whether a model can build a whole app from a specification.',
        seeLessonId: 'a-whole-app-from-a-spec',
    },
    order: ['idea', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.aWholeAppFromASpec = {
    id: 'a-whole-app-from-a-spec',
    area: 'vibe_coding',
    title: 'A whole app from a specification',
    claimIds: ['vibe_coding-41', 'vibe_coding-13', 'vibe_coding-63'],
    headings: {
        idea: 'Can a Model Build the Whole App?',
        show: 'Whole-App Results by Year',
        apply: 'Planning a Whole-App Build',
        close: 'Boss fight',
    },
    idea: 'Suppose that a founder hands a coding agent a one-page brief for a customer app and plans to ship whatever comes back. The demos make it look like a solved problem: type the idea, get the app. Demos, of course, show the takes that worked. This lesson looks at how often models build a whole working app from a specification, in benchmarks from 2025 and 2026.',
    show: {
        illustrative: false,
        alt: 'Building a working website from scratch failed most functional tests for the leading 2025 pairings: the best agent and model passed 27.8 percent of test cases, and Claude 3.7 Sonnet solved 25.1 percent of sequential project tasks first time. Building a whole working application from a specification remained unreliable for frontier models in four 2026 benchmarks: the best of 16 reached 61.8 percent of held-out workflows, Claude Opus 4.6 built a fully correct app first time in 46 percent of tasks, and project-level acceptance ran from 27.38 to 55 percent. Given a precise authoritative specification and large budgets, 2026 frontier agents, gpt-5.3-codex and claude-opus-4.6 among them, solved up to 19 of 22 standards-driven tasks of 1,000 to 10,000 lines.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-784. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['A website from scratch with 2025 agents and models', 'Most functional tests failed: 27.8 percent of test cases passed, and 25.1 percent of sequential tasks solved first time', 'WebGen-Bench and Web-Bench, 2025'],
                ['Frontier models on a whole app from a specification', 'Still unreliable: best 61.8 percent of held-out workflows, 46 percent fully correct first time', 'Four 2026 benchmarks, Opus 4.6 and GPT-5.2 leading in one'],
                ['A precise authoritative specification and a large budget', 'Up to 19 of 22 standards-driven tasks, and the best reimplemented programs from behavior alone at 56 percent', 'SWE-AGI and MirrorCode, 2026'],
            ],
            claimIds: ['vibe_coding-41', 'vibe_coding-13', 'vibe_coding-63'],
        },
    },
    // QUIZ-784. From the reader's own case (a website from scratch), to the 2026 frontier rates, to the limit: what a precise specification and a large budget bought.
    findings: [
        {
            heading: 'A website from scratch with 2025 agents and models',
            text: 'What happens when you ask an agent for a working website from nothing? Building a working website from scratch failed most functional tests for the leading 2025 pairings. The best agent and model passed 27.8 percent of test cases, and Claude 3.7 Sonnet solved 25.1 percent of sequential project tasks first time. The sources are WebGen-Bench, which tested Bolt.diy on DeepSeek-R1, and Web-Bench, with 50 projects of 20 tasks each, both from 2025.',
            claimId: 'vibe_coding-41',
            check: { statement: 'In 2025 benchmarks, the best agent and model passed most functional test cases for a website from scratch.', verdict: 'False' },
            badge: 'WebGen-Bench and Web-Bench, 2025',
        },
        {
            heading: 'Frontier models on a whole app from a specification',
            text: 'So did the 2026 frontier models close the gap? Building a whole working application from a specification remains unreliable for frontier models. The best of 16 reached 61.8 percent of held-out workflows, Claude Opus 4.6 built a fully correct app first time in 46 percent of tasks, and project-level acceptance ran from 27.38 to 55 percent. Four independent 2026 benchmarks found this: Vibe Code Bench with 16 frontier models, ViBench with Opus 4.6 and GPT-5.2 leading, ProjDevBench with six agents, and RepoZero.',
            claimId: 'vibe_coding-13',
            check: { statement: 'In a 2026 benchmark, Claude Opus 4.6 built a fully correct app first time in most tasks.', verdict: 'False' },
            badge: 'Four 2026 benchmarks, frontier models',
        },
        {
            heading: 'A precise authoritative specification and a large budget',
            text: 'Is there a setting where an agent does build a large system? Given a precise authoritative specification, 2026 frontier agents built large whole systems. The best solved 19 of 22 standards-driven tasks of 1,000 to 10,000 lines, and the best reimplemented programs from behavior alone at 56 percent. The sources are SWE-AGI with gpt-5.3-codex and claude-opus-4.6, and MirrorCode, both from 2026. These runs had large budgets, up to 19 days for one attempt.',
            claimId: 'vibe_coding-63',
            check: { statement: 'In 2026, with a precise authoritative specification and a large budget, the best agent solved 19 of 22 tasks.', verdict: 'True' },
            badge: 'SWE-AGI and MirrorCode, 2026',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'In a 2025 benchmark, what share of the test cases for a website from scratch did the best agent and model pass?',
                min: 0, max: 100, low: 27.8, high: 27.8, unit: '%', claimId: 'vibe_coding-41',
                reveal: '27.8 percent of test cases, for the best agent and model in 2025.',
            },
            {
                question: 'Across 16 frontier models in 2026, what share of held-out workflows did the best one reach for a whole app?',
                min: 0, max: 100, low: 61.8, high: 61.8, unit: '%', claimId: 'vibe_coding-13',
                reveal: '61.8 percent of held-out workflows, for the best of 16 frontier models in 2026.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'A founder plans to hand a coding agent a loose one-page brief for a customer app, give it one day, and ship the first build without testing its workflows. The founder can pick a 2025 website builder or a 2026 frontier model. What do you do?',
        hook: true,
        options: [
            {
                text: 'Ship the first website that the 2025 builder makes, because the leading tools pass most functional tests.',
                claimId: 'vibe_coding-41',
                feedback: 'The finding "A website from scratch with 2025 agents and models" rules this out.',
            },
            {
                text: 'Pick the 2026 frontier model and ship its first build, because it builds a fully correct app first time.',
                claimId: 'vibe_coding-13',
                feedback: 'The finding "Frontier models on a whole app from a specification" rules this out.',
            },
            {
                text: 'Keep the loose brief and the one-day budget, because 2026 frontier agents built systems of up to 10,000 lines.',
                claimId: 'vibe_coding-63',
                feedback: 'The finding "A precise authoritative specification and a large budget" rules this out.',
            },
            {
                text: 'Test each build against the workflows of the app before it ships, plan for repairs, and write a precise specification if you want the agent to build a large system.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover why benchmark scores on single functions do not carry over to whole apps.',
        seeLessonId: 'benchmark-scores-do-not-carry-over',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz784Lessons = [exports.whatPredictsSkillWithTheTools, exports.whoLeadsTheBuild, exports.aWholeAppFromASpec];
// ---- QUIZ-785: lessons 7 to 9, Whole-App Generation. ----
exports.benchmarkScoresDoNotCarryOver = {
    id: 'benchmark-scores-do-not-carry-over',
    area: 'vibe_coding',
    title: 'Benchmark scores do not carry over',
    claimIds: ['vibe_coding-43', 'vibe_coding-62', 'vibe_coding-81', 'vibe_coding-64'],
    headings: {
        idea: 'Will a Top Score Build the App?',
        show: 'How Coding Scores Carried Over',
        apply: 'Choosing a Model for a Whole App',
        close: 'Boss fight',
    },
    idea: 'Suppose that a model card shows a near-perfect score on a function-level coding benchmark, and your team wants to build a whole internal app from one prompt with that model. The logic seems clear: a model that writes correct functions writes a correct app. If only software were that tidy. This lesson looks at how coding scores carry over to whole applications and to specialized frameworks, in studies published from 2024 to 2026.',
    show: {
        illustrative: false,
        alt: 'Near-saturated function-level scores do not carry over to whole applications: no model of 16 exceeded a 45 percent functional score on application-level generation, in a 2026 benchmark, with the models not named. The model tier decides much of a whole-app outcome: across 13 frontier models in 2026, whole-repository pass@1 ran from 11.7 to 67.7 percent, and in a 2025 study with Gemini Pro and GPT-5, paid models built 11 to 14 of 16 requested functions where free ones built 0 to 4. A model\'s general coding rank does not carry over to specialized frameworks: top general-domain models did not consistently lead across 12 application domains, in a benchmark published from 2024 to 2026, and Claude Code reached 34.2 percent on domain-specific project tasks, in a 2026 benchmark.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-785. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Function-level scores against whole applications', 'No model of 16 exceeded a 45 percent functional score on application-level generation', '16 frontier models, 2026, models not named'],
                ['A top model against a lower tier on a whole app', 'Whole-repository pass@1 from 11.7 to 67.7 percent, and 11 to 14 of 16 functions for paid models against 0 to 4 for free ones', '13 models in 2026, and Gemini Pro and GPT-5 in 2025'],
                ['General coding rank against specialized frameworks', 'Top general-domain models did not consistently lead across 12 domains, and Claude Code reached 34.2 percent', 'Ten LLMs, 2024 to 2026, and Gemini 2.5 Pro in 2026'],
            ],
            claimIds: ['vibe_coding-43', 'vibe_coding-62', 'vibe_coding-81'],
        },
    },
    // QUIZ-785. From the reader's own case (the score on the model card), to the choice of model, to the limit in a specialized framework.
    findings: [
        {
            heading: 'Function-level scores against whole applications',
            text: 'Does a high function-level score tell you that a whole app will work? Near-saturated function-level scores do not carry over to whole applications. No model of 16 exceeded a 45 percent functional score on application-level generation, in a 2026 benchmark that ran 16 frontier models zero-shot. Web-Bench in 2025 points the same way, against a HumanEval Pass@1 of 99.4 percent. The row does not name the models.',
            claimId: 'vibe_coding-43',
            check: { statement: 'In a 2026 benchmark, no model of 16 exceeded a 45 percent functional score on application-level generation.', verdict: 'True' },
            badge: '16 frontier models, 2026, models not named',
            withMyth: true,
        },
        {
            heading: 'A top model against a lower tier on a whole app',
            text: 'So does the choice of model matter for a whole app? The model tier decides much of a whole-app outcome. Across 13 frontier models in a 2026 benchmark, whole-repository pass@1 ran from 11.7 to 67.7 percent, and in a 2025 study, paid models built 11 to 14 of 16 requested functions where free ones built 0 to 4. A 2026 vibe coding benchmark found that no open-weight model passed 12 percent first time. The 2025 study of non-technical prompting names Gemini Pro and GPT-5 among its models, and the row does not name the 13 models of 2026.',
            claimId: 'vibe_coding-62',
            check: { statement: 'In a 2026 benchmark of 13 frontier models, whole-repository pass@1 was about the same for every model.', verdict: 'False' },
            badge: '13 models 2026, Gemini Pro and GPT-5 2025',
        },
        {
            heading: 'General coding rank against specialized frameworks',
            text: 'Then will the model with the top general coding rank lead in your framework too? A model\'s general coding rank does not carry over to specialized frameworks. Top general-domain models did not consistently lead across 12 application domains, and the best coding agent, Claude Code, reached 34.2 percent on domain-specific project tasks. The sources are a benchmark of ten LLMs published from 2024 to 2026, and a 2026 benchmark with Gemini 2.5 Pro among its models. Claude Code is a product, and the row does not name its model or the other models.',
            claimId: 'vibe_coding-81',
            check: { statement: 'In a benchmark published from 2024 to 2026, top general-domain models led in every application domain.', verdict: 'False' },
            badge: 'LLMs 2024 to 2026, Gemini 2.5 Pro 2026',
        },
    ],
    myth: {
        claimId: 'vibe_coding-64',
        heading: 'The myth of the benchmark leader that builds the app',
        text: 'The belief goes like this: a model that leads the coding benchmarks will build a working app from a prompt. We searched the research for this belief and found it contradicted. Model cards treat a few coding benchmark scores as broad capability. Yet in 2025 and 2026, GPT-5.4 solved 25 percent of long-horizon evolution tasks against 72.8 percent for GPT-5.2 on SWE-Bench Verified. Open-weight models competitive on SWE-bench failed end-to-end apps, and no model passed a 45 percent functional score on application-level generation.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Across 13 frontier models in 2026, what was the highest whole-repository pass@1?',
                min: 0, max: 100, low: 67.7, high: 67.7, unit: '%', claimId: 'vibe_coding-62',
                reveal: '67.7 percent, and the lowest was 11.7 percent, across 13 frontier models in one 2026 benchmark.',
            },
            {
                question: 'On domain-specific project tasks in 2026, what score did the best coding agent, Claude Code, reach?',
                min: 0, max: 100, low: 34.2, high: 34.2, unit: '%', claimId: 'vibe_coding-81',
                reveal: '34.2 percent, on domain-specific project tasks in a 2026 benchmark.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team plans to build an internal app in a specialized framework from one prompt. The lead picks the model with the top general coding rank, because it scores near the top of a function-level benchmark, and plans to try no other model. What do you do?',
        hook: true,
        options: [
            {
                text: 'Trust the function-level score: a model that writes correct functions builds a working whole app.',
                claimId: 'vibe_coding-43',
                feedback: 'The finding "Function-level scores against whole applications" rules this out.',
            },
            {
                text: 'Skip a comparison of models, because the model tier makes little difference to a whole app.',
                claimId: 'vibe_coding-62',
                feedback: 'The finding "A top model against a lower tier on a whole app" rules this out.',
            },
            {
                text: 'Keep the model with the top general rank for the specialized framework, because its rank carries over.',
                claimId: 'vibe_coding-81',
                feedback: 'The finding "General coding rank against specialized frameworks" rules this out.',
            },
            {
                text: 'Try more than one model on a small whole app in your own framework, and check that it works before you pick one.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover whether an agent benchmark measures what it claims to measure.',
        seeLessonId: 'what-a-benchmark-score-hides',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.aFrontendOverAnEmptyBackend = {
    id: 'a-frontend-over-an-empty-backend',
    area: 'vibe_coding',
    title: 'A frontend over an empty backend',
    claimIds: ['vibe_coding-44', 'vibe_coding-37', 'vibe_coding-18', 'vibe_coding-42'],
    headings: {
        idea: 'A Polished Site With Nothing Behind It',
        show: 'Where the Generated Apps Broke',
        apply: 'Checking Behind the Interface',
        close: 'Boss fight',
    },
    idea: 'Suppose that a colleague shows you a booking site that an agent built from a prompt. The pages look great, with animations and a slick calendar, and the demo gets applause. Then a test booking vanishes when you reload the page. This lesson looks at where agent-built apps break behind the interface, in studies from 2025 and 2026.',
    show: {
        illustrative: false,
        alt: 'Agents asked to build a website tend to generate the frontend only, and fancy visual effects mask missing data processing and storage, in a 2026 full-stack benchmark and a 2026 study of six app builder platforms. Generated projects pass basic functionality and fail on system design, the data layer and resource management, in 2026 studies. As structural requirements accumulate, agent-built backends fail more: assertion pass rates fell 27.28 points on average from baseline to fully specified tasks, in a 2026 study across eight web frameworks. Generated backends fail more in less popular or convention-heavy frameworks than in minimal ones, in a 2025 benchmark where OpenAI o1 was best at 62 percent correct and a 2026 study. The rows name no other models.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-785. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['The frontend against the backend of a generated website', 'The frontend only, with visual effects that mask missing data processing and storage', 'A benchmark and six platforms, 2026, models not named'],
                ['Basic functions against system design and the data layer', 'Pass basic functionality, fail on system design, the data layer and resource management', 'Six agents and a backend study, 2026, models not named'],
                ['Few structural requirements against a fully specified backend', 'Assertion pass rates fell 27.28 points on average, with data-layer defects the leading cause', '100 tasks in eight frameworks, 2026, models not named'],
                ['Minimal frameworks against convention-heavy ones', 'More failures in less popular or convention-heavy frameworks', '392 backend tasks with OpenAI o1 best, 2025, and eight frameworks, 2026'],
            ],
            claimIds: ['vibe_coding-44', 'vibe_coding-37', 'vibe_coding-18', 'vibe_coding-42'],
        },
    },
    // QUIZ-785. From the reader's own case (the website it built), to what passes and what fails, to more requirements, to the choice of framework.
    findings: [
        {
            heading: 'The frontend against the backend of a generated website',
            text: 'What do you get when you ask an agent for a website? Agents asked to build a website tend to generate the frontend only, and fancy visual effects mask missing data processing and storage. A 2026 benchmark with frontend, backend and database tests found this, with a 2026 study of six app builder platforms. The models are of 2026, and the row does not name them.',
            claimId: 'vibe_coding-44',
            check: { statement: 'In 2026 studies, agents asked to build a website tended to generate the frontend only.', verdict: 'True' },
            badge: 'Six platforms and a benchmark, 2026, unnamed models',
        },
        {
            heading: 'Basic functions against system design and the data layer',
            text: 'So if the basic features work, is the project sound? Generated projects pass basic functionality and fail on system design, the data layer and resource management. A 2026 benchmark of six agents on end-to-end project development found this. A 2026 study of backend constraints named data-layer defects the leading root cause. The row does not name the models.',
            claimId: 'vibe_coding-37',
            check: { statement: 'In 2026 studies, generated projects that passed basic functionality also held up on system design.', verdict: 'False' },
            badge: 'Six agents, 2026, models not named',
        },
        {
            heading: 'Few structural requirements against a fully specified backend',
            text: 'Does it help to spell out every structural requirement? As structural requirements accumulate, agent-built backends fail more. Assertion pass rates fell 27.28 points on average from baseline to fully specified tasks, with data-layer defects the leading cause. A 2026 study of 80 greenfield and 20 feature tasks across eight web frameworks found this. The row does not name the models.',
            claimId: 'vibe_coding-18',
            check: { statement: 'In a 2026 study, assertion pass rates of agent-built backends rose as structural requirements accumulated.', verdict: 'False' },
            badge: '100 tasks, eight frameworks, 2026, models not named',
        },
        {
            heading: 'Minimal frameworks against convention-heavy ones',
            text: 'Does the framework that you pick change the result? Generated backends fail more in less popular or convention-heavy frameworks than in minimal ones. A 2025 benchmark of 392 backend tasks and the 2026 constraint study in eight frameworks found this. In the 2025 benchmark, OpenAI o1 was the best model, at 62 percent correct. The 2026 study does not name its models.',
            claimId: 'vibe_coding-42',
            check: { statement: 'In 2025 and 2026 studies, generated backends failed more in minimal frameworks than in convention-heavy ones.', verdict: 'False' },
            badge: '392 tasks, o1 best 2025, eight frameworks 2026',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'From baseline to fully specified tasks, by how many points on average did the assertion pass rates of agent-built backends fall?',
                min: 0, max: 60, low: 27.28, high: 27.28, unit: 'points', claimId: 'vibe_coding-18',
                reveal: '27.28 points on average, in a 2026 study across eight web frameworks.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'An agent built a booking site from a prompt, in a convention-heavy framework. The demo looks polished and every page works in a click-through. The plan is to add the rest of the structural requirements to the prompt and ship. What do you do?',
        hook: true,
        options: [
            {
                text: 'Ship it: the polished pages show that the bookings are processed and stored.',
                claimId: 'vibe_coding-44',
                feedback: 'The finding "The frontend against the backend of a generated website" rules this out.',
            },
            {
                text: 'Treat the passing click-through as proof that the system design and the data layer hold.',
                claimId: 'vibe_coding-37',
                feedback: 'The finding "Basic functions against system design and the data layer" rules this out.',
            },
            {
                text: 'Add every remaining structural requirement to the prompt, and expect the backend to pass more checks.',
                claimId: 'vibe_coding-18',
                feedback: 'The finding "Few structural requirements against a fully specified backend" rules this out.',
            },
            {
                text: 'Assume that the framework makes no difference to how often the generated backend fails.',
                claimId: 'vibe_coding-42',
                feedback: 'The finding "Minimal frameworks against convention-heavy ones" rules this out.',
            },
            {
                text: 'Test the backend directly against each requirement, starting with the data layer, and expect more failures in a convention-heavy framework.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how a model does when it extends code instead of building it.',
        seeLessonId: 'extending-code-versus-building-it',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.extendingCodeVersusBuildingIt = {
    id: 'extending-code-versus-building-it',
    area: 'vibe_coding',
    title: 'Extending code versus building it',
    claimIds: ['vibe_coding-16', 'vibe_coding-15', 'vibe_coding-17'],
    headings: {
        idea: 'Add a Feature or Start Again?',
        show: 'Extending Against Building',
        apply: 'Planning the Next Feature',
        close: 'Boss fight',
    },
    idea: 'Suppose that you have a working app, and you want one more feature. You can ask the model to add it to the code that you have, or to build the whole thing again with the feature in. Adding one feature to working code sounds like the easy option, and it often feels that way right up to the first error. This lesson looks at how models do when they extend code against when they build it, in studies from 2025 and 2026.',
    show: {
        illustrative: false,
        alt: 'Extending a stable reference codebase is easier for a model than building the same application from zero, in a 2026 benchmark, ViBench, whose models include Claude Opus 4.6 and GPT-5.2. Errors compound when a model extends code that it generated itself: seven of nine models degraded in the Vibe-on-Vibe setting, with complete failure rates rising sharply, in the same 2026 study. Implementing a feature in an existing repository from a pure natural-language request is hard: the best agent and model pairing succeeded on 29.94 percent of tasks, in a 2025 benchmark with four leading models of 2025, not named.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-785. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Extending a stable codebase against building from zero', 'Extending the stable reference codebase was easier', 'ViBench 2026, Claude Opus 4.6 and GPT-5.2'],
                ['A stable reference against code the model wrote itself', 'Errors compound: seven of nine models degraded, with complete failure rates rising sharply', 'Nine models, 2026, with Claude Opus 4.6 and GPT-5.2'],
                ['A feature in an existing repository from a natural-language request', 'The best agent and model pairing succeeded on 29.94 percent of tasks', 'Four leading models of 2025, not named'],
            ],
            claimIds: ['vibe_coding-16', 'vibe_coding-15', 'vibe_coding-17'],
        },
    },
    // QUIZ-785. From the reader's own case (extend or rebuild), to code that the model wrote itself, to the limit of a feature request in a real repository.
    findings: [
        {
            heading: 'Extending a stable codebase against building from zero',
            text: 'Is it easier for a model to extend code or to build from zero? Extending a stable reference codebase is easier for a model than building the same application from zero. A 2026 vibe coding benchmark, ViBench, found this, with models that include Claude Opus 4.6 and GPT-5.2. The codebase in this setting was a stable reference, not code that the model wrote.',
            claimId: 'vibe_coding-16',
            check: { statement: 'In a 2026 benchmark, models built an app from zero more easily than they extended a stable reference codebase.', verdict: 'False' },
            badge: 'ViBench 2026, Claude Opus 4.6 and GPT-5.2',
        },
        {
            heading: 'A stable reference against code the model wrote itself',
            text: 'So what if the code that you extend came from the model? Errors compound when a model extends code that it generated itself. Seven of nine models degraded in the Vibe-on-Vibe setting, with complete failure rates rising sharply. The same 2026 study tested 105 artifacts with nine models, among them Claude Opus 4.6 and GPT-5.2, and the row does not name the rest.',
            claimId: 'vibe_coding-15',
            check: { statement: 'In a 2026 study, seven of nine models degraded when they extended code that they generated themselves.', verdict: 'True' },
            badge: 'Nine models, 2026, Claude Opus 4.6 and GPT-5.2',
        },
        {
            heading: 'A feature in an existing repository from a natural-language request',
            text: 'Then does a plain request for a new feature in a real repository work? Implementing a feature in an existing repository from a pure natural-language request is hard. The best agent and model pairing succeeded on 29.94 percent of tasks. A 2025 benchmark found this, with two agent frameworks and four leading models of 2025, and with pass-to-pass tests that guarded against regressions. The row does not name the models.',
            claimId: 'vibe_coding-17',
            check: { statement: 'In a 2025 benchmark, the best agent and model pairing implemented most features in existing repositories.', verdict: 'False' },
            badge: 'Four leading models of 2025, not named',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'In a 2025 benchmark, on what share of feature tasks in existing repositories did the best agent and model pairing succeed?',
                min: 0, max: 100, low: 29.94, high: 29.94, unit: '%', claimId: 'vibe_coding-17',
                reveal: '29.94 percent of tasks, with two agent frameworks and four leading models of 2025.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team has two codebases: a prototype that a model generated, and a stable reference app that the team maintains. The plan is to have the model add new features to the prototype, start again from zero whenever it gets messy, and expect each natural-language feature request to work on the first try. What do you do?',
        hook: true,
        options: [
            {
                text: 'Start again from zero for each new feature, because a model builds from zero more easily than it extends code.',
                claimId: 'vibe_coding-16',
                feedback: 'The finding "Extending a stable codebase against building from zero" rules this out.',
            },
            {
                text: 'Keep asking the model to extend its own generated prototype, because errors do not build up.',
                claimId: 'vibe_coding-15',
                feedback: 'The finding "A stable reference against code the model wrote itself" rules this out.',
            },
            {
                text: 'Expect each natural-language feature request to land in the existing repository on the first try.',
                claimId: 'vibe_coding-17',
                feedback: 'The finding "A feature in an existing repository from a natural-language request" rules this out.',
            },
            {
                text: 'Build new features on the stable reference app where you can, run its tests after each one, and expect most requests to fail on the first try.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover whether a generated app that builds does the job that it was asked for.',
        seeLessonId: 'it-builds-but-does-it-do-the-job',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz785Lessons = [exports.benchmarkScoresDoNotCarryOver, exports.aFrontendOverAnEmptyBackend, exports.extendingCodeVersusBuildingIt];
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
                min: 0, max: 100, low: 18.8, high: 18.8, unit: '%', claimId: 'vibe_coding-98',
                reveal: '18.8 percent, by GPT-5, the best of 12 LLMs in AppForge, 2025.',
            },
            {
                question: 'In a 2026 benchmark, generated OpenHarmony apps built in 95 to 100 percent of tasks. In what share did they complete the task?',
                min: 0, max: 100, low: 48, high: 58, unit: '%', claimId: 'vibe_coding-98',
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
                min: 0, max: 100, low: 68.3, high: 68.3, unit: '%', claimId: 'vibe_coding-65',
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
        seeLessonId: 'cannot-read-cannot-check',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz786Lessons = [exports.itBuildsButDoesItDoTheJob, exports.whatAWorkingBuildNeeds, exports.checkingByRunningTheApp];
// ---- QUIZ-787: lessons 13 to 15, Checking Unread Code. ----
exports.cannotReadCannotCheck = {
    id: 'cannot-read-cannot-check',
    area: 'vibe_coding',
    title: 'Cannot read it, cannot check it',
    claimIds: ['vibe_coding-21', 'vibe_coding-22', 'vibe_coding-45', 'vibe_coding-54'],
    headings: {
        idea: 'Who Checks the Code Nobody Can Read?',
        show: 'What Got Past the Checkers',
        apply: 'Choosing Who Checks',
        close: 'Boss fight',
    },
    idea: 'Suppose that your sales team builds its own lead tracker with a vibe coding tool, and nobody on the team can read code. The plan says that the team will check the generated code itself, because everyone has been told that the AI makes mistakes. It is a comforting plan, and it fits on one slide. This lesson looks at whether people who cannot read code, or who are only learning to, can check what the AI writes, in studies from 2024 to 2026.',
    show: {
        illustrative: false,
        alt: 'People who cannot program cannot reliably verify AI-generated code: business users warned that the AI errs still missed critical flaws, many needing no technical knowledge, and step-by-step reformatting helped only partly, in a 2025 survey study with the models not named. Beginning programmers understood what LLM-generated code does in only 32.5 percent of task instances, with automation bias among the causes, in one 2025 study of 32 CS1 students with the models not named. Novices given an AI assistant often hand it the whole task and rarely verify the solution, in a 2024 study with ChatGPT and a 2025 study in Replit, with no model named.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-787. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['People who cannot program, warned that the AI errs', 'Still missed critical flaws, many needing no technical knowledge, and step-by-step reformatting helped only partly', 'Business users, 2025, models not named'],
                ['Beginning programmers reading code that they did not write', 'Understood what the code does in only 32.5 percent of task instances, with automation bias among the causes', '32 CS1 students, 2025, models not named'],
                ['Novices who hand the whole task to the assistant', 'Often hand over the whole task and rarely verify the solution', 'Students, ChatGPT 2024 and Replit 2025'],
            ],
            claimIds: ['vibe_coding-21', 'vibe_coding-22', 'vibe_coding-45'],
        },
    },
    // QUIZ-787. From the reader's own case (people who cannot program), to beginners who can read a little, to what novices do with the assistant.
    findings: [
        {
            heading: 'People who cannot program, warned that the AI errs',
            text: 'Can a person who cannot program check the code that the AI writes for them? People who cannot program cannot reliably verify AI-generated code. Business users who were warned that the AI errs still missed critical flaws, many of them needing no technical knowledge, and step-by-step reformatting helped only partly. A 2025 survey study of marketing and sales professionals found this, with consistent results for beginners who judged generated code and edited prompts in 2024 and 2025. The row does not name the models.',
            claimId: 'vibe_coding-21',
            check: { statement: 'In a 2025 study, business users warned that the AI errs still missed critical flaws.', verdict: 'True' },
            badge: 'Business users, 2025, models not named',
            withMyth: true,
        },
        {
            heading: 'Beginning programmers reading code that they did not write',
            text: 'So does a little programming knowledge fix the problem? Beginning programmers understood what LLM-generated code does in only 32.5 percent of task instances, and automation bias was among the causes. One 2025 study of 32 CS1 students on 160 task instances found this, and the row does not name the models. It measured code that the students did not write, not their own AI-assisted code.',
            claimId: 'vibe_coding-22',
            check: { statement: 'In one 2025 study, beginning programmers understood what LLM-generated code does in most task instances.', verdict: 'False' },
            badge: '32 CS1 students, 2025, models not named',
        },
        {
            heading: 'Novices who hand the whole task to the assistant',
            text: 'What do novices do when they get an AI assistant? Novices given an AI assistant often hand it the whole task and rarely verify the solution that it returns. In a 2024 study of 15 CS1 students with ChatGPT, about a third of cases pasted the full task. The second source is a 2025 think-aloud study of students in Replit. The row names ChatGPT and Replit, which are products, but no model.',
            claimId: 'vibe_coding-45',
            check: { statement: 'In a 2024 study with ChatGPT, novices often handed the assistant the whole task.', verdict: 'True' },
            badge: 'Students, ChatGPT 2024 and Replit 2025',
        },
    ],
    myth: {
        claimId: 'vibe_coding-54',
        heading: 'The myth of the warned builder',
        text: 'The belief goes like this: a builder who knows that AI-generated code is often wrong will catch its errors. We searched the research for this belief and found it contradicted. Business users who were repeatedly warned that the AI errs still missed critical flaws in 2025. A 2026 survey of 162 vibe coders found risk awareness spread across all groups, while the capacity to verify stayed experience-dependent.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Beginning programmers read code that an LLM generated. In what share of task instances did they understand what it does?',
                min: 0, max: 100, low: 32.5, high: 32.5, unit: '%', claimId: 'vibe_coding-22',
                reveal: '32.5 percent of task instances, for 32 CS1 students in one 2025 study.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your sales team builds an internal tool with a vibe coding tool. Nobody on the team can read code, and two junior developers help out. The plan is to warn everyone that the AI makes mistakes, let the team check the generated code, and let the juniors sign it off. What do you do?',
        hook: true,
        options: [
            {
                text: 'Warn the sales team that the AI errs and let them check the code, because the warning makes them catch the flaws.',
                claimId: 'vibe_coding-21',
                feedback: 'The finding "People who cannot program, warned that the AI errs" rules this out.',
            },
            {
                text: 'Let the junior developers sign off on the code, because beginning programmers understand what generated code does.',
                claimId: 'vibe_coding-22',
                feedback: 'The finding "Beginning programmers reading code that they did not write" rules this out.',
            },
            {
                text: 'Let the juniors paste the whole task into the assistant, because novices check the solution that it returns.',
                claimId: 'vibe_coding-45',
                feedback: 'The finding "Novices who hand the whole task to the assistant" rules this out.',
            },
            {
                text: 'Do not rely on a read of the code by people who cannot read it: give that check to someone who can, and add checks that need no reading of the code.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover the defects that make no noise at all.',
        seeLessonId: 'silent-failures',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.silentFailures = {
    id: 'silent-failures',
    area: 'vibe_coding',
    title: 'Silent failures',
    claimIds: ['vibe_coding-19', 'vibe_coding-100', 'vibe_coding-74', 'vibe_coding-20'],
    headings: {
        idea: 'Nothing Crashed, So It Works?',
        show: 'Where the Failures Hid',
        apply: 'Looking for Quiet Defects',
        close: 'Boss fight',
    },
    idea: 'Suppose that your team ships an internal tool built with a coding agent, and nothing has crashed in a month. There are no error pages and no angry messages, and the users say that they like it. Silence feels like success, and it is very restful. This lesson looks at the defects that make no noise, in case reports and studies from 2025 and 2026.',
    show: {
        illustrative: false,
        alt: 'The most consequential defects in deployed AI-built tools are silent, plausible but incomplete or incorrect outputs rather than crashes, in two 2026 single-case reports with the models not named. A generated web app can look right and still fail in behavior: 13 of 14 coding systems scored lower on behavior than on visual match, audited deliveries had unresponsive controls 90.1 percent of the time, and every app in a four-app study held a silent failure, in 2026 studies, with Claude 3.5 Haiku, GPT-4o-mini and Gemini 2.5 Flash named in one of them. Generated code that runs can still be scientifically wrong: LAMMPS input scripts from eight LLMs passed the parser 91 percent of the time, yet only 1 of 80 scripts for the most complex prompt was fully correct, in one 2026 evaluation with the models not named.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-787. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Silent defects against crashes in deployed tools', 'The most consequential defects were plausible but incomplete or incorrect outputs, not crashes', 'Two single-case reports, 2026, models not named'],
                ['How a generated web app looks against how it behaves', '13 of 14 systems scored lower on behavior than on visual match, and every app in a four-app study held a silent failure', 'Coding systems and scripts, 2026, three models named'],
                ['Code that runs against code that is scientifically right', '91 percent passed the parser, yet only 1 of 80 scripts for the most complex prompt was fully correct', 'Eight models, 2026, models not named'],
            ],
            claimIds: ['vibe_coding-19', 'vibe_coding-100', 'vibe_coding-74'],
        },
    },
    // QUIZ-787. From the reader's own case (a deployed tool that has not crashed), to apps that look right, to code that runs but is wrong.
    findings: [
        {
            heading: 'Silent defects against crashes in deployed tools',
            text: 'What does the worst defect in an AI-built tool look like? The most consequential defects in deployed AI-built tools are silent: plausible but incomplete or incorrect outputs, not crashes. In one of two 2026 single-case reports, a clinician-built app passed all 78 automated cases and scored 92 on usability, yet an independent review corrected 17 expected results and found a privacy breach. In the other, a research catalog built with a coding agent failed silently. Each report is a single case, and the row does not name the models.',
            claimId: 'vibe_coding-19',
            check: { statement: 'In a 2026 case report, review corrected 17 expected results in an app that passed all 78 automated cases.', verdict: 'True' },
            badge: 'Two single-case reports, 2026, models not named',
            withMyth: true,
        },
        {
            heading: 'How a generated web app looks against how it behaves',
            text: 'Can you trust a generated web app that looks right? A generated web app can look right and still fail in behavior. In 2026 studies, 13 of 14 coding systems scored lower on behavior than on visual match, audited deliveries had unresponsive controls 90.1 percent of the time, and every app in a four-app study held a silent failure. A third 2026 study of 450 scripts from Claude 3.5 Haiku, GPT-4o-mini and Gemini 2.5 Flash found that about 85 percent ran and about 45 percent of those failed silently. The row does not name the models behind the coding systems of the other studies, and these rates describe the systems, apps and scripts that were tested, not your app.',
            claimId: 'vibe_coding-100',
            check: { statement: 'In a 2026 study, 13 of 14 coding systems scored lower on behavior than on visual match.', verdict: 'True' },
            badge: 'Coding systems and scripts, 2026, three models named',
            // QUIZ-1331. The worked example that a scored question then asks about in a different situation.
            aside: {
                heading: 'A Worked Example: The Same Screenshot',
                text: 'Say that the only test of your generated calendar compares a screenshot with the design, and it passes. Now remove the code behind the delete button and run the test again. It still passes, because the picture did not change and the test never presses anything. So the pass tells you that the calendar looks right, and it leaves open whether the button works. Next to each check that passed, write one thing that it did not try, and test the one that costs the most if it is broken.',
            },
        },
        {
            heading: 'Code that runs against code that is scientifically right',
            text: 'Does code that runs at least get the science right? Generated code that runs can still be scientifically wrong. LAMMPS input scripts from eight LLMs passed the parser 91 percent of the time, yet only 1 of 80 scripts for the most complex prompt was fully correct. One 2026 molecular dynamics evaluation of eight state-of-the-art models found this, on domain-specific scientific code, and the row does not name the models. A 2025 benchmark of open-source LLMs that write scientific analysis code found frequent failures and misleading results, and in a 2026 chart study many failures showed only after rendering.',
            claimId: 'vibe_coding-74',
            check: { statement: 'In a 2026 evaluation, every LAMMPS script that passed the parser was scientifically correct.', verdict: 'False' },
            badge: 'Eight models, 2026, models not named',
        },
    ],
    myth: {
        claimId: 'vibe_coding-20',
        heading: 'The myth of the liked and tested app',
        text: 'The belief goes like this: if the users like the app and its tests pass, the app is correct. We searched the research for this belief and found it contradicted. In 2026 case reports, high usability scores and a fully passing automated suite coexisted with wrong clinical results, accessibility failures and a broken privacy claim. The worst agent-built failures produced plausible outputs.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Of 14 coding systems that built apps, how many scored lower on behavior than on visual match?',
                min: 0, max: 14, low: 13, high: 13, unit: 'systems', claimId: 'vibe_coding-100',
                reveal: '13 of 14 coding systems, in a 2026 study.',
            },
            {
                question: 'In audited deliveries of generated apps, how often were there unresponsive controls?',
                min: 0, max: 100, low: 90.1, high: 90.1, unit: '%', claimId: 'vibe_coding-100',
                reveal: '90.1 percent of the time, in 2026 studies.',
            },
            {
                question: 'LAMMPS input scripts came from eight LLMs. What share of them passed the parser?',
                min: 0, max: 100, low: 91, high: 91, unit: '%', claimId: 'vibe_coding-74',
                reveal: '91 percent, in one 2026 evaluation of eight models.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'A clinic team built a scheduling tool with a coding agent. Every automated test passes, the staff love it in a usability survey, the screens match the design, and the generated script that analyzes the lab results runs without errors. The team asks to deploy it now. What do you do?',
        hook: true,
        options: [
            {
                text: 'Deploy it, because the defects that matter in an AI-built tool show up as crashes, and it has not crashed.',
                claimId: 'vibe_coding-19',
                feedback: 'The finding "Silent defects against crashes in deployed tools" rules this out.',
            },
            {
                text: 'Sign it off on the screenshots, because an app that matches the design also behaves as designed.',
                claimId: 'vibe_coding-100',
                feedback: 'The finding "How a generated web app looks against how it behaves" rules this out.',
            },
            {
                text: 'Trust the lab result analysis, because generated analysis code that runs without errors gives correct results.',
                claimId: 'vibe_coding-74',
                feedback: 'The finding "Code that runs against code that is scientifically right" rules this out.',
            },
            {
                text: 'Before you deploy, have someone compare the outputs with results that are known to be right, and use each control to see that it responds.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how a builder who does not read the code can still check it.',
        seeLessonId: 'checking-without-reading-the-code',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.checkingWithoutReadingTheCode = {
    id: 'checking-without-reading-the-code',
    area: 'vibe_coding',
    title: 'Checking without reading the code',
    claimIds: ['vibe_coding-72', 'vibe_coding-75', 'vibe_coding-71', 'vibe_coding-101'],
    headings: {
        idea: 'A Check for People Who Do Not Read Code',
        show: 'Checks That Need No Reading',
        apply: 'Checking What You Cannot Read',
        close: 'Boss fight',
    },
    idea: 'Suppose that an analyst on your team asks a vibe coding tool for a sales report, and gets back a query that they cannot read. The usual advice is to read the code before you trust it, which is great advice for people who can. So what is left for everyone else, apart from hope? This lesson looks at the checks that need no reading of the code, in studies from 2022 to 2025.',
    show: {
        illustrative: false,
        alt: 'People checking an AI-generated data analysis check the data as much as the code, comparing results with values they already know and inspecting intermediate tables, in small 2024 qualitative studies with Code Interpreter and ChatGPT, with no model named. Non-programmers choosing between the outputs of candidate SQL programs on chosen inputs matched expert annotators at 75 percent accuracy, in a 2022 study with Codex candidates. Visible steps, helper columns and visual traces made errors easier to find than a chat reply with raw code, in four small studies from 2023 to 2025 with the models not named. With interactive step-by-step explanations of a generated query, accuracy rose from 48 to 85 percent, against 56 and 67 percent for two earlier correction methods, in a 2024 study with the models not named.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-787. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Checking the data against checking the code', 'They compare results with values they already know and inspect intermediate tables', 'Analysts and users, 2024, Code Interpreter and ChatGPT'],
                ['Outputs on chosen inputs against reading the program', 'Non-programmers matched expert annotators at 75 percent accuracy', 'Codex 2022, and 18 users 2025'],
                ['Visible steps against a chat reply with raw code', 'Errors were easier to find with visible steps', 'Four small studies, 2023-2025, models not named'],
                ['Interactive step explanations against earlier correction methods', 'Accuracy rose from 48 to 85 percent, against 56 and 67 percent', 'SQLucid, 2024, models not named'],
            ],
            claimIds: ['vibe_coding-72', 'vibe_coding-75', 'vibe_coding-71', 'vibe_coding-101'],
        },
    },
    // QUIZ-787. From the reader's own case (what people check today), to the smallest change (outputs on chosen inputs), to visible steps, to the largest effect of how a query is shown.
    findings: [
        {
            heading: 'Checking the data against checking the code',
            text: 'What do people check when an AI hands them a data analysis? People who check an AI-generated data analysis check the data as much as the code. They compare results with values that they already know and inspect intermediate tables, and experienced analysts plan their checks systematically. A 2024 qualitative study of 22 analysts with Code Interpreter output of 2023 found this, with a 2024 formative study of 8 users of ChatGPT data analysis. Both samples are small and qualitative, and the row names the products but no model.',
            claimId: 'vibe_coding-72',
            check: { statement: 'In 2024 studies, people checking an AI data analysis compared results with values they already knew.', verdict: 'True' },
            badge: 'Analysts and users, 2024, Code Interpreter and ChatGPT',
        },
        {
            heading: 'Outputs on chosen inputs against reading the program',
            text: 'Can you judge a program that you cannot read? Checking behavior on concrete inputs lets people judge programs that they cannot read. Non-programmers who chose between the outputs of candidate SQL programs on chosen inputs matched expert annotators at 75 percent accuracy, in a 2022 text-to-SQL study with Codex candidates. In a 2025 study of 18 users, tests generated from prompt constraints and shown visually improved detection of issues in LLM data-wrangling scripts. The row does not name the model of the 2025 study.',
            claimId: 'vibe_coding-75',
            check: { statement: 'In a 2022 study, non-programmers who compared outputs on chosen inputs matched expert annotators at 75 percent accuracy.', verdict: 'True' },
            badge: 'Codex 2022, and 18 users 2025',
        },
        {
            heading: 'Visible steps against a chat reply with raw code',
            text: 'Does it help to break the analysis into steps that you can see? Breaking AI-generated data analysis into visible steps helps people check it. Step-wise or phase-wise decomposition, helper columns and visual traces of the code made errors easier to find than a chat reply with raw code. Four small within-subjects studies from 2023 to 2025, with 18, 24, 12 and 18 people, used code generators of those years, and the row does not name the models. These were research prototypes, not commercial builders, and in a 2025 survey step formatting helped business users only partly.',
            claimId: 'vibe_coding-71',
            check: { statement: 'In four small studies from 2023 to 2025, visible steps made errors easier to find than raw code.', verdict: 'True' },
            badge: 'Four small studies, 2023-2025, models not named',
        },
        {
            heading: 'Interactive step explanations against earlier correction methods',
            text: 'How much can the way a query is shown change the result? How a generated database query is shown decides how many errors non-experts catch. With interactive step-by-step explanations, accuracy rose from 48 to 85 percent, against 56 and 67 percent for two earlier correction methods, with no significant gap by expertise. SQLucid, a 2024 user study with text-to-SQL models of that year, found this, and the row does not name the models. A 2024 study of 26 participants found existing error-handling mechanisms of limited help, and all of these were research prototypes.',
            claimId: 'vibe_coding-101',
            check: { statement: 'In a 2024 study, interactive step-by-step explanations raised accuracy from 48 to 85 percent.', verdict: 'True' },
            badge: 'SQLucid, 2024, models not named',
        },
    ],
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Non-programmers picked between candidate SQL programs by their outputs on chosen inputs. At what accuracy did they match expert annotators?',
                min: 0, max: 100, low: 75, high: 75, unit: '%', claimId: 'vibe_coding-75',
                reveal: '75 percent, in a 2022 text-to-SQL study with Codex candidates.',
            },
            {
                question: 'With interactive step-by-step explanations of a generated query, the accuracy of participants rose from 48 percent to what?',
                min: 0, max: 100, low: 85, high: 85, unit: '%', claimId: 'vibe_coding-101',
                reveal: '85 percent, in a 2024 user study with research prototypes.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'An operations analyst who cannot read SQL asks a vibe coding tool for a monthly sales report. The tool returns a chat reply with the raw query and a final table. Your team lead says that the only real check is to read the code line by line, so the report must wait for an engineer. What do you do?',
        hook: true,
        options: [
            {
                text: 'Look only at the code, because people who check an AI data analysis do not look at the data.',
                claimId: 'vibe_coding-72',
                feedback: 'The finding "Checking the data against checking the code" rules this out.',
            },
            {
                text: 'Wait for an engineer, because nobody can judge a program that they cannot read.',
                claimId: 'vibe_coding-75',
                feedback: 'The finding "Outputs on chosen inputs against reading the program" rules this out.',
            },
            {
                text: 'Keep the chat reply with the raw query, because visible steps do not make errors easier to find.',
                claimId: 'vibe_coding-71',
                feedback: 'The finding "Visible steps against a chat reply with raw code" rules this out.',
            },
            {
                text: 'Ignore how the query is shown, because the presentation makes no difference to the errors that non-experts catch.',
                claimId: 'vibe_coding-101',
                feedback: 'The finding "Interactive step explanations against earlier correction methods" rules this out.',
            },
            {
                text: 'Have the analyst compare the results with values that they already know, check the outputs on a few chosen inputs, and ask for the query in visible steps.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover a builder who hands the check to an AI testing tool.',
        seeLessonId: 'handing-the-check-to-a-tool',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz787Lessons = [exports.cannotReadCannotCheck, exports.silentFailures, exports.checkingWithoutReadingTheCode];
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
                min: 0, max: 100, low: 99, high: 99, unit: '%', claimId: 'vibe_coding-36',
                reveal: '99 percent agreement with human experts, in two 2026 end-to-end web application benchmarks with frontier models.',
            },
            {
                question: 'An agent tester checked 120 human-built websites for bugs. Guess the percent of its reports that flagged no real bug.',
                min: 0, max: 100, low: 85, high: 85, unit: '%', claimId: 'vibe_coding-76',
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
        notCovered: 'This lesson does not cover whether a model can check and correct its own work, which a lesson of LLM Fundamentals covers.',
        seeLessonId: 'checking-its-own-work',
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
                min: 0, max: 100, low: 61, high: 61, unit: '%', claimId: 'vibe_coding-92',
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
            check: { statement: 'With a 2023 code model and GPT-4o mini 2026, novices with a failing prompt started over instead of adding detail.', verdict: 'False' },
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
                min: 0, max: 100, low: 97.3, high: 97.3, unit: '%', claimId: 'vibe_coding-90',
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
        notCovered: 'This lesson does not cover whether an explanation of the error helps a novice fix it.',
        seeLessonId: 'explaining-the-error',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz788Lessons = [exports.handingTheCheckToATool, exports.aLoopNotOnePrompt, exports.whenRePromptingStopsWorking];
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
        alt: 'Novices who ask an AI for debugging help mostly send short requests with little context, in a 2023 semester of the GPT-3.5 era and a 2025 lab study with ChatGPT, with no model version named. A plain-language LLM explanation makes novices feel that an error is clearer without making them fix it faster: GPT-4 explanations beat compiler messages in 1 of 6 tasks in 2024, and perceived gains did not reach debugging performance in a 2026 study. Error help shaped like an expert explanation speeds novice repair where a stock LLM explanation does not, with GPT-4 in 2024 and GPT-4o in 2025. In one 2025 study, students who asked the LLM to fix errors were more likely to end with runnable code, with the models not compared.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-789. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Short debugging requests against requests with context', 'Mostly short, with little context, and the 2025 ChatGPT users rarely refined them', 'Students, 2023 GPT-3.5 era and 2025 ChatGPT'],
                ['A plain-language explanation against a faster fix', 'Felt clearer, and GPT-4 beat compiler messages in 1 of 6 tasks', 'GPT-4, 2024, and 103 participants, 2026'],
                ['An expert-style explanation against a stock LLM explanation', 'Expert-shaped help sped repair, although 2025 students preferred the baseline', 'CS1 students, GPT-4 2024 and GPT-4o 2025'],
                ['Queries that ask for a fix against queries that do not', 'More likely to end with runnable code, regardless of prior knowledge', 'One 2025 study, models not compared'],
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
            check: { statement: 'In one 2025 study, models not compared, fix requests helped only students with prior programming knowledge.', verdict: 'False' },
            badge: 'One 2025 study, models not compared',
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
                min: 0, max: 100, low: 20, high: 20, unit: '%', claimId: 'vibe_coding-07',
                reveal: 'Over 20 percent of session time, in one 2025 study of 7 live-streamed sessions, with the models not named.',
            },
            {
                question: 'For some participants in the same sessions, with the models not named, nearly what share of prompts repeated an earlier intent?',
                min: 0, max: 100, low: 40, high: 40, unit: '%', claimId: 'vibe_coding-07',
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
        seeLessonId: 'where-the-evidence-stops',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz789Lessons = [exports.explainingTheError, exports.fixingItOrAskingAgain, exports.whereTheWaitingSits];
// ---- QUIZ-790: lessons 22 to 24, Prototype to Production. ----
exports.whereTheEvidenceStops = {
    id: 'where-the-evidence-stops',
    area: 'vibe_coding',
    title: 'Where the evidence stops',
    claimIds: ['vibe_coding-08', 'vibe_coding-51', 'vibe_coding-09'],
    headings: {
        idea: 'Can We Ship the Prototype?',
        show: 'Where the Evidence Sits',
        apply: 'Past the Prototype',
        close: 'Boss fight',
    },
    idea: 'Suppose that your team built a prototype by vibe coding in a week, and the demo went down well. Now the product owner asks the obvious next question: can we ship it? You go looking for the research that says yes, and the search takes longer than the build did. This lesson looks at where the evidence for vibe coding stops, in studies and accounts from 2025 and 2026.',
    show: {
        illustrative: false,
        alt: 'Vibe coders mostly judge the result fast but flawed and report reliability and maintainability concerns, in 2025 practitioner accounts and a review to October 2025, as self-report with no model named. Product teams use vibe coding for early front-end prototypes and rarely for production, with integration with backends, APIs and deployment pipelines the main bottleneck after the minimum viable product, in 2025 interviews and a 2026 survey, with no model named. The evidence for vibe coding is strongest for prototypes and user-interface work and weakest for production, data-intensive and safety-critical use, in a review to October 2025 and a 2026 study, which describe where evidence exists, not a failure rate.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-790. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['What builders say about what they built', 'Fast but flawed: they report reliability and maintainability concerns', 'Practitioner accounts, 2025, self-report, no model named'],
                ['Product teams: prototypes against production', 'Early front-end prototypes, rarely production, and integration is the main bottleneck after the minimum viable product', '22 product team members, 2025, and 85 users, 2026, models not named'],
                ['Prototypes and interfaces against production and safety-critical use', 'Evidence strongest for prototypes and interface work, weakest for production, data-intensive and safety-critical use', 'A review to October 2025 and a 2026 study, no failure rate, no model graded'],
            ],
            claimIds: ['vibe_coding-08', 'vibe_coding-51', 'vibe_coding-09'],
        },
    },
    // QUIZ-790. From the reader's own case (what builders say), to where product teams use it, to where the research stops.
    findings: [
        {
            heading: 'What builders say about what they built',
            text: 'What do vibe coders think of their own results? Vibe coders themselves mostly judge the result fast but flawed. Motivated by speed, they report reliability and maintainability concerns about what they built. The sources are practitioner accounts from 2025 in a grey literature review, and a multivocal review of 47 sources to October 2025. This is self-report, not measurement, and the row names no model.',
            claimId: 'vibe_coding-08',
            check: { statement: 'In 2025 accounts, vibe coders reported no concerns about the reliability of what they built.', verdict: 'False' },
            badge: 'Practitioner accounts, 2025, self-report',
        },
        {
            heading: 'Product teams: prototypes against production',
            text: 'Where do product teams actually use it? Product teams use vibe coding for early front-end prototypes and rarely for production. After the minimum viable product, integration with backends, APIs and deployment pipelines is the main bottleneck. Interviews with 22 product team members in 2025 and a 2026 mixed-methods study of 85 surveyed users found this, with tools of 2025 and no model named.',
            claimId: 'vibe_coding-51',
            check: { statement: 'In 2025 interviews, product teams used vibe coding mostly for production systems.', verdict: 'False' },
            badge: 'Product teams, 2025 and 2026, models not named',
        },
        {
            heading: 'Prototypes and interfaces against production and safety-critical use',
            text: 'So where does the research stand on the step to production? The evidence for vibe coding is strongest for prototypes and user-interface work, and weakest for production, data-intensive and safety-critical use. For those uses, evidence on maintainability remains limited. A multivocal review of 28 peer-reviewed and 19 grey sources to October 2025 and a 2026 mixed-methods study of 85 surveyed users and 39 interviews found this. The row describes where evidence exists, not a measured failure rate, and it grades no model.',
            claimId: 'vibe_coding-09',
            check: { statement: 'A review to October 2025 found the evidence for vibe coding strongest for production use.', verdict: 'False' },
            badge: 'Review to October 2025, 2026 study',
        },
    ],
    detective: {
        heading: 'Detective case',
        case: 'A product team vibe coded a front-end prototype, and the demo pleased everyone. Two months later, the move to production has stalled. Find what stalled it.',
        illustrative: true,
        clues: [
            { label: 'The demo feedback', text: 'Users praised the screens of the prototype and asked for no changes to them.' },
            { label: 'The staffing', text: 'The team added two people last month, and the stall did not move.' },
            { label: 'The ticket log', text: 'Every open ticket is about the connection to the billing API and the deployment pipeline.' },
            {
                label: 'The product team studies', claimId: 'vibe_coding-51',
                text: 'In 2025 interviews with 22 product team members and a 2026 mixed-methods study of 85 surveyed users, integration with backends, APIs and deployment pipelines was the main bottleneck after the minimum viable product. The row names no model.',
            },
            {
                label: 'The review and the 2026 study', claimId: 'vibe_coding-09',
                text: 'A multivocal review to October 2025 and a 2026 mixed-methods study of 85 surveyed users and 39 interviews found the evidence for vibe coding strongest for prototypes and user-interface work, and weakest for production use. The row grades no model.',
            },
            {
                label: 'The 2025 practitioner accounts', claimId: 'vibe_coding-08',
                text: 'In 2025 practitioner accounts, vibe coders reported reliability and maintainability concerns about what they built. The row names no model.',
            },
        ],
        suspects: ['The front-end screens', 'The size of the team', 'Integration with the backend, the APIs and the deployment pipeline'],
        culprit: 2,
        solution: 'Integration with the backend, the APIs and the deployment pipeline. Users asked for no changes to the screens, which rules out the front end, and two more people did not move the stall, which rules out team size. Every open ticket is about integration, and in 2025 interviews integration with backends, APIs and deployment pipelines was the main bottleneck after the minimum viable product.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your team vibe coded a prototype of a data-intensive reporting service, and the demo went well. The product owner wants to put it into production next month, with the same team and the same prompting, and asks you to back the plan with evidence. What do you do?',
        hook: true,
        options: [
            {
                text: 'Back the plan with the builders\' own view, because vibe coders report that what they built is reliable and maintainable.',
                claimId: 'vibe_coding-08',
                feedback: 'The finding "What builders say about what they built" rules this out.',
            },
            {
                text: 'Plan the next month as more of the same prompting, because product teams hit no particular bottleneck after the minimum viable product.',
                claimId: 'vibe_coding-51',
                feedback: 'The finding "Product teams: prototypes against production" rules this out.',
            },
            {
                text: 'Cite the research: the evidence for vibe coding is as strong for production and data-intensive use as for prototypes.',
                claimId: 'vibe_coding-09',
                feedback: 'The finding "Prototypes and interfaces against production and safety-critical use" rules this out.',
            },
            {
                text: 'Treat the prototype as a prototype: plan the backend integration and the deployment as their own work, and add a check of maintainability.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how close a working demo is to production.',
        seeLessonId: 'the-production-readiness-cliff',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.theProductionReadinessCliff = {
    id: 'the-production-readiness-cliff',
    area: 'vibe_coding',
    title: 'The production-readiness cliff',
    claimIds: ['vibe_coding-12', 'vibe_coding-35', 'vibe_coding-52', 'vibe_coding-11'],
    headings: {
        idea: 'The Demo Looks Finished',
        show: 'What Sits Behind the Demo',
        apply: 'Before the Launch',
        close: 'Boss fight',
    },
    idea: 'Suppose that a colleague builds a client booking app on an AI app builder platform over a weekend. On Monday the demo looks finished: clean screens, smooth buttons, not a pixel out of place. The question is how much of a real product sits behind those screens. This lesson looks at the gap between a demo and production, in studies from 2025 and 2026.',
    show: {
        illustrative: false,
        alt: 'AI app builder platforms produce polished user interfaces over absent or broken backends, and none scored above 60 percent on engineering quality, in a 2026 study of six platforms that the authors call descriptive of the sample, with no model named. Even with deployment abstracted away, GPT-4o built and deployed working code for 71.47 percent of real prompts from non-technical users, against 88.99 percent for humans, in one 2025 study. Taking vibe-coded software toward production moves the effort from writing code to stating and auditing constraints the generator leaves out, such as tenant isolation, background processing and integration, in a 2026 report from one team and 2025 interviews, with no model named.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-790. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Polished screens against the backend behind them', 'Polished interfaces over absent or broken backends, and none above 60 percent on engineering quality', 'Six platforms, 2026, models not named'],
                ['A model against humans, with deployment handled', '71.47 percent of prompts built and deployed as working code, against 88.99 percent for humans', 'GPT-4o, one 2025 study'],
                ['Writing code against stating constraints', 'The effort moves to stating and auditing constraints the generator leaves out', 'One team, 2026, and interviews, 2025, no model named'],
            ],
            claimIds: ['vibe_coding-12', 'vibe_coding-35', 'vibe_coding-52'],
        },
    },
    // QUIZ-790. From the reader's own case (a polished demo), to the rate with deployment handled, to where the effort goes next.
    findings: [
        {
            heading: 'Polished screens against the backend behind them',
            text: 'What sits behind a polished demo from an app builder? AI app builder platforms produce polished user interfaces over absent or broken backends, and none scored above 60 percent on engineering quality. A 2026 study tested six platforms in three domains, 18 evaluation cells in all, and the row does not name the models behind them. Concurrency handling scored as low as 6 percent. The authors call the result descriptive of their sample.',
            claimId: 'vibe_coding-12',
            check: { statement: 'In a 2026 study, none of six AI app builder platforms scored above 60 percent on engineering quality.', verdict: 'True' },
            badge: 'Six platforms, 2026, models not named',
            withMyth: true,
        },
        {
            heading: 'A model against humans, with deployment handled',
            text: 'So does it help to take deployment off the table? Even with deployment abstracted away, an LLM built and deployed working code for 71.47 percent of real prompts from non-technical users, against 88.99 percent for humans. This comes from one 2025 study with GPT-4o on a function-as-a-service platform. An existing LLM app platform reached 14.55 percent on the same prompts.',
            claimId: 'vibe_coding-35',
            check: { statement: 'In one 2025 study, GPT-4o built working code for more of the prompts than humans did.', verdict: 'False' },
            badge: 'GPT-4o, one 2025 study',
        },
        {
            heading: 'Writing code against stating constraints',
            text: 'Where does the effort go on the way to production? Taking vibe-coded software toward production moves the effort from writing code to stating and auditing the constraints that the generator leaves out. Examples are tenant isolation, background processing and integration. A 2026 experience report from one full-stack team on two systems found this, with the 2025 product team interviews. The samples are small, and the row names no model.',
            claimId: 'vibe_coding-52',
            check: { statement: 'A 2026 report found that the effort toward production stayed mostly in writing more code.', verdict: 'False' },
            badge: 'One team, 2026, and interviews, 2025',
        },
    ],
    myth: {
        claimId: 'vibe_coding-11',
        heading: 'The myth of the demo that is nearly done',
        text: 'The belief goes like this: a vibe-coded app that works in the demo is close to production ready. We searched the research for this belief and found it contradicted. App builder platforms showed a steep production-readiness cliff, the best frontier models built fully working apps under two thirds of the time, and deployed builder-made tools carried defects that only an independent audit found, in 2025 and 2026 tools.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'With deployment handled for it, for what share of real prompts from non-technical users did GPT-4o build and deploy working code?',
                min: 0, max: 100, low: 71.47, high: 71.47, unit: '%', claimId: 'vibe_coding-35',
                reveal: '71.47 percent, in one 2025 study with GPT-4o on a function-as-a-service platform.',
            },
            {
                question: 'For the same prompts, for what share did humans build and deploy working code?',
                min: 0, max: 100, low: 88.99, high: 88.99, unit: '%', claimId: 'vibe_coding-35',
                reveal: '88.99 percent, in the same 2025 study.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'A colleague built a client booking app on an AI app builder platform, and the demo went well. They plan to launch it to every client next week, and to spend the week asking the model for the last features. What do you do?',
        hook: true,
        options: [
            {
                text: 'Launch on schedule: a polished interface in the demo shows that the backend is in place too.',
                claimId: 'vibe_coding-12',
                feedback: 'The finding "Polished screens against the backend behind them" rules this out.',
            },
            {
                text: 'Leave the last features to the model, because with deployment handled it builds working code as often as a human does.',
                claimId: 'vibe_coding-35',
                feedback: 'The finding "A model against humans, with deployment handled" rules this out.',
            },
            {
                text: 'Spend the week on more code generation, because the work toward production is mostly writing more code.',
                claimId: 'vibe_coding-52',
                feedback: 'The finding "Writing code against stating constraints" rules this out.',
            },
            {
                text: 'Delay the launch, list the constraints that the generator left out, such as tenant isolation, background processing and integration, and audit the backend against them.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how far a builder who cannot code gets past the prototype.',
        seeLessonId: 'non-coders-past-the-prototype',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.nonCodersPastThePrototype = {
    id: 'non-coders-past-the-prototype',
    area: 'vibe_coding',
    title: 'Non-coders past the prototype',
    claimIds: ['vibe_coding-31', 'vibe_coding-10', 'vibe_coding-67', 'vibe_coding-50', 'vibe_coding-66'],
    headings: {
        idea: 'A Working Tool in an Afternoon',
        show: 'How Far a Non-Coder Gets',
        apply: 'After the First Build',
        close: 'Boss fight',
    },
    idea: 'Suppose that a clinic manager who has never written code builds a working tool in an afternoon with an AI app builder. The tool works, the staff like it, and the manager now plans to run it alone for years. Everyone is impressed, the manager most of all. This lesson looks at how far a non-coder gets past the prototype, in studies and case reports from 2025 and 2026.',
    show: {
        illustrative: false,
        alt: 'Domain experts with little or no coding experience built working single-purpose tools quickly, an omics analysis platform in under 10 minutes and four prompts and a clinical inventory app meeting all eight requirements in about 13 hours, in 2026 self-evaluated case reports, one with Claude Code on Claude Sonnet 4.6. Non-technical users build high-fidelity throw-away prototypes, but deployment and long-term maintenance stay dependent on technical expertise, in a 2026 survey, a 2025 hackathon and a 2026 account, with no model named. Novices in an AI full-site generator, Wix ADI in 2025 with no model named, finished onboarding, then task completion fell to 67 and then 33 percent. Builders who let the AI write freely, in Cursor on Claude 3.5 Sonnet in 2026, produced code that worked as well as the code of scaffolded builders, but 77 percent failed a maintenance task during an AI blackout, against 39 percent with an explanation gate.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Sources and year'],
            // QUIZ-790. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Domain experts and a working single-purpose tool', 'Working tools quickly: under 10 minutes and four prompts, or about 13 hours for all eight requirements', 'Case reports, 2026, self-evaluated, one on Claude Code with Claude Sonnet 4.6'],
                ['A throw-away prototype against deployment and upkeep', 'High-fidelity prototypes, but deployment and maintenance stay dependent on technical expertise', 'Survey, hackathon and account, 2025 and 2026, no model named'],
                ['Onboarding against customization in a site generator', 'Onboarding finished, then task completion fell to 67 and then 33 percent', 'Twelve novices, Wix ADI, 2025, no model named'],
                ['Free AI writing against an explanation gate', 'Code that works as well as scaffolded builders\' code, but 77 percent failed maintenance in an AI blackout, against 39 percent', '78 learners, Cursor on Claude 3.5 Sonnet, 2026'],
            ],
            claimIds: ['vibe_coding-31', 'vibe_coding-10', 'vibe_coding-67', 'vibe_coding-50'],
        },
    },
    // QUIZ-790. From the reader's own case (a working first tool), to deployment and upkeep, to customization, to maintenance without the AI.
    findings: [
        {
            heading: 'Domain experts and a working single-purpose tool',
            text: 'How far can someone with little or no coding experience get? Domain experts with little or no coding experience can build working single-purpose tools quickly. One built an omics analysis platform in under 10 minutes and four prompts, and another built a clinical inventory app that met all eight requirements in about 13 hours. These are 2026 case reports written by the builders, and one of them used Claude Code on Claude Sonnet 4.6. They are self-evaluated and narrow in scope, and they say nothing about long-term upkeep.',
            claimId: 'vibe_coding-31',
            check: { statement: 'In 2026 case reports, domain experts with little coding experience built working single-purpose tools quickly.', verdict: 'True' },
            badge: 'Case reports, 2026, self-evaluated',
        },
        {
            heading: 'A throw-away prototype against deployment and upkeep',
            text: 'So can a non-technical builder take the prototype further? Non-technical users can build high-fidelity throw-away prototypes by vibe coding, but deployment and long-term maintenance stay dependent on technical expertise. The sources are a 2026 survey of 85 users with 39 interviews, a 2025 hackathon, and a 2026 first-person account from a health educator. They used cloud development environments of 2025 to 2026, and the row names no model.',
            claimId: 'vibe_coding-10',
            check: { statement: 'In 2025 and 2026 studies, non-technical users deployed and maintained their prototypes without technical help.', verdict: 'False' },
            badge: 'Survey, hackathon and account, 2025 and 2026',
            withMyth: true,
        },
        {
            heading: 'Onboarding against customization in a site generator',
            text: 'What happens when the work moves past the first steps? Novices in an AI full-site generator finish onboarding but fail more as the work moves to customization. Their task completion fell to 67 and then 33 percent. Twelve novices used Wix ADI with eye tracking in 2025, with a 2026 mixed-methods study that found non-technical users blocked past prototyping. Wix ADI is a product, and the row names no model.',
            claimId: 'vibe_coding-67',
            check: { statement: 'In a 2025 study, novices with Wix ADI completed more tasks as the work moved to customization.', verdict: 'False' },
            badge: 'Twelve novices, Wix ADI, 2025',
        },
        {
            heading: 'Free AI writing against an explanation gate',
            text: 'And can the builder maintain the code without the AI? Builders who let the AI write freely produce code that works as well as scaffolded builders\' code, but most of them cannot maintain it without the AI. During an AI blackout, 77 percent failed a maintenance task, against 39 percent with an explanation gate. This was a 2026 between-subjects experiment with 78 AI-native learners in Cursor on Claude 3.5 Sonnet, with a 2026 mixed-methods study that found non-technical users blocked at maintenance. The tasks were short, not months of upkeep.',
            claimId: 'vibe_coding-50',
            check: { statement: 'In a 2026 experiment, builders who let the AI write freely produced code that worked worse than scaffolded builders\' code.', verdict: 'False' },
            badge: 'Cursor on Claude 3.5 Sonnet, 2026',
        },
    ],
    myth: {
        claimId: 'vibe_coding-66',
        heading: 'The myth of idea to maintained product',
        text: 'The belief goes like this: an AI app builder takes a non-technical user from an idea to a deployed product that the user maintains. We searched the research for this belief and found it contradicted. Builders market creation for everyone, yet in 2025 and 2026 non-technical users stalled at deployment and upkeep, product teams kept vibe coding to prototypes, and novices\' task completion fell as tasks moved past onboarding.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Novices in an AI full-site generator finished onboarding, then task completion fell to 67 percent as the work moved to customization. To what share did it fall next?',
                min: 0, max: 100, low: 33, high: 33, unit: '%', claimId: 'vibe_coding-67',
                reveal: '33 percent, for twelve novices with Wix ADI in 2025.',
            },
            {
                question: 'Builders who let the AI write freely took a maintenance task during an AI blackout. What share of them failed it?',
                min: 0, max: 100, low: 77, high: 77, unit: '%', claimId: 'vibe_coding-50',
                reveal: '77 percent, in a 2026 experiment with 78 AI-native learners in Cursor on Claude 3.5 Sonnet.',
            },
            {
                question: 'Builders who worked with an explanation gate took the same task. What share of them failed it?',
                min: 0, max: 100, low: 39, high: 39, unit: '%', claimId: 'vibe_coding-50',
                reveal: '39 percent, in the same 2026 experiment in Cursor on Claude 3.5 Sonnet.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'A clinic manager with no coding experience built a patient-intake tool with an AI app builder in an afternoon. The manager plans to deploy it, customize it for each of five clinics, and maintain it alone, with the AI making every change. What do you do?',
        hook: true,
        options: [
            {
                text: 'Stop the project, because a person without coding experience cannot build a working tool at all.',
                claimId: 'vibe_coding-31',
                feedback: 'The finding "Domain experts and a working single-purpose tool" rules this out.',
            },
            {
                text: 'Let the manager deploy it alone, because a working prototype means that deployment needs no technical help.',
                claimId: 'vibe_coding-10',
                feedback: 'The finding "A throw-away prototype against deployment and upkeep" rules this out.',
            },
            {
                text: 'Expect the customization for each clinic to go as smoothly as the first build did.',
                claimId: 'vibe_coding-67',
                feedback: 'The finding "Onboarding against customization in a site generator" rules this out.',
            },
            {
                text: 'Skip any plan for upkeep without the AI, because a builder can maintain any code that works.',
                claimId: 'vibe_coding-50',
                feedback: 'The finding "Free AI writing against an explanation gate" rules this out.',
            },
            {
                text: 'Keep the tool as a prototype, and bring in a developer for the deployment, the customization for each clinic and a way to maintain it without the AI.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover what fails when an app goes live, such as deployment and load.',
        seeLessonId: 'what-fails-on-the-way-live',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz790Lessons = [exports.whereTheEvidenceStops, exports.theProductionReadinessCliff, exports.nonCodersPastThePrototype];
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
                min: 0, max: 100, low: 20.8, high: 30.2, unit: '%', claimId: 'vibe_coding-80',
                reveal: '20.8 to 30.2 percent of the time, in a 2025 benchmark of 153 cloud scenarios.',
            },
            {
                question: 'In a 2026 benchmark, what share of deployment tasks did seven models resolve?',
                min: 0, max: 100, low: 52.9, high: 75, unit: '%', claimId: 'vibe_coding-80',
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
                min: 0, max: 100, low: 84, high: 84, unit: '%', claimId: 'vibe_coding-77',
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
