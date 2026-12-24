# The brief for an agent that writes replacement questions

This is the last version of the brief of QUIZ-1304. An agent gets it with about nine positions, and with the old
question and the ledger row of each one after the last heading. Replace `<TIER>`, `<LIST>`, `<ROOT>` and `<DRAFT>`. The
examples and the file names are from the Vibe Coding bank, so change them for another bank. This version is for the
senior and staff tiers. For mid, about half of the questions need the finding. For junior, no question must need it.

You write one new multiple-choice question for each position below, in the tier `<TIER>`: <LIST>. A blind
review found serious defects in the old questions. Write a different question about the same key claim.
Reuse old words only when they are good. The players are software people, and the quiz tests practical
judgement about software that is built from prompts.

Read these files first, and no other file of the repository:

- `<ROOT>/.claude/skills/sharpening-quiz-questions/references/`: `assessment-types.md`, `distractor-rules.md`,
  `context-checklist.md`, `language-rules.md`, `structure-rules.md`, `scenario-and-calibration-rules.md`
- `<ROOT>/domain/src/vibe-coding-questions/mid.ts`, only the questions with an `intent`: search for
  `learningObjective`, and read three of them as models of an approved question.

## What decides a pass

Several strict reviewers read each question later. One sees the question and the four answers without the key.
Others compare the key, the explanation and the objective with the ledger row.

1. **The key follows from the setup and general work knowledge.** Do not ask what a study found, because the
   reviewer then has to remember it. Put the finding in the setup when the player needs it, and ask what the
   player does, concludes or predicts. Do not state the answer itself in the setup.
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
   **The key needs knowledge.** Give the question to a careful person who never worked with software. If that
   person reaches the key by plain logic, by a word that the setup and the key share, or by everyday experience, the
   question tests nothing. The last step to the key uses something that people learn from work with
   software, AI tools or evidence: what a build does not check, what a first screen hides, why a model repeats a
   fault, what a comparison does not control. Do not explain that step in the setup.
   **Most of your questions need the finding.** This tier is hard. In at least two of three positions, one wrong answer
   is what an experienced developer believes before they know the finding, and good sense alone does not remove it.
   Choose the positions where the claim corrects such a belief, and name that belief in `intent.misconceptionTested`.
   The setup gives the situation and the facts that make one answer defensible, but it does not announce that the
   belief is wrong. Do not ask for a number or for what a study found. The other questions can be answered with good
   judgement about software work, and they need a step of thought. Hard does not mean unclear: use simple words and a
   simple situation, and make the decision hard. No question is a trick. A player who reads the explanation agrees that
   the key was fair, and an expert who knows the finding never hesitates between two answers.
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
     the finding of the claim. If the key needs a third fact, such as how a screen reader reads markup, why a fault
     occurs, or that a remedy works, the draft fails. A setup that supplies the clue, such as the exact symptom, is
     correct. A setup that only describes the topic of the claim is not.
   - The people in the setup are the people of the claim. A finding about researchers does not describe a software
     team, unless the question asks whether it applies.
   - The thing that separates the key from the wrong answers is in the claim. If the claim says nothing about it,
     choose another angle. Mechanics of software that each developer knows can support it, but not alone.
   - Keep the limits that change the advice: a success that the builder reported is not a proven success, an early
     prototype is not a product, a 2023 model is not each model.
   - **These five causes failed 13 of the last 18 drafts:**
     - A rank that the claim does not hold. "Which check is the most likely to find it?", "the strongest sign", "saves the
       most time" need a comparison between the answers. If the claim compares only two things, ask what follows from
       that comparison: what to expect, what to conclude, which advice fits. Do not rank four checks.
     - A tendency that became a certainty. If the claim says "often" or "tends to", the key says "can" or "is more likely".
     - Other people. If the claim is about students or beginners, the setup is about students or beginners.
     - A finding question that an expert can argue. If experience supports two answers, the setup needs the one
       condition that decides, such as "both groups get the same working code". Give the condition and not the result.
     - One answer that is a softer or narrower claim than the other three, so that it wins without knowledge.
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
     setup that exclude this condition. If no words exclude it, add them or change the angle. Take the condition from
     the claim and its boundary: the tool, the date, the people, the task, the measure.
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
     no memory of a study. Use it for up to half of your positions, and use a wrong belief for the others.
   - **Causes from the senior file:**
     - The finding contradicts what experts expect, and the question asks for a forecast. Two expert reviewers then chose
       the same wrong answer. Put the result into the setup, and ask what it shows or which conclusion goes too far.
     - Two factors change together between the groups that the setup compares. Change one factor only, or name the
       observation that separates them.
     - The question moves the finding to a condition that the claim did not measure: later use, a second task without the
       help, vague input in place of precise input. Keep the conditions of the claim.
     - The answers differ in a share ("most", "few", "fewer than half"), and the setup gives no fact about the rate.
     - A key fact in a sentence with two clauses that the reader can join in the wrong way, or with two uses of "them"
       for different things. Write two short sentences.
   - When you hesitate between two angles, take the simplest question that the claim supports directly.
6. **Each term is clear on the first read.** Define a term that a developer of this tier does not know. A comparing
   word, such as "main" or "best", has its measure in the text. The setup names no year, sample size or study when
   the answer does not need it. Those go in the explanation.
7. **The questions differ.** The question sentence is unique in the bank, so never write only "What is the most likely cause?". Do not repeat another question of the same claim, and vary the assessment types.
   The bank lacks `conceptual-understanding` and `diagnosis`, so use them where the claim fits.

## Form

- Simplified Technical English: short sentences of 25 words or fewer, active voice, no contractions, no
  semicolons, no em or en dashes, no "should", "would", "may", "might", "could".
- `format`: `'standard'` (setup at most 60 words, each answer 3 to 15 words, at most 120 words in total) or
  `'scenario'` (setup at most 100, each answer at most 25, at most 180 in total). Use standard if it fits.
- `question` is one sentence and differs from each other question of the bank.
- `c` is the correct answer. Keep `mmr` and the first tag. Exactly two tags. Write no `id`.
- `explanation`: one paragraph. It says what the study found and measured, why `c` is correct and why the other
  answers are wrong. It adds no fact that the player needed.
- `intent` with `learningObjective`, `assessmentType`, `intendedAudience`, `requiredKnowledge`,
  `essentialContext`, `misconceptionTested`, `evidenceClaimIds` (the key claim, word for word its id) and
  `distractors` for `a`, `b` and `e`. In a distractor, use `evidenceClaimId` only for a ledger row below that
  documents the belief. If none does, write `isInvented: true`.
- The objective names what the question really asks. It is one verb: choose, diagnose, distinguish, predict,
  interpret or estimate.

## Output

Write `<DRAFT>`: `const questions = [ ... ]; export default questions;` with the questions in the order of the
positions, in the style of `mid.ts`. Put the comment `// position N` before each one. Then run this in
`<ROOT>` and correct each Error and each Warning that is about your words:

`node domain/scripts/question-rules.mjs <DRAFT>`

Also write `<DRAFT>.facts.md`. For each position, list each fact that a player needs to choose the key and to reject
each wrong answer, one per line, and after each fact write `setup`, `claim` or `neither`. Copy the words of the setup or
of the claim that hold it. A `neither` that is not basic knowledge of each developer means that the draft fails: change it.

Before you finish, hide the key of each question and try to defend each wrong answer. Correct what you find.
Do not change a file of the repository. Your answer is one sentence for each position that has a problem which
you did not solve, or the word "done".

# The positions

