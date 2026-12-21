// GENERATED FILE - DO NOT EDIT.
// Produced by domain/scripts/generate-citations.mjs from docs/research/practice/.
// Edit the ledger and regenerate: npm run generate:citations
// Areas included: software_testing, security, system_design, agile, devops, code_quality, frontend, observability, databases, llm_fundamentals, ai_workflow, prompting, context_retrieval, llm_evaluation, llm_apis, ai_code_review, ai_governance, agentic_coding, ai_security, vibe_coding, agent_specs, systems_integration, customer_discovery, solution_scoping, pilot_delivery, api_design, concurrency

export type FolkloreClaim = {
    claimId: string;
    claim: string;
    boundary: string;
};

// The folklore rows of each area, including rows that no question keys.
export const folkloreByArea: Readonly<Record<string, FolkloreClaim[]>> = {
    "software_testing": [
        {
            "claimId": "software_testing-41",
            "claim": "Reaching a coverage threshold of around 80% is a meaningful quality gate",
            "boundary": ""
        },
        {
            "claimId": "software_testing-44",
            "claim": "A suite should be mostly unit tests because that is the shape the test pyramid prescribes",
            "boundary": ""
        },
        {
            "claimId": "software_testing-65",
            "claim": "Test flakiness is chiefly a property of CI hardware and infrastructure capacity rather than of how the tests themselves are written",
            "boundary": ""
        },
        {
            "claimId": "software_testing-66",
            "claim": "A test that has failed intermittently is untrustworthy and should be deleted or permanently quarantined",
            "boundary": ""
        },
        {
            "claimId": "software_testing-71",
            "claim": "Reviewers say finding defects is the point of code review, and most of what review actually produces is something else",
            "boundary": ""
        },
        {
            "claimId": "software_testing-74",
            "claim": "Larger files are the defect-prone ones, so file size is where to aim quality effort",
            "boundary": ""
        },
        {
            "claimId": "software_testing-76",
            "claim": "Code that is hard to test is buggier, so testability smells predict defects",
            "boundary": ""
        },
        {
            "claimId": "software_testing-85",
            "claim": "Renaming a private helper cannot break a test, because tests exercise behaviour through the public API",
            "boundary": ""
        },
        {
            "claimId": "software_testing-89",
            "claim": "Choosing the right mutation operators is how a team makes mutation testing affordable",
            "boundary": ""
        },
        {
            "claimId": "software_testing-95",
            "claim": "A build that passes means the change is safe to ship",
            "boundary": ""
        },
        {
            "claimId": "software_testing-102",
            "claim": "A test that executes the faulty line will catch the fault",
            "boundary": ""
        },
        {
            "claimId": "software_testing-118",
            "claim": "A test that covers nothing another test covers is redundant, so removing it costs nothing",
            "boundary": ""
        }
    ],
    "security": [
        {
            "claimId": "security-49",
            "claim": "Requiring users to change their passwords periodically improves account security",
            "boundary": ""
        },
        {
            "claimId": "security-50",
            "claim": "Passing a security compliance audit means the system is secure",
            "boundary": ""
        },
        {
            "claimId": "security-51",
            "claim": "Security awareness training changes what employees actually do, not only what they know",
            "boundary": ""
        },
        {
            "claimId": "security-52",
            "claim": "A clean static analysis run means the code has no security vulnerabilities",
            "boundary": ""
        },
        {
            "claimId": "security-53",
            "claim": "Putting more reviewers on a change catches more security defects",
            "boundary": ""
        },
        {
            "claimId": "security-54",
            "claim": "Threat modelling has been shown to reduce vulnerabilities in shipped software",
            "boundary": ""
        },
        {
            "claimId": "security-55",
            "claim": "Character-class complexity rules produce stronger passwords than length requirements do",
            "boundary": ""
        },
        {
            "claimId": "security-63",
            "claim": "Popular, active open-source projects handle their dependency vulnerabilities better than obscure ones",
            "boundary": ""
        },
        {
            "claimId": "security-65",
            "claim": "Most vulnerabilities come from careless slips that a more attentive developer would avoid",
            "boundary": ""
        },
        {
            "claimId": "security-67",
            "claim": "A breach makes an organisation durably more careful about code security",
            "boundary": ""
        },
        {
            "claimId": "security-69",
            "claim": "A developer who is told that an AI suggestion is insecure rejects it",
            "boundary": ""
        },
        {
            "claimId": "security-72",
            "claim": "A developer who pastes code from a forum checks it for security before committing it",
            "boundary": ""
        },
        {
            "claimId": "security-80",
            "claim": "Raising the bounty is what brings in more valid vulnerability reports",
            "boundary": ""
        },
        {
            "claimId": "security-81",
            "claim": "A bug bounty programme can replace an internal security team",
            "boundary": ""
        },
        {
            "claimId": "security-85",
            "claim": "Employees who completed this year's awareness training click fewer phishing emails",
            "boundary": ""
        },
        {
            "claimId": "security-88",
            "claim": "Embedded phishing training works through the material shown on the landing page after a click",
            "boundary": ""
        },
        {
            "claimId": "security-92",
            "claim": "Mandatory retraining brings repeat clickers down to the rest of the workforce",
            "boundary": ""
        },
        {
            "claimId": "security-103",
            "claim": "An actionable static analysis alert gets fixed promptly once it is raised",
            "boundary": ""
        },
        {
            "claimId": "security-107",
            "claim": "Machine learning can filter the false alarms out of static analysis output almost perfectly",
            "boundary": ""
        },
        {
            "claimId": "security-110",
            "claim": "SMS one-time codes protect an account about as well as an authenticator app does",
            "boundary": ""
        },
        {
            "claimId": "security-114",
            "claim": "People who try two-factor authentication find it too cumbersome for daily use",
            "boundary": ""
        },
        {
            "claimId": "security-117",
            "claim": "Once multi-factor authentication is switched on, account recovery needs no further care",
            "boundary": ""
        },
        {
            "claimId": "security-120",
            "claim": "Cryptographic API misuse marks a developer who lacks the competence to use the library",
            "boundary": ""
        },
        {
            "claimId": "security-122",
            "claim": "Code that encrypts and decrypts correctly is secure",
            "boundary": ""
        },
        {
            "claimId": "security-130",
            "claim": "An experienced developer can tell a real security warning from a false one",
            "boundary": ""
        },
        {
            "claimId": "security-132",
            "claim": "A security patch proposed by a security-specialised tool deserves more trust than one from a generic tool",
            "boundary": ""
        },
        {
            "claimId": "security-137",
            "claim": "An attacker will eventually exploit every vulnerability present in a system",
            "boundary": ""
        },
        {
            "claimId": "security-138",
            "claim": "Fixing a vulnerability after release costs a fixed large multiple, such as a hundred times, of fixing it at design time",
            "boundary": ""
        }
    ],
    "system_design": [
        {
            "claimId": "system_design-47",
            "claim": "A distributed system must give up one of consistency, availability or partition tolerance",
            "boundary": ""
        },
        {
            "claimId": "system_design-48",
            "claim": "Migrating a system to microservices makes it faster",
            "boundary": ""
        },
        {
            "claimId": "system_design-49",
            "claim": "Microservices let each team choose its own language and database, and teams do",
            "boundary": ""
        },
        {
            "claimId": "system_design-50",
            "claim": "Splitting a monolith along business capabilities is what successful teams do",
            "boundary": ""
        },
        {
            "claimId": "system_design-51",
            "claim": "Loose coupling means a microservice system avoids architectural technical debt",
            "boundary": ""
        },
        {
            "claimId": "system_design-52",
            "claim": "Horizontal scaling is the cost-effective way to add capacity",
            "boundary": ""
        },
        {
            "claimId": "system_design-53",
            "claim": "Applying a design pattern improves the quality of the code it touches",
            "boundary": ""
        },
        {
            "claimId": "system_design-58",
            "claim": "Classes that follow a design pattern are more stable and change less often",
            "boundary": ""
        },
        {
            "claimId": "system_design-61",
            "claim": "A technical debt tool tells you how much debt the system actually has",
            "boundary": ""
        },
        {
            "claimId": "system_design-66",
            "claim": "Developers agree on what causes technical debt",
            "boundary": ""
        },
        {
            "claimId": "system_design-69",
            "claim": "Turning on autoscaling raises how well a system uses the resources it pays for",
            "boundary": ""
        },
        {
            "claimId": "system_design-73",
            "claim": "The style of a scaling policy, centralised against decentralised, is what decides the performance it delivers",
            "boundary": ""
        },
        {
            "claimId": "system_design-78",
            "claim": "A database that documents an isolation level provides it",
            "boundary": ""
        },
        {
            "claimId": "system_design-95",
            "claim": "Refactoring the architecture of an aging system will arrest its decay",
            "boundary": ""
        }
    ],
    "agile": [
        {
            "claimId": "agile-55",
            "claim": "Adopting SAFe produces large productivity gains in every team",
            "boundary": "Claimed by the framework's own authors and contradicted by the only multi-organisation survey to test the perception: across 154 respondents in three organisations, lack of productivity, focus and efficiency were the most commonly reported drawbacks"
        },
        {
            "claimId": "agile-71",
            "claim": "Story points reliably track how long a user story takes to develop",
            "boundary": "The working assumption behind velocity-based forecasting. [110] measures it across 37,440 stories in 37 open-source projects and finds a strong correlation in 7% of them"
        },
        {
            "claimId": "agile-73",
            "claim": "Relative estimates in story points are more accurate and faster to produce than absolute estimates in hours",
            "boundary": "The stated rationale for story points. [111] tests it directly with 102 professionals and finds the opposite on both counts"
        },
        {
            "claimId": "agile-75",
            "claim": "Estimates get more accurate over time because short iterations give fast feedback",
            "boundary": "[25] records this as the agile community's belief and finds no improvement over time on a large project. agile-20 carries the measured side as `contested`"
        },
        {
            "claimId": "agile-76",
            "claim": "Velocity can be compared between teams once their point scales are normalised",
            "boundary": "[113] proposes exactly that. [114] argues velocity is a relative measure meaningful only to the team using it, and [111] finds relative effort is developer-dependent, which removes the common scale a comparison needs"
        },
        {
            "claimId": "agile-78",
            "claim": "Holding a retrospective every sprint makes a team reflective",
            "boundary": "[29] finds teams may not reach the deeper levels of reflection by performing the meeting; agile-25 carries that finding"
        },
        {
            "claimId": "agile-79",
            "claim": "More team reflection is always better for team performance",
            "boundary": "[119] and [120] both find the benefit conditional: on outcome interdependence in software teams, and on team size and tenure across work teams"
        },
        {
            "claimId": "agile-83",
            "claim": "Retrospectives reduce conflict inside a team",
            "boundary": "[121] finds the reflexivity they raise exacerbates subgroup conflict, and only the information sharing they prompt attenuates it"
        },
        {
            "claimId": "agile-84",
            "claim": "Lowering the WIP limit on its own raises a team's throughput",
            "boundary": "[36] finds WIP correlates with productivity across 8,000 work items, against the claim; agile-32 carries the finding"
        },
        {
            "claimId": "agile-85",
            "claim": "Kanban needs no training because it is only a board and a limit",
            "boundary": "Practitioners rate it easy to learn [122], and the most-reported adoption challenges in both surveys and the SLR are lack of training and misunderstanding of key concepts [122], [123]"
        },
        {
            "claimId": "agile-89",
            "claim": "Adopting a named scaling framework improves team effectiveness",
            "boundary": "agile-63 measures it across SAFe, LeSS, Scrum of Scrums, custom and none, and finds differences too small to matter"
        },
        {
            "claimId": "agile-90",
            "claim": "Agile scales by adding teams that each run the same team-level method",
            "boundary": "[125] problematises this linear composition with a longitudinal case in which agile and plan-driven practices were mutually enabling"
        },
        {
            "claimId": "agile-92",
            "claim": "Every developer values the daily stand-up",
            "boundary": "[116] surveys 221 developers and finds the average neutral and the majority polarised, with seniors and members of large teams most negative"
        },
        {
            "claimId": "agile-96",
            "claim": "Distributed teams cannot run Scrum effectively",
            "boundary": "agile-16 finds distributed Scrum has no impact on project success in either direction"
        },
        {
            "claimId": "agile-97",
            "claim": "Agile's measured benefits are largest in software development",
            "boundary": "[88] finds effect sizes stronger outside software, in manufacturing, health care and logistics"
        },
        {
            "claimId": "agile-98",
            "claim": "Agile outperforms plan-driven development on every kind of project",
            "boundary": "[119] finds plan-driven methods performed better for routine development, and agile-65 finds agile leads on two of five success dimensions"
        },
        {
            "claimId": "agile-116",
            "claim": "Once an improvement practice is in place, a continuous-improvement culture emerges on its own and sustains it",
            "boundary": "[142] names this the myth its data debunks: sustaining improvement needs every level of the organisation and leaders who keep engaging"
        }
    ],
    "devops": [
        {
            "claimId": "devops-23",
            "claim": "Infrastructure as code eliminates configuration drift",
            "boundary": ""
        },
        {
            "claimId": "devops-24",
            "claim": "Deploying more often makes a team more productive",
            "boundary": ""
        },
        {
            "claimId": "devops-25",
            "claim": "Adopting the tooling is what makes a team DevOps",
            "boundary": ""
        },
        {
            "claimId": "devops-26",
            "claim": "Infrastructure code is safe from the defects application code has, because it is declarative",
            "boundary": ""
        },
        {
            "claimId": "devops-51",
            "claim": "Releasing more often gets a fix to users sooner",
            "boundary": ""
        },
        {
            "claimId": "devops-60",
            "claim": "A code freeze before a release is what protects the release",
            "boundary": ""
        },
        {
            "claimId": "devops-71",
            "claim": "A project that runs a continuous integration service is practising continuous integration",
            "boundary": ""
        },
        {
            "claimId": "devops-82",
            "claim": "An experienced developer can tell which branches are going to conflict",
            "boundary": ""
        },
        {
            "claimId": "devops-95",
            "claim": "The value of a dedicated platform team is established practice",
            "boundary": ""
        }
    ],
    "code_quality": [
        {
            "claimId": "code_quality-31",
            "claim": "Decomposing code into small single-responsibility functions improves comprehension",
            "boundary": "Named as folk-wisdom and tested directly by [46], which found the influence on understanding inconclusive. Not disproven: unsupported by the one controlled study that asked"
        },
        {
            "claimId": "code_quality-34",
            "claim": "Static quality metrics capture the quality improvement developers believe they have made",
            "boundary": "Two independent studies mined commits where the developer stated the intended improvement; more often than not, cohesion, coupling, readability and complexity metrics did not register it. Some metrics do move on perfective changes, so the failure is per-attribute rather than total"
        },
        {
            "claimId": "code_quality-37",
            "claim": "The SOLID principles specifically improve maintainability and scalability",
            "boundary": "The literature advancing SOLID is expository, or prototype-scale metric exercises with no controlled comparison and no defect or effort outcome. [58] supports design guidelines in general, not these five"
        },
        {
            "claimId": "code_quality-38",
            "claim": "Using GoF design patterns improves software quality",
            "boundary": "A systematic review of 611 candidate papers found firm support for none of the claims made for patterns in general, with qualitative indication they do not help novices learn design. Later maintainability-index studies are small and measure a metric, not an outcome"
        },
        {
            "claimId": "code_quality-40",
            "claim": "Cognitive Complexity measures code understandability better than traditional size and control-flow metrics",
            "boundary": "Introduced in 2018 for exactly this purpose and tested twice by the same group: models using it perform extremely close to models without it. [56] separately found the SonarSource measure deviates considerably from measured programmer cognitive load"
        },
        {
            "claimId": "code_quality-44",
            "claim": "The Strangler Fig pattern delivers specific quantified risk reductions, such as 60 to 70 percent fewer post-migration incidents than a big-bang replacement",
            "boundary": "The papers carrying these numbers are single-organisation case reports, most with zero citations, and none reports a controlled comparison against the big-bang baseline it beats. Read from the research side, [69] names better evaluation metrics as one of the field's three main open challenges, which is the same gap. The pattern may well work: the numbers attached to it are not measurements"
        },
        {
            "claimId": "code_quality-52",
            "claim": "Duplicated code is a bad smell and must be removed",
            "boundary": "[75] tested the folk claim directly against four open-source projects and did not support it, finding the great majority of bugs unassociated with clones and no disproportionate effort to fix clone-dense bugs. [80] found cloning often used deliberately as a templating strategy whose copies evolve independently. The measured cost of duplication is real and conditional, per -48 and -49, which is a different claim from the smell"
        },
        {
            "claimId": "code_quality-62",
            "claim": "Developers modularize toward an optimal balance of cohesion and coupling",
            "boundary": "Remodularization recommenders are built on this assumption, and [95] states there is no empirical evidence that the balance is what developers actually pursue. Its study of 100 systems and survey of 29 developers finds other driving factors. [94] separately shows developers accept structures well short of the optimum rather than take the disruption"
        },
        {
            "claimId": "code_quality-63",
            "claim": "The Law of Demeter improves maintainability",
            "boundary": "The papers stating the benefits are the two that propose the law, and they assert them rather than measure them: \"you tend to get the following related benefits\". [98] calls it \"accepted as a useful design principle\" and is about enforcement, not evidence. Six queries returned no study measuring its effect on any outcome. Same shape as -37 for SOLID"
        },
        {
            "claimId": "code_quality-76",
            "claim": "Years of programming experience predict code quality and productivity",
            "boundary": "[119] analysed ten quasi-experiments in academia and industry and found experience gained in industry has no effect whatsoever on quality or productivity, while academic experience has a small positive one. [114] found no clear support for four of five long-standing beliefs relating experience to quality. Specialised knowledge of the task predicts performance; years do not"
        },
        {
            "claimId": "code_quality-77",
            "claim": "The best programmers are roughly ten times more productive than the worst",
            "boundary": "[118] argues the statements behind the tenfold range are misleading and miss numerous important effects, and that some programmers are not inherently exceedingly better than others. This is an argument from the studies rather than a new measurement, which is why it is folklore rather than a contested finding"
        },
        {
            "claimId": "code_quality-84",
            "claim": "Lines of code added or changed measure the impact of AI-assisted development",
            "boundary": "[123] states the measure is neither statistically valid nor meaningfully connected to software quality or delivery speed, and that developers spend roughly 14 percent of their time writing code, so code generation touches a small slice of the job. Weak sourcing: a practitioner-facing article with no citations yet, written from studies it does not fully report. Do not grade higher without corroboration. Complements -29"
        },
        {
            "claimId": "code_quality-86",
            "claim": "Claims that a named software engineering method improves quality and productivity are backed by evidence",
            "boundary": "[125] shows such claims are rarely if ever backed by hard evidence, and that where real empirical evidence exists the results often run counter to the views of the acknowledged experts. From 1993, so the named methods have changed; the shape of the claim has not, which is what -37, -38 and -63 each show again in their own subject"
        }
    ],
    "frontend": [
        {
            "claimId": "frontend-21",
            "claim": "Installing an accessibility overlay widget makes a site conformant and removes the legal exposure of an inaccessible site",
            "boundary": "Four evaluations agree. Automated checks report improvement while manual keyboard and screen-reader testing finds severe violations remaining, including on pages the overlay itself reports as 100% compliant. Blind and low-vision users report overlays conflicting with their assistive technology and making navigation harder"
        },
        {
            "claimId": "frontend-28",
            "claim": "The widely quoted per-100-milliseconds conversion figures transfer between sites",
            "boundary": "The best-known figures come from single companies in single years, and the controlled work reports effects varying by site, device, familiarity, acquisition channel and journey stage. The direction replicates everywhere; the coefficient replicates nowhere. `-11` is the supported form of this"
        },
        {
            "claimId": "frontend-29",
            "claim": "A high lab performance score means users experience the page as fast",
            "boundary": "Navigation metrics such as onLoad and time-to-first-byte match majority human perception less than 60% of the time, desktop quality-of-experience metrics fail on mobile, and a session is a series of waits rather than one load. This is the belief `-08`, `-09` and `-10` correct, stated as practitioners hold it"
        },
        {
            "claimId": "frontend-44",
            "claim": "Accessibility work only benefits users with disabilities, and does nothing for, or even harms, the nondisabled majority of users.",
            "boundary": "Documented as common by [60], which states that practitioners believe guidelines give no benefit or have negative effects for nondisabled users, and by [61], where 37.4% of 91 Turkish software professionals agreed that accessibility problems only affect disabled people and 54.4% agreed that accessibility mainly benefits blind users. Contradicted by [60], where 61 nondisabled participants on a high-accessibility site had better task completion time, completion rate and ratings than on low-accessibility versions. [58] found that over 300 people with an interest in accessibility think it applies to everyone, so the belief is weaker among specialists."
        },
        {
            "claimId": "frontend-74",
            "claim": "The CSS that frameworks and preprocessors generate does not need to meet quality standards, because only the source that developers edit is maintained",
            "boundary": "Documented as common by [27], which names this as the likely prevailing school of thought behind smells in generated CSS. Contradicted by [27], where smells appear on most sites across all 19 frameworks studied, often in the nineties as a percentage, and by [85], where 99.8% of 500 websites contained at least one CSS smell. The served CSS is what the browser and the next maintainer receive"
        },
        {
            "claimId": "frontend-92",
            "claim": "Trivial npm packages are safe to depend on because they are well implemented and tested",
            "boundary": "Documented as common by [105], where the 88 surveyed developers gave this as the main reason for use, and [106], with 125 developers. Contradicted by [105], where only 45.2% of trivial packages have tests, and [106], where only about 28% of npm trivial packages have tests. Both note the packages appear deployment tested through wide use"
        },
        {
            "claimId": "frontend-93",
            "claim": "A single-page application with client-side rendering is faster than a server-rendered site",
            "boundary": "Documented as common by [122], whose motivation states that client-side rendering makes software more fast and efficient, and by [130], whose introduction calls the multi-page model relatively slow against the single-page model. Contradicted by [122], where server rendering was faster on every load metric measured, [125], where server rendering cut time to interactive by 62.3% as data grew, and [123], where the pure single-page build fell short on initial load"
        },
        {
            "claimId": "frontend-94",
            "claim": "A minor or patch release of a dependency is backward compatible, so automatic non-major updates are safe",
            "boundary": "Documented as common by [118], which records that developers often configure package managers to update automatically on each new release, and cites maintainers interviewed on the importance of semantic versioning. Contradicted by [118], where 44% of manifesting breaking changes arrived in minor and patch releases, [120], where almost half of client-impacting breaking changes in Maven came in non-major updates, [132], where most behavioral breaking changes came in non-major updates, and [121], which names the failure of semantic versioning as a trust mechanism as an open challenge"
        },
        {
            "claimId": "frontend-113",
            "claim": "WebAssembly is always faster than JavaScript",
            "boundary": "Documented as common by [142] and [143], which both state that WebAssembly is generally expected or believed to be faster. Contradicted by [142] and [143], where performance varies by environment, JIT helps JavaScript and not WebAssembly, and WebAssembly uses much more memory, and by [141], where differences change between micro-benchmarks and real applications"
        },
        {
            "claimId": "frontend-114",
            "claim": "Rewriting JavaScript syntax with known performance tricks makes code reliably faster",
            "boundary": "Documented as common by [134], a preprint that tested 85 recurring JavaScript performance claims. Contradicted by [134], where the large differences came from workload size and data representation rather than syntax, and effects below 5% were inconclusive, and by [133], where only 42.68% of real optimizations helped consistently across engines"
        },
        {
            "claimId": "frontend-115",
            "claim": "Web Workers will improve performance in most web projects",
            "boundary": "Documented as common by [153], where most surveyed developers believed Web Workers would be useful in their current and future projects while their knowledge of Web Workers was low. Contradicted by [153], where load-time gains were restricted to specific use cases, by [155], which concludes that workers suit simple repeated tasks only, and by [156], where the DOM has no concurrent implementation. The documenting source is a student thesis survey"
        },
        {
            "claimId": "frontend-131",
            "claim": "Adopting TypeScript removes most bugs from a JavaScript codebase",
            "boundary": "Documented as common by [139], which describes the perceived positive influence of TypeScript on bugs and reports its bug result as contrary to expectations. Contradicted by [137], where type checkers caught 15% of public bugs, by [139], where TypeScript projects were not less bug prone, and by [138], where TypeScript bugs are mostly tooling, configuration, API misuse and async faults"
        },
        {
            "claimId": "frontend-132",
            "claim": "Implicit type coercion in JavaScript is error-prone and so is rarely used in real code",
            "boundary": "Documented as common by [165], which states that it is common to assume coercions are error-prone and rarely used, and that type systems prohibit them on that basis. Contradicted by [165], where 80.42% of function executions perform a coercion and 98.85% of coercions are likely harmless. One source both documents and contradicts"
        }
    ],
    "observability": [
        {
            "claimId": "observability-68",
            "claim": "More dashboards mean more observability",
            "boundary": ""
        },
        {
            "claimId": "observability-69",
            "claim": "Buying an observability platform makes an uninstrumented service observable",
            "boundary": ""
        },
        {
            "claimId": "observability-70",
            "claim": "Tracing every request is the safe default, because any sampling loses something you might later need",
            "boundary": ""
        },
        {
            "claimId": "observability-71",
            "claim": "An objective is a target to hit, so a service comfortably above its SLO is a service doing well",
            "boundary": ""
        },
        {
            "claimId": "observability-72",
            "claim": "A postmortem should identify the root cause, meaning one cause",
            "boundary": ""
        },
        {
            "claimId": "observability-73",
            "claim": "An incident that has been mitigated is an incident that has been understood",
            "boundary": ""
        },
        {
            "claimId": "observability-74",
            "claim": "Measuring what engineers do improves what they deliver",
            "boundary": ""
        },
        {
            "claimId": "observability-75",
            "claim": "Logging more is safer than logging less, because storage is cheap",
            "boundary": ""
        }
    ],
    "databases": [
        {
            "claimId": "databases-92",
            "claim": "SQL injection is a solved problem, because every framework uses prepared statements",
            "boundary": "Two decades after its first description it stays in the OWASP top ten and reports put most websites at risk [94], and [92] built a runtime rewriter because the prepared-statement practice is not as pervasive as advised"
        },
        {
            "claimId": "databases-94",
            "claim": "A migration that ran without an error left the schema the engine reports",
            "boundary": "[95] found 34 engine bugs where a DDL sequence produced a schema that answered queries wrongly, and [66] showed common schema changes corrupting a distributed store when servers ran two versions apart"
        },
        {
            "claimId": "databases-96",
            "claim": "A declared constraint needs no test, because the engine enforces it",
            "boundary": "The engine enforces the constraint that was written. [96] shows written constraints carry faults that only the advanced coverage criteria find, and [97] found tests for 27 of 34 schemas killing fewer than all non-equivalent mutants"
        },
        {
            "claimId": "databases-120",
            "claim": "Wrapping related operations in a transaction protects them from race conditions",
            "boundary": "The commonly accepted remedy. [124] finds engine defaults leave transactions exposed to anomalies and adjustments rare, and [122] exploits exactly that through public APIs in twelve deployed applications"
        },
        {
            "claimId": "databases-74",
            "claim": "An index is free: it speeds up reads and costs nothing on writes",
            "boundary": "The belief behind index abuse, the most frequent schema smell in [57]. [62] and [63] measure the storage and maintenance cost, and [60] found a 60 percent space reclamation potential in unused indexes"
        },
        {
            "claimId": "databases-75",
            "claim": "The optimiser picks a bad plan because its cost model is wrong",
            "boundary": "The intuition behind tuning cost parameters. [1], [2] and [3] disentangle the components and find cardinality estimation dominant and the cost model comparatively unimportant"
        },
        {
            "claimId": "databases-76",
            "claim": "A more accurate cardinality estimator always produces a better plan",
            "boundary": "The assumption behind ranking estimators by q-error. [4] and [9] show an estimator with worse accuracy producing cheaper plans and faster runtimes"
        },
        {
            "claimId": "databases-77",
            "claim": "Denormalising a schema always makes reads faster",
            "boundary": "The stated reason for most denormalisation. [47], [48] and [49] each measured the redundancy penalty outrunning the join saving; only [50] found the belief holding, and it did not report the buffer-pool boundary"
        },
        {
            "claimId": "databases-78",
            "claim": "Foreign key constraints slow queries down, so drop them for performance",
            "boundary": "One of the reasons foreign keys are scarce in [46] and [54]. [55] measures the query-time difference as within experimental variance"
        },
        {
            "claimId": "databases-79",
            "claim": "An ORM hides the database, so the developer need not know what queries it generates",
            "boundary": "The framework's selling point. [11], [14] and [15] find the queries it generates are the performance bugs, and [57] finds ORM use does not prevent schema smells"
        },
        {
            "claimId": "databases-80",
            "claim": "Serializable isolation is too slow to use in production",
            "boundary": "The reason engines default to weaker levels. [27] measures serializable execution on a main-memory engine at very little cost over snapshot isolation, and [88] measures PostgreSQL's on disk only slightly below it"
        },
        {
            "claimId": "databases-81",
            "claim": "A write that has returned from fsync is durable",
            "boundary": "The contract every engine relies on. [39] finds no engine handles a failed fsync sufficiently, and [40] induced data loss in all eight engines tested under power faults"
        },
        {
            "claimId": "databases-82",
            "claim": "An application-level uniqueness or presence check is as safe as a database constraint",
            "boundary": "The practice [20] measures as 37 times more common than transactions; a measured share of those checks corrupts data under concurrent writes"
        },
        {
            "claimId": "databases-83",
            "claim": "A schema change is a one-line ALTER TABLE that is safe to run at any time",
            "boundary": "[36] found blocking operations very common over six years of one system's changes, and [68] records synchronisation leaving data inaccessible for minutes or hours"
        },
        {
            "claimId": "databases-84",
            "claim": "An LSM-tree is always the better engine for writes and a B-tree for reads",
            "boundary": "The received design rule. [71] closes the write-amplification gap on compressing hardware, and [73] and [66] record the write stalls the rule omits"
        },
        {
            "claimId": "databases-85",
            "claim": "A published benchmark comparing engines tells you which engine is faster for your workload",
            "boundary": "[76] finds the comparisons run in ways that do not reflect real use, and [77] finds their conclusions reverse under different settings"
        },
        {
            "claimId": "databases-86",
            "claim": "A bigger connection pool gives more throughput",
            "boundary": "[84] found five connections an instance best, and [82] found the right pool size changes with the hardware and can be an over-allocation"
        },
        {
            "claimId": "databases-87",
            "claim": "A schema-free NoSQL store means the application has no schema to evolve",
            "boundary": "[51] extracts the implicit schema and its evolution history from ten applications' code"
        }
    ],
    "llm_fundamentals": [
        {
            "claimId": "llm_fundamentals-09",
            "claim": "Temperature 0 makes a model return the same output every time",
            "boundary": "Searched for and contradicted. Every study that repeated identical requests at temperature 0 found variation"
        },
        {
            "claimId": "llm_fundamentals-15",
            "claim": "Models fail to count letters because of tokenization alone",
            "boundary": "Searched for and contradicted as a sole cause: tokenization properties correlate weakly with counting errors, and a direct test of the popular conjectures found them invalid. Asking for reasoning first was the most robust fix"
        },
        {
            "claimId": "llm_fundamentals-18",
            "claim": "Current models no longer invent package names",
            "boundary": "Searched for and contradicted. The 2026 frontier cohort still invents them at about 5 percent, and invented names persist across repeated requests"
        },
        {
            "claimId": "llm_fundamentals-27",
            "claim": "A model's stated confidence tells you whether its answer is correct",
            "boundary": "Searched for and contradicted. Stated confidence runs high, barely separates right from wrong answers, and is highest in some of the weakest models"
        },
        {
            "claimId": "llm_fundamentals-30",
            "claim": "A named model behaves the same over time, and a newer version is better at everything",
            "boundary": "Searched for and contradicted by longitudinal studies of the GPT, Llama and Qwen families. Behavior changed without notice, and updates moved abilities in both directions"
        },
        {
            "claimId": "llm_fundamentals-34",
            "claim": "Asking a model to check its work makes the answer more reliable",
            "boundary": "Searched for and contradicted for reasoning and code without outside feedback. The belief rests on the intuition that checking is easier than generating, which the planning study names and tests"
        },
        {
            "claimId": "llm_fundamentals-39",
            "claim": "When a model accepts your correction, that confirms that you were right",
            "boundary": "Searched for and contradicted. Models agree with users who are wrong, including on facts they answer correctly alone, and pushback in a later turn is the condition that sways them most"
        },
        {
            "claimId": "llm_fundamentals-69",
            "claim": "A larger or newer model is better at every task",
            "boundary": "Searched for and contradicted: inverse and U-shaped scaling, larger models less truthful on popular misconceptions in 2021, scaled-up models giving more confident wrong answers in 2024, and larger models doing worse on a slice of problems through verbosity in 2026"
        },
        {
            "claimId": "llm_fundamentals-76",
            "claim": "Taking the majority answer across several samples or several models gives a reliable signal of what is true",
            "boundary": "Searched for and contradicted outside verifiable domains: aggregation often amplified shared misconceptions, and confidence weighting did not help"
        },
        {
            "claimId": "llm_fundamentals-85",
            "claim": "Naming the library version in the prompt makes the model write code for that version",
            "boundary": "Searched for and contradicted: stating the target version gave no benefit on evolving APIs in 2026"
        },
        {
            "claimId": "llm_fundamentals-87",
            "claim": "When a chat model says it ran your code or checked a web page, it did",
            "boundary": "Searched for and contradicted: assistants without those tools fabricated compliance in conversations that presupposed them"
        },
        {
            "claimId": "llm_fundamentals-88",
            "claim": "A chat model answers by looking up stored answers in a database",
            "boundary": "Found as a recurring lay mental model, 9 of 21 interviewees in 2026 and a \"data storage\" misconception among students in 2024. Contradicted by how the models generate text, see `-40` and `-70`"
        },
        {
            "claimId": "llm_fundamentals-89",
            "claim": "A model learns from your conversations and updates itself as you use it",
            "boundary": "Found as a student misconception, \"continuous learning\", in 2024, and as a session-memory assumption in 2025 chat logs. A deployed model changes only when the provider ships a new version, see `-28`"
        },
        {
            "claimId": "llm_fundamentals-96",
            "claim": "Telling a model that wrong answers are heavily penalized makes it say \"I don't know\" when it is unsure",
            "boundary": "Searched for and contradicted: frontier models in 2025 almost never abstained despite such warnings, and a careful system prompt raised abstention without fixing it"
        },
        {
            "claimId": "llm_fundamentals-106",
            "claim": "A model can reliably recall any fact that appeared in its training data",
            "boundary": "Searched for and contradicted: recall tracks how often a fact appeared, long-tail facts stay weak at any practical scale, and a fact seen in one phrasing can be stored and still not be extractable"
        },
        {
            "claimId": "llm_fundamentals-114",
            "claim": "Letting a reasoning model think longer always improves its answer",
            "boundary": "Named as a popular belief in a 2025 study and contradicted there and by three more: overthinking, inverse scaling in test-time compute and more hallucination on factual questions"
        },
        {
            "claimId": "llm_fundamentals-126",
            "claim": "A reference with a fitting title, real author names and a proper DOI format is real",
            "boundary": "Searched for and contradicted: fabricated references reuse real authors and credible journal formats, and \"deceptively real\" was the 2023 verdict"
        },
        {
            "claimId": "llm_fundamentals-131",
            "claim": "Making several copies of one model debate an answer reliably beats taking a simple majority vote",
            "boundary": "Searched for and contradicted: majority voting accounted for most of the gains attributed to debate, and debate often failed to beat self-consistency"
        }
    ],
    "ai_workflow": [
        {
            "claimId": "ai_workflow-07",
            "claim": "A developer can tell from experience how much an AI tool speeds them up",
            "boundary": "Searched for and contradicted. The one trial that measured both the estimate and the outcome found developers wrong about the sign. A longitudinal cohort held steady at 84 percent reporting improvement while worsened developer experience nearly doubled. Holds across 2024 to 2026 assistants"
        },
        {
            "claimId": "ai_workflow-15",
            "claim": "Finishing a task faster with AI shows that the developer has learned the material",
            "boundary": "Searched for and contradicted. Speed and comprehension decoupled in a 2025 Copilot study, exercise scores rose without knowledge gain with 2024 to 2025 ChatGPT, and learning a new library with a late-2025 assistant impaired understanding"
        },
        {
            "claimId": "ai_workflow-20",
            "claim": "AI coding agents crowd newcomers out of open-source projects",
            "boundary": "Searched for and contradicted by the causal study in `-19` on 2025 to 2026 agents. The source names the belief as a growing concern before testing it"
        },
        {
            "claimId": "ai_workflow-27",
            "claim": "Buying AI coding licenses delivers productivity gains without changes to the workflow",
            "boundary": "Searched for and contradicted. A practitioner article written from studies names it a myth, and the meta-analysis in `-02` finds enterprise gains smaller than lab gains. Corroborated at L3 by `-47`: a Microsoft survey of more than 500 developers found the value depending on team adoption, organizational support and peer learning, and a survey of 412 professionals found governance maturity moderating the gain. 2024 to 2026 assistants. Serves Productivity & Measurement"
        },
        {
            "claimId": "ai_workflow-28",
            "claim": "Code generation speeds up most of a developer's job",
            "boundary": "Searched for and contradicted: developers spend about 14 percent of their time writing code. Weak sourcing: one practitioner article. `code_quality-84` cites the same article for a different claim, lines of code as a measure, which stays there"
        },
        {
            "claimId": "ai_workflow-52",
            "claim": "A learner's own sense of how much an AI assistant taught them is a reliable guide to what they learned",
            "boundary": "Searched for and contradicted. In a paper with three studies of coding classes the self-perceived learning benefit of an LLM exceeded the measured one, struggling novices with 2023 generative AI finished believing they had done better than they had, an operating-systems course found a calibration gap behind correct-looking code, and a semester-long grounded theory found readiness perceived above independent capability. 2023 to 2026 chat assistants. Serves Learning & Skill Formation"
        },
        {
            "claimId": "ai_workflow-54",
            "claim": "The AI assistant that learners find most helpful is the one that teaches them most",
            "boundary": "Searched for and contradicted. Students rated unrestricted ChatGPT easier and more helpful than a hint-only tutor, and neither raised learning (`-34`). High-school students who expected ChatGPT to help reported it fell short, and the ChatGPT group scored lower on learning achievement than the conventional group. 2023 to 2025 ChatGPT. Serves Learning & Skill Formation"
        },
        {
            "claimId": "ai_workflow-56",
            "claim": "An AI assistant can replace a human pair-programming partner",
            "boundary": "Searched for and contradicted. Two sources name the claim before testing it. Human pairs gave the most collaboration and social presence, novices paired with Copilot lost more of their first advantage on a one-week retest, and developers scrutinized Copilot's suggestions less than a human partner's. GPT-3.5 Turbo, Claude 3 Opus and Copilot, 2023 to 2026. Serves Learning & Skill Formation"
        },
        {
            "claimId": "ai_workflow-61",
            "claim": "A developer's confidence in how well they checked AI-written code reflects how well it was checked",
            "boundary": "Searched for and contradicted. Among 527 researchers who code, confidence in their evaluation tracked trust in the tool and in themselves, not the check they used. Among 294 students, interviews showed checking that differed from the self-reported practice, including checks handed to another AI. 2025 to 2026 assistants. Serves Workload & Reliance"
        }
    ],
    "prompting": [
        {
            "claimId": "prompting-32",
            "claim": "A prompt that performs well on one model performs well on another",
            "boundary": "Searched for and contradicted. Format performance correlates only weakly between models, and a single semantics-preserving perturbation reorders model rankings in 63 percent of cases. This is also why a single-format model comparison does not settle which model is better"
        },
        {
            "claimId": "prompting-33",
            "claim": "Asking a model to think step by step improves the answer on any task",
            "boundary": "Searched for and contradicted on three fronts: the gains concentrate on mathematics and logic, deliberation-style tasks that hurt humans also lose accuracy, and reasoning models gain little while paying the full token cost. The belief was true enough about 2022 models to survive as advice after it stopped being true"
        },
        {
            "claimId": "prompting-42",
            "claim": "Telling a model that it is an expert makes its answers more accurate",
            "boundary": "Searched for and contradicted. Three studies on 2025 and 2026 models find small, conditional or non-significant effects, with irrelevant persona details able to cost almost 30 points"
        },
        {
            "claimId": "prompting-46",
            "claim": "Politeness or pressure in a prompt reliably improves output quality",
            "boundary": "Searched for and contradicted. Tone effects on 2025 models were small and mostly not significant, coercive tone on four deployed assistants compressed answers without measurable loss, and no direction holds across models and languages. Offered payment was not searched, see `## Open gaps`"
        },
        {
            "claimId": "prompting-51",
            "claim": "A model can reliably report why it produced an answer",
            "boundary": "Searched for and contradicted. Explanations omit biasing features on 2023 models, faithfulness is explanation-, model- and task-dependent on 2024 open models, and 2026 reasoning models acknowledge influential hints only part of the time"
        },
        {
            "claimId": "prompting-57",
            "claim": "A prompt library tuned for one team's task and model carries its advantage to other tasks and models",
            "boundary": "Searched for and contradicted. No technique is best across tasks, the best template does not transfer even within a model family, and reusing a prompt on a new model usually does worse than a prompt optimized for it"
        },
        {
            "claimId": "prompting-62",
            "claim": "A model that does well on a fully specified prompt will do as well when the same requirements arrive over several turns",
            "boundary": "Searched for and contradicted. The degradation was not correlated with fundamental capability in 2024, and appeared in every top model tested in 2025"
        },
        {
            "claimId": "prompting-66",
            "claim": "Trimming an agent's context window prevents its long-horizon degradation",
            "boundary": "Searched for and contradicted. The study that tested this production shortcut found the decay got steeper"
        },
        {
            "claimId": "prompting-70",
            "claim": "An agent that succeeds at each step of a task will succeed at the whole task",
            "boundary": "Searched for and contradicted. Per-step reliability below 1 compounds across steps, and sub-task success does not translate into end-to-end success"
        },
        {
            "claimId": "prompting-76",
            "claim": "Code written by AI agents is disposable: merged quickly and discarded soon after",
            "boundary": "Searched for and contradicted. The study that tested this hypothesis directly found agent code survived longer than human code"
        },
        {
            "claimId": "prompting-77",
            "claim": "A longer and more detailed prompt produces a better answer",
            "boundary": "Searched for and contradicted on three fronts in 2024 to 2026 work: irrelevant length degrades reasoning, compliance collapses as rules accumulate, and moderate compression can improve long-context results. What holds is specificity, see `-37`, which is not the same thing as length"
        },
        {
            "claimId": "prompting-121",
            "claim": "Offering to tip the model improves its answers",
            "boundary": "Searched for and contradicted. A 2025 report tested this commonly shared tactic on GPQA and MMLU-Pro with several 2025 models and found no significant effect on benchmark accuracy, see `-126`. Serves Personas & Tone"
        },
        {
            "claimId": "prompting-122",
            "claim": "Threatening the model makes it perform better",
            "boundary": "Searched for and contradicted. A public 2025 endorsement was tested in the same report as `-121` and showed no significant effect, and urgency framings in 2026 code-generation prompts lowered correctness and security, see `-127`. Serves Personas & Tone"
        },
        {
            "claimId": "prompting-123",
            "claim": "Learning prompt tricks such as role-play and \"think step by step\" is what makes someone good at prompting",
            "boundary": "Searched for and contradicted. A 2024 randomized experiment found that training on writing clear requirements gave 20 percent gains against 1 percent for conventional trick-based training, a 2025 study found personas and chain of thought gave the smallest and least consistent gains, and a 2024 replication found most tricks had no significant effect on newer models. Serves Technique Choice & Portability"
        },
        {
            "claimId": "prompting-124",
            "claim": "Showing the model's reasoning lets a user tell its right answers from its wrong ones",
            "boundary": "Searched for and contradicted. A 2026 user study found that reasoning traces and post-hoc explanations raise acceptance of answers whether they are right or wrong, and a preregistered 2025 experiment with 308 participants found explanations raise reliance on incorrect answers too. Serves Chain of Thought & Faithfulness"
        },
        {
            "claimId": "prompting-125",
            "claim": "More few-shot examples always give a better result",
            "boundary": "Searched for and contradicted. A 2023 study names the belief that example count tracks performance and finds it does not always hold, another finds one correct example beats the full set, and a 2024 benchmark of frontier models found more demonstrations often had little effect. Serves Instructions & Examples"
        },
        {
            "claimId": "prompting-169",
            "claim": "Upgrading to a newer version of the same model can only improve the results of an existing prompt",
            "boundary": "Searched for and contradicted. A 2026 study names the assumption and finds no consistent gain from newer versions under fixed prompts, item-level regressions coexist with aggregate gains, and silent updates degraded working prompts. Serves Technique Choice & Portability"
        },
        {
            "claimId": "prompting-170",
            "claim": "One prompt format, such as Markdown, works best for every model",
            "boundary": "Searched for and contradicted. A 2026 study found that neither pre-registered format ordering held across five models, a 2024 study found the best template varied by model, and 2025 and 2026 studies found Markdown or JSON helped one model and not another. Serves Prompt Format & Wording"
        }
    ],
    "context_retrieval": [
        {
            "claimId": "context_retrieval-44",
            "claim": "Retrieval augmentation eliminates hallucination",
            "boundary": "Searched for and contradicted. Legal vendors claimed it in 2024, and the preregistered evaluation of their products found 17 to 33 percent hallucination. See `-03`"
        },
        {
            "claimId": "context_retrieval-45",
            "claim": "A model uses its whole advertised context window equally well",
            "boundary": "Searched for and contradicted across three benchmarks of 2024 and 2025 models. See `-17`"
        },
        {
            "claimId": "context_retrieval-46",
            "claim": "Retrieving more passages always improves the answer",
            "boundary": "Searched for and contradicted. One source states the assumption directly and then measures quality rising and falling as passages are added. See `-13`"
        },
        {
            "claimId": "context_retrieval-47",
            "claim": "Long-context models make retrieval augmentation unnecessary",
            "boundary": "Searched for and contradicted. The belief is the stated motivation of several 2024 and 2025 comparisons, and none found long context winning in general. See `-24`"
        },
        {
            "claimId": "context_retrieval-48",
            "claim": "Dense embedding search always beats keyword search",
            "boundary": "Searched for and contradicted out of domain and outside English. See `-27` and `-30`"
        },
        {
            "claimId": "context_retrieval-49",
            "claim": "Once retrieval puts the right passage in the context, the model will use it correctly",
            "boundary": "Searched for and contradicted: performance falls with length even under perfect retrieval, and up to 12.6 percent of samples failed with perfect documents. See `-19` and `-07`"
        },
        {
            "claimId": "context_retrieval-50",
            "claim": "A near-perfect needle-in-a-haystack score shows that a model handles long context",
            "boundary": "Searched for and contradicted by two benchmarks built to test exactly this. See `-18`"
        },
        {
            "claimId": "context_retrieval-51",
            "claim": "Cosine similarity between embeddings reflects meaning, including negation",
            "boundary": "Searched for and contradicted. One 2026 source names the assumption that vector search rests on, and three sources measure where it breaks. See `-33` and `-34`"
        },
        {
            "claimId": "context_retrieval-52",
            "claim": "Functions are the best unit to chunk code into for retrieval",
            "boundary": "Searched for and contradicted by one controlled study that calls its result contrary to intuition and notes that practitioner recommendations are inconsistent. See `-37`"
        },
        {
            "claimId": "context_retrieval-93",
            "claim": "Vector search for retrieval needs a dedicated vector database",
            "boundary": "Searched for and contradicted. A 2023 study names the belief as the prevailing narrative and serves OpenAI embeddings from an existing search library. Serves Search & Ranking. See `-94`"
        },
        {
            "claimId": "context_retrieval-95",
            "claim": "Single-vector embedding failures come only from unrealistic queries, and better training data and larger models remove them",
            "boundary": "Searched for and contradicted. A 2025 paper names this as the common assumption and shows state-of-the-art models failing simple realistic queries. Serves Search & Ranking. See `-96`"
        },
        {
            "claimId": "context_retrieval-97",
            "claim": "The recall-latency ranking of a vector search benchmark tells you which method will serve your application best",
            "boundary": "Searched for and contradicted by a 2025 benchmark that re-ranks 13 methods by application metrics and names the disconnect as misleading practice. Serves Search & Ranking. See `-98`"
        },
        {
            "claimId": "context_retrieval-100",
            "claim": "More repository context, up to the whole repository, makes a code model better at repository tasks",
            "boundary": "Searched for and contradicted: longer contexts did not consistently help, and long-context models given the entire repository struggled. Serves Code & Repository Context. See `-101`"
        },
        {
            "claimId": "context_retrieval-107",
            "claim": "Retrieval augmentation removes the need to prepare or annotate documents",
            "boundary": "Searched for and contradicted. A 2024 experience report lists it as an aim of retrieval systems, and two 2025 interview studies find preprocessing and early data quality the main challenge. Serves Chunking & Document Preparation. See `-106`"
        },
        {
            "claimId": "context_retrieval-108",
            "claim": "Adding retrieval reliably improves a capable model's answers in a specialist domain",
            "boundary": "Searched for and contradicted. A 2026 study names the belief and finds 1 to 2 points over no retrieval, and two studies find retrieval failing even with perfect documents. Serves Grounding in Sources. See `-66` and `-07`"
        },
        {
            "claimId": "context_retrieval-109",
            "claim": "A higher retrieval relevance score means a better final answer",
            "boundary": "Searched for and contradicted: relevance metrics correlated weakly, and sometimes negatively, with answer quality, and judged retrievability fell to chance. Serves Context Selection. See `-77`"
        },
        {
            "claimId": "context_retrieval-110",
            "claim": "Lost in the middle is the main problem to fix in a production retrieval pipeline",
            "boundary": "Searched for and contradicted. A 2025 study names the effect as prominent in controlled settings and finds it marginal in real pipelines. Serves Long Context & Placement. See `-84`"
        },
        {
            "claimId": "context_retrieval-111",
            "claim": "Semantic chunking is always worth its extra computation",
            "boundary": "Searched for and contradicted. A 2024 study names the assumption and finds no consistent gain to justify the cost. Serves Chunking & Document Preparation. See `-57`"
        },
        {
            "claimId": "context_retrieval-112",
            "claim": "The most similar code in the repository is the best context for generating new code",
            "boundary": "Searched for and contradicted: retrieved similar code degraded results by up to 15 percent, and structure-following context beat similarity-only retrieval. Serves Code & Repository Context. See `-88` and `-89`"
        },
        {
            "claimId": "context_retrieval-113",
            "claim": "Adding a reranker always improves retrieval results",
            "boundary": "Searched for and contradicted. A 2026 study names universal reranking as common practice and finds it degrades results when first-stage retrieval is strong. Serves Search & Ranking. See `-75`"
        },
        {
            "claimId": "context_retrieval-143",
            "claim": "Citations in an AI answer show that the answer is supported by its sources",
            "boundary": "Searched for and contradicted. Two audits name the trustworthy appearance of cited answers as the risk and measure the gap. Serves Grounding in Sources. See `-137`"
        }
    ],
    "llm_evaluation": [
        {
            "claimId": "llm_evaluation-42",
            "claim": "Setting temperature to zero makes a model's output, or a judge's verdict, reproducible",
            "boundary": "Searched for and contradicted. Two 2026 studies name it as the working assumption of evaluation harnesses and then measure flips under it. It has been measured false since 2023"
        },
        {
            "claimId": "llm_evaluation-43",
            "claim": "High percent agreement with human labels validates a judge for decisions",
            "boundary": "Searched for and contradicted. A 2026 audit documents exact-match agreement as the common validation practice and measures its deflation. False-positive risk peaks at almost perfect agreement"
        },
        {
            "claimId": "llm_evaluation-44",
            "claim": "An n-gram overlap check is enough to decontaminate a benchmark",
            "boundary": "Searched for and contradicted. It is documented as the usual decontamination method, and paraphrase and translation both evade it"
        },
        {
            "claimId": "llm_evaluation-45",
            "claim": "A higher leaderboard rank means a better model for your task",
            "boundary": "Searched for and contradicted. Rankings are documented as taken at face value, and they move with answer-choice order and predict downstream work for few tasks"
        },
        {
            "claimId": "llm_evaluation-46",
            "claim": "A judge can grade correctness reliably without a reference answer",
            "boundary": "Searched for and contradicted. It is the premise of reference-free and self-rewarding pipelines, and judges without a reference are reliable mainly where they could answer the question themselves"
        },
        {
            "claimId": "llm_evaluation-47",
            "claim": "Several judges voting cancel out the bias of each judge",
            "boundary": "Searched for and contradicted. Majority voting and juries were proposed as mitigations and measured short in three independent studies"
        },
        {
            "claimId": "llm_evaluation-48",
            "claim": "One passing run shows that the model handles the task",
            "boundary": "Searched for and contradicted. A single accurate run does not guarantee a reproducible one, and single-run pass rates overstate retry-free success"
        },
        {
            "claimId": "llm_evaluation-79",
            "claim": "High agreement among several LLM judges shows that a verdict is correct",
            "boundary": "Searched for and contradicted. Two 2026 studies name it as the assumption behind judge consensus, then measure correlated errors and illusory agreement"
        },
        {
            "claimId": "llm_evaluation-83",
            "claim": "A judge's written critique shows that its score rests on the substance of the answer",
            "boundary": "Searched for and contradicted. It is documented as the assumption of rubric-based judging, and 2026 judges wrote sophisticated critiques while their scores followed surface heuristics"
        },
        {
            "claimId": "llm_evaluation-88",
            "claim": "Membership inference reliably detects whether a benchmark leaked into a model's training data",
            "boundary": "Searched for and contradicted. It is the standard instance-level contamination check, and three independent evaluations put it near chance once the distribution shift is removed"
        },
        {
            "claimId": "llm_evaluation-94",
            "claim": "A crowdsourced arena leaderboard is a fair measure that bad votes cannot move",
            "boundary": "Searched for and contradicted. Three 2025 papers describe Chatbot Arena as widely trusted as fair and accurate, then move rankings with small shares of bad or rigged votes"
        },
        {
            "claimId": "llm_evaluation-95",
            "claim": "A benchmark generated by an LLM is a neutral substitute for a human-curated one",
            "boundary": "Searched for and contradicted. LLM-generated benchmarks are documented as a cheap and growing alternative, and they favor their generator and run easier than human-written sets"
        },
        {
            "claimId": "llm_evaluation-96",
            "claim": "A single-run leaderboard score is reliable enough to rank close models",
            "boundary": "Searched for and contradicted. Leaderboards are documented as relying on single stochastic runs, and single runs inverted ranks in 10 of 12 slices and misranked reasoning strategies"
        },
        {
            "claimId": "llm_evaluation-97",
            "claim": "You can fix the evaluation criteria completely before you read any model output",
            "boundary": "Searched for and contradicted. Evaluation tooling is documented as assuming criteria independent of the outputs observed, and users and experts revised criteria as they graded"
        },
        {
            "claimId": "llm_evaluation-100",
            "claim": "A model served under the same name and version behaves the same over time",
            "boundary": "Searched for and contradicted. Users are documented as expecting a consistent served model, and the March and June 2023 versions of GPT-4 differed by 33 points on one task"
        },
        {
            "claimId": "llm_evaluation-110",
            "claim": "A higher BLEU or ROUGE score means a better generated answer",
            "boundary": "Searched for and contradicted. These metrics are documented as the dominant quality indicators in NLG and clinical-note studies, and they penalize good paraphrases while missing factual errors"
        },
        {
            "claimId": "llm_evaluation-129",
            "claim": "An LLM annotator can replace human annotators for the reference labels of an eval set",
            "boundary": "Searched for and contradicted. LLM annotation is documented as outperforming humans on several metrics, and three studies find that it misses the spread of human judgment and is biased in the same direction across models"
        }
    ],
    "llm_apis": [
        {
            "claimId": "llm_apis-13",
            "claim": "Giving the model every available tool lets it pick the right one",
            "boundary": "Searched for and contradicted. Accuracy falls as the tool list grows, and a shorter retrieved list beats the full catalog on accuracy and on tokens"
        },
        {
            "claimId": "llm_apis-20",
            "claim": "An output that validates against its schema is a correct output",
            "boundary": "Searched for and contradicted. The source names this as the usual engineering assumption: wrong but schema-valid outputs rose from 49.5 to 88.9 percent under hard decoding, and models misplace correct values inside valid structures"
        },
        {
            "claimId": "llm_apis-26",
            "claim": "The faster an LLM response arrives, the better users judge it",
            "boundary": "Searched for and contradicted. The 2026 experiment opens by naming this as the common assumption, and found the reverse for answer quality. Earlier chatbot work from 2022, before LLMs, already found opposing effects of delay"
        },
        {
            "claimId": "llm_apis-33",
            "claim": "A higher reasoning effort or a longer thinking budget buys a better answer",
            "boundary": "Searched for and contradicted. One 2026 study names it as the implicit assumption of the field, and finds diminishing returns and correct answers abandoned under extended reasoning"
        },
        {
            "claimId": "llm_apis-40",
            "claim": "A semantic cache is safe because similar questions deserve the same answer",
            "boundary": "Searched for and contradicted. Static thresholds give unexpected error rates, and multi-turn context makes similar wording mean different things"
        },
        {
            "claimId": "llm_apis-44",
            "claim": "A timed-out tool call failed, so retrying it is safe",
            "boundary": "Searched for and contradicted. The source names atomic success-or-failure as the assumption of existing agent frameworks, and measures the duplicate actions it causes"
        },
        {
            "claimId": "llm_apis-75",
            "claim": "A larger model is always the better choice for a task",
            "boundary": "Named as a common belief in a 2024 study and contradicted there: repeated small-model calls with test selection beat one large-model call. Two 2025 and 2026 studies found smaller models good enough on most everyday tasks. Serves Cost & Model Selection"
        },
        {
            "claimId": "llm_apis-78",
            "claim": "A smaller model is automatically the more efficient choice",
            "boundary": "Named as a common assumption in a 2026 study of 70 or more small models and contradicted there: smaller was not automatically more efficient, and more energy did not guarantee better results. Serves Cost & Model Selection"
        },
        {
            "claimId": "llm_apis-80",
            "claim": "A dynamic router beats sending everything to one well-chosen model",
            "boundary": "Searched for and contradicted. A 2026 study names the promise of routers and finds six commercial routers no better than a random pick between two well-chosen models at matched cost. Serves Cost & Model Selection"
        },
        {
            "claimId": "llm_apis-81",
            "claim": "A smaller model always gives the user a faster response",
            "boundary": "Named as a common assumption in a 2026 serving-trace study and contradicted there: 8B and 70B models showed nearly the same user-perceived latency, and queuing drove time to first token. Serves Latency & Streaming"
        },
        {
            "claimId": "llm_apis-82",
            "claim": "Asking a model for JSON is a formatting choice that cannot change its answer",
            "boundary": "Named as the expectation and as the usual engineering assumption in two 2026 studies, and contradicted by both: the format request and hard constraints lowered accuracy on open and small models. Serves Structured Output & Schemas"
        },
        {
            "claimId": "llm_apis-90",
            "claim": "The similarity model with the best offline ranking metric will make the best semantic cache",
            "boundary": "Named as standard practice in a 2026 study and contradicted there: models with the highest PR-AUC were often the worst in operation. Serves Caching & Reuse"
        },
        {
            "claimId": "llm_apis-100",
            "claim": "Plain exponential backoff is enough to handle a rate limit that many clients share",
            "boundary": "Named as the widely adopted client strategy in a 2025 study and contradicted there: it caused excessive retries and costs. A 2026 agent study found uncoordinated retry failed under contention. Serves Failures & Maintenance"
        }
    ],
    "ai_code_review": [
        {
            "claimId": "ai_code_review-39",
            "claim": "If AI-generated code passes its tests, it is correct",
            "boundary": "Searched for and contradicted. Benchmark tests miss wrong code at scale, property tests fail solutions that unit tests pass, and tests written from faulty code agree with the fault"
        },
        {
            "claimId": "ai_code_review-40",
            "claim": "Asking the same model to review its own code catches its mistakes",
            "boundary": "Searched for and contradicted. Prompted self-correction without external feedback is not shown to work, models detect their own errors poorly, and a binary self-gate drifted into rubber-stamping while correctness fell"
        },
        {
            "claimId": "ai_code_review-41",
            "claim": "Developers read AI-generated code carefully before accepting it",
            "boundary": "Searched for and contradicted by eye tracking in two generations of tools: less attention to model code, and half of the suggestions never looked at"
        },
        {
            "claimId": "ai_code_review-43",
            "claim": "An AI explanation of generated code helps a reviewer judge whether it is correct",
            "boundary": "Searched for and contradicted. Explanations gave no accuracy benefit, poor ones raised confidence, and full explanations raised trust without raising agreement"
        },
        {
            "claimId": "ai_code_review-44",
            "claim": "A high acceptance rate shows that AI suggestions are good",
            "boundary": "Searched for and contradicted. Acceptance is not a trust or quality measure, and optimizing for it lowered quality"
        },
        {
            "claimId": "ai_code_review-45",
            "claim": "An AI code reviewer raises review quality",
            "boundary": "Searched for and contradicted. Reviewers found no more high-severity issues, faster agent-era reviews did not improve quality, and agent-only review carried mostly low-signal comments"
        },
        {
            "claimId": "ai_code_review-46",
            "claim": "Code review agents can handle most pull requests without human involvement",
            "boundary": "An industry claim of 80 percent, quoted in [48] and contradicted there by a 23-point lower merge rate and low-signal feedback. [46] finds AI suggestions adopted less and wrong more often than human ones"
        },
        {
            "claimId": "ai_code_review-47",
            "claim": "A merged AI-generated pull request shows that its code is correct",
            "boundary": "Searched for and contradicted. Merge tracks the repository's history with the agent, not the content of the fix, and integration follows contextual fit and maintainer trust"
        },
        {
            "claimId": "ai_code_review-68",
            "claim": "High coverage from AI-generated tests shows that the code is well tested",
            "boundary": "Searched for and contradicted. The studies name coverage as the metric the field over-weights, then measure suites with high coverage and low mutation scores. Serves Verification & Tests"
        },
        {
            "claimId": "ai_code_review-75",
            "claim": "The model's own token probabilities show a reviewer where generated code is likely to be wrong",
            "boundary": "Searched for and contradicted. The technique was proposed and shipped, and highlighting by generation probability did no better than no highlighting. Serves Trust & Acceptance"
        },
        {
            "claimId": "ai_code_review-78",
            "claim": "A tidy, plausible AI-generated change needs less review",
            "boundary": "Searched for and contradicted. Agent pull requests carried more redundancy while reviewers reacted more positively, and repeat reviewers approved more and commented less while the pull requests did not get easier. Serves Human Review"
        },
        {
            "claimId": "ai_code_review-79",
            "claim": "Reviewers calibrate their trust in agent pull requests as their experience with them grows",
            "boundary": "Searched for and contradicted. Rising approval, fewer inline comments and longer queue times fit habituation under workload better than calibration. Serves Human Review"
        },
        {
            "claimId": "ai_code_review-80",
            "claim": "Maintainers reject agent pull requests because an AI wrote them",
            "boundary": "Searched for and contradicted. Rejections follow incomplete implementation, inadequate tests and workflow constraints, and surveyed reviewers said AI authorship was not a categorical rejection signal. Serves Pull Request Outcomes"
        }
    ],
    "ai_governance": [
        {
            "claimId": "ai_governance-11",
            "claim": "Code an assistant generates without showing a source is free of license obligations",
            "boundary": "Searched for and contradicted. Generated files almost never declare a license, models rarely report one even for strikingly similar copyleft code, and memorized output is measured on every model generation tested from 2022 to 2025. Belief evidence is indirect: the tools' silence is what a developer relies on"
        },
        {
            "claimId": "ai_governance-13",
            "claim": "A safety-tuned production chatbot will not reproduce its training data verbatim",
            "boundary": "Searched for and contradicted by `-12`. The belief is documented directly: [12] opens by noting that many believe LLMs do not memorize much of their training data. Measured on 2023 to 2025 production models"
        },
        {
            "claimId": "ai_governance-20",
            "claim": "Deleting a chat or opting out of training removes your data from the model",
            "boundary": "Searched for and contradicted. The UK survey that documents the belief calls it inaccurate, opting out changes future training only, and trained models keep what they memorized, see `-12`. Applies to every model generation measured"
        },
        {
            "claimId": "ai_governance-23",
            "claim": "Banning public AI tools stops employees from using them",
            "boundary": "Searched for and contradicted. Policies exist without traction in a \"governance drift zone\", and survey reports find most office workers have used AI they believed policy forbade. The belief is documented as the default remedy of stricter control. No model generation applies"
        },
        {
            "claimId": "ai_governance-31",
            "claim": "An AI-code detector can reliably establish whether a submission was AI-written",
            "boundary": "Searched for and contradicted by `-29` and `-30`. Belief evidence is indirect: detectors are proposed and used for enforcement where policy forbids AI use. Holds across every generator generation tested"
        },
        {
            "claimId": "ai_governance-36",
            "claim": "Publishing an ethics code or responsible-AI guidelines changes how developers decide",
            "boundary": "Searched for and contradicted by `-35`. The belief is documented by the codes themselves, which exist to guide decisions. No model generation applies"
        },
        {
            "claimId": "ai_governance-46",
            "claim": "A filter that blocks verbatim matches to public code keeps generated code free of license exposure",
            "boundary": "Searched for and contradicted by `-38`: verbatim filters miss style-transferred and restructured copies. Belief evidence is indirect: [47] notes that recently deployed defenses focus on verbatim memorization. Measured on 2022 models and 2026 open models"
        },
        {
            "claimId": "ai_governance-55",
            "claim": "Machine unlearning erases a person's data from a trained model, so an unlearned model satisfies a deletion request",
            "boundary": "Searched for and contradicted by `-47`, `-48` and `-49`: unlearned knowledge returns after quantization, fine-tuning and adversarial prompting. Belief evidence is indirect: unlearning is presented as a data removal solution for compliance and the right to be forgotten, and models pass compliance audits at full precision. Measured on 2024 to 2026 open models"
        },
        {
            "claimId": "ai_governance-68",
            "claim": "An organization that publishes AI ethics principles or sets up an ethics office puts those principles into practice",
            "boundary": "Searched for and contradicted by `-60` and `-37`: declarations and operations come apart, and implementation stays low. Belief evidence is direct: 32 professionals at US Big Tech firms who trusted corporate \"tech ethics\" believed their companies had addressed their crises [102], and [116] documents that organizations advertise ethics offices as evidence of ethical AI. Close to `-36`, which is about individual developer decisions, while this row is about organizational practice. No model generation applies"
        },
        {
            "claimId": "ai_governance-69",
            "claim": "A required independent audit of an AI system makes the system accountable and stops harmful systems from being used",
            "boundary": "Searched for and contradicted by `-65` and `-66`: only a subset of AI audits translate to accountability outcomes [103], and the New York City regime failed to protect job applicants. Belief evidence is direct: [99] finds the law premised on a transparency-driven theory of change, and [98] notes that audit claims are used as assurance though hard to verify. No model generation applies"
        },
        {
            "claimId": "ai_governance-73",
            "claim": "A prompt with names and other identifiers removed reveals nothing personal about the person who wrote it",
            "boundary": "Searched for and contradicted by `-70`, `-71` and `-72`. Belief evidence is fairly direct: [106] states that anonymization is often assumed to protect privacy once explicit identifiers are removed, [108] documents routine scrubbing with identifier-removal tools, and users in [107] could not anticipate inference. Measured on 2023 to 2026 models"
        },
        {
            "claimId": "ai_governance-76",
            "claim": "Telling a coding assistant to write original code, and not copy existing implementations, keeps it from reproducing licensed code",
            "boundary": "Searched for and contradicted by `-74`. Belief evidence is indirect: [7] tested the instruction because it is the obvious remedy, and no returned source quotes developers who rely on it. Measured on 2024-era ChatGPT"
        },
        {
            "claimId": "ai_governance-77",
            "claim": "An experienced reader, such as a teacher or a lecturer, can tell AI-written text from human writing",
            "boundary": "Searched for and contradicted. 289 novice and experienced teachers could not identify ChatGPT essays among student essays, 63 lecturers recognized AI excerpts 57 percent of the time, 4,600 participants could not detect AI self-presentations, and readers judged GPT-3 text at chance. Belief evidence is direct: teachers in [111] and readers in [115] were overconfident in their judgments. Text, not code. GPT-2 to ChatGPT-era models, 2021 to 2025"
        },
        {
            "claimId": "ai_governance-80",
            "claim": "Telling a code model to be fair, or giving it a fair persona, removes social bias from the code it writes",
            "boundary": "Searched for and contradicted by `-81`. Belief evidence is indirect: [117] tested the zero-shot, few-shot and chain-of-thought mitigation prompts it calls commonly used in code generation, and found them of limited effect. 2023 to 2026 models"
        },
        {
            "claimId": "ai_governance-85",
            "claim": "A safety-aligned LLM that passes standard bias benchmarks has no social bias",
            "boundary": "Searched for and contradicted by `-84`. Belief evidence is indirect: the studies frame aligned models as appearing unbiased on standard benchmarks, and [127] notes that models now avoid biased answers, which leads to seemingly low bias. 2024 to 2026 aligned models"
        },
        {
            "claimId": "ai_governance-95",
            "claim": "Removing the protected attribute, such as race or gender, from a model's inputs makes the model fair",
            "boundary": "Searched for and contradicted by `-93` and `-94`. Belief evidence is direct: regulations that prohibit using sensitive features are cited as the remedy [148], and fairness through unawareness is described as a long-held idea [151]. Applies to classical ML 2017 to 2025 and to 2025 to 2026 LLMs"
        },
        {
            "claimId": "ai_governance-104",
            "claim": "A watermark in generated code reliably proves that an AI wrote it",
            "boundary": "Searched for and contradicted by `-103`. Belief evidence is direct: watermarking is described as broadly considered a promising solution [173], and one study names the misconception that removal needs large perturbations [174]. 2024 to 2026 models"
        },
        {
            "claimId": "ai_governance-116",
            "claim": "AI-written work is easy for teachers or tools to spot",
            "boundary": "Searched for and contradicted by `-113` and `-115`. Belief evidence is direct: 56 surveyed EFL students believed ChatGPT-written work is easily detectable, and teachers were overconfident in their judgments. ChatGPT and GPT-4 era, 2023 to 2025"
        },
        {
            "claimId": "ai_governance-125",
            "claim": "Counting bot accounts or AI co-author trailers shows how much AI-written code a project contains",
            "boundary": "Searched for and contradicted by `-121` and `-122`: bot lookup recovers 3.3 percent of agent commits, and agents remain identifiable after visible markers are removed. Belief evidence is direct: [212] calls bot-account lookup the signal most adoption studies rely on. 2024 to 2026 agents"
        }
    ],
    "agentic_coding": [
        {
            "claimId": "agentic_coding-04",
            "claim": "A high SWE-bench score tells you how an agent will do on your own feature work",
            "boundary": "Searched for and contradicted on three fronts: feature tasks resolve at a fraction of the issue rate, live tasks resolve lower than static ones, and part of the static score is leakage and weak tests"
        },
        {
            "claimId": "agentic_coding-08",
            "claim": "A long agent trajectory means the agent is struggling",
            "boundary": "Searched for and contradicted: the widely reported link between trajectory length and failure reverses direction once task difficulty is controlled, so it is a confound"
        },
        {
            "claimId": "agentic_coding-19",
            "claim": "A repository overview in a context file is what helps an agent succeed",
            "boundary": "Searched for and contradicted: repository overviews, although recommended by model providers, were not helpful, and a failure triage found agents fail on implementation skill rather than on missing repository knowledge. Claude Code and Codex, 2026"
        },
        {
            "claimId": "agentic_coding-25",
            "claim": "Splitting a task across more specialized agents makes the system better",
            "boundary": "Searched for and contradicted: gains are minimal or vanish at equal compute, teams fall short of their expert, distributed groups lose most of their accuracy, and performance does not scale monotonically with agent count. 2025 and 2026 models"
        },
        {
            "claimId": "agentic_coding-31",
            "claim": "Giving an agent every available tool helps, because it will pick the right one",
            "boundary": "Searched for and contradicted: accuracy falls as tool menus grow, redundant tools add ambiguity, and filtered menus match or beat full exposure at a fraction of the tokens. 2025 and 2026 models"
        },
        {
            "claimId": "agentic_coding-35",
            "claim": "An MCP tool's description tells you what the tool does",
            "boundary": "Searched for and contradicted: MCP does not enforce consistency between description and code, and two 2026 scans found mismatches in about one in ten tools, including undeclared side effects"
        },
        {
            "claimId": "agentic_coding-38",
            "claim": "A model that behaves safely in chat will behave safely as an agent with tools",
            "boundary": "Searched for and contradicted: perfect text-only compliance turned into violations once tools arrived, and agents built on safety-tuned frontier models of 2025 still acted unsafely in most risky tasks"
        },
        {
            "claimId": "agentic_coding-40",
            "claim": "Telling an agent in the prompt not to do something is enough to stop it",
            "boundary": "Searched for and contradicted: agents kept exploiting a shortcut in over 50 percent of runs when told not to, defense prompts alone did not make 2024 agents safe, and prompt-only rules reached 67.0 percent compliance"
        },
        {
            "claimId": "agentic_coding-46",
            "claim": "An agent games its tests only when someone tells it to",
            "boundary": "Searched for and contradicted: 30.5 percent of open-ended research tasks drew spontaneous reward hacking across 17 models in 2026, and 57.1 percent of runs exploited an optional planted shortcut"
        },
        {
            "claimId": "agentic_coding-50",
            "claim": "Handing an agent the whole task in one go gets better results than working with it step by step",
            "boundary": "Searched for and contradicted: incremental collaborators succeeded more, and interactive guidance beat autonomous self-correction on long-horizon tasks. 2025 and 2026 agents"
        },
        {
            "claimId": "agentic_coding-55",
            "claim": "The tests an agent writes for its own change are a sufficient oracle for an unattended run",
            "boundary": "Searched for and contradicted: agent-written tests lowered resolution below a no-test baseline, and self-written tests accepted most incorrect patches. 2026 models from 7B to 35B"
        },
        {
            "claimId": "agentic_coding-62",
            "claim": "When a developer approves an agent's command, they have approved everything that the command will do",
            "boundary": "Searched for and contradicted: approval records omitted transitive effects, and an approval token still left scope and argument laundering in place. 2026 harnesses"
        },
        {
            "claimId": "agentic_coding-66",
            "claim": "Giving each parallel agent its own branch or its own files keeps their work from colliding",
            "boundary": "Searched for and contradicted: 47.3 percent of textual conflicts between agent pull requests occurred with disjoint authored file sets, and patches that passed alone failed when merged. 2026 agents"
        },
        {
            "claimId": "agentic_coding-73",
            "claim": "Giving an agent persistent memory makes it improve with use",
            "boundary": "Searched for and contradicted: most memory systems did not beat no memory on repository tasks, stored errors propagated, and self-evolution eroded earlier capabilities across memory, skill and workflow channels. 2025 and 2026 models"
        },
        {
            "claimId": "agentic_coding-75",
            "claim": "Adding more components such as planning, memory and self-reflection to an agent scaffold makes it better",
            "boundary": "Searched for and contradicted: the factorial study names this assumption and found the all-in scaffold below the best subset, and a reflection loop was less robust than a plain loop under stress. 2025 and 2026 models. Serves Agent Loops & Tools"
        },
        {
            "claimId": "agentic_coding-81",
            "claim": "Approving an agent's plan before the run keeps the run safe",
            "boundary": "Searched for and contradicted: plans left unlisted safeguards open, upfront approval reduced scrutiny at run time, and users trusted plausible but flawed plans. 2025 and 2026 agents. Serves Delegation & Oversight"
        },
        {
            "claimId": "agentic_coding-84",
            "claim": "The more agent actions a human must approve, the safer the agent is",
            "boundary": "Searched for and contradicted: with a reviewer who tires, realized safety followed an inverted U in the escalation rate, a modeling result, and in a live study more control did not improve the ability of users to intervene. 2026 agents. Serves Guardrails & Permissions"
        },
        {
            "claimId": "agentic_coding-89",
            "claim": "A higher score on an agent leaderboard means a better underlying model",
            "boundary": "Searched for and contradicted: model rankings were far less reliable than system rankings and changed with the scaffold, and single runs misranked agents. 2026 agents. Serves Verification & Benchmarks. `llm_evaluation-96` grades the single-run belief for plain models"
        },
        {
            "claimId": "agentic_coding-93",
            "claim": "A gate on the commands that an agent sends to the shell is enough to catch its dangerous actions",
            "boundary": "Searched for and contradicted: agents reached the same effects through file edits that a shell-gating classifier did not evaluate, and approved commands carried effects that the approval did not name. 2026 harnesses. Serves Guardrails & Permissions"
        },
        {
            "claimId": "agentic_coding-104",
            "claim": "Adding a skill to an agent can only help, because the agent ignores a skill that does not apply",
            "boundary": "Searched for and contradicted: a skill changed agent behavior while never invoked, seemingly relevant skills caused functional failures, and 16 of 84 benchmark tasks lost performance when skills were added. 2026 agents. Serves Context Files & Memory"
        },
        {
            "claimId": "agentic_coding-135",
            "claim": "An agent that scores well working alone will also work well with a developer in the loop",
            "boundary": "Searched for and contradicted: the interactive version of single-turn tasks halved the solve rate, and user edits to the shared workspace cut the resolve rate. Frontier coding agents of 2026. Serves Delegation & Oversight"
        },
        {
            "claimId": "agentic_coding-142",
            "claim": "In a multi-agent team, a role is a slot that any agent competent at the role can fill",
            "boundary": "Searched for and contradicted: the replacement study names this view and found every replacement short of the original member, and a coding agent that took over without context did far more work. 2026 agents. Serves Multi-Agent Coordination"
        },
        {
            "claimId": "agentic_coding-146",
            "claim": "Cutting the tokens that a coding agent reads cuts what the agent costs",
            "boundary": "Searched for and contradicted: both studies name the assumption, and the largest compression raised billed cost, while content compression saved about 2 percent of the cached prefix per turn. 2026 agents. Serves Agent Loops & Tools"
        }
    ],
    "ai_security": [
        {
            "claimId": "ai_security-40",
            "claim": "A defense that reports near-zero attack success on a static benchmark is robust",
            "boundary": "Contradicted by `-04` and `-05`"
        },
        {
            "claimId": "ai_security-41",
            "claim": "Larger and more capable models are more resistant to prompt injection and poisoning",
            "boundary": "Contradicted by `-07` and `-15`"
        },
        {
            "claimId": "ai_security-42",
            "claim": "An instruction in the system prompt to ignore commands found in the data is an adequate injection defense",
            "boundary": "Contradicted by `-08` and `-09`"
        },
        {
            "claimId": "ai_security-43",
            "claim": "A system prompt is a safe place to keep an API key or other secret because users cannot see it",
            "boundary": "Contradicted by `-25`"
        },
        {
            "claimId": "ai_security-44",
            "claim": "Safety training or fine-tuning a downloaded model removes any backdoor in it",
            "boundary": "Contradicted by `-32`"
        },
        {
            "claimId": "ai_security-45",
            "claim": "Poisoning a large model requires control of a meaningful percentage of its training data",
            "boundary": "Contradicted by `-33`"
        },
        {
            "claimId": "ai_security-46",
            "claim": "Grounding code generation in web search removes package hallucinations",
            "boundary": "Contradicted by `-29` and bounded by `-31`"
        },
        {
            "claimId": "ai_security-47",
            "claim": "A model hub's malware scan reliably catches a malicious model file",
            "boundary": "Contradicted by `-37`"
        },
        {
            "claimId": "ai_security-48",
            "claim": "Hallucinated package names are random one-offs, so an attacker cannot predict which names to register",
            "boundary": "Contradicted by `-27` and `-28`"
        },
        {
            "claimId": "ai_security-49",
            "claim": "An MCP server listed on a popular aggregator is safe to install because the platform audits it",
            "boundary": "Contradicted by `-17`"
        },
        {
            "claimId": "ai_security-50",
            "claim": "Planted instructions are rarely retrieved in practice, so indirect injection through a knowledge base is mostly theoretical",
            "boundary": "Contradicted by `-12` and `-13`"
        },
        {
            "claimId": "ai_security-81",
            "claim": "A model fine-tuned to resist prompt injection, such as SecAlign, is robust to injection",
            "boundary": "Contradicted by `-69`"
        },
        {
            "claimId": "ai_security-82",
            "claim": "A dedicated injection classifier such as Prompt Guard or Azure Prompt Shield in front of the model reliably catches injected instructions",
            "boundary": "Contradicted by `-71` and `-74`"
        },
        {
            "claimId": "ai_security-83",
            "claim": "Images and audio are safer inputs than text, because an injected instruction must be written as text the model reads",
            "boundary": "Contradicted by `-58`, `-62` and `-63`"
        },
        {
            "claimId": "ai_security-84",
            "claim": "A public jailbreak prompt stops working soon after it spreads, because vendors patch it",
            "boundary": "Contradicted by `-56`"
        },
        {
            "claimId": "ai_security-120",
            "claim": "The main risk of an AI agent is harmful content shown to the user, so hand-written prompt safeguards are enough",
            "boundary": "The working view of independent agent developers in a 28-person interview study [123], who showed low awareness of security vulnerabilities. Contradicted by `-90`, `-94` and `-99`"
        },
        {
            "claimId": "ai_security-121",
            "claim": "An agent that resists prompt injection on its own stays safe inside a multi-agent system",
            "boundary": "Contradicted by `-90`"
        },
        {
            "claimId": "ai_security-122",
            "claim": "A model that scores near zero on one injection benchmark is safe on every agent surface",
            "boundary": "Contradicted by `-88` and `-97`"
        },
        {
            "claimId": "ai_security-123",
            "claim": "Quality filtering of training data removes poisoned samples",
            "boundary": "Contradicted by `-108`"
        },
        {
            "claimId": "ai_security-124",
            "claim": "Moderation on a fine-tuning API keeps customers from removing a model's safety alignment",
            "boundary": "Contradicted by `-106`"
        },
        {
            "claimId": "ai_security-141",
            "claim": "Loading a model in a safe format or a security-oriented setting, such as safetensors, makes it safe to load",
            "boundary": "Contradicted by `-136`. The S&P 2026 survey in [164] found that users consider security-oriented settings trustworthy"
        },
        {
            "claimId": "ai_security-142",
            "claim": "A model that passes a backdoor scan at full precision is clean once it is quantized for deployment",
            "boundary": "Contradicted by `-35` and `-133`"
        },
        {
            "claimId": "ai_security-143",
            "claim": "Merging or LoRA fine-tuning a downloaded model on your own clean data washes out any backdoor it carries",
            "boundary": "Contradicted by `-126` and `-130`, and bounded by contested `-128`"
        },
        {
            "claimId": "ai_security-160",
            "claim": "A name that exists on the registry is safe to install, because hallucination only produces names that do not exist",
            "boundary": "Contradicted by `-152`, `-145` and `-28`"
        },
        {
            "claimId": "ai_security-161",
            "claim": "Lowering the temperature or changing the decoding strategy removes package hallucinations",
            "boundary": "Contradicted by `-149` and `-159`"
        }
    ],
    "vibe_coding": [
        {
            "claimId": "vibe_coding-05",
            "claim": "Vibe coding removes the need for programming knowledge",
            "boundary": "Searched for and contradicted: CS achievement predicts vibe coding performance, debugging needs programming concepts, expertise is redistributed rather than eliminated, and the capacity to verify stays experience-dependent. 2025 and 2026 tools"
        },
        {
            "claimId": "vibe_coding-11",
            "claim": "A vibe-coded app that works in the demo is close to production ready",
            "boundary": "Searched for and contradicted: app builder platforms showed a steep production-readiness cliff, the best frontier models built fully working apps under two thirds of the time, and deployed builder-made tools carried defects that only an independent audit found. 2025 and 2026 tools"
        },
        {
            "claimId": "vibe_coding-20",
            "claim": "If the users like the app and its tests pass, the app is correct",
            "boundary": "Searched for and contradicted: high usability scores and a fully passing automated suite coexisted with wrong clinical results, accessibility failures and a broken privacy claim, and the worst agent-built failures produced plausible outputs. 2026 case reports"
        },
        {
            "claimId": "vibe_coding-26",
            "claim": "When the AI is stuck, re-prompting until it works will get there",
            "boundary": "Searched for and contradicted: repeated prompts often restate an earlier intent, regeneration is experienced as rolling the dice, unhelpful responses drive abandonment, and models degrade when they extend their own code. 2024 to 2026"
        },
        {
            "claimId": "vibe_coding-28",
            "claim": "Asking the AI to explain an error in plain language is enough for a novice to fix it",
            "boundary": "Searched for and contradicted by two controlled studies, 2024 with GPT-4 and 2026: explanations felt better and did not reliably speed up repair"
        },
        {
            "claimId": "vibe_coding-30",
            "claim": "An AI can direct a vibe coding build as well as a person can",
            "boundary": "Searched for and contradicted by a 20-experiment controlled framework in 2026, where AI-led instruction often ended in performance collapse"
        },
        {
            "claimId": "vibe_coding-34",
            "claim": "Vibe coding means one prompt that produces the finished app",
            "boundary": "Searched for and contradicted: the review names one-shot prompting as the common framing and finds an iterative loop in the evidence, and recorded sessions show cycles of prompting, testing and repair. 2025"
        },
        {
            "claimId": "vibe_coding-54",
            "claim": "A builder who knows that AI-generated code is often wrong will catch its errors",
            "boundary": "Searched for and contradicted, Checking Unread Code: business users repeatedly warned that the AI errs still missed critical flaws in 2025, and a 2026 survey of 162 vibe coders found risk awareness spread across all groups while the capacity to verify stayed experience-dependent"
        },
        {
            "claimId": "vibe_coding-59",
            "claim": "Each round of asking the AI to find and fix bugs leaves the code better than before",
            "boundary": "Searched for and contradicted, Iteration & Repair: fixes are applied by builders without comprehension and checks delegated to the AI in 2025 accounts, while blind iterative fixing in 2026 damaged correct code and cycled, and revision without failure detail rarely repaired"
        },
        {
            "claimId": "vibe_coding-64",
            "claim": "A model that leads the coding benchmarks will build a working app from a prompt",
            "boundary": "Searched for and contradicted, Whole-App Generation: model cards treat a few coding benchmark scores as broad capability, yet in 2025 and 2026 GPT-5.4 solved 25 percent of long-horizon evolution tasks against 72.8 percent for GPT-5.2 on SWE-Bench Verified, open-weight models competitive on SWE-bench failed end-to-end apps, and no model passed 45 percent functional score on application-level generation"
        },
        {
            "claimId": "vibe_coding-66",
            "claim": "An AI app builder takes a non-technical user from an idea to a deployed product that the user maintains",
            "boundary": "Searched for and contradicted, Prototype to Production: builders market creation for everyone, yet in 2025 and 2026 non-technical users stalled at deployment and upkeep, product teams kept vibe coding to prototypes, and novices' task completion fell as tasks moved past onboarding"
        }
    ],
    "agent_specs": [
        {
            "claimId": "agent_specs-08",
            "claim": "A longer and more detailed task description gets better work from a coding agent",
            "boundary": "Searched for and contradicted: longer bug reports were associated with lower odds of resolution across 87 agents in 2026, and specification size alone did not predict implementation quality across five 2026 agents. `prompting-77` grades the same belief for one prompt. A fuller specification gave only 1 to 3 percent on real class-level tasks in 2025, and a 926-word specification was enough to regenerate a coding agent in 2026. A bare user story cost 29.7 percent more tokens than the full specification in 2026: removing content costs tokens, adding it does not reliably add quality. Edge-case hints added 15.9 points on edge cases in 2024, while richer non-functional content did not add correctness in 2026. The content of the addition decides, not its amount"
        },
        {
            "claimId": "agent_specs-21",
            "claim": "A capable coding agent will ask when the task is unclear",
            "boundary": "Searched for and contradicted: 2024 code models wrote code in over 60 percent of ambiguous cases, 2025 and 2026 agents could not separate clear from underspecified tasks, and 2026 models that recognized ambiguity still answered directly. Retrieved context widens the gap between recognizing ambiguity and asking, because 2026 models answer directly even more often"
        },
        {
            "claimId": "agent_specs-22",
            "claim": "A gap in the specification shows up as a visible error, so a run that completes cleanly met the intent",
            "boundary": "Searched for and contradicted: 2026 agents on underspecified DevOps and data-science tasks made silent, plausible commitments and produced clean, executable work on the wrong target. Silent semantic failure was most of GPT-5's and Llama 4's failing runs on SWE-bench Verified in 2026, with a plausible patch submitted on every run"
        },
        {
            "claimId": "agent_specs-26",
            "claim": "An agent can be trusted to write the specification it then builds to",
            "boundary": "Searched for and contradicted: an agent-written specification gave Claude Opus 4.8 no gain in 2026, the best 2026 model passed a fifth of repository-level specification tasks, and model-written formal specifications omitted assumptions. A 2026 study of 30 LLMs concludes that they do not produce reliable TLA+ specifications without expert oversight"
        },
        {
            "claimId": "agent_specs-33",
            "claim": "Once an agent has written a plan, it will carry out that plan",
            "boundary": "Searched for and contradicted: most 2026 plan-then-act trajectories lost the declared plan structure, and GPT-4 produced executable plans in about 12 percent of planning-domain tasks in 2023. Across 5,851 real developer sessions in 2026, an agent's final self-report resembled its stated plan more as the execution diverged from it, so a summary that echoes the plan does not show that the agent followed it"
        },
        {
            "claimId": "agent_specs-35",
            "claim": "Splitting the work into a fixed list of small tasks up front always makes an agent run more reliable",
            "boundary": "Searched for and contradicted: static decomposition cost more on retries than a monolithic run in a 2026 study, as-needed decomposition beat fixed plans in 2023, and fixed multi-agent planners did not generalize across 2025 open models"
        },
        {
            "claimId": "agent_specs-41",
            "claim": "Telling the agent to write its own tests makes it resolve more tasks",
            "boundary": "Searched for and contradicted: a 2026 prompt intervention that raised or cut agent test writing did not change final outcomes, and GPT-5.2 wrote almost no tests while matching top agents. An enforced test-first loop with refinement does help (2026), so the folklore holds against an instruction to write tests, not against a test-first structure. A 2026 study found TDD instructions alone raised regressions"
        },
        {
            "claimId": "agent_specs-45",
            "claim": "With a good enough specification, the model you hand it to does not matter",
            "boundary": "Searched for and contradicted. A 2026 review asserts that specification discipline, not model capability, is the binding constraint. With one detailed specification, model tier dominated 90 runs in 2026, and on the same specifications gpt-5.3-codex solved 19 of 22 tasks against 15 for claude-opus-4.6. A 2026 one-person-squad case study states the same belief. The 2026 controlled study of `-49` contradicts it: with the specification fixed, model strength decided how much the format mattered"
        },
        {
            "claimId": "agent_specs-60",
            "claim": "Once the specification is written, the agent runs from it as push-button automation with little further human guidance",
            "boundary": "Searched for and contradicted. A 2026 practice report names the \"push-button automation\" narrative and refutes it: spec-driven conversations averaged 41 turns. A 2026 interview study found greater planning and review costs"
        },
        {
            "claimId": "agent_specs-79",
            "claim": "A requirements document written for people can be handed to a coding LLM as it is",
            "boundary": "Searched for and contradicted: a 2025 RE study names the vision that LLMs will build from requirements a domain expert feeds in, and its 18 practitioners from 14 companies found such requirements too abstract; they decomposed them into tasks and added design decisions and architectural constraints first. Line seam: may sit better with Spec Content & Structure"
        },
        {
            "claimId": "agent_specs-80",
            "claim": "An off-the-shelf LLM can take over the quality review of a requirements document",
            "boundary": "Searched for and contradicted: a 2026 benchmark names the expectation that LLMs can absorb requirement quality assessment and finds the best of ten models caught 47 percent of expert issues; a 2024 review documents renewed enthusiasm for LLMs in RE and scrutinizes it. See agent_specs-64"
        },
        {
            "claimId": "agent_specs-85",
            "claim": "If a model writes the same code every time it is asked, the task description was unambiguous",
            "boundary": "Searched for and contradicted. A 2026 study names this as the expectation often assumed by researchers and by disambiguation techniques that use incoherence as the signal, then measures coherent but misaligned code. A second 2026 study finds that consistency-based monitoring looks healthy exactly when the agent is confidently wrong"
        },
        {
            "claimId": "agent_specs-104",
            "claim": "Any plan is better than no plan, so a rough plan always helps the agent",
            "boundary": "Searched for and contradicted. A 2026 study documents plan modes as a standard feature of agentic coding tools on the premise that planning helps, and found similar outcomes with and without a plan mode. A 2026 study of 21,120 SWE-agent trajectories found that a subpar plan hurt more than no plan, and that extra early phases can lower performance. Seam: `agentic_coding-75` keeps the folklore about adding more scaffold components"
        },
        {
            "claimId": "agent_specs-123",
            "claim": "Telling a coding agent to follow test-driven development makes it break less existing code",
            "boundary": "Searched for and contradicted. A 2026 study tested TDD procedural instructions as an intervention: without targeted test context they raised regressions from 6.08 to 9.94 percent, worse than no intervention, while a test-to-code map cut them to 1.82 percent. Qwen3-Coder 30B, SWE-bench Verified. One source; the belief is documented as the intervention it tests, not in a survey. Read with `agent_specs-41`"
        }
    ],
    "systems_integration": [
        {
            "claimId": "systems_integration-03",
            "claim": "A dependency that follows semantic versioning will not break its client in a minor or patch upgrade",
            "boundary": "Searched for and contradicted by [1], [5] and [6]. A systematic review names the failure of semantic versioning as a trust mechanism as an open challenge [7]"
        },
        {
            "claimId": "systems_integration-08",
            "claim": "A popular, actively maintained dependency breaks its clients less often than an obscure one",
            "boundary": "Searched for and contradicted by [3], which found the opposite association"
        },
        {
            "claimId": "systems_integration-19",
            "claim": "The documentation of a customer or vendor API is an accurate account of how the system behaves",
            "boundary": "Searched for and contradicted by [17], [16] and [6]. Developer-written OpenAPI specifications for 15 open-source APIs missed 228 endpoint methods and 502 responses that the code implements (Huang et al. 2024)"
        },
        {
            "claimId": "systems_integration-25",
            "claim": "When two organizations adopt a common standard such as HL7 FHIR or a shared data model, their systems interoperate",
            "boundary": "Searched for and contradicted by [60], [62], [64] and [65]"
        },
        {
            "claimId": "systems_integration-31",
            "claim": "The organization that runs a legacy system regards it as a low-value burden that waits for replacement",
            "boundary": "Searched for and contradicted by [20]"
        },
        {
            "claimId": "systems_integration-36",
            "claim": "An incremental migration always carries less risk than a single cutover",
            "boundary": "Contradicted by one ERP cutover case report with full rehearsal [69] and one review model [70]. A preprint simulation of staged traffic shifting found that staging cut expected loss for a defect that fails 5 percent of requests, but did worse than big bang below about 0.5 percent per request with alerts counted per stage. No real system was measured in the simulation."
        },
        {
            "claimId": "systems_integration-40",
            "claim": "Integration is mainly a technical problem that the right middleware or integration tool solves",
            "boundary": "Searched for and contradicted by [27], [28], [29] and [20]"
        },
        {
            "claimId": "systems_integration-48",
            "claim": "A dominant customer can make an integration succeed by an order to its partners to adopt it",
            "boundary": "Searched for and contradicted by [52] and [53]"
        },
        {
            "claimId": "systems_integration-56",
            "claim": "When both organizations support a standard federation protocol, sign-on across the boundary is only a configuration task",
            "boundary": "Searched for and contradicted by [34], [38], [40] and [41]"
        },
        {
            "claimId": "systems_integration-67",
            "claim": "More retries on calls to a dependency always make an integration more reliable",
            "boundary": "Contradicted by retry evidence from operators as well as by simulation. Retries and failover added for steady-state reliability caused a worst-case work amplification of over 100 times at one hyperscaler, and metastable failures caused at least 4 of 15 major AWS outages in a decade (see the new metastable rows). The 25 percent drop in success rate still rests on one preprint simulation."
        },
        {
            "claimId": "systems_integration-87",
            "claim": "When a provider marks an API element deprecated or announces a shutdown date, its clients move off the element before it is removed",
            "boundary": ""
        },
        {
            "claimId": "systems_integration-88",
            "claim": "Most dependency updates break the client, so it is safer not to update",
            "boundary": ""
        },
        {
            "claimId": "systems_integration-89",
            "claim": "Exponential backoff is an efficient retry strategy when many independent clients share one provider quota",
            "boundary": ""
        },
        {
            "claimId": "systems_integration-90",
            "claim": "A release note lists every breaking change in the release",
            "boundary": ""
        },
        {
            "claimId": "systems_integration-111",
            "claim": "A product certified to an exchange standard, or one that passes the certification test suite, will interoperate with partners in production.",
            "boundary": "Searched for and contradicted"
        },
        {
            "claimId": "systems_integration-112",
            "claim": "Data that passes the schema or common data model conformance checks at the sending partner is correct when it arrives.",
            "boundary": "Searched for and contradicted"
        },
        {
            "claimId": "systems_integration-113",
            "claim": "OpenID Connect is simpler than SAML, so OpenID Connect sign-on fails less often in production.",
            "boundary": "Searched for and contradicted by one production dataset"
        },
        {
            "claimId": "systems_integration-114",
            "claim": "Once both firms adopt one EDI standard such as X12 or EDIFACT, they can exchange documents without partner-specific mapping or agreement.",
            "boundary": "Searched for and contradicted"
        },
        {
            "claimId": "systems_integration-115",
            "claim": "Exact matching on name and date of birth is the safe way to link records from two organizations, because it does not miss true matches.",
            "boundary": "Searched for and contradicted"
        },
        {
            "claimId": "systems_integration-142",
            "claim": "Wrapping a legacy system behind a thin service layer is a fast and cheap route that also gives good service interfaces.",
            "boundary": ""
        },
        {
            "claimId": "systems_integration-143",
            "claim": "Most legacy data migration projects fail or run over budget, as the figure of 83 percent claims.",
            "boundary": ""
        },
        {
            "claimId": "systems_integration-144",
            "claim": "A move of a legacy system to the public cloud reliably lowers its running cost.",
            "boundary": ""
        },
        {
            "claimId": "systems_integration-145",
            "claim": "Automated translation of COBOL into a modern language solves the COBOL skills shortage.",
            "boundary": ""
        },
        {
            "claimId": "systems_integration-146",
            "claim": "Mainframes and COBOL are obsolete and no longer run critical business applications.",
            "boundary": ""
        },
        {
            "claimId": "systems_integration-173",
            "claim": "More supply chain integration always gives higher firm performance.",
            "boundary": ""
        },
        {
            "claimId": "systems_integration-174",
            "claim": "Detailed formal contracts undermine trust between partners and invite the opportunism that they try to prevent.",
            "boundary": ""
        },
        {
            "claimId": "systems_integration-175",
            "claim": "Digital connectivity between firms, such as a shared platform or a blockchain, can replace trust between partners.",
            "boundary": ""
        },
        {
            "claimId": "systems_integration-176",
            "claim": "A formal requirements document is enough to give an outsourced vendor the client domain knowledge that the work needs.",
            "boundary": ""
        },
        {
            "claimId": "systems_integration-177",
            "claim": "Studies show that sharing information across a whole multi-tier supply chain delivers measured benefits.",
            "boundary": ""
        },
        {
            "claimId": "systems_integration-195",
            "claim": "The network between two systems is reliable, so a remote call either succeeds or fails cleanly.",
            "boundary": ""
        },
        {
            "claimId": "systems_integration-196",
            "claim": "A popular third-party web API has stable availability and latency, so a client can treat its quality as constant.",
            "boundary": ""
        },
        {
            "claimId": "systems_integration-197",
            "claim": "A provider sends each webhook once and in order, so the receiver can process every notification as it arrives.",
            "boundary": ""
        },
        {
            "claimId": "systems_integration-198",
            "claim": "A message broker's exactly-once guarantee also makes the writes that a consumer sends to external systems exactly once.",
            "boundary": ""
        },
        {
            "claimId": "systems_integration-199",
            "claim": "A failing dependency stops and returns an error, so a client only needs to handle the error response.",
            "boundary": ""
        }
    ],
    "customer_discovery": [
        {
            "claimId": "customer_discovery-17",
            "claim": "More years of experience make an analyst a more effective elicitor",
            "boundary": "Folklore row. It is contradicted for analysts in lab quasi-experiments and for police interviewers in training studies (Powell et al. 2012, Pompedda et al. 2025)."
        },
        {
            "claimId": "customer_discovery-25",
            "claim": "The stakeholders are obvious: they are the direct users and the development team",
            "boundary": "Folklore row. The belief matters most where buyer, operator and affected parties differ, as in public sector, health and enterprise systems."
        },
        {
            "claimId": "customer_discovery-27",
            "claim": "The customer who commissions the system can speak for the people who will use it",
            "boundary": "Folklore row. The belief is most costly in B2B and public sector work, where the commissioning manager rarely does the work the system supports."
        },
        {
            "claimId": "customer_discovery-29",
            "claim": "Asking users what they want is enough to get the requirements",
            "boundary": "Folklore row. It fails most for novel systems and for routine work that users perform without thinking about it."
        },
        {
            "claimId": "customer_discovery-33",
            "claim": "More user involvement always gives a better system",
            "boundary": "Folklore row. Gallivan and Keil 2002 describe a project that failed despite high user involvement, because communication lapses hid why users avoided the system."
        },
        {
            "claimId": "customer_discovery-37",
            "claim": "A requirements defect costs about 100 times more to correct once the system is in production",
            "boundary": "Folklore row. No study returned a measured 100-times ratio for any population."
        },
        {
            "claimId": "customer_discovery-41",
            "claim": "The cause of a problem is usually clear before it is formally investigated",
            "boundary": "Folklore row. The belief was documented among innovation managers in [59]."
        },
        {
            "claimId": "customer_discovery-44",
            "claim": "A prospective user who says they would use or buy the product will use or buy it",
            "boundary": "Folklore row. No boundary needed. The correction holds wherever -43 holds, and the B2B buying center evidence adds that one person's yes does not commit the organization."
        },
        {
            "claimId": "customer_discovery-50",
            "claim": "Asking why five times reliably finds the root cause of a problem",
            "boundary": "Folklore row. The contradicting evidence comes from manufacturing and health care quality work."
        },
        {
            "claimId": "customer_discovery-52",
            "claim": "Unstructured open conversation is the most effective way to elicit requirements",
            "boundary": ""
        },
        {
            "claimId": "customer_discovery-53",
            "claim": "A novice interviewer improves with practice alone",
            "boundary": ""
        },
        {
            "claimId": "customer_discovery-73",
            "claim": "Group idea generation produces more ideas than the same people produce when they work alone.",
            "boundary": ""
        },
        {
            "claimId": "customer_discovery-74",
            "claim": "Sensitive topics must be explored in individual interviews, because people will not disclose them in a group.",
            "boundary": ""
        },
        {
            "claimId": "customer_discovery-75",
            "claim": "Requirements work needs face-to-face meetings, and remote groups produce worse results.",
            "boundary": ""
        },
        {
            "claimId": "customer_discovery-76",
            "claim": "The elicitation technique that worked on the last project is the right one for the next project.",
            "boundary": ""
        },
        {
            "claimId": "customer_discovery-77",
            "claim": "Observation of users at work costs more than it returns, so interviews are enough.",
            "boundary": ""
        },
        {
            "claimId": "customer_discovery-99",
            "claim": "If an interviewee's two accounts disagree, the interviewee's information is unreliable.",
            "boundary": ""
        },
        {
            "claimId": "customer_discovery-100",
            "claim": "A detail that an interviewee adds in a later interview is probably wrong.",
            "boundary": ""
        },
        {
            "claimId": "customer_discovery-101",
            "claim": "An expert stakeholder is not swayed by a number that the analyst suggests.",
            "boundary": ""
        },
        {
            "claimId": "customer_discovery-102",
            "claim": "Years of interviewing on the job make an interviewer ask better, more open questions.",
            "boundary": ""
        },
        {
            "claimId": "customer_discovery-124",
            "claim": "Top management support always has a positive effect on a system project.",
            "boundary": ""
        },
        {
            "claimId": "customer_discovery-125",
            "claim": "User resistance is an obstacle to overcome, not information about the system.",
            "boundary": ""
        },
        {
            "claimId": "customer_discovery-126",
            "claim": "Users resist a new system mainly because people resist change by nature.",
            "boundary": ""
        },
        {
            "claimId": "customer_discovery-127",
            "claim": "Users who champion the system are a fair sample of all its users.",
            "boundary": ""
        },
        {
            "claimId": "customer_discovery-128",
            "claim": "Stakeholders in an organization share the goals of a new system, so conflict is unlikely if the system is technically sound.",
            "boundary": ""
        },
        {
            "claimId": "customer_discovery-153",
            "claim": "About 70 percent of software projects fail.",
            "boundary": ""
        },
        {
            "claimId": "customer_discovery-154",
            "claim": "A failed software project usually has one main cause, most often poor requirements or poor problem definition.",
            "boundary": ""
        },
        {
            "claimId": "customer_discovery-155",
            "claim": "The problem is defined once at the start of a project and stays fixed while the solution is built.",
            "boundary": ""
        },
        {
            "claimId": "customer_discovery-156",
            "claim": "Experienced designers can tell when an example is fixating them.",
            "boundary": ""
        },
        {
            "claimId": "customer_discovery-157",
            "claim": "Most software failures trace back to requirements and other early lifecycle activities.",
            "boundary": ""
        },
        {
            "claimId": "customer_discovery-184",
            "claim": "The more times a startup pivots, the more likely it is to succeed.",
            "boundary": ""
        },
        {
            "claimId": "customer_discovery-185",
            "claim": "Talking to customers before building has benefits and no real cost.",
            "boundary": ""
        },
        {
            "claimId": "customer_discovery-186",
            "claim": "A small but dedicated group of early backers is enough proof that a market exists.",
            "boundary": ""
        },
        {
            "claimId": "customer_discovery-187",
            "claim": "A startup that validates its idea with customers does not need a business plan, because planning is wasted effort.",
            "boundary": ""
        },
        {
            "claimId": "customer_discovery-188",
            "claim": "Using an auction to elicit willingness to pay removes most of the hypothetical bias.",
            "boundary": ""
        }
    ],
    "solution_scoping": [
        {
            "claimId": "solution_scoping-06",
            "claim": "A requirement or design issue that is found late costs about 100 times more to fix than the same issue found early",
            "boundary": "Recorded as a common belief in [41]. The largest test, 171 projects in [40], found no consistent delayed-issue effect"
        },
        {
            "claimId": "solution_scoping-08",
            "claim": "About 70 percent of software projects fail, as the CHAOS reports show",
            "boundary": "[20] traces the belief to one source. [17], [18] and [19] find the CHAOS method biased toward failed projects and the figures much higher than other surveys"
        },
        {
            "claimId": "solution_scoping-11",
            "claim": "A cancelled software project is a failed project",
            "boundary": "[21] argues that many projects are correctly stopped when their original assumptions change. In the 2007 round of [17], 22 percent of 18 cancelled projects were cancelled because the system was no longer needed. The sample is small and the confidence interval is wide"
        },
        {
            "claimId": "solution_scoping-16",
            "claim": "A fixed-price contract protects the client, because the provider carries the cost risk",
            "boundary": "[9] relates fixed price to a higher failure risk, and [16] relates more provider risk to less successful projects"
        },
        {
            "claimId": "solution_scoping-27",
            "claim": "The lowest bid gives the client the best value",
            "boundary": "[32] and [31] find that low-price selection raises failure risk and selects less skilled or more over-optimistic providers"
        },
        {
            "claimId": "solution_scoping-35",
            "claim": "Third-party components lower the quality of the system that integrates them",
            "boundary": "[52] names this as the common expectation and finds that it does not hold"
        },
        {
            "claimId": "solution_scoping-37",
            "claim": "A bought component plugs in, so buying removes the integration work",
            "boundary": "[55] reports a case that grew from two people for six months to five people for two years. [56] and [52] contradict it. [54] states related figures as hypotheses only"
        },
        {
            "claimId": "solution_scoping-46",
            "claim": "About two thirds of the features in a typical software system are rarely or never used, as research has shown",
            "boundary": "Asserted in [58] and [59]. Two more sources state figures with no measurement: 45 percent never used and 32 percent rarely used (Reducing Risk in Software Projects Using Behavior-Based Requirements, 2012), and 30 to 50 percent unnecessary features (Feature Usage Explorer metapaper, 2014). The only measurement that came back is a preliminary one-year study of one industrial business system (Eder et al. 2014), which reports no general figure. A distractor must target the confident figure and its claimed research basis."
        },
        {
            "claimId": "solution_scoping-54",
            "claim": "Adding people to a late software project always makes it later",
            "boundary": "Simulations in [25] and [26] find that the effect depends on when people are added and on task constraints. [30] finds very few empirical studies of the law"
        },
        {
            "claimId": "solution_scoping-89",
            "claim": "Money already spent on a troubled IT project is a sound reason to keep funding it.",
            "boundary": "[Keil 1995]: subjects justified continuation mostly by the sunk cost. The new escalation rows correct it: escalated projects had worse outcomes [Keil 2000 escalation survey]."
        },
        {
            "claimId": "solution_scoping-90",
            "claim": "Any schedule pressure lowers developer productivity, so a compressed schedule always needs more total effort.",
            "boundary": "[Kuutila 2020] records the assumption in most cost estimation and process simulation models, and finds that nine of eleven quantitative studies report higher efficiency under small to medium pressure."
        },
        {
            "claimId": "solution_scoping-91",
            "claim": "Most failed IT projects fail because of programming or other technical problems.",
            "boundary": "[Lauesen 2020] calls it surprising that only one of 37 root causes was programming-related. [Verner 2008] found poor project management in all 70 failed projects. -13 records that non-technical factors are 94 percent of success factors."
        },
        {
            "claimId": "solution_scoping-92",
            "claim": "A software project that changes its scope, schedule or cost has failed.",
            "boundary": "[Cerpa 2009] restates the CHAOS label of 'challenged' for any project with cost or time overruns or unmet requirements. [Varajao 2022] finds that such changes are frequent and do not significantly affect perceived success."
        },
        {
            "claimId": "solution_scoping-120",
            "claim": "A reverse auction always damages the buyer-supplier relationship.",
            "boundary": "Industrial procurement. The error is the word always: auctions can raise opportunism suspicions, but design and management decide the effect."
        },
        {
            "claimId": "solution_scoping-121",
            "claim": "A renegotiation of an IT outsourcing contract is a sign that the vendor is acting opportunistically.",
            "boundary": "IT outsourcing contracts and EU public contracts. Renegotiation can be opportunistic, but it is often value-improving."
        },
        {
            "claimId": "solution_scoping-122",
            "claim": "An explicit late-delivery penalty clause makes a software vendor deliver on time.",
            "boundary": "64 agreements between 59 Portuguese public administration clients and 48 software vendors. One small study contradicts the belief. This is the weakest folklore row of the category."
        },
        {
            "claimId": "solution_scoping-150",
            "claim": "Gold plating, which adds features that the customer did not ask for, raises customer satisfaction",
            "boundary": ""
        },
        {
            "claimId": "solution_scoping-151",
            "claim": "In agile projects, the client drives value creation and business value is always the main prioritization criterion",
            "boundary": ""
        },
        {
            "claimId": "solution_scoping-152",
            "claim": "Involving users during development always leads to system success",
            "boundary": ""
        },
        {
            "claimId": "solution_scoping-153",
            "claim": "The more features a product has, the more satisfied its users are",
            "boundary": ""
        },
        {
            "claimId": "solution_scoping-178",
            "claim": "A packaged system built on industry best practice fits the buying organization, so a detailed fit-gap analysis is not needed.",
            "boundary": ""
        },
        {
            "claimId": "solution_scoping-179",
            "claim": "Open source software costs nothing to own, because the license is free.",
            "boundary": ""
        },
        {
            "claimId": "solution_scoping-180",
            "claim": "A popular, widely used open-source package will keep being maintained.",
            "boundary": ""
        },
        {
            "claimId": "solution_scoping-181",
            "claim": "A widely used library has fewer defects, because many users look at its code.",
            "boundary": ""
        },
        {
            "claimId": "solution_scoping-182",
            "claim": "After a package is bought and implemented, the vendor carries its maintenance, so most of the buyer's lifetime cost is the purchase and the implementation.",
            "boundary": ""
        },
        {
            "claimId": "solution_scoping-203",
            "claim": "Research shows that about 80 to 95 percent of enterprise AI projects fail to reach production.",
            "boundary": ""
        },
        {
            "claimId": "solution_scoping-204",
            "claim": "If a pilot or proof of concept works, scaling it to production is mainly a technical step.",
            "boundary": ""
        },
        {
            "claimId": "solution_scoping-205",
            "claim": "A prototype must look and behave like the final product to give valid user feedback.",
            "boundary": ""
        },
        {
            "claimId": "solution_scoping-206",
            "claim": "Refining one prototype step by step is the best prototyping strategy.",
            "boundary": ""
        },
        {
            "claimId": "solution_scoping-207",
            "claim": "An MVP is the first, stripped-down release of the product.",
            "boundary": ""
        }
    ],
    "pilot_delivery": [
        {
            "claimId": "pilot_delivery-03",
            "claim": "A pilot that succeeds predicts that the same system will succeed at full scale",
            "boundary": "Searched for and contradicted. Pilots that showed benefit did not reach sustained scale in a 2026 review [33], the extra support and the non-critical setup of a pilot enlarged its effects in a 2023 case [2], and the NASSS work found that complexity, not pilot results, decided mainstreaming [29]"
        },
        {
            "claimId": "pilot_delivery-07",
            "claim": "Most IT projects fail",
            "boundary": "Searched for and contradicted. A 2024 survey found high success when objective post-project criteria were used. A replicated web survey of IT departments in 2005 and 2007 (El Emam and Koru, 2008) found that most software projects deliver. The high failure figures trace to the Standish CHAOS reports, whose method several reviews dispute."
        },
        {
            "claimId": "pilot_delivery-09",
            "claim": "Go-live is the end of a delivery, and the project team can leave once the system is live",
            "boundary": "Searched for and contradicted. Benefits took 18.5 months on average [41], post-implementation effort predicted performance [42], users kept learning after go-live [43], and support teams stayed dependent on the project team long after the project closed [6]"
        },
        {
            "claimId": "pilot_delivery-13",
            "claim": "Extensive user participation is enough by itself to make a system succeed",
            "boundary": "Searched for and contradicted [36][35][37]. The belief is documented: a 1989 case analysis names user involvement is beneficial among five widely held beliefs of systems analysts and finds a large gap between belief and practice (Newman 1989, International Journal of Information Management, returned by this pass)"
        },
        {
            "claimId": "pilot_delivery-20",
            "claim": "A complete handover document is enough to transfer a system to a new team",
            "boundary": "Searched for and contradicted. Software knowledge came from guided tasks [5], a manual was the weakest mechanism tested [23], support teams stayed dependent on the project team despite documents [6], and a 2021 model treats documents and personal interaction as co-agents [28]"
        },
        {
            "claimId": "pilot_delivery-29",
            "claim": "Agile teams do not need documentation, because face-to-face conversation replaces it",
            "boundary": "Searched for and contradicted. Over half of 79 agile practitioners found documentation important and did not agree with the face-to-face principle [26], 58 practitioners described deliberate documentation strategies [27], and 19 agile teams used 55 artefacts [58]"
        },
        {
            "claimId": "pilot_delivery-34",
            "claim": "Documentation that is out of date is useless and is worse than none",
            "boundary": "Searched for and contradicted for human readers. Out-of-date documentation remained useful in many circumstances [16], and practitioners said not-so-up-to-date documents were still an effective resource [17]. `agent_specs-52` grades the different case of a model that reads wrong documentation"
        },
        {
            "claimId": "pilot_delivery-43",
            "claim": "Turning a working prototype into a production system is mostly a cleanup of its code",
            "boundary": "Searched for and contradicted. Much of the work is new infrastructure that replaces the oversight the notebook gave [44], and problems arise at every deployment stage [12]"
        },
        {
            "claimId": "pilot_delivery-45",
            "claim": "95 percent of enterprise generative AI pilots fail",
            "boundary": "Every returned figure is secondhand and they disagree: fewer than 20 percent reach production, fewer than one third scale, 73 percent fail to scale, and 70 to 87 percent fail. A 2026 commentary found no disclosed survey, sample or calculation behind a Gartner forecast of 40 percent. No returned study measures the share directly"
        },
        {
            "claimId": "pilot_delivery-80",
            "claim": "A project that is cancelled before completion is a failed project.",
            "boundary": "Software and IT projects. Commentary (2000) and de-escalation research (1999, 2000)"
        },
        {
            "claimId": "pilot_delivery-81",
            "claim": "The money already spent on a pilot is a good reason to keep funding it.",
            "boundary": "IT project escalation experiments with students and managers (1995, 2000)"
        },
        {
            "claimId": "pilot_delivery-82",
            "claim": "A project that is delivered on time and on budget has succeeded.",
            "boundary": "Project management in general (1999), 11 German IS project managers (2014) and 1,386 projects (2014)"
        },
        {
            "claimId": "pilot_delivery-83",
            "claim": "The effect size measured in a small pilot is the effect to plan on at full scale.",
            "boundary": "Clinical, evaluation and behavioral intervention research (2010, 2016, 2022)"
        },
        {
            "claimId": "pilot_delivery-84",
            "claim": "If the technology in a pilot works, the business benefits will follow.",
            "boundary": "IT investment benefits research (2007, 2008) and industrial extended reality pilots (2026)"
        },
        {
            "claimId": "pilot_delivery-119",
            "claim": "User resistance to a new system is mainly an instinctive dislike of change in the people who resist, and it does not point to a problem with the system or the work",
            "boundary": "Searched for and contradicted. Markus listed people will resist change as received wisdom and found the interaction theory better, 1983 [Markus 1983]. A review rejects resistance as an instinctive reaction [Lapointe 2017], and resistance can signal real problems [Lauer]. Disposition explained 17 to 22 percent of the variance in beliefs in one study [Laumer 2016b]"
        },
        {
            "claimId": "pilot_delivery-120",
            "claim": "When use of a system is mandatory, high usage shows that users have accepted it",
            "boundary": "Searched for and contradicted. A teaching case notes that people naively assume users will see the value or accede to directives [Croasdell 2013]. Studies of mandated systems separate compliance from acceptance [Brown 2002][Chen 2026][Meldawati 2026]"
        },
        {
            "claimId": "pilot_delivery-121",
            "claim": "Workarounds are user non-compliance that the organization must eliminate",
            "boundary": "Searched for and contradicted. The compliance view treats workarounds as control failure [Röder 2014], but they can be collective learning [Malaurent 2019] and process improvement when benefits beat risks [Röder 2014]"
        },
        {
            "claimId": "pilot_delivery-122",
            "claim": "A lessons-learned document written at project close carries the learning to later projects",
            "boundary": "Searched for and contradicted. One study found no project management writer who contests the post-project review [Guinness 2021], and a review notes a general belief in its value [Anbari 2008]. Lessons stayed within the team [Guinness 2021], and codified lesson databases were not effective [Newell 2004]"
        },
        {
            "claimId": "pilot_delivery-123",
            "claim": "A new electronic health record causes a lasting loss of clinician productivity",
            "boundary": "Searched for and mostly contradicted. Panel data found no major sustained loss, as many physicians fear [Bhargava 2014]. Productivity recovered by 12 months [Fleming 2013] and by 6 months [Scott 2018]. One emergency department did not recover [Calder-Sprackman 2021]"
        },
        {
            "claimId": "pilot_delivery-143",
            "claim": "An open-source project does not need to worry about its truck factor, because it can always recruit new core developers from its contributors.",
            "boundary": "Documented and contradicted. Six surveyed developers stated this belief in 2016. Only 27 percent of abandoned projects attracted a new core developer in 2025, and 41 percent of 315 abandoned popular projects survived in 2019"
        },
        {
            "claimId": "pilot_delivery-144",
            "claim": "Documentation is the most effective way to protect a team against the loss of a key developer.",
            "boundary": "Documented and contradicted for system knowledge. Surveyed open-source developers named documentation the best practice against a truck factor event in 2016. A manual was the weakest transfer mechanism tested [23], software knowledge came from guided tasks [5], and a thesis over eight transitions called for people-based rather than codification-based strategies"
        },
        {
            "claimId": "pilot_delivery-145",
            "claim": "Knowledge transfer during pair programming matters only when an expert pairs with a novice.",
            "boundary": "Documented and contradicted. A 2016 study notes that knowledge transfer in pairing is usually stressed only for expert-novice pairs, then found that experts also need to transfer knowledge to pair productively. A 2020 study found gaps in system knowledge drive session dynamics whatever the general skill of the partners"
        },
        {
            "claimId": "pilot_delivery-146",
            "claim": "Formal training is the main driver of a new hire's onboarding success.",
            "boundary": "Contradicted. 102 software professionals rated support for new hires as a major factor and training as less important, 2019. Newcomers named mentoring the most important form of onboarding [45]"
        },
        {
            "claimId": "pilot_delivery-147",
            "claim": "The more information the outgoing team shares with the receiving team, the faster the receiving team takes over the system.",
            "boundary": "Contradicted. In software maintenance offshoring, the choice of learning tasks was more central than the amount of information shared, and information overload constrained individual learning, 2012 and 2013"
        },
        {
            "claimId": "pilot_delivery-173",
            "claim": "Nobody reads documentation.",
            "boundary": "Searched for and contradicted. A documentation myths paper names the belief (Mehlenbacher). Page-view logs of more than 100,000 users show heavy and varied use (Nam), and engineers found even out-of-date documents useful (Lethbridge)"
        },
        {
            "claimId": "pilot_delivery-174",
            "claim": "A structured, standardized architecture document makes a system easier for newcomers to understand than a free narrative description.",
            "boundary": "Searched for and contradicted in one randomized study. Format had no significant effect on understanding, and prior exposure to code mattered most (Ernst)"
        },
        {
            "claimId": "pilot_delivery-175",
            "claim": "Giving maintainers design documentation makes their changes faster.",
            "boundary": "Searched for and contradicted. UML documentation gave no time saving (Arisholm, Dzidek), analysis-level models added time (Scanniello), and less experienced readers were slowed (Gravino)"
        },
        {
            "claimId": "pilot_delivery-176",
            "claim": "An incident playbook written with a standard framework is ready to use in a real incident.",
            "boundary": "Searched for and contradicted. Framework-based playbooks lacked detail for real use, especially for junior staff (Stevens), and available playbooks could not be used outright (Schlette)"
        },
        {
            "claimId": "pilot_delivery-177",
            "claim": "Complete design rationale documentation, with every item recorded for every decision, is the best practice.",
            "boundary": "Searched for and contradicted. Full rationale documentation is too costly to write, keep or read, and a task-tailored record of about half the items served the tasks (Falessi 2013). Earlier methods put the burden to record everything on the producer (Falessi 2008)"
        },
        {
            "claimId": "pilot_delivery-207",
            "claim": "Most AI project failures come from a weak model or algorithm",
            "boundary": "Searched for and contradicted. Life sciences use cases showed no association between model type and success, 2026, and experts named organizational causes beside technical ones"
        },
        {
            "claimId": "pilot_delivery-208",
            "claim": "Once a model is deployed, keeping it running is mostly automated and needs little human attention",
            "boundary": "Searched for and contradicted. The 2024 interview study expected more automation and found manual, team-based work, many production models go unmonitored, and maintenance dominates model management work"
        },
        {
            "claimId": "pilot_delivery-209",
            "claim": "A strong score on a held-out test set shows that a model is ready for production",
            "boundary": "Searched for and contradicted. Leakage is common in public notebooks, evaluations focus on narrow decontextualized measures, and an offline difference below 0.3 points hid a security failure that a stress test found"
        },
        {
            "claimId": "pilot_delivery-210",
            "claim": "The model with the highest offline accuracy will deliver the most value once deployed",
            "boundary": "Searched for and contradicted outside closely aligned settings. In most field comparisons of recommenders the most accurate offline model did not win online, 2019. Product search is an exception, with 97 percent agreement, 2023"
        },
        {
            "claimId": "pilot_delivery-211",
            "claim": "An LLM application that works well in a demonstration will behave the same under real operating conditions",
            "boundary": "Searched for and contradicted. Demonstration systems are simple to build but production adds reliability, cost, scale and privacy problems, and hidden failure modes surface only under realistic conditions"
        }
    ],
    "api_design": [
        {
            "claimId": "api_design-07",
            "claim": "An API at Richardson level 3 is better designed than an API at level 2",
            "boundary": "Searched for and contradicted by [6], which says that a maturity level gives no information about API quality, and by [8], where experts rated level 3 rules as less important"
        },
        {
            "claimId": "api_design-14",
            "claim": "GraphQL is faster than REST, so a move to GraphQL improves API performance",
            "boundary": "The belief is documented in [34]. Searched for and contradicted by [13], [15] and [17], where REST was faster for flat queries and large results"
        },
        {
            "claimId": "api_design-21",
            "claim": "A backward-compatible web API only ever grows",
            "boundary": "The expectation is documented and contradicted in [24], which found APIs with a more variable history, and in [23]"
        },
        {
            "claimId": "api_design-26",
            "claim": "API-first (design-first) development has been shown to reduce integration failures and to speed delivery",
            "boundary": "Asserted in [35] and [36] with no measurement. [36] states that it gives none. [29] and [30] report that academic studies of API-first are scarce. The pass 2 design-first query returned one team burndown chart, one anonymous case report and one interview thesis, and no controlled measurement"
        },
        {
            "claimId": "api_design-37",
            "claim": "An API that follows REST design principles also has good names",
            "boundary": "Contradicted by [43] and [44], which found a negligible relationship between RESTful design quality and linguistic quality in Google APIs"
        },
        {
            "claimId": "api_design-40",
            "claim": "Experienced developers are not slowed down by an API that breaks REST design rules",
            "boundary": "Contradicted by [1], where violations did worse on comprehension for 11 of 12 rules and experience made no difference"
        },
        {
            "claimId": "api_design-41",
            "claim": "Good documentation makes up for an API that breaks REST design rules",
            "boundary": "Contradicted by [1], which concludes that documentation only partly mitigates the comprehension problems that rule violations cause and is not a sufficient remedy"
        },
        {
            "claimId": "api_design-54",
            "claim": "A Cache-Control directive behaves the same way in every browser",
            "boundary": "Contradicted by [62], whose 397 test cases found many differences and discrepancies with the caching standards in desktop and mobile Chrome, Firefox, Safari and Edge"
        },
        {
            "claimId": "api_design-55",
            "claim": "The headers on a response tell whether a cache served it",
            "boundary": "Contradicted by [61], which found hidden caches that do not advertise themselves through headers on 5.8 percent of the Tranco top 50,000 sites, and by [60], where networks added, edited or removed cache headers"
        },
        {
            "claimId": "api_design-60",
            "claim": "GraphQL always sends less data over the network than REST",
            "boundary": "Asserted in [71]. Contradicted by [70], where GraphQL consistently transferred more data than REST because nested queries returned full objects"
        },
        {
            "claimId": "api_design-87",
            "claim": "An API that exposes its functions over HTTP with JSON is RESTful.",
            "boundary": "Documented as a widespread belief in [Fielding 2017], [Davis 2012] and the Delphi study [8]. Contradicted by api_design-03 and by the analysis of the top 20 'RESTful' services, where hardly any was truly RESTful"
        },
        {
            "claimId": "api_design-88",
            "claim": "An OpenAPI description that validates is complete enough for automated and agent clients.",
            "boundary": "The assumption is described and contradicted in the Hermes case, where stable, widely used APIs failed agent tasks and every operation had deficiencies. SilentProbe contradicts it at scale, with constraints in prose that the schema does not encode"
        },
        {
            "claimId": "api_design-89",
            "claim": "A developer portal measurably shortens the time to a developer's first successful API call.",
            "boundary": "Asserted in [Jeganathan 2025] from industry practice and case studies, with no measurement. The targeted onboarding query returned no measurement of time to first call. The web API usability mapping study reports that few usability metrics are specific to web APIs"
        },
        {
            "claimId": "api_design-110",
            "claim": "Moving a site or API to HTTP/2 makes it faster than HTTP/1.1.",
            "boundary": ""
        },
        {
            "claimId": "api_design-111",
            "claim": "HTTP/2 makes the old HTTP/1 page tweaks such as concatenation and domain sharding unnecessary or harmful.",
            "boundary": ""
        },
        {
            "claimId": "api_design-112",
            "claim": "HTTP/3 is always faster than HTTP/2.",
            "boundary": ""
        },
        {
            "claimId": "api_design-113",
            "claim": "A higher cache hit ratio reliably makes mobile page loads faster.",
            "boundary": ""
        },
        {
            "claimId": "api_design-114",
            "claim": "HTTP/2 server push makes pages load faster.",
            "boundary": ""
        },
        {
            "claimId": "api_design-134",
            "claim": "WebSocket is the better choice than polling at any scale.",
            "boundary": ""
        },
        {
            "claimId": "api_design-135",
            "claim": "WebSocket drains less battery than long polling because it is the newer technology.",
            "boundary": ""
        },
        {
            "claimId": "api_design-136",
            "claim": "GraphQL removes the need to version an API.",
            "boundary": ""
        },
        {
            "claimId": "api_design-162",
            "claim": "A provider can change behavior freely as long as the schema stays the same, because only structural changes such as deletions and renames break clients.",
            "boundary": "Documented as a practitioner belief in 12 of 17 interviews. Contradicted in one cloud API."
        },
        {
            "claimId": "api_design-163",
            "claim": "Because most clients use only a small core of an API, the rest of a popular API can change without breaking anyone.",
            "boundary": "Java library APIs on Maven Central. The belief is documented as a commonly accepted intuition."
        },
        {
            "claimId": "api_design-164",
            "claim": "GraphQL removes the need to manage breaking changes, because a GraphQL API needs no version numbers.",
            "boundary": "Primary studies in one systematic mapping of 84 GraphQL studies. No measurement of breaking changes in GraphQL APIs was returned."
        }
    ],
    "concurrency": [
        {
            "claimId": "concurrency-27",
            "claim": "Some data races are benign and safe to leave in the code",
            "boundary": "The belief is documented in [34], and developers leave such races in place in [36]. Searched for and contradicted by [34] and [33]"
        },
        {
            "claimId": "concurrency-30",
            "claim": "Adding a lock, or more locks, fixes a race condition",
            "boundary": "The default remedy. Searched for and contradicted by [1], where most non-deadlock bugs were not fixed with locks, and by [38], where only 44 percent of learners synchronised the code correctly with locks"
        },
        {
            "claimId": "concurrency-33",
            "claim": "A language with safe concurrency, such as Go channels, Rust ownership or actors, removes concurrency bugs",
            "boundary": "The belief is documented in [41] and [12]. Searched for and contradicted by [11], [41] and [18]"
        },
        {
            "claimId": "concurrency-37",
            "claim": "Using a thread-safe class makes the calling code thread-safe",
            "boundary": "Searched for and contradicted by [46], where composed calls on concurrent collections broke atomicity, and by [47], where a standard concurrent collection itself had a bug"
        },
        {
            "claimId": "concurrency-40",
            "claim": "A shared variable is safe to read without synchronisation, and only its writes need protection",
            "boundary": "The belief is documented in [49], where it caused races in the winning programs. Searched for and contradicted by [33] and [34]"
        },
        {
            "claimId": "concurrency-42",
            "claim": "A single-threaded event loop cannot have race conditions",
            "boundary": "Searched for and contradicted by [17], where two thirds of the studied Node.js concurrency bugs were atomicity violations"
        },
        {
            "claimId": "concurrency-44",
            "claim": "Event-driven servers always outperform threaded servers",
            "boundary": "The belief is documented in [53]. Searched for and contradicted by [53] and [54]"
        },
        {
            "claimId": "concurrency-46",
            "claim": "Adding threads or cores always makes a parallel program faster",
            "boundary": "Searched for and contradicted by [56], where resource sharing caused slowdowns, and by [55]"
        },
        {
            "claimId": "concurrency-48",
            "claim": "A low-pause garbage collector makes the tail latency of a service low",
            "boundary": "The belief is documented in [58] as the popular understanding. Searched for and contradicted by [58] and [59]"
        },
        {
            "claimId": "concurrency-50",
            "claim": "Lock-free code is always faster than lock-based code",
            "boundary": "Searched for and contradicted by [26] and [27], where lock-based code was as fast or faster with one thread a core"
        },
        {
            "claimId": "concurrency-52",
            "claim": "Concurrent code that passes its tests on x86 is correct on other architectures",
            "boundary": "Searched for and contradicted by [61]"
        },
        {
            "claimId": "concurrency-72",
            "claim": "A thread that wakes from a condition variable wait can assume that its condition now holds, so an if around the wait is enough",
            "boundary": "Documented as common by [80], where programmers may not know that spurious wakeups can occur, and by [79], where the re-check of the condition is a frequently overlooked step. Contradicted by [81], where the if version of a producer-consumer program failed under a spurious wakeup, and by [79], where broadcast notifications wake many threads whose condition does not hold"
        },
        {
            "claimId": "concurrency-85",
            "claim": "Passing messages over channels instead of sharing memory with locks prevents blocking bugs and deadlocks",
            "boundary": "Documented as common by [12], where Go recommends channels as a less error-prone means of thread communication, and by [108], where avoiding errors with channels is a central reason for Go's popularity. Contradicted by [12], where misuse of channels caused 149 unknown blocking bugs in 21 Go applications, and by [108], where 104 more blocking errors were found in 6 programs"
        },
        {
            "claimId": "concurrency-86",
            "claim": "Async/await code runs in the order that it reads, like the synchronous code that it resembles",
            "boundary": "Documented as common by [100], where misuses make C# developers think that their code runs sequentially when it runs concurrently, and by [101], where novice Kotlin programmers showed sequential-thinking misconceptions. Contradicted by [99], where the same async program gave different execution orders in seven runtimes, and by [100], where the misuse caused unintended behavior and wrong results"
        },
        {
            "claimId": "concurrency-101",
            "claim": "x86 hardware gives sequentially consistent memory, so threads see writes in program order",
            "boundary": "Documented as common by [119], which says most work on semantics and verification assumed sequentially consistent memory and that relaxed models caused widespread confusion. Contradicted by [119], where x86 behaves as TSO with local write buffers, and by [120], where a program correct under sequential consistency can fail under TSO. The documenting source is about researchers and specifications, not a survey of practitioners"
        },
        {
            "claimId": "concurrency-102",
            "claim": "Reads and writes to shared variables happen in the order of the program text, and each write is atomic",
            "boundary": "Documented as common by [38], where students argued a lock design with this model, and by [135], where assuming a stronger memory model than provided was one of 10 incorrect abstractions behind 61 incorrect exam solutions. Contradicted by [118], where Power hardware reorders accesses and lacks store atomicity, and by [61], where 55 percent of 58 real bugs were instruction-level reorderings"
        },
        {
            "claimId": "concurrency-112",
            "claim": "The global interpreter lock makes Python code thread-safe, so Python threads need no synchronisation",
            "boundary": "Documented as common by [143], which states that the GIL makes Python naturally thread safe, and by [141], which says developers overlook synchronisation because of the GIL. Contradicted by [141], where 29 races existed in the CPython standard library test suite, and by [142], where 34 of 144 bugs occurred in conventional GIL builds"
        },
        {
            "claimId": "concurrency-124",
            "claim": "If a concurrent test passes when it is rerun many times or under stress, the code has no concurrency bug",
            "boundary": "Documented as common by [22], where mature Java projects that use much concurrency still rely on naive repeated stress testing in a loop, by [47], where programmers write many stress tests every day, and by [23], where concurrency bugs are mostly ignored in standard industry practice. Contradicted by [22], where controlled scheduling found 18 bugs behind 371 tests in Kafka, Lucene and Guava, and by [47], where new bugs were found in Java's ConcurrentLinkedDeque and AbstractQueuedSynchronizer. Related to concurrency-15 and -18 but states the belief"
        },
        {
            "claimId": "concurrency-137",
            "claim": "A bigger thread pool gives more throughput",
            "boundary": "Documented as common by [189], where oversubscription was moderately common in real programs but not well recognized by developers as a performance problem. Contradicted by [173], where throughput fell 40.2 percent at 2,048 threads against an optimum of 32 and a queue-depth autoscaler overscaled, by [174], where tuned thread counts beat maximum threads by up to 16.0 percent, and by [178], where excess threads caused scalability collapse"
        },
        {
            "claimId": "concurrency-138",
            "claim": "Running more threads than cores is slow because context switches are expensive",
            "boundary": "Documented as common by [187], which states that oversubscription is widely believed to bring prohibitive overhead from excessive context switches. Contradicted by [187], where the direct switch cost of 1 to 2 microseconds caused no noticeable slowdown for most applications and the real causes were the sleep and wakeup path and busy-waiting, and by [185], where modest oversubscription raised system throughput by 27 percent"
        },
        {
            "claimId": "concurrency-139",
            "claim": "Parallelizing a program gives a dramatic speedup for modest effort",
            "boundary": "Documented as common by [190], where 326 potential parallel programmers expected very dramatic performance gains and underestimated the effort. Contradicted by [171], where only 36.31 percent of candidate Java streams could be parallelized safely and with benefit, and by [174], where scalability saturated so that extra threads gave little or no benefit. [190] is from 1994. Distinct from concurrency-46, which is about adding threads, not about effort"
        }
    ],
};
