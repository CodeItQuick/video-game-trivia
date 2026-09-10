"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DEVOPS_CATEGORIES = void 0;
/**
 * The five subcategories a player can draft a DevOps sitting from. QUIZ-229.
 *
 * The bank used to carry fourteen free first tags across forty questions, seven
 * of them on three questions or fewer. Every DevOps question now carries exactly
 * two tags: one of these categories, which drives the topic picker, and one free
 * descriptive tag, which keeps the mastery map and the topic chips informative.
 *
 * The lines are cut by what a change passes through: it is integrated, merged,
 * released, run somewhere, and measured. Each one passes all three tests in
 * CONTEXT.md — an entry-tier question and a top-tier question can be named for
 * it, none is named after a tool or a product, and none states a finding.
 *
 * **Reliability & Operations was drawn, filed, committed and withdrawn**, and it
 * is the reason docs/adr/0003-one-bank-owns-a-subject.md exists. The
 * observability bank already declares SLOs & Error Budgets, Alerting & On-Call
 * Load and Incident Response & Debugging, holding 240 questions between them
 * against roughly 24 graded claims. DevOps graded none of that ground. Under
 * ADR 0003 the subject belongs to the bank whose ledger grades its claims, so
 * observability keeps it. This line is not redrawn here under another name.
 *
 * **Kubernetes and Cloud & Containers were rejected** on CONTEXT.md's second
 * test. Kubernetes carries nine of the forty questions today and Containers
 * three, which makes them the two most tempting cuts, and both name a tool
 * rather than a subject. The same trap took observability's three pillars.
 *
 * **Infrastructure as Code was rejected as a line name**, though not as a
 * subject. E19 rejected cutting a bank by named practice, because a named method
 * is a ceremony and not a subject. "Environments & Reproducibility" names the
 * problem the practice exists to solve and survives the practice going out of
 * fashion.
 *
 * **Platform Engineering was rejected as a sixth line.** staff.ts asks about
 * platform-team value and the ledger has never queried internal developer
 * platforms, so the line holds no measured evidence. That is the shape of E19's
 * rejected sixth line. It lives inside Adoption & Delivery Performance.
 *
 * The order is the order a player reads them in, not a ranking.
 */
exports.DEVOPS_CATEGORIES = [
    'Integration & Build Pipelines',
    'Branching, Merging & Feature Flags',
    'Release & Change Control',
    'Environments & Reproducibility',
    'Adoption & Delivery Performance',
];
