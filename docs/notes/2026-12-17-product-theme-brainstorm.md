# Product theme brainstorm, 2026-12-17

This note records a run of the `product-management:product-brainstorming` skill
on five new themes. The themes came from the closed-ticket pattern in
`docs/backlog/`. The note lists ideas. It decides nothing.

## Frame

- The product vision is evidence-graded banks, licensed to vendors
  (`docs/backlog/README.md`).
- The owner finishes work that repeats on a written procedure. Bank depth closed
  284 of 292 tickets.
- The owner does not finish work that needs a buyer. Bank Licensing is at 0 of 1
  and HR Dashboard is at 0 of 4.
- A good idea here repeats, uses the ledgers, and starts with no new store.

## Ideas

Each theme has one idea that does the opposite and one idea that removes
something.

### 1. Machine checks for bank content

Question: how can a machine tell that a key is true?

- **Blind key check.** A fresh agent gets the stem, the options and the ledger
  row, with no key. A different pick flags the question.
- **Options-only check.** An agent gets the options and no stem. A correct pick
  shows a guessable answer, which is the defect of QUIZ-227.
- **Shared-stem check.** A script finds each stem that two banks share, which is
  the defect of QUIZ-247.
- **Subject overlap check.** A script compares the `*-categories.ts` files of all
  banks. `NOW.md` says that no script checks this.
- **Bank report card.** Each bank shows its check results on the public site.
- **Proof at write time (the opposite).** Each new question quotes the ledger row
  for its key. The build rejects a question with no quote.
- **Prune (the removal).** A question that fails two checks leaves the bank. The
  count of 400 is a target, not a rule.

### 2. Ledger upkeep

Question: how can a ledger stay true after the research moves?

- **Research rerun.** A procedure searches again for each claim of one ledger and
  reports each grade that changes.
- **Row date.** Each ledger has one `Last researched` date. A date on each row
  lets the build warn about an old row.
- **Impact report.** When a grade changes, a script lists the questions and
  lessons that cite the row.
- **Evidence change log.** A public page lists the claims with a changed grade.
- **Folklore watch.** A report lists each folklore row that gained evidence.
- **Editions (the opposite).** Each ledger freezes as a dated edition. No upkeep
  occurs between editions.
- **Retire (the removal).** A weak claim leaves the ledger, and no new search
  occurs for it.

### 3. Claim mastery

Question: how can a player see which claims they know?

- **Missed-claim sitting.** A sitting draws from the claims that the player
  answered wrong.
- **Claim map.** A grid for each branch shows each claim as right, wrong or
  unseen.
- **Confidence score.** The player gives a confidence score with each answer. The
  results name each claim that the player got wrong with high confidence. The
  belief audit of QUIZ-082 names only the folklore answers.
- **Track belief audit.** One belief audit covers all sittings of a track.
- **Pre-test (the opposite).** Ten questions find the weak claims, and the
  results list the lessons to read. Nothing persists.
- **Claims, not a score (the removal).** The results drop the MMR number and show
  the claim list in its place.

### 4. Agent code quality kit

Question: how can the checks of this repository help another repository?

- **Rule pack.** `eslint-plugin-ai-feedback` gets one page for each rule.
- **Test validator package.** `validate-tests.mjs` becomes an npm package.
- **Skill pack.** `writing-tests`, `verifying-tests` and `adversarial-pr-review`
  become one plugin.
- **Graded skills.** Each skill gets an evidence grade from its eval runs, as a
  ledger claim does. `docs/notes/` already holds the eval reports.
- **Stop hooks.** The hook of QUIZ-926 ships as a kit.
- **Teach, not ship (the opposite).** The checks become a branch of the
  AI-Assisted Developer track, with a ledger, a bank and lessons.
- **Dead skill finder (the removal).** The tool of QUIZ-933 finds the skills that
  never fire, and the owner deletes them.

### 5. Lessons as articles

Question: how can a lesson reach a person who never opens the app?

- **Group article.** One lesson group becomes one article.
- **Folklore post.** One folklore row becomes one short post: the belief, the
  evidence and the verdict.
- **Claim card.** One claim becomes one image with its grade and its sources.
- **Branch book.** One branch becomes one dated PDF.
- **Article first (the opposite).** The owner writes the article, and the lesson
  comes from it.
- **Row only (the removal).** The site publishes the ledger row with no prose.

## Challenges

1. The filter "needs no buyer" hides a risk. Each theme adds supply. The open
   question of the vision is demand, and almost no idea tests it. Only the
   folklore post, the claim card and the bank report card reach a person outside
   the repository.
2. Claim mastery needs a record for each player. The vision removed those
   records. E46 and E63 already store lesson progress and topic passes, so the
   vision and the code disagree.
3. An agent wrote the questions, and an agent checks them. The two can share one
   blind spot. The key reviews of E34 to E37 still found 18 wrong keys, so an
   agent read does find them.
4. Ledger upkeep is early. The security ledger is three months old, and the AI
   ledgers are younger. No claim is known to be stale.
5. The vision keeps the pipeline and does not sell it. The kit holds code checks
   and no bank procedure, but the owner must draw that line.

## Top three

| Idea | Why it wins | Largest unknown | Cheapest test |
|------|-------------|-----------------|---------------|
| Blind key check | The key is the product, and wrong keys are a known defect. | The rate of false flags. | Run the check on the 18 wrong keys from git history and on 50 good keys. Count both results. |
| Folklore post | It is the only cheap idea that tests demand, and it repeats. | Whether a reader cares. | Write three posts from three folklore rows. The owner publishes them. |
| Confidence score with the pre-test | It measures the gap between belief and evidence, which is the claim of the product. It needs no store. | Whether the score changes what a player reads. | Add the score to one quiz in a prototype. |

## Set aside

- **Ledger upkeep.** First search again for ten rows of the oldest ledger and
  count the changed grades. If no grade changes, wait.
- **Agent code quality kit.** The rule pack waits on the push of QUIZ-913. Graded
  skills is the part to keep.
- **Editions and the branch book.** Each one needs a buyer.

## Open questions for the owner

- Is the product idea for a learner, a vendor or a developer who uses agents?
- Is a theme with no buyer a product idea, or is it more pipeline?
