# Pull requests for E109, in order

Each branch sits on the one above it, so open and merge them from top to bottom, each into `main`. Merge them
with a merge commit, because a squash makes every later branch conflict. Each title and text below is ready to paste. In every one of them,
most of the diff under `server/public` and `server/src/domain/dist` is generated.

QUIZ-1419 drops old text from the six lessons. If you want to keep some of it, decide that before you merge
number 9. Number 10 needs it.

Merge all twelve in one sitting. Number 12 fixes a bug that starts with number 2: until it's in, players who were
partway through one of the old lessons come back to the wrong screen.

## 1. `quiz-1407-open-with-a-bet`

**Open a lesson with a bet on a belief**

"What temperature changes" now opens with something a colleague might say: "Turn the temperature down and it gets
smarter." The player picks how much they believe it and locks it in. (QUIZ-1407)

The bet stays in the player's browser and survives a reload. "Reset my progress" removes it.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

## 2. `quiz-1408-first-played-lesson`

**Play the first lesson: what temperature changes**

The lesson is now one you play. You turn the temperature up and down until the belief breaks, make the call for
a teammate, and prove it in three questions. (QUIZ-1408 to QUIZ-1411)

- The lesson list shows the belief under the title, and says 4 minutes.
- The other lessons don't change.
- QUIZ-1422 to QUIZ-1426 hold small defects found on the way.

**Try it:** `?lesson=what-temperature-changes`. Your answers to QUIZ-1412 come from playing this one.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

## 3. `quiz-1413-stop-the-run`

**Play a lesson about stepping in**

In "When to step in", an agent goes wrong halfway through a job, and you stop it as soon as you notice. The belief
is "Leave it alone. It'll notice its own mistake." (QUIZ-1413)

🤖 Generated with [Claude Code](https://claude.com/claude-code)

## 4. `quiz-1414-lesson-skill`

**Teach the lesson skill the new recipe**

`writing-a-lesson` now writes lessons that a player plays. Only the skill changes. (QUIZ-1414)

A fresh agent wrote this lesson from the skill alone, as the test that it works. It isn't in the app, and its toy
isn't built:

- **Title:** Arguing with a model
- **Belief:** "It backed down, so I must have been right." Said after arguing with a chatbot
- **Toy:** a model says that a data import takes about 40 minutes. Tell it "No, 10 minutes" and it agrees. Tell it
  "No, 3 hours" and it agrees again. The import takes 41 minutes. "You won twice. It still took 41 minutes."
- **Study:** In 2025, three leading chat models got pushback on their math and medical answers. They changed more
  than half of them, and some of the answers they dropped had been right.
- **Decide:** Nina's HR bot changed its mind for ten people who argued about their days off, and five of them had
  none. Next time, do they go by its first answer or its last? Neither: look the days up in payroll.
- **You leave with:** A model can back down when it's right. If you two disagree, look it up.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

## 5. `quiz-1415-pull-a-page`

**Play a lesson about the page that did the damage**

In "Which page did the damage", a bot gives a wrong answer about returns, and you pull pages out of its search until
it gets it right. The belief is "Give it more pages. More can't hurt." (QUIZ-1415)

🤖 Generated with [Claude Code](https://claude.com/claude-code)

## 6. `quiz-1416-find-the-target`

**Play a lesson about a grader that repeats itself**

In "When a grader repeats itself", you see ten equal grades and say where the bullseye is. The belief is "It gave
the same grade ten times. It must be right." (QUIZ-1416)

🤖 Generated with [Claude Code](https://claude.com/claude-code)

## 7. `quiz-1417-move-the-lens`

**Play a lesson about where a review makes you look**

In "Where a review makes you look", you read a file that an AI has flagged, and miss the line that it didn't flag.
The belief is "I checked every line the AI flagged. We're good to merge." (QUIZ-1417)

🤖 Generated with [Claude Code](https://claude.com/claude-code)

## 8. `quiz-1418-draw-your-guess`

**Play a lesson about the time that AI saves**

In "Did it save you time?", you draw how much faster the developers in a study were, then see the clock. The belief
is "I'm faster with AI. I can feel it." (QUIZ-1418)

Two of its three questions are about outside experts, whom the lesson never mentions. QUIZ-1423 holds that choice.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

## 9. `quiz-1419-drop-old-text`

**Drop the old text of the six played lessons**

The six lessons still carried the text of their old versions, which nobody could see. It's gone, and a new lesson
needs only the words that a player reads. (QUIZ-1419)

- **What a player notices:** the line about what the lesson does not cover is no longer under the questions. Everything
  else looks the same.
- The domain build now fails when a lesson has a bet and no call to make.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

## 10. `quiz-1420-hold-the-shield`

**Give AI Security its first lesson**

In "Orders hidden in an email", you send 100 emails with a hidden order at a bot, then add a rule, then a gate. The
belief is "We told it to ignore orders in emails. We're covered." (QUIZ-1420)

- The AI Security card says "1 lesson" in place of "Quizzes only for now".
- A player who had finished AI Security now has one lesson to play before it counts as complete, as in every
  subject with lessons.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

## 11. `quiz-1421-next-lessons-note`

**Prepare the choice of the next played lessons**

A note with 35 beliefs for How LLMs Work, the toy that fits each one, what the first seven lessons cost, and a
recommendation. "Your choice" is empty on purpose: that's yours to write. (QUIZ-1421)

🤖 Generated with [Claude Code](https://claude.com/claude-code)

## 12. `e109-review-fixes`

**Fix what the review of the played lessons found**

An adversarial review of the epic found one major defect and 15 minor ones. This fixes all but one, which works
that way on purpose. (E109)

- **The major one:** six lessons went from 9, 10 or 11 pages to 5. A player who was partway through an old one came
  back to the wrong screen, and the lesson could count as complete without being played. Now they start at the bet.
- **The toys:** stopping a run with a key, moving the marker after a click, and a double-click on the shield all do
  what a player expects.
- **On a phone:** no caption or scroll hides a result.
- `docs/notes/2026-12-31-e109-adversarial-review.md` has the full list, and what the review did not cover.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
