"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CODE_QUALITY_CATEGORIES = void 0;
/**
 * The five subcategories a player can draft a Code Quality sitting from.
 * QUIZ-210.
 *
 * The bank used to carry eleven free first tags across forty questions, two of
 * them on a single question each. Every Code Quality question now carries
 * exactly two tags: one of these categories, which drives the topic picker, and
 * one free descriptive tag, which keeps the mastery map and the topic chips
 * informative.
 *
 * Each line passes all three tests in CONTEXT.md. An entry-tier question and a
 * top-tier question can be named for it, none of them is named after a tool or
 * a product, and none of them states a finding in its name.
 *
 * **Six categories were planned and rejected, and this is the decision the
 * vocabulary turns on.** The sixth line was "Design Rules & Their Evidence",
 * holding SOLID, DRY, GoF patterns and Clean Code. It lands on one keyable
 * claim: code_quality-36, that object-oriented design guidelines improve
 * maintainability. Its other four are graded folklore or contested, and those
 * may never be keyed. The shortfall is not a research gap. This area's
 * practitioner literature is assertion, and the ledger names DRY, YAGNI, Law of
 * Demeter and connascence as unreached because the query for them returned
 * nothing. A category whose subject is unmeasured cannot reach a gate of
 * sixteen keyable claims, however many passes are spent on it.
 *
 * So the design rules live inside Structural Flaws & Design Rules. A smell is a
 * design rule that was violated, and the smell literature is the measured half
 * of what SOLID asserts unmeasured. The folklore rows keep the only role they
 * were ever allowed, as distractors.
 *
 * **Five is a one-way door. It never grows back to six.** Merging two lines is
 * a retag. Splitting one after a hundred questions carry it is a re-authoring,
 * because every question needs re-reading against the new boundary and the
 * ledger's Questions column has to be rewritten. A later surplus of design-rule
 * evidence is spent on depth inside Structural Flaws & Design Rules.
 *
 * **A cut by named practice was also rejected.** SOLID, DRY, Clean Code and TDD
 * are the obvious lines and they fail here the way the three pillars failed
 * observability. The bank disputes them: clean_coder.ts#8 keys that controlled
 * experiment supports design guidelines in general and not these five. And a
 * brand is a ceremony rather than a subject, which is the tool-decomposition
 * trap in its practice form.
 *
 * **Testing as its own line was rejected.** It fails the same test, and the
 * ledger already routes the coverage and mutation claims to software_testing.
 *
 * **"Practices That Buy Quality" was rejected as a name**, and it added the
 * third test to CONTEXT.md. Four of the seven claims under that line contradict
 * or reframe it. A player reads the name before the question, so a name that
 * states the answer spoils every question inside it.
 *
 * The order is the order a player reads them in, not a ranking.
 */
exports.CODE_QUALITY_CATEGORIES = [
    'Readability & Comprehension',
    'Structural Flaws & Design Rules',
    'Refactoring & Legacy Change',
    'Measuring Quality',
    'Working Practices & Their Effect',
];
