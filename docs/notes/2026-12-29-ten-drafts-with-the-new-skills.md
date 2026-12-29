# Ten Vibe Coding drafts with the new skills

Drafts from 2026-12-29, written with the current `designing-learning-objectives`, `sharpening-quiz-questions` and `reviewing-question-clarity` skills. The bank is unchanged. The correct answer is marked with ✓.

## 1. Junior

An AI builds a contact form for your website. You fill it in and press Send, and the page says "Thanks, we got your message!"

**Which part of the form do you now know works?**

- The email that goes to the owner
- The page that shows the message ✓
- The storage that keeps your text
- The check that looks for mistakes

A message on the screen is evidence about the screen. The AI can write a button that shows "Thanks!" without connecting it to anything, and the page would look exactly like this. Storing your text, emailing the owner and checking for mistakes are three separate pieces of work, and any of them could be missing while the message still appears. If you want to know about one of them, look where its result should be: in the stored data, in the owner's inbox, or in what happens when you enter something wrong. In a 2026 benchmark, AI agents that were asked for a website tended to build only the visible part, and fancy visuals hid the missing storage. The same idea applies when an AI builds a dashboard: a chart that says "updated just now" shows that the page can print those words, not that new data arrived.

**Objective:** Explain why a success message on a page isn't evidence that the action behind it happened.

- Insight: A page can announce a result that nothing behind it produced.
- The learner needs to know: A page and the place that stores its data are separate parts.
- Misconception behind "The email that goes to the owner": A success message appears because the message was delivered.
- Misconception behind "The storage that keeps your text": A success message appears because the data was saved.
- Misconception behind "The check that looks for mistakes": A form only thanks you after it has checked your input.
- Claim: `vibe_coding-44`. Principle: `vibe_coding.check-the-data-behind-the-screen`

## 2. Junior

Yesterday you told an AI in a chat to store all prices in cents, and it did. That chat is the only place where the decision is written, and your tool carries nothing over from one chat to the next. Today, in a new chat, the AI writes code that expects dollars.

**Why didn't the AI follow your decision?**

- The AI's memory of your decision had faded
- The AI found dollars a better fit for the code
- The new chat never received your decision ✓
- The AI gave your decision too little weight

An AI can't follow a decision it never received. Your decision exists only in yesterday's chat, and nothing from that chat reached the new one, so the AI had to pick a format itself. Its memory didn't fade overnight, because the new chat never had the decision to begin with. It didn't give your words too little weight either: yesterday, when it had them, it followed them. And it can't have preferred dollars over your decision, because you can only overrule something you know about. Put decisions like this in a file that every new chat gets to read. In one 108,000-line project, agents kept losing track between sessions until the project's knowledge was written down. The step from that project to your price format is our own conclusion. The same thing happens when you hand work to a second AI tool: whatever you only told the first one has to be said again.

**Objective:** Explain why a decision made in one chat has no effect on a new chat that never receives it.

- Insight: An AI can only follow a decision that is in front of it.
- The learner needs to know: A new chat starts without the text of older chats.
- Misconception behind "The AI's memory of your decision had faded": An AI's memory of old chats fades slowly, like a person's.
- Misconception behind "The AI found dollars a better fit for the code": The AI weighed the decision and overruled it.
- Misconception behind "The AI gave your decision too little weight": The AI knew the decision but treated it as a suggestion.
- Claim: `vibe_coding-86`. Principle: `vibe_coding.keep-the-decisions-outside-the-chat`

## 3. Junior

You ask an AI, "Did you test the login page?" It answers, "Yes, and everything works." You see nothing else.

**What would show you that the test really happened?**

- The test tool's own log of the login test ✓
- The same answer from a second AI model
- A longer answer that describes each step
- A statement of how certain the AI is

A claim that something was tested isn't a test. An AI can write "Yes, and everything works" whether or not it opened the page. A log comes from the tool that did the work, so it exists because the test ran. The other three are just more sentences. A second AI can agree without having looked at the page. A detailed description feels convincing, but an AI can write the steps of a test it never ran as easily as a short "yes". And how certain it sounds tells you about its wording, not about your login page. Reviews of practice from 2025 report that builders often hand the checking back to the AI. That its bare word isn't evidence is our own conclusion. It works the same way when an AI says it has read your long contract: ask for the clause about cancellation, and look it up yourself.

**Objective:** Distinguish evidence that a test ran from an AI's statement that it did.

- Insight: Saying that a test ran and running a test are two different actions.
- The learner needs to know: An AI produces text, and some tools can also run code.
- Misconception behind "The same answer from a second AI model": Two AIs that agree are proof.
- Misconception behind "A longer answer that describes each step": A detailed report must come from a real test.
- Misconception behind "A statement of how certain the AI is": An AI's confidence shows whether it did the work.
- Claim: `vibe_coding-06`. Principle: `vibe_coding.get-a-check-that-is-independent`

## 4. Mid

An AI misreads your discount rule and writes code that follows its own version of the rule. It also writes ten tests from that same version, and they all pass. Now it writes forty more tests in the same way.

**What will the forty new tests do?**

- Fail, because they try prices the first ten missed
- Fail, because the AI looks at the rule once more
- Pass, because the first ten corrected the code
- Pass, because they contain the same mistake ✓

A test can't catch a mistake that it shares. Each new test takes its expected result from the AI's version of the rule, and the code follows that same version, so the two agree. New prices don't help, because every one of them is judged by the wrong rule. The AI doesn't go back to your rule for this round either: it writes the new tests from its own version, just like the first ten. And those ten corrected nothing, because they passed and gave nobody a reason to change the code. To catch this, one expected result has to come from outside, for example a discount you worked out yourself. In a 2026 benchmark, AI models that tested their own work more also built more apps that worked, so such tests aren't useless. That they can't see a shared misreading is our own conclusion. It's the same when an AI translates a letter wrongly and then checks the translation against its own summary.

**Objective:** Predict what happens when an AI's tests come from the same misunderstanding as its code.

- Insight: A test can only catch a mistake that it does not share.
- The learner needs to know: A test compares what the code does with an expected result.
- Misconception behind "Fail, because they try prices the first ten missed": Enough tests will eventually reveal any mistake.
- Misconception behind "Fail, because the AI looks at the rule once more": A second round by the same AI removes its first misunderstanding.
- Misconception behind "Pass, because the first ten corrected the code": Tests that pass have made the code right.
- Claim: `vibe_coding-14`. Principle: `vibe_coding.check-against-a-known-answer`

## 5. Mid

An AI writes a description of every photo in a shop, so that blind customers can hear what it shows. It mixes up two of them: the lamp is described as a shoe, and the shoe as a lamp. You run an automatic check that looks for photos without a description.

**What does the check say about these two photos?**

- It fails one, because it finds the mistake only once
- It fails both, because neither text fits its photo
- It passes both, because each photo has a description ✓
- It passes both, because the two texts are well written

A check that asks "is it there?" can't answer "does it make sense?" This one looks for photos without a description, and both photos have one, so it's satisfied. It never compares a text with its picture, so it can't notice that the lamp is called a shoe. It doesn't rate the writing either: "image" or "asdf" would pass just as well. And it can't count a mix-up once or twice, because it doesn't see a mix-up at all. A blind customer would order the wrong thing from a page with a perfect result. A 2026 analysis of 300 AI-made pages found 541 problems of meaning, such as useless picture descriptions, that checkers like this can't see. You'll meet the same gap when an AI writes comments for all your functions: a tool can confirm that each function has a comment, but not that the comment is true.

**Objective:** Predict the result of a check that looks for something being present when its content is wrong.

- Insight: A check that looks for something being there says nothing about whether it makes sense.
- The learner needs to know: Screen readers read out the text description of a picture.
- Misconception behind "It fails one, because it finds the mistake only once": A check sees a mix-up as one mistake in one place.
- Misconception behind "It fails both, because neither text fits its photo": An automatic check compares the description with the picture.
- Misconception behind "It passes both, because the two texts are well written": An automatic check judges the quality of the text.
- Claim: `vibe_coding-73`. Principle: `vibe_coding.name-what-a-passed-check-did-not-see`

## 6. Mid

AI tool A beats tool B by a wide margin in every test of writing single functions. A developer says: "So tool A will also build our whole app better."

**Which evidence is missing from the developer's argument?**

- How the two compare at connecting the parts of an app ✓
- How the two compare at repairing broken functions
- How the two compare when the same tests run again
- How the two compare at writing longer functions

A result only supports conclusions about the kind of work that was tested. Nobody doubts that tool A writes better functions. But a whole app also needs those functions to work together with each other, the screens and the stored data, and no test looked at that. Longer functions are still single functions, and so are broken ones, so both comparisons would add more of the evidence you already have. Running the same tests again would show that the lead is real, but a lead in every test by a wide margin wasn't in doubt. In one 2026 benchmark, none of 16 AI models got above 45 percent on whole applications, while a leading score on a well-known test of single functions is about 99 percent. The same step goes wrong when a tool writes great emails and you conclude that it can run your whole mailing campaign.

**Objective:** Identify the missing evidence when a tool's result on one kind of task is used to predict another kind.

- Insight: A test result only supports a conclusion about the kind of work that was tested.
- The learner needs to know: AI coding tools are compared by giving them the same set of tasks.
- Misconception behind "How the two compare at repairing broken functions": A different task with functions says something about whole apps.
- Misconception behind "How the two compare when the same tests run again": The only possible doubt about a test result is that it was luck.
- Misconception behind "How the two compare at writing longer functions": Harder functions are a stand-in for a whole app.
- Claim: `vibe_coding-43`. Principle: `vibe_coding.judge-a-tool-on-work-like-yours`

## 7. Senior

An AI tester reports 100 bugs in your app. You look into every one: 85 are false alarms and 15 are real, so you fix those 15.

**Which of these do you still not know?**

- What share of the tester's reports were wrong
- How many real bugs the tester found in the app
- How many of the tester's reports you checked
- What share of the app's bugs the tester found ✓

Checking a tester's reports measures its false alarms, not its blind spots. You read all 100 reports, so everything about them is known: 85 percent were wrong and 15 bugs were real. But the share of the app's bugs that it found needs a second number, namely how many bugs the app has in total. The ones it walked past aren't on the list, so the 15 could be all of them or one in ten. To estimate that, plant some bugs yourself and see how many it reports. In a 2025 study, 85 percent of an AI tester's bug reports on 120 websites were false alarms, and in a 2026 study AI models were poor at finding the known bugs in 102 generated apps. It's the same with a spam filter: reading the spam folder shows which good emails it caught by mistake, but not how much spam got through.

**Objective:** Separate what checking a tester's reports reveals from what it can't reveal.

- Insight: Checking what a tester found measures its false alarms, not its blind spots.
- The learner needs to know: A tester can report things that are fine and miss things that are broken.
- Misconception behind "What share of the tester's reports were wrong": You can't judge a tester's false alarms from its own reports.
- Misconception behind "How many real bugs the tester found in the app": False alarms make the number of real finds uncertain too.
- Misconception behind "How many of the tester's reports you checked": A lot of the reports might still be unread.
- Claim: `vibe_coding-76`. Principle: `vibe_coding.name-what-a-passed-check-did-not-see`

## 8. Senior

Your AI agent loads a notes file at the start of every session. One line says: "Store prices in dollars." Last month the team switched to cents. This week the agent writes new code that stores dollars.

**What would have prevented this?**

- Repeating the line in every new request
- Changing the line when the team switched ✓
- Wording the line as a much stricter rule
- Moving the line to the top of the file

A note passes on an old decision as reliably as a current one. The agent did exactly what the line says, so it neither missed the note nor ignored it. That's why the other three would make things worse: a line at the top, a line repeated in every request and a stricter line all push the agent harder towards dollars. Nothing in the file says that the decision is a month old, and the agent has no way to tell. So change the note in the same step as the decision. Notes are still worth having: developers keep plans in files for the AI, and in one large project that's what stopped agents from losing track between sessions. That an outdated note does harm is our own conclusion. The same trap waits in a support bot that still gets last year's refund policy: the more faithfully it follows the text, the more wrong refunds it promises.

**Objective:** Identify the limit of written project notes: they pass on an outdated decision as reliably as a current one.

- Insight: A note carries a decision into every session, but nothing in it says whether the decision still holds.
- The learner needs to know: Some tools load a notes file into every new session.
- Misconception behind "Repeating the line in every new request": The agent went wrong because it needed more reminders.
- Misconception behind "Wording the line as a much stricter rule": The agent went wrong because it did not take the note seriously.
- Misconception behind "Moving the line to the top of the file": The agent went wrong because it overlooked the note.
- Claim: `vibe_coding-86`. Principle: `vibe_coding.keep-the-decisions-outside-the-chat`

## 9. Staff

For a year, a team lets an AI write and change all its code, and nobody reads any of it. Every feature works. Then the AI is unavailable for a week, an urgent change is needed, and nobody knows where to start.

**What would have revealed this problem months earlier?**

- Checking every week that all the features still work
- Letting the AI write a full description of the code
- Measuring how quickly the AI delivers each new feature
- Asking a developer to make one change without the AI ✓

You only notice a missing skill when something calls for it. All year, the AI did the one job that needs an understanding of the code: changing it. One small change by hand would have shown within hours that nobody could do that job. The weekly check would have come back clean, because every feature did work. The AI's speed would have looked fine too, because the AI never needed the team to understand anything. And a description could be useful during the week without the AI, but having it written tells you nothing about whether anyone can use it. In a 2026 experiment with learners, 77 percent of those who let the AI write freely failed a maintenance task once the AI was taken away, against 39 percent of those who had to explain the code as they went. Stretching that to a team and a year is our own conclusion. The same goes for an AI that answers all your customers: let a person take the calls for one day.

**Objective:** Explain why a team can lose the ability to change its own system without any sign, and what makes the loss visible.

- Insight: Lost understanding stays invisible for as long as nothing requires it.
- The learner needs to know: A team can ship working code that nobody on the team has read.
- Misconception behind "Checking every week that all the features still work": An app that works is an app the team can change.
- Misconception behind "Letting the AI write a full description of the code": If the code is described somewhere, the team understands it.
- Misconception behind "Measuring how quickly the AI delivers each new feature": A growing problem would slow the AI down.
- Claim: `vibe_coding-50`. Principle: `vibe_coding.arrange-who-repairs-it-later`

## 10. Staff

An AI agent writes new code by copying the style of the files it finds in your project. One old file ignores errors instead of reporting them, and after a year the agent has done the same in thirty new files. You now correct the old file and nothing else.

**What happens to the flaw in the code that the agent writes next?**

- It keeps appearing, because the thirty files are examples too ✓
- It stops appearing, because the file it came from is correct
- It keeps appearing, because the agent remembers the old file
- It stops appearing, because the agent also corrects its copies

What an agent writes today is what it copies tomorrow. The old file started the flaw, but it isn't the only example anymore: thirty newer files show the agent the same style. Correcting one file leaves thirty-to-one in favor of ignoring errors. The agent won't go back to repair its copies by itself, because nobody asked it to. And it doesn't need to remember the old file, because everything it copies from is sitting in your project. That's good news, since you can fix it: correct the copies as well, or give the agent a rule that outranks the examples. In a 2026 benchmark, seven of nine models did worse when they extended code they had generated themselves. That a single flaw spreads by copying is our own conclusion. The same loop appears when an AI writes help pages from your existing help pages: correct the first wrong page, and its copies still teach the mistake.

**Objective:** Predict why correcting the original example doesn't stop a flaw that an agent has already copied.

- Insight: An agent's output becomes its next input, so a flaw that nobody removes feeds itself.
- The learner needs to know: A coding agent reads existing project files before it writes new ones.
- Misconception behind "It stops appearing, because the file it came from is correct": A flaw has one source, and correcting the source ends it.
- Misconception behind "It keeps appearing, because the agent remembers the old file": The agent carries the flaw in its own memory.
- Misconception behind "It stops appearing, because the agent also corrects its copies": An agent keeps its older files in line with later corrections.
- Claim: `vibe_coding-15`. Principle: new, "Whatever an agent adds to a project becomes part of what it learns from next"
