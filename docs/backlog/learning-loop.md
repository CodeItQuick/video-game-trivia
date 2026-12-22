# Backlog — Learning Loop

Mistakes, spaced repetition and a personal next step. See `README.md` for the
index of all theme files.

Filed on 2026-12-21 from a specification that the user pasted. It held 20 features
under E86, E87 and E88. The tickets below cover all of them, split by value.

**Order.** QUIZ-1170 runs before E82, because an answer that nobody stores is lost.
Then E82 to E85 run. Then the P0 tickets run in this order: QUIZ-1171, QUIZ-1173,
QUIZ-1174, QUIZ-1179, QUIZ-1180, QUIZ-1186, QUIZ-1187. P1 and P2 follow. The user
decided this on 2026-12-21.

**What happened.** On the same day the user set the goal to complete E86, E87 and E88,
so they ran before E82 to E85. They read the compiled banks through one file,
`server/src/question-catalog.js`, and E83 has one place to move.

**Review.** Five fresh agents read the diff for defects. A sixth compared 160 criteria
with the code and found 14 gaps. Four more fresh agents then tried to disprove 29 of the
findings against the code from before the fixes. All 29 stood, six of them only in a
narrower form. Each one is fixed, or filed as QUIZ-1253. The largest: a signed-in player
could claim the history of another account. The refute stage ran after the fixes, with
several findings for each agent.

**Rules for all three epics:**

- There is one history, the `answer_event` table of QUIZ-1170. A mistake, its status,
  a review date, a weak topic and a retention number are all calculated from it. No
  second record can disagree with it.
- Practice and review never change MMR, a tier, a topic pass or a quiz attempt.
- MBTI, Work Style and Leadership are excluded. They have no correct answer.
- A locked paid branch hides its items from every queue and keeps their history.
- An interval is elapsed time. "Today" is the local date of the browser.
- A rule is a pure function in `domain/src`. The caller passes the time in, so a test
  controls the clock.
- Each page works with a keyboard, a screen reader and a phone. It has an empty, a
  loading and an error state. No state depends on color alone.
- A practice or review answer that cannot be saved tells the player, and the player
  can try again. A repeated request never counts twice.
- `interface-review` runs on each change to `frontend/src/`. Each main journey has an
  e2e test.

**Changes to the specification:**

- Reviews follow a claim from the start, not from step 9. On 2026-12-21, 11,345 tiered
  questions cited 3,583 claims. Only 171 claims had one question, and 624 questions
  had no claim. A question with no claim is reviewed by its own key.
- The count of wrong answers is a count over the history, not a field on a mistake.
- The role is not stored on an answer, because two tracks can share a branch.
- "Sufficient data" for a topic is 10 answers. The specification gave no number.
- Progress across a refresh and across devices, the move of guest progress at sign-in,
  the separate completion measures and their explanations shipped in E78 to E81.

---

## E87 — Incorrect Answer Review

A player sees what they got wrong, reads why, and practices it until it is right.

Today `answered_questions` holds one row for each question, with the latest outcome
only. It does not hold the chosen answer or an earlier attempt. The results page
shows each review of one sitting, and that view is gone when the session is gone.
QUIZ-079 brings back up to three wrong questions in a later quiz, but the player
cannot ask for them.

A mistake has one of four statuses:

| Status | Meaning |
|---|---|
| Unresolved | Answered wrong, with no correct answer since |
| Corrected | Answered correctly after the wrong answer |
| Retained | Answered correctly again in a delayed review |
| Reopened | Answered wrong after it was corrected or retained |

**The measure.** A player who gets three questions wrong finds all three later on any
device, practices them, and sees three corrected mistakes. The quiz score does not
change.

### QUIZ-1170 · Keep every answer a player gives
**Type:** Feature | **Priority:** P0 | **Status:** ✅ Done
**Shipped:** 2026-12-21. `server/src/answer-history.js` and migration 015 keep each answer
once for a session and question. ADR 0005 gives the reason. The person applies
migration 015 before the deploy.
**Discovered by:** the user's specification on 2026-12-21, section E87.1. A read of
`answered-questions.js` found that the chosen answer is not stored.

A new `server/src/answer-history.js` follows `answered-questions.js`: one interface,
an in-memory store and a Postgres store. The answer route writes to it beside
`recordOutcome`. No page shows the history yet.

The history stores text as well as the question key, because the key is a hash of the
wording and a reworded question gets a new key.

**Value alone:** no answer is lost from this day, and one query lists the questions
and claims that a player misses.

**Acceptance Criteria:**
- The next free migration makes `answer_event`, with the player, session, quiz type,
  question key, key claim, topic, question text, chosen and correct answer text,
  result, source and time
- The source is `quiz`, `practice`, `review` or `earlier`
- An answer in a role test is stored under the branch that its question came from
- A question with no key claim stores no claim
- A second request for the same session and question adds no row, and a test proves it
- A sitting that the player leaves keeps the answers already sent
- A question that was not answered, and a survey answer, add no row
- Each wrong row in `answered_questions` is copied once as `earlier`, with no chosen
  answer
- `/api/claim` moves the rows, `DELETE /api/me` deletes them, and `schema-check.js`
  lists the columns
- A failed write is logged, and the quiz continues
- ADR 0005 says why this table exists beside `answered_questions`

---

### QUIZ-1171 · List a player's mistakes, each with its explanation
**Type:** Feature | **Priority:** P0 | **Status:** ✅ Done
**Depends on:** QUIZ-1170, QUIZ-1164
**Shipped:** 2026-12-21. `?mistakes` opens `MistakesPage.vue` from the navbar. The rules are in
`domain/src/mistakes.ts`. It reads the compiled banks through
`question-catalog.js`, so it did not wait for QUIZ-1164.
**Discovered by:** the user's specification on 2026-12-21, sections E87.2 and E87.3.

The page opens from the main navigation. Each row opens the same review that the
results page draws with `QuestionReview`.

**Value alone:** a player reads why an answer from last week was wrong.

**Acceptance Criteria:**
- The page shows the number of unresolved and of corrected mistakes
- A row shows the question, its topic and branch, the date of the last wrong answer,
  the number of wrong answers and the status
- An open row shows the chosen answer, the correct answer, the explanation, the
  citations and a link to each lesson that teaches the claim
- A row copied as `earlier` says that the chosen answer was not recorded
- A question that is reworded or retired still shows its stored text
- To open a row changes no status
- Rows load in pages, newest first
- A player with no mistakes sees what the page is for and a link to a quiz

---

### QUIZ-1172 · Filter, sort and search the mistakes
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1171
**Shipped:** 2026-12-21. Role, branch, topic, status, sort and search are in the address of
`?mistakes`.
**Discovered by:** the user's specification on 2026-12-21, section E87.2.

**Value alone:** a player with 200 mistakes finds the five about one topic.

**Acceptance Criteria:**
- The list filters by role, branch, topic and status, and the filters combine
- The list sorts by the last wrong answer and by the number of wrong answers
- A search matches the text of the question
- The address holds the filters, so Back and a reload keep them
- A filter with no result says so, and offers to clear the filters

---

### QUIZ-1173 · Practice open mistakes, and mark them corrected or reopened
**Type:** Feature | **Priority:** P0 | **Status:** ✅ Done
**Depends on:** QUIZ-1171
**Shipped:** 2026-12-21. `PracticePage.vue` and `POST /api/practice`, with sessions in
`practice_session` (migration 016). `practice-route.test.js` proves that a session
changes no MMR, tier, topic pass or quiz attempt.
**Discovered by:** the user's specification on 2026-12-21, sections E87.5 and E87.6.

A practice session is a sitting drawn from unresolved and reopened mistakes. It uses
the play screen of a quiz.

**Value alone:** a player turns a wrong answer into a right one, and sees that it
changed.

**Acceptance Criteria:**
- The mistakes page starts a session of 5, 10, 20 or all open mistakes. A session with
  fewer mistakes than the player asked for uses all of them
- A question shows once in a session, with no sign of the earlier answer
- The answers are shuffled when their order has no meaning, and the result, the
  explanation and the citations match the shuffled order
- Each answer shows its result, explanation and citations at once
- A correct answer changes Unresolved or Reopened to Corrected
- A wrong answer changes Corrected or Retained to Reopened
- A corrected mistake leaves the practice queue and stays in the list
- The page shows the date of each status change, and has no control that sets a status
- The end of a session shows how many mistakes were corrected and how many are open
- A retired question is not asked, and its history stays
- A test proves that a session changes no MMR, tier, topic pass or quiz attempt

---

### QUIZ-1174 · Practice the mistakes of one quiz from its results
**Type:** Feature | **Priority:** P0 | **Status:** ✅ Done
**Depends on:** QUIZ-1173
**Shipped:** 2026-12-21. `SittingMistakes.vue` on the results page. The practice covers the
results, and "Back to your results" shows them again. Each row shows the answer of
that quiz, also after a later practice.
**Discovered by:** the user's specification on 2026-12-21, section E87.4.

The results page already shows the score, the topics and each answer.

**Value alone:** a player corrects a mistake one minute after it happens.

**Acceptance Criteria:**
- The results page has a button that practices the wrong answers of that sitting
- The button names the number of wrong answers
- After practice the player returns to the same results, with the same score
- A perfect score shows a success message and no practice button
- The results page lists the wrong answers, each with its explanation and lessons

---

### QUIZ-1175 · Practice one branch or topic, and continue an unfinished session
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Depends on:** QUIZ-1173
**Shipped:** 2026-12-21. The filters of the mistakes page scope a session. An unfinished
session shows on that page and on the dashboard.
**Discovered by:** the user's specification on 2026-12-21, section E87.5.

**Value alone:** a player prepares for one subject, and an interruption costs nothing.

**Acceptance Criteria:**
- A session can hold the mistakes of one topic, one branch or one role
- A player who leaves a session can continue it at the first unanswered question
- An unfinished session shows on the mistakes page with the number of questions left
- A new session replaces the unfinished one only after the player confirms it

---

### QUIZ-1176 · Mark a mistake retained after a delayed review
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Depends on:** QUIZ-1173, QUIZ-1180
**Shipped:** 2026-12-21. `mistakesOf` marks a mistake retained only for a correct answer in a
review that was due.
**Discovered by:** the user's specification on 2026-12-21, section E87.6.

A correct answer one minute after an explanation shows recognition, not memory.

**Value alone:** the list separates what a player corrected once from what they still
know later.

**Acceptance Criteria:**
- A correct answer to a corrected mistake in a due review changes it to Retained
- A correct answer before the review is due changes nothing
- A wrong answer to a retained mistake changes it to Reopened
- The mistakes page shows the number of retained mistakes

---

### QUIZ-1177 · Practice a claim with a different question
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Depends on:** QUIZ-1173
**Shipped:** 2026-12-21. `questionToAsk` prefers a question that the player never saw. A
question comes first from the quizzes in which the player met the claim, then from
every other open quiz that cites it. A filter on one quiz keeps the practice there.
**Discovered by:** the user's specification on 2026-12-21, sections E87.7 and E88.4.

A player who meets the same question again can remember the answer and not the idea.
Two questions test the same claim when both cite it with the role `key`.

**Value alone:** a corrected mistake shows that the player knows the claim, not the
wording.

**Acceptance Criteria:**
- Practice asks another question on the same key claim, and prefers one that the
  player never saw
- When no other question exists, practice asks the original one
- A claim that a question cites only as a distractor does not count as a match
- A correct answer to a question on another claim changes no mistake
- The history stores the question that was asked and its claim
- A mistake says which question corrected it when that was a different one

---

### QUIZ-1178 · Report a wrong or unclear question
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1171
**Shipped:** 2026-12-21. `QuestionReport.vue` under each review, migration 018, and
`npm run list:reports` in `server/`.
**Discovered by:** the user's specification on 2026-12-21, section E87.3. Final key
reads found wrong keys in most depth epics, so some can still be live.

**Value alone:** a player who finds a wrong key can tell the author.

**Acceptance Criteria:**
- Each question review has a Report control with a reason and an optional comment
- A report stores the question key, the quiz type, the reason, the comment and the time
- A second report of the same question by the same player replaces the first
- One script lists the open reports, with the most reported question first
- The page says that the report was received, and makes no promise of a reply

---

## E88 — Spaced Repetition

A player reviews a claim again just before they forget it.

A review date is calculated from the history of QUIZ-1170, one for each player and
claim. No schedule is stored, so a new interval table needs no migration.

| Result | Next review |
|---|---|
| Wrong answer | 10 minutes |
| First correct answer | 1 day |
| Second in a row | 3 days |
| Third in a row | 7 days |
| Fourth in a row | 14 days |
| Fifth in a row | 30 days |
| Sixth in a row | 60 days |
| Seventh in a row | 90 days |
| Each one after that | 180 days |

**The measure.** A player who answers a question today sees its claim in tomorrow's
review, with a different question where one exists.

### QUIZ-1179 · Schedule each answered claim, and show how many are due
**Type:** Feature | **Priority:** P0 | **Status:** ✅ Done
**Depends on:** QUIZ-1170, QUIZ-1161
**Shipped:** 2026-12-21. `domain/src/review-schedule.ts` holds the one list of intervals. The
dashboard shows the due and the overdue count, and the next date.
**Discovered by:** the user's specification on 2026-12-21, sections E88.1 and E88.2.

A new `domain/src/review-schedule.ts` takes the answers of a player and the time. It
returns each claim with its last review, next review, interval and number of correct
answers in a row.

**Value alone:** a player sees that 12 claims are due, and when the next one is.

**Acceptance Criteria:**
- The intervals follow the table above, from one list that no page repeats
- A wrong answer sets the count of correct answers in a row to zero
- A correct answer before the due time does not lengthen the interval
- A late correct answer counts the next interval from the time of the answer
- To open a lesson or an explanation changes no review date
- The same answers and time always give the same result
- Each interval has a test one second before and at its due time
- The track page shows the number due now and the number overdue by a day or more
- With none due, the page shows when the next review is

---

### QUIZ-1180 · Review the due claims in one session
**Type:** Feature | **Priority:** P0 | **Status:** ✅ Done
**Depends on:** QUIZ-1173, QUIZ-1179
**Shipped:** 2026-12-21. A review is a session with the mode `review`, from the dashboard and
from `?reviews`.
**Discovered by:** the user's specification on 2026-12-21, sections E88.2 and E88.3.

**Value alone:** one click starts today's review, and each answer moves its next date.

**Acceptance Criteria:**
- One button on the track page starts a review of up to 10 due claims
- The most overdue claim comes first. With equal dates, the claim missed most often
  comes first
- A claim shows once in a session, and a future review does not show
- A claim that is answered wrong is due again after 10 minutes. The present session
  does not grow
- The session shows the number of the question and the total
- Each answer shows its result, explanation, citations and lessons at once
- Each answer is saved when it is sent. A player who leaves keeps those answers, and
  the other claims stay due
- A retired question is not asked
- When QUIZ-1177 is done, a review uses the same choice of question

---

### QUIZ-1181 · Choose the length and subject of a review, and pause it
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Depends on:** QUIZ-1180
**Shipped:** 2026-12-21. `PracticeStart.vue` on `?reviews`: 5, 10, 20 or all, with an estimate
at one minute a question.
**Discovered by:** the user's specification on 2026-12-21, sections E88.2 and E88.3.

**Value alone:** a player with five minutes gets a review that fits.

**Acceptance Criteria:**
- The player chooses 5, 10, 20 or all due claims, and sees an estimated time first
- The estimate uses one fixed time for each question, and the page calls it an estimate
- The player can limit a review to one role, branch or topic
- A paused review continues at the first unanswered question, after a reload also

---

### QUIZ-1182 · Keep a schedule when a question changes or retires
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Depends on:** QUIZ-1152, QUIZ-1179
**Shipped:** 2026-12-21. The catalog finds the claim of a question by its key, so this did not
wait for QUIZ-1152. A claim that two quizzes share is in the review of both. The rule
for a question with no claim affects 624 of 11,345 questions.
**Discovered by:** the user's specification on 2026-12-21, section E88.4.

The banks are reworded on purpose, and each new wording has a new key.

**Value alone:** an edit to a question never costs a player their review history.

**Acceptance Criteria:**
- A reworded question on the same claim keeps the review date of the claim
- A claim keeps its schedule while one question with that key claim remains
- A claim with no question left is not due, and its history stays
- A question that moves to another claim starts a new schedule for that claim
- A question with no claim that is reworded starts again, and the ticket records how
  many questions that rule affects

---

### QUIZ-1183 · Show what a review session changed
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Depends on:** QUIZ-1180
**Shipped:** 2026-12-21. The results view of `PracticePage.vue`.
**Discovered by:** the user's specification on 2026-12-21, section E88.5.

**Value alone:** a player sees what they kept, what they lost and when to return.

**Acceptance Criteria:**
- The end of a review shows the correct and wrong answers, with the share in percent
- It shows the number of claims kept and the number that need more practice
- It shows the number still due, and the date of the next review
- The player can read the wrong answers, start another review when claims are due, or
  return to the track
- A review completes no lesson and changes no quiz score

---

### QUIZ-1184 · Show retention for a role, a branch and a topic
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Depends on:** QUIZ-1180
**Shipped:** 2026-12-21. `ReviewsPage.vue` and `GET /api/retention`. A review that can still be
continued is not in the list. One that the player replaced is, with the answers it has.
**Discovered by:** the user's specification on 2026-12-21, section E88.6.

Retention is the correct delayed reviews divided by all delayed reviews. A first
answer to a claim is not a review.

**Value alone:** a player sees whether the study lasts, which no quiz score shows.

**Acceptance Criteria:**
- The page shows retention for the last 7, 30 and 90 days, with both numbers behind
  each percentage
- It shows retention for a role, a branch and a topic
- It shows the claims in review, the claims with five correct reviews in a row, and the
  claims missed three times or more
- It shows how many reviews are due on each of the next seven days
- It lists the completed reviews, newest first
- Fewer than 10 reviews shows "not enough reviews yet", and no percentage
- Each number says how it is calculated

---

### QUIZ-1185 · Set a daily review target
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1181
**Shipped:** 2026-12-21. `StudySettings.vue`, with the choices in `learner_settings`
(migration 017). Reviews turned off also hides an unfinished review. "Mixed review"
stays, because it asks what is not due.
**Discovered by:** the user's specification on 2026-12-21, section E88.7.

**Value alone:** a player who returns to 90 due claims sees a small amount for today.

**Acceptance Criteria:**
- The player sets a daily target and a default session length, and both are kept with
  the account
- The page shows today's reviews against the target, and all due claims beside it
- The player can review more than the target, and nothing extra becomes due
- A missed day removes no review and resets no count
- The player can turn off review recommendations. The history and the dates stay

---

## E86 — Personalized Learning

A player opens the track and knows what to do next, and why.

E78 to E81 already show the next lesson, the lesson and quiz counts and the saved
activity. `lesson-steps.ts` keeps the last step of a lesson in one browser.

The first order of recommendations:

| Order | Condition | Activity |
|---|---|---|
| 1 | An activity is not finished | Continue it |
| 2 | Reviews are overdue | Review them |
| 3 | Recent mistakes are open | Practice them |
| 4 | A topic is weak | Study or practice it |
| 5 | All lessons of a topic are read | Take the topic quiz |
| 6 | The branch is not complete | Read the next lesson |
| 7 | Everything is complete | A mixed review |

**The measure.** A returning player starts a useful activity with one click, and the
page says why it chose that activity.

### QUIZ-1186 · Continue a lesson at its last step on any device
**Type:** Feature | **Priority:** P0 | **Status:** ✅ Done
**Depends on:** QUIZ-1164
**Shipped:** 2026-12-21. Migration 019 keeps the last step and visit. A lesson link that names
no step opens at the saved step. Until the person applies migration 019, a lesson
write does not reach the database.
**Discovered by:** the user's specification on 2026-12-21, section E86.2. A read of
`lesson-steps.ts` found that the step is kept in one browser only.

**Value alone:** a player who stops on a phone continues on a computer at the same
step.

**Acceptance Criteria:**
- The server keeps the last step and the time of the last visit of each lesson
- The track page has one Continue button, for the lesson visited last and not complete
- The button names the lesson, its topic, its branch and the minutes left
- Each role keeps its own lesson to continue
- With no open lesson, the button offers the next activity: the next lesson, then the
  topic quiz that is not passed, then the next topic, then the whole-branch quiz, then
  the next branch
- A completed lesson can be read again, and does not become the lesson to continue
- `/api/claim` moves the step, and the later visit wins

---

### QUIZ-1187 · Show a dashboard with one next activity above the track
**Type:** Feature | **Priority:** P0 | **Status:** ✅ Done
**Depends on:** QUIZ-1173, QUIZ-1180, QUIZ-1186
**Shipped:** 2026-12-21. `LearningDashboard.vue` above the branches of a track, from
`GET /api/learning`. The mistakes, the due reviews and the target are links. The counts
of completed lessons, topics and quizzes are plain text, because nothing is left to do
on them.
**Discovered by:** the user's specification on 2026-12-21, section E86.1.

**Value alone:** a returning player sees one thing to do, and the numbers behind it.

**Acceptance Criteria:**
- The dashboard sits above the branches and names the role
- It shows one primary activity: continue, review, or practice, in the order above
- It shows completed lessons, topics and quizzes, open mistakes and due reviews
- Each number that a player can act on is a link to that activity
- The numbers are correct when the player returns from an activity, with no reload
- A new player sees an introduction and a first lesson, and no row of zeros
- The branches below it work as before
- The dashboard works for a guest and for an account

---

### QUIZ-1188 · Name the weak topics of a player
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Depends on:** QUIZ-1170, QUIZ-1161
**Shipped:** 2026-12-21. `domain/src/topic-strength.ts` and `AnswerAccuracy.vue` on the
progress page. The numbers are 10 answers and 70%, as proposed.
**Discovered by:** the user's specification on 2026-12-21, section E86.3.

A topic is weak when fewer than 70% of its last 10 answers are correct. The last 10
let a topic recover. The number 10 is a proposal, and this ticket confirms it.

**Value alone:** a player sees which topic to study, and not only a score of a quiz.

**Acceptance Criteria:**
- The progress page lists the weak topics, with the weakest first
- Each one shows its share, the number of answers, and links to its lessons and to
  practice
- A topic with no answer says "not started". A topic with fewer than 10 answers says
  "not enough answers yet". Neither one is called weak
- A topic that recovers leaves the list, and its earlier answers stay in the history
- The list is correct after each finished quiz, practice or review

---

### QUIZ-1189 · Recommend the next activity, and say why
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Depends on:** QUIZ-1187, QUIZ-1188
**Shipped:** 2026-12-21. `domain/src/recommendation.ts`. A branch is finished before the next one
starts, so a lesson of the first branch comes before a topic quiz of the second. The
table of this epic orders the kinds inside one branch.
**Discovered by:** the user's specification on 2026-12-21, section E86.4.

A new `domain/src/recommendation.ts` takes the facts about a player and returns the
activities in order. The dashboard then shows its first result.

**Value alone:** a player trusts the suggestion, because it gives its reason.

**Acceptance Criteria:**
- The order follows the table of this epic, and each row has a test
- The same facts always give the same order
- Each activity shows one sentence of reason, an estimated time and a link
- A locked branch or a lesson that does not exist is never recommended
- A branch is recommended only after the branches that it depends on
- The recommendation changes when the player completes an activity
- The player can ignore it and use the track as before

---

### QUIZ-1190 · Dismiss a recommendation for today, or ask for another
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1189
**Shipped:** 2026-12-21. "Show another" and "Not today" on the dashboard.
**Discovered by:** the user's specification on 2026-12-21, section E86.4.

**Value alone:** a player who does not want a quiz now gets a different suggestion.

**Acceptance Criteria:**
- "Show another" shows the next activity in the order
- "Not today" hides an activity until the next local day of the browser
- When every activity is dismissed, the dashboard says so and offers to show them again
- A dismissal changes no review date and no mistake

---

### QUIZ-1191 · Follow a path that starts with the weak topics
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1189
**Shipped:** 2026-12-21. The Path choice in the study settings, and `personalPath`. When only
known topics are left, the path offers them, because their quizzes open the next
branches.
**Discovered by:** the user's specification on 2026-12-21, section E86.5.

**Value alone:** an experienced player goes to their gaps and skips what they know.

**Acceptance Criteria:**
- The player chooses the recommended order or the personal path, and the choice is kept
- The personal path puts weak topics first and respects the branches that each branch
  depends on
- Each topic says why it is in its place
- A topic with 10 or more answers and at least 70% of the last 10 correct shows as
  known, apart from its lesson completion
- The player can go to any open topic. A skipped lesson is not marked complete
- To change the path loses no progress

---

### QUIZ-1192 · Show answer accuracy apart from completion
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Depends on:** QUIZ-1170
**Shipped:** 2026-12-21. `AnswerAccuracy.vue`. The two proofs are in
`quiz-attempts-route.test.js`.
**Discovered by:** the user's specification on 2026-12-21, section E86.6.

E79 shows completion and quiz scores apart, and says how each is calculated. It does
not show the share of all answers that are correct.

**Value alone:** a player who read every lesson can still see that the answers are
weak.

**Acceptance Criteria:**
- The progress page shows accuracy for the branch and for each topic, with both numbers
  behind the percentage
- Accuracy counts quiz answers, and leaves out practice and review
- A branch with no answer shows "no answers yet", and not 0%
- The page says how accuracy is calculated
- A test proves that a second try of a quiz does not raise the number of quizzes taken
- A test proves that a lesson that does not exist cannot stop a branch at less than 100%

---

### QUIZ-1193 · Reset my progress
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1170
**Shipped:** 2026-12-21. The reset in the study settings, and `POST /api/progress/reset`.
**Discovered by:** the user's specification on 2026-12-21, shared criteria.

Today the only way to start again is to delete the account, or to clear the browser as
a guest.

**Value alone:** a player starts again and keeps the account and the subscription.

**Acceptance Criteria:**
- The control says what it deletes and that it cannot be undone, and asks the player to
  confirm
- It deletes the answers, lessons, topic passes, tiers, branch progress and results of
  that player
- It keeps the login and the subscription
- It works for a guest and for an account, and never for another player
- When one part fails, the page says so, and a second try completes the reset

---

## Summary Table

| ID | Title | Epic | Priority | Complete? |
|----|-------|------|----------|-----------|
| QUIZ-1170 | Keep every answer a player gives | E87 Incorrect Answer Review | P0 | Yes |
| QUIZ-1171 | List a player's mistakes, each with its explanation | E87 Incorrect Answer Review | P0 | Yes |
| QUIZ-1172 | Filter, sort and search the mistakes | E87 Incorrect Answer Review | P2 | Yes |
| QUIZ-1173 | Practice open mistakes, and mark them corrected or reopened | E87 Incorrect Answer Review | P0 | Yes |
| QUIZ-1174 | Practice the mistakes of one quiz from its results | E87 Incorrect Answer Review | P0 | Yes |
| QUIZ-1175 | Practice one branch or topic, and continue an unfinished session | E87 Incorrect Answer Review | P1 | Yes |
| QUIZ-1176 | Mark a mistake retained after a delayed review | E87 Incorrect Answer Review | P1 | Yes |
| QUIZ-1177 | Practice a claim with a different question | E87 Incorrect Answer Review | P1 | Yes |
| QUIZ-1178 | Report a wrong or unclear question | E87 Incorrect Answer Review | P2 | Yes |
| QUIZ-1179 | Schedule each answered claim, and show how many are due | E88 Spaced Repetition | P0 | Yes |
| QUIZ-1180 | Review the due claims in one session | E88 Spaced Repetition | P0 | Yes |
| QUIZ-1181 | Choose the length and subject of a review, and pause it | E88 Spaced Repetition | P1 | Yes |
| QUIZ-1182 | Keep a schedule when a question changes or retires | E88 Spaced Repetition | P1 | Yes |
| QUIZ-1183 | Show what a review session changed | E88 Spaced Repetition | P1 | Yes |
| QUIZ-1184 | Show retention for a role, a branch and a topic | E88 Spaced Repetition | P1 | Yes |
| QUIZ-1185 | Set a daily review target | E88 Spaced Repetition | P2 | Yes |
| QUIZ-1186 | Continue a lesson at its last step on any device | E86 Personalized Learning | P0 | Yes |
| QUIZ-1187 | Show a dashboard with one next activity above the track | E86 Personalized Learning | P0 | Yes |
| QUIZ-1188 | Name the weak topics of a player | E86 Personalized Learning | P1 | Yes |
| QUIZ-1189 | Recommend the next activity, and say why | E86 Personalized Learning | P1 | Yes |
| QUIZ-1190 | Dismiss a recommendation for today, or ask for another | E86 Personalized Learning | P2 | Yes |
| QUIZ-1191 | Follow a path that starts with the weak topics | E86 Personalized Learning | P2 | Yes |
| QUIZ-1192 | Show answer accuracy apart from completion | E86 Personalized Learning | P1 | Yes |
| QUIZ-1193 | Reset my progress | E86 Personalized Learning | P2 | Yes |
