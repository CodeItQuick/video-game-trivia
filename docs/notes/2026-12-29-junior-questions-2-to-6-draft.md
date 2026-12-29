# Draft: junior Vibe Coding questions 2 to 6

These drafts are not in the bank. The correct answer is always `c`. Each question keeps the evidence claim of the question
that it replaces, so no lesson loses its question.

## Question 2: judge code that you cannot read

- **Principle:** A result can only be judged against something that did not come from the same app
  (`vibe_coding.check-against-a-known-answer`).
- **Objective:** Explain why a known result lets a developer judge generated code that they cannot read.
- **Wrong belief:** "I cannot read the code, so I need somebody to tell me if it is correct."
- **Claim:** `vibe_coding-75`

**Setup:** An AI wrote a function for you, and you cannot read the code. You want to know if it does what you asked.

**Question:** What helps you most to judge it?

- a: An explanation that the AI gives in simple words
- b: A review of the code by a second AI
- **c: A run on an example that you solved yourself**
- e: A test that the AI wrote and that passes

**Explanation:** If you know the correct result before you run the code, you can judge code that you cannot read. An example that you
solved yourself does not depend on what the AI understood, so a different result shows a fault. One example does not prove that
the code is always correct, but it is evidence about what the code does. An explanation can describe what the AI wanted to
write, and not what the code does. A second AI can find a real fault, but you cannot judge its opinion either. A test from the
same AI can hold the same misunderstanding as the code. In a 2022 study, people who cannot program compared the results of SQL
queries on chosen inputs, and they matched experts at 75 percent accuracy. That this is the best of the four steps is our own
conclusion. The rule also helps with a spreadsheet for a loan: first enter a loan whose payment you already know.

## Question 3: report a fault

- **Principle:** A useful report separates the possible causes. It gives the steps, the expected result and the actual result
  (`vibe_coding.report-the-fault-with-its-facts`).
- **Objective:** Explain which part of a fault report an AI cannot find in the code.
- **Wrong belief:** "The AI can read the whole project, so it can see what is wrong."
- **Claim:** none

**Setup:** An AI agent can read your whole project. You tell it: "The save button does not work."

**Question:** What does the agent need most from you?

- a: What you think causes the problem
- b: What you want it to change first
- **c: What you expected and what happened**
- e: What you know about the button's code

**Explanation:** Tell an AI what it cannot find by itself. The agent can read the code, but the code does not say what you
wanted or what you saw. "Does not work" can mean that nothing happens, that an error appears, or that the wrong data is saved,
and each one has a different cause. Your idea of the cause can help, but a wrong idea sends the agent to the wrong place. A
first change is a guess until somebody knows the cause. The agent can read the code of the button without you. This is
established advice for fault reports, and not a result of a study. The rule also helps at a garage: say "I press the brake and
the car pulls left", and not "the brakes are bad".

## Question 4: from demo to real customers

- **Principle:** A demo shows the app under the conditions of the demo. Real use adds more users, more time and other systems
  (`vibe_coding.list-what-production-adds`).
- **Objective:** Predict where the work goes when an AI demo becomes an app for real customers.
- **Wrong belief:** "The demo works, so the app is almost ready."
- **Claim:** `vibe_coding-52`

**Setup:** An AI built a demo of your app in one day, and the demo works. Now you prepare the app for real customers.

**Question:** What usually takes most of the work?

- a: Writing the screens that the demo does not have
- b: Speeding up the parts that run slowly
- **c: Working out the situations that the demo skipped**
- e: Rewriting the code that the AI made quickly

**Explanation:** A demo shows that the app works for the demo, and real customers bring everything that the demo left out. An
example is two customers who must not see the data of each other. The AI does not know these rules until you find them and say
them. New screens are fast to generate, so they are not the slow part. Speed is one problem among many. If the new code
misses the same situations, a rewrite does not help. In a 2026 report from one team, the effort moved from writing code to finding and
checking rules that the AI had left out. The report covers two systems, so your project can differ. The rule also helps with a
recipe: a dish for four friends is not ready for a restaurant until you plan for allergies and busy nights.

## Question 5: no error message

- **Principle:** A check gives information only about the behavior that it exercises
  (`vibe_coding.name-what-a-passed-check-did-not-see`).
- **Objective:** Explain what a run with no error shows about generated code, and what it does not show.
- **Wrong belief:** "It runs without errors, so it is correct."
- **Claim:** `vibe_coding-74`

**Setup:** An AI writes a script that calculates your monthly costs. The script prints a total and shows no error message.

**Question:** What does that tell you?

- a: The formula does what you asked for
- b: The AI tested the total before it answered
- **c: The computer could run the script to the end**
- e: The script received all of your costs

**Explanation:** Code that runs is not the same as code that is correct. When the computer cannot do a step, an error message
appears. A wrong formula is a step that the computer can do, so it prints a wrong total with no warning. Some AI tools do test
their work, but a quiet run does not show that. A script can also skip a cost without an error. In a 2026 study of eight AI
models, 91 percent of the simulation scripts could be read by the program that runs them. For the most difficult task, only 1
of 80 was fully correct. That study is about scientific scripts, and the step to other code is our own conclusion. The rule
also helps with a letter: a spelling check passes, and the date of the meeting can still be wrong.

## Question 6: two testers disagree

- **Principle:** A report that a feature works is not an observation of the feature
  (`vibe_coding.get-a-check-that-is-independent`).
- **Objective:** Choose the step that makes the reports of two testers comparable.
- **Wrong belief:** "Two testers disagree, so I need a better or a third tester."
- **Claim:** `vibe_coding-36`

**Setup:** Two AI agents test the same app against one requirement: "The dashboard works." One reports a pass, and the other
reports a failure.

**Question:** What do you do first, so that you can trust the next reports?

- a: Give both agents the same model
- b: Add a third agent that decides
- **c: Write down what a user must see**
- e: Give both agents more time to test

**Explanation:** Before you ask if something works, say what "works" looks like. The requirement does not say it, so each agent
decides for itself, and both can be honest. A line such as "The user sees the orders of today" gives them the same thing to look
for. Two agents with the same model can agree on the same wrong meaning. A third agent must guess the meaning too. More time
helps an agent to find more, but it does not settle what counts as a pass. In two 2026 benchmarks of generated web apps, pairs
of evaluators agreed on 31.8 to 93.6 percent of the steps. That a clear requirement is the first thing to correct is our own
conclusion. The rule also helps when two people judge if a room is clean: write "no dust on the shelves" first.
