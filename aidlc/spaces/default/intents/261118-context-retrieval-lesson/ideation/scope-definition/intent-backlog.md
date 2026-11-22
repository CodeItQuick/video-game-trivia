# Intent Backlog: Context & Retrieval Lessons

Upstream: `ideation/intent-capture/intent-statement.md` and `scope-document.md`. Priority uses MoSCoW.

| ID | Proto-unit | Priority | Depends on | Done when |
|----|-----------|----------|------------|-----------|
| PU1 | Write the lesson plan note in `docs/notes/`: lessons, claims, myths, games, groups and reading order for the 119 claims | Must | — | Each of the 119 claims sits in one lesson, and each lesson has a group and a place in the order |
| PU2 | File the epic in `jira.md`, with one ticket for each batch of three lessons, in reading order | Must | PU1 | The epic and its tickets name every lesson of the plan note, and the backlog validator passes |
| PU3 | Open the area: add `domain/src/lessons/context_retrieval.ts`, wire it into `index.ts`, `groups.ts` and `boss-fight.ts`, and write the first batch | Must | PU2 | The domain build exits 0, the branch lists its lessons, and the first ticket is done |
| PU4 | Write the remaining batches, three lessons a ticket, in reading order | Must | PU3 | Each ticket is done after a fresh agent read against its ledger rows |
| PU5 | Run the pass test over the whole epic | Must | PU4 | The claims script prints 0, every lesson has a group and an order, and the agent read finds no overclaim |
| PU6 | Close the epic: mark the tickets and the epic done, update `NOW.md`, and report to the user | Must | PU5 | The user gets one report at the end of the epic |

## Value Stream

Ledger claim -> plan note -> ticket -> lesson in `context_retrieval.ts` -> lesson list on the branch -> link from each question on the claim.

## Sequencing

Dependency first, then reading order: the plan note and the epic come before any lesson, and the batches follow the reading order of the plan note. [Q5]

## Assumptions & Open Questions

- PU3 to PU5 follow the area-opening steps of QUIZ-753 for How LLMs Work. [assumption]
