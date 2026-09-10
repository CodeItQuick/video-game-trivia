# One bank owns a subject, and the ledger that grades its claims decides which

Fourteen quizzes each own one bank. Five of them are converted to categories,
and four hold 400 questions. The three tests that decide a category line all run
inside one bank, so nothing in the model looks across banks. E20 was planned,
filed and committed with a category that duplicated three-fifths of a
neighbouring bank, and a hand read caught it rather than a test.

## What happened

E20 takes DevOps from 40 questions to 400 on five categories. One of the five was
**Reliability & Operations**, holding service level objectives, error budgets,
on-call practice, blameless postmortems and incident practice. Its research
ticket asked for a graded claim on each of those five subjects, starting from
zero.

`domain/src/observability_questions/observability-categories.ts` already declares
**SLOs & Error Budgets**, **Alerting & On-Call Load** and **Incident Response &
Debugging**. That bank holds 400 questions, so those three lines carry 240 of
them. `docs/research/practice/observability.md` grades roughly 24 claims across
the same subjects, plus three folklore rows aimed at exactly those beliefs.

The epic body defended the line by citing QUIZ-127, which drew the boundary as
"`devops_questions` covers deployment and observability covers what happens after
it". That boundary was written before observability was converted. Observability
did not stay on its side of it, and no test noticed.

## Considered options

**Accept the overlap.** Two banks may cover one subject from different angles,
and five duplicate questions of 400 is a little over one percent. Rejected on
the ledgers rather than on the questions. Evidence entered twice in two ledgers
drifts apart, and the second entry is bought with a research pass that has
somewhere better to be. This epic needs 64 new claims, so a pass spent
re-grading observability's is a pass not spent on Release & Change Control.

**Let the bank that named the subject first keep it.** A date lookup, and it
settles this case the same way. Rejected because it rewards conversion order
over subject fit: a bank converted early would keep a subject it holds no
evidence for, permanently.

**Let the role track decide, by asking which branch a candidate would sit.**
Rejected because it returns a tie on the case that needs settling. An SRE
candidate plausibly sits both DevOps and Observability.

**The ledger that grades the claims owns the subject.** Chosen. It is
measurable, it is one grep over `docs/research/practice/`, and it rests on the
thing a depth epic actually spends: graded claims. Observability holds about 24
on this subject and DevOps holds none, so observability keeps it.

## Consequences

**DevOps ships 400 questions with no SLO, error-budget, on-call or postmortem
question, and that reads as a hole.** Anyone who believes SRE is part of DevOps
will look for those questions and not find them. The answer is that the quizzes
are separate branches of a role track, and a candidate who should be asked about
error budgets is sent to the Observability branch.

**Five existing DevOps questions are on the wrong side of the line.** They were
written before either bank was converted. They are rewritten in their own ticket
rather than retagged, because a rewrite changes what a player is asked and a
retag does not.

**The rule is a reading and not a test.** Nothing runs across banks today.
`bank-grid.mjs` takes one bank and `validate-ledger.mjs` takes one ledger. The
rule therefore lives in `CONTEXT.md` under **Bank** and is checked by reading the
neighbouring category files before a line is drawn. A script that compares
declared categories across banks would enforce it, and it is not written.

**The tie-break can be gamed by researching first.** A bank that opens a ledger
on a contested subject before its neighbour does acquires the subject. That is
the intended behaviour: the bank that can support the questions is the bank that
should ask them.
