# Assessment types

The objective review reads this file. `ASSESSMENT_TYPES` in `domain/src/question-intent.ts` defines the types.

## Pick the type

Ask what the player must produce. The answers show it: they are actions, causes,
consequences, results, conclusions or sizes.

| The player says | Type |
|---|---|
| "I do this" | `practical-application` |
| "This is why it happened" | `diagnosis` |
| "This is what the idea does and does not cover" | `conceptual-understanding` |
| "This happens next" | `prediction` |
| "This data supports that, and no more" | `evidence-interpretation` |
| "With an effect of this size, I plan about that much" | `research-calibration` |

Three pairs are easy to confuse:

- **Diagnosis or prediction.** A diagnosis goes from a symptom back to its cause. A prediction goes from a change forward to its result.
- **Evidence interpretation or research calibration.** The setup shows the result in both. If the player says what the result does and does not support, it is interpretation. If the player turns its size into an amount for a decision, it is calibration.
- **Practical application or conceptual understanding.** If the player chooses an action under the limits of a case, it is application. If the player shows where an idea applies or stops, it is understanding.

If the question fits two types, its objective is possibly two objectives. Write the
objective as one verb, and the verb picks the type: choose, diagnose, distinguish,
predict, interpret, estimate.
