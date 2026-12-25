# The technical difficulty of a question

All banks use this page. It says which reasoning each difficulty level needs, and how an author records
it. QUIZ-1340 wrote it on 2026-12-25, from sections 5 and 6 of [the criteria of E106](e106-acceptance-criteria.md).

## The four levels

The tier of the bank file gives the level. `DIFFICULTY_OF_TIER` and `tierOf` in `domain/src/question-intent.ts`
hold the map, also for a bank with its own file names, such as `devops-questions/sre.ts`. A question has no
second field for its difficulty. If the reasoning does not fit the tier, change the question or move it.

| Tier | Level | What the player does |
|---|---|---|
| junior | Beginner | Recognizes or explains a technical concept |
| mid | Intermediate | Applies a concept to a realistic development scenario |
| senior | Advanced | Diagnoses a problem, or evaluates competing technical solutions |
| staff | Expert | Evaluates trade-offs between two or more constraints that affect each other |

## What does not raise the level

Count the steps of technical reasoning from the setup to the key. Nothing else raises the level.

- **A rare term.** "What is the name of the pattern with one query for the list and one for each row?" stays Beginner,
  because the player only remembers a name.
- **A longer text.** Beginner question 2 below stays Beginner with 60 more words about the shop.
- **Obscure trivia.** The result of a study or a default value of a tool is recall, also when few people know it.
- **Arithmetic** that is not a part of the objective.

A short question can be Expert. The difficulty and the reading effort are two separate judgments.

## Two examples of each level

These are models and not questions of a bank. Each one shows the key only.

### Beginner

1. "Your app installs one package, and `npm ls` shows twelve. What are the other eleven?" Key: "Transitive dependencies".
   The player recognizes a concept.
2. "A page lists 20 products and sends 21 queries. What is this pattern called?" Key: "N+1 queries". The player
   recognizes a concept.

### Intermediate

1. "An AI tool wrote `db.query("SELECT * FROM users WHERE name = '" + name + "'")`. How do you stop SQL injection
   here?" Key: "Pass `name` as a bound parameter". The player applies one concept to one line of code.
2. "A test passes alone. It fails after a test that adds a user to the same database. What do you change?" Key: "Roll
   back the database after each test". The player applies test isolation.

### Advanced

1. "A rolling deploy renames a column. For ten minutes, about half of the requests fail, and then the errors stop.
   What failed?" Key: "The old instances still read the old column". The player connects the time of the errors with the two
   versions that run together.
2. "A client retries after a timeout, and some customers get two orders. The client must still retry. Which fix do you
   choose?" Key: "Send one idempotency key with both attempts". The player compares fixes and rejects those that lose an order.

### Expert

1. "Three services read a column that you rename. They deploy on different days, nobody accepts downtime, and each release must
   roll back for a week. Which plan works?" Key: "Write both columns, and drop the old one a week after the last deploy". Each
   constraint removes a plan that the others permit.
2. "Two regions sell the same stock. Both must take orders when the link between them fails, and you can never oversell. How do
   you share the stock?" Key: "Give each region its own part of the stock". Availability and correctness limit each other.

## What the intent records

A new or changed question states two fields in its `intent`. Rule QQ037 fails a question that does not.

| Field | What to write |
|---|---|
| `needsSoftwareKnowledge` | `true` when the player needs the knowledge or the experience of a developer. Then name it in `requiredKnowledge`. `false` when an intelligent reader with no such knowledge reaches the key from the text |
| `reasoning` | The hardest step to the key, from the table below |

| `reasoning` | The player | The usual level |
|---|---|---|
| `recall` | Remembers, recognizes or explains a concept | Beginner |
| `apply` | Uses a concept in the given scenario | Intermediate |
| `analyze` | Connects facts to find a cause or a failure mode | Advanced |
| `evaluate` | Compares solutions against constraints | Advanced or Expert |

**A recall question in the senior or staff tier fails the check.** No exception accepts it. The other pairs are
advice, because a mid question can also ask for a simple diagnosis.

## The three shares of a bank

`npm run questions:report` prints the table "Technical depth" with these targets:

- 70% or more of the questions need software knowledge.
- 60% or more apply, analyze or evaluate.
- 20% or less ask only for recall.

A share counts only the questions that state both fields. The table also gives the number of questions that do not. Read
that number first: a share of 5 questions says nothing about a bank of 400.

**An exception.** An introductory or nontechnical objective can need only recall, or no software knowledge. Write the reason in
`depthException`. The report counts that question apart, and it is in no share. A question that needs software knowledge and more
than recall needs no exception, so the check fails one there.

A validated objective is more important than a share. Do not write a harder question that leaves its objective to reach a target.
