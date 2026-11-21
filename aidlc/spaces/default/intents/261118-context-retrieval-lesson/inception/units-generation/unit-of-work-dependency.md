# Unit Dependencies

Upstream: `unit-of-work.md`, `inception/requirements-analysis/requirements.md`.

## Dependency DAG

- U2 `u2-context-retrieval-lessons` depends on U1 `u1-lesson-plan`. Each lesson batch writes the lessons and claims that the plan note assigns, and each ticket comes from the epic that U1 files.
- U1 depends on no Unit.

```mermaid
graph LR
  U1[u1-lesson-plan] --> U2[u2-context-retrieval-lessons]
```

Text fallback: u1-lesson-plan, then u2-context-retrieval-lessons.

```yaml
units:
  - name: u1-lesson-plan
    kind: spec
    depends_on: []
  - name: u2-context-retrieval-lessons
    kind: library
    depends_on: [u1-lesson-plan]
```

## Integration Points

- **Shared data:** the plan note names the claim ids of each lesson. U2 reads them, and the claims script checks them against the ledger `docs/research/practice/context_retrieval.md`.
- **Shared file:** the epic in `jira.md`. U2 marks its tickets done.
- **Human checkpoint:** the person approves the plan note between U1 and U2 (FR2.3).

## Parallel Development Opportunities

None between Units: the DAG is a chain. Inside U2, the lesson batches after the first ticket can run in parallel worktrees (FR4.1).
