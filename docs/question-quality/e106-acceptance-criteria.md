# The acceptance criteria of E106

The user wrote these criteria on 2026-12-25. The words are the words of the user, and only the numbers are added. Each story of E106 in
[the backlog](../backlog/question-quality.md) names the numbers that it covers. Change a criterion here only when the user decides it.

---

## Epic — Reduce question reading complexity and increase technical depth

### Objective

Improve the question generation and review tooling so that developers spend less time interpreting questions and more time applying their technical knowledge.

Questions should be easy to understand, challenging to answer, and educational even when answered incorrectly.

### 1. Question length and reading effort

- **1.1** Generated questions target a scenario length of 25–40 words.
- **1.2** Generated questions target a complete length of 60–85 words, including the scenario, question and answer choices.
- **1.3** Scenarios exceeding 60 words are flagged for editorial review.
- **1.4** Complete questions exceeding 100 words are flagged for editorial review.
- **1.5** Individual answer choices target 5–10 words.
- **1.6** Individual answer choices exceeding 15 words are flagged for review.
- **1.7** Longer questions are permitted when additional information is necessary to assess the learning objective.
- **1.8** Exceptions to length guidelines require a documented justification during review.
- **1.9** A standard ten-question quiz targets a total reading length of 600–850 words.
- **1.10** Code, logs and structured data are measured separately from prose to avoid discouraging their use.
- **1.11** Questions cannot satisfy word limits by removing information necessary to determine the correct answer.

### 2. Natural language and readability

- **2.1** Questions use natural, conversational English appropriate for professional software developers.
- **2.2** Questions target a Grade 8–10 reading level for nontechnical prose.
- **2.3** Readability scores are advisory and cannot independently cause a question to fail review.
- **2.4** Questions favour active voice and direct sentence structures.
- **2.5** Questions avoid unnecessarily complex sentence structures and nested clauses.
- **2.6** Questions avoid double negatives and unnecessarily negative phrasing.
- **2.7** Questions avoid ambiguous pronouns and unclear references.
- **2.8** Questions avoid unnecessary qualifiers, filler words and redundant explanations.
- **2.9** Questions avoid unnatural wording introduced solely to satisfy readability metrics.
- **2.10** Review tooling identifies wording that a developer would be unlikely to encounter in an ordinary technical discussion.

#### Example transformations

| Discouraged | Preferred |
|---|---|
| The laptop of the builder | The developer's laptop |
| The price part of the application | The pricing logic |
| Draw the chats by lot | Randomly sample the chats |
| An error text names a file | An error message references a file |
| The part that checks who can enter | The authorization logic |
| A package that another package brings along | A transitive dependency |

### 3. Removal of unnecessary context

- **3.1** Every sentence in a scenario contributes to understanding the problem, evaluating an answer or establishing a relevant constraint.
- **3.2** Reviewers evaluate whether removing each sentence changes the reasoning required to answer the question.
- **3.3** Fictional characters, businesses and locations are omitted unless they contribute meaningfully to the scenario.
- **3.4** Arbitrary dates, quantities and numerical details are omitted unless they influence the answer.
- **3.5** Scenarios avoid introducing multiple characters when one is sufficient.
- **3.6** Scenarios avoid requiring the learner to remember unnecessary sequences of events.
- **3.7** Questions avoid introducing unrelated domain knowledge.
- **3.8** Questions avoid embedding multiple independent problems within a single scenario.
- **3.9** The question remains understandable without rereading earlier quiz questions.
- **3.10** The learner can identify the decision they are being asked to make after a single reading.

### 4. Appropriate use of technical terminology

- **4.1** Question generation explicitly identifies the intended audience as software developers.
- **4.2** Established software engineering terminology is preferred over lengthy plain-language substitutes.
- **4.3** Familiar developer terminology does not trigger automatic simplification.
- **4.4** Technical vocabulary is appropriate for the difficulty level of the lesson.
- **4.5** Specialized terminology introduced by a lesson may be used directly in its associated quiz.
- **4.6** Unfamiliar terminology unrelated to the learning objective is removed or briefly explained.
- **4.7** Acronyms are expanded when the intended audience cannot reasonably be expected to recognize them.
- **4.8** Terminology remains consistent across the question, answers, explanation and associated lesson.
- **4.9** Technical terminology is used to improve precision, without artificially increasing difficulty.

### 5. Increased technical depth

- **5.1** Each question identifies a primary technical learning objective before generation.
- **5.2** Each question identifies the technical knowledge or reasoning required to answer it correctly.
- **5.3** At least 70% of questions in a standard developer quiz require software development knowledge or experience.
- **5.4** At least 60% of questions require applying, analyzing or evaluating technical knowledge.
- **5.5** No more than 20% of questions primarily assess factual recall.
- **5.6** Questions assess realistic engineering decisions wherever the subject permits.
- **5.7** Questions avoid relying primarily on general intelligence, common sense or reading comprehension when assessing technical competencies.
- **5.8** Questions avoid unrelated arithmetic unless calculation is part of the learning objective.
- **5.9** Questions cannot be considered technically difficult solely because they contain unfamiliar vocabulary.
- **5.10** Increasing technical difficulty does not require increasing question length.
- **5.11** Introductory and nontechnical learning objectives may have documented exceptions to technical-depth requirements.

#### Preferred technical competencies

Question generation should favour opportunities to assess:

- Debugging and root cause analysis
- Code comprehension
- Dependency management
- Test design and validation
- Security and privacy
- Architecture and design decisions
- Production readiness
- Maintainability
- AI-generated code verification
- Identifying failure modes
- Evaluating engineering trade-offs
- Recognizing limitations of AI-generated solutions

### 6. Difficulty classification

- **6.1** Every generated question receives a technical difficulty classification.
- **6.2** Technical difficulty is assessed independently of reading complexity.
- **6.3** Review tooling verifies that the assigned difficulty matches the reasoning required.
- **6.4** Difficulty classifications follow a consistent rubric across all question banks.
- **6.5** Questions requiring only recognition of an explicitly stated fact cannot be classified as advanced.
- **6.6** Advanced questions require meaningful technical reasoning without relying on obscure trivia.

| Difficulty | Expected reasoning |
|---|---|
| Beginner | Recognize or explain a technical concept |
| Intermediate | Apply a concept to a realistic development scenario |
| Advanced | Diagnose a problem or evaluate competing technical solutions |
| Expert | Evaluate trade-offs involving multiple interacting constraints |

- **6.7** A standard ten-question quiz targets the following distribution unless the associated learning objectives require a different distribution.

| Difficulty | Questions |
|---|---:|
| Beginner | 2 |
| Intermediate | 5 |
| Advanced | 3 |

- **6.8** Expert questions are supported where appropriate for advanced material.
- **6.9** Validated learning objectives take precedence over arbitrary difficulty quotas.

### 7. Use of code, logs and structured information

- **7.1** Question generation considers whether code, configuration, logs or tables would communicate the scenario more efficiently than prose.
- **7.2** Code examples contain only information relevant to the learning objective.
- **7.3** Code examples normally contain no more than 12 lines.
- **7.4** Code examples use realistic variable names and recognizable conventions.
- **7.5** Configuration and dependency examples use realistic formats.
- **7.6** Error messages and logs are technically plausible.
- **7.7** Comparisons involving multiple values are presented as tables where supported.
- **7.8** Sequential events are presented as ordered lists where appropriate.
- **7.9** Questions avoid describing code in lengthy prose when showing the code would be clearer.
- **7.10** Code snippets are syntactically valid unless identifying a syntax error is intentional.
- **7.11** Generated code and structured information are independently verified for technical correctness.
- **7.12** Structured information remains readable on mobile devices and accessible to screen readers.

### 8. Research-backed question generation

- **8.1** Research continues to inform the technical accuracy and learning objectives of generated questions.
- **8.2** Study names, publication dates, sample sizes and benchmark names are omitted from question scenarios unless necessary to answer the question.
- **8.3** Supporting research is preferentially included in the post-answer explanation.
- **8.4** Research findings are translated into practical engineering scenarios where appropriate.
- **8.5** Questions avoid asking learners to memorize research statistics unless explicitly required by the learning objective.
- **8.6** Research findings are not generalized beyond what the underlying evidence supports.
- **8.7** Questions distinguish between empirical findings, established technical facts and professional recommendations.
- **8.8** Removing research details from a scenario does not remove the underlying source attribution from the question metadata or explanation.
- **8.9** Questions assessing research interpretation explicitly identify research interpretation as their learning objective.

### 9. Answer and distractor quality

- **9.1** Every question has exactly one defensible best answer under the stated constraints.
- **9.2** Every incorrect answer represents a plausible misconception, implementation mistake or engineering decision.
- **9.3** Each distractor has a documented reason explaining why a developer might select it.
- **9.4** Each distractor has a documented reason explaining why it is incorrect or inferior.
- **9.5** Distractors are appropriate for the intended difficulty level.
- **9.6** Incorrect answers cannot be eliminated solely through obviously absurd or irresponsible behaviour.
- **9.7** Answer choices use consistent grammatical structures.
- **9.8** Answer choices have comparable levels of detail and specificity.
- **9.9** The correct answer is not consistently the longest or most comprehensive option.
- **9.10** The correct answer cannot be identified through distinctive formatting, terminology or grammatical cues.
- **9.11** Answer choices avoid unnecessarily repeating wording from the question.
- **9.12** Shared wording between answer choices is moved into the question where practical.
- **9.13** Answer choices avoid combining multiple independent claims unnecessarily.
- **9.14** Review tooling flags questions where multiple answers would be reasonable in a realistic engineering environment.
- **9.15** Increasing distractor plausibility cannot introduce ambiguity about the correct answer.

### 10. Prevention of answer leakage

- **10.1** Review tooling checks whether the scenario explicitly reveals the correct answer.
- **10.2** Review tooling checks whether the question can be answered by matching keywords between the scenario and answer choices.
- **10.3** Review tooling checks whether a learner can identify the correct answer without understanding the underlying technical concept.
- **10.4** Review tooling checks whether generic advice such as adding tests, reviewing code or involving an expert consistently identifies the correct answer.
- **10.5** Review tooling checks whether choosing the most cautious or comprehensive answer consistently produces correct results.
- **10.6** Questions avoid providing unnecessary definitions that reveal the concept being assessed.
- **10.7** Questions avoid repeating the associated lesson's conclusions verbatim when application is the learning objective.
- **10.8** Questions remain answerable using the associated lesson and its declared prerequisites.

### 11. Independent cognitive load and technical review

- **11.1** The generation workflow includes an independent review stage using a fresh context.
- **11.2** The independent reviewer initially receives the question and answers without access to the answer key or generation rationale.
- **11.3** The reviewer attempts to solve the question before inspecting the intended answer.
- **11.4** The reviewer identifies the technical knowledge required to solve the question.
- **11.5** The reviewer identifies unnecessary reading, contextual details and sources of confusion.
- **11.6** The reviewer evaluates whether the question could be answered correctly using only general reasoning.
- **11.7** The reviewer evaluates the question from the perspective of both a developer and an intelligent nontechnical reader.
- **11.8** The reviewer assesses reading complexity and technical difficulty separately.
- **11.9** Disagreement between the independent reviewer and the intended answer triggers further review.
- **11.10** Review findings include actionable explanations and suggested corrections.
- **11.11** Rewritten questions are reviewed again before acceptance.
- **11.12** Rewriting preserves the intended learning objective and technical accuracy.

### 12. Automated quality metrics

- **12.1** The tooling calculates and records the following metrics for every generated and reviewed question.

| Metric | Target |
|---|---|
| Scenario word count | 25–40 |
| Total prose word count | 60–85 |
| Average answer length | 5–10 words |
| Nontechnical reading grade | 8–10 |
| Technical difficulty | Classified |
| Cognitive load | Low |
| Learning objectives | One primary objective |
| Correct answers | Exactly one |
| Plausible distractors | Three for four-option questions |
| Technical knowledge required | Recorded |
| Answer leakage | None detected |
| Unnecessary context | None identified |

- **12.2** Deterministic metrics are calculated programmatically wherever possible.
- **12.3** Subjective assessments are clearly distinguished from deterministic measurements.
- **12.4** Review results are available in a machine-readable format.
- **12.5** Review results include the question identifier and associated lesson.
- **12.6** Review findings distinguish between blocking failures and advisory warnings.
- **12.7** Technical inaccuracies, ambiguous answers and incorrect answer keys are blocking failures.
- **12.8** Word count and readability threshold violations are advisory warnings subject to editorial justification.
- **12.9** The tooling generates an aggregate quality report for each question bank.
- **12.10** The tooling supports comparing quality metrics before and after a revision.

### 13. Existing question bank migration

- **13.1** The updated review tooling can evaluate existing questions without regenerating them.
- **13.2** Existing questions can be ranked by reading complexity and technical depth.
- **13.3** Questions with high reading complexity and low technical depth receive the highest remediation priority.
- **13.4** Existing questions that already satisfy the quality criteria are preserved.
- **13.5** Rewritten questions retain their existing identifiers where the learning objective remains unchanged.
- **13.6** Existing research references and source attribution are preserved.
- **13.7** Existing learner progress and historical attempts are preserved.
- **13.8** Material changes to the competency being assessed result in a new question identity or version.
- **13.9** The migration reports changes in word count, technical difficulty, clarity and distractor quality.
- **13.10** The Vibe Coding question bank is used as the initial pilot before applying the changes across all tracks.

### 14. Validation and regression testing

- **14.1** The review tooling includes regression fixtures representing known examples of unnecessarily verbose questions.
- **14.2** Regression fixtures include technically simple questions disguised by complicated wording.
- **14.3** Regression fixtures include questions containing unnecessary research statistics.
- **14.4** Regression fixtures include unnatural language caused by excessive simplification.
- **14.5** Regression fixtures include ambiguous answers and implausible distractors.
- **14.6** Regression fixtures include concise, technically challenging questions that should pass review.
- **14.7** Regression fixtures include legitimate longer questions that should pass with justification.
- **14.8** The tooling detects known quality failures without rejecting valid technical terminology.
- **14.9** Automated checks run as part of the existing question generation and review workflow.
- **14.10** Blocking quality failures prevent affected questions from being published.
- **14.11** Review rules are documented alongside the existing question-generation and question-sharpening skills.

### 15. Definition of done

- **15.1** Both the `research-backed-questions` and `sharpening-quiz-questions` skills incorporate the updated requirements.
- **15.2** The Vibe Coding question bank has been reviewed using the updated tooling.
- **15.3** Average total question prose length is reduced by at least 35% against a comparable baseline.
- **15.4** At least 70% of reviewed developer questions require meaningful technical knowledge, subject to documented exceptions.
- **15.5** No unresolved technical inaccuracies or ambiguous answer keys remain in the pilot question bank.
- **15.6** Independent review confirms that reduced reading complexity has preserved or increased technical depth.
- **15.7** A before-and-after quality report demonstrates the improvements.
- **15.8** Representative developers evaluate the revised questions for clarity, difficulty and educational value.
- **15.9** Human evaluation distinguishes time spent understanding the wording from time spent solving the technical problem.

---

### Guiding principle

I'd put this near the top of both of your existing skills.

> **Make the question easy to understand and difficult to answer.**
>
> Minimize the cognitive effort required to understand the scenario. Maximize the proportion of cognitive effort spent applying the technical knowledge being assessed.
>
> A developer who understands the subject should understand what is being asked immediately. A learner who lacks that knowledge should still understand the question, even if they cannot answer it correctly.
