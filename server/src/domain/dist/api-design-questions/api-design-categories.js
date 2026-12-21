"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.API_DESIGN_CATEGORIES = void 0;
/**
The four subcategories a player can draft an APIs & HTTP sitting from.
QUIZ-1064.

The bank used to carry thirteen free first tags across forty questions, with
thirty of the fifty-two category-by-tier cells empty. Every question now
carries exactly two tags: one of these categories, which drives the topic
picker, and one free descriptive tag, which keeps the mastery map and the
topic chips informative.

The lines are cut by the decisions a team makes about the API it publishes:
how the resources, errors and pages are shaped for the people who read them,
what the methods, status codes and cache headers mean and how far real APIs
honour them, which query style the API offers, and how the contract changes
and which limits and cross-origin policy guard it. Each one passes all three
tests in CONTEXT.md.

**Four lines, not five.** The L2 ledger held 53 keyable claims, and the two
thinnest of the five candidate lines could not reach the gate of 16:
systems_integration owns most of the versioning and deprecation literature,
and security owns most of the CORS and cache literature. The redraw that fits
the supply merged them.

**Protective Design was merged into Contracts, Limits & Evolution.** A rate
limit, a size limit and a cross-origin policy are promises the API makes about
what it accepts, so they are part of its contract.

**Caching was merged into HTTP Semantics & Caching.** Its rows grade cache
headers, which HTTP defines.

**Reliability was rejected as a line.** It fails ADR 0003. systems_integration
owns timeouts, retries and idempotency at an integration point.

**Security was rejected.** It fails ADR 0003. security owns every attack and
token handling.
*/
exports.API_DESIGN_CATEGORIES = [
    'REST Design & Usability',
    'HTTP Semantics & Caching',
    'Query Styles',
    'Contracts, Limits & Evolution',
];
