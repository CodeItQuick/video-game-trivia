# Change the question skills so that they teach principles

This is a proposal of 2026-12-27. No skill and no question changed yet. It answers a play test of ten Vibe Coding
questions. The player scored 10/10 and said that the questions test programming, and not work with an AI.

## The feedback is correct

- 243 of the 400 Vibe Coding questions show code, without the logs: junior 65, mid 87, senior 65, staff 26.
- I read the start of `requiredKnowledge` in 20 questions, five for each tier. Almost all of it is a detail of a tool, for example
  "in `new Date(year, month, day)`, JavaScript counts months from 0". One of the 20 is about AI.
- I read four staff questions in full. They are about a Kubernetes deploy strategy, a card authorization, a read replica and
  public order numbers. The agent is only the author of the setup.

## The skills cause it

| Skill | The words that cause it | The effect |
|---|---|---|
| `designing-learning-objectives` | "something real that the developer has in front of them, such as a prompt, a diff, a log" and "not a fact to remember" | The objective names an artifact and a bug. It never names the principle |
| `sharpening-quiz-questions` | "Each wrong answer must fail because of how the software or the AI works" | A detail of SQL or JavaScript is the easiest way to obey this |
| `sharpening-quiz-questions` | "if the answer stays the same when you remove the AI" | The rule is correct, but the author judges its own question, and nobody checks it |
| `reviewing-question-clarity` | It asks what the question tests, and has no rule for a wrong subject | A clear SQL puzzle gets `keep` |

## Where I do not follow the feedback

1. **Its AI removal test rejects its own examples.** Remove the AI from its questions about a demonstration, about decomposition
   and about production readiness, and the answers stay the same. A better test asks which knowledge decides the answer. It
   must be knowledge of the subject of the bank. This also works for the database bank, where SQL is the subject.
2. **Its examples are easy to guess.** "It allows developers to evaluate and direct the work they delegate" sounds correct
   without any knowledge. A bare "why" question turns into a slogan. Keep a short situation, and make the principle decide it.
3. **The 50/30/20 split is a guess**, as the feedback says. Do not put it into a skill.
4. **Not every concept of its table belongs here.** The Vibe Coding categories already rejected Productivity, because the
   `ai_workflow` ledger owns it (ADR 0003).

The list of principles exists already. `docs/learning-objectives/vibe_coding.json` has 20 objectives, and each one has a
principle, a misconception, a takeaway and two situations. The skills do not mention it.

## The new text of the skills

Each skill stays one paragraph. The front matter does not change.

### `designing-learning-objectives`

> Read one claim from the vibe coding claims, or the claim that I name, together with its grade and its limits. First name the
> principle behind it: one sentence that says why work with an AI goes well or badly, and that stays true with another
> language, framework or model. Look in `docs/learning-objectives/vibe_coding.json` first, and use its principle when one
> fits. Then write one learning objective in the form "Given this situation, decide, predict or explain that, because of the
> principle". The situation is a moment in which a person gives work to an AI, checks it, repairs it or releases it. For
> example, the claim "vague prompts fail more often" gives the principle "a request with two readings gets one of them, and
> you do not control which one", and the objective "Given a request and a result that is wrong but follows it, decide whether
> to repair the code or the request". Set the depth by the tier: junior understands the principle, mid explains how it works,
> senior chooses when two principles pull in different directions, and staff predicts what it does to a team or a product over
> time. Test the objective before you reply: name a very different project in which the developer uses the same principle
> tomorrow, and if you cannot, the objective is too narrow. Do not promise more than the claim supports, and if it has no
> practical use for a developer, say so and do not force one. When I ask for more than one objective, spread them over
> different principles. Reply with the principle, the objective and the wrong belief that it corrects, and do not write a
> situation, a question or a file.

### `sharpening-quiz-questions`

Replace the first paragraph. Keep the part about code blocks, tables and lists.

> Take one learning objective with its principle, or a question that I name, and write one question that a developer can
> answer only with that principle. If a question has no principle, name one first. Put a short, realistic situation in the
> setup, and keep only the facts that change the reasoning. Then name the one piece of knowledge that decides the answer. It
> must be knowledge of the subject of the bank: in a vibe coding question, it is about how to delegate work to an AI, check
> it, repair it or release it. If a detail of a language, a database, a browser or a tool decides, choose another question,
> also when an agent wrote the code. Show code, a log or a table only as evidence that any developer reads in a few seconds,
> and never as the puzzle. Do not ask for the principle itself, because the answer then sounds like good advice and anybody
> can guess it. Ask what the situation shows, what to do next, why something happened or when a method stops working. Write
> one correct answer and three wrong ones that a competent developer would defend. Each wrong answer must come from a real
> wrong belief about the principle, or from a good principle that does not apply here. Make a harder question with more
> principles or a real trade-off, and never with harder code. Give all four the same length, grammar and confidence, so that
> nobody can guess the answer from its form. Then try to defend each wrong answer, and replace it if you can win. Put the
> correct answer in `c`, the wrong ones in `a`, `b` and `e`, and copy the other fields and the format from a question beside
> it. In the explanation, start with the principle as a rule that the player can use tomorrow, then say which fact decides and
> why each wrong answer fails, and end with a different situation in which the rule also helps. Reply with the question, and
> change the bank only when I ask. When you do, replace the question at its position, and never insert, delete or move one,
> because the evidence and the history of the players depend on it.

### `reviewing-question-clarity`

Add this after the sentence that ends with "is enough to find the answer":

> Ask it also to name the one piece of knowledge that decided its choice, and to write the rule that it learned and use it in
> a very different project. Give a second fresh agent only the question and the four answers, without the setup, and ask it to
> choose.

Add this before "Reply with one verdict":

> The verdict is `replace` when a detail of a language, a database, a browser or a tool decided the choice and that is not the
> subject of the bank, or when the reader found no rule that helps in another project. The verdict is `reword` when the second
> agent chose the correct answer without the setup and its reason is that this answer sounds like good advice.

## One question before and after

The first senior question asks which data `INSERT OR REPLACE` still breaks in SQLite. Its idea is good: "When a repair restores
one lost value, ask what else the same operation lost." Only a person who knows SQLite can answer it. This draft tests the idea:

> A nightly import that an agent wrote makes hidden products visible again. You report it. The agent changes the import, and
> the next morning the hidden products are still hidden.
>
> What do you know about the import now?
>
> - a: The cause is repaired, because the products stayed hidden for a night
> - b: The other product data is safe, because the same import writes it
> - c: The fault that you reported is gone, and its cause is still unknown
> - e: Nothing is certain, because the same agent wrote both of the versions

No fresh reader reviewed this draft.

## What else must change

- **`docs/question-quality/difficulty.md`** has only technical examples, so an author who reads it returns to code. It needs one
  conceptual example for each level.
- **E106 asks for more technical depth**, and this proposal reverses that for the Vibe Coding bank. The backlog must say so. If
  it does not, the next author finds two rules that disagree.
- **The target "70% or more need software knowledge"** can stay. Its field also counts the experience of a developer.

## Order

1. Change the three skills.
2. Rewrite the ten questions of the play test, and play them.
3. Rewrite the bank only if those ten are better. Git shows two rewrites of the senior and staff files and three of the
   junior and mid files on 2026-12-25 and 2026-12-26.
