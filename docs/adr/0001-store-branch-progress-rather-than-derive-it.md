# Store branch progress rather than derive it

Branch progress is the total MMR a player has earned on one branch, and it is
already derivable: `answered_questions` holds one row per player, per branch,
per question, with a `correct` boolean, and every bank is enumerable through
`REGISTERED_QUESTIONER_TYPES`. We store a running total anyway, in its own
table, written as each sitting ends.

## Considered options

**Derive it on read.** Cheaper, and it removes the dependency on QUIZ-142,
because it needs no migration. Rejected: a question key is a hash of the
question's wording, and this project rewords questions deliberately. A reworded
question produces a new key, the old row stops matching, and the derived total
falls. A complete branch then becomes incomplete, with nothing failing and no
error to read.

**Store the total.** Costs migration 008 and waits on QUIZ-142.

## Consequences

The stored total duplicates information that `answered_questions` also carries.
That redundancy is the point, and a future reader must not "fix" it: the two
answer different questions. `answered_questions` records what a player has met,
and rows follow the current wording. The total records what a player has earned,
and must survive the wording changing underneath it.

Progress is stored as an accumulated total, moved by a delta per answer, rather
than recomputed from the rows on each read. That is what makes it immune to the
wording changing: a delta already applied does not go back to look at the
question it came from.

Progress is live and can fall, so completion is stored separately. A branch that
has ever reached its threshold stays complete.
