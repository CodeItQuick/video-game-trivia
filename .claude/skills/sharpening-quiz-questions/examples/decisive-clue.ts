// The worked examples of references/drafting-a-puzzle.md. QUIZ-1326.
//
// Each one is a complete question. A sound reader finds the key from its setup, and the
// first entry of `essentialContext` names the clue that decides it. The order is: a
// prediction, a diagnosis, a release decision with its pair, and a series of three that
// gets harder. The test file natural-wording.test.mjs runs the gates on this file.
//
// An example has no explanation, to stay short. A new question in a bank needs one (rule QQ031).

export const decisiveClueExamples = [
    // A prediction.
    {
        format: 'standard',
        setup: 'Your shop page shows prices from a copy. The page made that copy at 9:00, and it makes a new one every ten minutes. At 9:02 you change a price. Customers open the page at 9:03, 9:11 and 9:14.',
        question: 'Who is the first customer to see the new price?',
        a: 'The customer at 9:03',
        b: 'The customer at 9:14',
        c: 'The customer at 9:11',
        e: 'None of them, until you restart the shop',
        intent: {
            learningObjective: 'Predict when a change becomes visible on a page that reads a copy.',
            assessmentType: 'prediction',
            intendedAudience: 'a junior developer',
            requiredKnowledge: ['a page can show stored data'],
            essentialContext: ['Decisive clue: the page makes a new copy at 9:10', 'the price changes at 9:02'],
            misconceptionTested: 'a saved change is visible at once',
            evidenceClaimIds: [],
            distractors: [
                {
                    optionId: 'a',
                    misconception: 'A saved change is visible to the next visitor.',
                    whyPlausible: 'Many pages do read the newest data on each visit.',
                    whyIncorrect: 'At 9:03 the page still shows the copy of 9:00.',
                    isInvented: true,
                },
                {
                    optionId: 'b',
                    misconception: 'The ten minutes start when the price changes.',
                    whyPlausible: 'Ten minutes is the only waiting time in the story.',
                    whyIncorrect: 'The page makes copies at fixed times, so the new one comes at 9:10 and not at 9:12.',
                    isInvented: true,
                },
                {
                    optionId: 'e',
                    misconception: 'Old data stays until a person removes it.',
                    whyPlausible: 'A restart does often clear old data.',
                    whyIncorrect: 'The page replaces the copy every ten minutes without help.',
                    isInvented: true,
                },
            ],
        },
    },
    // A diagnosis.
    {
        format: 'standard',
        setup: 'You built an expense app with an AI tool. You add an expense on your laptop, and it is still there after you restart the laptop. On your phone, with the same login, the list stays empty.',
        question: 'Where does the app most likely keep your expenses?',
        a: 'In the memory of the open page',
        b: 'In your account on the server',
        c: 'In the storage of the laptop browser',
        e: 'In the login that both devices share',
        intent: {
            learningObjective: 'Diagnose data that one device keeps and another device never gets.',
            assessmentType: 'diagnosis',
            intendedAudience: 'a junior developer',
            requiredKnowledge: ['a page loses its memory when it closes'],
            essentialContext: ['Decisive clue: the expense survives a restart, and the phone never gets it', 'the login is the same on both devices'],
            misconceptionTested: 'data that survives a restart is safe on a server',
            evidenceClaimIds: [],
            distractors: [
                {
                    optionId: 'a',
                    misconception: 'A page that shows data holds it in its memory.',
                    whyPlausible: 'A new entry does appear in the open page first.',
                    whyIncorrect: 'The restart closed the page, and the expense is still there.',
                    isInvented: true,
                },
                {
                    optionId: 'b',
                    misconception: 'Data that survives a restart is on the server.',
                    whyPlausible: 'Server data does survive a restart too.',
                    whyIncorrect: 'The phone uses the same account, and its list is empty.',
                    isInvented: true,
                },
                {
                    optionId: 'e',
                    misconception: 'A login carries the data of the user.',
                    whyPlausible: 'A login does connect a person to an account on each device.',
                    whyIncorrect: 'Both devices have the login, and only one has the expense.',
                    isInvented: true,
                },
            ],
        },
    },
    // A release decision, and its pair. One fact differs: what the old version can open.
    // The four answers stay the same, and the correct one changes.
    {
        format: 'standard',
        setup: 'A new version of your booking app stores each booking in a new way. You tested it with ten invented bookings. If you switch back, the old version can open each new booking. The clinics want it this week, but a lost booking is worse than a delay.',
        question: 'Which release plan do you choose?',
        a: 'Release it to all clinics tonight, and check tomorrow',
        b: 'Release it to all clinics now, and fix what they report',
        c: 'Release it to one clinic, and switch back after a problem',
        e: 'Test a copy of the real bookings, and release it next week',
        intent: {
            learningObjective: 'Choose a release plan by what a switch back to the old version costs.',
            assessmentType: 'practical-application',
            intendedAudience: 'a mid-level developer',
            requiredKnowledge: ['a release brings a new version to the users'],
            essentialContext: ['Decisive clue: the old version can open each new booking', 'the clinics want it this week', 'a lost booking is worse than a delay'],
            misconceptionTested: 'a test with invented data is enough for each clinic',
            evidenceClaimIds: [],
            distractors: [
                {
                    optionId: 'a',
                    misconception: 'A quiet hour makes a full release safe.',
                    whyPlausible: 'Fewer people do use the app at night.',
                    whyIncorrect: 'A fault then reaches the bookings of all clinics before anybody looks.',
                    isInvented: true,
                },
                {
                    optionId: 'b',
                    misconception: 'Users find the faults, and a fast fix is enough.',
                    whyPlausible: 'Users do report many faults.',
                    whyIncorrect: 'All clinics carry the risk, and one clinic is enough to learn the same thing.',
                    isInvented: true,
                },
                {
                    optionId: 'e',
                    misconception: 'More tests are always better than a careful release.',
                    whyPlausible: 'A copy of the real bookings does show more than ten invented ones.',
                    whyIncorrect: 'The clinics want it this week, and a switch back loses no booking.',
                    isInvented: true,
                },
            ],
        },
    },
    {
        format: 'standard',
        setup: 'A new version of your booking app stores each booking in a new way. You tested it with ten invented bookings. If you switch back, the old version cannot open the new bookings. The clinics want it this week, but a lost booking is worse than a delay.',
        question: 'Which release plan do you choose?',
        a: 'Release it to all clinics tonight, and check tomorrow',
        b: 'Release it to all clinics now, and fix what they report',
        c: 'Test a copy of the real bookings, and release it next week',
        e: 'Release it to one clinic, and switch back after a problem',
        intent: {
            learningObjective: 'Choose a release plan by what a switch back to the old version costs.',
            assessmentType: 'practical-application',
            intendedAudience: 'a mid-level developer',
            requiredKnowledge: ['a release brings a new version to the users'],
            essentialContext: ['Decisive clue: the old version cannot open the new bookings', 'a lost booking is worse than a delay'],
            misconceptionTested: 'a small release is always safe, because the team can switch back',
            evidenceClaimIds: [],
            distractors: [
                {
                    optionId: 'a',
                    misconception: 'A quiet hour makes a full release safe.',
                    whyPlausible: 'Fewer people do use the app at night.',
                    whyIncorrect: 'A fault reaches the bookings of all clinics, and a switch back loses the new ones.',
                    isInvented: true,
                },
                {
                    optionId: 'b',
                    misconception: 'Users find the faults, and a fast fix is enough.',
                    whyPlausible: 'Users do report many faults.',
                    whyIncorrect: 'A report comes after the fault, and a lost booking is worse than a delay.',
                    isInvented: true,
                },
                {
                    optionId: 'e',
                    misconception: 'A release to a small group can always be undone.',
                    whyPlausible: 'A small group does limit the damage in most releases.',
                    whyIncorrect: 'After a switch back, that clinic loses each booking that it made in the new version.',
                    isInvented: true,
                },
            ],
        },
    },
    // A series with one objective. Each step adds a constraint, and no step adds an obscure fact.
    // Step 1: one constraint. The untested part decides.
    {
        format: 'standard',
        setup: 'Your app is ready to email 5,000 customers about a sale. You read the text, and you opened the email on a laptop and a phone. A new query, which nobody checked, picked the customers.',
        question: 'What do you check before you send it?',
        a: 'The spelling of the text',
        b: 'The layout on a tablet',
        c: 'The names on the list',
        e: 'The speed of the mail server',
        intent: {
            learningObjective: 'Choose the check that fits the harm of a mistake, the time and what is still unknown.',
            assessmentType: 'practical-application',
            intendedAudience: 'a junior developer',
            requiredKnowledge: ['what a list of customers is'],
            essentialContext: ['Decisive clue: nobody checked the query that picked the customers'],
            misconceptionTested: 'the part that people see is the part to check',
            evidenceClaimIds: [],
            distractors: [
                {
                    optionId: 'a',
                    misconception: 'The text is the main risk of an email.',
                    whyPlausible: 'A spelling mistake in 5,000 emails is embarrassing.',
                    whyIncorrect: 'You read the text already.',
                    isInvented: true,
                },
                {
                    optionId: 'b',
                    misconception: 'Each screen size needs a check first.',
                    whyPlausible: 'A layout does break on some screens.',
                    whyIncorrect: 'You saw two sizes already, and a wrong receiver is a larger mistake.',
                    isInvented: true,
                },
                {
                    optionId: 'e',
                    misconception: 'A large number of emails makes speed the main risk.',
                    whyPlausible: 'A slow server does delay a large send.',
                    whyIncorrect: 'The setup gives no time limit, and a late email still reaches the correct person.',
                    isInvented: true,
                },
            ],
        },
    },
    // Step 2: a trade-off. The time and the check cannot both be complete.
    {
        format: 'standard',
        setup: 'It is 6 pm, and the sale in your email ends at midnight. A new query picked the 5,000 customers. A check of 100 names takes ten minutes, and a full check takes a day. A wrong receiver gets only an advertisement.',
        question: 'Which plan do you choose?',
        a: 'Check each name, and send it tomorrow',
        b: 'Send it now, and check the names tomorrow',
        c: 'Check 100 names, and send it tonight',
        e: 'Cancel the email, and write a better query',
        intent: {
            learningObjective: 'Choose the check that fits the harm of a mistake, the time and what is still unknown.',
            assessmentType: 'practical-application',
            intendedAudience: 'a mid-level developer',
            requiredKnowledge: ['what a list of customers is'],
            essentialContext: ['Decisive clue: a check of 100 names takes ten minutes', 'the sale ends at midnight', 'a wrong receiver gets only an advertisement'],
            misconceptionTested: 'a check that is not complete is worth nothing',
            evidenceClaimIds: [],
            distractors: [
                {
                    optionId: 'a',
                    misconception: 'Only a full check is a real check.',
                    whyPlausible: 'A full check does find more mistakes.',
                    whyIncorrect: 'The sale is over tomorrow, and a wrong receiver suffers little harm.',
                    isInvented: true,
                },
                {
                    optionId: 'b',
                    misconception: 'A small harm makes each check unnecessary.',
                    whyPlausible: 'A wrong advertisement does little harm.',
                    whyIncorrect: 'Ten minutes can show a query that is wrong for most customers, and there is time.',
                    isInvented: true,
                },
                {
                    optionId: 'e',
                    misconception: 'A doubtful query must be replaced first.',
                    whyPlausible: 'A better query does remove the cause of a mistake.',
                    whyIncorrect: 'Nothing shows that the query is wrong, and the sale passes without an email.',
                    isInvented: true,
                },
            ],
        },
    },
    // Step 3: constraints that interact. The private data changes which mistake the quick check can accept.
    {
        format: 'scenario',
        setup: 'It is 6 pm, and the sale in your email ends at midnight. A new query matched 5,000 customers to their home addresses, which the email shows. A check of 100 customers takes ten minutes, and a full check takes a day. A second version of the email shows no address.',
        question: 'Which plan do you choose for the sale?',
        a: 'Check 100 customers, and send the version with addresses tonight',
        b: 'Check each customer, and send the version with addresses tomorrow',
        c: 'Check 100 customers, and send the version without addresses tonight',
        e: 'Skip the check, and send the version without addresses tonight',
        intent: {
            learningObjective: 'Choose the check that fits the harm of a mistake, the time and what is still unknown.',
            assessmentType: 'practical-application',
            intendedAudience: 'a senior developer',
            requiredKnowledge: ['what a list of customers is', 'a home address is private'],
            essentialContext: ['Decisive clue: a check of 100 of 5,000 customers can miss a wrong address', 'the email with addresses shows private data', 'a version with no address exists', 'the sale ends at midnight'],
            misconceptionTested: 'a check that was good enough for an advertisement is good enough for private data',
            evidenceClaimIds: [],
            distractors: [
                {
                    optionId: 'a',
                    misconception: 'A sample that finds no mistake makes the whole list safe.',
                    whyPlausible: 'The same check does fit an email with no private data.',
                    whyIncorrect: 'It leaves 4,900 customers unchecked, and one wrong match shows a home address to a stranger.',
                    isInvented: true,
                },
                {
                    optionId: 'b',
                    misconception: 'The safest check is always the best plan.',
                    whyPlausible: 'A full check does protect the addresses.',
                    whyIncorrect: 'The sale is over tomorrow, and the second version protects the addresses tonight.',
                    isInvented: true,
                },
                {
                    optionId: 'e',
                    misconception: 'With no private data, no check is necessary.',
                    whyPlausible: 'The largest harm does disappear with the addresses.',
                    whyIncorrect: 'The query can still pick the wrong customers, and the check takes ten minutes.',
                    isInvented: true,
                },
            ],
        },
    },
];
