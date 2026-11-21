# Team Allocation

A Bolt is one build pass over a piece of the work that ends in something that runs. A mob is the group of agents that builds a Bolt. Team Formation did not run for the mvp scope, so one AI agent builds every Bolt.

| Bolt | Units | Mob | Human role |
|------|-------|-----|------------|
| Bolt 1: the lesson plan | U1 `u1-lesson-plan` | `aidlc-developer-agent` | Approves the plan note |
| Bolt 2: the lessons | U2 `u2-context-retrieval-lessons` | `aidlc-developer-agent`, with fresh agents for each batch read and for `adversarial-pr-review` | Pushes and deploys |

Inside Bolt 2, the batches after the first run in parallel git worktrees, one agent for each ticket branch (`team-practices.md`).
