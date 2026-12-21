"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PILOT_DELIVERY_CATEGORIES = void 0;
/**
The five subcategories a player can draft a Pilots & Handover sitting from.
QUIZ-1050.

The bank used to carry seventeen free first tags across forty questions, with
forty of the sixty-eight category-by-tier cells empty. Every question now
carries exactly two tags: one of these categories, which drives the topic
picker, and one free descriptive tag, which keeps the mastery map and the
topic chips informative.

The lines are cut by the end of a customer engagement, in the order the
engineer meets it: whether a pilot shows what it must and how success is
judged, what happens to use and benefits after go-live, how the system and its
knowledge pass to the team that keeps it, which documents that team can trust,
and what the move from a pilot or a proof of concept to production meets. Each
one passes all three tests in CONTEXT.md.

**Onboarding was merged into Handover & Knowledge Transfer.** Its rows grade
how a newcomer learns a system, and a receiving team is a team of newcomers.

**User Participation was merged into Go-Live & Adoption.** Its rows grade
whether users take up the system, which is what go-live is judged by.

**Agile Documentation was merged into Handover Documentation.** It grades the
same documents from teams that write fewer of them.

**Release Practice was rejected as a line.** It fails ADR 0003. devops owns
continuous delivery, rollout and change approval.

**Proofs of Concept was rejected as a name.** solution_scoping owns the proof
of concept as a scoping commitment. Path to Production grades what the move to
production meets after the proof of concept is done.
*/
exports.PILOT_DELIVERY_CATEGORIES = [
    'Pilots & Success Criteria',
    'Go-Live & Adoption',
    'Handover & Knowledge Transfer',
    'Handover Documentation',
    'Path to Production',
];
