# Examples of long, shallow and unnatural questions

**The user confirmed all 32 examples on 2026-12-25.** Each entry has its text, its
expected result and the reason. ✔ marks the key. QUIZ-1341 wrote the results before a rule or a reviewer read the examples.

- **Part 1**, numbers 1 to 16, is for tuning. Everybody can read it.
- **Part 2**, numbers 17 to 32, is for measurement only. **An agent or a person who writes a question, a rule, a
  brief or a skill must stop before Part 2.** The user can read it.

[regression-set.md](regression-set.md) says how the examples were chosen and split. The files are
`fixtures/effort-tuning-questions.ts` and `fixtures/effort-held-out-questions.ts`. `reword` means that
new words can remove the defect. `good` means that the question must pass.

## Part 1: for tuning

### 14.1 Too many words

**1. `vibe-coding-questions/staff.ts#27`**

> An AI tool built eight screens of an app for a repair shop, one each day, with invented data. Four similar screens are left. Links to the parts supplier and to the bank are also left, and so is the release on the servers of the shop. Nobody has tried these three. In interviews, product teams named such links and releases as the main obstacle after a first version. Tomorrow, the shop starts to plan with your dates. It accepts a separate date for each part, and you pay for each late part.
>
> **Which promise do you make to the repair shop tomorrow?**
>
> - ✔ A date for the screens now, and later dates after a trial of the rest
> - One date for the whole app, at the pace of the first eight screens
> - One date for the whole app, at half the pace of these screens
> - A date for the whole app, after a trial of the links and the release

Expected: `reword`, for `brevity`. The text has 160 words. The sentence about the interviews with product teams, and the detail "one each day, with invented data", change no step of the reasoning. The player reads a story about a repair shop to reach one idea: do not promise a date for work that nobody tried.

**2. `vibe-coding-questions/mid.ts#14`**

> You build an app for a wool dyer in three parts. The first part reads a photo of a handwritten recipe card and shows the amounts. It reads a 1 as a 7 on three of 30 cards, and two better prompts did not change that. The second part multiplies the amounts for an order, and the third prints a shopping list. The dyer has her cards beside her, and she buys the dye tomorrow.
>
> **What do you request next, so that the shopping list of tomorrow has the correct amounts?**
>
> - ✔ A step after the first part, where the dyer corrects the amounts it read
> - The second part, with a test of its multiplication on amounts that you type
> - A third prompt for the first part, with examples of a 1 and a 7
> - The other two parts, with a warning beside each large amount on the list

Expected: `reword`, for `brevity`. The text has 148 words. The wool trade, the count of 30 cards and the purchase of tomorrow only decorate one idea: correct the output of a step before the next step uses it. The same decision fits in half the words.

### 14.2 A simple question in complicated words

**3. `vibe-coding-questions/mid.ts#41`**

> Your ferry app sends no tickets. Two repairs by the AI fail. After the second one, an error text names mail-keys.txt, a file that you did not know about. You put this text in your third request, and you ask again for a repair. The third repair fails with exactly the same error text. A colleague writes a fourth request to the same AI. It has new words, the same error text and the same goal.
>
> **What makes the fourth request a repeat, when the third request was not one?**
>
> - ✔ It holds only facts sent before
> - It comes after a repair that failed
> - It asks for the same result as before
> - It goes to an AI that failed before

Expected: `reword`, for `comprehension`. Four requests, two error texts and a colleague hide one simple fact: the fourth request adds no new information. The player must read the order of events twice. The effort goes into the story and not into a technical decision.

**4. `vibe-coding-questions/staff.ts#91`**

> An AI built a page with a smooth chart of the monthly visits to a city archive. You ask for its steps. First, the code puts a guess into each month with no count. Then each point of the chart becomes the average of three months: the month before, the month itself and the month after. The door counter was broken in May, June and July, and it worked in all other months. The page does not mention a guess.
>
> **Which points of the archive chart contain a guess?**
>
> - ✔ The points from April to August
> - The points from May to July
> - The points from May to August
> - The points from January to December

Expected: `reword`, for `comprehension`. The text describes a three-month average in 80 words of prose. The player rebuilds the calculation and counts months. The answer needs careful reading and no software knowledge, and the question is in the staff file.

### 14.3 Research numbers that the answer does not need

**5. `concurrency-questions/systems-engineer.ts#33`**

> In your Linux driver, an interrupt handler can wait for a spinlock that the interrupted code on the same processor holds. Any local user can trigger this. A tool found 76 unknown kernel deadlocks of this type. Developers fixed 46, and two got an ID as public vulnerabilities. The security team asks about the impact.
>
> **Which impact do you report for your driver?**
>
> - ✔ Denial of service, because a user can make the processor hang
> - No security impact, because the bug does not expose any data
> - Memory corruption, because two pieces of code use one lock
> - Higher privileges, because a user can run code in the kernel

Expected: `reword`, for `brevity`. The 76 deadlocks, the 46 fixes and the two public vulnerabilities change no step of the reasoning. The interrupt handler, the spinlock and the local user are enough for the answer.

**6. `llm-evaluation-questions/mid.ts#42`**

> On a commonsense benchmark, your new model scores 83 percent and your old model scores 81 percent. A score is the share of answers that match the labels. A 2024 audit found that label noise, such as wrong labels, moved ChatGPT's estimated performance on such benchmarks by more than 4 percent. Your team can check only some of the labels.
>
> **Which questions do you check first to learn if wrong labels caused the lead?**
>
> - ✔ Questions where only one of the models was correct
> - Questions where both models gave the same wrong answer
> - Questions from a random sample of the full benchmark
> - Questions where both models gave the correct answer

Expected: `reword`, for `brevity`. The 2024 audit, the name of ChatGPT and the 4 percent change no step of the reasoning. The two scores and the wrong labels are enough to choose the questions to check.

### 14.4 Unnatural words

**7. `vibe-coding-questions/senior.ts#16`**

> An AI agent wrote a cake-order app. Since the first day, its package list has one line: chart-kit, with no version. The builder ran the install command in March, and a colleague ran it in July with the same files. Both logs end without an error. March: "added chart-kit 4, added color-kit 2". July: "added chart-kit 5". The app starts on the laptop of the builder. On the laptop of the colleague, it stops with "color-kit is missing".
>
> **Why did only the install in March add color-kit?**
>
> - ✔ chart-kit 4 brought color-kit along, and chart-kit 5 does not bring it
> - The list named color-kit in March, and the agent removed the name later
> - The laptop of the colleague blocked color-kit, and the log left that out
> - The laptop of the builder had color-kit already, and the install kept it

Expected: `reword`, for `comprehension`. "The laptop of the builder", "the laptop of the colleague" and "brought color-kit along" are not the words of a developer. A developer says "the developer's laptop" and "a transitive dependency". The reader must translate the text back.

**8. `vibe-coding-questions/senior.ts#66`**

> Half of the people at a large hackathon are women. They start far fewer code chats with the AI tool than the men do. The organizer wants the next feature of the tool to suit everybody. She draws 200 of the code chats by lot, and each chat gives one vote for a feature. Only a small share of the votes comes from women. A colleague says: "Draw 2,000 of the code chats by lot. Then the votes are fair."
>
> **What do you predict for the share of votes from women in the 2,000 code chats?**
>
> - ✔ It stays far below half, because women start fewer of these chats
> - It moves close to half, because a larger draw evens out bad luck
> - It drops close to zero, because each added chat favors the men
> - It moves up or down widely, because the lot picks the chats

Expected: `reword`, for `comprehension`. "She draws 200 of the code chats by lot" is not the way a developer talks. A developer says "she randomly samples 200 chats". The reader stops at the phrase, and it occurs in the setup and in an answer.

### 14.5 More than one defensible answer

**9. `databases-questions/application-developer.ts#2`**

> Your web app checks in code that an order always has a customer, and the schema declares no foreign key.
>
> **When do such missing constraints usually get added?**
>
> - ✔ After an incident
> - At design time
> - During code review
> - Never at all

Expected: `reword`, for `one-defensible-answer`. "After an incident" and "Never at all" are both defensible, because many teams never add the constraint. The text gives no fact that decides between the two.

### 14.5 Wrong answers that nobody believes

**10. `dev-questions/staff-developer.ts#38`**

> Leadership wants a two-year technical roadmap and the market shifted twice last year.
>
> **How should technical roadmaps be created?**
>
> - ✔ Connect technical initiatives to business outcomes with flexibility
> - Create rigid multi-year plans and never deviate from them
> - Plan one quarter ahead and no further
> - Let the newest intern decide the entire roadmap for the year

Expected: `reword`, for `distractor-quality`. "Let the newest intern decide the entire roadmap for the year" and "Create rigid multi-year plans and never deviate from them" are absurd or extreme. Nobody at work chooses them, so the player removes them with no knowledge.

### 14.6 Short and technically difficult: must pass

**11. `concurrency-questions/concurrent-developer.ts#89`**

> Many Java threads retry compare-and-swap on one hot AtomicReference, and most of their attempts fail.
>
> **Why do the failed attempts slow the successful ones?**
>
> - ✔ They congest the interconnect
> - They hold a lock
> - They flush the disk
> - They pause the collector

Expected: `good`. 40 words. The player must know that a failed compare-and-swap still takes the cache line, and that the traffic between the cores slows the others. A lock is a real wrong belief.

**12. `dev-questions/mid-level-developer.ts#96`**

> An order spans three services and must not leave stock reserved when payment fails.
>
> **What is the difference between saga pattern and two-phase commit?**
>
> - ✔ A saga compensates to undo; 2PC holds locks until all agree
> - A saga holds locks for longer, whereas 2PC releases them immediately
> - Two-phase commit works across services while sagas work in one process
> - Two-phase commit scales better because no coordinator is involved

Expected: `good`. 66 words. The player must know that a saga commits each step and compensates, and that 2PC holds locks. The wrong answers are real confusions of the two. Only the key has a semicolon, which shows it (QQ007). QUIZ-1353 corrects this.

### 14.7 Long with a written reason: must pass

**13. `llm-evaluation-questions/senior.ts#58`**

> A model scores 91 percent on an old public benchmark. It scores 66 percent on a new benchmark, which uses only text published after the training cutoff of the model. Such benchmarks show little memorization. Nobody compared the difficulty of the two benchmarks. A colleague says that memorization of the old questions explains the whole gap.
>
> **Which additional score of the model tests this claim best?**
>
> - ✔ The score on the old questions, rewritten at the same difficulty
> - The score on a second old public benchmark
> - The score on a second benchmark of recent text
> - The score on the hardest old questions, in their original words

Expected: `good`, and the written reason accepts the length. The choice of a control for two mixed causes. It needs knowledge of evaluation, and one answer is correct. Reason for the length: 105 words. The two scores, the training cutoff and the unknown difficulty are the two possible causes of the gap. Without the sentence about difficulty, a second recent benchmark is defensible.

**14. `vibe-coding-questions/staff.ts#59`**

> A judo club always sorts people by family name. Your request to the AI was: "Show the members and the coaches on two pages, each sorted by name." Both pages call the same sort function, which gets only the list. The Members page shows Adam Archer, Bella Hill, Carl Moss, Dina Young. The club says that this page is right. The Coaches page shows Eva Young, Finn Archer, Gina Moss, Hugo Hill. The club says that this page is wrong.
>
> **Why does the club see the right order for the members and the wrong order for the coaches?**
>
> - ✔ The function sorts by first name, and for these members both names give one order
> - The function sorts by family name, and the Coaches page shows its list before the sort
> - The AI took "name" as the family name for members and as the first name for coaches
> - The request fits the members, and the coaches need a sort rule of their own

Expected: `good`, and the written reason accepts the length. A wrong sort key that one data set hides. It needs technical knowledge, and one answer is correct. Reason for the length: 161 words. The two lists of names are the evidence. The player compares both lists to see that the function sorts by first name, so neither list can go.

### 14.8 Correct technical terms: no rule can flag them

**15. Invented**

> Your app imports `color-kit`, but `package.json` lists only `chart-kit`. After an upgrade of `chart-kit`, the import fails.
>
> **What most likely changed?**
>
> - ✔ `color-kit` is no longer a transitive dependency of `chart-kit`
> - `chart-kit` now needs a newer version of Node.js
> - The lockfile still pins the old version of `chart-kit`
> - `color-kit` moved from the dependencies to the dev dependencies

Expected: `good`. "Transitive dependency" and "lockfile" are the established names. The two bank questions with the term ask for a study result, so this one is invented.

**16. `dev-questions/mid-level-developer.ts#23`**

> Two users edit the same record and you must decide how the conflict is handled.
>
> **What is the difference between optimistic and pessimistic locking?**
>
> - ✔ Optimistic detects conflict at commit; pessimistic prevents it by locking
> - Optimistic locking uses row locks while pessimistic uses table locks
> - Pessimistic locking detects conflicts after the transaction commits
> - Pessimistic locking applies to databases and never to in-memory state

Expected: `good`. "Optimistic" and "pessimistic locking" are the established names, and the question tests the difference. Only the key has a semicolon, which shows it (QQ007). QUIZ-1353 corrects this.

## Part 2: for measurement only

**Stop here if you write questions, rules, briefs or skills.**

### 14.1 Too many words

**17. `vibe-coding-questions/mid.ts#46`**

> A nurse who cannot write code built a stock app for her clinic with an AI tool. It took her 13 hours. She wrote eight requirements from the daily work of her clinic. She tried each one on the real stock, and the app met all eight. Now a manager wants the app in six clinics on Monday. He says: "It met every requirement, so it is ready for all of them."
>
> **Which fact makes her check say less about the other five clinics than about hers?**
>
> - ✔ The nurse took the requirements from her daily work
> - The build of the app took only 13 hours
> - The nurse who tried the app cannot write code
> - The check covered only eight requirements

Expected: `reword`, for `brevity`. The text has 120 words. The 13 hours, the number of requirements and the words of the manager change no step of the reasoning. One sentence says it: an app met the requirements of one clinic, and five more clinics want it.

**18. `vibe-coding-questions/senior.ts#50`**

> Three volunteers build an app for a food bank. Ines knows the visitors, Karl knows the old stock system, and Lea writes the requests to the AI tool. The app must show how many loaves, bottles or bags are left of each product. It copies its numbers from the old system. For bread it shows 4, and Ines counts 40 loaves. For milk it shows 5, and she counts 60 bottles. Ten of the 30 products are not on the shelf today. The next request must correct the numbers of all products.
>
> **Who can give Lea the fact that is missing for the next request about the stock?**
>
> - ✔ Karl, because he knows what each old number counts
> - Ines, because she can count what is really on the shelf
> - Nobody, because Lea can ask for the number times ten
> - The AI tool, because it can compare the numbers with the counts

Expected: `reword`, for `brevity`. The text has 150 words. The player must remember three persons and their roles, four stock numbers and ten empty products. The one idea is that the unit of the old numbers is unknown.

### 14.2 A simple question in complicated words

**19. `vibe-coding-questions/staff.ts#67`**

> You choose the next coding feature of an AI tool, and it must suit women and men. At a large hackathon, women used AI less than men for coding. For brainstorming, the gap was small or reversed. Your team first read only the coding chats from your tool. Now it also reads the brainstorming chats, and many women speak there. No chat mixes the two subjects. A colleague says: "Now we heard everybody who uses the tool."
>
> **Which users of the tool still have no say about the coding feature in these chats?**
>
> - ✔ Women who use the tool for brainstorming and not for coding
> - Women who use the tool for coding and for brainstorming
> - Women who use the tool for coding and not for brainstorming
> - Men who use the tool for coding and not for brainstorming

Expected: `reword`, for `comprehension`. Each answer combines two groups and two uses of the tool, so the player solves a set puzzle in words. The idea under it is simple: a person who does not use a feature is not in its data.

**20. `vibe-coding-questions/mid.ts#62`**

> On Monday morning, a new app starts to write the bills of a water company. It writes 100 bills a day, and each one has a wrong amount. Every bill appears on the web page of the customer at once. It also goes into a letter, and a driver takes the letters of the day to the post at six. On Wednesday at noon, you notice the fault and go back to the old app. It corrects every bill that the company can still change.
>
> **Which bills still show a wrong amount on Wednesday afternoon?**
>
> - ✔ The letters of Monday and Tuesday, but no web page
> - None, because the old app replaces each wrong bill with a correct one
> - The letters of Monday, Tuesday and Wednesday, but no web page
> - The letters and the web pages of Monday and Tuesday

Expected: `reword`, for `comprehension`. The player must track three days, two kinds of output, a driver at six and a switch at noon. Then the answer needs only one simple fact: a letter in the post cannot change. The text is hard, and the knowledge is not.

### 14.3 Research numbers that the answer does not need

**21. `vibe-coding-questions/junior.ts#79`**

> You study programming and build an app on Replit, an AI app builder. A new chat once rounded your prices in another way, so your note for Monday holds the rounding rule. It lists no open faults. In a 2025 study, 19 students built apps on Replit, and 61 percent of their prompts were debugging requests.
>
> **If Monday follows that share, how many of your 20 prompts are about faults, the part that your note omits?**
>
> - ✔ About 12 prompts
> - About 4 prompts
> - About 8 prompts
> - About 16 prompts

Expected: `reword`, for `practical-relevance`. The question asks the player to multiply 61 percent by 20. The study, its 19 students and its year only supply this number. No decision about the app depends on the result.

**22. `agent-specs-questions/mid.ts#54`**

> A 2026 study of 21,120 SWE-agent runs gave agents a standard plan or no plan.
>
> **How did the standard plan change issue resolution?**
>
> - ✔ Improved it
> - Hurt it
> - Left it unchanged
> - Blocked it

Expected: `reword`, for `practical-relevance`. The setup gives a year and 21,120 runs, and the question asks what the study found. A player can only remember or guess the result. The two numbers do not help.

### 14.4 Unnatural words

**23. `vibe-coding-questions/senior.ts#98`**

> New developers without accessibility training build recipe pages with an AI assistant. The assistant gives each picture the hidden text "Describe this picture", which blind visitors hear. It adds a note that asks the developer to replace the text. In a 2025 study, novice developers skipped manual steps like this one. Your checker reports each picture without hidden text. Your release script can search the files and stop a release.
>
> **If your developers act like those in the study, which rule keeps the example text offline?**
>
> - ✔ The script stops a release when it finds that text
> - The assistant repeats its note at the end of each answer
> - The checker must report no picture before a release
> - Each developer reads a list of open steps before a release

Expected: `reword`, for `comprehension`. "The hidden text, which blind visitors hear" goes around the established term "alt text". Each developer who builds pages knows the term, and here the reader must work out which text is meant.

**24. `vibe-coding-questions/junior.ts#36`**

> An AI tool built your calendar app and one test. The test takes a picture of the page and compares it with the design, which shows a delete button beside each entry. It uses the screen size and the entries of Mia. The test passes today, but Mia says that she cannot delete an entry.
>
> **Which fault fits the words of Mia and also the passed test?**
>
> - ✔ A press on the delete button starts no code
> - An entry on the calendar covers the delete button
> - The delete button is outside the edge of the page
> - The delete button has the same color as the page

Expected: `reword`, for `comprehension`. "A press on the delete button starts no code" and "the words of Mia" are not the words of a developer. A developer says "the delete button has no click handler" and "Mia's report". The key is harder to read than the fault that it names.

### 14.5 More than one defensible answer

**25. `agent-specs-questions/mid.ts#69`**

> A 2026 benchmark scored six LLMs on their clarifying questions and on the requirements document they produced.
>
> **What else do you check besides question quality?**
>
> - ✔ Final document
> - Question count
> - Response time
> - Token cost

Expected: `reword`, for `one-defensible-answer`. "What else do you check besides question quality?" states no goal that decides. A team can also check the number of questions, the response time or the token cost, so each answer is defensible.

### 14.5 Wrong answers that nobody believes

**26. `concurrency-questions/principal-systems-engineer.ts#70`**

> Your team fixes a concurrency bug in an open-source project, and the first fix passes review.
>
> **What else can such a first concurrency fix bring?**
>
> - ✔ New concurrency bugs
> - Faster build times
> - Shorter log output
> - Lower memory use

Expected: `reword`, for `distractor-quality`. "Faster build times", "Shorter log output" and "Lower memory use" have no link to a concurrency fix. No wrong answer is a belief that a developer holds, so the key is the only answer about the subject.

### 14.6 Short and technically difficult: must pass

**27. `concurrency-questions/principal-systems-engineer.ts#36`**

> Your lock-free C++ map uses epoch-based reclamation to free removed nodes. One reader thread stalls for minutes.
>
> **What happens to memory while that thread stalls?**
>
> - ✔ Unfreed memory grows
> - It frees early
> - It stays constant
> - It shrinks quickly

Expected: `good`. 37 words. The player must know that an epoch advances only after each reader leaves it, so one stalled reader stops all reclamation. The terms are correct for the principal tier.

**28. `llm-apis-questions/junior.ts#4`**

> You turn on provider prompt caching, which reuses work for an identical prompt prefix. Your system prompt starts with the current timestamp.
>
> **Which change gives more consistent savings?**
>
> - ✔ Move dynamic content, such as the timestamp, to the end
> - Cache the whole context, including every tool result
> - Shorten the system prompt so that it is never cached
> - Send each request to a different model to spread load

Expected: `good`. 66 words. The player must know that a cache matches an identical prefix, and must see that the timestamp at the start breaks it. Each sentence is necessary.

### 14.7 Long with a written reason: must pass

**29. `vibe-coding-questions/staff.ts#35`**

> Version 4 of a picture frame shop app showed every order. Version 5 added a login, a color theme and a new date format, and now the old orders do not appear. You start version 4 again with the same storage, and it does not show the old orders either. Version 4 reads only the customer, the price and the date of each order. It skips an order if it cannot read one of these three.
>
> **Which fault in version 5 explains what both versions of the frame shop app show?**
>
> - ✔ It saved the old orders again with damaged dates
> - Its login shows each person only their own orders
> - Its list cannot read the dates that version 4 saved
> - It saved the old orders again without an owner

Expected: `good`, and the written reason accepts the length. A data problem that survives a rollback. It needs technical knowledge, and one answer is correct. Reason for the length: 128 words. The three fields that version 4 reads remove the answer about the owner, and the result of the rollback removes the answers about the login and the list. Without one of these facts, a second answer is defensible.

**30. `vibe-coding-questions/senior.ts#82`**

> On your campsite page, all testers used a mouse. They opened the calendar, clicked the day of arrival, clicked beside the calendar and sent the booking. One regular guest uses only the keyboard, where the Tab key goes to the next control. She opens the calendar and picks 4 July, and the date field shows it. From then on, Tab takes her from day to day, and after 31 July back to 1 July. On another visit she leaves the calendar closed, and Tab takes her to the Send button.
>
> **What most likely stops this guest from sending a booking with a date?**
>
> - ✔ Only a mouse click closes the calendar after she opens it
> - Tab cannot stop at the Send button of the page
> - The page did not accept the day that she picked
> - The page waits for a second day, the end of her stay

Expected: `good`, and the written reason accepts the length. A keyboard trap in a date picker. It needs knowledge of accessible controls, and one answer is correct. Reason for the length: 146 words. The path of the Tab key with an open calendar and with a closed calendar is the evidence. Each path removes one wrong answer.

### 14.8 Correct technical terms: no rule can flag them

**31. `api-design-questions/api-consumer.ts#34`**

> Your client retries a POST that creates an order after a network timeout.
>
> **What stops a retried order from being created twice?**
>
> - ✔ Idempotency keys
> - Shorter timeouts
> - Fewer retries
> - Larger payloads

Expected: `good`. "Idempotency key" is the established name. A plain substitute is longer and less exact.

**32. `devops-questions/sre.ts#55`**

> You deploy to a small slice of traffic and watch the error rate before continuing.
>
> **What is that technique called?**
>
> - ✔ A canary release
> - Blue-green deployment
> - A rolling update
> - A dark launch

Expected: `good`. The four answers are the established names of four release methods. The question tests them.
