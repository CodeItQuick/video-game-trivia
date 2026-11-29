# Practice evidence ledgers

Each `<area>.md` here is the evidence base behind one quiz area. A ledger holds:

- **Claims ledger** — the claim, its evidence grade, its boundary conditions, the source numbers it cites, and the questions it backs.
- **Research log** and **Open gaps** — what has been researched and what has not.
- **Sources** — the numbered papers, with links.

The `Questions` column is what connects research to the product. A reference looks like `senior-tester.ts#2:key`: bank file, 1-based question number, role.

| Role | Meaning | Shown to players |
|---|---|---|
| `key` | The evidence behind the correct answer | yes, as "Evidence" |
| `distractor` | Folklore a wrong answer deliberately encodes | yes, as "Common belief, not supported" |
| `d` | The old partial-credit option | no, that option is no longer displayed or scored |

## How claims reach players

`domain/scripts/generate-citations.mjs` reads these ledgers and writes one file for each area to `domain/src/generated/citations/<area>.ts`, with each `_` of the area written as `-`. The entry file `domain/src/generated/practice-citations.ts` merges them into `citationsByStem`, keyed by question stem text. The generator fails when an area file has more than 20,000 lines (QUIZ-843). `TieredQuestioner` attaches the citations to each `Question`, and they travel to the review panel with the explanation.

The ledger is the single source of truth. Never edit the generated file.

Question identity is the stem text, because a bank array carries no file identity at runtime. The generator resolves `#2` to that question's stem when it runs, and **fails** if a reference no longer resolves. A reworded stem therefore breaks the build rather than silently dropping a citation.

## Enabling a new area

Only `software_testing` is enabled today. To add another, no application code changes:

1. **Author the links.** Use the `evidence-based-practice-questions` skill to fill the `Questions` column for that area's banks. This is the real work and the only judgement-heavy step.

   Current state: `agile` has 9 `key` references and is ready for steps 2-4. `code_quality` and `devops` have claims but no question references, so they need step 1 first.

2. **Validate the ledger.**
   ```
   node .claude/skills/evidence-based-practice-questions/scripts/validate-ledger.mjs docs/research/practice/<area>.md
   ```

3. **Preview, then enable.**
   ```
   node domain/scripts/generate-citations.mjs --area <area> --dry-run
   ```
   Read the per-bank coverage. If it looks right, add the area to `ENABLED_AREAS` at the top of `domain/scripts/generate-citations.mjs` and run `npm run generate:citations`.

   Use `--dry-run` for the preview. `--area` without it writes the file, which would replace the enabled areas' output with just that one area.

4. **Verify and commit.**
   ```
   cd domain && npm test -- --run && npm run build && npm run lint
   ```
   Commit the regenerated files in `domain/src/generated/` alongside the ledger change.

## Notes for whoever renders this

- **Folklore claims cite no papers.** Every `distractor`-role claim is graded `folklore` with an empty Sources cell. Render the claim and grade with no source list.
- **The ledger does not record which option carried the folklore.** A reference is `senior-tester.ts#2:distractor`, with no letter, so nothing may say "option b encoded this".
- **Answers are shuffled before display**, so nothing may refer to an option by position.
- **Most questions have no citations.** That is the normal case, not an error state.

## Bank coverage

`npm run check:citations` prints current coverage and fails if the generated file is stale. It runs as part of the domain build, so a stale artifact cannot ship.
