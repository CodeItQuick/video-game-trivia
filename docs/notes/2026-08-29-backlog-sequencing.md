# Backlog sequencing

**2026-08-29.** What order to work `jira.md` in, and where process skills get
extracted along the way.

## The backlog status column is wrong in both directions

Verified against the code, not the table:

| Ticket | Says | Actually |
|---|---|---|
| QUIZ-016 Author Code Quality bank | No | Done — `code_quality_questions/` holds 40 questions across 4 tiers |
| QUIZ-024 Build Code Quality quiz | No | Done — `code-quality` is registered in `quizRegistry` |
| QUIZ-047 Author Software Testing bank | No | Done — `software_testing_questions/` holds 40 across 4 tiers |
| QUIZ-048 Build Software Testing quiz | No | Done — `software-testing` is registered |
| QUIZ-010 Author System Design bank | Yes | Fails its own criterion: 7 questions carry one tag, not two |

Eleven quizzes are registered. The only genuinely outstanding quiz work is
Leadership (QUIZ-017 + QUIZ-025); there is no leadership bank on disk.

Reconcile the summary table before planning off it, or something gets built
twice.

## Everything left is one spine plus loose ends

QUIZ-026/027 (storage) block QUIZ-028, which blocks QUIZ-029, QUIZ-032,
QUIZ-035, QUIZ-036, QUIZ-037, QUIZ-038, QUIZ-041 and QUIZ-042.

**Nine tickets wait on one decision nobody has made.** E6 candidate UX, E8
anti-cheat and E10 infrastructure are independent and can move at any time.

## Order

> **Amended 2026-08-29:** CI (QUIZ-044) was the original step 1 and is now
> skipped by decision — not wanted yet. The reasoning below still stands as the
> argument for picking it up later: four validators exist and none runs unless
> someone remembers, so until CI lands the gates are only as good as the habit
> of running them. Revisit when more than one person commits, or when a missed
> gate costs something.

1. **Prove `adding-a-quiz` on Leadership (QUIZ-017 + QUIZ-025).** Not on Code
   Quality, which is already built. Leadership is the hardest remaining case, a
   Likert variant reusing `MBTIQuestioner` scoring, so it finds gaps a fourth
   multiple-choice quiz never would. The skill has never been run on a new quiz.
2. **The storage decision (QUIZ-026/027).** A one-off architectural choice, not
   skill material. Brainstorm it, write it up, then implement. The repository
   abstraction QUIZ-027 asks for is where most of the "fix the architecture"
   instinct should land.
3. **Endpoints, then pages, extracting a skill at the third instance.**
   QUIZ-028, 029, 035, 038 and 041 are all "add a Fastify endpoint with tests."
   QUIZ-032, 036, 037, 041 and 042 are all "add a frontend page fed by an
   endpoint." Do two of each by hand; at the third, run
   `writing-process-skills` and extract `adding-an-endpoint` and
   `adding-a-page`. Three instances is the rule that skill states, and both
   clusters clear it.

## Where the four side-quests go

**Test maintainability** — real, and there is already evidence:
`validate-quiz.mjs` warns that the `questionerType` union in
`frontend/test/features/game-over/Statistics.test.ts` omits `code-quality`,
`software-testing` and `work-style`. Do not start a testing project. Touch
tests as part of the next few tickets, log the friction, extract a
`testing-conventions` skill from the log.

**Architecture** — mostly addressed already; QUIZ-009's questioner factory
landed. What remains is the repository seam in QUIZ-027. Fold it in there.

**UI/UX** — QUIZ-030, QUIZ-033 and QUIZ-036 wearing a different hat. File
specific complaints as tickets rather than running a parallel polish track.

**Authentication** — the one that does not fit. QUIZ-035 is an API key in an
environment variable, which is a shared secret for HR endpoints, not
authentication. Real candidate accounts would collide with QUIZ-028's "the
session ID is the secret" design. Decide this deliberately before it gets built
by accident.

## Open

- Reconcile the `jira.md` summary table against the validators.
- Fix the 8 remaining single-tag questions (`system-design` 7, `security` 1).
- `sharpening-quiz-questions` has no `Scope` section and no `Stop` step, though
  it mutates files.
