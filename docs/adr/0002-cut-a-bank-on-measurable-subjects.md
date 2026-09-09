# Cut a bank on measurable subjects, and stop calling the fold an evidence valve

A depth epic grows one bank to 400 questions, and every question must key a
claim in that area's evidence ledger. Code quality was planned with six
categories, matching Testing and observability. It ships with **five**, because
the sixth line had a subject the literature does not measure, and because the
"fold" that three earlier epics carried as their escape hatch turns out to buy
almost no evidence at all.

## Considered options

**Six categories, with a fold to five as the exit.** The shape E16, E17 and E18
all used. Rejected here on a count. The sixth line, "Design Rules & Their
Evidence", would hold SOLID, DRY, GoF patterns and Clean Code, and it lands on
**one** keyable claim. Its other four are graded `folklore` or `contested`, and
those may never be keyed. The shortfall is not a research gap. The ledger states
the reason: this area's practitioner literature is assertion, and its
`## Open gaps` names DRY, YAGNI, Law of Demeter and connascence as unreached
*because the query for them returned nothing*. A category whose subject is
constitutionally unmeasured cannot reach a gate of sixteen keyable claims,
however many passes are spent on it.

**Five categories, with the design rules inside Structural Flaws & Design
Rules.** Chosen. A smell is a design rule that was violated, and the smell
literature is the measured half of what SOLID asserts unmeasured. The folklore
rows keep the only role they were ever allowed, as distractors.

## Consequences

**Five is a one-way door.** Merging two categories later is a retag. Splitting
one after a hundred questions carry it is a re-authoring, because every question
needs re-reading against the new boundary and the ledger's `Questions` column
must be rewritten. If a later research pass returns a rich design-rules
literature, that surplus is spent on depth inside the existing line and never on
a new one.

**The fold is not an evidence valve, and no future epic should file one as its
exit.** `claim-budget.mjs` computes `ceil(target / 5)` per category against a
fixed bank total, so six categories gate at 84 claims, five at 80, and four at 80
as well. Folding six to five buys four claims. Folding five to four buys nothing.
The fold moves cells and questions-a-category, which is a real thing to move, and
it does not move the evidence requirement it was written to relieve. E18 carried
a fold and never fired it, which is why this went unnoticed for three epics.

What replaces it is a ratio named in advance. If the supply stalls short of the
gate, the bank ships at up to 5.3 questions a keyable claim, with every claim past
five declaring its facets and the ledger carrying a permanent warning. E16 already
shipped 400 on 79 claims at 5.06 this way. The number is fixed before the epic
starts so that it is a decision already taken rather than an argument in round 4.

**A third test joined `CONTEXT.md`.** A category names a subject and never a
finding. "Practices That Buy Quality" was a candidate line whose name four of its
own seven claims contradict or reframe. A player reads the category name before
the question, so a name that states the answer spoils every question inside it.
