# Building on LLM APIs lesson plan

Written on 2026-11-22, for E57. The plan puts every Building on LLM APIs
claim that keys a question and has no lesson into one lesson. It copies the
shape of `docs/notes/2026-11-22-agent-specs-lesson-plan.md`. The batches run
from QUIZ-811 to QUIZ-824, and QUIZ-825 records a stale count.

## The measure

`claims-without-lesson.mjs llm_apis` listed **116 claims** with no lesson
on 2026-11-22. Building on LLM APIs has no lesson yet. One lesson of another
area cites an `llm_apis` claim: `tool-selection` in `agentic_coding` names
`llm_apis-01`, so the script leaves `-01` out.

**Fifteen rows are out before the list.** No lesson in this plan uses them as
a finding:

- `-01` stays in `tool-selection`. A claim is in one lesson of its area, and
  this plan gives `-01` no `llm_apis` lesson. Its three questions then stay
  out of each `llm_apis` boss fight, because a boss fight reads only the
  claims of its own area.
- `-24` is contested. A myth must be folklore, so it cannot be the myth of a
  lesson. It keys no question.
- The script lists no folklore row. 11 of the 13 folklore rows key a
  distractor and are the myth of one lesson each, below. `-78` and `-82`
  key no question, so the build cannot read them as myths (QUIZ-826).

The ledger holds 131 rows: 8 strong, 109 moderate, 13 folklore and 1
contested. All 116 listed claims go into a lesson. That gives **116 claims in
40 lessons**, about 2.9 claims a lesson.

## The lessons

One mechanism a lesson, grouped by the six categories, in the order of
`llm-apis-categories.ts`. Each claim sits in the group of the questions that
it keys. The developer scan of 2026-11-22 found that each keyable claim keys
questions of one category only. The number gives the reading order, so
`groups.ts` takes the lessons in table order. A folklore claim goes in as a
myth only if its boundary contradicts the lesson claims directly. Each batch
reads every row again before it writes, and it can move a claim to another
lesson of the plan.

The games column names the games that the claims can carry. "Gap" is a gap
guesser, and its value is in the claim text, by a read on 2026-11-22. "Ship"
is a ship-it with `hook: true`. "Boss" is the count of bank questions that
the boss fight picks for the lesson, with the count of distinct keyed
questions in brackets, from the `Questions` column of the ledger. Each
question keys one claim, so the distinct count is the sum of the key
references of the lesson claims.

| # | Category | Id | Lesson | Claims | Myth | Games | Boss |
|---|---|---|---|---|---|---|---|
| 1 | Tool Calling & Selection | `fewer-tools-in-front-of-the-model` | Fewer tools in front of the model | -02, -93 | -13 | Lineup, Ship | 5 (6) |
| 2 | Tool Calling & Selection | `what-makes-one-call-harder` | What makes one call harder | -08, -03, -128 | | Gap (-08, -03), Ship | 5 (10) |
| 3 | Tool Calling & Selection | `calls-that-depend-on-calls` | Calls that depend on calls | -04, -05, -124 | | Gap (-04, -05, -124), Ship | 5 (10) |
| 4 | Tool Calling & Selection | `getting-the-arguments-right` | Getting the arguments right | -06, -97, -09, -95 | | Detective, Ship | 5 (13) |
| 5 | Tool Calling & Selection | `when-a-tool-call-goes-wrong` | When a tool call goes wrong | -07, -94, -10, -96 | | Gap (-94, -96), Ship | 5 (12) |
| 6 | Tool Calling & Selection | `how-the-call-is-made` | How the call is made | -11, -131, -92, -12 | | Gap (-131, -12), Ship | 5 (13) |
| 7 | Structured Output & Schemas | `the-format-tax` | The format tax | -14, -16 | | Gap (-16), Ship | 5 (7) |
| 8 | Structured Output & Schemas | `reason-first-format-second` | Reason first, format second | -15, -58 | | Lineup, Ship | 5 (6) |
| 9 | Structured Output & Schemas | `the-same-format-on-another-model` | The same format on another model | -17, -18, -23 | | Gap (-17, -18, -23), Ship | 5 (9) |
| 10 | Structured Output & Schemas | `a-valid-output-can-be-wrong` | A valid output can be wrong | -19, -22 | -20 | Gap (-19, -22), Ship | 5 (6) |
| 11 | Structured Output & Schemas | `what-constrained-decoding-fixes` | What constrained decoding fixes | -51, -50, -52, -59 | | Lineup, Ship | 5 (12) |
| 12 | Structured Output & Schemas | `the-schema-is-a-prompt-too` | The schema is a prompt too | -21, -56, -130 | | Gap (-21, -130), Ship | 5 (9) |
| 13 | Structured Output & Schemas | `picking-an-output-format` | Picking an output format | -53, -57, -55 | | Gap (-53), Ship | 5 (9) |
| 14 | Structured Output & Schemas | `the-speed-and-repair-of-structured-output` | The speed and repair of structured output | -54, -129, -127 | | Gap (-54, -127), Ship | 5 (9) |
| 15 | Caching & Reuse | `prompt-caching-at-the-provider` | Prompt caching at the provider | -35, -36, -37 | | Gap (-35, -37), Ship | 5 (11) |
| 16 | Caching & Reuse | `what-breaks-a-prefix-cache-hit` | What breaks a prefix cache hit | -116, -117, -119 | | Gap (-117, -119), Ship | 5 (11) |
| 17 | Caching & Reuse | `cache-memory-and-eviction` | Cache memory and eviction | -118, -120 | | Gap (-120), Ship | 5 (7) |
| 18 | Caching & Reuse | `how-much-traffic-repeats` | How much traffic repeats | -86, -83, -39, -85 | | Gap (-86, -39, -85), Ship | 5 (13) |
| 19 | Caching & Reuse | `when-a-semantic-cache-is-wrong` | When a semantic cache is wrong | -38, -84 | -40 | Gap (-84), Ship | 5 (7) |
| 20 | Caching & Reuse | `choosing-the-similarity-model` | Choosing the similarity model | -89, -88 | -90 | Gap (-88), Ship | 5 (7) |
| 21 | Caching & Reuse | `caches-that-match-more` | Caches that match more | -87, -91, -121 | | Gap (-87, -91, -121), Ship | 5 (11) |
| 22 | Cost & Model Selection | `routing-between-cheap-and-expensive-models` | Routing between cheap and expensive models | -30, -66, -67, -115 | | Gap (-66, -115), Ship | 5 (14) |
| 23 | Cost & Model Selection | `what-a-router-decides-on` | What a router decides on | -31, -64, -65, -63 | | Gap (-63), Ship | 5 (13) |
| 24 | Cost & Model Selection | `routers-that-fall-short` | Routers that fall short | -60, -61 | -80 | Gap (-60), Ship | 5 (8) |
| 25 | Cost & Model Selection | `a-small-model-with-more-tries` | A small model with more tries | -74, -62 | -75 | Gap (-74, -62), Ship | 5 (7) |
| 26 | Cost & Model Selection | `is-the-bigger-model-better` | Is the bigger model better? | -76, -79, -77 | | Lineup, Ship | 5 (10) |
| 27 | Cost & Model Selection | `how-much-reasoning-to-pay-for` | How much reasoning to pay for | -32, -34 | -33 | Gap (-32), Ship | 5 (8) |
| 28 | Cost & Model Selection | `batching-the-work` | Batching the work | -122, -123 | | Gap (-123), Ship | 5 (7) |
| 29 | Latency & Streaming | `how-the-wait-feels` | How the wait feels | -25, -27, -28 | -26 | Gap (-25), Ship | 5 (10) |
| 30 | Latency & Streaming | `output-tokens-set-the-time` | Output tokens set the time | -108, -109, -112 | | Lineup, Ship | 5 (11) |
| 31 | Latency & Streaming | `where-the-server-wait-comes-from` | Where the server wait comes from | -68, -69, -70 | -81 | Detective, Ship | 5 (11) |
| 32 | Latency & Streaming | `the-long-tail-of-output` | The long tail of output | -113, -110, -111, -114 | | Gap (-114), Ship | 5 (13) |
| 33 | Latency & Streaming | `what-streaming-fixes` | What streaming fixes | -29, -71, -72, -73 | | Gap (-73), Ship | 5 (14) |
| 34 | Latency & Streaming | `not-waiting-on-each-tool-call` | Not waiting on each tool call | -125, -126 | | Gap (-125), Ship | 5 (7) |
| 35 | Failures & Maintenance | `rate-limits-and-retries` | Rate limits and retries | -41, -98, -99 | -100 | Gap (-98, -99), Ship | 5 (11) |
| 36 | Failures & Maintenance | `retrying-without-doing-it-twice` | Retrying without doing it twice | -43, -42 | -44 | Gap (-42), Ship | 5 (8) |
| 37 | Failures & Maintenance | `failures-you-do-not-see` | Failures you do not see | -46, -45, -107, -106 | | Detective, Ship | 5 (16) |
| 38 | Failures & Maintenance | `when-the-model-is-retired` | When the model is retired | -101, -102 | | Gap (-101, -102), Ship | 5 (8) |
| 39 | Failures & Maintenance | `an-upgrade-that-regresses` | An upgrade that regresses | -103, -104 | | Gap (-103), Ship | 5 (8) |
| 40 | Failures & Maintenance | `what-an-integration-costs-to-keep` | What an integration costs to keep | -47, -48, -49, -105 | | Gap (-47, -49, -105), Ship | 5 (15) |

**Every lesson can carry a ship-it.** In each lesson, each finding rules out
one tempting choice. The batch confirms this when it writes the options. If a
lesson fails that test, it follows the no-`shipIt` rule of `writing-a-lesson`.

**Every lesson fills a boss fight.** `bossQuestions` picks up to five
questions, one for each claim before any claim gets a second.
`domain/tests/boss-fight.test.ts` fails a boss fight with fewer than three.
Each listed claim keys three or four questions, and each lesson holds two
claims or more. So each lesson keys six questions or more. The lowest count
is 6, for lessons 1, 8 and 10. Each lesson
takes `bossFight`, with `headings.close` set to "Boss fight". No lesson needs
a thin claim paired for its count.

**The page order.** Each lesson sets `order` from its games, as step 4 of
`writing-a-lesson` says:

- A lesson with a gap guesser takes `['idea', 'gapGuesser', 'findings',
  'show', 'shipIt', 'close', 'sources']`.
- A lesson with a detective case takes `['idea', 'findings', 'detective',
  'show', 'shipIt', 'close', 'sources']`.
- A lesson with a lineup takes `['idea', 'findings', 'show', 'shipIt',
  'close', 'sources']`, with the lineup as its `show` graphic.

**The ids are new.** No lesson in another area uses one of the 40 ids, by the
check script on 2026-11-22.

**The coverage check.** The script listed these 116 ids on 2026-11-22. Each
one is in the Claims column above exactly once:

- Tool Calling & Selection, 20: `-02` to `-12`, `-92` to `-97`, `-124`,
  `-128` and `-131`.
- Structured Output & Schemas, 22: `-14` to `-19`, `-21`, `-22`, `-23`,
  `-50` to `-59`, `-127`, `-129` and `-130`.
- Caching & Reuse, 19: `-35` to `-39`, `-83` to `-89`, `-91` and `-116` to
  `-121`.
- Cost & Model Selection, 19: `-30`, `-31`, `-32`, `-34`, `-60` to `-67`,
  `-74`, `-76`, `-77`, `-79`, `-115`, `-122` and `-123`.
- Latency & Streaming, 19: `-25`, `-27`, `-28`, `-29`, `-68` to `-73`,
  `-108` to `-114`, `-125` and `-126`.
- Failures & Maintenance, 17: `-41`, `-42`, `-43`, `-45` to `-49`, `-98`,
  `-99` and `-101` to `-107`.

The 13 folklore rows are `-13`, `-20`, `-26`, `-33`, `-40`, `-44`, `-75`,
`-78`, `-80`, `-81`, `-82`, `-90` and `-100`, and each one except `-78` is
in the Myth column once. `-78` and `-82` key no question, so the build
cannot read them as myths (QUIZ-813-1, QUIZ-819-1, QUIZ-826).

## The reading order of the groups

The groups follow the order of the categories file, which its header calls the
order that a player reads them in. The path starts with how the model calls a
tool and how it returns a structured answer. Then it asks what a call can
reuse, what a call costs and which model takes it. It closes with how long
the user waits, and with what breaks once the integration runs.

Inside each group, the first lesson is the case that a developer meets first:

- Tool Calling & Selection opens with the tools that the model sees. Then it
  shows what makes one call harder, and calls that depend on other calls. It
  closes with the arguments, the failures of a call, and the form of the call.
- Structured Output & Schemas opens with the format tax. Then it shows the
  fix of reasoning before the format, and the model that reverses the effect.
  It continues with valid output that is wrong, and with what constrained
  decoding fixes. It closes with the schema as an instruction, the choice of
  format, and the speed and repair of the output.
- Caching & Reuse opens with prompt caching at the provider. Then it shows
  what breaks a prefix cache hit, and what cache memory and eviction do. It
  continues with how much traffic repeats, and when a semantic cache is wrong.
  It closes with the similarity model, and with caches that match more.
- Cost & Model Selection opens with routing between a cheap and an expensive
  model. Then it shows what a router decides on, and routers that fall short.
  It continues with a small model that tries more than once, and with the
  size of the model. It closes with reasoning effort and with batch work.
- Latency & Streaming opens with how the wait feels to the user. Then it
  shows that output tokens set the time, where the server wait comes from,
  and the long tail of output. It closes with streaming, and with calls that
  do not block on each tool.
- Failures & Maintenance opens with rate limits and retries. Then it shows
  a safe retry, and failures that the service does not report. It closes
  with model retirement, model upgrades, and the cost to keep an integration.

## The batches

Three lessons a batch, the upper limit that the skill sets, in plan order.
Batches 13 and 14 hold two lessons each. QUIZ-825 follows the last batch.

| Batch | Ticket | Title | Lessons |
|---|---|---|---|
| 1 | QUIZ-811 | Open the area, and write the tool list, call load and dependent call lessons | 1 Fewer tools in front of the model, 2 What makes one call harder, 3 Calls that depend on calls |
| 2 | QUIZ-812 | Write the argument, tool failure and call form lessons | 4 Getting the arguments right, 5 When a tool call goes wrong, 6 How the call is made |
| 3 | QUIZ-813 | Write the format tax, reason-first and model reversal lessons | 7 The format tax, 8 Reason first, format second, 9 The same format on another model |
| 4 | QUIZ-814 | Write the valid output, constrained decoding and schema wording lessons | 10 A valid output can be wrong, 11 What constrained decoding fixes, 12 The schema is a prompt too |
| 5 | QUIZ-815 | Write the output format, output speed and provider cache lessons | 13 Picking an output format, 14 The speed and repair of structured output, 15 Prompt caching at the provider |
| 6 | QUIZ-816 | Write the prefix hit, cache eviction and repeat traffic lessons | 16 What breaks a prefix cache hit, 17 Cache memory and eviction, 18 How much traffic repeats |
| 7 | QUIZ-817 | Write the wrong cache answer, similarity model and wider match lessons | 19 When a semantic cache is wrong, 20 Choosing the similarity model, 21 Caches that match more |
| 8 | QUIZ-818 | Write the routing, router signal and router limit lessons | 22 Routing between cheap and expensive models, 23 What a router decides on, 24 Routers that fall short |
| 9 | QUIZ-819 | Write the small model, model size and reasoning effort lessons | 25 A small model with more tries, 26 Is the bigger model better?, 27 How much reasoning to pay for |
| 10 | QUIZ-820 | Write the batch work, perceived wait and output token lessons | 28 Batching the work, 29 How the wait feels, 30 Output tokens set the time |
| 11 | QUIZ-821 | Write the server wait, long tail and streaming lessons | 31 Where the server wait comes from, 32 The long tail of output, 33 What streaming fixes |
| 12 | QUIZ-822 | Write the parallel tool call, rate limit and safe retry lessons | 34 Not waiting on each tool call, 35 Rate limits and retries, 36 Retrying without doing it twice |
| 13 | QUIZ-823 | Write the silent failure and model retirement lessons | 37 Failures you do not see, 38 When the model is retired |
| 14 | QUIZ-824 | Write the model upgrade and maintenance cost lessons | 39 An upgrade that regresses, 40 What an integration costs to keep |

**Batch 1 opens the area.** It does this setup work in its own commit, before
any other batch starts (`writing-a-lesson`, step 1, log entry E52-3):

1. Add `domain/src/lessons/llm_apis.ts`, with `area: 'llm_apis'` on each
   lesson, a header that names E57 and this plan, and a marked section for
   each batch.
2. Import the batch array in `domain/src/lessons/index.ts`, and spread it into
   `allLessons`.
3. Add an `llm_apis` entry to `lessonGroups` in `groups.ts`. Build it from
   `LLM_APIS_CATEGORIES` in
   `domain/src/llm_apis_questions/llm-apis-categories.ts`, with a typed
   helper as the `agent_specs` entry has. Add the plan path to the header
   comment. Each batch adds its lessons to their groups.
4. Add the four `llm_apis` tiers to `lessonBanks` in `boss-fight.ts`.
   Without this entry, each boss fight of the area finds no question (log
   entry E52-1).
5. Add the branch to the per-area count in `server/tests/role-track.test.js`,
   with the literal 3. Each later batch raises it by the size of the batch.
6. Update the count literals in `domain/tests/lessons.test.ts`, and the
   frontend snapshot, as step 7 of the skill says. Add an `llm_apis` case
   to the group reading-order test, as E56 did for `agent_specs`.

The branch already exists: `role-track.ts` declares the `llm-apis` branch,
and `areaOf('llm-apis')` gives `llm_apis`. So the branch lists the lessons
with no change to the track.

**Batches that open a group.** Lessons 7, 15, 22, 29 and 35 each open a group,
in batches 3, 5, 8, 10 and 12. Each of these batches grows the group-title and
boss-count literals of `domain/tests/lessons.test.ts` (QUIZ-754-1).

**After batch 1.** The bolt plan gives batch 1 a fresh agent read, and lands
it on `more-lessons-available` before any parallel batch branches from it.
Each later batch runs in its own worktree on `quiz-<n>-llm-apis`. It merges
into `more-lessons-available` as soon as it is done, with a real merge commit,
and the claims script runs after each merge. E56 found that a new worktree
started from `main`. So each batch checks its base commit before its first
edit.

## The links between lessons

The schema holds one `seeLessonId`. Each lesson links to the next lesson of
its group, under the chain rules of `writing-a-lesson`:

- The last lesson of a group links to the first lesson of the next group:
  6 to 7, 14 to 15, 21 to 22, 28 to 29 and 34 to 35.
- Lesson 1 takes the Overlap link `tool-selection`, below, which wins over
  the chain. So lesson 1 does not link to lesson 2.
- Lesson 40 is the last lesson of the area, and it has no Overlap link. So it
  sets no `seeLessonId`.
- A batch whose next lesson is on another branch leaves the link out, and the
  merge of the next batch adds it (QUIZ-753-3).

## Overlap with the lessons of other areas

The `agentic_coding` ledger holds five rows next to this area
(`agentic_coding.md`, lines 75 to 80 and the row `-145`):

- `agentic_coding-26` and the folklore row `-31` grade the long tool list.
  The lesson `tool-selection` in `agentic_coding.ts` cites both, and
  `llm_apis-01`. Lesson 1 and `tool-selection` share this subject. The `-13`
  myth of lesson 1 is the `-31` belief. So lesson 1 takes `seeLessonId:
  'tool-selection'`. The link does not replace the `seeLessonId` of
  `tool-selection` (QUIZ-754-4).
- `agentic_coding-28` grades how the metadata of a tool drives the choice.
  No lesson teaches it, and the agentic claims script lists it. Lesson 1 is
  the closest subject. A later agentic lesson on `-28` names lesson 1 as its
  Overlap link.
- `agentic_coding-30` states the `llm_apis-08` finding with the same factors
  of 1.59, 1.37 and 1.22. No lesson teaches it, and the agentic claims script
  lists it. Lesson 2 teaches `-08`. A later agentic lesson on `-30` repeats
  lesson 2, so it links to lesson 2 and does not teach the figures again.
- `agentic_coding-145` grades compression that raised the bill of a coding
  agent, because prompt-cache traffic dominated input cost. It keys no
  question, so it has no lesson. Lesson 15 teaches `-37`, the same mechanism
  on the API. Lesson 15 can name the agent bill in `notCovered`, with no
  link (QUIZ-756-1).

The ledger header gives other subjects to other ledgers (ADR 0003). A lesson
states no finding on temperature, prompt wording, retrieval as a technique,
the agent loop, attacks or eval design.

## Rows that name no model

The ledger header says that each claim names its model generation. A read of
the claim and boundary columns of all 131 rows on 2026-11-22 sorts them into
three sets. A "model" here is a named model with a version or a size, such
as GPT-4o or Qwen2.5-0.5B.

These 29 rows name one model or more:

`-01`, `-04`, `-07`, `-08`, `-09`, `-12`, `-14`, `-15`, `-16`, `-17`, `-18`,
`-19`, `-21`, `-22`, `-23`, `-32`, `-34`, `-35`, `-37`, `-41`, `-51`, `-53`,
`-57`, `-65`, `-76`, `-85`, `-103`, `-108` and `-122`.

These 19 rows name only a product, a provider, a model family, a model era,
a serving engine or a cache tool, and no model version for the finding:

- Products or services: `-29` (ChatGPT, Claude and Bard), `-46` (Claude and
  ChatGPT), `-49` (Claude Code, Codex CLI and Gemini CLI) and `-86`
  (ChatGPT-era services).
- Providers: `-48` (OpenAI integrations), `-98` (Anthropic, OpenAI and local
  APIs), `-101` and `-102` (OpenAI, Anthropic and Google retirements).
- Families or eras: `-30` (GPT-4-era studies, and Claude Code traffic), `-39`
  (GPT models), `-61` (GPT-4-level quality), `-68` and `-69` (Apertus models)
  and `-106` (the DeepSeek, Llama and Qwen ecosystems).
- Engines or tools: `-91` (GPTCache), `-116` (vLLM and SGLang), `-118` (vLLM
  and TensorRT-LLM), `-119` (vLLM) and `-120` (SGLang).

These 83 rows name no model at all. They name a year, a count of models, a
size or a benchmark:

`-02`, `-03`, `-05`, `-06`, `-10`, `-11`, `-13`, `-20`, `-24`, `-25`, `-26`,
`-27`, `-28`, `-31`, `-33`, `-36`, `-38`, `-40`, `-42`, `-43`, `-44`, `-45`,
`-47`, `-50`, `-52`, `-54`, `-55`, `-56`, `-58`, `-59`, `-60`, `-62`, `-63`,
`-64`, `-66`, `-67`, `-70`, `-71`, `-72`, `-73`, `-74`, `-75`, `-77`, `-78`,
`-79`, `-80`, `-81`, `-82`, `-83`, `-84`, `-87`, `-88`, `-89`, `-90`, `-92`,
`-93`, `-94`, `-95`, `-96`, `-97`, `-99`, `-100`, `-104`, `-105`, `-107`,
`-109`, `-110`, `-111`, `-112`, `-113`, `-114`, `-115`, `-117`, `-121`,
`-123`, `-124`, `-125`, `-126`, `-127`, `-128`, `-129`, `-130` and `-131`.

The developer scan counted 38 rows with a named model and 93 with none. This
read counts 29 with a model, and 102 with no model version: the 83 rows and
the 19 rows above. The difference is the set of rows with only a product,
family or engine. Each batch reads its rows again, because E53 found that one
read missed about 20 rows (QUIZ-756-2).

These rows name some models and only count or describe the rest: `-04` (14
models, GPT-4o named), `-07` (19 models, Llama-3.1 named), `-08` (ten models,
two named), `-09` (models including GPT-5 and Claude 4.1 Opus), `-15` (five
studies, Claude Sonnet 4.6 and Opus 4.7 named), `-21` (ten configurations,
three named), `-22` (six models, two named), `-51` (three studies, Qwen2.5
and SmolLM2 named, 11 on-device models not named) and `-76` (eleven models,
three named). The finding names the named models and says that the row does
not name the rest (QUIZ-756-2).

A product name is not a model (QUIZ-757-3). Each sentence keeps the year of
its row and names no model that the row does not name. If a row names a
model only for its figure, the model goes with the figure and not with the
general finding (log entry 195).

**Four folklore rows name no model and no year:** `-13`, `-20`, `-40` and
`-44`. A myth adds no word beyond its own row, so the myth text of lessons 1,
10, 19 and 36 gives no year and no model. The lesson takes the year of the
finding that the myth contradicts from that finding row only. `-17` names
models and no year, so its finding gives the year that its source was
published (log entry 304).

## Risks

- **A lesson states more than its row.** No script finds it. Each batch reads
  every sentence against its row and boundary.
- **Many rows name no model.** The lists above give 83 rows with no model and
  19 with only a product, provider, family or engine. A finding on such a row
  says that the row does not name the model (QUIZ-757-3).
- **Four folklore rows name no model and no year.** See the section above.
  The ledger header says that every claim names its generation, so these four
  rows break the rule of their own ledger. This plan files no ticket for
  them, because a folklore row keys a distractor only and the myth text adds
  no year.
- **One count on disk is stale.** Pass 7 of the ledger research log says "40
  of 40 questions key a `strong` or `moderate` claim, 77 keyable claims listed
  as uncovered by line". The bank now holds 400 questions, and 117 claims key
  them. The paragraph "After E30" in the ledger holds the current count. No
  lesson repeats the stale count. QUIZ-825 records it, because filing is not
  fixing.
- **`-01` stays out of the boss fights.** No `llm_apis` lesson names `-01`, so
  its three questions (`junior.ts#1`, `junior.ts#47`, `staff.ts#65`) link to
  `tool-selection` and to no `llm_apis` boss fight.
- **Some claims fit two lessons.** A batch can move each one:
  - `-128` fits lesson 2 or lesson 5. It grades the processing of a complex
    tool response, a load on one call and a source of error.
  - `-92` fits lesson 6 or lesson 11. It grades tool calling and a schema
    constraint together.
  - `-127` fits lesson 14 or lesson 13. It grades the repair of incomplete
    JSON.
  - `-121` fits lesson 21 or lesson 18. It grades the reuse of verified steps
    of a cached answer.
  - `-67` fits lesson 22 or lesson 23. It grades a cascade that escalates.
  - `-63` fits lesson 23 or lesson 27. It grades routing on the reasoning
    strategy.
  - `-110` and `-111` fit lesson 32 or lesson 30. They grade output length
    caps and reminders.
  - `-42` and `-46` fit lesson 36 or lesson 37. They grade failover and
    service outages.
- **Rows point in opposite directions.** `-54` finds that constrained
  decoding added 3.6 to 8.2 times the latency, and `-129` finds that optimized
  engines brought it near zero. Lesson 14 draws neither as bars (log entry
  253). `-50` finds that constrained decoding helped base models and degraded
  instruction-tuned ones. `-17` and `-56` find effects that reverse between
  models. `-108` finds that output tokens drive the time, and `-109` finds
  that a large model can finish first. Each lineup with such rows takes bins
  that each row states (QUIZ-758-1).
- **A lineup can have one empty bin.** In lesson 1, both rows can point the
  same way. One card then takes the form "B, against A", or the bins state
  each row (QUIZ-771-2).
- **A gap guesser value can sit in the boundary only.** `-05` (33 points),
  `-07` (86.33 percent), `-15` (15 to 24 points), `-22` (74 percent for
  Qwen2.5-7B), `-37` (0.83 and 3,500 tokens), `-101` (13 and 89 percent),
  and `-111` (5,000 tokens) carry figures in the boundary. The table
  lists no gap guesser round on those figures.
- **The myth column is a guess.** Each myth needs a boundary that contradicts
  the lesson claims directly, and a batch drops a myth that does not. `-81`
  goes with `-68`, because both cite source [82]. `-82` goes with `-14` and
  `-16`, because it cites [22] with `-16`. `-20` cites [19] and [27], the
  sources of `-19` and `-22`.

## Decisions for the user

None. Every listed claim has a lesson, and no claim is a duplicate of a claim
that a lesson of another area teaches. `-01` stays in `tool-selection`, as
the requirements assume.

## Decision log

The batches log each decision here, with the ticket id first.

- QUIZ-811-1. Which count does the setup commit give the `llm-apis` branch
  in `role-track.test.js`? 0, as `92ba2eca` did for `agent_specs`, because
  the setup commit adds no lesson. Batch 1 raises it to 3, the literal that
  step 5 of the area-opening steps names.
- QUIZ-811-2. Which card does `-93` give the lesson 1 lineup? Its first
  clause, native tool calling against the raw-JSON surface. The row has a
  second direction, model scale, and that stays in the finding text
  (QUIZ-758-1). Both rows then favor one side, so the `-02` card takes the
  form "B, against A" (QUIZ-771-2).
- QUIZ-811-3. Where does the `-13` myth go? On the `-02` finding. Its
  boundary states the `-02` result, a shorter retrieved list against the full
  catalog, and it shares sources [2] and [4] with `-02` (QUIZ-760-4). The myth
  text gives no year and no model, as its row gives none.
- QUIZ-811-4. How do the findings name the models? `-08` names GPT-5 Mini and
  Grok 4.1 Fast, and says that the row does not name the other eight. `-04`
  names GPT-4o, and gives only the families of the other 13. `-93` gives only
  sizes (675B, 7B to 8B), so its finding says that the row does not name the
  models. `-02`, `-03`, `-05`, `-124` and `-128` name no model, and each
  finding says so (QUIZ-756-2).
- QUIZ-811-5. Where does "one study" go? Only on `-03` and `-124`, whose
  boundaries say "One study". The findings on `-93`, `-05` and `-128` say
  "tests of" or "a test of", and `-02` says "four studies", as its boundary
  does (log entry 148).
- QUIZ-811-6. Does `-128` move to lesson 5? No. It grades the load that a
  complex response puts on one call, which is the lesson 2 mechanism. Its
  claim text holds "3 to 50", but lesson 2 keeps the two gap rounds of the
  plan table, on `-08` and `-03`.
- QUIZ-811-7. In which order do the lesson 3 findings go? `-05`, `-04`, then
  `-124`: the reader's own chain first, then the hardest chains, then the
  calls that need no chain. The plan Claims column lists `-04` first. The
  `claimIds` follow the finding order.
- QUIZ-811-8. A fourth sentence on `-03` said that a long context window did
  not protect the models. No row states that cause, so it went out, and the
  paragraph keeps three sentences. On `-05`, the aside gives the 33 points
  and the row's own reading, that the errors are not independent, and no
  further inference.
- QUIZ-811-9. Lesson 3 sets no `seeLessonId`. Its next lesson,
  `getting-the-arguments-right`, comes in QUIZ-812, and that merge adds the
  link (QUIZ-753-3).
- QUIZ-811-10. The look at each page at 1280 px and 375 px did not run in this
  batch. The tests, the build and the snapshot ran. Step 9 of the bolt plan
  runs the look on the whole area.
- QUIZ-812-1. No claim moved. `-92` stays in lesson 6, because it grades the
  form of the call when tool calling and a schema constraint run together.
  The plan table stays as it is.
- QUIZ-812-2. How do the findings name the models? `-09` names GPT-5 and
  Claude 4.1 Opus and says that the row does not name the others. `-07`
  names Llama-3.1 only with its control-task calls, and no model with the
  general finding (log entry 195). `-12` names Mistral 7B, Llama 3.1 8B and
  Qwen 2.5 7B. `-06`, `-97`, `-95`, `-94`, `-10`, `-96`, `-11`, `-131` and
  `-92` name no model, and each finding says so (QUIZ-756-2).
- QUIZ-812-3. Where does "one study" go? On `-97`, `-96`, `-11`, `-92` and
  `-12`, whose boundaries say "One study" or "One controlled study". `-09`
  and `-95` say "one benchmark", as their boundaries do. `-06` says "a 2024
  benchmark", `-10` says "two 2026 benchmarks", and `-94` and `-131` give
  their trace or model counts (log entry 148).
- QUIZ-812-4. The lesson 4 detective case: the suspects are the tool choice,
  the ISO date rule and the language of the parameter values. The `-09` clue
  supports the date suspect, and the date-field clue rules it out
  (QUIZ-762-2). The `-95` clue names the culprit. The case is illustrative.
- QUIZ-812-5. The `-94` badge and check give "13 models", the sum of the
  nine proprietary and four open-weight models in the boundary. The finding
  text keeps both counts.
- QUIZ-812-6. The `-12` gap round takes the range 200 to 800 ms, not the 100
  to 1,600 times. The milliseconds are the figure that a reader can guess.
- QUIZ-812-7. The `-07` best score of 86.33 percent stays out of the lesson.
  It sits in the boundary only, and no finding needs it.
- QUIZ-812-8. Lesson 6 is the last lesson of Tool Calling & Selection, and it
  sets no `seeLessonId`. Its next lesson, `the-format-tax`, comes in QUIZ-813,
  and that merge adds the link (QUIZ-753-3). Lesson 4 links to lesson 5, and
  lesson 5 to lesson 6.
- QUIZ-812-9. The look at each page at 1280 px and 375 px did not run in this
  batch, as in QUIZ-811-10. Step 9 of the bolt plan runs it on the whole area.
- QUIZ-813-1. Does lesson 7 keep the `-82` myth? No. `-82` keys no
  question (its Questions cell is "—"), so the citations do not carry it, and
  the build printed "the-format-tax: unknown claim llm_apis-82". The skill
  defers a claim that keys no question. The plan table now gives lesson 7 no
  myth. The plan says that the 13 folklore rows key no question, but 11 of
  them key distractors. Only `-78` (lesson 26) and `-82` key none, so lesson
  26 meets the same failure.
- QUIZ-813-2. Which bins does the lesson 8 lineup take? "The first side lost
  less" and "The second side lost less", because both rows state a loss of
  accuracy, not a win. The `-58` card takes its first clause, closed-weight
  API models against open-weight models (QUIZ-758-1). The prompt-against-decoder
  clause stays in the finding text.
- QUIZ-813-3. Which year does the `-17` finding give? 2026, the year that its
  source [25] was published, as the row names models and no year (log entry
  304). The 22,140-run study [26] gives its models and no figure.
- QUIZ-813-4. Where does the `-15` figure of 15 to 24 points go? In the
  finding text, for the row and not for one study (log entry 188). The lesson
  has no gap guesser, so no game asks for it.
- QUIZ-813-5. Lesson 9 sets no `seeLessonId`. Its next lesson,
  `a-valid-output-can-be-wrong`, comes in QUIZ-814, and that merge adds the
  link (QUIZ-753-3). The look at each page at 1280 px and 375 px did not run
  in this batch, as in QUIZ-811-10.
- QUIZ-813-6. The fresh read reversed QUIZ-813-3: the `-17` row gives no
  year, and the year is only in the source list, so the finding, alt, table
  and badge give no year. It also tightened the `-15` and `-18` checks, the
  `-18` reveal, and the lesson 7 scenario ("lost little accuracy", as Opus
  4.7 still lost 5.3 points in `-16`).
- QUIZ-814-1. Where does the `-20` myth go in lesson 10? On the `-19` finding.
  Its boundary states the hard-decoding result ("wrong but schema-valid
  outputs rose from 49.5 to 88.9 percent under hard decoding"), and it shares
  source [19] with `-19` (QUIZ-760-4). The myth text gives no year and no
  model, as its row gives none.
- QUIZ-814-2. Which value does the `-19` gap round take? 11.0 percent, the
  accuracy after hard decoding, as `low` and `high` of 11. The check matches
  "11" inside "11.0". The reveal keeps "11.0".
- QUIZ-814-3. In which order do the lesson 11 findings go? `-51`, `-52`,
  `-50`, then `-59`: the reader's own case (validity on a small model), then
  which failures it rescues, then which models it helps, then the cost against
  plain JSON. The plan Claims column lists `-50` before `-52`. The `claimIds`
  follow the finding order.
- QUIZ-814-4. Which bins does the lesson 11 lineup take? "Constrained decoding
  did better" and "Without the constraint did better", with each card on the
  first clause of its row (QUIZ-758-1). Three rows favor the constraint on
  their first clause, and `-59` favors plain JSON, so neither bin is empty.
  `-51` and `-52` state no baseline, so their cards take "no constraint", the
  pair that the rows imply.
- QUIZ-814-5. How do the findings name the models? `-19` names its three
  models and says "a 1B model" for the second study. `-22` names
  DeepSeek-V4-Flash with the 35 percent and Qwen2.5-7B with the 74 percent
  from the boundary, and says that the row names only these two. `-21` names
  Claude Haiku 4.5, GPT-4.1, GPT-5.4 and GPT-5.5, and says that the row does
  not name the rest. `-51` names the Qwen2.5 and SmolLM2 models and says that
  the row does not name the 11 on-device models. `-50`, `-52`, `-56`, `-59`
  and `-130` name no model, and each finding says so (QUIZ-756-2).
- QUIZ-814-6. Step 5 read removed three sentences that stated more than their
  rows: "so the finding covers small models only" on `-19`, "A call with the
  right types can still do the wrong thing" on `-52`, and "no one wording of
  the keys is safe to assume" on `-56`. The `-56` paragraph now closes on its
  boundary: it agrees with `-21`. The `-51` badge now names Qwen2.5, SmolLM2
  and the on-device models in place of only the sizes.
- QUIZ-814-7. Lesson 12 sets no `seeLessonId`. Its next lesson,
  `picking-an-output-format`, comes in QUIZ-815, and that merge adds the link
  (QUIZ-753-3). Lesson 9 comes in QUIZ-813, so the link from lesson 9 to
  lesson 10 is the conductor's at merge.
- QUIZ-814-8. The batch opens Structured Output & Schemas in this worktree, so
  it grows the group-title literal and the boss-count literal of
  `domain/tests/lessons.test.ts`. QUIZ-813 grows the same literals in its own
  worktree, and the conductor resolves the overlap at merge.
- QUIZ-814-9. The look at each page at 1280 px and 375 px did not run in this
  batch, as in QUIZ-811-10. The tests, the build and the snapshot ran.
- QUIZ-815-1. Does `-127` move to lesson 13? No. It grades the repair of an
  output that stopped early, which sits with the speed of the output in
  lesson 14. Lesson 13 keeps the choice of format only.
- QUIZ-815-2. Which value does the lesson 13 gap round take from `-53`? The 0
  percent on the strict JSON contract, not the 85 percent of the math. The 0
  is the surprise, and the reveal gives the 85 with it. The 84 to 87 percent
  of the optimized system prompt is in the boundary only, so it goes in an
  aside on the finding.
- QUIZ-815-3. How do the findings name the models? `-53` names GPT-4o and
  says that the row does not name the 7B to 9B models. `-57` names Gemini 1.5
  Pro and a 4-bit Llama 3 8B, with 2024. `-35` names the three providers and
  says that the row does not name the models, and it gives "a 2026 Sonnet 4.6
  study" only for the direction, as the boundary does. `-37` names Claude
  Sonnet 4.6. `-54`, `-55`, `-127`, `-129` and `-36` name no model, and each
  finding says so (QUIZ-756-2).
- QUIZ-815-4. Where does "one study" go? On `-53`, `-54`, `-55`, `-127`,
  `-36` and `-37`, whose boundaries say "One study" or "One 2026 study". `-129`
  says "two engine studies", as its boundary does. `-35` says "tests on" the
  three providers, because its boundary gives no study count (log entry 148).
- QUIZ-815-5. Lesson 14 draws no bars. `-54` and `-129` point in opposite
  directions, so the recap is a table (log entry 253).
- QUIZ-815-6. The `-37` cache hit rate near 0.83 below about 3,500 tokens is
  in the boundary only. The lesson leaves it out, because the finding reads
  whole without it.
- QUIZ-815-7. Lesson 14 links to lesson 15, the first lesson of Caching &
  Reuse, inside this batch. Lesson 15 sets no `seeLessonId`: its next lesson,
  `what-breaks-a-prefix-cache-hit`, comes in QUIZ-816 (QUIZ-753-3). Its
  `notCovered` names the coding-agent bill of `agentic_coding-145`, with no
  link (QUIZ-756-1).
- QUIZ-815-8. In this worktree, the `llm_apis` group-title literal holds three
  groups, and Structured Output & Schemas holds lessons 13 and 14 only. The
  conductor merges the groups of QUIZ-813 and QUIZ-814 at merge.
- QUIZ-815-9. The full build stopped on "practice-citations.ts or
  folklore-claims.ts is stale" (CRLF). `npx tsc` and `check-lessons.mjs` ran
  in its place and passed. The look at each page at 1280 px and 375 px did not
  run in this batch.
- QUIZ-816-1. Batch 5 opens Caching & Reuse in another worktree, and lesson 15
  is not in this worktree. So this batch adds the `cachingReuse` group with
  lessons 16 to 18 only, and grows the group-title literal to two titles and
  the boss-count literal to six. The conductor merges the group with lesson 15.
- QUIZ-816-2. No claim moved. `-121` stays in lesson 21: it grades the reuse
  of verified steps of a cached answer, which is a cache that matches more,
  not a measure of how much traffic repeats.
- QUIZ-816-3. How do the findings name the models? `-116`, `-118`, `-119` and
  `-120` name only engines (vLLM, SGLang, TensorRT-LLM) or a GPU, so each
  finding says that the row does not name the models. `-119` also counts six
  open models without names. `-117` and `-83` name no model. `-86` names only
  ChatGPT-era services, and `-39` only GPT models, so `-39` says that the row
  does not name the model versions. `-85` names GPT-4 for the 45.1 percent
  figure only, and its finding says that the row names no model for the speed
  figure (log entry 195).
- QUIZ-816-4. Which study gets the `-119` figures? Neither. The boundary lists
  a 2026 vLLM testbed and a 2024 study and maps no figure to one of them, so
  the finding gives the figures to the row (log entries 188 and 195). The
  same holds for the 4 to 12 times of `-85`. Its "about 10 times" stays out,
  because it is in the boundary only.
- QUIZ-816-5. The gap rounds follow the plan table: `-117` (756) and `-119`
  (3.3) in lesson 16, `-120` (2.19) in lesson 17, and `-86` (31), `-39`
  (68.8) and `-85` (45.1) in lesson 18. Each value is in its claim text. The
  `-119` round shows 63.9 in its question as the anchor, as lesson 3 shows 93.
- QUIZ-816-6. Lesson 18 sets no `seeLessonId`. Its next lesson,
  `when-a-semantic-cache-is-wrong`, comes in QUIZ-817, and that merge adds the
  link (QUIZ-753-3). The link from lesson 15 to lesson 16 is also the
  conductor's, at the merge of batch 5.
- QUIZ-816-7. The look at each page at 1280 px and 375 px did not run in this
- QUIZ-817-1. How does this worktree open Caching & Reuse, when batch 5
  opens it in another worktree? It adds the `cachingReuse` group in
  `groups.ts` with lessons 19 to 21 only, and grows the group-title and
  boss-count literals for its own tree. The destructure skips Structured
  Output & Schemas with a hole, so lint finds no unused name. The conductor
  joins the two at merge.
- QUIZ-817-2. Where do the myths go? `-40` on the `-38` finding, because its
  boundary states the static-threshold errors and it shares sources [52] to
  [54] with `-38`. `-90` on the `-89` finding, because its boundary states
  the `-89` result and it shares source [97]. Neither myth text gives a model,
  and `-40` gives no year, as its row gives none.
- QUIZ-817-3. How do the findings name the models? All seven rows name no
  model. `-91` names GPTCache, a cache tool and not a model, so the finding
  keeps it as the baseline and says that the row does not name the models.
  `-88` names an LLM judge with no model, so the finding says that the row
  does not name the judge model.
- QUIZ-817-4. Where does "one study" go? On `-87`, `-89` and `-91`, and as
  "one simulation" on `-88` and "one micro-benchmark" on `-121`, as their
  boundaries say. `-38` says three studies and `-84` says two.
- QUIZ-817-5. Does `-121` move to lesson 18? No. It grades the reuse of part
  of a cached answer, which is lesson 21's mechanism of a cache that reuses
  more. Its finding states the limit of a CPU-only micro-benchmark in an
  aside, because the 100 percent can read as a general result.
- QUIZ-817-6. The `-84` gap round takes 92 as `low` and `high`, and keeps
  "over" in the question and the reveal (QUIZ-755-2). The `-121` round asks
  for 0.67 and gives 2.13 in the question, as lesson 3 gave 93 for `-05`.
- QUIZ-817-7. The `-88` heading names no baseline. The row compares the
  served answers with no named alternative, so "against no check" would
  state a side that the row does not give.
- QUIZ-817-8. Lesson 21 sets no `seeLessonId`. Its next lesson,
  `routing-between-cheap-and-expensive-models`, opens Cost & Model Selection
  in QUIZ-818, and that merge adds the link (QUIZ-753-3). The link from
  lesson 18 to lesson 19 is also the merge's.
- QUIZ-817-9. The look at each page at 1280 px and 375 px did not run in this
  batch, as in QUIZ-811-10. Step 9 of the bolt plan runs it on the whole area.
- QUIZ-818-1. Do `-67` and `-63` move? No. `-67` grades a cascade against the
  strongest model, which is the lesson 22 mechanism of a cheap and an
  expensive path. `-63` grades what a router chooses on, which is the lesson
  23 mechanism. The plan table stays as it is.
- QUIZ-818-2. In which order do the lesson 22 findings go? `-66`, `-30`,
  `-115`, then `-67`: the reader's own traffic first, then routing itself,
  then a finer choice per request, then what a cascade gives up. The
  `claimIds` follow the finding order.
- QUIZ-818-3. Which `-30` figures does lesson 22 give? Up to 98 percent, 40
  percent of the GPT-4 cost, 58 percent and 45.8 percent. "Over 2 times" goes
  out, because the boundary does not name what it is two times of (log entry
  291). The row names a model era (GPT-4-era) and a product (Claude Code), so
  the finding says that it names no model version (QUIZ-757-3). The claim
  text holds no figure, so `-30` gets no gap round, as the plan table says.
- QUIZ-818-4. Which value does the `-66` round take? 70, with "over" in the
  question and the reveal (QUIZ-755-2). The latency pair 1,847 to 387 ms
  stays in the finding text.
- QUIZ-818-5. In which order do the lesson 23 findings go? `-31`, `-64`,
  `-63`, then `-65`: the reader's own signal (raw confidence), a better
  signal, a wider choice, then the limit of one setup. `-65` names
  Mixtral-8x7B and GPT-4, and the finding says that the row does not name
  the other Router-Bench models (QUIZ-756-2). The `-64` boundary maps 70
  percent on MATH to one study and 74 percent to the other, and the finding
  keeps that split.
- QUIZ-818-6. Where does the `-80` myth go? On the `-60` finding. Its
  boundary states the `-60` result and shares source [74] (QUIZ-760-4). The
  `-60` round takes 10, with "more than" kept (QUIZ-755-2).
- QUIZ-818-7. `-61` says "GPT-4-level quality". That is a quality level, not
  a model, so the finding says that the row does not name the models.
- QUIZ-818-8. Lesson 24 sets no `seeLessonId`. Its next lesson,
  `a-small-model-with-more-tries`, comes in QUIZ-819, and that merge adds the
  link (QUIZ-753-3). The link from lesson 21 to lesson 22 is the conductor's
  at merge.
- QUIZ-818-9. The worktree holds only lessons 1 to 3 and this batch, so the
  `llm_apis` group-title literal is `['Tool Calling & Selection', 'Cost &
  Model Selection']` and the reading-order row has two groups. The merge
  adds the groups between them.
- QUIZ-819-1. Does lesson 26 take the `-78` myth? No. The build printed
  `is-the-bigger-model-better: unknown claim llm_apis-78`. The Questions
  column of `-78` is empty, so the citations do not hold it, and the check
  reads claims from the citations only. Lesson 26 has no myth, and the plan
  table no longer names `-78`. Other folklore rows that key no question can
  meet the same refusal, so each batch checks the Questions column of its
  myth row.
- QUIZ-819-2. Where do the myths of lessons 25 and 27 go? `-75` goes on the
  `-74` finding, because its boundary states the `-74` result and it shares
  source [87]. `-33` goes on the `-34` finding, because its boundary names a
  2026 study of extended reasoning, and `-34` holds the 2026 budget sweep and
  shares sources [45] and [46].
- QUIZ-819-3. Which bins does the lesson 26 lineup take? "The first one did
  better" and "The first one did not always win out". `-76` and `-77` point
  to the first side, and `-79` states "sometimes no gain or worse", so it gets
  the second bin (QUIZ-760-2). The `-77` card names its measure first, the
  gain for the energy spent.
- QUIZ-819-4. How do the findings name the models? `-74` gives only the sizes
  13B and 70B, `-62`, `-79` and `-77` name no model, and each finding says
  so. `-76` names Gemma-3, Phi-4 and GPT-4o of eleven models. `-32` names
  GPT-5 and the o-series, and gives its 18 times to the row, not to one of
  its three studies (log entry 188). `-34` names o1-mini and o3-mini, and says
  that the row does not name the models of the 2026 sweep.
- QUIZ-819-5. The `-34` check first named o3-mini as the newer generation.
  The row does not say which generation is newer, so the check now says
  "newer model generations".
- QUIZ-819-6. Lesson 27 sets no `seeLessonId`. Its next lesson,
  `batching-the-work`, comes in QUIZ-820, and that merge adds the link
  (QUIZ-753-3). The look at each page at 1280 px and 375 px did not run, as
  in QUIZ-811-10.
- QUIZ-820-1. The worktree holds lessons 1 to 3 and this batch only. So
  `groups.ts` opens the Cost & Model Selection group with lesson 28 alone,
  and the Latency & Streaming group with lessons 29 and 30. The test literals
  grow to three group titles. The merge puts lessons 22 to 27 in front of
  lesson 28.
- QUIZ-820-2. Lesson 28 takes two gap rounds, both on `-123`: 30 percent and
  3.9 times, both in the claim text. `-122` gives "five" as a word, so it
  gives no round, as the plan table says.
- QUIZ-820-3. The `-123` boundary names no study and no model. The finding
  says "data on 1.5 million production tasks", not "one study" or "an
  analysis", and says that the row does not name the models.
- QUIZ-820-4. The `-26` myth goes on the `-25` finding. Its boundary names
  the 2026 experiment of `-25` as the study that found the reverse. The myth
  text gives the years of its own row (2026, 2022) and no model.
- QUIZ-820-5. `-25`, `-27` and `-28` grade a wait that a user sees, a
  presentation. No row names the model, so each finding and badge says that
  the row does not name the model or the models (QUIZ-757-3).
- QUIZ-820-6. Lesson 30 takes a lineup with three bins. `-108` and `-109`
  point in opposite directions (tokens against size), and `-112` states that
  the best choice differs. So the bins state each row: "The first one came
  out ahead", "The second one came out ahead" and "The best choice differed
  between them" (QUIZ-758-1).
- QUIZ-820-7. `-108` names Qwen2.5-14B for its 2025 study only. The finding
  names it, and says that the row does not name the other models.
- QUIZ-820-8. `seeLessonId` chains 28 to 29 and 29 to 30. Lesson 30 sets
  none: lesson 31 comes in QUIZ-821, and that merge adds the link
  (QUIZ-753-3). The look at 1280 px and 375 px did not run in this batch,
  as in QUIZ-811-10.
- QUIZ-821-1. How does this worktree open the Latency & Streaming group? It
  takes the fifth entry of `LLM_APIS_CATEGORIES` as `latencyStreaming`, adds
  the group after Tool Calling & Selection, and grows the group-title literal
  to two titles and the boss-count literal to six. QUIZ-820 opens the same
  group in its own worktree, and the conductor resolves the overlap at merge.
- QUIZ-821-2. Where does the `-81` myth go in lesson 31? On the `-68` finding.
  Its boundary states the `-68` result (8B and 70B nearly the same, queuing
  drives time to first token), and it shares source [82]. The myth text keeps
  the words of its row and its boundary only.
- QUIZ-821-3. How does lesson 31 name the models? `-68` and `-69` name the
  Apertus family and the 8B and 70B sizes, and no model version, so the
  findings say that. `-70` names no model, and its finding says so.
- QUIZ-821-4. Lesson 31 keeps the plan's detective case. It is illustrative:
  three invented clues rule out the model size and prompt processing, and the
  `-68` clue rules in the queue. The recap is a table, because a detective
  lesson takes one (QUIZ-757-1).
- QUIZ-821-5. Do `-110` and `-111` move to lesson 30? No. Both grade a fix for
  the long tail that `-113` states, which is the lesson 32 mechanism. The
  findings go `-113`, `-111`, `-110`, `-114`: the reader's own case, then the
  prompt reminder, the cap, and the client scheduler. The `claimIds` follow
  the finding order, not the plan Claims column.
- QUIZ-821-6. `-111` gives the 5,000-token cap in its boundary. The finding
  states it as the setup of the test, and no gap round uses it, as the plan
  risk list says. Lesson 32 has one gap round, on `-114` (5.8 times).
- QUIZ-821-7. `-110` grades a queueing model, not an LLM. The finding says
  that the row names no LLM, because the result comes from a queueing model
  and a simulation.
- QUIZ-821-8. In which order do the lesson 33 findings go? `-72`, `-29`,
  `-71`, `-73`: what streaming cannot hide, then the stream on the network,
  then its pace, then the largest effect, between models. The plan Claims
  column lists `-29` first.
- QUIZ-821-9. `-29` names ChatGPT, Claude and Bard. These are products, so
  the finding says that the row names no model version (QUIZ-757-3). The
  finding leaves out the fix that the boundary tests in simulation, because
  the row does not say what the fix is. `-71` grades a presentation style, so
  its finding says that the row does not name the model that made the text.
- QUIZ-821-10. Lesson 33 sets no `seeLessonId`. Its next lesson,
  `not-waiting-on-each-tool-call`, comes in QUIZ-822, and that merge adds the
  link (QUIZ-753-3). Lesson 31 links to 32, and 32 links to 33.
- QUIZ-821-11. The look at each page at 1280 px and 375 px did not run in this
  batch, as in QUIZ-811-10.
- QUIZ-822-1. Where does the `-100` myth go in lesson 35? On the `-99`
  finding. Its boundary states both `-98` and `-99`, and it shares [105] and
  [106] with them. The myth is the direct negation of the `-99` claim, so it
  takes `-99` (log entry 98).
- QUIZ-822-2. Where does the `-44` myth go in lesson 36? On the `-43`
  finding. It negates `-43` and shares source [57] with it.
- QUIZ-822-3. How does lesson 35 name the `-41` sources? The finding gives
  Gemini 2.0 Flash and GPT-4o over 1,280 episodes and the 2026 gateway study
  together, as the boundary does, and does not split the two claim halves
  between them. The badge names only the two models and the year, because
  the gateway study does not fit in 8 words.
- QUIZ-822-4. The `-98` motivating incident (3 of 11 agents lost with enough
  capacity) goes in an aside. The finding reads whole without it.
- QUIZ-822-5. The `-43` gateway catalog finding (a streaming index collision
  that corrupted tool-call payloads) goes in an aside. It is a second fact of
  the row, not the retry mechanism.
- QUIZ-822-6. Does `-42` move to lesson 37? No. It grades failover and the
  retry of a fallback, which is the lesson 36 mechanism: a retry that keeps
  the work and the history whole.
- QUIZ-822-7. Lesson 34 takes a table recap, not a lineup. The `-126` row
  states two directions (time saved, accuracy at risk), and the plan names a
  gap guesser and a ship-it only. The `-125` round sets `low` 1.6 and `high`
  5.4, both in the claim text.
- QUIZ-822-8. The worktree opens two groups: Latency & Streaming with lesson
  34 only, and Failures & Maintenance with lessons 35 and 36. `groups.ts`
  takes categories 5 and 6 from `LLM_APIS_CATEGORIES` with holes for 2 to 4.
  The group-title literal lists the three groups of this worktree. The
  conductor merges the lesson 34 group with the QUIZ-820 and QUIZ-821 lessons.
- QUIZ-822-9. Links: 34 to 35 (the group change that the plan names) and 35
  to 36. Lesson 36 sets no `seeLessonId`. Its next lesson,
  `failures-you-do-not-see`, comes in QUIZ-823 (QUIZ-753-3).
- QUIZ-822-10. The domain build stopped on "practice-citations.ts or
  folklore-claims.ts is stale" (CRLF). `npx tsc` and `check-lessons.mjs` ran
  in its place and passed. The look at each page did not run, as in
  QUIZ-811-10.
- QUIZ-823-1. In which order do the lesson 37 findings go? `-46`, `-45`,
  `-107`, then `-106`: the provider that the reader calls first, then the
  layers between the app and the provider, then a model that the team hosts.
  This is the order of the plan Claims column.
- QUIZ-823-2. Which claims does the lesson 37 detective case use? `-45`
  supports the culprit, the gateway. `-46` supports the outage suspect and
  `-106` the self-hosted suspect, and an invented clue rules out each one
  (QUIZ-762-2). The case is illustrative. `-107` stays out of the case,
  because the case has no enterprise gateway.
- QUIZ-823-3. How do the lesson 37 findings name the models? `-46` names the
  services Claude and ChatGPT, not models, and its finding says so. `-106`
  names the DeepSeek, Llama and Qwen families, not versions. `-45` and `-107`
  name no model. Only `-107` says "one study", as its boundary does.
- QUIZ-823-4. Lesson 37 takes a table recap, not a lineup, because the four
  rows compare different kinds of pairs (QUIZ-757-1).
- QUIZ-823-5. Where do the `-101` boundary figures go? The 13 and 89 percent
  and the abstraction layer go in an aside on the `-101` finding, with no gap
  round, as the Risks section says. The gap rounds are 82 percent on `-101`
  and 8 percent on `-102`, both in the claim text.
- QUIZ-823-6. Does the lesson 38 ship-it offer the abstraction layer as an
  option? No. The `-101` boundary refutes it, but `-101` already refutes the
  wait for the shutdown date, and the takeaway does not claim that a layer or
  a config value helps.
- QUIZ-823-7. Lesson 38 sets no `seeLessonId`. Its next lesson,
  `an-upgrade-that-regresses`, comes in QUIZ-824, and that merge adds the
  link (QUIZ-753-3). Lesson 37 links to lesson 38. Batch 12 adds the link
  from lesson 36 to lesson 37 at merge.
- QUIZ-823-8. This worktree opens the Failures & Maintenance group, so it
  grows the group-title literal to two titles and the boss counts to five.
  Batch 12 also opens the group, and the conductor resolves the overlap at
  merge.
- QUIZ-824-1. How does the `-103` finding give its figures? To the row, not
  to each source (log entry 188). The claim text holds 7.3 and 8.3, and the
  boundary lists two sources: three GPT-5.4 to GPT-5.6 upgrades in 2026 and
  Llama 1 to Llama 2 base models in 2024. The finding names both and does not
  say which source gave which figure. The gap round is on 8.3 only.
- QUIZ-824-2. In which order do the lesson 40 findings go? `-105`, `-48`,
  `-49`, then `-47`: the reader's own prompt edit first, then the debt that
  prompt configuration leaves, then the bugs that integration errors cause,
  then the help that a forum does not give. The plan Claims column lists `-47`
  first. The `claimIds` and the gap rounds follow the finding order.
- QUIZ-824-3. How do the lesson 40 findings name the models? `-48` names the
  provider only, so the finding says that the row names the provider, not a
  model. `-49` names three products, so it says that the row names the tools,
  not the models behind them (QUIZ-757-3). `-47`, `-104` and `-105` name no
  model, and each finding says so.
- QUIZ-824-4. Where does "one study" go? On `-48`, `-49` and `-104`, whose
  boundaries say "One". `-105` says "a look at 1,262 prompt changes", and `-47`
  says "data from Stack Overflow and the OpenAI forum", with "a second study"
  as its boundary says (log entry 148).
- QUIZ-824-5. Lesson 39 links to lesson 40 inside the batch. Lesson 40 is the
  last lesson of the area with no Overlap link, so it sets no `seeLessonId`.
  Its `notCovered` names prompt wording, which the `-105` boundary gives to
  `prompting`. The link from lesson 38 to lesson 39 is the conductor's at the
  merge of QUIZ-823.
- QUIZ-824-6. Lesson 39 opens Failures & Maintenance in this worktree, so
  `groups.ts` takes the sixth category, and the group-title literal grows by
  it. Batch 12 opens the same group in its worktree, and the conductor
  resolves the overlap at merge.
- QUIZ-824-7. The look at each page at 1280 px and 375 px did not run in this
  batch, as QUIZ-811-10. The tests, the build and the snapshot ran.
- QUIZ-824-8. The fresh read found that the `-103` gap reveal gave 8.3 with
  no model and no year. The ledger row and its source list do not tie 7.3 and
  8.3 to one of the two sources, so the reveal names both sources and says
  that the row does not say which one gave the figures (log entry 188).
- QUIZ-824-9. The fresh read found that the `-49` ship-it feedback applied a
  finding on three coding tools to the reader's app. The feedback now gives
  the scope: "In three coding tools, these errors were 37.3 percent of
  reported bugs". This is the one feedback that states its figure, against
  the rule that feedback points back, because the scope needs the figure.
