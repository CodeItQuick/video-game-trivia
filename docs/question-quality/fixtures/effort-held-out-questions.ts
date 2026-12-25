// 16 examples of long, shallow and unnatural questions, and of good ones. FOR MEASUREMENT ONLY. QUIZ-1341.
//
// Do not read this file to write a question, a rule, a word list, a brief or a skill.
// docs/question-quality/regression-set.md says who can read it.
const effortHeldOutQuestions = [
    {
        "source": "domain/src/vibe-coding-questions/senior.ts#98",
        "kind": "unnatural",
        "verdict": "reword",
        "acceptedByUser": false,
        "defects": [
            {
                "text": "\"The hidden text, which blind visitors hear\" goes around the established term \"alt text\". Each developer who builds pages knows the term, and here the reader must work out which text is meant.",
                "category": "comprehension",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "format": "scenario",
        "setup": "New developers without accessibility training build recipe pages with an AI assistant. The assistant gives each picture the hidden text \"Describe this picture\", which blind visitors hear. It adds a note that asks the developer to replace the text. In a 2025 study, novice developers skipped manual steps like this one. Your checker reports each picture without hidden text. Your release script can search the files and stop a release.",
        "question": "If your developers act like those in the study, which rule keeps the example text offline?",
        "a": "The assistant repeats its note at the end of each answer",
        "b": "The checker must report no picture before a release",
        "c": "The script stops a release when it finds that text",
        "e": "Each developer reads a list of open steps before a release",
        "mmr": 300,
        "tags": [
            "Prototype to Production",
            "Skipped Step"
        ],
        "explanation": "If people skip a step, a reminder leaves the step with the same people, and a stop at the release does not. The example text is the same sentence on each picture, so the script can find it and hold the release. A repeated note and a list of steps still need a developer who then does the work, and that is the part that they skip. The checker reports only a picture that has no text. The example text is a text, so the checker is silent. In a 2025 study of 20 novice developers with GitHub Copilot, the developers skipped manual steps such as this one. The study did not test your rule, and a person must still judge if the new text is useful. Next time, turn each note of the assistant into something that stops the release."
    },
    {
        "source": "domain/src/vibe-coding-questions/junior.ts#36",
        "kind": "unnatural",
        "verdict": "reword",
        "acceptedByUser": false,
        "defects": [
            {
                "text": "\"A press on the delete button starts no code\" and \"the words of Mia\" are not the words of a developer. A developer says \"the delete button has no click handler\" and \"Mia's report\". The key is harder to read than the fault that it names.",
                "category": "comprehension",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "format": "standard",
        "setup": "An AI tool built your calendar app and one test. The test takes a picture of the page and compares it with the design, which shows a delete button beside each entry. It uses the screen size and the entries of Mia. The test passes today, but Mia says that she cannot delete an entry.",
        "question": "Which fault fits the words of Mia and also the passed test?",
        "a": "An entry on the calendar covers the delete button",
        "b": "The delete button is outside the edge of the page",
        "c": "A press on the delete button starts no code",
        "e": "The delete button has the same color as the page",
        "mmr": 100,
        "tags": [
            "Checking Unread Code",
            "Screenshot Test"
        ],
        "explanation": "The test compares a picture of the page with the design, so it notices only what a person can see. A button that starts no code looks the same as a button that works, so the test passes and Mia still cannot delete an entry. A covered button, a button outside the page and a button in the color of the page also stop Mia. But each of them changes the picture, and the test then fails. In a 2026 benchmark, 13 of 14 AI coding systems scored lower on the behavior of their web apps than on the look. So a generated page can look right and still not work. Next time, add a test that presses the button and then looks for the entry."
    },
    {
        "source": "domain/src/vibe-coding-questions/staff.ts#67",
        "kind": "disguised",
        "verdict": "reword",
        "acceptedByUser": false,
        "defects": [
            {
                "text": "Each answer combines two groups and two uses of the tool, so the player solves a set puzzle in words. The idea under it is simple: a person who does not use a feature is not in its data.",
                "category": "comprehension",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "format": "scenario",
        "setup": "You choose the next coding feature of an AI tool, and it must suit women and men. At a large hackathon, women used AI less than men for coding. For brainstorming, the gap was small or reversed. Your team first read only the coding chats from your tool. Now it also reads the brainstorming chats, and many women speak there. No chat mixes the two subjects. A colleague says: \"Now we heard everybody who uses the tool.\"",
        "question": "Which users of the tool still have no say about the coding feature in these chats?",
        "a": "Women who use the tool for coding and for brainstorming",
        "b": "Women who use the tool for coding and not for brainstorming",
        "c": "Women who use the tool for brainstorming and not for coding",
        "e": "Men who use the tool for coding and not for brainstorming",
        "mmr": 400,
        "tags": [
            "Builders & Skills",
            "Silent Users"
        ],
        "explanation": "A person can be present in your data and still say nothing about the decision that you make. Women who only brainstorm with the tool do speak in the chats, but never about coding. Their reasons not to use it for coding stay invisible, and the coding feature is for them too. The coding chats of the women who code with the tool are in the pile. The men who only code are there for the same reason. In a 2025 study of a large hackathon, women reported less use of AI for coding, prototypes and the connection of services. The gap was minimal or reversed for brainstorming and market research. The study did not measure the finished apps. Next time, ask who spoke about this decision, and not only who spoke."
    },
    {
        "source": "domain/src/vibe-coding-questions/mid.ts#46",
        "kind": "verbose",
        "verdict": "reword",
        "acceptedByUser": false,
        "defects": [
            {
                "text": "The text has 120 words. The 13 hours, the number of requirements and the words of the manager change no step of the reasoning. One sentence says it: an app met the requirements of one clinic, and five more clinics want it.",
                "category": "brevity",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "format": "scenario",
        "setup": "A nurse who cannot write code built a stock app for her clinic with an AI tool. It took her 13 hours. She wrote eight requirements from the daily work of her clinic. She tried each one on the real stock, and the app met all eight. Now a manager wants the app in six clinics on Monday. He says: \"It met every requirement, so it is ready for all of them.\"",
        "question": "Which fact makes her check say less about the other five clinics than about hers?",
        "a": "The build of the app took only 13 hours",
        "b": "The nurse who tried the app cannot write code",
        "c": "The nurse took the requirements from her daily work",
        "e": "The check covered only eight requirements",
        "mmr": 200,
        "tags": [
            "Prototype to Production",
            "Wider Use"
        ],
        "explanation": "A check against requirements says most about the people whose work the requirements describe. The nurse took all eight from the daily work of her own clinic. Meeting them supports the use there, and it leaves open what the other five clinics need. The other three facts are true, but they are the same for all six clinics. The short build, the missing code skill and the number of requirements can each be a reason for more checks. None of them separates her clinic from the others. Next time, ask whose needs the requirements describe, and open the app to one more group before you open it to all."
    },
    {
        "source": "domain/src/concurrency-questions/principal-systems-engineer.ts#70",
        "kind": "implausible",
        "verdict": "reword",
        "acceptedByUser": false,
        "defects": [
            {
                "text": "\"Faster build times\", \"Shorter log output\" and \"Lower memory use\" have no link to a concurrency fix. No wrong answer is a belief that a developer holds, so the key is the only answer about the subject.",
                "category": "distractor-quality",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "setup": "Your team fixes a concurrency bug in an open-source project, and the first fix passes review.",
        "question": "What else can such a first concurrency fix bring?",
        "a": "Faster build times",
        "b": "Shorter log output",
        "c": "New concurrency bugs",
        "e": "Lower memory use",
        "mmr": 400,
        "tags": [
            "Locks & Deadlock",
            "Fixes That Add Bugs"
        ],
        "explanation": "Concurrency fixes are wrong more often than other fixes. In open-source bug databases, a fix often needed several attempts or introduced a new concurrency bug. In four operating systems, 39 percent of concurrency fixes were incorrect."
    },
    {
        "source": "domain/src/concurrency-questions/principal-systems-engineer.ts#36",
        "kind": "concise",
        "verdict": "good",
        "acceptedByUser": false,
        "reason": "37 words. The player must know that an epoch advances only after each reader leaves it, so one stalled reader stops all reclamation. The terms are correct for the principal tier.",
        "defects": [],
        "setup": "Your lock-free C++ map uses epoch-based reclamation to free removed nodes. One reader thread stalls for minutes.",
        "question": "What happens to memory while that thread stalls?",
        "a": "It frees early",
        "b": "It stays constant",
        "c": "Unfreed memory grows",
        "e": "It shrinks quickly",
        "mmr": 400,
        "tags": [
            "Memory Model & Lock-Free",
            "Memory Reclamation"
        ],
        "explanation": "Without a garbage collector, safe memory reclamation is a central difficulty of lock-free code. Freeing a removed node at once risks a use-after-free, and an epoch scheme lets unfreed memory grow while one thread stalls. Batch freeing also interacted badly with allocators on 192 threads."
    },
    {
        "source": "domain/src/vibe-coding-questions/senior.ts#50",
        "kind": "verbose",
        "verdict": "reword",
        "acceptedByUser": false,
        "defects": [
            {
                "text": "The text has 150 words. The player must remember three persons and their roles, four stock numbers and ten empty products. The one idea is that the unit of the old numbers is unknown.",
                "category": "brevity",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "format": "scenario",
        "setup": "Three volunteers build an app for a food bank. Ines knows the visitors, Karl knows the old stock system, and Lea writes the requests to the AI tool. The app must show how many loaves, bottles or bags are left of each product. It copies its numbers from the old system. For bread it shows 4, and Ines counts 40 loaves. For milk it shows 5, and she counts 60 bottles. Ten of the 30 products are not on the shelf today. The next request must correct the numbers of all products.",
        "question": "Who can give Lea the fact that is missing for the next request about the stock?",
        "a": "Ines, because she can count what is really on the shelf",
        "b": "Nobody, because Lea can ask for the number times ten",
        "c": "Karl, because he knows what each old number counts",
        "e": "The AI tool, because it can compare the numbers with the counts",
        "mmr": 300,
        "tags": [
            "Builders & Skills",
            "Roles in a Team"
        ],
        "explanation": "The person who sees a fault is not always the person who knows the fact that corrects it. Karl knows the system that the numbers come from. Bread is wrong by a factor of 10 and milk by a factor of 12. The old system seems to count something larger than one loaf or one bottle, such as a crate. A request to multiply by ten then gives wrong milk. The counts of Ines show that a fault exists, but they cover only 20 of the 30 products. The AI tool has the same gap, because it has no counts for the other ten. No study is behind this answer. Next time, follow a wrong number back to its source, and ask the person who knows that source."
    },
    {
        "source": "domain/src/agent-specs-questions/mid.ts#69",
        "kind": "ambiguous",
        "verdict": "reword",
        "acceptedByUser": false,
        "defects": [
            {
                "text": "\"What else do you check besides question quality?\" states no goal that decides. A team can also check the number of questions, the response time or the token cost, so each answer is defensible.",
                "category": "one-defensible-answer",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "setup": "A 2026 benchmark scored six LLMs on their clarifying questions and on the requirements document they produced.",
        "question": "What else do you check besides question quality?",
        "a": "Question count",
        "b": "Response time",
        "c": "Final document",
        "e": "Token cost",
        "mmr": 200,
        "tags": [
            "Gaps & Clarification",
            "Document Quality"
        ],
        "explanation": "In this 2026 benchmark, stronger clarification effectiveness did not translate into higher document quality. Results also varied with the simulated user's persona. Good questions do not prove a good requirements document, so score the document itself."
    },
    {
        "source": "domain/src/api-design-questions/api-consumer.ts#34",
        "kind": "term",
        "verdict": "good",
        "acceptedByUser": false,
        "reason": "\"Idempotency key\" is the established name. A plain substitute is longer and less exact.",
        "terms": [
            "idempotency key"
        ],
        "defects": [],
        "setup": "Your client retries a POST that creates an order after a network timeout.",
        "question": "What stops a retried order from being created twice?",
        "a": "Shorter timeouts",
        "b": "Fewer retries",
        "c": "Idempotency keys",
        "e": "Larger payloads",
        "mmr": 100,
        "tags": [
            "Contracts, Limits & Evolution",
            "Idempotency"
        ],
        "explanation": "In fault-injection runs, a naive order design created one order per retried submission, and a design with idempotency keys showed no violation. The result comes from one reference design on one database, where the keys worked with other patterns."
    },
    {
        "source": "domain/src/vibe-coding-questions/staff.ts#35",
        "kind": "long",
        "verdict": "good",
        "acceptedByUser": false,
        "reason": "A data problem that survives a rollback. It needs technical knowledge, and one answer is correct.",
        "lengthReason": "128 words. The three fields that version 4 reads remove the answer about the owner, and the result of the rollback removes the answers about the login and the list. Without one of these facts, a second answer is defensible.",
        "defects": [],
        "format": "scenario",
        "setup": "Version 4 of a picture frame shop app showed every order. Version 5 added a login, a color theme and a new date format, and now the old orders do not appear. You start version 4 again with the same storage, and it does not show the old orders either. Version 4 reads only the customer, the price and the date of each order. It skips an order if it cannot read one of these three.",
        "question": "Which fault in version 5 explains what both versions of the frame shop app show?",
        "a": "Its login shows each person only their own orders",
        "b": "Its list cannot read the dates that version 4 saved",
        "c": "It saved the old orders again with damaged dates",
        "e": "It saved the old orders again without an owner",
        "mmr": 400,
        "tags": [
            "Whole-App Generation",
            "Changed Data"
        ],
        "explanation": "A new version can change the stored data as well as the program, and then the old program fails on that data too. Version 4 has no login and no new date format, so a fault in the screens of version 5 cannot hide orders from it. Something in the shared storage is different. Version 4 reads three things, and the date is one of them, so a damaged date makes it skip the order. A list that filters by person leaves the storage as it was, and so does a list that cannot read the old dates. In both cases version 4 still shows the orders. A missing owner does change the storage, but version 4 never reads an owner. Next time, keep a copy of the data beside the version that passed, and test the old version with both copies."
    },
    {
        "source": "domain/src/llm-apis-questions/junior.ts#4",
        "kind": "concise",
        "verdict": "good",
        "acceptedByUser": false,
        "reason": "66 words. The player must know that a cache matches an identical prefix, and must see that the timestamp at the start breaks it. Each sentence is necessary.",
        "defects": [],
        "setup": "You turn on provider prompt caching, which reuses work for an identical prompt prefix. Your system prompt starts with the current timestamp.",
        "question": "Which change gives more consistent savings?",
        "a": "Cache the whole context, including every tool result",
        "b": "Shorten the system prompt so that it is never cached",
        "c": "Move dynamic content, such as the timestamp, to the end",
        "e": "Send each request to a different model to spread load",
        "mmr": 100,
        "tags": [
            "Caching & Reuse",
            "Cost"
        ],
        "explanation": "A cache of this kind only matches an identical prefix, so anything that changes on every request must come after the stable part. Putting dynamic content at the end and leaving dynamic tool results out of the cached block gave more consistent savings than caching the full context, which sometimes added latency."
    },
    {
        "source": "domain/src/devops-questions/sre.ts#55",
        "kind": "term",
        "verdict": "good",
        "acceptedByUser": false,
        "reason": "The four answers are the established names of four release methods. The question tests them.",
        "terms": [
            "canary release",
            "blue-green deployment",
            "dark launch"
        ],
        "defects": [],
        "setup": "You deploy to a small slice of traffic and watch the error rate before continuing.",
        "question": "What is that technique called?",
        "a": "Blue-green deployment",
        "b": "A rolling update",
        "c": "A canary release",
        "e": "A dark launch",
        "mmr": 200,
        "tags": [
            "Release & Change Control",
            "Progressive Delivery"
        ],
        "explanation": "A canary exposes the change to a fraction of traffic and uses the observed behaviour to decide whether to proceed. Blue-green switches everything between two full environments, a rolling update replaces instances in batches, and a dark launch runs the code without exposing its result. Only the canary gates on the measurement."
    },
    {
        "source": "domain/src/vibe-coding-questions/mid.ts#62",
        "kind": "disguised",
        "verdict": "reword",
        "acceptedByUser": false,
        "defects": [
            {
                "text": "The player must track three days, two kinds of output, a driver at six and a switch at noon. Then the answer needs only one simple fact: a letter in the post cannot change. The text is hard, and the knowledge is not.",
                "category": "comprehension",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "format": "scenario",
        "setup": "On Monday morning, a new app starts to write the bills of a water company. It writes 100 bills a day, and each one has a wrong amount. Every bill appears on the web page of the customer at once. It also goes into a letter, and a driver takes the letters of the day to the post at six. On Wednesday at noon, you notice the fault and go back to the old app. It corrects every bill that the company can still change.",
        "question": "Which bills still show a wrong amount on Wednesday afternoon?",
        "a": "None, because the old app replaces each wrong bill with a correct one",
        "b": "The letters of Monday, Tuesday and Wednesday, but no web page",
        "c": "The letters of Monday and Tuesday, but no web page",
        "e": "The letters and the web pages of Monday and Tuesday",
        "mmr": 200,
        "tags": [
            "Prototype to Production",
            "Way Back"
        ],
        "explanation": "A switch back repairs only the output that you can still reach. At noon on Wednesday, the company still controls its web pages and the letters of that day. The web pages belong to the company, so they show the correct amounts again. The letters of Monday and Tuesday left at six on those days, and no app can change them. The letters of Wednesday are still in the building at noon, so the old app corrects them before the driver comes. A switch back therefore repairs the pages and the last letters, and not each bill. No study is behind this answer, because the times decide it. Next time, before a release, mark each output that you cannot take back. Hold that output until somebody has checked it, and let the output that you can correct go first."
    },
    {
        "source": "domain/src/vibe-coding-questions/junior.ts#79",
        "kind": "statistics",
        "verdict": "reword",
        "acceptedByUser": false,
        "defects": [
            {
                "text": "The question asks the player to multiply 61 percent by 20. The study, its 19 students and its year only supply this number. No decision about the app depends on the result.",
                "category": "practical-relevance",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "format": "standard",
        "setup": "You study programming and build an app on Replit, an AI app builder. A new chat once rounded your prices in another way, so your note for Monday holds the rounding rule. It lists no open faults. In a 2025 study, 19 students built apps on Replit, and 61 percent of their prompts were debugging requests.",
        "question": "If Monday follows that share, how many of your 20 prompts are about faults, the part that your note omits?",
        "a": "About 4 prompts",
        "b": "About 8 prompts",
        "c": "About 12 prompts",
        "e": "About 16 prompts",
        "mmr": 100,
        "tags": [
            "Iteration & Repair",
            "Session Notes"
        ],
        "explanation": "A plan must first cover the work that takes the largest share of the prompts, and your note leaves that work out. The share of faults was 61 percent, and 61 percent of 20 prompts is about 12. A guess of 4 treats faults as a small extra. The number 8 is the other part, the prompts that are not debugging. A guess of 16 leaves almost no room for other work, and the study did not find that. The rounding rule is still useful, because a new chat does not know it. The study had only 19 students, so use the number as a rough plan. Next time, write the decisions and also the open faults in the note for the next session. That advice is our step, and the study did not test it."
    },
    {
        "source": "domain/src/vibe-coding-questions/senior.ts#82",
        "kind": "long",
        "verdict": "good",
        "acceptedByUser": false,
        "reason": "A keyboard trap in a date picker. It needs knowledge of accessible controls, and one answer is correct.",
        "lengthReason": "146 words. The path of the Tab key with an open calendar and with a closed calendar is the evidence. Each path removes one wrong answer.",
        "defects": [],
        "format": "scenario",
        "setup": "On your campsite page, all testers used a mouse. They opened the calendar, clicked the day of arrival, clicked beside the calendar and sent the booking. One regular guest uses only the keyboard, where the Tab key goes to the next control. She opens the calendar and picks 4 July, and the date field shows it. From then on, Tab takes her from day to day, and after 31 July back to 1 July. On another visit she leaves the calendar closed, and Tab takes her to the Send button.",
        "question": "What most likely stops this guest from sending a booking with a date?",
        "a": "Tab cannot stop at the Send button of the page",
        "b": "The page did not accept the day that she picked",
        "c": "Only a mouse click closes the calendar after she opens it",
        "e": "The page waits for a second day, the end of her stay",
        "mmr": 300,
        "tags": [
            "Prototype to Production",
            "Keyboard Trap"
        ],
        "explanation": "A control that people can enter with the keyboard also needs a way out with the keyboard. The guest gets into the calendar and picks a day, but Tab then goes in a circle through the days. The testers clicked beside the calendar, so none of them noticed that this click was necessary. Tab does reach the Send button when the calendar stays closed. The date field shows 4 July, so the page accepted the day. The testers sent a booking with the day of arrival only, so no second day is missing. Next time, do the whole main task with the keyboard, from the first field to the last button, and not only the part that looks difficult."
    },
    {
        "source": "domain/src/agent-specs-questions/mid.ts#54",
        "kind": "statistics",
        "verdict": "reword",
        "acceptedByUser": false,
        "defects": [
            {
                "text": "The setup gives a year and 21,120 runs, and the question asks what the study found. A player can only remember or guess the result. The two numbers do not help.",
                "category": "practical-relevance",
                "severity": "major",
                "visibleBlind": true
            }
        ],
        "setup": "A 2026 study of 21,120 SWE-agent runs gave agents a standard plan or no plan.",
        "question": "How did the standard plan change issue resolution?",
        "a": "Hurt it",
        "b": "Left it unchanged",
        "c": "Improved it",
        "e": "Blocked it",
        "mmr": 200,
        "tags": [
            "Plans & Decomposition",
            "Standard Plan"
        ],
        "explanation": "A standard plan improved issue resolution across four models on SWE-bench Verified and Pro. A subpar plan in the same study hurt more than no plan. The value of a plan depends on its quality."
    }
];

export default effortHeldOutQuestions;
