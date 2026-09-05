# Context

The language this project uses for itself. A glossary, not a specification:
nothing here describes how a thing is built, only what the word means.

## Assessment

**Quiz** — one subject a player can be assessed on. A quiz owns one bank.

**Bank** — the questions behind one quiz, divided into four tiers.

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

## Role tracks

**Role track** — a job title, described as the branches it is made of. Backend
Developer is the first.

**Branch** — one subject inside a role track, keyed to one quiz. A branch names
the branches it builds on, and that ordering is advice: every branch is
startable at any time.

**Unbuilt branch** — a branch named by a role track that has no bank yet.

**Role test** — one sitting that crosses the whole role, drawing its ten
questions from different branches. It is the way into a track. Each answer is
credited to the branch its question came from, not to the role.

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

## Deliberately absent

**No comparison between players.** A player is measured against the threshold of
the branch, never against other players. Percentile ranks were removed for this
reason, on both the branch card and the results screen.
