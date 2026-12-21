"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SOLUTION_SCOPING_CATEGORIES = void 0;
/**
The five subcategories a player can draft a Solution Scoping sitting from.
QUIZ-1024.

The bank used to carry thirteen free first tags across forty questions, three
of them on a single question. Every question now carries exactly two tags: one
of these categories, which drives the topic picker, and one free descriptive
tag, which keeps the mastery map and the topic chips informative.

The lines are cut by the commitment the engineer makes to a customer: how far
the project can overrun or fail, which contract and bid carry the price, how
scope changes and what goes first, whether to build or to buy, and when a
proof of concept is enough. Each one passes all three tests in CONTEXT.md.

**Bidding was merged into Contracts & Bidding.** It held five rows, and the
bid is the step that sets the contract price, so it is one subject.

**Staffing was merged into Overruns & Failure Rates.** Its rows grade what
happens to a late project, so they are one subject with the overrun.

**Client Collaboration was merged into Scope Change & Prioritization.** Its
rows grade how stable the requirements stay and what the scope costs.

**Technical Debt was rejected as a line.** It fails ADR 0003. code_quality
owns the interest that debt charges. The startup rows stay inside Proofs of
Concept & Prototypes, because they grade debt as a deliberate trade for speed.

**Estimation was rejected.** It fails ADR 0003. agile owns how an estimate is
produced inside a team.

**Prototype to Production was rejected as a name.** vibe_coding owns that line
for generated prototypes. This bank grades the proof of concept as a scoping
commitment.
*/
exports.SOLUTION_SCOPING_CATEGORIES = [
    'Overruns & Failure Rates',
    'Contracts & Bidding',
    'Scope Change & Prioritization',
    'Build or Buy',
    'Proofs of Concept & Prototypes',
];
