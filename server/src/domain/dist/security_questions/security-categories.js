"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SECURITY_CATEGORIES = void 0;
/**
 * The six subcategories a player can draft a Security sitting from.
 * QUIZ-282.
 *
 * The bank used to carry ten free first tags across forty questions, two of
 * them on a single question. Every security question now carries exactly two
 * tags: one of these categories, which drives the topic picker, and one free
 * descriptive tag, which keeps the mastery map and the topic chips
 * informative.
 *
 * The lines are cut by where a security outcome is decided: at the login, in
 * the person, in the reviewer, in the tool, in the design, and in the
 * organisation. Each one passes all three tests in CONTEXT.md, and the
 * ledger's 47 keyable claims fall into them at six to nine each, so no line
 * needed a probe before it was drawn.
 *
 * **Two seams are drawn by hand, under ADR 0003.** The code review seam is
 * the outcome variable: a claim whose measured outcome is a vulnerability
 * belongs here, and a claim whose outcome is a defect, an anti-pattern or a
 * review smell belongs to code quality. So security-43 and -46 stay here
 * although code_quality-02 and devops-61 grade the same review metrics
 * against defects. The incident seam: security keeps disclosure, time to
 * patch and bug bounty outcomes, and observability keeps the on-call incident.
 *
 * **Static Analysis was rejected as a name.** It names a tool class, which is
 * the second CONTEXT.md test. Automated Vulnerability Detection names the
 * problem a machine is asked to solve and leaves Secure Code Review as the
 * human half of the same problem.
 *
 * **Governance, Risk & Vulnerability Management was rejected as a name.**
 * Three nouns listed is a line drawn around the leftovers. The nine claims
 * share one subject, how an organisation decides what to do about security
 * and whether the decision works.
 *
 * **Cryptography was rejected.** It is settled mathematics with nothing to
 * grade, as the ledger's own Open gaps says. API misuse, if graded, sits
 * under Secure Design & Lifecycle.
 *
 * **Web Application Vulnerabilities and OWASP were rejected.** The subject is
 * definitional, and SQL injection is on the databases bank's ground
 * (databases-91, -92).
 *
 * **Infrastructure & Cloud Security was rejected.** DevOps owns five graded
 * claims on it at 400-question depth (devops-31, -32, -36, -46, -48).
 *
 * **Penetration Testing was rejected.** It is a tier name and a tool, and the
 * ledger grades nothing on it.
 *
 * **Incident Response was rejected.** Observability holds the line at 400.
 *
 * **Security Culture was rejected.** It is a facet of every line, so it is a
 * difficulty band and not a subject.
 *
 * The order is the order a player reads them in, not a ranking.
 */
exports.SECURITY_CATEGORIES = [
    'Passwords & Authentication',
    'Awareness Training & Behaviour',
    'Secure Code Review',
    'Automated Vulnerability Detection',
    'Secure Design & Lifecycle',
    'Practice Adoption & Governance',
];
