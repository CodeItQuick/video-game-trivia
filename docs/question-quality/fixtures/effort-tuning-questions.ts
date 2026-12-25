// 16 examples of long, shallow and unnatural questions, and of good ones. A rule or a brief can be tuned on them. QUIZ-1341.
//
// Each entry is a copy of a bank question, so a bank edit does not change it. The one entry with
// `invented` is in no bank. The expected results were written before a rule or a reviewer read the
// entries, and the user confirmed them on 2026-12-25.
// docs/question-quality/regression-set.md says how the group was made and used.
const effortTuningQuestions = [
    {
        "source": "domain/src/concurrency-questions/systems-engineer.ts#33",
        "kind": "statistics",
        "verdict": "reword",
        "acceptedByUser": true,
        "defects": [
            {
                "text": "The 76 deadlocks, the 46 fixes and the two public vulnerabilities change no step of the reasoning. The interrupt handler, the spinlock and the local user are enough for the answer.",
                "category": "brevity",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "format": "standard",
        "setup": "In your Linux driver, an interrupt handler can wait for a spinlock that the interrupted code on the same processor holds. Any local user can trigger this. A tool found 76 unknown kernel deadlocks of this type. Developers fixed 46, and two got an ID as public vulnerabilities. The security team asks about the impact.",
        "question": "Which impact do you report for your driver?",
        "a": "No security impact, because the bug does not expose any data",
        "b": "Memory corruption, because two pieces of code use one lock",
        "c": "Denial of service, because a user can make the processor hang",
        "e": "Higher privileges, because a user can run code in the kernel",
        "mmr": 300,
        "tags": [
            "Locks & Deadlock",
            "Interrupt Deadlocks"
        ],
        "explanation": "The handler waits for the lock, and the interrupted code cannot continue to release it. The processor hangs. Any local user can cause this, so the bug is a denial of service. That no data leaks is true, but availability is a part of security too. A tool found 76 unknown deadlocks of this type in the Linux kernel. Developers confirmed 53 and fixed 46, and two received CVE IDs. In a second study, 16 of 203 confirmed lock misuses in C systems code received CVE IDs. So most such bugs received no ID, and the impact on your driver is our conclusion from who can trigger it. When you find a deadlock, ask who can cause it."
    },
    {
        "source": "domain/src/vibe-coding-questions/staff.ts#27",
        "kind": "verbose",
        "verdict": "reword",
        "acceptedByUser": true,
        "defects": [
            {
                "text": "The text has 160 words. The sentence about the interviews with product teams, and the detail \"one each day, with invented data\", change no step of the reasoning. The player reads a story about a repair shop to reach one idea: do not promise a date for work that nobody tried.",
                "category": "brevity",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "format": "scenario",
        "setup": "An AI tool built eight screens of an app for a repair shop, one each day, with invented data. Four similar screens are left. Links to the parts supplier and to the bank are also left, and so is the release on the servers of the shop. Nobody has tried these three. In interviews, product teams named such links and releases as the main obstacle after a first version. Tomorrow, the shop starts to plan with your dates. It accepts a separate date for each part, and you pay for each late part.",
        "question": "Which promise do you make to the repair shop tomorrow?",
        "a": "One date for the whole app, at the pace of the first eight screens",
        "b": "One date for the whole app, at half the pace of these screens",
        "c": "A date for the screens now, and later dates after a trial of the rest",
        "e": "A date for the whole app, after a trial of the links and the release",
        "mmr": 400,
        "tags": [
            "Prototype to Production",
            "Delivery Dates"
        ],
        "explanation": "The speed of one kind of work says little about another kind that nobody has tried. You know how long a similar screen takes, so you can promise the four screens tomorrow. The links and the release depend on systems that the first eight screens never touched, so a trial of each one comes before its date. The full pace treats the links as more screens. Half the pace looks careful, but it still comes from the screens, so it is a guess with a fee behind it. One date after the trials leaves the shop with nothing tomorrow, although you know how long the screens take. The finding comes from interviews with 22 members of product teams in 2025 and from a 2026 study with 85 surveyed users. Connections to other systems and the release were the main bottleneck after the first version. Next time, list the systems that the demo replaced with invented data, and give each one its own trial and its own date."
    },
    {
        "source": "domain/src/dev-questions/staff-developer.ts#38",
        "kind": "implausible",
        "verdict": "reword",
        "acceptedByUser": true,
        "defects": [
            {
                "text": "\"Let the newest intern decide the entire roadmap for the year\" and \"Create rigid multi-year plans and never deviate from them\" are absurd or extreme. Nobody at work chooses them, so the player removes them with no knowledge.",
                "category": "distractor-quality",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "setup": "Leadership wants a two-year technical roadmap and the market shifted twice last year.",
        "question": "How should technical roadmaps be created?",
        "a": "Create rigid multi-year plans and never deviate from them",
        "b": "Plan one quarter ahead and no further",
        "c": "Connect technical initiatives to business outcomes with flexibility",
        "e": "Let the newest intern decide the entire roadmap for the year",
        "mmr": 365,
        "tags": [
            "Organization Strategy & Planning",
            "Communications & Stakeholder Management"
        ],
        "explanation": "A roadmap tied to outcomes survives a change of plan, because the destination holds while the route is revised; one tied to specific projects becomes wrong the moment priorities move. Rigid multi-year plans and planning one quarter ahead and no further are the two failures either side: false certainty, and no direction beyond the next few months."
    },
    {
        "source": "domain/src/databases-questions/application-developer.ts#2",
        "kind": "ambiguous",
        "verdict": "reword",
        "acceptedByUser": true,
        "defects": [
            {
                "text": "\"After an incident\" and \"Never at all\" are both defensible, because many teams never add the constraint. The text gives no fact that decides between the two.",
                "category": "one-defensible-answer",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "setup": "Your web app checks in code that an order always has a customer, and the schema declares no foreign key.",
        "question": "When do such missing constraints usually get added?",
        "a": "At design time",
        "b": "During code review",
        "c": "After an incident",
        "e": "Never at all",
        "mmr": 100,
        "tags": [
            "Schema Design & Constraints",
            "Foreign Keys"
        ],
        "explanation": "Studies of deployed web applications found every one of them missing integrity constraints the data needed, and many were added later as afterthoughts, after an incident such as a crashed order page or corrupted inventory. A tool that infers constraints from application code found 210 missing ones across eight applications, and developers confirmed most of the ones reported."
    },
    {
        "source": "domain/src/vibe-coding-questions/senior.ts#16",
        "kind": "unnatural",
        "knownPhrase": "The laptop of the builder",
        "verdict": "reword",
        "acceptedByUser": true,
        "defects": [
            {
                "text": "\"The laptop of the builder\", \"the laptop of the colleague\" and \"brought color-kit along\" are not the words of a developer. A developer says \"the developer's laptop\" and \"a transitive dependency\". The reader must translate the text back.",
                "category": "comprehension",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "format": "scenario",
        "setup": "An AI agent wrote a cake-order app. Since the first day, its package list has one line: chart-kit, with no version. The builder ran the install command in March, and a colleague ran it in July with the same files. Both logs end without an error. March: \"added chart-kit 4, added color-kit 2\". July: \"added chart-kit 5\". The app starts on the laptop of the builder. On the laptop of the colleague, it stops with \"color-kit is missing\".",
        "question": "Why did only the install in March add color-kit?",
        "a": "The list named color-kit in March, and the agent removed the name later",
        "b": "The laptop of the colleague blocked color-kit, and the log left that out",
        "c": "chart-kit 4 brought color-kit along, and chart-kit 5 does not bring it",
        "e": "The laptop of the builder had color-kit already, and the install kept it",
        "mmr": 300,
        "tags": [
            "Whole-App Generation",
            "Borrowed Package"
        ],
        "explanation": "A package can bring other packages with it, and a new version can stop doing that. The list names only chart-kit, so color-kit came along with chart-kit 4 in March. In July, the same line gave chart-kit 5, and color-kit did not come. The list has had one line since the first day, so nobody removed a name from it. A blocked package normally causes an install error, and the July log has none. The March log says \"added\", so color-kit was not on the laptop before. The builder never sees the fault, because her laptop still has the packages of March. Next time, list each package that the app uses, fix the versions, and install from the files alone on an empty machine."
    },
    {
        "source": "domain/src/vibe-coding-questions/staff.ts#91",
        "kind": "disguised",
        "verdict": "reword",
        "acceptedByUser": true,
        "defects": [
            {
                "text": "The text describes a three-month average in 80 words of prose. The player rebuilds the calculation and counts months. The answer needs careful reading and no software knowledge, and the question is in the staff file.",
                "category": "comprehension",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "format": "scenario",
        "setup": "An AI built a page with a smooth chart of the monthly visits to a city archive. You ask for its steps. First, the code puts a guess into each month with no count. Then each point of the chart becomes the average of three months: the month before, the month itself and the month after. The door counter was broken in May, June and July, and it worked in all other months. The page does not mention a guess.",
        "question": "Which points of the archive chart contain a guess?",
        "a": "The points from May to July",
        "b": "The points from May to August",
        "c": "The points from April to August",
        "e": "The points from January to December",
        "mmr": 400,
        "tags": [
            "Checking Unread Code",
            "Smoothed Values"
        ],
        "explanation": "A guess in an early step travels into each later result that uses it. The code guesses the values for May, June and July. The point for April is an average that includes May, and the point for August includes July. So the guesses reach the points from April to August, although the counter worked in April and in August. If you mark only the months with the broken counter, you miss both neighbors. If you add only August, you forget that each average also looks one month ahead. The other months, such as March and September, use only real counts. Next time, ask the page for the values before and after each step. Follow a guess through all of them, and then mark the safe months."
    },
    {
        "source": "domain/src/vibe-coding-questions/mid.ts#14",
        "kind": "verbose",
        "verdict": "reword",
        "acceptedByUser": true,
        "defects": [
            {
                "text": "The text has 148 words. The wool trade, the count of 30 cards and the purchase of tomorrow only decorate one idea: correct the output of a step before the next step uses it. The same decision fits in half the words.",
                "category": "brevity",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "format": "scenario",
        "setup": "You build an app for a wool dyer in three parts. The first part reads a photo of a handwritten recipe card and shows the amounts. It reads a 1 as a 7 on three of 30 cards, and two better prompts did not change that. The second part multiplies the amounts for an order, and the third prints a shopping list. The dyer has her cards beside her, and she buys the dye tomorrow.",
        "question": "What do you request next, so that the shopping list of tomorrow has the correct amounts?",
        "a": "The second part, with a test of its multiplication on amounts that you type",
        "b": "A third prompt for the first part, with examples of a 1 and a 7",
        "c": "A step after the first part, where the dyer corrects the amounts it read",
        "e": "The other two parts, with a warning beside each large amount on the list",
        "mmr": 200,
        "tags": [
            "Builders & Skills",
            "Correct First Step"
        ],
        "explanation": "A mistake in one step passes into each later step that uses its result. The first part still makes a known mistake, and the two later parts use its amounts. The dyer has the card, so she can see a wrong 7 beside the photo result and correct it in a moment. After that step, the second part starts with correct amounts. A test of the multiplication with typed amounts is useful later, but it does not touch the wrong amounts from a photo. A third prompt can help, but two better prompts changed nothing, and the dyer buys tomorrow. A warning beside large amounts misses a wrong 7 in a small amount, and it also marks amounts that are correct. Next time, make the result of each part visible, and correct it there before another part uses it."
    },
    {
        "source": "domain/src/concurrency-questions/concurrent-developer.ts#89",
        "kind": "concise",
        "verdict": "good",
        "acceptedByUser": true,
        "reason": "40 words. The player must know that a failed compare-and-swap still takes the cache line, and that the traffic between the cores slows the others. A lock is a real wrong belief.",
        "defects": [],
        "setup": "Many Java threads retry compare-and-swap on one hot AtomicReference, and most of their attempts fail.",
        "question": "Why do the failed attempts slow the successful ones?",
        "a": "They hold a lock",
        "b": "They flush the disk",
        "c": "They congest the interconnect",
        "e": "They pause the collector",
        "mmr": 200,
        "tags": [
            "Memory Model & Lock-Free",
            "CAS Interconnect Traffic"
        ],
        "explanation": "On a contended hot spot, failed compare-and-swap attempts congest the interconnect between cores and slow the successful attempts. A light software back-off layer greatly improved throughput under medium and high contention."
    },
    {
        "source": "domain/src/dev-questions/mid-level-developer.ts#23",
        "kind": "term",
        "verdict": "good",
        "acceptedByUser": true,
        "reason": "\"Optimistic\" and \"pessimistic locking\" are the established names, and the question tests the difference. Only the key has a semicolon, which shows it (QQ007). QUIZ-1353 corrects this.",
        "terms": [
            "optimistic locking",
            "pessimistic locking"
        ],
        "defects": [],
        "setup": "Two users edit the same record and you must decide how the conflict is handled.",
        "question": "What is the difference between optimistic and pessimistic locking?",
        "a": "Optimistic locking uses row locks while pessimistic uses table locks",
        "b": "Pessimistic locking detects conflicts after the transaction commits",
        "c": "Optimistic detects conflict at commit; pessimistic prevents it by locking",
        "e": "Pessimistic locking applies to databases and never to in-memory state",
        "mmr": 175,
        "tags": [
            "Database & Data Persistence",
            "Concurrency & Async Programming"
        ],
        "explanation": "Optimistic locking takes no lock while the user edits: it reads a version, and refuses the write if the version moved underneath it. That is why it needs a retry path and why it wins when conflicts are rare. Pessimistic locking takes its lock before the change, so the second user waits and there is no conflict left to detect after the commit."
    },
    {
        "source": "domain/src/llm-evaluation-questions/senior.ts#58",
        "kind": "long",
        "verdict": "good",
        "acceptedByUser": true,
        "reason": "The choice of a control for two mixed causes. It needs knowledge of evaluation, and one answer is correct.",
        "lengthReason": "105 words. The two scores, the training cutoff and the unknown difficulty are the two possible causes of the gap. Without the sentence about difficulty, a second recent benchmark is defensible.",
        "defects": [],
        "format": "standard",
        "setup": "A model scores 91 percent on an old public benchmark. It scores 66 percent on a new benchmark, which uses only text published after the training cutoff of the model. Such benchmarks show little memorization. Nobody compared the difficulty of the two benchmarks. A colleague says that memorization of the old questions explains the whole gap.",
        "question": "Which additional score of the model tests this claim best?",
        "a": "The score on a second old public benchmark",
        "b": "The score on a second benchmark of recent text",
        "c": "The score on the old questions, rewritten at the same difficulty",
        "e": "The score on the hardest old questions, in their original words",
        "mmr": 300,
        "tags": [
            "Benchmark Contamination",
            "Monthly Refresh"
        ],
        "explanation": "The two benchmarks differ in two ways: the model possibly saw the old questions, and the new questions are possibly harder. Rewritten questions of the same difficulty change only the first of the two. A score near 91 percent on them speaks against the claim, and a score near 66 percent supports it. A second benchmark of recent text repeats the problem, because its difficulty is also unknown. Studies from 2023 and 2024 found little memorization on benchmarks of recent text. A 2024 study rewrote leaked questions at the same difficulty. The inflated accuracy fell by 22.9 percent on one math benchmark and by 19.0 percent on one knowledge benchmark. The studies did not test the model of this case, so the choice of the test is a conclusion from their results. Before you blame memorization for a gap, compare questions of equal difficulty."
    },
    {
        "source": "domain/src/dev-questions/mid-level-developer.ts#96",
        "kind": "concise",
        "verdict": "good",
        "acceptedByUser": true,
        "reason": "66 words. The player must know that a saga commits each step and compensates, and that 2PC holds locks. The wrong answers are real confusions of the two. Only the key has a semicolon, which shows it (QQ007). QUIZ-1353 corrects this.",
        "defects": [],
        "setup": "An order spans three services and must not leave stock reserved when payment fails.",
        "question": "What is the difference between saga pattern and two-phase commit?",
        "a": "A saga holds locks for longer, whereas 2PC releases them immediately",
        "b": "Two-phase commit works across services while sagas work in one process",
        "c": "A saga compensates to undo; 2PC holds locks until all agree",
        "e": "Two-phase commit scales better because no coordinator is involved",
        "mmr": 185,
        "tags": [
            "Distributed Systems & Microservices",
            "Architecture & Design Patterns"
        ],
        "explanation": "A saga commits each step for real and undoes earlier ones with compensating actions when a later step fails, so nothing is held and other users see intermediate states. For the order, a failed payment triggers a step that releases the stock. Two-phase commit keeps everyone locked until all participants agree, which gives atomicity and blocks if the coordinator dies. To say that a saga holds locks for longer states the properties backwards."
    },
    {
        "source": "domain/src/llm-evaluation-questions/mid.ts#42",
        "kind": "statistics",
        "verdict": "reword",
        "acceptedByUser": true,
        "defects": [
            {
                "text": "The 2024 audit, the name of ChatGPT and the 4 percent change no step of the reasoning. The two scores and the wrong labels are enough to choose the questions to check.",
                "category": "brevity",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "format": "standard",
        "setup": "On a commonsense benchmark, your new model scores 83 percent and your old model scores 81 percent. A score is the share of answers that match the labels. A 2024 audit found that label noise, such as wrong labels, moved ChatGPT's estimated performance on such benchmarks by more than 4 percent. Your team can check only some of the labels.",
        "question": "Which questions do you check first to learn if wrong labels caused the lead?",
        "a": "Questions where both models gave the same wrong answer",
        "b": "Questions from a random sample of the full benchmark",
        "c": "Questions where only one of the models was correct",
        "e": "Questions where both models gave the correct answer",
        "mmr": 200,
        "tags": [
            "Benchmark Validity",
            "Label Noise"
        ],
        "explanation": "The lead comes only from the questions where one model matched the label and the other did not. A wrong label on such a question can give a point to the wrong model. When both models gave the same answer, a corrected label changes both scores by the same amount, so the lead stays. A random sample estimates how many labels are wrong, but it spends most of the time on questions that do not affect the lead. The 2024 audit found that label noise moved the estimated commonsense performance of ChatGPT by more than 4 percent. Audits of other benchmarks found that corrected labels also change the gaps between models. These studies support the check of the labels. The choice of questions is our conclusion from how a score is counted. Before you report a small lead, check the labels that produce it."
    },
    {
        "source": "domain/src/vibe-coding-questions/staff.ts#59",
        "kind": "long",
        "verdict": "good",
        "acceptedByUser": true,
        "reason": "A wrong sort key that one data set hides. It needs technical knowledge, and one answer is correct.",
        "lengthReason": "161 words. The two lists of names are the evidence. The player compares both lists to see that the function sorts by first name, so neither list can go.",
        "defects": [],
        "format": "scenario",
        "setup": "A judo club always sorts people by family name. Your request to the AI was: \"Show the members and the coaches on two pages, each sorted by name.\" Both pages call the same sort function, which gets only the list. The Members page shows Adam Archer, Bella Hill, Carl Moss, Dina Young. The club says that this page is right. The Coaches page shows Eva Young, Finn Archer, Gina Moss, Hugo Hill. The club says that this page is wrong.",
        "question": "Why does the club see the right order for the members and the wrong order for the coaches?",
        "a": "The function sorts by family name, and the Coaches page shows its list before the sort",
        "b": "The AI took \"name\" as the family name for members and as the first name for coaches",
        "c": "The function sorts by first name, and for these members both names give one order",
        "e": "The request fits the members, and the coaches need a sort rule of their own",
        "mmr": 400,
        "tags": [
            "Iteration & Repair",
            "Right by Chance"
        ],
        "explanation": "A right result does not prove that the request was right, because a wrong rule can give the right result for some data. The coaches stand in the order Eva, Finn, Gina, Hugo, which is the order of their first names. The same function sorts the members, and their first names and family names happen to give one order. A list that the page shows before the sort has no reason to follow the first names from A to Z. The AI did not choose two meanings, because one function serves both pages and gets only the list. The coaches need no other rule, because the club sorts everybody by family name. The request said only \"name\", and the function follows it. No study is behind this answer. Next time, test a sort with data for which each reading of the request gives another order."
    },
    {
        "source": "domain/src/vibe-coding-questions/senior.ts#66",
        "kind": "unnatural",
        "knownPhrase": "Draw the chats by lot",
        "verdict": "reword",
        "acceptedByUser": true,
        "defects": [
            {
                "text": "\"She draws 200 of the code chats by lot\" is not the way a developer talks. A developer says \"she randomly samples 200 chats\". The reader stops at the phrase, and it occurs in the setup and in an answer.",
                "category": "comprehension",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "format": "scenario",
        "setup": "Half of the people at a large hackathon are women. They start far fewer code chats with the AI tool than the men do. The organizer wants the next feature of the tool to suit everybody. She draws 200 of the code chats by lot, and each chat gives one vote for a feature. Only a small share of the votes comes from women. A colleague says: \"Draw 2,000 of the code chats by lot. Then the votes are fair.\"",
        "question": "What do you predict for the share of votes from women in the 2,000 code chats?",
        "a": "It moves close to half, because a larger draw evens out bad luck",
        "b": "It drops close to zero, because each added chat favors the men",
        "c": "It stays far below half, because women start fewer of these chats",
        "e": "It moves up or down widely, because the lot picks the chats",
        "mmr": 300,
        "tags": [
            "Builders & Skills",
            "Missing Voices"
        ],
        "explanation": "A larger sample from an uneven source copies the uneven source more exactly. The draw is by lot, so it follows the mix of all code chats, and women start far fewer of them. Bad luck in the first draw is not the main problem, so ten times more chats do not bring the share to half. The share does not drop to zero either, because the mix of the chats stays the same. A larger draw also moves less by chance, and not more. A 2025 study of one of the largest hackathons found that women used generative AI less than men for code, prototypes and work with APIs. The gap was minimal or reversed for brainstorming and market research. The study measured reported use, and not votes or finished apps. Next time, ask who is missing from a chat log before it chooses the next feature, and ask those people directly."
    },
    {
        "source": "invented/transitive-dependency",
        "kind": "term",
        "invented": true,
        "knownPhrase": "A transitive dependency",
        "verdict": "good",
        "acceptedByUser": true,
        "reason": "\"Transitive dependency\" and \"lockfile\" are the established names. The two bank questions with the term ask for a study result, so this one is invented.",
        "terms": [
            "transitive dependency",
            "lockfile"
        ],
        "defects": [],
        "format": "standard",
        "setup": "Your app imports `color-kit`, but `package.json` lists only `chart-kit`. After an upgrade of `chart-kit`, the import fails.",
        "question": "What most likely changed?",
        "a": "`chart-kit` now needs a newer version of Node.js",
        "b": "The lockfile still pins the old version of `chart-kit`",
        "c": "`color-kit` is no longer a transitive dependency of `chart-kit`",
        "e": "`color-kit` moved from the dependencies to the dev dependencies",
        "mmr": 200,
        "tags": [
            "Dependencies",
            "Transitive Dependency"
        ],
        "explanation": "The app used a package that only `chart-kit` installed. The new version of `chart-kit` does not need it, so the install leaves it out. List each package that your code imports in `package.json`."
    },
    {
        "source": "domain/src/vibe-coding-questions/mid.ts#41",
        "kind": "disguised",
        "knownPhrase": "An error text names a file",
        "verdict": "reword",
        "acceptedByUser": true,
        "defects": [
            {
                "text": "Four requests, two error texts and a colleague hide one simple fact: the fourth request adds no new information. The player must read the order of events twice. The effort goes into the story and not into a technical decision.",
                "category": "comprehension",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "format": "scenario",
        "setup": "Your ferry app sends no tickets. Two repairs by the AI fail. After the second one, an error text names mail-keys.txt, a file that you did not know about. You put this text in your third request, and you ask again for a repair. The third repair fails with exactly the same error text. A colleague writes a fourth request to the same AI. It has new words, the same error text and the same goal.",
        "question": "What makes the fourth request a repeat, when the third request was not one?",
        "a": "It comes after a repair that failed",
        "b": "It asks for the same result as before",
        "c": "It holds only facts sent before",
        "e": "It goes to an AI that failed before",
        "mmr": 200,
        "tags": [
            "Iteration & Repair",
            "New Facts"
        ],
        "explanation": "A request is a repeat when it adds no new fact, even if its words are new. The third request carried a fact that the second one lacked: the error text with the name of the file. The fourth request carries the same text in new words, so the AI starts from the same facts as before. The other three answers are true for the third request too. It also came after a failed repair, it also asked for the tickets, and it also went to the same AI. So none of them separates the two requests. The number of failures is only a hint to stop and think. Here, open the file and see what it holds, and the next request has something new to say. Next time, name the new fact before you send another request, and change the method if there is none."
    }
];

export default effortTuningQuestions;
