"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AGILE_CATEGORIES = void 0;
/**
 * The six subcategories a player can draft an agile sitting from. QUIZ-249.
 *
 * The bank used to carry thirteen free first tags across forty questions, four
 * of them on a single question. Every agile question now carries exactly two
 * tags: one of these categories, which drives the topic picker, and one free
 * descriptive tag, which keeps the mastery map and the topic chips informative.
 *
 * The lines are cut by what a team does: it estimates, reflects, limits work,
 * scales, organises itself, and asks whether any of it worked. Each one passes
 * all three tests in CONTEXT.md — an entry-tier question and a top-tier
 * question can be named for it, none is named after a method or a product, and
 * none states a finding.
 *
 * **Six and not five, because the ledger's claims fall into six clusters.**
 * Merging Outcomes into Scaling puts "does agile work" beside "how to scale it",
 * which fails the one-subject test. Merging Retrospectives into Teams puts a
 * 22-claim line beside a 6-claim line, which makes the floor impossible to
 * ratchet. CONTEXT.md carries the rule under Category as of 2026-09-11.
 *
 * **Scrum was rejected as a line.** It was the most common tag at eleven
 * questions, and a named method is a ceremony and not a subject. E19 rejected
 * the same cut. Its questions distribute into Estimation, Retrospectives and
 * Teams.
 *
 * **Scaling as a bare name was rejected.** System design already declares
 * Scaling & Resource Cost, and two lines with the same first word in two pickers
 * is the confusion ADR 0003 exists to prevent.
 *
 * **Delivery performance was rejected.** DevOps owns the DORA metrics under
 * Adoption & Delivery Performance at 400-question depth, and this ledger grades
 * none of them. The four questions that asked about them are rewritten in
 * place by QUIZ-252.
 *
 * **Conway's Law was rejected as a line, and not as a subject.** Four graded
 * claims cannot reach a gate of sixteen, and the subject is a team-structure
 * question, so it lives inside Teams, Autonomy & Safety. Only this ledger
 * grades it, so under ADR 0003 it stays here.
 *
 * The order is the order a player reads them in, not a ranking.
 */
exports.AGILE_CATEGORIES = [
    'Estimation & Planning',
    'Retrospectives & Improvement',
    'Flow & Work-in-Progress',
    'Scaling & Transformation',
    'Teams, Autonomy & Safety',
    'Outcomes & Method Effect',
];
