# Ledger references with the role `distractor` that no wrong answer states

Written on 2026-12-22 for QUIZ-1281. Six fresh agents read each of the 1,381 references with this role,
one reader for each reference. 129 are wrong: no wrong answer of the question states the belief or
follows from it. 63 are doubtful. QUIZ-1284 holds the correction.

One reader found 2 percent wrong and another found 17 percent, on different ledgers. The author then
read 32 of the 129: most are right, and about five are arguable. So a second reader must agree before a
reference goes. Many of the questions state the belief in the setup, and a colleague says it there.

| Reference | Verdict | Why |
|---|---|---|
| `agentic_coding-84 staff.ts#13:distractor` | wrong | The wrong answers give degrees of agreement between reviewers on risk labels, not that more approvals make the agent safer. |
| `agentic_coding-93 senior.ts#15:distractor` | wrong | The wrong answers blame alarms, slow parsing or encrypted traffic for the misses, and none says that a shell gate is enough. |
| `agent_specs-21 junior.ts#2:distractor` | wrong | The wrong answers say that questions bring little change, worse results or slower runs, not that the agent asks by itself. |
| `agent_specs-22 staff.ts#32:distractor` | unsure | The wrong answers name visible errors (exit codes, crashes, failed builds), which fits the belief, but none says that a clean run met the intent. |
| `agent_specs-26 senior.ts#96:distractor` | wrong | The wrong answers name other flaws (syntax, over-constraint, wrong language), not that the agent's specification can be trusted. |
| `agent_specs-33 staff.ts#6:distractor` | wrong | The wrong answers give shares of plans that are executable, not whether an agent carries out the plan that it wrote. |
| `agent_specs-41 senior.ts#40:distractor` | wrong | The wrong answers name model size, benchmark age and test language as the cause, not that test instructions resolve more tasks. |
| `agent_specs-79 junior.ts#25:distractor` | unsure | The wrong answers say drop stories, add more stories or raise the temperature, and only 'Add more stories' weakly implies that the stories need no rewrite. |
| `agent_specs-80 staff.ts#24:distractor` | wrong | The wrong answers give reasons for an evidence grade (one large study, vendor benchmarks, expert opinion), not that an LLM can take over the review. |
| `agent_specs-85 senior.ts#32:distractor` | wrong | The wrong answers name crashed runs, divergent patches and syntax errors as the missed failure, not that identical code means a clear task. |
| `agent_specs-123 mid.ts#39:distractor` | wrong | The wrong answers give sizes for the effect of a test map, not an effect of test-driven development instructions. |
| `agent_specs-123 staff.ts#76:distractor` | wrong | The wrong answers offer longer prompts, stricter linting and more retries, and none keeps the test-driven development instructions. |
| `ai_code_review-39 staff.ts#32:distractor` | wrong | The wrong answers name slow pipelines, flaky runners and excess tests as the risk, not that passing tests mean correct code. |
| `ai_code_review-39 mid.ts#69:distractor` | wrong | The wrong answers give irrelevant reasons for weak evidence (slow runner, old library, short names), and all accept that the green result is weak. |
| `ai_code_review-39 staff.ts#87:distractor` | wrong | The wrong answers name the CI tool, the language and the repository, not that passing tests are enough. |
| `ai_code_review-41 staff.ts#17:distractor` | wrong | The wrong answers name correct, short and typed assertions as the weak spot, not that developers read AI code carefully. |
| `ai_code_review-42 staff.ts#10:distractor` | wrong | The answer 'AI provenance' says that AI origin raises acceptance, which is the opposite of the belief, and the others name seniority and file type. |
| `ai_code_review-42 junior.ts#18:distractor` | wrong | The wrong answers say how often the unlabelled group noticed the origin, not that knowledge of the origin makes scrutiny harder. |
| `ai_code_review-42 senior.ts#55:distractor` | wrong | The wrong answers say less effort, less searching or no difference, which contradict the belief, and the key agrees with it. |
| `ai_code_review-43 mid.ts#75:distractor` | wrong | The wrong answers say which version earned trust (none, short, random mix), not that explanations help a reviewer judge correctness. |
| `ai_code_review-44 junior.ts#75:distractor` | wrong | The wrong answers say that acceptance rate measures usage, clicks or session length poorly, not that it shows quality. |
| `ai_code_review-44 staff.ts#93:distractor` | wrong | The wrong answers call the measure too costly, slow or strict, not a good sign of quality. |
| `ai_code_review-45 junior.ts#59:distractor` | unsure | The wrong answers say where a human looks next (whole diff, test files, commit log), and 'The whole diff' only weakly implies that the AI review does no harm. |
| `ai_code_review-46 staff.ts#18:distractor` | unsure | The wrong answers name trivial losses (style, typos, lint), which only implies that AI-only review loses nothing important. |
| `ai_code_review-46 senior.ts#41:distractor` | unsure | The wrong answers blame merge conflicts, reviewer absence and formatting, which only implies that the AI suggestions were correct. |
| `ai_code_review-46 junior.ts#60:distractor` | unsure | The wrong answers blame merge conflicts, lost comments and formatting, which only implies that the AI suggestion was correct. |
| `ai_code_review-46 senior.ts#59:distractor` | wrong | The wrong answers say that whole-repository context improves or does not change AI reviews, not that agents can work without humans. |
| `ai_code_review-46 senior.ts#71:distractor` | wrong | The wrong answers count human review rounds on AI-written code, not the ability of review agents to work without humans. |
| `ai_code_review-46 mid.ts#92:distractor` | unsure | The wrong answers name trivial gaps (lint, formatting, typos), which only implies that agents can replace human review. |
| `ai_code_review-46 mid.ts#95:distractor` | unsure | The wrong answers say that adopted AI suggestions give less code, fewer branches or better names, which praises quality but does not mention work without humans. |
| `ai_code_review-47 senior.ts#44:distractor` | unsure | The answer 'Nearly all' says that a rejection shows agent failure, which is the mirror of the belief about merged pull requests. |
| `ai_code_review-47 senior.ts#82:distractor` | wrong | The wrong answers name logo color, release date and token price as checks, not that a merge shows correct code. |
| `ai_code_review-68 senior.ts#52:distractor` | wrong | The wrong answers name low runtime, flakiness and cost as the gap, not that high coverage means well tested code. |
| `ai_code_review-68 staff.ts#70:distractor` | wrong | The wrong answers call the target too strict, costly or slow, not a proof of good tests. |
| `ai_code_review-68 staff.ts#88:distractor` | wrong | The wrong answers name line counts, runtime and commit counts as the companion metric, not that coverage is enough. |
| `ai_code_review-78 mid.ts#19:distractor` | wrong | The wrong answers say that the merges came after debate, two approvals or a revert, not that a tidy change needs less review. |
| `ai_code_review-78 staff.ts#19:distractor` | wrong | The wrong answers say that reviewers were more negative, skeptical or hostile, which is the opposite of trust in a plausible change. |
| `ai_code_review-78 senior.ts#37:distractor` | unsure | The answer 'Better code' credits quality for the fast merge, which only implies that less review was needed. |
| `ai_code_review-78 junior.ts#55:distractor` | wrong | The wrong answers credit better tests, smaller teams and faster CI for the speed, not that a tidy change needs less review. |
| `ai_code_review-78 mid.ts#53:distractor` | unsure | The answers 'Careful review' and 'Good reuse' approve of the change, but none says that a plausible change needs less review. |
| `ai_code_review-78 junior.ts#72:distractor` | wrong | The wrong answers say that reviewers were more negative, cautious or confused, not that a plausible change needs less review. |
| `ai_code_review-78 staff.ts#72:distractor` | wrong | The wrong answers say that the merges came after reviews, debate or a revert, not that a tidy change needs less review. |
| `ai_code_review-80 junior.ts#19:distractor` | wrong | The wrong answers name debates, checklists and security notes, not rejection because an AI wrote the code. |
| `ai_code_review-80 senior.ts#36:distractor` | wrong | The wrong answers name detailed reasons, formal reports and code suggestions, not rejection because an AI wrote the code. |
| `ai_code_review-80 mid.ts#55:distractor` | wrong | The wrong answers name clear reasons, long threads and formal reviews, not rejection because an AI wrote the code. |
| `ai_code_review-80 mid.ts#91:distractor` | wrong | The wrong answers name a debate, a full review and a design doc, not rejection because an AI wrote the code. |
| `ai_code_review-89 mid.ts#13:distractor` | wrong | The wrong answers say that generated code is as fast or faster, which is the opposite of the belief, and the key agrees with it. |
| `ai_code_review-89 staff.ts#31:distractor` | wrong | The wrong answers say equal speed, faster or not measurable, which is the opposite of the belief, and the key agrees with it. |
| `ai_code_review-89 senior.ts#65:distractor` | wrong | The wrong answers say that generated code is expert level, optimal or never slower, which is the opposite of the belief. |
| `ai_code_review-89 staff.ts#84:distractor` | wrong | The wrong answers name tests, review or lint as the only gate, which ignore efficiency and do not say that generated code is less efficient. |
| `ai_governance-20 junior.ts#3:distractor` | wrong | The wrong answers describe default storage (deleted at session close, kept for abuse review, never stored), not that a user's deletion or opt-out removes data from the model. |
| `ai_governance-23 staff.ts#2:distractor` | unsure | One wrong answer links a ban on public AI tools to more disclosure, not to employees who stop using the tools. |
| `ai_governance-23 staff.ts#41:distractor` | unsure | One wrong answer favors a full ban as the disclosure system, but it does not say that a ban stops use. |
| `ai_security-46 staff.ts#44:distractor` | wrong | The wrong answers name other causes of the rise (stale weights, slow lookups, temperature), and the question already states that search raised hallucinations. |
| `ai_security-49 mid.ts#36:distractor` | wrong | The wrong answers say that users detect malicious servers well, not that the platform audits the listings. |
| `ai_security-81 junior.ts#88:distractor` | unsure | The wrong answers limit the gain to adaptive, image or audio attacks only, and only 'Adaptive attacks only' hints at robustness. |
| `ai_security-120 junior.ts#18:distractor` | unsure | The wrong answers give low steering rates, which fit the belief only loosely and do not mention harmful content or prompt safeguards. |
| `ai_security-120 junior.ts#37:distractor` | unsure | The wrong answers say that published agent defenses work well, but nothing says that these are hand-written prompt safeguards. |
| `ai_security-161 junior.ts#100:distractor` | unsure | One wrong answer says that the package-list fix requires a lower temperature, not that a lower temperature itself removes hallucinations. |
| `ai_workflow-28 senior.ts#24:distractor` | unsure | The wrong answers give a large fall or a small rise in the share of coding time, which do not clearly say that most of the job gets faster. |
| `api_design-88 api-designer.ts#63:distractor` | unsure | The wrong answers say that prose-only constraints behave honestly or are rejected, not that a description that validates is complete. |
| `api_design-113 principal-api-architect.ts#94:distractor` | wrong | The wrong answers give sizes of the desktop gain, and the setup already states the small mobile gain. |
| `api_design-163 principal-api-architect.ts#42:distractor` | unsure | The wrong answers give sizes of the used core; 'Under 2 percent' fits a small core, but none says that the rest can change safely. |
| `code_quality-38 clean-coder.ts#8:distractor` | wrong | The wrong answers are about SOLID, experts and tooling, and none mentions GoF design patterns. |
| `code_quality-84 software-craftsperson.ts#27:distractor` | unsure | The wrong answers reject defect density, cycle time or change failure rate as measures, and none states that lines of code measure impact. |
| `concurrency-52 concurrent-novice.ts#9:distractor` | unsure | The wrong answers name faulty chips, memory leaks or lock cycles, and only 'Faulty chips' can follow indirectly from the belief that the tested code is correct. |
| `concurrency-101 principal-systems-engineer.ts#53:distractor` | wrong | The wrong answers say that the Power documents are formal, machine-checked or executable, and none says that x86 is sequentially consistent. |
| `customer_discovery-25 junior.ts#9:distractor` | unsure | 'Nothing measurable' says that a missed stakeholder has no effect, which follows only indirectly from the belief that the stakeholders are obvious. |
| `customer_discovery-25 mid.ts#9:distractor` | wrong | The wrong answers name a checklist, a standard or tools as the method, and none says that the stakeholders are obvious. |
| `customer_discovery-29 junior.ts#2:distractor` | wrong | The wrong answers name too many requirements, lies or fatigue as the problem, and none says that asking users is enough. |
| `customer_discovery-44 senior.ts#15:distractor` | unsure | The wrong answers say that newness shrinks, freezes or reverses the gap, and none clearly says that stated intention equals use. |
| `customer_discovery-53 junior.ts#6:distractor` | wrong | The wrong answers name note taking, time keeping or room setup as the mistakes, and none says that practice alone is enough. |
| `customer_discovery-153 senior.ts#64:distractor` | wrong | The wrong answers name other weaknesses of the CHAOS figure (years, currency, budgets), and none accepts the 70 percent figure. |
| `databases-92 backend-engineer.ts#30:distractor` | wrong | The wrong answers name output escaping, input validation or a firewall as the defence, and none says that frameworks with prepared statements solved injection. |
| `databases-92 application-developer.ts#67:distractor` | wrong | The wrong answers name quote escaping, length limits or hidden errors as the defence, and none says that frameworks with prepared statements solved injection. |
| `databases-96 database-engineer.ts#37:distractor` | wrong | The wrong answers name weaker test criteria (successful inserts, failed inserts, random data), and none says that a constraint needs no test. |
| `databases-96 principal-data-engineer.ts#54:distractor` | wrong | The wrong answers overstate or understate what the simplest test criterion catches, and none says that a constraint needs no test. |
| `databases-96 database-engineer.ts#90:distractor` | wrong | The wrong answers give other kill rates for the simplest criterion, and none says that a constraint needs no test. |
| `databases-120 application-developer.ts#39:distractor` | unsure | 'Nothing unusual' denies the race, but neither the setup nor the answer mentions a transaction. |
| `databases-120 principal-data-engineer.ts#91:distractor` | wrong | The wrong answers say that concurrency bugs are harmless, theoretical or self-correcting, and none says that a transaction prevents them. |
| `databases-81 database-engineer.ts#62:distractor` | wrong | The wrong answers give other reasons for the failed retry (full disk, lost lock, closed log), and none says that the write is durable. |
| `databases-81 backend-engineer.ts#98:distractor` | wrong | The wrong answers name disk speed, log size or checkpoint frequency as the condition, and none says that a returned fsync makes a write durable. |
| `databases-82 backend-engineer.ts#38:distractor` | wrong | The wrong answers say that applications mostly use database constraints, transactions or stored procedures, and none says that an application check is as safe. |
| `databases-82 application-developer.ts#91:distractor` | wrong | The wrong answers give other usage ratios of checks to transactions, and none says that an application check is as safe as a constraint. |
| `databases-83 backend-engineer.ts#96:distractor` | unsure | The wrong answers say that projects rarely moved in sync, which links only loosely to the belief that a schema change is a safe one-line statement. |
| `devops-11 platform.ts#3:distractor` | wrong | The wrong answers name tooling, budget or hardware as the blocker, which contradicts the belief that success factors also span organizational and cultural dimensions. |
| `devops-12 platform.ts#3:distractor` | wrong | The wrong answers name tooling, budget or hardware as the blocker, and none names collaboration or communication. |
| `devops-18 sre.ts#6:distractor` | wrong | The wrong answers say no cost, more integration effort or higher release frequency, and none says that toggles accumulate as debt. |
| `devops-20 staff.ts#5:distractor` | wrong | The wrong answers favour longer, per-team or per-environment branches, which contradicts the belief that branch isolation goes with conflicts. |
| `devops-22 platform.ts#1:distractor` | wrong | The wrong answers say that retries find bugs, save review time or reduce flakiness, and none states a trade-off between build duration and breakage. |
| `devops-23 platform.ts#59:distractor` | unsure | 'They are reproducible' is near the belief, but it is a claim about a linter pass and does not mention drift. |
| `devops-23 rookie.ts#70:distractor` | wrong | The wrong answers describe the removal of feature flags (all, none, instant), and none concerns infrastructure as code or drift. |
| `devops-23 rookie.ts#96:distractor` | wrong | The wrong answers name application logic, test results or the release schedule as repeatable, and none says that drift is eliminated. |
| `devops-24 rookie.ts#61:distractor` | wrong | The wrong answers say that a ticket count measures productivity, value or quality, and none speaks of deployment frequency. |
| `devops-24 rookie.ts#99:distractor` | wrong | The wrong answers name budgets, hardware and shorter meetings, not deployment frequency. |
| `devops-25 rookie.ts#44:distractor` | unsure | The wrong answers name licences, hardware and more pipelines, which only hint that more tooling is the missing part. |
| `devops-25 rookie.ts#62:distractor` | wrong | The wrong answers blame budget, hardware and vendor support, and none says that the tooling makes a team DevOps. |
| `devops-25 staff.ts#74:distractor` | wrong | The wrong answers name statistical training, larger user bases and faster pipelines as enablers of experimentation, not tooling as the thing that makes a team DevOps. |
| `devops-26 staff.ts#23:distractor` | wrong | The wrong answers say how often a rebuild differs, which is a belief about reproducibility and not about defects in infrastructure code. |
| `devops-26 staff.ts#40:distractor` | wrong | The wrong answers predict an identical, failed or smaller image, which is a belief about reproducibility and not about defects in infrastructure code. |
| `devops-26 staff.ts#58:distractor` | wrong | The wrong answers give shares of bitwise matches, which is a belief about reproducibility and not about defects in infrastructure code. |
| `devops-26 platform.ts#72:distractor` | wrong | The wrong answers are about the removal and the cost of feature flags, not infrastructure code. |
| `devops-26 platform.ts#90:distractor` | wrong | The wrong answers name image size, smell count and build success as the measure that got worse, and none says that infrastructure code is free of defects. |
| `devops-26 staff.ts#95:distractor` | wrong | The wrong answers promise reproducible or buildable images, and none says that declarative code is free of defects. |
| `devops-56 platform.ts#8:distractor` | wrong | The wrong answers are only shares of defects found, and none says that change properties predict the risk. |
| `devops-71 rookie.ts#11:distractor` | wrong | The wrong answers name a faster runner, more coverage and a second pipeline, and none says that the build service is already enough. |
| `devops-71 sre.ts#83:distractor` | wrong | The wrong answers name a slow suite, a large artifact and a stale cache, not that a CI service equals the practice of CI. |
| `devops-79 staff.ts#8:distractor` | wrong | The wrong answers name lines changed, test coverage and the commit message, none of which is a feature that the belief lists. |
| `devops-82 sre.ts#73:distractor` | wrong | The wrong answers say how common rollout by discussion is, not that developers can predict merge conflicts. |
| `devops-95 sre.ts#28:distractor` | unsure | The wrong answers claim trials, a survey or a meta-analysis for scorecards, which is evidence for one platform practice and not for the value of a platform team. |
| `frontend-28 principal-frontend.ts#51:distractor` | wrong | The wrong answers name study designs (vendor survey, lab benchmarks, simulation), and none says that the figures transfer between sites. |
| `frontend-74 senior-frontend.ts#24:distractor` | unsure | The wrong answers say that smells are absent or rare in generated CSS, while the belief says that its quality does not matter. |
| `frontend-115 ui-developer.ts#53:distractor` | wrong | The wrong answers compare Web Workers with native OpenMP, and none says that workers speed up most web projects. |
| `llm_apis-80 senior.ts#74:distractor` | unsure | The wrong answers say that larger or specialized rosters win, and none directly compares a router with one well-chosen model. |
| `llm_fundamentals-09 junior.ts#49:distractor` | wrong | The setup uses default settings, and the wrong answers say that outputs match because the task is the same, not because of temperature 0. |
| `llm_fundamentals-96 senior.ts#57:distractor` | unsure | A wrong answer says that an instruction to admit doubt makes models abstain reliably, but the setup has no penalty warning. |
| `llm_fundamentals-114 mid.ts#27:distractor` | unsure | A wrong answer says that the reasoning model kept improving as puzzles got harder, which does not directly speak of longer thinking. |
| `pilot_delivery-09 junior.ts#3:distractor` | unsure | The wrong answers give short times to benefits, which only hint that the work ends at go-live. |
| `pilot_delivery-82 junior.ts#31:distractor` | wrong | The wrong answers name velocity, budget variance and schedule slip as the missed item, and none says that on time and on budget is success. |
| `pilot_delivery-146 junior.ts#78:distractor` | unsure | "Longer courses" is more formal training, but the question already asks for a predictor that is stronger than training. |
| `pilot_delivery-174 staff.ts#54:distractor` | wrong | The question asks who took part in the study, and the wrong answers name groups of participants, not a benefit of structured documents. |
| `pilot_delivery-175 staff.ts#14:distractor` | wrong | The question counts correct changes, and the wrong answers give other sizes for that count, not a gain in speed. |
| `pilot_delivery-177 mid.ts#39:distractor` | wrong | The wrong answers name trivial, oldest or random items to record first, and none says to record every item. |
| `pilot_delivery-177 senior.ts#74:distractor` | wrong | The wrong answers name length, author and age as the source of value, and none says that complete rationale is best. |
| `pilot_delivery-209 senior.ts#90:distractor` | unsure | "No effect" keeps trust in the held-out score, but the question asks only how a data leak changes that score. |
| `prompting-33 junior.ts#29:distractor` | wrong | The wrong answers name shorter answers, lower cost or no other change, and none says that the instruction improves answers on any task. |
| `prompting-33 junior.ts#65:distractor` | unsure | "Every model size" generalizes over models, but the belief generalizes over tasks. |
| `prompting-42 mid.ts#56:distractor` | unsure | "Accurate but rude" includes accuracy, but it states a trade-off and not an accuracy gain from the role. |
| `prompting-51 mid.ts#66:distractor` | unsure | "Yes, fully" says that a fine-tuning gain transfers to other benchmarks, not directly that a model reports its reasons reliably. |
| `prompting-51 junior.ts#84:distractor` | unsure | "Bigger is more honest" says that honesty grows with size, not directly that a model reports its reasons reliably. |
| `prompting-51 staff.ts#85:distractor` | unsure | "Equal in both" and "In neither" fit a reliable report, but they only compare two places of acknowledgment. |
| `prompting-62 junior.ts#79:distractor` | wrong | The wrong answers name temperature, a persona and shorter replies, and none says that requirements over several turns work as well. |
| `prompting-62 staff.ts#96:distractor` | unsure | "Faster final success" makes an early guess harmless, but it does not say that requirements over several turns work as well. |
| `prompting-123 senior.ts#44:distractor` | unsure | "Politer phrasing overall" is a prompt trick, but the question already says that another method beat the named tricks. |
| `prompting-170 junior.ts#33:distractor` | unsure | "Big accuracy jump" credits the JSON format on one model, but it does not say that one format is best for every model. |
| `prompting-170 junior.ts#51:distractor` | wrong | The wrong answers compare the format sensitivity of two models, and none says that one format is best for every model. |
| `security-49 ciso.ts#7:distractor` | wrong | The wrong answers give other shares of companies that require expiry, not a claim that expiry improves security. |
| `security-49 security-analyst.ts#47:distractor` | wrong | The wrong answers give other shares of companies that require expiry, not a claim that expiry improves security. |
| `security-49 security-analyst.ts#83:distractor` | wrong | The wrong answers name sabotage, trivial replacements and abandonment by users, which do not say that expiry improves security. |
| `security-50 security-analyst.ts#4:distractor` | unsure | "Auditor was negligent" can protect the belief that a valid pass means security, but no wrong answer states that belief. |
| `security-51 penetration-tester.ts#33:distractor` | unsure | "Annual simulation" credits yearly training, but the key also says that training changes behaviour. |
| `security-51 security-analyst.ts#86:distractor` | wrong | The wrong answers say that attitudes stayed the same, improved slightly or got worse, and none speaks of a change in behaviour. |
| `security-52 security-engineer.ts#10:distractor` | wrong | The wrong answers name costs of a second analyser, and none says that a clean run means secure code. |
| `security-52 penetration-tester.ts#58:distractor` | wrong | The wrong answers name costs of a second tool, and none says that a clean run means secure code. |
| `security-53 ciso.ts#19:distractor` | wrong | The wrong answers say that experienced reviewers bring slower reviews, no difference or disputes, and none speaks of more reviewers. |
| `security-53 ciso.ts#55:distractor` | wrong | The wrong answers choose between checklists and attention, and none names more reviewers. |
| `security-63 penetration-tester.ts#82:distractor` | wrong | The wrong answers give repair times or an abandoned project, and none compares popular projects with obscure ones. |
| `security-65 ciso.ts#95:distractor` | wrong | The wrong answers name a tooling failure, a testing gap and a staffing problem, not a careless slip. |
| `security-67 penetration-tester.ts#62:distractor` | wrong | The wrong answers name organisation size, team headcount and nothing, and none speaks of the effect of a breach. |
| `security-67 security-engineer.ts#82:distractor` | wrong | The wrong answers name forums, vendor documentation and consultants as sources of help, and none speaks of the effect of a breach. |
| `security-69 penetration-tester.ts#79:distractor` | unsure | "A known compromise" says that developers understood the warning, but the setup already says that they accepted the suggestion. |
| `security-81 penetration-tester.ts#100:distractor` | unsure | "Rare and unusual" makes the backlog an exception, but it does not say that a bounty can replace a team. |
| `security-88 ciso.ts#33:distractor` | unsure | "Much less effective" fits a belief in the page after the click, but it credits the timing and not the material. |
| `security-88 security-analyst.ts#68:distractor` | wrong | The wrong answers name realistic lures, sponsorship and legal sign-off, and none credits the material on the landing page. |
| `security-88 penetration-tester.ts#69:distractor` | wrong | The wrong answers give effects of cash rewards, and none credits the material on the landing page. |
| `security-92 penetration-tester.ts#50:distractor` | wrong | The wrong answers give shares of staff who clicked at least twice, and say nothing about the effect of retraining. |
| `security-103 security-engineer.ts#40:distractor` | wrong | The wrong answers give shares of actionable alerts, not how fast an alert is fixed. |
| `security-103 security-analyst.ts#74:distractor` | wrong | The wrong answers give sizes of a fix (whole files, dozens of lines, one character), not how fast it happens. |
| `security-107 penetration-tester.ts#74:distractor` | unsure | The wrong answers say that the training label is reliable, which supports the belief but does not say that the filter works. |
| `security-107 ciso.ts#92:distractor` | wrong | The wrong answers name other study flaws (too few projects, wrong metrics, old tools), and none accepts the near-perfect filter. |
| `security-117 security-engineer.ts#31:distractor` | wrong | The wrong answers compare security across two platforms, and say nothing about account recovery. |
| `security-117 security-analyst.ts#49:distractor` | wrong | The wrong answers name other risks (weak passwords, phishing, slow logins), and none says that recovery needs no care. |
| `security-120 penetration-tester.ts#23:distractor` | unsure | The answer 'Choosing the concept' can imply weak cryptography knowledge, but no answer says that misuse marks incompetence. |
| `security-120 security-analyst.ts#59:distractor` | wrong | The wrong answers rate the severity or truth of the misuses, not the competence of the developer. |
| `security-120 penetration-tester.ts#59:distractor` | wrong | The wrong answers name how library designers chose abstractions (usability methods, user tests, standards), not developer competence. |
| `security-122 security-engineer.ts#79:distractor` | wrong | The wrong answers name parameter choices, runtime speed and a small decision space, and none equates correct code with secure code. |
| `security-130 security-engineer.ts#71:distractor` | wrong | The wrong answers name tool accuracy, fast triage and low volume, and only the key states the belief about developer judgment. |
| `security-132 security-engineer.ts#19:distractor` | unsure | The answer 'Raised correct only' can imply that the extra trust is deserved, but it states an effect of the label. |
| `security-132 penetration-tester.ts#53:distractor` | wrong | The wrong answers name review tasks that are easy (confirm correct, spot partial, rank), not trust in a specialised tool. |
| `security-132 security-analyst.ts#72:distractor` | wrong | The wrong answers say that acceptance fell, held or ended, which is the opposite of more trust in the specialised tool. |
| `security-132 security-engineer.ts#90:distractor` | wrong | The wrong answers name reviewer strengths (confirm, spot partial, rank), not trust in a specialised tool. |
| `security-137 security-engineer.ts#99:distractor` | wrong | The wrong answers give speeds of weaponisation (hours, days, instantly), not that every vulnerability is exploited. |
| `software_testing-76 senior-tester.ts#31:distractor` | unsure | The answer 'Both correlations' links hard-to-test classes to smells and test count, not to defects. |
| `software_testing-89 senior-tester.ts#38:distractor` | wrong | The wrong answers name comparison baselines (full mutation, zero mutation, line coverage), and none says that operator choice makes mutation testing affordable. |
| `software_testing-89 staff-tester.ts#38:distractor` | wrong | The wrong answers name evaluation baselines (previous release, full mutation, statement coverage), not a benefit of operator choice. |
| `software_testing-95 junior-tester.ts#48:distractor` | wrong | The wrong answers name a slow job, a flaky job and a stale cache, and none says that a passed build is safe. |
| `software_testing-95 staff-tester.ts#48:distractor` | unsure | The wrong answers say that the confidence rests on real evidence (coverage, history, review), which only loosely implies that a green build is safe. |
| `software_testing-102 mid-tester.ts#56:distractor` | wrong | The wrong answers are other terms (dead, uncovered, duplicated code), and none says that execution catches the fault. |
| `software_testing-102 staff-tester.ts#54:distractor` | unsure | The wrong answers ask for more execution breadth, paths or tests, which only loosely implies that execution catches faults. |
| `software_testing-114 staff-tester.ts#87:distractor` | wrong | The wrong answers each take one side (adequate, inadequate, neither), and the key is the answer that follows from a disputed result. |
| `solution_scoping-150 senior.ts#43:distractor` | unsure | The answer 'Customer demand' names a driver of over-requirement, not a rise in satisfaction. |
| `solution_scoping-182 senior.ts#44:distractor` | wrong | The wrong answers name subscription fees, vendor maintenance and usage tiers as the missed cost, and none says that the vendor carries the rest. |
| `systems_integration-115 junior.ts#62:distractor` | unsure | The answer 'Always unique' says that names identify one person, not that exact matching misses no true match. |
| `systems_integration-173 senior.ts#49:distractor` | unsure | The answer 'Randomized trials' implies strong causal evidence, but does not say that integration always raises performance. |
| `system_design-48 architect.ts#12:distractor` | unsure | The answer 'Clearly faster delivery' is about team delivery speed, and the belief reads as system performance. |
| `system_design-51 principal.ts#6:distractor` | wrong | The wrong answers name other debt types (duplicated logic, missing tests, stale documents), and none says that loose coupling avoids debt. |
| `system_design-51 staff.ts#3:distractor` | wrong | The wrong answers give reasons about linters and coverage, and say nothing about loose coupling. |
| `system_design-66 architect.ts#24:distractor` | wrong | The wrong answers name causes that a senior team lists (technical issues, tooling, churn), not that developers agree. |
| `system_design-66 architect.ts#58:distractor` | unsure | The wrong answers (longer survey, better tool, larger sample) ignore the team mix, which only loosely implies that developers agree. |
| `system_design-69 architect.ts#62:distractor` | unsure | The answer 'Lower cost' names a benefit of autoscaling, not a rise in utilisation. |
| `system_design-73 staff.ts#62:distractor` | unsure | The wrong answers look at more performance measures, which only loosely implies that policy style decides performance. |
| `system_design-95 staff.ts#61:distractor` | unsure | The answer 'Maintain indefinitely' implies that decay can be held off, but does not name an architectural refactor. |
