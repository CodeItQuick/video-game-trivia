"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz790Lessons = exports.nonCodersPastThePrototype = exports.theProductionReadinessCliff = exports.whereTheEvidenceStops = exports.quiz787Lessons = exports.checkingWithoutReadingTheCode = exports.silentFailures = exports.cannotReadCannotCheck = exports.quiz785Lessons = exports.extendingCodeVersusBuildingIt = exports.aFrontendOverAnEmptyBackend = exports.benchmarkScoresDoNotCarryOver = exports.quiz783Lessons = exports.sayingWhatYouWant = exports.programmingKnowledgeStillCounts = exports.whoVibeCodes = void 0;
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
                min: 0, max: 100, low: 67.7, high: 67.7, unit: 'percent', claimId: 'vibe_coding-62',
                reveal: '67.7 percent, and the lowest was 11.7 percent, across 13 frontier models in one 2026 benchmark.',
            },
            {
                question: 'On domain-specific project tasks in 2026, what score did the best coding agent, Claude Code, reach?',
                min: 0, max: 100, low: 34.2, high: 34.2, unit: 'percent', claimId: 'vibe_coding-81',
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
                ['Minimal frameworks against convention-heavy ones', 'More failures in less popular or convention-heavy frameworks', '392 backend tasks with OpenAI o1, 2025, and eight frameworks, 2026'],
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
            badge: '392 tasks with o1 2025, eight frameworks 2026',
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
        alt: 'Extending a stable reference codebase is easier for a model than building the same application from zero, in a 2026 benchmark, ViBench, whose models include Claude Opus 4.6 and GPT-5.2. Errors compound when a model extends code that it generated itself: seven of nine models degraded in the Vibe-on-Vibe setting, with complete failure rates rising sharply, in the same 2026 study.Implementing a feature in an existing repository from a pure natural-language request is hard: the best agent and model pairing succeeded on 29.94 percent of tasks, in a 2025 benchmark with four leading models of 2025, not named.',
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
                min: 0, max: 100, low: 29.94, high: 29.94, unit: 'percent', claimId: 'vibe_coding-17',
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
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz785Lessons = [exports.benchmarkScoresDoNotCarryOver, exports.aFrontendOverAnEmptyBackend, exports.extendingCodeVersusBuildingIt];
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
                min: 0, max: 100, low: 32.5, high: 32.5, unit: 'percent', claimId: 'vibe_coding-22',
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
            text: 'Can you trust a generated web app that looks right? A generated web app can look right and still fail in behavior. In 2026 studies, 13 of 14 coding systems scored lower on behavior than on visual match, audited deliveries had unresponsive controls 90.1 percent of the time, and every app in a four-app study held a silent failure. A third 2026 study of 450 scripts from Claude 3.5 Haiku, GPT-4o-mini and Gemini 2.5 Flash found that about 85 percent ran and about 45 percent of those failed silently. The row does not name the models behind the coding systems of the other studies.',
            claimId: 'vibe_coding-100',
            check: { statement: 'In a 2026 study, 13 of 14 coding systems scored lower on behavior than on visual match.', verdict: 'True' },
            badge: 'Coding systems and scripts, 2026, three models named',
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
                min: 0, max: 100, low: 90.1, high: 90.1, unit: 'percent', claimId: 'vibe_coding-100',
                reveal: '90.1 percent of the time, in 2026 studies.',
            },
            {
                question: 'LAMMPS input scripts came from eight LLMs. What share of them passed the parser?',
                min: 0, max: 100, low: 91, high: 91, unit: 'percent', claimId: 'vibe_coding-74',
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
                min: 0, max: 100, low: 75, high: 75, unit: 'percent', claimId: 'vibe_coding-75',
                reveal: '75 percent, in a 2022 text-to-SQL study with Codex candidates.',
            },
            {
                question: 'With interactive step-by-step explanations of a generated query, the accuracy of participants rose from 48 percent to what?',
                min: 0, max: 100, low: 85, high: 85, unit: 'percent', claimId: 'vibe_coding-101',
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
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz787Lessons = [exports.cannotReadCannotCheck, exports.silentFailures, exports.checkingWithoutReadingTheCode];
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
            text: 'So where does the research stand on the step to production? The evidence for vibe coding is strongest for prototypes and user-interface work, and weakest for production, data-intensive and safety-critical use. For those uses, evidence on maintainability remains limited. A multivocal review of 28 peer-reviewed and 19 grey sources to October 2025 and a 2026 mixed-methods study of 124 users found this. The row describes where evidence exists, not a measured failure rate, and it grades no model.',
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
                text: 'A multivocal review to October 2025 and a 2026 mixed-methods study of 124 users found the evidence for vibe coding strongest for prototypes and user-interface work, and weakest for production use. The row grades no model.',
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
                min: 0, max: 100, low: 71.47, high: 71.47, unit: 'percent', claimId: 'vibe_coding-35',
                reveal: '71.47 percent, in one 2025 study with GPT-4o on a function-as-a-service platform.',
            },
            {
                question: 'For the same prompts, for what share did humans build and deploy working code?',
                min: 0, max: 100, low: 88.99, high: 88.99, unit: 'percent', claimId: 'vibe_coding-35',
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
        alt: 'Domain experts with little or no coding experience built working single-purpose tools quickly, an omics analysis platform in under 10 minutes and four prompts and a clinical inventory app meeting all eight requirements in about 13 hours, in 2026 self-evaluated case reports, one with Claude Code on Claude Sonnet 4.6. Non-technical users build high-fidelity throw-away prototypes, but deployment and long-term maintenance stay dependent on technical expertise, in 2025 and 2026 studies with no model named. Novices in an AI full-site generator, Wix ADI in 2025 with no model named, finished onboarding, then task completion fell to 67 and then 33 percent. Builders who let the AI write freely, in Cursor on Claude 3.5 Sonnet in 2026, produced working code, but 77 percent failed a maintenance task during an AI blackout, against 39 percent with an explanation gate.',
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
                min: 0, max: 100, low: 33, high: 33, unit: 'percent', claimId: 'vibe_coding-67',
                reveal: '33 percent, for twelve novices with Wix ADI in 2025.',
            },
            {
                question: 'Builders who let the AI write freely took a maintenance task during an AI blackout. What share of them failed it?',
                min: 0, max: 100, low: 77, high: 77, unit: 'percent', claimId: 'vibe_coding-50',
                reveal: '77 percent, in a 2026 experiment with 78 AI-native learners in Cursor on Claude 3.5 Sonnet.',
            },
            {
                question: 'Builders who worked with an explanation gate took the same task. What share of them failed it?',
                min: 0, max: 100, low: 39, high: 39, unit: 'percent', claimId: 'vibe_coding-50',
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
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz790Lessons = [exports.whereTheEvidenceStops, exports.theProductionReadinessCliff, exports.nonCodersPastThePrototype];
