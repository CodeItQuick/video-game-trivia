# Prompting lesson plan

Written on 2026-11-08, after E38 finished the Agents & Tool Use lessons. The
plan groups every Prompting claim that keys a question and has no lesson into
one lesson each. QUIZ-565 to QUIZ-576 in E39 carry the batches.

## The measure

`claims-without-lesson.mjs prompting` listed **163 claims** with no lesson.
Prompting has no lesson yet.

**Eight claims stay out.** `-20`, `-21`, `-23`, `-24`, `-26` and `-28` grade
findings that `ai_workflow` also grades, and QUIZ-493 decides which ledger
keeps them. `-73` and `-74` are on the same subject: `prompting-categories.ts`
gives AI-assisted development outcomes to `ai_workflow`, `ai_code_review` and
`code_quality` under ADR 0003. A lesson on any of them can teach a claim that
is later retired.

That leaves **155 claims in 35 lessons**, about 4.4 claims a lesson.

## The lessons

One mechanism a lesson, grouped by the bank's six categories, in the order of
`prompting-categories.ts`. A folklore claim goes in as a myth only if its
boundary contradicts the lesson claims. Each batch reads every row again before
it writes, and it can move a claim to another lesson of the plan.

| # | Category | Lesson | Claims | Myth |
|---|---|---|---|---|
| 1 | Chain of Thought & Faithfulness | When chain of thought helps | -01, -02, -03, -80, -82 | -33 |
| 2 | Chain of Thought & Faithfulness | Asking a modern model to reason | -04, -07, -78, -79, -84 | |
| 3 | Chain of Thought & Faithfulness | What inside a chain matters | -05, -06, -81, -83 | |
| 4 | Chain of Thought & Faithfulness | Sampling many chains | -08, -186, -187 | |
| 5 | Chain of Thought & Faithfulness | Is the stated reason the real reason | -47, -48, -49, -182, -184 | -51 |
| 6 | Chain of Thought & Faithfulness | Can training make reasoning faithful | -50, -152, -179, -183 | |
| 7 | Chain of Thought & Faithfulness | Reading a model's reasoning | -151, -177, -180, -181, -185 | -124 |
| 8 | Prompt Format & Wording | How much format moves a model | -13, -14, -36, -154, -155 | -170 |
| 9 | Prompt Format & Wording | Same request, different words | -19, -107, -108, -109, -110 | |
| 10 | Prompt Format & Wording | What sensitivity does to a score | -16, -71, -72, -114 | |
| 11 | Prompt Format & Wording | Making a prompt less fragile | -111, -113, -115, -153 | |
| 12 | Prompt Format & Wording | Wording and structure that help | -112, -156, -171, -172, -173 | |
| 13 | Instructions & Examples | Choosing few-shot examples | -94, -95, -98, -141, -146 | |
| 14 | Instructions & Examples | What examples teach | -17, -93, -142, -143, -150 | |
| 15 | Instructions & Examples | How many examples | -96, -97, -144, -145, -157 | -125 |
| 16 | Instructions & Examples | How many rules a prompt holds | -35, -174, -175, -176 | |
| 17 | Instructions & Examples | Specific is not the same as long | -34, -37, -38, -149, -178 | -77 |
| 18 | Instructions & Examples | Prompts for code | -30, -147, -148 | |
| 19 | Personas & Tone | What an expert persona does | -39, -41, -85, -87, -131 | -42 |
| 20 | Personas & Tone | When a persona hurts | -40, -86, -89, -90 | |
| 21 | Personas & Tone | Persona wording and simulated people | -88, -91, -92 | |
| 22 | Personas & Tone | Politeness and tone | -43, -44, -130 | -46 |
| 23 | Personas & Tone | Emotion, tips and threats | -116, -117, -119, -120, -126 | -121 |
| 24 | Personas & Tone | Pressure and authority | -127, -128, -129 | -122 |
| 25 | Multi-Turn & Long Runs | Lost across turns | -58, -59, -61, -100, -104 | -62 |
| 26 | Multi-Turn & Long Runs | Instructions fade over turns | -60, -99, -158, -160, -161 | |
| 27 | Multi-Turn & Long Runs | Feedback, topics and stale requirements | -101, -106, -159, -162, -163 | |
| 28 | Multi-Turn & Long Runs | Agent drift over long runs | -64, -65, -67, -68, -69 | -70 |
| 29 | Multi-Turn & Long Runs | Retrieval, handoffs and branches | -63, -102, -105 | |
| 30 | Technique Choice & Portability | Prompting techniques age | -09, -10, -118, -165, -191 | |
| 31 | Technique Choice & Portability | Prompts do not travel between models | -15, -56, -139, -140 | -32 |
| 32 | Technique Choice & Portability | A model upgrade breaks prompts | -164, -166, -167, -168 | -169 |
| 33 | Technique Choice & Portability | Prompting or fine-tuning | -11, -188, -189, -190, -192 | |
| 34 | Technique Choice & Portability | Machine-written prompts | -12, -133, -137, -138, -193 | |
| 35 | Technique Choice & Portability | What makes someone good at prompting | -29, -132, -134, -135, -136 | -123 |

Four folklore rows get no lesson: `-31`, `-57`, `-66` and `-76` overlap a
chosen myth or an excluded claim, and the schema holds one myth a lesson.
`-66` contradicts `-65` directly, so lesson 28 can take it in place of `-70`.

## The batches

Three lessons a batch, the upper limit that the skill sets, in category order.

| Ticket | Lessons |
|---|---|
| QUIZ-565 | 1, 2, 3 |
| QUIZ-566 | 4, 5, 6 |
| QUIZ-567 | 7, 8, 9 |
| QUIZ-568 | 10, 11, 12 |
| QUIZ-569 | 13, 14, 15 |
| QUIZ-570 | 16, 17, 18 |
| QUIZ-571 | 19, 20, 21 |
| QUIZ-572 | 22, 23, 24 |
| QUIZ-573 | 25, 26, 27 |
| QUIZ-574 | 28, 29, 30 |
| QUIZ-575 | 31, 32, 33 |
| QUIZ-576 | 34, 35 |

**QUIZ-565 opens a new area file.** It adds `domain/src/lessons/prompting.ts`,
wires it into `index.ts`, and checks that a Prompting question links to its
lesson.

## Risks

- **A lesson states more than its row.** No script finds it. E38 changed nine
  sentences in its batch reads. Each batch reads every sentence against its
  row and boundary.
- **A claim names no model generation.** The prompting ledger requires one, and
  a sentence that drops it teaches a 2022 finding as true today. Each sentence
  keeps the model and the year of its row.
- **Two neighbouring claims disagree.** `-189` and `-11` point in opposite
  directions, as do `-150` and `-17`. A lesson states both with their models,
  and does not pick a winner that no row picks.
- **Lessons 4, 18, 21, 22, 24 and 29 hold three claims each.** A lesson needs
  600 words, so one of them can come out short. The skill allows framing that
  states no finding, and a batch can merge two short lessons instead.
- **The myth column is a guess.** Each myth needs a boundary that contradicts
  the lesson claims directly, and a batch drops a myth that does not.
