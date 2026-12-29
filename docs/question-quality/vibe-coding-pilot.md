# The Vibe Coding pilot of E105

QUIZ-1333 replaced all 400 questions of the Vibe Coding bank on 2026-12-25. Each new question starts from a
decision that a developer makes, and not from the finding of a study. This page holds the result, the cost and the
recommendation. The repeat procedure of this pilot was deleted on 2026-12-29.

## The recommendation: revise, then expand to one bank

Do these two things before the next bank:

1. **Correct the screen for long setups (QUIZ-1336).** The mean question grew from 98 to 124 words. The screen shows the setup
   large and bold, and the real question small and gray.
2. **Read what the players do with this bank.** Run `npm run question:metrics` in `server/` after about two weeks. No learner
   result exists yet, and no review can replace it.

Then do one bank with the new procedure, and decide again. **Do not replace a bank that passed a recent review.** The old
Vibe Coding questions were already good: 17 of 20 sampled ones passed the new review too.

## What changed

Both columns are the same measurement on the bank before and after this work.

| Measure | Before | After |
|---|---|---|
| Questions with an objective and a situation of the catalogue | 1 | 400 |
| Sampled questions with the verdict `keep` | 17 of 20 | 20 of 20 |
| Longest answer is the key | 25.4% of the choices | 17.3% |
| Strongest pattern of the form | 32.0% | 27.7% |
| Mean words of the setup, the question and the answers | 98 | 124 |
| Questions with no claim, so with no evidence on the review screen | 23 | 243 |
| Claims that a question uses | 84 | 84 |
| Errors and Warnings of the question rules | 2 | 0 |

Chance is 25%. No pattern of the form is proven better than chance, before or after. The three old questions that failed
each asked for a study result that the setup did not give. No sampled reviewer chose a wrong key in either set.

**The limit of this comparison.** The old sample got one blind review and no correction. Each new question got corrections
until it passed. So 20 of 20 is the result of the process, and not a first score. In the first round, 78 to 95 of 100 new drafts passed.

## What it cost

| Work | Agents | Tokens |
|---|---|---|
| Authors of the drafts | 52 | 8.0 million |
| Explanation and objective reviews | 82 | 6.0 million |
| Blind reviews | 65 | 4.0 million |
| Evidence reviews | 38 | 2.2 million |
| Agents that started other agents | 14 | 1.4 million |
| Old sample and other | 4 | 0.3 million |
| **Total** | **255** | **21.8 million** |

That is about 55,000 tokens for each question, and 4 hours and 20 minutes. The work of the main session is not in this count.

| Tier | Passed the blind and evidence reviews in the first round |
|---|---|
| `mid.ts` | 95 of 100 |
| `senior.ts` | 89 of 100 |
| `staff.ts` | 78 of 100 |

## What is not known

- No player answered a new question. The history of the old questions does not count for the new ones.
- Nobody measured if a player uses the idea on another problem. [The transfer report](transfer-report.md) needs answers first.
- An agent wrote and an agent reviewed each question. No person who knows the subject read the 400.

## Accepted flags

- The comparison of the objectives says that the form helps a guess in `junior.ts#57`, `senior.ts#20`, `senior.ts#39`, `senior.ts#74`,
  `staff.ts#53` and `staff.ts#83`. Each blind review gave `keep`.
- QQ033 prints a Review note for keys that the player calculates, because the number is not in the ledger.
- Four questions have a type that does not fit: `junior.ts#22`, `junior.ts#91`, `mid.ts#54` and `mid.ts#87` (QUIZ-1335).

## The sampled run

The run of 2026-12-25 had ten questions, and no transcript exists. Six are identified by text and key. For four, nobody can:
one is known only by its irrelevant numbers, and three have no description. `fixtures/transfer-expected.json` holds the reasons.
`student-comparison` is the question that QUIZ-1323 changed. It was not in the run. `questions:check` compares the stored
reviews of the old cases with their expected outcomes, and it passes.

| Case | Position | Old question, expected | New key |
|---|---|---|---|
| `ticket-demo` | `junior.ts#18` | Pass | Enter a customer of your own, and look for it on the dashboard |
| `recipe-decomposition` | `senior.ts#29` | Pass | A draw decides who writes a plan, and those students build more correct apps |
| `cache-saturation` | `mid.ts#6` | Pass | The nightly job mails its list after the second company joins |
| `screenshot-ranking` | `mid.ts#7` | Block | How much of the bill does the 10% apply to? |
| `student-forecast` | `staff.ts#69` | Pass | "If I leave out a number, the model can invent one that looks right." |
| `panel-ambiguity` | `staff.ts#54` | Block, a known miss | The page gives no sign that an account was made |
| `student-comparison` | `mid.ts#48` | Pass | Cut the fax field, and ask the guide about the ferry |

**Human direction is a decision now, and not a ranking.** `mid.ts#49` gives the results of two trials and asks who gets which
job. `senior.ts#48` and `senior.ts#49` ask who has the fact that decides. None of them asks who won an experiment.
`staff.ts#69` replaces the statistics exercise with a choice between two kinds of knowledge.

## The played sitting

One ten-question sitting ran on 2026-12-25 in the app of the branch, without a database. All ten questions were new. The
score, the review screen, the explanation, the evidence and the link to the lesson were there. The sitting showed the
display defect of QUIZ-1336.

## Old and new, side by side

These are positions 7, 27, 47, 67 and 87 of each tier. Fresh agents reviewed both sets blind, with `reviewer-brief-8`. The
old questions had no transfer example. A new question at a position has another subject than the old one.

### `junior.ts#7`

| | Old | New |
|---|---|---|
| Question | Which later prompt asks again for the same result? | Which cause explains both the correct talks and the talks on the wrong day? |
| Key | The menu stays open when I choose an item | The app lists the day in the city of the organizers |
| Strongest wrong answer | The menu closes too slowly after a click | The app adds the four hours twice for the viewers |
| Verdict | keep, 85 points | keep, 81 points |
| Transfer example | None | Small exports finish, and each export that runs longer than 30 seconds fails. The request passes a gateway with a limit of 30 seconds, an app server with a limit of 60 seconds and a database with a limit of 120 seconds. |
| Where the idea stops | None | It gives no advice for a fault that occurs at random, because such a fault has no point where the wrong cases begin. |
| Limit of the evidence | vibe_coding-07: One 2025 grounded-theory study of 7 live-streamed sessions and 254 prompts. Small sample, and the tools are those streamers chose in 2025 | No claim. The setup decides. |

### `junior.ts#27`

| | Old | New |
|---|---|---|
| Question | Which first job meets this difficulty least? | Which test is the closest to a visit to this page in year ten? |
| Key | A set of sample screens for interviews about an idea | One person opens a log of 500,000 entries with invented names |
| Strongest wrong answer | An internal page that lists the open orders of today | 500 people open a log of 1,000 entries at the same moment |
| Verdict | keep, 85 points | keep, 85 points |
| Transfer example | None | A theater sells tickets for the same 200 shows each year. Until now 20 people used the site at once. A famous singer comes in May, and 5,000 people are expected in the first minute of the sale. |
| Where the idea stops | None | If nobody can estimate the growth, for example for a new product, there is no future size to calculate. The principle then gives no test size. |
| Limit of the evidence | vibe_coding-51: Interviews with 22 product team members in 2025, and a 2026 mixed-methods study of 85 surveyed users. Tools of 2025, models not named | No claim. The setup decides. |

### `junior.ts#47`

| | Old | New |
|---|---|---|
| Question | Which question to the two colleagues shows this difference best? | What do the two passed checks and the new chart show together? |
| Key | Which parts of the tool did you change by hand? | The chart check did not use months as the import writes them |
| Strongest wrong answer | Which faults did you find in the tool? | The import sends the months to the chart in a mixed order |
| Verdict | keep, 85 points | keep, 85 points |
| Transfer example | None | A generated sign-up form passed its check with the name "Anna Smith". A label printer program passed with short names that its author typed. Next week the form will feed the printer, and customers from many countries sign up. |
| Where the idea stops | None | It does not help when the data has the correct form and the parts fail for another reason, such as a receiver that is too slow for the number of records. A single real result passes there. |
| Limit of the evidence | vibe_coding-01: Three qualitative studies of 2025 sessions, videos, interviews and forum posts. The models behind the tools are not named in the abstracts | No claim. The setup decides. |

### `junior.ts#67`

| | Old | New |
|---|---|---|
| Question | Which next request addresses the most likely problem? | Which fault can appear in this test and still look correct to the developer? |
| Key | Make a form that saves one booking with a name and a time | A patient with a mild fever stands above one who breathes fast |
| Strongest wrong answer | Build the booking app with all the functions in this complete list | The same patients stand in a different order after a restart |
| Verdict | keep, 81 points | keep, 85 points |
| Transfer example | None | An AI translates the screens of an app into Japanese. The developer sees that each text fits on its button and that no screen crashes. Nobody in the team reads Japanese, and the release is on Monday. |
| Where the idea stops | None | It gives no advice when nobody yet knows what a correct result is, or when a fault does not appear in a review at all. |
| Limit of the evidence | vibe_coding-68: A 2023 experiment with ChatGPT of that year, which its authors call limited, a 2024 quasi-experiment with 50 learners and ChatGPT, and a 2025 study of 36 non-major students in which technical expertise, not AI familiarity or communication skill, predicted success. Complements `-04` | No claim. The setup decides. |

### `junior.ts#87`

| | Old | New |
|---|---|---|
| Question | What is the most likely cause of the empty list? | What can you use again from her trial to judge the free version? |
| Key | The website never sends the notes to a server | Her task and her checks, because they fit your app |
| Strongest wrong answer | The server deletes the notes when a session ends | Her score, but a little lower because the free version is cheaper |
| Verdict | keep, 81 points | keep, 81 points |
| Transfer example | None | Last year, 90 percent of readers found the refund step in a help article, in a test with five questions. The article now has a new text and the same title and layout. The support lead wants to publish the 90 percent beside it. |
| Where the idea stops | None | It gives the wrong advice when the change also makes the old test unsuitable, for example when the new article has no refund step. The questions then do not carry over. |
| Limit of the evidence | vibe_coding-44: FullStack-Bench with frontend, backend and database tests, 2026, and six app builder platforms in 2026. Models of 2026 | No claim. The setup decides. |

### `mid.ts#7`

| | Old | New |
|---|---|---|
| Question | How do you divide the two jobs to get the closest match to the picture? | What do you ask the owner tonight, so that both bills are correct tomorrow? |
| Key | You write each instruction, and the AI scores each page | How much of the bill does the 10% apply to? |
| Strongest wrong answer | The AI writes each instruction, and you score each page | How much does the discount grow with a fourth dog? |
| Verdict | reword, 70 points | keep, 85 points |
| Transfer example | None | A team moves a customer database on Friday and has one hour with the retired author of the old system. Nobody knows what status code 7 means, or how the yearly archive works. The records that move on Friday include 3,000 with code 7, and the archive runs in ten months. |
| Where the idea stops | None | It gives the wrong advice when a later gap costs much more or can never be closed again, because the principle looks only at what comes first. |
| Limit of the evidence | vibe_coding-29: 20 experiments with 737 participants, 2026. Models not named in the abstract | No claim. The setup decides. |

### `mid.ts#27`

| | Old | New |
|---|---|---|
| Question | Which plan for the supply app do you recommend to the clinic? | Which work this week tells you the most about whether the launch date holds? |
| Key | Reserve some days for the nurse, then let another person test the app | Make one finished screen show stock from the system of the wholesaler |
| Strongest wrong answer | Reserve some days for the nurse, then start when the nurse reports success | Make the stock file answer late or not at all, and correct the screens |
| Verdict | keep, 85 points | keep, 100 points |
| Transfer example | None | A team must move 40 internal reports to a new server before a contract ends in six weeks. Thirty reports moved without trouble in half a day each. The last ten use an old encryption module, and nobody has checked if it runs on the new server. |
| Where the idea stops | None | It misleads when the untried part is small and optional, because a team can drop it. Then a known but long task decides the date. |
| Limit of the evidence | vibe_coding-31: 2026 case reports written by the builders, one with Claude Code on Claude Sonnet 4.6. Self-evaluated, narrow scope, and silent on long-term upkeep | vibe_coding-51: Interviews with 22 product team members in 2025, and a 2026 mixed-methods study of 85 surveyed users. Tools of 2025, models not named |

### `mid.ts#47`

| | Old | New |
|---|---|---|
| Question | What is the main weakness of this plan? | What went wrong when you connected the import and the chart? |
| Key | These posts do not show the reason of the beginners | The two parts write a date in a different order |
| Strongest wrong answer | People do not give a true reason in public posts | The chart sorts the dates as text and not by time |
| Verdict | keep, 85 points | keep, 81 points |
| Transfer example | None | A scale program sends parcel weights to a label program. Each one passed its own tests. A parcel of 2 kg from the scale gets a label that says 2 g, and the postage is too low. |
| Where the idea stops | None | It does not find the fault when one part is wrong alone, or when the connection loses data because of a network failure. The meaning of the value is then not the problem. |
| Limit of the evidence | vibe_coding-03: The same 2026 survey as `-02`, with a 2025 grey literature review of 518 first-hand accounts naming speed and accessibility as the main motives | No claim. The setup decides. |

### `mid.ts#67`

| | Old | New |
|---|---|---|
| Question | Which plan for the next course rests only on what this result shows? | How does the guide use her 20 minutes to find mistakes that the developer cannot notice? |
| Key | Repeat the knowledge test, to estimate who writes good prompts | She orders ten hikes that she knows, and compares the app with it |
| Strongest wrong answer | Teach how models work, so that the prompts of the students improve | She reads her danger rules again, and corrects the unclear words |
| Verdict | keep, 85 points | keep, 81 points |
| Transfer example | None | A company translates its help pages into Finnish with a tool. One Finnish speaker from the sales team has half an hour. The web team can check links and layout, but nobody in it reads Finnish. |
| Where the idea stops | None | It gives no advice when no person in the team knows the right result, or when two experts can judge the same output and the risk of each fault must set the order. |
| Limit of the evidence | vibe_coding-84: Three small studies: 45 students with ChatGPT on non-coding tasks in 2024, 36 non-major students analyzing data with an LLM in 2025, and a 2026 randomized pilot of 33 master's students in data analytics, a preprint. `prompting-134` holds prompt skill predicting output quality | No claim. The setup decides. |

### `mid.ts#87`

| | Old | New |
|---|---|---|
| Question | Which difference between the two tools is the most likely cause of this gap? | Which extra result makes the comparison of the two versions fair? |
| Key | The first tool runs a paid model of a higher tier | The score of the cheap version after three rounds of corrections |
| Strongest wrong answer | The first tool shows a plan before it writes code | The score of the cheap version on a second page of the farm shop |
| Verdict | reword, 76 points | keep, 81 points |
| Transfer example | None | A team compares two database indexes. The query with index A ran in 40 ms on its fifth run, when the data was already in memory. The query with index B ran in 300 ms on its first run after a restart. The team must choose an index today. |
| Where the idea stops | None | The principle gives no advice when the two candidates cannot get equal help, for example when one tool accepts no follow-up messages. Then the team must compare the total cost of a finished result. |
| Limit of the evidence | vibe_coding-62: E2E-SWE with 13 models in 2026, ViBench in 2026 where no open-weight model passed 12 percent first time, and a 2025 non-technical prompting study with Gemini Pro and GPT-5 | No claim. The setup decides. |

### `senior.ts#7`

| | Old | New |
|---|---|---|
| Question | Which colleague vibe codes in the wider sense, but not in the strict sense? | Which late costume can cost a different amount in the new app? |
| Key | Cem, who corrects a wrong calculation in the generated files by hand | Due on Saturday, and back three days later on Tuesday |
| Strongest wrong answer | Ben, who reads the summary of each change before he accepts it | Due on Friday, and back one week later on Friday |
| Verdict | keep, 85 points | keep, 85 points |
| Transfer example | None | A bakery launches an order app tonight. The request does not say if a discount of 10 percent is rounded up or down to a full cent. Every price in the shop is a whole number of dollars. The owner asks if the launch must wait for an answer. |
| Where the idea stops | None | It gives no help with a gap that nobody noticed, because a person must know the possible readings before they can compare their results. |
| Limit of the evidence | vibe_coding-01: Three qualitative studies of 2025 sessions, videos, interviews and forum posts. The models behind the tools are not named in the abstracts | No claim. The setup decides. |

### `senior.ts#27`

| | Old | New |
|---|---|---|
| Question | Which conclusion of a colleague goes further than these pages allow? | Which event in the next ten years can make an old line of the fridge log wrong? |
| Key | A more detailed request removes the faults that are still there | A new law lowers the highest allowed temperature |
| Strongest wrong answer | The request helped the chat model pages, but blind users can still fail | A move gives one fridge a new place in the settings |
| Verdict | keep, 85 points | keep, 85 points |
| Transfer example | None | An online shop stores only the product number and the quantity of each order. A customer can download an invoice again at any time, and the program takes the price from the present catalog. The shop plans a price increase for next week. |
| Where the idea stops | None | It gives the wrong advice when an old record must follow the present value, for example a contact list that must show the present telephone number of a person. |
| Limit of the evidence | vibe_coding-78: Two 2025 evaluations against WCAG 2.1, of chat models and of AI design tools of that year | No claim. The setup decides. |

### `senior.ts#47`

| | Old | New |
|---|---|---|
| Question | Which cause of the wrong programs does the new rule leave in place? | Which fault can still be in the two hive parts after these checks? |
| Key | The workers lack the terms that the tool can act on | The chart draws an hour with no weight as zero |
| Strongest wrong answer | The workers do not know what their programs must do | The import repeats the last weight while the sensor is off |
| Verdict | keep, 85 points | keep, 81 points |
| Transfer example | None | A team replaces the supplier of its address lookup. The billing service was tested with addresses that all had a postal code. The new supplier's documentation says that it returns some foreign addresses with no postal code. The switch is planned for tomorrow. |
| Where the idea stops | None | It gives no advice about faults that depend on time or volume, such as two parts that work with each value but fail when many values arrive together. |
| Limit of the evidence | vibe_coding-38: A 2024 controlled study of 67 non-programmers, and a 2024 user study of 10 low-code customers editing an app through GPT-4 Turbo. Pre-agent chat tools | No claim. The setup decides. |

### `senior.ts#67`

| | Old | New |
|---|---|---|
| Question | Which pattern do you expect when the survey compares the women with the men? | Which fault can pass the check of the inspector and the check of the developer? |
| Key | Women used the tools less for coding and about equally for brainstorming | A bridge with a crack under ice stands near the bottom |
| Strongest wrong answer | Women used the tools less for coding and less for brainstorming | A bridge with a measured wide crack stands below one with a narrow crack |
| Verdict | reword, 70 points | keep, 85 points |
| Transfer example | None | A warehouse team approves a new label layout, and an API team approves its new order endpoint. The API team notes that it now sends weights in grams. The warehouse team notes that its label printer expects kilograms. Each note is only in the document of its own team, and the launch is tomorrow. |
| Where the idea stops | None | It adds nothing when one person has all the knowledge that the fault needs, such as a login that lets strangers in. Then the check of that one person is enough. |
| Limit of the evidence | vibe_coding-70: A 2025 quantitative study of one of the largest hackathons, and a 2024 survey of 2,692 Norwegian students in which men used chatbots more often and for more kinds of task. Models not named. Self-reported use, not build outcomes | No claim. The setup decides. |

### `senior.ts#87`

| | Old | New |
|---|---|---|
| Question | Which comparison do you pay for, to avoid missing the best agent for your project? | Which trial tests the plan of the agency? |
| Key | All six agents, on 20 finished tasks from your project | Ask the free version for all 16 functions in one app |
| Strongest wrong answer | Places one and two, on 60 finished tasks from your project | Ask the free version for three more functions, one at a time |
| Verdict | keep, 85 points | keep, 96 points |
| Transfer example | None | A clinic plans to let its two evening receptionists scan 900 old paper files in one week on the small office scanner. The day team scanned 900 files on a rented large scanner without a problem. One evening receptionist scanned 10 files on the small scanner without a problem. There is one evening left for a trial. |
| Where the idea stops | None | It gives no usable advice when a full-size trial costs as much as the plan or cannot be undone, such as a one-time data deletion. A smaller trial with a known limit is then necessary. |
| Limit of the evidence | vibe_coding-81: DomainCodeBench with ten LLMs, published 2024 to 2026, and KOCO-BENCH in 2026 with Gemini 2.5 Pro among the models. Complements `-64`, which holds the general-benchmark belief | vibe_coding-62: E2E-SWE with 13 models in 2026, ViBench in 2026 where no open-weight model passed 12 percent first time, and a 2025 non-technical prompting study with Gemini Pro and GPT-5 |

### `staff.ts#7`

| | Old | New |
|---|---|---|
| Question | Which explanation of the approvals does this typical case speak against? | What does the report use in the place of a missing rating? |
| Key | The staff lack the programming knowledge to see the flaws | The rating just before the missing one |
| Strongest wrong answer | The staff look at the final numbers and skip the rest | Nothing, because it leaves the rating out |
| Verdict | keep, 85 points | keep, 85 points |
| Transfer example | None | An AI tool wrote a function that sorts invoices by date and must put the oldest first. The only test uses the dates 01/01, 02/02 and 03/03, and it passes. The team does not know if the function reads the day or the month first. |
| Where the idea stops | None | It gives no advice when the correct result cannot be worked out by hand, for example for a forecast, because then no known number separates the mistakes. |
| Limit of the evidence | vibe_coding-21: A 2025 survey study of marketing and sales professionals, with consistent results for beginners judging generated code and editing prompts in 2024 and 2025 | No claim. The setup decides. |

### `staff.ts#27`

| | Old | New |
|---|---|---|
| Question | Which comparison of accessibility faults does the plan for the live app still need? | Which promise do you make to the repair shop tomorrow? |
| Key | Generated Compose screens and the present screens of the live app | A date for the screens now, and later dates after a trial of the rest |
| Strongest wrong answer | Generated Compose screens with and without a request for accessibility | A date for the whole app, after a trial of the links and the release |
| Verdict | keep, 85 points | keep, 100 points |
| Transfer example | None | A support team tested an AI assistant on 200 questions about opening hours, and nearly all replies were correct. The manager wants to switch it on for opening hours and for refund disputes. No refund dispute was in the test. |
| Where the idea stops | None | Work where a trial costs as much as the work itself, such as a one-time move of an office. The principle then gives no way to commit before the work. |
| Limit of the evidence | vibe_coding-103: One 2026 paper with four studies of seven mobile UI types, with ChatGPT, Sabiá and GitHub Copilot. The same paper found that explicit requests for accessibility often added problems, which agrees with `-78` | vibe_coding-51: Interviews with 22 product team members in 2025, and a 2026 mixed-methods study of 85 surveyed users. Tools of 2025, models not named |

### `staff.ts#47`

| | Old | New |
|---|---|---|
| Question | Who works more like most experienced professional developers work with agents, and why? | Above which month does the chart show the sales of September? |
| Key | Developer A, because she decides how the feature is built | Above July, two months too early |
| Strongest wrong answer | Developer B, because he still writes much of the code himself | Above August, one month too early |
| Verdict | keep, 85 points | keep, 85 points |
| Transfer example | None | A warehouse scale sends the weight of each parcel in pounds, and its own test passes. A new program for postage reads the number as kilograms, and its own test with typed weights passes too. The team plans to go live because both tests are green. |
| Where the idea stops | None | It gives no help when the fault is inside one part, because a comparison of what the two parts assume then finds no disagreement. |
| Limit of the evidence | vibe_coding-39: Field observations of 13 and a survey of 99 experienced developers using agents in 2025, with a 2025 interview study placing developers on a continuum from delegation to co-creation. Models not named | No claim. The setup decides. |

### `staff.ts#67`

| | Old | New |
|---|---|---|
| Question | Which question to the user fits the most likely cause of the wrong programs? | Which users of the tool still have no say about the coding feature in these chats? |
| Key | "Which of these two example lists is the one that you want?" | Women who use the tool for brainstorming and not for coding |
| Strongest wrong answer | "Which data types and which sort order does the list need?" | Women who use the tool for coding and not for brainstorming |
| Verdict | keep, 85 points | keep, 96 points |
| Transfer example | None | A company plans to move its night support to a new time zone. The staff survey has answers from 95 percent of the employees, night staff included. The survey asked only about the canteen and the office furniture. |
| Where the idea stops | None | It gives no advice when a group did speak about the decision but its words are unreliable, for example when staff fear to criticize a manager. Then the subject is right and the honesty of the answers is the problem. |
| Limit of the evidence | vibe_coding-38: A 2024 controlled study of 67 non-programmers, and a 2024 user study of 10 low-code customers editing an app through GPT-4 Turbo. Pre-agent chat tools | vibe_coding-70: A 2025 quantitative study of one of the largest hackathons, and a 2024 survey of 2,692 Norwegian students in which men used chatbots more often and for more kinds of task. Models not named. Self-reported use, not build outcomes |

### `staff.ts#87`

| | Old | New |
|---|---|---|
| Question | Which part of the daily requests tells you most about the cash forecasts? | Why did the short tasks give no warning about the kayak rental app? |
| Key | The requests with many calculations that build on each other | They never test a whole app with all its functions together |
| Strongest wrong answer | The requests with the shortest descriptions of the wanted result | They hide that one lost point adds up over many functions |
| Verdict | keep, 85 points | keep, 100 points |
| Transfer example | None | Two teams each finish a service. Each service passes its own tests against a fake version of the other one. The release manager must decide if these results are enough to release the order flow that uses both services. |
| Where the idea stops | None | It gives no help when a single piece is wrong by itself, for example a function that rounds a price incorrectly. A test of that piece finds the fault faster than a test of the whole. |
| Limit of the evidence | vibe_coding-99: WorkstreamBench, 18 agents on end-to-end finance spreadsheet tasks in 2026. A 2026 study of GPT models on small problem statements and the Wall task, with inconsistent models. A 2025 evaluation of ChatGPT on spreadsheet modeling assessments | vibe_coding-43: RAL-Bench with 16 frontier models in 2026, zero-shot, and Web-Bench in 2025 against a HumanEval Pass@1 of 99.4 percent |

