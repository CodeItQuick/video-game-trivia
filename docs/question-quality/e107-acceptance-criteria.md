# The acceptance criteria of E107

**The user skipped E107 on 2026-12-26, so nothing must meet these criteria.**

The user gave these criteria on 2026-12-26, and another LLM wrote them. The words are the words of that text. Only the numbers are added, and
each heading is one level lower. Each story of E107 in [the backlog](../backlog/question-quality.md) names the numbers that it covers. Change a
criterion here only when the user decides it.

The epic replaces some parts of this page, because the repository already has another rule or another name for them. The table "Where the
repository wins" of the epic lists these parts.

---

## Epic — Improve developer authenticity, question variety and technical reasoning

### Objective

Improve the question generation and review tooling so that quizzes feel like realistic software engineering exercises. Questions should use natural professional language, assess meaningful technical competencies, and provide a varied and engaging learning experience.

Preserve the improvements already achieved in reading complexity, technical depth and research quality.

### 1. Developer authenticity review

- **1.1** Introduce a dedicated developer authenticity review stage into the question generation workflow.
- **1.2** The authenticity review is performed by an independent agent with a fresh context.
- **1.3** The reviewer evaluates questions from the perspective of an experienced professional software developer.
- **1.4** The reviewer initially receives the question and answer choices without the answer key, difficulty classification or generation rationale.
- **1.5** The reviewer independently answers the question and explains their reasoning.
- **1.6** The reviewer assesses whether the scenario could realistically occur during software development.
- **1.7** The reviewer assesses whether a professional developer would naturally describe the problem using the supplied wording.
- **1.8** The reviewer identifies artificial constraints introduced solely to make the question work.
- **1.9** The reviewer identifies unnecessary fictional context.
- **1.10** The reviewer evaluates whether the available answer choices represent decisions a developer might realistically consider.
- **1.11** The reviewer evaluates whether the question teaches a transferable engineering competency.
- **1.12** The reviewer identifies situations where professional experience makes answering the question more difficult because of ambiguity.
- **1.13** The reviewer recommends specific improvements for every failed criterion.
- **1.14** Questions failing authenticity review are revised and independently reviewed again.
- **1.15** Authenticity review results are recorded in a machine-readable format.

#### Authenticity review rubric

| Dimension | Review question |
|---|---|
| Realism | Could this happen during ordinary development? |
| Language | Would a developer naturally describe it this way? |
| Relevance | Does this belong in the associated lesson? |
| Technical depth | Does answering require meaningful technical knowledge? |
| Evidence | Is sufficient information available to reach a conclusion? |
| Distractors | Would a developer realistically consider these alternatives? |
| Educational value | Would getting this wrong teach something useful? |
| Engagement | Is there something interesting to discover or resolve? |

### 2. Natural professional English

- **2.1** Generation instructions explicitly target professional software developers.
- **2.2** Questions use terminology commonly encountered in code reviews, technical discussions, documentation and issue trackers.
- **2.3** Readability requirements do not force the replacement of familiar technical terminology.
- **2.4** Questions favour direct, concise and grammatically natural phrasing.
- **2.5** Review tooling identifies awkward possessive constructions, unnecessary circumlocution and artificially simplified language.
- **2.6** Review tooling identifies sentences that sound unnatural when read aloud.
- **2.7** Questions avoid unnecessary introductory phrases explaining that an AI agent generated something.
- **2.8** Questions avoid excessive use of fictional colleagues, students and business owners.
- **2.9** Questions address the learner directly where appropriate.
- **2.10** Question wording clearly identifies the engineering decision being assessed.
- **2.11** Existing reading-grade and word-count requirements remain advisory.
- **2.12** Reviewers may recommend additional words when they materially improve clarity or technical precision.
- **2.13** A dedicated editorial pass evaluates natural language independently of technical correctness.

#### Reference transformations

| Discouraged | Preferred |
|---|---|
| Which bug is left for you to catch? | What bug does this SQL contain? |
| Which colleague says more than the two passes show? | Which conclusion is unsupported? |
| What is the widest release that the shadow run supports? | Which rollout is supported by these results? |
| Which order gets a different date in each version? | When will these implementations disagree? |
| The laptop of the developer | The developer's laptop |
| The part that calculates the price | The pricing logic |

### 3. Learning objective and track alignment

- **3.1** Every question identifies its primary learning objective before generation.
- **3.2** Every question identifies the practical competency the learner should develop.
- **3.3** Every question identifies its associated lesson, topic and learning track.
- **3.4** Review tooling verifies that answering the question exercises the intended competency.
- **3.5** Reviewers identify questions that assess unrelated prerequisite knowledge more heavily than the intended concept.
- **3.6** Reviewers identify generic programming trivia disguised as track-specific questions.
- **3.7** Questions remain answerable using the associated lesson and its declared prerequisites.
- **3.8** Questions preserve the educational intent of the underlying research.
- **3.9** Questions assessing foundational programming knowledge explicitly identify how that knowledge contributes to the learning objective.
- **3.10** Track-alignment checks are configurable so they can be reused across different learning tracks.

#### AI-Assisted Developer-specific criteria

- **3.11** Reviewers evaluate whether removing the AI-related context materially changes the competency being assessed.
- **3.12** Questions where AI is purely decorative are flagged for review.
- **3.13** Generic code comprehension questions remain permissible when reading or validating generated code is an explicit learning objective.
- **3.14** At least 70% of questions in a standard AI-Assisted Developer quiz target competencies directly related to AI-assisted development.
- **3.15** AI-related scenarios accurately represent realistic interactions between developers, models, agents and development environments.
- **3.16** Questions avoid repeatedly introducing AI-generated code as inherently defective.
- **3.17** Questions include situations where the AI-generated implementation is correct and the developer must recognize that.

### 4. Question format diversity

- **4.1** Introduce a reusable taxonomy of question formats.
- **4.2** Every generated question records its primary question format.
- **4.3** The generator considers multiple suitable formats before selecting one.
- **4.4** Format selection is driven by the learning objective and intended reasoning activity.
- **4.5** Question formats remain compatible with the existing multiple-choice interface wherever possible.
- **4.6** The generator supports questions that begin directly with code, logs, configuration or a developer request.
- **4.7** Questions are not required to contain a fictional scenario.
- **4.8** Questions are not required to follow a uniform scenario-question-answer template.
- **4.9** Different question formats are supported at each difficulty level where appropriate.
- **4.10** Changing fictional names, industries or variable names does not constitute a different question format.

#### Supported question formats

| Format | Example |
|---|---|
| Predict the output | What does this function return? |
| Find the bug | Which line introduces the regression? |
| Select the fix | Which patch resolves the defect? |
| Improve the prompt | Which instruction removes the ambiguity? |
| Choose the test | Which test exposes the defect? |
| Review the diff | Which change should block approval? |
| Interpret the logs | Where did the implementation fail? |
| Identify missing context | Which file should the agent inspect next? |
| Evaluate a trade-off | Which implementation satisfies the constraints? |
| Challenge an AI claim | Which observation contradicts the agent's explanation? |
| Identify a root cause | What explains the observed behaviour? |
| Evaluate correctness | Does this implementation satisfy the requirement? |
| Predict a failure | Which production condition will break this implementation? |
| Select the next action | What should the developer do next? |
| Identify a counterexample | Which input disproves the agent's claim? |

### 5. Reasoning diversity

- **5.1** Every question identifies the primary reasoning activity required to answer it.
- **5.2** Reasoning activity is classified independently of question format.
- **5.3** The generator supports deductive reasoning, debugging, prediction, comparison, evaluation and application.
- **5.4** Questions include opportunities to construct a mental model of an implementation.
- **5.5** Questions include opportunities to identify incorrect assumptions.
- **5.6** Questions include opportunities to evaluate competing solutions.
- **5.7** Questions include opportunities to recognize when an implementation is already correct.
- **5.8** Questions include opportunities to identify insufficient evidence.
- **5.9** Questions avoid repeatedly assessing the same underlying reasoning process through superficially different scenarios.
- **5.10** Questions assess a single primary learning objective while permitting multiple reasoning steps at higher difficulties.

### 6. Realistic engineering evidence

- **6.1** Questions use concrete technical evidence whenever it improves the learner's ability to reason about the problem.
- **6.2** Questions provide observed inputs, outputs and relevant environmental conditions where required.
- **6.3** Questions provide actual error messages where the error message contributes to the diagnosis.
- **6.4** Questions provide relevant configuration details when behaviour depends on configuration.
- **6.5** Questions specify language, framework or runtime versions when version differences affect the answer.
- **6.6** Questions specify database behaviour when different database engines would produce different results.
- **6.7** Questions involving distributed systems provide sufficient information about relevant system boundaries.
- **6.8** Questions involving time zones specify the relevant locations and dates where necessary.
- **6.9** Questions involving performance specify the relevant workload and constraints.
- **6.10** Questions involving deployment specify the relevant production conditions.
- **6.11** Code, logs and configuration examples are internally consistent.
- **6.12** Technical evidence is limited to what is necessary to solve the problem.
- **6.13** Generated code examples are executable or independently verifiable where practical.

#### Supported evidence types

- **6.14** Source code snippets
- **6.15** Git diffs
- **6.16** Pull request descriptions
- **6.17** Stack traces
- **6.18** Application logs
- **6.19** HTTP requests and responses
- **6.20** Database queries and results
- **6.21** Configuration files
- **6.22** Dependency manifests
- **6.23** Automated test results
- **6.24** AI prompts and responses
- **6.25** Agent execution histories
- **6.26** Acceptance criteria
- **6.27** Performance measurements

### 7. Elimination of unstated assumptions

- **7.1** The independent reviewer documents assumptions required to arrive at the intended answer.
- **7.2** Review tooling distinguishes ordinary prerequisite knowledge from scenario-specific assumptions.
- **7.3** Scenario-specific assumptions that materially affect the answer are explicitly stated.
- **7.4** The reviewer attempts to construct a reasonable counterexample to the intended answer.
- **7.5** The reviewer attempts to identify conditions under which each distractor would become correct.
- **7.6** Questions are flagged when a reasonable alternative interpretation changes the correct answer.
- **7.7** Questions are flagged when an experienced developer would reasonably answer “it depends.”
- **7.8** Questions avoid presenting context-dependent engineering preferences as universal facts.
- **7.9** Questions asking for the best solution identify the criteria by which solutions should be compared.
- **7.10** Questions asking for the safest, fastest or cheapest solution provide sufficient constraints to establish that conclusion.
- **7.11** Questions intentionally assessing insufficient information include an appropriate answer choice.
- **7.12** Unresolved material ambiguity blocks publication.

### 8. Improved distractor generation

- **8.1** Every incorrect answer corresponds to a plausible engineering misconception, mistake or incomplete solution.
- **8.2** The generator documents the misconception represented by each distractor.
- **8.3** Distractors are generated from realistic developer behaviour.
- **8.4** Distractors remain relevant to the same technical problem as the correct answer.
- **8.5** Distractors use comparable technical terminology and levels of specificity.
- **8.6** Distractors are independently evaluated for plausibility.
- **8.7** Distractors avoid obviously irresponsible or absurd engineering behaviour.
- **8.8** Distractors avoid introducing unrelated technical problems.
- **8.9** Distractors do not contradict explicitly stated scenario details unless recognizing that contradiction is the learning objective.
- **8.10** At least two distractors should be credible alternatives to a learner at the intended difficulty level.
- **8.11** Advanced questions include competing solutions that address part of the problem while violating a meaningful constraint.
- **8.12** Increasing distractor plausibility does not introduce additional defensible correct answers.
- **8.13** The reviewer identifies distractors that can be eliminated without understanding the technical concept.
- **8.14** Weak distractors can be regenerated independently without rewriting an otherwise satisfactory question.

#### Preferred distractor sources

- Common programming mistakes
- Incorrect mental models
- Off-by-one errors
- Misunderstood language semantics
- Incomplete fixes
- Incorrect assumptions about runtime behaviour
- Valid solutions applied to the wrong problem
- Overconfidence in AI-generated output
- Excessive distrust of correct AI-generated output
- Confusion between correlation and causation
- Confusion between successful execution and correctness

### 9. Answer leakage and test-taking shortcuts

- **9.1** Reviewers attempt to answer questions using wording and test-taking strategies alone.
- **9.2** Questions are flagged when the correct answer consistently contains the most technical detail.
- **9.3** Questions are flagged when the correct answer disproportionately repeats terminology from the scenario.
- **9.4** Questions are flagged when the correct answer is identifiable through grammatical consistency.
- **9.5** Questions are flagged when choosing the most cautious option reliably produces the correct answer.
- **9.6** Questions are flagged when choosing the option involving additional testing reliably produces the correct answer.
- **9.7** Questions are flagged when rejecting AI-generated output reliably produces the correct answer.
- **9.8** Questions are flagged when an answer is identifiable through an unusually precise qualification.
- **9.9** Questions avoid systematically associating absolute language with incorrect answers.
- **9.10** Review tooling evaluates answer leakage across the entire question bank and individual quiz compositions.
- **9.11** Correct-answer positions are randomized without compromising answer meaning.

### 10. Hard and very hard question generation

- **10.1** Existing hard and very hard questions are evaluated against the updated generation and review standards.
- **10.2** Difficulty is increased through technical reasoning, interacting constraints and the sophistication of competing solutions.
- **10.3** Difficulty is assessed independently of scenario length, vocabulary complexity and reading grade.
- **10.4** Difficult questions avoid unnecessary arithmetic, research statistics and historical details.
- **10.5** Hard questions require applying multiple related pieces of technical knowledge where appropriate.
- **10.6** Very hard questions require evaluating interacting technical constraints or identifying subtle failure modes.
- **10.7** Harder questions remain understandable on a single reading wherever practical.
- **10.8** Harder questions provide sufficient evidence to reach a defensible conclusion.
- **10.9** Harder questions do not depend on obscure trivia unless explicitly covered by the lesson.
- **10.10** Difficult questions may use longer code examples when the complexity is intrinsic to the competency being assessed.
- **10.11** Hard and very hard questions are subject to the same developer authenticity requirements as easy and medium questions.
- **10.12** Existing high-quality easy and medium questions are preserved during the migration.

#### Difficulty rubric

| Difficulty | Expected competency | Example |
|---|---|---|
| Easy | Recognize a familiar concept | Identify an ambiguous requirement |
| Medium | Apply technical knowledge | Predict the difference between `||` and `??` |
| Hard | Diagnose a subtle failure | Identify why a passing test misses a regression |
| Very hard | Evaluate interacting constraints | Identify a concurrency defect that survives sequential verification |

### 11. Research integration

- **11.1** Research is used to establish the educational importance and accuracy of a question.
- **11.2** Research findings are converted into realistic engineering problems where appropriate.
- **11.3** Study names, dates and sample sizes are omitted from the scenario unless required to solve the problem.
- **11.4** Research findings are preferentially presented in the explanation after answering.
- **11.5** Questions avoid requiring the learner to repeat a research finding already supplied in the scenario.
- **11.6** Questions avoid asking learners to extrapolate precise numerical outcomes from unrelated research populations.
- **11.7** Questions distinguish empirical observations from guaranteed technical behaviour.
- **11.8** Questions avoid treating benchmark performance as a guaranteed upper or lower bound for a new task.
- **11.9** Research interpretation questions are explicitly classified as such.
- **11.10** Underlying source attribution is retained when questions are rewritten.
- **11.11** Rewritten questions remain consistent with the limitations of their supporting evidence.

### 12. Whole-quiz repetition review

**Introduce a separate review stage that evaluates complete quizzes as a learner would experience them.**

- **12.1** The review tooling can generate and inspect complete quizzes using the production question-selection algorithm.
- **12.2** The reviewer receives questions in their intended presentation order.
- **12.3** The reviewer evaluates the experience of completing the entire quiz.
- **12.4** The reviewer identifies repeated question formats.
- **12.5** The reviewer identifies repeated reasoning activities.
- **12.6** The reviewer identifies repeated learning objectives.
- **12.7** The reviewer identifies repeated fictional settings and business domains.
- **12.8** The reviewer identifies repeated sentence structures and introductory phrases.
- **12.9** The reviewer identifies questions that are semantically equivalent despite different wording.
- **12.10** The reviewer identifies repeated correct-answer strategies.
- **12.11** The reviewer identifies questions whose answers reveal solutions to subsequent questions.
- **12.12** The reviewer identifies consecutive questions with unnecessarily similar cognitive demands.
- **12.13** The reviewer identifies excessive concentrations of code-heavy or prose-heavy questions.
- **12.14** The reviewer evaluates whether the quiz becomes predictable or monotonous.
- **12.15** Whole-quiz review produces actionable recommendations for question replacement, revision or reordering.
- **12.16** Whole-quiz findings are distinguished from individual-question quality failures.

#### Initial diversity targets for a ten-question quiz

| Metric | Target |
|---|---:|
| Distinct question formats | ≥5 |
| Distinct reasoning activities | ≥4 |
| Questions using the same primary format | ≤3 |
| Consecutive questions using the same format | ≤2 |
| Questions assessing the same primary competency | ≤2 |
| Semantically equivalent questions | 0 |
| Questions revealing another answer | 0 |
| Questions with identical introductory phrasing | ≤2 |
| Questions requiring meaningful developer knowledge | ≥7 |

- **12.17** Diversity targets are configurable by quiz length, topic and learning objective.
- **12.18** Narrow topic quizzes may relax competency-diversity targets while preserving variety in presentation and reasoning.
- **12.19** Diversity targets never force the inclusion of an inaccurate, irrelevant or inferior question.
- **12.20** Deviations from diversity targets are reported with their underlying cause.

### 13. Quiz composition and selection algorithm

- **13.1** Question metadata includes the information required to support diverse quiz composition.
- **13.2** The selection algorithm considers question format, reasoning activity, learning objective and difficulty.
- **13.3** The selection algorithm avoids selecting semantically equivalent questions within the same quiz.
- **13.4** The selection algorithm avoids unnecessary repetition of recently encountered questions.
- **13.5** The selection algorithm preserves the existing intended difficulty distribution.
- **13.6** The selection algorithm balances technical depth with reading effort.
- **13.7** The selection algorithm avoids unnecessarily placing multiple high-reading-effort questions consecutively.
- **13.8** The selection algorithm supports randomized quiz generation within the defined quality constraints.
- **13.9** The selection algorithm supports deterministic generation using a supplied random seed for testing.
- **13.10** The algorithm gracefully handles question banks that cannot satisfy all diversity targets.
- **13.11** Insufficient question-bank diversity produces an actionable report identifying missing question formats or competencies.
- **13.12** Quiz generation does not require a live LLM request from the learner's browser.
- **13.13** Existing personalized learning, mistake review and spaced repetition behaviour is preserved where applicable.

### 14. Automated quiz simulation

- **14.1** The tooling supports simulating multiple complete quizzes without requiring browser interaction.
- **14.2** Simulations use the same question-selection logic as the application.
- **14.3** The tooling supports simulating at least 1,000 quiz compositions per branch.
- **14.4** Simulations measure how frequently each diversity target is satisfied.
- **14.5** Simulations measure question exposure frequency.
- **14.6** Simulations identify questions that are selected disproportionately often or never selected.
- **14.7** Simulations identify frequently occurring repetitive question combinations.
- **14.8** Simulations identify unintended correlations between difficulty, question format and reading length.
- **14.9** Simulations report the distribution of total reading length across quizzes.
- **14.10** Simulations identify the worst-performing quiz compositions for independent editorial review.
- **14.11** Representative and worst-performing quiz compositions can be reproduced using their random seeds.
- **14.12** At least 95% of standard simulated quizzes satisfy configurable diversity targets when the question bank supports them.
- **14.13** Automated simulations use deterministic checks wherever possible to avoid unnecessary model usage.

### 15. Question generation metadata

- **15.1** Extend the question authoring metadata to support the new generation and review requirements.
- **15.2** Metadata is validated against a documented schema.
- **15.3** Editorial metadata is separated from learner-facing content.
- **15.4** Answer rationales and review findings are not exposed prematurely to the learner.
- **15.5** Existing question identifiers remain stable for revisions that preserve the assessed competency.
- **15.6** Existing questions without newly introduced metadata can be migrated incrementally.

#### Example metadata

```json
{
  "difficulty": "medium",
  "questionFormat": "identify-counterexample",
  "reasoningActivity": "behavioral-comparison",
  "learningObjective": "identify-ambiguous-requirements",
  "primaryCompetency": "ai-output-verification",
  "technicalPrerequisites": [
    "javascript-truthiness",
    "nullish-coalescing"
  ],
  "evidenceTypes": [
    "source-code",
    "prompt"
  ],
  "requiresDeveloperKnowledge": true,
  "readingComplexity": "low",
  "review": {
    "technicalCorrectness": "pass",
    "developerAuthenticity": "pass",
    "naturalLanguage": "pass",
    "trackAlignment": "pass",
    "distractorQuality": "pass",
    "answerLeakage": "pass"
  }
}
```

### 16. Reference questions and regression testing

- **16.1** Establish a curated collection of exemplary questions for question-generation guidance.
- **16.2** Establish a curated collection of known poor-quality questions for regression testing.
- **16.3** Reference questions demonstrate different formats, reasoning activities and difficulty levels.
- **16.4** Reference questions include an explanation of why each question is effective or ineffective.
- **16.5** The generator uses positive examples as quality guidance without reproducing their scenarios unnecessarily.
- **16.6** The review tooling is tested against known examples of each identified failure mode.
- **16.7** Regression tests verify that the tooling accepts high-quality questions with legitimate technical complexity.
- **16.8** Regression tests verify that the tooling identifies concise but technically trivial questions.
- **16.9** Regression tests verify that the tooling identifies technically accurate but unnatural questions.
- **16.10** Regression tests verify that the tooling identifies individually acceptable questions that form a repetitive quiz.

#### Initial reference examples

| Existing question | Classification | Reason |
|---|---|---|
| JavaScript discount handling | Positive | Concise demonstration of ambiguous requirements |
| HTTP retry boundaries | Positive | Meaningful boundary value analysis |
| Audit log performance | Positive | Realistic code review exercise |
| Hidden SQL column dependency | Positive | Requires understanding implicit dependencies |
| Shadow import concurrency | Positive | Requires reasoning about verification limitations |
| Print shop failure percentages | Negative | Unrelated arithmetic dominates the competency |
| Camper rental benchmark prediction | Negative | Excessive dependence on research interpretation |
| Clinical application correction estimate | Negative | Unnecessary numerical complexity |
| Reverse proxy location | Needs revision | Relevant configuration assumptions are missing |
| Calendar screenshot testing | Needs revision | Unnatural question wording |

### 17. Quality gates and reporting

- **17.1** Quality checks are categorized as blocking failures or advisory warnings.
- **17.2** Blocking failures prevent publication until resolved.
- **17.3** Advisory warnings include actionable recommendations.
- **17.4** Review tooling supports targeted regeneration of individual scenarios, questions, distractors and explanations.
- **17.5** Revised questions are subject to the relevant quality checks again.
- **17.6** The tooling produces both human-readable and machine-readable quality reports.
- **17.7** Reports distinguish deterministic measurements from subjective reviewer assessments.
- **17.8** Reports support comparison against previous question-bank versions.
- **17.9** Existing satisfactory questions are not unnecessarily regenerated.
- **17.10** Regeneration attempts are bounded to prevent infinite review loops.
- **17.11** Unresolved failures are reported for editorial intervention.

| Finding | Severity |
|---|---|
| Incorrect answer key | Blocking |
| Multiple defensible answers | Blocking |
| Missing information that changes the answer | Blocking |
| Technically invalid example | Blocking |
| Unsupported research conclusion | Blocking |
| Material learning objective mismatch | Blocking |
| Answer revealed by scenario | Blocking |
| Unnatural wording | Warning |
| Excessive reading length | Warning |
| Weak distractor | Warning |
| Decorative AI context | Warning |
| Repetitive quiz composition | Warning |
| Insufficient question-bank diversity | Warning |

### 18. Question bank migration and validation

- **18.1** Establish baseline quality metrics before modifying existing questions.
- **18.2** Pilot the updated tooling against the Vibe Coding question bank.
- **18.3** Prioritize existing hard and very hard questions for remediation.
- **18.4** Evaluate existing easy and medium questions using the new authenticity criteria.
- **18.5** Preserve existing high-quality questions and research references.
- **18.6** Preserve historical attempts, progress and mistake tracking.
- **18.7** Material changes to the assessed competency are versioned appropriately.
- **18.8** Review representative complete quizzes before and after migration.
- **18.9** Validate the updated questions through the actual application.
- **18.10** Collect feedback from representative developers across multiple experience levels.
- **18.11** Ask participants to distinguish difficulty understanding the question from difficulty solving it.
- **18.12** Record recurring sources of confusion and feed them back into the review tooling.

### 19. Integration with existing skills

- **19.1** Update `research-backed-questions` to incorporate learning objective selection, realistic engineering scenarios, reasoning diversity and research integration.
- **19.2** Update `sharpening-quiz-questions` to incorporate natural language review, distractor quality, assumption detection and answer leakage checks.
- **19.3** Introduce a reusable developer authenticity review skill or dedicated review stage.
- **19.4** Introduce a reusable whole-quiz review skill or dedicated review stage.
- **19.5** Share quality rubrics between skills to prevent contradictory instructions.
- **19.6** Remove obsolete or conflicting generation constraints.
- **19.7** Document the precedence of technical correctness, clarity, authenticity and numerical targets.
- **19.8** Ensure each review stage has a distinct responsibility to minimize redundant model usage.
- **19.9** Support running individual review stages independently against existing question banks.
- **19.10** Integrate deterministic validation and regression tests into the existing CI workflow.

### 20. Definition of done

- **20.1** All four difficulty levels use the updated generation and review standards.
- **20.2** The Vibe Coding question bank has completed the updated review workflow.
- **20.3** Every published question passes technical correctness and material ambiguity checks.
- **20.4** Every published question has completed developer authenticity review.
- **20.5** Every published question has a recorded learning objective, question format and reasoning activity.
- **20.6** Whole-quiz simulation and repetition detection are operational.
- **20.7** Representative complete quizzes have been independently reviewed.
- **20.8** No unresolved blocking quality failures remain.
- **20.9** Existing learner progress and historical attempts are preserved.
- **20.10** Before-and-after reports demonstrate improvements in authenticity, variety and technical reasoning.
- **20.11** Reading complexity has not materially regressed.
- **20.12** Updated tooling can be applied to other branches and learning tracks without requiring substantial redesign.

---

### Recommended implementation breakdown

I'd split this epic into independently deliverable issues, with as much parallelism as possible.

| Issue | Scope | Dependencies |
|---|---|---|
| 1 | Shared quality rubric and metadata schema | None |
| 2 | Natural language and editorial improvements | None |
| 3 | Developer authenticity review | 1 |
| 4 | Learning objective and track alignment | 1 |
| 5 | Question format and reasoning diversity | 1 |
| 6 | Technical evidence and assumption validation | None |
| 7 | Distractor generation and answer leakage | None |
| 8 | Hard and very hard generation improvements | 1, 5 |
| 9 | Research integration improvements | None |
| 10 | Reference questions and regression fixtures | None |
| 11 | Whole-quiz repetition review | 1, 5 |
| 12 | Quiz selection algorithm improvements | 1, 5 |
| 13 | Automated quiz simulation | 11, 12 |
| 14 | Quality reporting and CI integration | 1 |
| 15 | Vibe Coding migration and validation | 2–14 |

### Guiding principles

I'd put these at the top of the shared quality rubric, with higher principles taking precedence when requirements conflict.

1. **Correctness** — The answer must be technically defensible.
2. **Clarity** — The learner should understand what is being asked immediately.
3. **Authenticity** — The problem should resemble something a developer would actually encounter.
4. **Educational value** — Answering incorrectly should reveal a meaningful gap in understanding.
5. **Technical depth** — Difficulty should come from applying knowledge and reasoning.
6. **Engagement** — The learner should have something interesting to discover.
7. **Variety** — Each quiz should exercise several different ways of thinking.
8. **Brevity** — Remove unnecessary reading while retaining everything required for understanding.

The most important addition to your existing tooling is **treating the individual question and the complete quiz as two separate units of quality**. Ten independently excellent questions can still produce a boring, predictable quiz.
