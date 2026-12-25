// Three long questions and their short forms. QUIZ-1339.
//
// Each pair has the same objective, and the key says the same thing. The long form is from the Vibe
// Coding bank, word for word: senior.ts#16, senior.ts#66 and mid.ts#51 on 2026-12-25. Do not copy a
// long form. question-friction.test.mjs expects a warning on each long form and none on a short form.

const dependencyObjective = 'Diagnose a missing package as a transitive dependency that a new version dropped.';
const samplingObjective = 'Predict that a larger random sample keeps the bias of the group that it is drawn from.';
const buildObjective = 'Say which faults a successful build cannot show.';

export const shortPairs = [
    // Pair 1. The short form uses the developer terms, and leaves out the cake shop and the log that repeats itself.
    {
        format: 'scenario',
        setup: 'An AI agent wrote a cake-order app. Since the first day, its package list has one line: chart-kit, with no version. The builder ran the install command in March, and a colleague ran it in July with the same files. Both logs end without an error. March: "added chart-kit 4, added color-kit 2". July: "added chart-kit 5". The app starts on the laptop of the builder. On the laptop of the colleague, it stops with "color-kit is missing".',
        question: 'Why did only the install in March add color-kit?',
        a: 'The list named color-kit in March, and the agent removed the name later',
        b: 'The laptop of the colleague blocked color-kit, and the log left that out',
        c: 'chart-kit 4 brought color-kit along, and chart-kit 5 does not bring it',
        e: 'The laptop of the builder had color-kit already, and the install kept it',
        intent: { learningObjective: dependencyObjective, assessmentType: 'diagnosis' },
    },
    {
        format: 'standard',
        setup: 'Your requirements.txt lists one package, chart-kit, with no version. In March, pip installed chart-kit 4 and color-kit 2. In July, the same file installs only chart-kit 5, and the app fails with "No module named color_kit".',
        question: 'Why did the July install leave out color-kit?',
        a: 'It was already installed, so pip skipped it',
        b: 'It conflicts with chart-kit 5, so pip rejected it',
        c: 'It was a transitive dependency that chart-kit 5 dropped',
        e: 'It is no longer available in the package index',
        intent: {
            learningObjective: dependencyObjective,
            assessmentType: 'diagnosis',
            intendedAudience: 'a mid-level developer',
            requiredKnowledge: ['what a transitive dependency is', 'pip stops with an error when it cannot satisfy a requirement'],
            essentialContext: ['Decisive clue: the file lists only chart-kit, and its version changed from 4 to 5', 'the file is the same in July'],
            misconceptionTested: 'the same requirements file always installs the same packages',
            evidenceClaimIds: [],
            distractors: [
                {
                    optionId: 'a',
                    misconception: 'A package that the install does not list is present already.',
                    whyPlausible: 'pip does skip a package that is installed.',
                    whyIncorrect: 'The app fails because the module is not there.',
                    isInvented: true,
                },
                {
                    optionId: 'b',
                    misconception: 'pip leaves out a package that conflicts with another one, and continues.',
                    whyPlausible: 'Version conflicts are a common cause of a failed install.',
                    whyIncorrect: 'Nothing in the file asks for color-kit, and a conflict stops the install with an error.',
                    isInvented: true,
                },
                {
                    optionId: 'e',
                    misconception: 'pip ignores a package that it cannot find.',
                    whyPlausible: 'Authors do remove packages from an index.',
                    whyIncorrect: 'If chart-kit 5 needed color-kit, the install would stop with an error.',
                    isInvented: true,
                },
            ],
        },
    },
    // Pair 2. "Draws the code chats by lot" becomes "randomly sample", and the hackathon goes.
    {
        format: 'scenario',
        setup: 'Half of the people at a large hackathon are women. They start far fewer code chats with the AI tool than the men do. The organizer wants the next feature of the tool to suit everybody. She draws 200 of the code chats by lot, and each chat gives one vote for a feature. Only a small share of the votes comes from women. A colleague says: "Draw 2,000 of the code chats by lot. Then the votes are fair."',
        question: 'What do you predict for the share of votes from women in the 2,000 code chats?',
        a: 'It moves close to half, because a larger draw evens out bad luck',
        b: 'It drops close to zero, because each added chat favors the men',
        c: 'It stays far below half, because women start fewer of these chats',
        e: 'It moves up or down widely, because the lot picks the chats',
        intent: { learningObjective: samplingObjective, assessmentType: 'prediction' },
    },
    {
        format: 'standard',
        setup: 'Half of your users are women, but they start far fewer support chats than men. To choose the next feature, you randomly sample 200 chats and count one vote per chat. A colleague wants to sample 2,000 instead.',
        question: 'What happens to the share of votes from women?',
        a: 'It approaches half, because a larger sample removes bias',
        b: 'It approaches zero, because each extra chat favors men',
        c: 'It stays low, because the chats themselves overrepresent men',
        e: 'It swings widely, because the sample is random',
        intent: {
            learningObjective: samplingObjective,
            assessmentType: 'prediction',
            intendedAudience: 'a mid-level developer',
            requiredKnowledge: ['the difference between random error and bias in a sample'],
            essentialContext: ['Decisive clue: women start far fewer chats, and the sample is drawn from the chats'],
            misconceptionTested: 'a larger sample is a fair sample',
            evidenceClaimIds: [],
            distractors: [
                {
                    optionId: 'a',
                    misconception: 'A larger sample corrects a bias.',
                    whyPlausible: 'A larger sample does reduce random error.',
                    whyIncorrect: 'The sample comes from the chats, and women are half of the users and not half of the chats.',
                    isInvented: true,
                },
                {
                    optionId: 'b',
                    misconception: 'A bias grows with each added item.',
                    whyPlausible: 'Most of the added chats do come from men.',
                    whyIncorrect: 'The added chats have the same mix as the first 200.',
                    isInvented: true,
                },
                {
                    optionId: 'e',
                    misconception: 'A random sample gives an unpredictable share.',
                    whyPlausible: 'A small random sample does vary.',
                    whyIncorrect: 'With 2,000 chats, the share is closer to the share in all chats.',
                    isInvented: true,
                },
            ],
        },
    },
    // Pair 3. The study moves to the explanation.
    {
        format: 'scenario',
        setup: 'An AI model wrote five versions of your hiking app, and all five build without an error. A teammate says that five good builds replace a test on a phone. In a 2026 test of eight models on the same phone system, nearly all of the apps built, and about half completed their task.',
        question: 'Why are five good builds weak proof that a hiker can save a route?',
        a: 'They ran on one computer, and a clean computer can stop the build',
        b: 'They came from one model, and a second model can find more errors',
        c: 'They ended before the app ran, and a route can still get lost',
        e: 'They are only five, and a longer series can show a failed build',
        intent: { learningObjective: buildObjective, assessmentType: 'conceptual-understanding' },
    },
    {
        format: 'standard',
        setup: 'An AI agent generated five versions of your mobile app, and all five compile. A teammate says five green builds are enough proof that saving a route works, so you can skip device testing.',
        question: 'Why are the green builds weak evidence here?',
        a: 'They ran on one machine, and another one can fail',
        b: 'They came from one model, which can repeat its mistakes',
        c: 'They never ran the app, so runtime bugs stay hidden',
        e: 'They are only five, and the next build can fail',
        explanation: 'A build shows that the code compiles, and not that it does the right thing. Nobody ran the save, so a lost route is still possible. In a 2026 benchmark of eight models, 95 to 100 percent of the generated apps built, and 48 to 58 percent completed their task. Another machine, another model or more builds test the build again, and not the save. Before you skip a test, name the behavior that the other check exercised.',
        intent: {
            learningObjective: buildObjective,
            assessmentType: 'conceptual-understanding',
            intendedAudience: 'a mid-level developer',
            requiredKnowledge: ['the difference between a compile error and a runtime bug'],
            essentialContext: ['Decisive clue: the five versions compile, and nobody ran the save'],
            misconceptionTested: 'code that builds also works',
            evidenceClaimIds: ['vibe_coding-98'],
            distractors: [
                {
                    optionId: 'a',
                    misconception: 'The gap is a build that fails on another machine.',
                    whyPlausible: 'A clean machine does find missing packages.',
                    whyIncorrect: 'A build on another machine also saves no route.',
                    isInvented: true,
                },
                {
                    optionId: 'b',
                    misconception: 'The risk is that one model wrote all versions.',
                    whyPlausible: 'One model can make the same mistake in each version.',
                    whyIncorrect: 'Code of another model that only compiles shows as little about the save.',
                    isInvented: true,
                },
                {
                    optionId: 'e',
                    misconception: 'More green builds are proof.',
                    whyPlausible: 'More repetitions do help against a random failure.',
                    whyIncorrect: 'A hundred green builds still do not run the save.',
                    isInvented: true,
                },
            ],
        },
    },
];
