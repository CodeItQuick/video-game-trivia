# The brief for an agent that writes replacement questions

QUIZ-1304 wrote this brief, and QUIZ-1326 and QUIZ-1333 changed it for E105. An agent gets it with two objectives of five positions each. After the last
heading, each objective has its five situations, its five assessment types, the ledger rows that it can use and the questions of the earlier tiers. Replace `<TIER>`, `<LIST>`, `<ROOT>` and `<DRAFT>`. The
examples and the file names are from the Vibe Coding bank, so change them for another bank. It is for each tier:
no question of any tier needs the finding of a study that the setup does not give.

You write one new multiple-choice question for each position below, in the tier `<TIER>`: <LIST>. Write a question
that practices the objective of the position in its situation. A claim is not the subject: it supports the
objective, limits it, or is not used at all. The players are software people, and the quiz tests practical
judgement about software that is built from prompts.

Read these files first, and no other file of the repository:

- `<ROOT>/.claude/skills/sharpening-quiz-questions/references/`: `drafting-a-puzzle.md` first, then `assessment-types.md`, `distractor-rules.md`,
  `context-checklist.md`, `language-rules.md`, `structure-rules.md`, `scenario-and-calibration-rules.md`
- `<ROOT>/.claude/skills/sharpening-quiz-questions/examples/decisive-clue.ts`, the models of a good question
- `<ROOT>/domain/src/vibe-coding-questions/junior.ts`, one question with an `intent`, and only for the layout of the file

## The order of the work

Do steps 1 to 3 before you read the ledger rows of the position. An author who reads a study first writes a question
about the study.

1. Read the objective, the constraints of the situation and the misconception. Give each of the five assessment types of the
   objective to the situation that fits it best. The situation fixes the shape of the exercise and the fact that decides it. Add
   the details that the question needs. If the objective shows questions of an earlier tier, move the situation to another trade with other
   facts, and let another clue decide it.
2. Write the decisive clue: the fact that makes the key better than each other answer.
3. Write the setup, the question and the four answers. For each wrong answer, write what that player misunderstands.
4. Read the ledger rows. Give each row to the one question that it supports best, and use it one time at most. The
   lessons show the questions of a row, so aim at a row for half of your questions. The way that passes most often: put the finding, or a case that is a
   plain example of it, in the setup, and ask what it shows, what to expect, or which conclusion goes too far. A question without a row is
   better than a question with a row that only comes near. Correct each part that goes past a claim. Add a number or a date only if the answer needs it.

## What decides a pass

Several strict reviewers read each question later. One sees the question and the four answers without the key.
Others compare the key, the explanation and the objective with the ledger row.

1. **The key follows from the setup.** The setup holds the decisive clue, and sound reasoning from it is enough. Do not
   ask what a study found, because no reasoning reaches it. Put the finding in the setup when the player needs it, and
   ask what the player does, concludes or predicts. Do not state the answer itself in the setup.
2. **Exactly one defensible answer.** A person who knows the subject can say why each wrong answer is weaker.
   If a colleague can defend it, change the setup or the answer.
3. **Two or more wrong answers still tempt after the setup is read.** This is the defect that fails most
   drafts. The setup must not cancel the wrong answers one by one. A wrong answer is wrong because of how
   software, people or evidence work, or because of a step of thought from the setup, and not because a sentence of
   the setup denies it. Each wrong answer tries to solve the same problem, and a real colleague proposes it.
   - Fails: "The colleague opened each page, logged in and bought a product. Which fault did the check miss?" with
     "The login rejects correct passwords". The player matches words. Better: say only that the colleague used the
     shop for a day, and let each wrong answer be a fault that looks hidden and that use does show.
   - Fails: "The owner adds features without help. Which work goes to the developer?" with "Add features".
   - Fails: "A free tool" with the answer "They want a tool that costs less".
   - Fails: three of four people succeed, and the key is the only one who does not.
   Test each wrong answer: which words of the setup remove it? If a few words remove it with no thought, change it.
   **A clue is good, and a giveaway is not.** A careful person who reasons from the setup reaches the key, also with no
   other knowledge. That is the aim. The question fails when the person needs no thought: the key repeats a word of
   the setup, the setup says the answer, or the other three answers are silly.
   **No question needs a hidden study result.** If the key needs the finding, write the finding into the setup and ask what
   follows from it. Name the belief of the strongest wrong answer in `intent.misconceptionTested`. The setup gives the
   fact that corrects this belief, and it does not announce that the belief is wrong.
   **A higher tier gets a harder situation.** Junior: one constraint. Mid: a trade-off. Senior and staff: constraints
   that change each other, so that the good answer of a simpler case is wrong here. Do not use a rare term, an exact
   number or a surprising result to make a question hard. Use simple words, and make the decision hard. No question is a trick.
4. **The form shows nothing.** The four answers have the same grammar, about the same length and the same
   strength. The key is the longest answer in at most one of four of your questions. It is not the only careful one or the only one with a reason. Two wrong answers
   are not "always" and "never" beside a moderate key.
5. **No more than the claim.** Stay inside the claim and its boundary in the setup, the key and the
   explanation: the sample, the year, the measure, the strength. No cause from a correlation. A recommendation is
   practical advice that follows from the finding, and not a second finding.
   - One third of the drafts fail here. "Which rule helps them most?" or "Which change most improves X?" asserts an
     effect that the study did not measure. If the study found a gap, a habit or a fault, ask "Which rule addresses
     this habit?", "Which check finds this fault?" or "What is the most likely cause?".
   - Do this test on each draft: list the facts that a player needs to choose the key. Each one is in the setup, or is
     basic knowledge that `intent.requiredKnowledge` names. If the key needs another fact, such as the finding of the claim, how a
     screen reader reads markup, why a fault occurs, or that a remedy works, the draft fails. A setup that supplies the clue, such as the exact symptom, is
     correct. A setup that only describes the topic of the claim is not.
   - The people in the setup are the people of the claim. A finding about researchers does not describe a software
     team, unless the question asks whether it applies.
   - The thing that separates the key from the wrong answers is in the setup. It can be a fact of the situation, a
     mechanism that the setup describes, or a result that the setup states. A question that rests only on such facts needs no claim:
     write an empty `evidenceClaimIds`, and do not name a claim that only comes near.
   - **A claim that only comes near failed 26 of 44 drafts (the junior file of QUIZ-1333).** Before you name a claim, cover the
     setup and read the row alone. The row itself must show that the key is right, for these people, this artifact and this
     outcome. Examples of what a row does not show:
     - The row says how often a fault occurs. It supports "expect this fault", "look for it" and "which known fault is this?". It does
       not support how to find the fault, why it occurs or that a remedy works.
     - The row says what people do. It does not say that the habit helps or harms.
     - The row is about apps that an AI built. Then the setup says that an AI built this app.
     - The row compares two things. The two things are in the setup or in the answers, and nothing else decides the key.
     If the row fails this test, change the question so that the row decides it, or keep the question and name no claim.
   - Keep the limits that change the advice: a success that the builder reported is not a proven success, an early
     prototype is not a product, a 2023 model is not each model.
   - **These five causes failed 13 of the last 18 drafts:**
     - A rank that the claim does not hold. "Which check is the most likely to find it?", "the strongest sign", "saves the
       most time" need a comparison between the answers. If the claim compares only two things, ask what follows from
       that comparison: what to expect, what to conclude, which advice fits. Do not rank four checks.
     - A tendency that became a certainty. If the claim says "often" or "tends to", the key says "can" or "is more likely".
     - Other people. If the claim is about students or beginners, the setup is about students or beginners.
     - A question that an expert can argue. If experience supports two answers, the setup needs the one
       condition that decides, such as "both groups get the same working code".
     - One answer that is a softer or narrower claim than the other three, so that it wins by its form.
   - **These causes failed most drafts of the last file, so test each draft for them:**
     - The setup lacks the fact that decides between two answers: who built the part, how hard the task is, what the
       tester already knows, how a result was scored. Write the fact, or drop the answer that needs it.
     - Two answers that differ only in a degree or a rate, such as "a few fail" beside "many fail". Let the answers differ
       in kind: another cause, another action, another conclusion.
     - A key with a softer reason than the other three. Give all four the same strength.
   - **An open condition failed 10 of the last 14 failed drafts.** The reviewer is an expert who does not know the study.
     Such an expert finds the condition under which a wrong answer is right, and the setup did not exclude it. Examples:
     - "Testers customize the site", but not how: by a request to the AI, or in an editor. Each way gives another answer.
     - "One unhelpful reply after another. What do they do next?" The next message, or the rest of the task?
     - "Small programming tasks" on "several models", but strong models solve almost all of them in either version.
     - "The organizer wants to even out the building work", but not who did it before.
     - "It is 2025" for tools that changed much in that year.
     For each wrong answer, write in the facts file the condition under which an expert picks it, and the words of the
     setup that exclude this condition. If no words exclude it, add them or change the angle. When the setup states a
     result, take the condition from the claim and its boundary: the tool, the date, the people, the task, the measure.
   - **Four more causes from the last round:**
     - "Which factor decides most?" or "What is the most likely cause?", when the setup shows only the result. Two causes
       fit. Give the observation that separates them, or ask what the observation excludes.
     - "What do you do first?" with no criterion. Name the aim, such as the harm to prevent, or do not ask for an order.
     - A word with two meanings that the answers depend on: "uses", "vibe coding", "worse", "the faults that remain".
       Define it in the setup in plain words.
     - One modest answer beside three absolute ones ("some" beside "all", "only", "must"). The modest one is a free guess.
   - **A safe way to make a hard question:** put one observation of the study into the setup as a fact of this situation,
     and ask what it supports, what it does not support, which conclusion of a colleague goes too far, or which plan
     fits it. The wrong answers are the conclusions that experienced people really draw. This needs hard thought and
     no memory of a study. Use it for up to half of your positions. For the others, let the player decide, diagnose or
     predict in a situation with interacting constraints.
   - **Causes from the senior file:**
     - The finding contradicts what experts expect, and the question asks for a forecast. Two expert reviewers then chose
       the same wrong answer. Put the result into the setup, and ask what it shows or which conclusion goes too far. This
       applies to each finding, and not only to a surprising one.
     - Two factors change together between the groups that the setup compares. Change one factor only, or name the
       observation that separates them.
     - The question moves the finding to a condition that the claim did not measure: later use, a second task without the
       help, vague input in place of precise input. Keep the conditions of the claim.
     - The answers differ in a share ("most", "few", "fewer than half"), and the setup gives no fact about the rate.
     - A key fact in a sentence with two clauses that the reader can join in the wrong way, or with two uses of "them"
       for different things. Write two short sentences.
   - When you hesitate between two angles, take the simplest question that practices the objective directly.
6. **Each term is clear on the first read.** Define a term that a developer of this tier does not know. A comparing
   word, such as "main" or "best", has its measure in the text. The setup names no year, sample size or study when
   the answer does not need it. Those go in the explanation.
7. **The questions differ.** The question sentence is unique in the bank, so never write only "What is the most likely cause?". Two questions can use one claim when their objectives or situations
   differ. Vary the assessment types, and write first the types that `question-types.mjs` prints for the bank. The type is the
   thinking, and not the look: vary the look of the setup too.

## Form

- Conversational words, as a colleague at the next desk uses them. Sentences of 25 words or fewer, and no em or en dashes.
- Prefer Simplified Technical English: active voice, no contractions, no semicolons, no "should", "would", "may", "might",
  "could". These are advice. When one of them makes a clear sentence less clear, keep the clear sentence.
- `format`: `'standard'`, or `'scenario'` when the answer depends on several facts. For both, write a setup of 25 to 40 words, answers of
  5 to 10 words and 60 to 85 words in total. More than 60, 15 or 100 needs a written reason. Never cut a fact that the answer needs.
- `question` is one sentence and differs from each other question of the bank.
- `c` is the correct answer. Keep `mmr` and the first tag. Exactly two tags. Write no `id`.
- `explanation`: one paragraph. **The first sentence is the general idea, in words that hold with no name or number of this case.** A sentence such as
  "A result that good and bad apps share does not separate them" passes. A calculation, a fact of the setup or a study result as the first
  sentence failed one of four explanations. Then comes the decisive fact. A study gets its year, its size and the kind of tool or people. It says why `c` is correct, why the other
  answers are wrong, and what the player does next time. If a claim supports the key, it says what the study found and measured. It adds no fact that the player needed.
- `intent` with `learningObjective`, `assessmentType`, `intendedAudience`, `requiredKnowledge`,
  `essentialContext`, `misconceptionTested`, `evidenceClaimIds` (the claims behind the key, word for word their ids, or an
  empty list) and `distractors` for `a`, `b` and `e`. The first entry of `essentialContext` starts with `Decisive clue:`.
  In a distractor, `misconception` says what the player misunderstands, and `whyIncorrect` names the fact of the setup. In a distractor, use `evidenceClaimId` only for a ledger row below that
  documents the belief. If none does, write `isInvented: true`.
- `intent` also has `needsSoftwareKnowledge` and `reasoning`. `<ROOT>/docs/question-quality/difficulty.md` has the rubric for both and for `<TIER>`.
- The assessment type follows the answers. If each answer is something that the player does, the type is `practical-application`, also when the
  choice needs a distinction. If the player says what a result supports, the type is `evidence-interpretation`.
- The objective names what the question really asks. It is one verb: choose, diagnose, distinguish, predict,
  interpret or estimate.

## Output

Write `<DRAFT>`: `const questions = [ ... ]; export default questions;` with the questions in the order of the
positions, in the style of `junior.ts`. Put the comment `// position N` before each one. Then run this in
`<ROOT>` and correct each Error and each Warning that is about your words:

`node domain/scripts/question-rules.mjs <DRAFT>`

Also write `<DRAFT>.facts.md`. For each position, list each fact that a player needs to choose the key and to reject
each wrong answer, one per line, and after each fact write `setup`, `prerequisite` or `hidden`. Copy the words of the setup
that hold it, or the entry of `requiredKnowledge`. A fact that is only in a claim is `hidden`. One `hidden` fact means that the
draft fails: put the fact into the setup, or change the question. Mark the decisive clue.

Before you finish, do three tests for each question, and correct what you find:

1. Hide the key, and try to defend each wrong answer.
2. Delete the decisive clue. Two or more answers must now be defensible. If the key still wins, the clue is not the clue.
3. Say in one sentence what the player does on the next project, with no name of a study.

Do not change a file of the repository. Your answer is one sentence for each position that has a problem which
you did not solve, or the word "done".

# The positions

