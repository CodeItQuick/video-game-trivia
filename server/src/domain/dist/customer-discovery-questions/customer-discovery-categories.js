"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CUSTOMER_DISCOVERY_CATEGORIES = void 0;
/**
The five subcategories a player can draft a Customer Discovery sitting from.
QUIZ-1011.

The bank used to carry fourteen free first tags across forty questions, three
of them on a single question. Every question now carries exactly two tags: one
of these categories, which drives the topic picker, and one free descriptive
tag, which keeps the mastery map and the topic chips informative.

The lines are cut by what the engineer is finding out on the customer site:
which technique to use, how well the engineer runs and reads an interview,
who to ask and how far to involve them, what the problem really is, and
whether the demand is real. Each one passes all three tests in CONTEXT.md.

**Analyst Knowledge was merged into Interviewing & Analyst Skill.** It held
four keyable claims, and each grades what the elicitor brings to the
interview, so it is one subject with interview skill.

**User Involvement was merged into Stakeholders & Users.** It held three
keyable claims, and who takes part is one subject with how far they take part.

**Delivery & User Stories was rejected.** It fails ADR 0003. agile owns the
delivery cycle and user story quality.

**Incident Root Cause was rejected.** It fails ADR 0003. observability owns
postmortems. The 5 Whys rows stay inside Problem Framing, because they grade
the technique as a way to frame a problem.

**Negotiation & Persuasion was rejected.** It fails ADR 0003. The leadership
bank measures style.

**LLM Elicitation was rejected.** It fails ADR 0003. agent_specs owns an LLM
that interviews a user.

**Defect Cost was rejected as a line.** It held three rows, one keyable, and
the row grades why the problem must be framed early, so it sits inside
Problem Framing.
*/
exports.CUSTOMER_DISCOVERY_CATEGORIES = [
    'Elicitation Techniques',
    'Interviewing & Analyst Skill',
    'Stakeholders & Users',
    'Problem Framing',
    'Validating Demand',
];
