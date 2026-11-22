# Risk and Sequencing Rationale

A Bolt is one build pass over a piece of the work that ends in something that runs.

## Order

Bolt 1 (U1, the plan), then Bolt 2 (U2, the lessons). The Unit DAG is a chain, so this is the only topological order. No scoring model (for example WSJF, a value-against-size score) is needed, because no choice of order exists.

## Risk-First Inside Bolt 2

The person chose a risk-first order inside Bolt 2 (Cohn's risk-first argument): [Q1]

1. **Overclaims.** A fresh agent reads the first batch before any parallel batch starts. E44 needed about 95 sentence fixes after two reads, so an overclaim pattern copied into parallel batches costs the most.
2. **Merge conflicts.** Every batch appends to `context_retrieval.ts`, and each carries a rebuilt `server/src/domain/dist`. Each batch merges as soon as it is done, so each conflict covers one batch only.
3. **Claim coverage.** The claims script runs after each merge, so a claim that no lesson holds shows at that merge, not at the epic close.

## Deviations From the DAG

None.
