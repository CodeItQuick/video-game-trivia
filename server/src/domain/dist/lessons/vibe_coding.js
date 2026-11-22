"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz785Lessons = exports.extendingCodeVersusBuildingIt = exports.aFrontendOverAnEmptyBackend = exports.benchmarkScoresDoNotCarryOver = exports.quiz783Lessons = exports.sayingWhatYouWant = exports.programmingKnowledgeStillCounts = exports.whoVibeCodes = void 0;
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
