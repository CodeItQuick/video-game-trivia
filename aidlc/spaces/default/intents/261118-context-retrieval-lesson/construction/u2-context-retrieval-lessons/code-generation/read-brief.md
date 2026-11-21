# Read brief: fresh agent read of one E54 batch

You are a fresh, skeptical reader. Find every string in one batch of lessons that states more than its evidence row supports. Do not edit any file. Report only.

The conductor tells you the worktree path, the ticket, the branch and the lesson ids. Read the files in that worktree:

- `domain/src/lessons/context_retrieval.ts`: only the slot under `// ---- QUIZ-<n>` (your batch). Read every string that a reader sees: titles, hooks, ideas, findings, check and guess questions and answers, reveals, badges, asides, tables, `alt` texts, myth text, detective clues, boss-fight items, ship-it items and apply steps.
- `docs/research/practice/context_retrieval.md`: every row that the batch cites, as a claim or as a myth. Read the claim, the boundary, the grade and the source.
- `.claude/skills/writing-a-lesson/SKILL.md`: only the rules on stating claims, keeping the model generation or year, guess games that show a figure too early, myths, badges and rows that name no model.

The earlier reads of batch 1 found that short strings drop boundaries that the finding text keeps. Read the `alt` texts, table cells, badges, reveals and ship-it items with extra care.

Check:

1. No string states more than its row. Look for a wider population, a stronger causal word, a dropped boundary or modal ("can", "tested", "in one study", the task or benchmark), a number, model or year that the row does not hold, a universal claim, or one study's result given to another study or model set.
2. Each string keeps the model generation or year of its row. Where the row names no model, the text says so and does not suggest one.
3. No page before a guess game shows the figure that the game asks for.
4. Each myth is framed as a belief, uses only its own row's words, and is corrected by a claim of its own lesson.

These defects are known and already filed as QUIZ-779. Do not count them: `-02` years, `-71` GPT-4 against GPT-4o, and `-05` with no year.

Return each finding with: the lesson id, the exact quoted string (short), the row id, what the string states beyond the row, the severity (overclaim: it states more than the row; minor: it can mislead but stays within the row), and a replacement that stays within the row. End with the count of overclaims and minors, then the line `VERDICT: PASS` when there are zero overclaims, otherwise `VERDICT: FAIL`.
