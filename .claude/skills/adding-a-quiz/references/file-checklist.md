# The file list, recovered from the commits

Not copied from `frontend/src/quizzes/CLAUDE.md`. Every line below is present in
at least two completed quiz builds, recovered with `git show --stat`.

## Evidence

| Commit | Quiz | Half |
|---|---|---|
| `1112098` | System Design (QUIZ-018) | frontend |
| `a227579` | DevOps (QUIZ-019) | frontend |
| `aaaafd5` | Agile (QUIZ-020) | frontend |
| `8dd782c` | Security (QUIZ-021) | frontend |
| `966e8ee` | DSA (QUIZ-022) | frontend |
| `04c843a` | Frontend Specialisation (QUIZ-023) | frontend |
| `dfefe54` | Work Style (QUIZ-050) | frontend |
| `a10b637` | Agile bank (QUIZ-012) | domain |
| `3ea77d3` | DSA bank (QUIZ-014) | domain |
| `c74955d` | Frontend bank (QUIZ-015) | domain |
| `5d31f25`, `bab70d8`, `94e6f3e` | code-quality, software-testing, work-style | domain registration only |

Five of the six frontend commits are byte-identical in shape: registry, two
views, one definition, one test. That is the intersection.

## Domain half — always first

```
domain/src/<topic>-questions/<tier-1>.ts      10 questions
domain/src/<topic>-questions/<tier-2>.ts      10 questions
domain/src/<topic>-questions/<tier-3>.ts      10 questions
domain/src/<topic>-questions/<tier-4>.ts      10 questions
domain/src/questioners/<topic>-questioner.ts   extends TieredQuestioner
domain/src/questioners/questioner-factory.ts   one `if` line + one import
domain/tests/questioner-factory.test.ts       one case for the new type
```

Then, from `domain/`:

```bash
npm test -- --run && npm run build && npm run lint
```

`npm run build` writes `server/src/domain/dist/`. Commit that output; never
hand-edit it. `a10b637` shows the dist files landing in the same commit as the
source, and `94e6f3e` shows a registration commit carrying only
`questioner-factory.js` with it.

### The questioner

`domain/src/questioners/dsa-questioner.ts` is the shortest complete example: four imports,
one `super()` call, four category labels. The four tier names are per-topic
(`architect/principal/staff/distinguished`, `rookie/sre/platform/staff`,
`team_member/scrum_master/agile_coach/enterprise_coach`), and they show in the
UI through the labels, so pick names a candidate would recognise.

A Likert survey (`mbti`, `work-style`) implements `IQuestioner` directly instead
of extending `TieredQuestioner`, re-exports its banks through an
`index.ts`, and has no `mmr` and no correct answer.

## Frontend half

```
frontend/src/quizzes/<topic>/<topic>-quiz.definition.ts
frontend/src/quizzes/<topic>/GameOver.vue               only if not tiered; see The views
frontend/src/quizzes/<topic>/QuizStatistics.vue         only if not tiered; see The views
frontend/src/quiz-registry/quiz-registry.ts             import + array entry
frontend/test/features/game-over/statistics.test.ts     questionerType union
```

Plus, for any quiz with a personality or profile result:

```
server/src/app.js                                 one questionerType flag + its payload fields
frontend/src/quizzes/statistics-types.ts          the result fields on StatisticsData
```

Recovered from building Leadership (QUIZ-025), not from the earlier commits:
`/api/statistics` gates `mbtiPersonalityType`, `mbtiScores`, `workStyleProfile`
and `workStyleTopFactor` behind per-type booleans, so a Likert quiz that skips
this ships views that fetch `undefined` and render blank without an error.

Plus, only where the quiz needs it:

```
frontend/src/quizzes/<topic>/<topic>-factors.ts   labels/order shared by both views
domain/src/role-track.ts                          a branch, or the quiz is unplaced
server/public/assets/*, server/src/dist/*         rebuilt frontend bundle
```

`work-style-factors.ts` in `dfefe54` is the fourth file
`frontend/src/quizzes/CLAUDE.md` never mentions. It exists because both
`GameOver.vue` and `QuizStatistics.vue` needed the same nine labels and the same
display order, and neither view is the natural owner. Any quiz whose two views
share a category vocabulary needs the same file.

## The definition

```ts
import type { QuizDefinition } from '../../quiz-registry/quiz-registry';
import { rankedGameOver } from '../../components/ranked-game-over';
import TieredStatistics from '../../components/TieredStatistics.vue';

export const topicQuizDefinition: QuizDefinition = {
  id: 'topic',                 // URL-facing; need not equal the directory name
  label: 'Topic Quiz',         // shown on the branch card and the results
  emoji: '🧮',
  buttonColor: 'bg-indigo-600 hover:bg-indigo-700 focus:bg-indigo-700',
  totalQuestions: 10,
  releasedOn: '2026-08-30',    // required; the day the bank first shipped
  questionerType: 'topic',     // must match the factory branch exactly
  showTags: true,
  answerStyle: 'multiple-choice',
  autoAdvance: false,
  answerCount: 4,
  estimatedMinutes: 3,         // optional; overrides the derived estimate
  gameOverComponent: rankedGameOver({
    quizName: 'Topic Quiz',    // "You completed the Topic Quiz by answering 10 questions!"
    ranks: [                   // a rank shows while the final MMR is under `below`
      { below: 2000, title: 'Topic Beginner' },
      { below: Infinity, title: '🏆 Topic Legend' },
    ],
  }),
  statisticsComponent: TieredStatistics,
};
```

`id`, the directory name and `questionerType` are three separate strings and the
existing quizzes do not keep them equal: `frontend-specialisation/` holds
`frontend-quiz.definition.ts` exporting `id: 'frontend'`. `questionerType` is the
one that must match the domain, because it is what the factory switches on and
what `GamePlay.vue`, `GameOver.vue` and `QuizStatistics.vue` look up the definition
by.

## The views

Both are presentational and receive results as props. A tiered quiz uses the
shared `frontend/src/components/TieredStatistics.vue` and writes no
`QuizStatistics.vue` (QUIZ-717). It also builds its results screen with
`rankedGameOver` and writes no `GameOver.vue` (QUIZ-718). Only a quiz whose
screen or panel differs, such as `leadership/`, `mbti/` or `work-style/`, keeps
its own file.

Import every stat type from `frontend/src/quizzes/statistics-types.ts`. It owns
`TagPerformance`, `DifficultyStats`, `CategoryPerformance`, `StatisticsData` and
the three `getPerformance*Class` helpers. A view that redeclares one drifts out
of step the next time the shape changes, and `validate-quiz.mjs` fails on it.
