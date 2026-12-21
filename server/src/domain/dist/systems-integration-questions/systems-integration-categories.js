"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SYSTEMS_INTEGRATION_CATEGORIES = void 0;
/**
The five subcategories a player can draft a Systems Integration sitting from.
QUIZ-1037.

The bank used to carry eight free first tags across forty questions, with half
of the category-by-tier cells empty. Every question now carries exactly two
tags: one of these categories, which drives the topic picker, and one free
descriptive tag, which keeps the mastery map and the topic chips informative.

The lines are cut by what the engineer meets at a connection to a system that
the engineer does not own: how a provider API changes and how far its
documentation can be trusted, whether a shared standard really makes two
systems exchange data and identity, what a legacy system costs to change, how
the organizations on each side shape the integration, and what goes wrong at
the call itself. Each one passes all three tests in CONTEXT.md.

**Documentation was merged into Provider APIs & Documentation.** Its rows grade
the provider's account of its own API, so they are one subject with how the
API changes.

**Identity Federation was merged into Standards & Data Exchange.** It held six
keyable claims, and its folklore row is the same belief as the data folklore
row: that two organizations on one standard interoperate.

**Partnerships was merged into Organizations & Partners.** Trading partner
power and EDI adoption grade the organizations on each side, as the enterprise
integration rows do.

**Resilience Patterns was rejected as a line.** It fails ADR 0003 as a name:
api_design owns the patterns that protect your own service. Integration
Failures keeps what goes wrong at a call to a dependency. observability keeps
how teams learn from a cascading outage.

**Authentication Attacks was rejected.** It fails ADR 0003. security owns
token handling and every attack on a sign-in protocol.
*/
exports.SYSTEMS_INTEGRATION_CATEGORIES = [
    'Provider APIs & Documentation',
    'Standards & Data Exchange',
    'Legacy Modernization',
    'Organizations & Partners',
    'Integration Failures',
];
