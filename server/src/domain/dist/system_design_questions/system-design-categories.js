"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SYSTEM_DESIGN_CATEGORIES = void 0;
/**
 * The five subcategories a player can draft a System Design sitting from.
 * QUIZ-178.
 *
 * The bank used to carry six free tags, one of which rested on a single claim,
 * and none of which a player would choose between. Every System Design question
 * now carries exactly two tags: one of these categories, which drives the topic
 * picker, and one free descriptive tag, which keeps the mastery map and the
 * topic chips informative.
 *
 * Each line passes the test in CONTEXT.md: an entry-tier question and a
 * top-tier question can both be named for it. That test rejected two earlier
 * candidates. "CAP & Distributed Trade-offs" has no staff rung, because a
 * theorem has no measurement rung, so it lives inside Consistency & Its Price.
 * "Evidence & Practice in Architecture" has no entry rung at all.
 *
 * The order is the order a player reads them in, not a ranking.
 */
exports.SYSTEM_DESIGN_CATEGORIES = [
    'Decomposition & Service Boundaries',
    'Consistency & Its Price',
    'Coupling & Change Cost',
    'Architectural Debt Over Time',
    'Scaling & Resource Cost',
];
