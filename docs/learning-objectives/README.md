# Learning objectives

An author plans a bank here before the questions exist: which decisions a player learns to make, and which
situations practice them. E105 made this folder. It is authoring data. No player receives it, and neither
`domain/src` nor the database schema reads it.

| File | Holds | Owner |
|---|---|---|
| `<area>.json` | The catalogue: the objectives of one area | The author of the bank |
| `mappings/<area>.json` | Which question practices which objective, in which situation | The author of the questions |

`<area>` is the name of the ledger in `docs/research/practice/`, such as `vibe_coding`.

## The catalogue

```json
{
  "area": "vibe_coding",
  "objectives": [
    {
      "id": "vibe_coding.short-kebab-name",
      "category": "A category of the bank, word for word",
      "action": "One observable action that starts with a verb",
      "principle": "The idea that makes the action correct",
      "prerequisites": ["What the player must know before"],
      "misconception": "The belief that leads to the wrong action",
      "limits": ["Where the principle stops"],
      "takeaway": "What the player does on the next project",
      "situations": [
        { "id": "vibe_coding.short-kebab-name.first-situation", "pattern": "release-decision", "description": "..." },
        { "id": "vibe_coding.short-kebab-name.second-situation", "pattern": "diagnosis", "description": "..." }
      ],
      "evidence": [
        { "claimId": "vibe_coding-04", "role": "supports", "basis": "observed", "note": "What the row gives" }
      ]
    }
  ]
}
```

- An objective `id` is stable. It never changes and is never used again.
- A `situations` entry is the scenario of the epic. Its `id` is the `scenarioId` of a mapping. An objective has two or more.
- `pattern` is a short kebab-case name for the shape of the exercise. Questions with one pattern look alike.
- `role` is `supports`, `limits`, `background` or `unscored-prediction`. Only `supports` can be behind a scored key.
- `basis` is `observed` for a measured result, `inferred` for a practical conclusion, or `unknown-mechanism` when no
  source explains the cause.

## The mapping

```json
{
  "area": "vibe_coding",
  "questions": [
    {
      "questionKey": "the key of the question, as `questionKey` gives it",
      "version": "the hash of its words, as `textKey` gives it",
      "file": "mid.ts",
      "objectiveId": "vibe_coding.short-kebab-name",
      "scenarioId": "vibe_coding.short-kebab-name.first-situation"
    }
  ]
}
```

- A question with no entry is unmapped. A report says so, and never guesses an objective.
- A cosmetic edit keeps `questionKey` and changes `version`, as ADR 0006 says.
- The blind form of a question holds nothing of these two files.

## The link to a lesson

A mapping can also hold the list `lessons`, beside `questions`. Each entry joins the worked example of a lesson to one
scored question on the same objective. QUIZ-1331.

```json
{
  "lessons": [
    {
      "lessonId": "the id of a lesson in domain/src/lessons/",
      "exampleClaimId": "vibe_coding-100",
      "objectiveId": "vibe_coding.short-kebab-name",
      "scenarioId": "vibe_coding.short-kebab-name.second-situation",
      "questionKey": "the key of a question in the list `questions`"
    }
  ]
}
```

- `exampleClaimId` names the finding whose `aside` holds the worked example.
- `scenarioId` is the situation of the worked example. The question must have a different one.
- `validate-objectives.mjs` checks that the lesson, the example and the question exist. It compares only the ids of the
  situations, so read the two texts beside each other.
- The list is optional, and it holds no result of a player. The progress and the answers stay in their present stores.
