# Agents & Tool Use lesson plan

Written on 2026-11-08, after E34 took the bank to 400 questions. The plan
groups every claim that keys a question and has no lesson into one lesson
each. QUIZ-553 to QUIZ-560 in E38 carry the batches.

## The measure

`claims-without-lesson.mjs agentic_coding` listed **99 claims** with no
lesson. Three lessons exist: `tool-selection` (`-26`), `later-turn-breaks`
(`-12`, `-13`) and `group-of-agents` (`-21` to `-23`, myth `-25`).

**Two claims stay out.** `-28` and `-30` duplicate `llm_apis-02` and `-08`,
and QUIZ-494 decides which ledger keeps them. A lesson on either one can
teach a claim that is later retired.

**The QUIZ-552 rows stay out.** `-128` to `-146` key no question yet, and the
skill defers a claim with no question link.

That leaves **97 claims in 23 lessons**, about four claims a lesson.

## The lessons

One mechanism a lesson, grouped by the bank's six categories. A folklore
claim goes in as a myth only if its boundary contradicts the lesson claims.
Each batch reads every row again before it writes, and it can move a claim
to another lesson of the plan.

| # | Category | Lesson | Claims | Myth |
|---|---|---|---|---|
| 1 | Agent Loops & Tools | What drives an agent's result | -05, -06, -07, -74 | -75 |
| 2 | Agent Loops & Tools | Why agents fail on real tasks | -09, -10, -11, -126 | |
| 3 | Agent Loops & Tools | What an agent loop costs | -27, -58, -78, -110 | |
| 4 | Agent Loops & Tools | What a tool returns and what a server claims | -29, -32, -33, -34 | -35 |
| 5 | Verification & Benchmarks | What a benchmark score hides | -01, -02, -03, -112, -115 | -04 |
| 6 | Verification & Benchmarks | How to audit an agent benchmark | -87, -88, -90, -91, -114 | -89 |
| 7 | Verification & Benchmarks | How agents game their verifier | -42, -43, -45, -113 | -46 |
| 8 | Verification & Benchmarks | When an agent says it is done | -44, -52, -53, -54 | -55 |
| 9 | Guardrails & Permissions | How often agents act unsafely | -36, -37, -94, -98 | -38 |
| 10 | Guardrails & Permissions | Enforce it, do not ask for it | -39, -122, -124, -127 | -40 |
| 11 | Guardrails & Permissions | Monitors, confinement and their cost | -41, -56, -92, -121, -123 | -93 |
| 12 | Guardrails & Permissions | What an approval covers | -59, -60, -61, -83, -96 | -62 |
| 13 | Context Files & Memory | What a rule file does | -17, -18, -20 | -19 |
| 14 | Context Files & Memory | Rules fade inside a session | -14, -15, -125 | |
| 15 | Context Files & Memory | What agent memory keeps | -69, -70, -71, -72, -76 | -73 |
| 16 | Context Files & Memory | How agents use skills | -101, -102, -103, -105, -106, -107 | -104 |
| 17 | Delegation & Oversight | Step by step or all at once | -47, -49, -51, -85, -109 | -50 |
| 18 | Delegation & Oversight | Who catches the misalignment | -48, -82, -97, -111 | |
| 19 | Delegation & Oversight | Checking a plan and stepping in | -79, -80, -86 | -81 |
| 20 | Delegation & Oversight | Recovering a run that drifted | -57, -68, -95 | |
| 21 | Multi-Agent Coordination | Parallel agents in one repository | -63, -64, -65, -116 | -66 |
| 22 | Multi-Agent Coordination | What orchestration costs | -77, -117, -119, -120 | |
| 23 | Multi-Agent Coordination | When a team of agents helps | -24, -99, -100, -108, -118 | |

## The batches

Three lessons a batch, the upper limit that the skill sets, in category
order. Each batch stops for the user's read before it ships.

| Ticket | Lessons |
|---|---|
| QUIZ-553 | 1, 2, 3 |
| QUIZ-554 | 4, 5, 6 |
| QUIZ-555 | 7, 8, 9 |
| QUIZ-556 | 10, 11, 12 |
| QUIZ-557 | 13, 14, 15 |
| QUIZ-558 | 16, 17, 18 |
| QUIZ-559 | 19, 20, 21 |
| QUIZ-560 | 22, 23 |

**QUIZ-553 is the first fresh run of `writing-a-lesson`.** QUIZ-547 says that
the skill is not yet tested on a fresh batch. So QUIZ-553 also records each
gap that the skill fails to cover, and it amends the skill before QUIZ-554
starts.

## Risks

- **A lesson states more than its row.** No script finds it, and two earlier
  runs found 17 such sentences. Each batch reads every sentence against its
  row and boundary.
- **The myth column is a guess.** Each myth needs a boundary that contradicts
  the lesson claims directly, and a batch drops a myth that does not.
- **Lessons 8, 13, 14, 19 and 20 hold three claims each.** A lesson needs
  600 words, so one of them can come out short. The skill allows framing that
  states no finding, and a batch can merge two short lessons instead.

## The groups

Added on 2026-11-09 by QUIZ-587. `domain/src/lessons/groups.ts` puts each lesson
under the category of the plan table. The three lessons of QUIZ-542 and QUIZ-550
are not in the table, so each goes under the first tag of the questions that its
claims key:

- `tool-selection` keys 1 question, in Agent Loops & Tools.
- `later-turn-breaks` keys 5 questions in Delegation & Oversight and 3 in
  Verification & Benchmarks, so it goes under Delegation & Oversight.
- `group-of-agents` keys 13 questions, all in Multi-Agent Coordination.

Each one sits at the end of its group until QUIZ-588 decides the order.
