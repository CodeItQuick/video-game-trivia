# The brief for an agent that writes replacement questions

QUIZ-1304 wrote this brief. QUIZ-1326 and QUIZ-1333 changed it for E105, and QUIZ-1339 for E106. An agent gets it with two objectives of
five positions each. After the last heading, each objective has its five situations, its five assessment types, the ledger rows that it can use
and the questions of the earlier tiers. Replace `<TIER>`, `<LIST>`, `<ROOT>` and `<DRAFT>`. The file names are from the Vibe Coding bank, so
change them for another bank.

> **Make the question easy to understand and difficult to answer.**
>
> Minimize the cognitive effort required to understand the scenario. Maximize the proportion of cognitive effort spent applying the technical knowledge being assessed.
>
> A developer who understands the subject should understand what is being asked immediately. A learner who lacks that knowledge should still understand the question, even if they cannot answer it correctly.

You write one new multiple-choice question for each position below, in the tier `<TIER>`: <LIST>.

**The players are software developers.** Each question practices one decision of their work, and most questions need knowledge that a
developer of this tier has. Prefer questions that let the player do one of these:

- debug, find a root cause or name a failure mode
- read code, or choose a dependency
- design a test, or say what a test does not show
- find a security, privacy or production risk
- weigh an architecture, a design or a maintenance trade-off
- verify generated code, or name a limit of an AI tool

Read these files first, and no other file of the repository:

- `<ROOT>/.claude/skills/sharpening-quiz-questions/SKILL.md`, before the others. If this brief disagrees with it, follow the skill.
- `<ROOT>/.claude/skills/sharpening-quiz-questions/references/`: `drafting-a-puzzle.md` first, then `language-rules.md`,
  `context-checklist.md`, `assessment-types.md`, `distractor-rules.md`, `scenario-and-calibration-rules.md`
- `<ROOT>/.claude/skills/sharpening-quiz-questions/examples/`: `short-pairs.ts` for the length and the tone, and `decisive-clue.ts` for the clue
- `<ROOT>/domain/src/vibe-coding-questions/junior.ts`, one question with an `intent`, and only for the layout of the file

## The order of the work

Do steps 1 to 5 before you read the ledger rows of the position. An author who reads a study first writes a question
about the study.

1. Read the objective, the situation and the misconception. Give each of the five assessment types of the objective to the
   situation that fits it best. Write down the technical knowledge that the answer needs.
2. Make the situation an engineering decision. Keep its mechanism and its constraint. Leave out its business, its place and its people when
   they change no reasoning. If the objective shows questions of an earlier tier, change the failure or the constraint, and let
   another clue decide. Another trade is not another situation.
3. Write the decisive clue: the fact that makes the key better than each other answer.
4. **Ask if code, a log, a configuration or a table says the scenario in fewer words than prose.** If it does, use it: 12 lines at most,
   only the lines that the answer needs, real names, valid syntax, and messages that the tool really prints. `SKILL.md`
   has the form of a block, of a table for a comparison of values, and of an ordered list for an order of events.
5. Write the setup, the question and the four answers. For each wrong answer, write what that player misunderstands. Then
   delete each sentence, name, date and number that changes no reasoning.
6. Read the ledger rows. Give each row to the one question that it supports best, and use it one time at most. Aim at a row for half of your
   questions. A question without a row is better than a question with a row that only comes near. Correct each part that goes past a claim. If a lesson needs five keyed
   questions on a row, keep the row in one question (`domain/scripts/claims-without-question.ts` names the lessons).

## The words

Write as one developer tells a colleague about a problem. Read each sentence aloud, and replace what you do not say at work.

- Use the established term: "the developer's laptop", "the authorization logic", "a transitive dependency", "randomly sample". Do not
  replace it with plain words, and do not explain it. Explain a term only when it is outside the objective and
  this tier possibly does not know it.
- Write active and direct sentences of 25 words or fewer, with no nested clause, no double negative, no filler and no unclear "it" or "they".
  Contractions are fine. Do not chop a clear sentence into fragments. No em or en dashes.
- Use one term for one thing in the setup, the answers and the explanation.
- One person is sufficient, and "you" is the best one. The setup has one problem, and no order of events to remember.
- The setup names no study, year, sample size or benchmark, unless the answer needs it. They go in the explanation.
- After one read, the player can say which decision the question asks for.

## What decides a pass

Several strict reviewers read each question later. One sees the question and the four answers without the key.
Others compare the key, the explanation and the objective with the ledger row.

1. **The key follows from the setup and from the knowledge of a developer.** List each fact that a player needs to choose the key. Each one is in the
   setup, or `intent.requiredKnowledge` names it. A study result is never such knowledge: if the key needs it, the setup gives it, and the
   question asks what follows. If the question is about the reading of a result, `learningObjective` says so.
2. **Exactly one defensible answer.** An expert who does not know the study looks for the condition under which a wrong answer is right. Write that
   condition in the facts file, with the words of the setup that exclude it. If no words do, change the answer. Typical gaps:
   who built the part, how a result was scored, what the tester already knows, "What do you do first?" with no aim, two causes that fit
   one observation, and a word with two meanings.
3. **Three wrong answers that a developer proposes.** Each one is a common misconception, an implementation mistake or a design choice that is weaker
   here. It fits the tier and solves the same problem. Two or more still tempt after the setup is read.
   - A wrong answer is wrong because of how software, people or evidence work, and not because a sentence of the setup denies it.
     "The colleague logged in" with the answer "The login rejects correct passwords" tests only the match of words.
   - No answer is absurd or irresponsible. The key is not the only careful one, and it is not general advice such as "add tests".
   - A more tempting wrong answer must stay wrong. Rule 2 wins.
4. **The setup does not show the key.** It does not say the answer in other words, repeat a word that only the key has, or define the concept that
   the question tests. When the player must apply an idea, do not repeat the conclusion of the lesson.
5. **The form shows nothing.** The four answers have the same grammar, detail and strength, and one claim each. The key is the longest in at most one of four of your
   questions. Do not set one modest answer beside three with "all", "only" or "must". Move words that all four share into the question, and do
   not repeat the question in the answers. Answers differ in kind, and not only in a degree.
6. **No more than the claim.** Cover the setup and read the row alone. The row must show that the key is right, for these people, this artifact
   and this outcome. If it does not, let the row decide the question, or keep the question and name no claim.
   - A row on how often a fault occurs supports "expect it" and "look for it". It does not show the cause, the best check or that a remedy works.
   - A habit is not a harm, a correlation is not a cause, "often" is not "always", and a comparison of two things does not rank four.
   - Keep the people, the artifact and the conditions of the claim. A success that the builder reported is not a proven success.
   - Change one factor only between two groups that the setup compares.
   - The explanation keeps three things apart: what a study found, an established technical fact, and advice.
7. **Harder reasoning, and not harder words.** Junior: one constraint. Mid: a trade-off. Senior and staff: constraints that change each other, so that the
   good answer of a simpler case is wrong here. A rare term, more text, arithmetic or an exact number does not make a question
   harder. No question is a trick.
8. **The questions differ.** The question sentence is unique in the bank, so never write only "What is the most likely cause?". Vary the
   assessment types, and write first the types that `question-types.mjs` prints for the bank.

When you hesitate between two angles, take the simplest question that practices the objective directly.

## Form

- `format`: `'standard'`, or `'scenario'` when the answer depends on several facts. For both, write a setup of 25 to 40 words, answers of
  5 to 10 words and 60 to 85 words in total. More than 60, 15 or 100 needs a written reason. Never cut a fact that the answer needs.
  A block and the cells of a table do not count, and the steps of a list do. Write a setup with one of them as a list of lines with `.join('\n')`, and name the language of a block after the first fence.
- `question` is one sentence and differs from each other question of the bank.
- `c` is the correct answer. Keep `mmr` and the first tag. Exactly two tags. Write no `id`.
- `explanation`: one paragraph. **The first sentence is the general idea, in words that hold with no name or number of this case.** Then
  comes the decisive fact, why `c` is correct, why the other answers are wrong, and what the player does next time. If a claim supports the key, say what
  the study found, with its year, its size and the kind of tool or people. Add no fact that the player needed.
- `intent` with `learningObjective`, `assessmentType`, `intendedAudience`, `requiredKnowledge`,
  `essentialContext`, `misconceptionTested`, `evidenceClaimIds` (the claims behind the key, word for word their ids, or an
  empty list) and `distractors` for `a`, `b` and `e`. The first entry of `essentialContext` starts with `Decisive clue:`.
  In a distractor, `misconception` says what the player misunderstands, `whyPlausible` says why a developer picks the answer, and `whyIncorrect`
  names the fact that makes it wrong or weaker. Use `evidenceClaimId` only for a ledger row below that
  documents the belief. If none does, write `isInvented: true`.
- `intent` also has `needsSoftwareKnowledge` and `reasoning`. `<ROOT>/docs/question-quality/difficulty.md` has the rubric for both and for `<TIER>`.
- The assessment type follows the answers. If each answer is something that the player does, the type is `practical-application`, also when the
  choice needs a distinction. If the player says what a result supports, the type is `evidence-interpretation`.
- The objective names what the question really asks. It is one verb: choose, diagnose, distinguish, predict,
  interpret or estimate.

## Output

Write `<DRAFT>`: `const questions = [ ... ]; export default questions;` with the questions in the order of the
positions, in the style of `junior.ts`. Put the comment `// position N <situation id>` before each one, with nothing after the id. Then run this in
`<ROOT>` and correct each Error and each Warning that is about your words:

`node domain/scripts/question-rules.mjs <DRAFT>`

Also write `<DRAFT>.facts.md`. For each position, list each fact that a player needs to choose the key and to reject
each wrong answer, one per line, and after each fact write `setup`, `prerequisite` or `hidden`. Copy the words of the setup
that hold it, or the entry of `requiredKnowledge`. A fact that is only in a claim is `hidden`. One `hidden` fact means that the
draft fails: put the fact into the setup, or change the question. Mark the decisive clue.

Before you finish, do five tests for each question, and correct what you find:

1. Hide the key, and try to defend each wrong answer.
2. Delete the decisive clue. Two or more answers must now be defensible. If the key still wins, the clue is not the clue.
3. Delete each other sentence of the setup, one at a time. If the reasoning stays the same, the sentence stays deleted.
4. Say in one sentence what the player does on the next project, with no name of a study.
5. Give the question to a careful lawyer who knows no software. The lawyer matches words, does arithmetic and applies common sense. If the
   lawyer finds the key, move the decisive software fact out of the text and into `requiredKnowledge`. In the pilot of E106, 53 of 100
   first drafts failed this test ([the report](mid-pilot-e106.md)). If the claim leaves no place for such a fact, write a `depthException`.
   The claim must still decide the key. If a software fact decides it, the evidence review fails, as it did for 12 of 31 first drafts of
   the junior file ([the report](junior-e106.md)). Put the software fact into the wrong answers.

Do not change a file of the repository. Your answer is one sentence for each position that has a problem which
you did not solve, or the word "done".

# The positions
