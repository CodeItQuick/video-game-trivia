# Ten Vibe Coding questions in natural English

This is a draft, and the bank is unchanged. The ideas, the correct answers and the evidence are the same as before. Only the wording is new, and it does not follow Simplified Technical English on purpose.

Try to answer each question before you read the line that starts with "Answer". The old wording is at the end of each question.

## 1. Junior 51

An AI deploys your app. The hosting dashboard says "Running", but you haven't opened the app yet.

What does that status tell you?

- A. Visitors can use the app, though its features still need testing
- B. Visitors can use the app, though the first few may find it slow
- C. The app has started, but it might not be responding to visitors yet
- D. The app is finished, so any problem from here is the server's fault

Answer: C

"It started" and "it's ready to use" are two different things. The status shows that the program launched and hasn't stopped. It could still be waiting on something, or listening at an address no visitor can reach. Deployment is also a weak spot for AI. A 2026 benchmark gave seven models 136 deployment tasks, and the largest group of failures came at the point where the service had to become ready. So you can't yet say that visitors can use the app, whether quickly or slowly. The status doesn't tell you the app is finished either, and it doesn't make later problems the server's fault. Open the app from another computer and try one feature. It's like a restaurant with its lights on: that doesn't mean the kitchen is taking orders.

> Old question: What does this status tell you?
> Old answer: The app started, and nobody knows yet if it answers a visitor

## 2. Junior 39

You've corrected the AI six times in one chat, and the code still doesn't work. A colleague opens a new chat, puts the same information into a single request, and gets working code.

What's the most likely reason the new chat worked?

- A. The AI had learned the goal from your six corrections
- B. The AI puts more effort into the first request of a chat
- C. The colleague told the AI something the old chat had left out
- D. The AI was no longer being influenced by the failed attempts

Answer: D

A chat keeps its failures, and the AI rereads them every time it answers. In the old chat, each new answer came after a pile of wrong versions and corrections, and all that text pulled the AI back toward the same design. The new chat had the same information without the baggage. The AI didn't learn from your corrections, because a new chat doesn't remember the old one. First requests don't get extra effort, and your colleague didn't add anything new. In a study of 120 beginning coders using a 2023 model, beginners often kept extending a failing prompt when starting fresh was the better choice. The study doesn't say why, so the explanation about old attempts is our own conclusion. Writers know the feeling: after six edits of a bad paragraph, a blank page is often faster.

> Old question: What best explains the success of the new chat?
> Old answer: The failed attempts no longer pull the answer to them

## 3. Junior 11

You ask an agent to remove customers who have left. It says they've been removed, and they no longer appear in the list.

Why might their data still be in the system?

- A. The agent may have described its plan before doing the work
- B. The agent may have hidden the records instead of deleting them
- C. The agent may refuse to delete personal data unless you insist
- D. The list may be showing you an older copy of the customer data

Answer: B

An everyday word like "remove" can mean several different things in software, and the AI picks one. It could delete the records, or it could just stop showing them. Both fit what you asked for, and both make the customers disappear from the list. So the agent's report can be honest and still not tell you which one happened. It wasn't describing a plan, because the list has already changed. You can't count on an agent refusing to delete personal data, and this one didn't mention refusing. An older copy of the list would still show the customers. If the difference matters, spell it out: "Delete the records so that nobody can restore them." Ask two colleagues to "get rid of these files", and one will archive them while the other shreds them.

> Old question: Why can their data still be in the system?
> Old answer: To hide a record is also a way to remove it

## 4. Mid 19

An agent reports: "I added code that stops double bookings." A developer tells the team: "Great, so we know double bookings can't happen anymore."

What mistake is the developer making?

- A. Treating what the code is meant to do as proof that it does it
- B. Treating the agent's plan as if the change had already been made
- C. Treating the first step of a fix as if it were the whole repair
- D. Treating a test run by the agent as if a person had tested it

Answer: A

What code is for and what code does are two separate claims. "Code that stops double bookings" tells you the purpose of the change. The agent never says it tried to book the same room twice and saw the second booking refused. The developer turned a goal into a fact. The agent wasn't describing a plan, because it says the code was added. It didn't call this a first step, and it didn't mention a test by anyone. The report is still useful, because it tells you what to try first: book the same room twice and see what happens. Your own check could miss something too, but at least you'd be looking at the app. A pill sold "for headaches" doesn't prove that your headache is gone.

> Old question: What does the developer read into the agent's report?
> Old answer: An observed result, where it names a purpose

## 5. Mid 39

A developer says: "Every time the AI fixes something, we get a different error, so we must be getting closer."

What's wrong with that reasoning?

- A. The new error might be harder to fix than the previous one
- B. The new error means the previous one was never a real problem
- C. The new error might have been caused by the latest fix
- D. The new error can't be fixed until you start a new chat

Answer: C

A different error means something changed, not that things got better. Each fix changes the code. That might reveal an older problem that was hidden before, or it might create a brand new one, and the message alone doesn't tell you which. Ten different errors could be ten steps forward or ten new problems. The next error may well be harder to fix, but you can still be making progress when that happens. The first error was real, because the app did stop there. A new chat can help after a long discussion, but it won't tell you what the new error means. To find out, run the version from before the fix and see if the new problem is already there. If every repair to a leaking pipe moves the leak somewhere else, the repairs themselves may be opening the next hole.

> Old question: What is the flaw in this conclusion?
> Old answer: The new error can come from the last repair itself

## 6. Mid 47

An AI is building an app in two parts. Part one reads invoices, and part two pays them. Part one has passed its tests, and now you're testing part two.

Which input would tell you the most about whether the two parts work together?

- A. A clean sample invoice that the AI wrote for part two
- B. A large batch of invoices with unusual amounts
- C. An empty invoice that part two should reject
- D. The actual output that part one produced

Answer: D

Test the next part with what the previous part really produced. Part one's output shows exactly how it writes a date, a name or an amount. If part two expects something different, you'll find out now instead of after the whole app is built. A sample written by the AI only shows what the AI thinks part one sends. It will probably suit part two perfectly, because the same AI imagined both. Unusual amounts are a good test of the rules inside part two, and an empty invoice is a good test of how it handles bad input. Do both of those as well, but neither one tests the connection between the parts. A dentist works the same way: a crown can match the drawing perfectly, but what matters is whether it fits the mold of your actual tooth.

> Old question: Which input tells you most about how the two parts will work together?
> Old answer: A real result that came out of part one

## 7. Senior 99

You ask an AI to act as a user with poor eyesight and review your page. It gives you a sensible list of problems.

What's the main limitation of this approach?

- A. The AI can spot minor problems but will miss the serious ones
- B. The AI can review the text but has no way to judge the design
- C. The AI can predict where users struggle but never struggles itself
- D. The AI can repeat accessibility standards but add nothing to them

Answer: C

An AI playing a user tells you what users like that tend to say, not what happens when one of them uses your page. Someone with poor eyesight zooms in, loses the menu, and tries another way. They find the problem because it gets in their way. The AI has no tired eyes and no habits that suddenly stop working, so it writes a plausible list. That list is a good start, but it won't surprise you, and surprises are why you test with other people. The AI can name very serious problems, so size isn't the limit. Many models can look at a screenshot, so design isn't the limit either, and the list can include ideas that aren't in any standard. An actor playing a pilot can sound completely convincing, but you wouldn't let them test the plane.

> Old question: What is the limit of this method?
> Old answer: It describes a difficulty, and it does not meet one

## 8. Senior 32

An agent builds a cost estimate in eight stages, where each stage uses the result of the one before. You approve a stage when its result is close to what you expected.

You approve all eight. Why could the final cost still be way off?

- A. The agent may adjust a stage once it knows what you expect
- B. Eight stages are too many for one person to check carefully
- C. The small errors you accepted may add up along the way
- D. The last stage may contain more formulas than the others

Answer: C

"Close enough" at every stage doesn't mean close enough at the end. Each stage starts from the previous result and adds a small error of its own. If those errors all lean the same way, eight small ones become one big one. A 2026 test of 18 agents found that spreadsheet results get worse when a model chains more than a few calculations. That small accepted errors build up like this is our own conclusion. So compare the final number with a total you already know, and be stricter in the early stages. An agent that knows your expected value could steer toward it, but nothing here says that you shared it. One person can easily check eight results, and the number of formulas in the last stage doesn't matter if the error was already there. A compass that's slightly off won't matter for one street, but it will after a full day of walking.

> Old question: You accept all eight stages. Why can the final cost still be far from right?
> Old answer: Small errors that you accept can grow from stage to stage

## 9. Staff 53

After a bad release, a company adds a checkbox to its change form: "I checked the AI's work." Soon every form has the box ticked, but there are just as many bugs as before.

Why didn't the checkbox help?

- A. It applied the same rule to small changes and large ones
- B. It made people say they had checked, not actually check
- C. It relied on the author when a tester should have done it
- D. It arrived too late, after people had formed their habits

Answer: B

You get what a rule asks for, so ask for the thing you want. The company wanted people to look at the app, but the box only asked them to say they had. Ticking it takes a second, and really checking takes an hour. When people are under pressure, the tick survives and the checking doesn't. A large study of chat sessions from 2025 and 2026 found that developers hand the job of validation back to the AI, so "I checked" might even mean "the AI said it was fine". That the checkbox encourages this is our own conclusion. Separate rules for large changes, a dedicated tester or an earlier start could all help, but an empty tick would defeat those too. Ask for something that only exists if someone really looked, such as what they tried and what they saw. A signed cleaning sheet on the door doesn't mean the bathroom is clean.

> Old question: Why did the box change so little?
> Old answer: It asks for a claim about a look, and it gets a claim

## 10. Staff 29

A team requires a written plan with every AI request, and bugs go down. Six months later, the AI is writing the plans too, and the bugs are back.

What went wrong with the rule?

- A. It required a plan before the AI had seen any of the code
- B. It required a plan every time, which slowed down small tasks
- C. It required a document, but the thinking was what had helped
- D. It required plans from developers, but managers know the goals

Answer: C

If you make a rule about a document, a document is what you'll get. Writing a plan helps because someone has to decide what the parts are and what each one needs to prove. Research from 2025 and 2026 found that successful students planned before prompting and reflected on the results. The rule only asked for the visible sign of that work. An AI can produce the sign in seconds, so the plans stayed and the thinking disappeared. That the rule failed this way is our own conclusion, because the research looked at students, not companies. Planning before the AI has seen the code still makes someone think, so the timing isn't the problem. Slower small tasks are a real cost, but they don't explain why the bugs came back. Managers may know the goals, but developers are the ones checking the parts. A perfectly filled-in training diary never made anyone stronger.

> Old question: What went wrong with the rule?
> Old answer: It asked for a document, and the benefit was the thinking
