"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OBSERVABILITY_CATEGORIES = void 0;
/**
 * The six subcategories a player can draft an Observability sitting from.
 * QUIZ-192.
 *
 * The bank used to carry fifteen free first tags across forty questions, seven
 * of them on a single question each. Every Observability question now carries
 * exactly two tags: one of these categories, which drives the topic picker, and
 * one free descriptive tag, which keeps the mastery map and the topic chips
 * informative.
 *
 * Each line passes both tests in CONTEXT.md. An entry-tier question and a
 * top-tier question can be named for it, and none of them is named after a tool
 * or a signal type.
 *
 * **Logs, Metrics and Traces was the obvious cut and it is rejected.** The three
 * pillars each pass the entry-rung and top-rung test cleanly, which is exactly
 * why the second test exists: they group questions by which tool emits the
 * answer rather than by what the practitioner is asking. The bank's own top rung
 * teaches that observability is a property of the system and not of the tooling,
 * so a picker built on the pillars would offer a player the split the bank tells
 * them to distrust.
 *
 * "Tooling & Platforms" was also rejected. It has no top rung that is not a
 * vendor question, and the banks are licensed to vendors.
 *
 * The order is the order a player reads them in, not a ranking.
 */
exports.OBSERVABILITY_CATEGORIES = [
    'Instrumentation & Signal Design',
    'Cardinality & Cost',
    'Debuggability & Unknown Unknowns',
    'SLOs & Error Budgets',
    'Alerting & On-Call Load',
    'Incident Response & Debugging',
];
