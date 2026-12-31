# Context

The language this project uses for itself. A glossary, not a specification:
nothing here describes how a thing is built, only what the word means.

## Assessment

**Quiz** — one subject a player can be assessed on. A quiz owns one bank.

**Bank** — the questions behind one quiz, divided into four tiers.

**The bank boundary, added 2026-09-10.** Two banks may not both own a subject.
The three tests for a category line all run inside one bank, so none of them can
see a neighbour. Before a line is drawn, read the category file of every
neighbouring bank.

When two banks want one subject, it belongs to the bank whose ledger already
grades its claims. That is measurable, and it is the only tie-break that is.

E20 drew "Reliability & Operations" for DevOps, and observability already held
SLOs & Error Budgets, Alerting & On-Call Load and Incident Response & Debugging
at 400-question depth, against roughly 24 graded claims. DevOps held zero, so
observability keeps the subject. See `docs/adr/0003-one-bank-owns-a-subject.md`.

**Tier** — one of four difficulty steps in a bank: easy, medium, hard, extreme.
Every question belongs to exactly one tier.

**MMR** — what one question is worth. A harder question is worth more. MMR is
set per question, and the scale is a property of the bank rather than of the
project: the top tier is worth 400 in most banks and 2,000 in Code Quality. Two
banks are therefore not comparable by raw MMR.

**Sitting** — one attempt at a quiz, from the first question to the result. A
sitting asks ten questions.

**Question key** — the identity of a question, taken from its wording rather
than its position, so it survives a bank growing.

**Category** — a subject inside one bank, and the unit a player picks when they
choose what a sitting covers. A bank has five or six, and a player may pick two.

A category is a subject, never a difficulty band. Every category carries
questions in all four tiers, so choosing one narrows what a sitting is about and
never how hard it is. "Distributed systems" is not a category, because it only
exists at the top of a bank; it is a staff-tier question inside a category that
also has a junior one.

**The test for a line, added 2026-09-08.** A category is a good line when you can
name its entry-tier question and its top-tier question. If you cannot name the
entry version, the line is a difficulty band and not a subject.

**The second test, added 2026-09-08.** A line named after a tool, a signal type
or a product decomposes the tooling and not the subject. It is not a category,
however cleanly it passes the rung test.

The rung test alone lets these through. Observability's three pillars — logs,
metrics and traces — each carry a real entry rung and a real top rung, and they
are still the wrong lines, because they group questions by which tool emits the
answer rather than by what the practitioner is asking. A bank cut that way offers
a player a menu of tools when the subject is a set of problems. The same trap
waits in any bank with recognisable products in it.

**The third test, added 2026-09-09.** A category names a subject and never a
finding. A player reads the name before the question, so a name that states the
answer spoils every question inside it.

Code quality found this. "Practices That Buy Quality" was a candidate line, and
four of the seven claims under it contradict or reframe the name: pair
programming did not deliver in industry, review outcomes are knowledge transfer
rather than defect finding, and on simple tasks pairing buys speed at the cost of
quality. The line is real and the name argued one side of it. "Working Practices
& Their Effect" names the same subject and settles nothing.

This test matters most in a bank that exists to correct belief, which is every
bank keyed to a ledger with folklore rows in it.

**Five or six, added 2026-09-11.** The count is the number of subjects the
ledger grades, and never a number chosen first. A merge is refused when it puts
two subjects in one line, or when it puts a line three times the size of its
thinnest neighbour. Agile drew six because its claims fall into six clusters,
and DevOps drew five for the same reason.

Whether the questions span today is a different matter and is not the test. A
bank authored one tier at a time carries holes in the grid no redraw can close,
because the holes are missing questions rather than a wrong boundary. Drawing
architecture's lines found this: every candidate cut of that bank had empty
cells, and one candidate, "Evidence & Practice in Architecture", sat entirely in
the top tier. The test caught it and the spread could not have.

The interface calls a category a **topic** — "Choose topics" — and the two words
mean the same thing to a player. Prefer "category" in code and "topic" on screen.

**Tag** — a free descriptive label a question carries beside its category, such
as "async waits". It sharpens the feedback on a results screen. Nothing selects
on a tag, and a bank does not police its tag vocabulary.

**Pickable** — a category the player can still be asked a full sitting from,
counting only questions they have not already answered. A category that cannot
fill a sitting is shown and not offered, because a choice that refuses after it
is made is worse than a choice that was never there.

A bank with no categories yet offers no picker at all. Falling back to its
tags was tried and reverted: thirty labels, most of them on a single
question, is a list to read rather than a choice to make. The banks are
converted one at a time, and each one gains its picker on the day it is.

**The Software Testing categories** — the first bank converted, and the shape
the other thirteen follow:

| Category | Covers |
|---|---|
| Test Design & Structure | Arrange-Act-Assert, fixtures, assertions, edge cases, test smells |
| Test Isolation | mocks, stubs, test data, shared state, order dependency |
| Coverage & Mutation | what a suite proves, coverage as a target, mutation score |
| Flakiness & Reliability | async waits, determinism, quarantine, retries, trust in the suite |
| Strategy & Levels | the pyramid, TDD, exploratory, integration against unit |
| Testing in CI & Distributed Systems | test selection and prioritisation, contract testing, microservices |

**Test Isolation** was called Test Doubles & Isolation until 2026-09-07. Order
dependency sat under Flakiness, but a test that fails depending on what ran
before it is a test that is not isolated, and the failure is the same one a
missing double causes: something outside the test decided the result. The two
halves are isolation from a dependency and isolation from another test.

## Role tracks

**Role track** — a job title, described as the branches it is made of. Backend
Developer is the first.

**Branch** — one subject inside a role track, keyed to one quiz. A branch names
the branches it builds on, and that ordering is advice: every branch is
startable at any time. A player reads "subject" for it, never "branch", which
a developer can take for a Git branch (QUIZ-1404).

**Unbuilt branch** — a branch named by a role track that has no bank yet.

**Role test** — one sitting that crosses the whole role, drawing its ten
questions from different branches. Each answer is credited to the branch its
question came from, not to the role.

**Changed 2026-10-03.** The role test used to be "the way into a track". A
player reached the track from a catalogue, so the test was the first thing they
could press. The track is now the page the application opens on, and it draws
every branch, so the test is one way in among thirteen.

**Reachable quiz, added 2026-10-03.** A quiz a player can start. A quiz is
reachable when a branch names it, or when a role track names it as its role
test. Nothing else makes a quiz reachable.

Reachability used to be a flag on the catalogue the player chose from. The
catalogue is gone, and the tracks are the only way in, so the flag described a
screen rather than the domain.

**Unplaced quiz** — a quiz that no branch names and that no role track names as
its role test. The mirror of an unbuilt branch: a bank with nobody asking for
it, rather than a branch with nothing behind it. An unplaced quiz is not
reachable, so no player can start it and no browser test can reach it.

## Measuring a branch

**Progress** — the net MMR a player has earned on one branch, across every
sitting. Each question the player has met contributes once: its MMR while the
latest answer is correct, and its MMR subtracted while the latest answer is
wrong. A question answered wrong and later answered right stops subtracting and
starts adding.

Progress is counted net because every question offers four answers. Counting
only correct answers puts a quarter of a bank within reach of guesswork, which
is more than most thresholds ask for.

Progress is live. It rises when a player answers something they had wrong, and
it falls when they lose something they had. It is one honest number rather than
a best-ever mark, so it never stalls silently.

Progress never falls below zero. A wrong answer subtracts only what is there to
subtract, so a player at the floor who answers correctly moves at once. Zero
after a poor sitting is not the same state as a branch the player has never
started, and the two read differently.

**Threshold** — the progress at which a branch is complete. It is relative to
the bank, not absolute: six times the MMR of that bank's top tier. Six top-tier
questions' worth of correct work, whatever that bank's scale is.

**Rung** — where a player stands on a branch, named as a quarter of the
threshold: Junior, Mid-Level, Senior, Staff. A rung is a position on the way to
completion and says nothing about how often the player answers correctly.

**Complete** — a branch whose progress has ever reached its threshold.
Completion is permanent: it survives progress falling afterwards, and a complete
branch stays startable.

**Exhausted branch** — a branch whose bank holds too few unseen questions to
fill a sitting. An exhausted branch recycles its whole bank, so a player below
the threshold always has a sitting available and can never be stranded.
Recycling grants nothing on its own, because a question contributes once, by its
latest outcome.

## Study

**Lesson, added 2026-11-08** — a page of 600 to 900 words that teaches one
mechanism from graded ledger claims of one bank. A lesson stores claim ids, not
questions, and it never shows question text. A sitting never shows a lesson.
The `writing-a-lesson` skill writes each batch.

**A score measures study as well as prior knowledge.** A player can read a lesson
before a sitting, and a lesson teaches the claims that key the questions. The
user accepted this on 2026-11-07.

## Deliberately absent

**No comparison between players.** A player is measured against the threshold of
the branch, never against other players. Percentile ranks were removed for this
reason, on both the branch card and the results screen.
