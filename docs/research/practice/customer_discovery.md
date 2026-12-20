# Customer Discovery: Practice Evidence

- **Area:** `customer_discovery`
- **Banks:** `domain/src/customer-discovery-questions/{junior,mid,senior,staff}.ts`
- **Maturity:** L2
- **Passes:** 2
- **Last researched:** 2026-12-19

This area was opened on 2026-12-19 by QUIZ-981, for the Customer Discovery
branch of the Forward Deployment Engineer track (E69). A forward deployment
engineer works on the customer site. The engineer finds the problem, finds the
real user, and elicits the requirements before a solution exists. This ledger
grades what the research says about that work. The bank lists all four tiers,
because a new track starts every player at the entry tier.

**The overlap lines (ADR 0003), drawn before any claim was graded.**

- **`agile` keeps the delivery cycle.** User stories and their quality
  (`agile-109`, `agile-110`), estimation, sprints, retrospectives, early and
  frequent user feedback during iterations (`agile-113`), and the agile
  requirements risks of `agile-08` stay in `docs/research/practice/agile.md`.
  This ledger stops at the first build. The NaPiRE row `-42` cites an agile
  sample, but it grades the problems of elicitation, not an agile practice.
- **Leadership keeps style.** The `leadership` bank measures decision style,
  assertion against collaboration, direction against facilitation, and task
  against people. This ledger never grades how an engineer leads, persuades or
  negotiates with stakeholders. It grades who the stakeholders are and what the
  engineer learns from them.
- **`agent_specs` keeps the LLM.** An LLM that interviews a user, writes
  follow-up questions or rewrites a requirement is graded in `agent_specs`
  (`-69` to `-72`). The people in this ledger are human.
- **`observability` keeps incident analysis.** Postmortems and root cause
  analysis of an outage stay there. The two `5 Whys` rows here grade the
  technique as a way to frame a problem, from industrial data.
- **Effort estimation stays with `agile`.** Anchoring in effort estimates is
  `agile-102`. The anchoring row here grades preference elicitation.

**Many sources are from outside software.** The intention rows come from
psychology, the problem formulation rows from strategy research, and the
scientific-approach rows from entrepreneurship trials. The boundary of each row
names its population, so that a reader can see where it stops.

## Claims ledger

| ID | Claim | Grade | Boundary | Sources | Questions |
|---|---|---|---|---|---|
| customer_discovery-01 | Interviews, preferably structured ones, are among the most effective elicitation techniques, and card sorting, ranking and thinking aloud tend to be less effective than interviews | moderate | — | [1][2] | `junior.ts#1:key` |
| customer_discovery-02 | The studies aggregated found no significant positive effect from intermediate representations, such as models or diagrams, used during elicitation | moderate | — | [1] | `senior.ts#1:key` |
| customer_discovery-03 | No single elicitation technique suits every situation: effectiveness depends on the product, the stakeholders and the type of information, and practitioners use several techniques in one project | moderate | — | [3][4] | `senior.ts#2:key` |
| customer_discovery-04 | In a family of experiments with 167 subjects, paper prototyping elicited the most functional requirements, JAD suited non-functional requirements best, and unstructured interviews were fastest but gave the poorest quality | moderate | — | [5][6] | `mid.ts#1:key` |
| customer_discovery-05 | A structured, guided interview method elicited usability requirements more effectively than unstructured interviews, with no loss of efficiency and no change in user satisfaction | moderate | — | [7] | `mid.ts#2:key` |
| customer_discovery-06 | Procedural prompts that counter an analyst's cognitive limits produce more meaningful requirements than simple interrogatory prompts | moderate | — | [8] | `senior.ts#3:key` |
| customer_discovery-07 | Group techniques such as meetings and workshops are the elicitation techniques that practitioners use most, except in small projects | moderate | — | [4] | `mid.ts#3:key` |
| customer_discovery-08 | Requirements are co-created rather than collected: only 30 to 38 percent of the requirements written after interviews trace fully to the customer's initial ideas | moderate | — | [9] | `mid.ts#4:key` |
| customer_discovery-09 | A review of similar products after the interviews adds features: up to 42 percent of the requirements that app-store analysis inspired were new compared with the interview results | moderate | — | [9] | `mid.ts#5:key` |
| customer_discovery-10 | Novice interviewers make the most mistakes in question formulation, question omission and interview order, and they did not improve over three interviews without targeted feedback | moderate | — | [10][11][12] | `junior.ts#6:key` |
| customer_discovery-11 | Training that combines role-play, peer review and self-assessment significantly reduces the mistakes that student analysts make in elicitation interviews | moderate | — | [13][10] | `mid.ts#6:key` |
| customer_discovery-12 | A review of the interview recording finds most ambiguities: reviewers found 68 percent of all ambiguities discovered, against 32 percent found during the interviews | moderate | — | [14][15] | `junior.ts#7:key` |
| customer_discovery-13 | The analyst and a second reviewer find different ambiguities in the same interview, with only 26 percent overlap in an exploratory study | moderate | — | [15][14] | `mid.ts#7:key` |
| customer_discovery-14 | An ambiguity that appears in an elicitation interview is often a resource that discloses tacit knowledge, not only an obstacle | moderate | — | [16][14] | `mid.ts#8:key` |
| customer_discovery-15 | Analysts recall much more than they write down: domain elements become substantially more visible when analysts are asked directly than when they write a report | moderate | — | [17] | `junior.ts#8:key` |
| customer_discovery-16 | In an unfamiliar domain, no type of experience relates to elicitation effectiveness, and in a familiar domain interview experience helps while professional experience has a moderate negative effect | moderate | — | [18][1] | `staff.ts#1:key` |
| customer_discovery-17 | More years of experience make an analyst a more effective elicitor | folklore | — | — | `senior.ts#5:distractor`, `staff.ts#1:distractor` |
| customer_discovery-18 | Analyst domain knowledge has a small but statistically significant positive effect on elicitation effectiveness | moderate | — | [19][20] | `senior.ts#4:key` |
| customer_discovery-19 | The interviewee has a larger influence on elicitation effectiveness than the analyst's domain knowledge, and general requirements training and interview experience also help | moderate | — | [19] | `senior.ts#5:key` |
| customer_discovery-20 | Domain knowledge works in both directions: it helps communication with the customer, but it also leads the analyst to tacit assumptions and to skip issues that seem obvious | moderate | — | [20][21][22] | `senior.ts#6:key` |
| customer_discovery-21 | Adding domain-ignorant analysts to a team of domain-aware analysts makes the team better at generating requirement ideas | contested | — | [21][22] | — |
| customer_discovery-22 | Stakeholder identification gets little attention in practice: no validated baseline method exists, and practitioners rely on intuition | moderate | — | [23][24] | `mid.ts#9:key` |
| customer_discovery-23 | Missing stakeholders produce missing requirements, late requirements from critical stakeholders, and rising project costs | moderate | — | [25][24][23] | `junior.ts#9:key` |
| customer_discovery-24 | The choice of stakeholders by role, knowledge and communication skill has a significant effect on the elicitation phase, and the elicitation phase has a significant effect on requirements quality | moderate | — | [26] | `senior.ts#7:key` |
| customer_discovery-25 | The stakeholders are obvious: they are the direct users and the development team | folklore | — | — | `junior.ts#9:distractor`, `mid.ts#9:distractor` |
| customer_discovery-26 | Business representatives and developers who stand in for end users misjudge end-user needs, and end users present early improve the fit of the software to their routine | moderate | — | [27][28] | `junior.ts#4:key` |
| customer_discovery-27 | The customer who commissions the system can speak for the people who will use it | folklore | — | — | `junior.ts#4:distractor` |
| customer_discovery-28 | Stakeholders often cannot articulate their own needs: 42 percent of practitioners in one interview study named it as a challenge, and it is among the issues practitioners discuss most | moderate | — | [4][29] | `junior.ts#2:key` |
| customer_discovery-29 | Asking users what they want is enough to get the requirements | folklore | — | — | `junior.ts#2:distractor` |
| customer_discovery-30 | User involvement contributes positively to system success in most studies: 52 of 87 studies were positive, 12 negative and 23 uncertain | strong | — | [30][31][32] | `staff.ts#2:key` |
| customer_discovery-31 | The benefit of user participation is minimal to moderate, and it is stronger on attitudes and satisfaction than on productivity | strong | — | [33][31] | `staff.ts#3:key` |
| customer_discovery-32 | Psychological involvement of users correlates with system success more strongly than their formal participation does | moderate | — | [31][34] | `staff.ts#4:key` |
| customer_discovery-33 | More user involvement always gives a better system | folklore | — | — | `staff.ts#2:distractor` |
| customer_discovery-34 | Observation of work in place reveals practice that differs from how people describe it, and it changed designs that interviews and meetings had produced | moderate | — | [35][36] | `junior.ts#5:key` |
| customer_discovery-35 | Ethnography is most useful for collaborative systems, critical systems, cross-domain projects, high-budget projects, and projects where the analyst lacks domain expertise | moderate | — | [37] | `senior.ts#8:key` |
| customer_discovery-36 | A requirements defect costs more to correct the later it is found | contested | — | [38][39][40][41][42] | — |
| customer_discovery-37 | A requirements defect costs about 100 times more to correct once the system is in production | folklore | — | — | `staff.ts#5:distractor` |
| customer_discovery-38 | Across 171 software projects, the effort to resolve an issue in a later phase was not consistently or substantially greater than soon after its introduction | moderate | — | [41] | `staff.ts#5:key` |
| customer_discovery-39 | Solution jumping and dominance bias relate negatively to problem formulation performance, and managers routinely overlook relevant causes when they formulate a problem | moderate | — | [43][44] | `senior.ts#9:key` |
| customer_discovery-40 | Epistemic motivation together with an abstract thinking style makes problem formulation more comprehensive | moderate | — | [44] | `staff.ts#6:key` |
| customer_discovery-41 | The cause of a problem is usually clear before it is formally investigated | folklore | — | — | `senior.ts#9:distractor` |
| customer_discovery-42 | Incomplete requirements, communication flaws and moving targets are common elicitation problems with critical consequences, project failure included | moderate | — | [45][4] | `senior.ts#10:key` |
| customer_discovery-43 | Stated intentions only partly predict behavior: a medium-to-large change in intention produces a small-to-medium change in behavior | strong | — | [46][47][48] | `junior.ts#3:key` |
| customer_discovery-44 | A prospective user who says they would use or buy the product will use or buy it | folklore | — | — | `junior.ts#3:distractor` |
| customer_discovery-45 | Training entrepreneurs to state hypotheses and test them rigorously improved performance and raised idea termination and pivots, in randomized trials with 116 and 759 firms | strong | — | [49][50][51] | `staff.ts#7:key` |
| customer_discovery-46 | Scientifically trained entrepreneurs terminate projects because they recognize project value more accurately, and over five years the control group catches up on terminations | moderate | — | [51] | `staff.ts#8:key` |
| customer_discovery-47 | A theory-and-evidence approach gave higher economic performance than an evidence-only approach in a field experiment | moderate | — | [52] | `staff.ts#9:key` |
| customer_discovery-48 | Lean startup practice works as its model predicts: hypothesis formulation, probing and idea convergence link up, and lean startup capability relates to performance | moderate | — | [53][54] | `staff.ts#10:key` |
| customer_discovery-49 | A starting value that the analyst suggests during elicitation biases the preferences that a stakeholder states, and counter-anchors or no anchors reduce the bias | moderate | — | [55][56] | `mid.ts#10:key` |
| customer_discovery-50 | Asking why five times reliably finds the root cause of a problem | folklore | — | — | `junior.ts#10:distractor` |
| customer_discovery-51 | In 91 industrial 5 Whys cases, 22 percent failed to identify a root cause, 48 percent lacked a proper cause-and-effect chain, and only 40 percent eliminated the root cause | moderate | — | [57][58] | `junior.ts#10:key` |
| customer_discovery-52 | Unstructured open conversation is the most effective way to elicit requirements | folklore | — | — | `junior.ts#1:distractor`, `mid.ts#2:distractor` |
| customer_discovery-53 | A novice interviewer improves with practice alone | folklore | — | — | `junior.ts#6:distractor`, `mid.ts#6:distractor` |
| customer_discovery-54 | The number of validation interviews a startup runs predicts its performance | unsupported | — | — | — |

## Research log

| Pass | Date | Level reached | Queries | Added |
|---|---|---|---|---|
| 1 | 2026-12-19 | L1 | 10 | QUIZ-981. Landscape: elicitation technique, interview mistakes, analyst knowledge, stakeholders, user involvement, observation, prototyping, cost of late defects, problem formulation and RE problems. 40 claims enumerated |
| 2 | 2026-12-19 | L2 | 18 | QUIZ-981. Every claim graded. Four belief-aimed queries (practitioner beliefs, stated intentions, tacit knowledge, 5 Whys) and four claim queries. 14 claims added, 11 folklore rows in all |

### Queries already run

Verbatim, so a later pass can target what these did not reach.

- `requirements elicitation techniques effectiveness systematic review`
- `requirements elicitation interview mistakes analysts empirical study`
- `cost to fix requirements defects increases later in lifecycle empirical evidence`
- `user involvement and system success meta-analysis`
- `analyst domain knowledge effect on requirements elicitation interviews experiment`
- `stakeholder identification requirements engineering missing stakeholders consequences`
- `NaPiRE requirements engineering problems causes effects project failure survey`
- `problem formulation solving the wrong problem decision makers empirical`
- `ethnography observation requirements elicitation work practice what users say versus do`
- `prototyping requirements elicitation effect on requirements quality experiment`
- `practitioner beliefs about requirements engineering compared with empirical evidence`
- `purchase intentions predict actual purchase behavior meta-analysis intention-behavior gap`
- `lean startup customer development hypothesis testing startup performance empirical evidence`
- `tacit knowledge stakeholders cannot articulate needs requirements elicitation`
- `scientific approach entrepreneurial decision making randomized control trial`
- `user proxies surrogate customer representatives versus actual end users requirements mismatch`
- `cognitive biases in requirements engineering confirmation bias anchoring elicitation empirical`
- `five whys root cause analysis effectiveness critique evidence`

## Grading notes

The rows below need a reason that the grade alone does not give.

- **`-17` folklore.** `[18]` names the belief as a widespread assumption and
  finds no effect of experience in unfamiliar domains. `[1]` found analyst
  experience not relevant. `-16` is the correction.
- **`-21` contested.** `[21]` found some support for the mixed team. `[22]`
  found no effect of the mix by itself, and an effect only together with
  educational background.
- **`-25` folklore.** `[24]` and `[23]` report that stakeholder
  identification is viewed as a self-evident task in which direct users and
  the development team are the only stakeholders. `-22` and `-23` correct it.
- **`-27` folklore.** `[27]` reports that business customers stand in for end
  users in agile inceptions, and that the software then misses the needs of the
  actual users. `-26` is the correction.
- **`-29` folklore.** `[4]`, `[29]`, `[35]` and `[36]` all contradict it.
  `-28` and `-34` are the corrections.
- **`-33` folklore.** `[30]` calls user involvement a double-edged sword that
  causes more problems than benefits when it is not managed. `[33]` finds that
  participation alone is not sufficient. `-31` is the correction.
- **`-36` contested.** `[38]` measured system-test defects at 4.88 times the
  cost of unit-test defects in one project. `[39]` and `[40]` report
  escalation in spacecraft-class systems and in late missed requirements.
  `[41]` found no delayed issue effect in 171 projects, and `[42]` found that
  the gap is not always an order of magnitude. Project type decides.
- **`-37` folklore.** `[41]` names the delayed issue effect as a common rule
  of thumb and finds no evidence for it in its data. The 50-to-200 figure
  traces to one 1988 report. No query returned a study that measured a
  100-times ratio.
- **`-41` folklore.** `[59]` records a belief among managers that they know
  the root cause before any formal formulation. `[44]` finds that managers
  routinely overlook relevant causes. `-39` is the correction.
- **`-43` strong.** Three meta-analyses agree. `[48]` adds that
  entrepreneurial intentions explain 17 percent of the variance in behavior,
  against the 37 percent commonly cited. The populations are general, not
  software buyers.
- **`-44` folklore.** `-43` contradicts it. `[60]`, an exploratory study of
  16 software startups, found that paying customers before the product, not
  interest signals, marked the stronger startups.
- **`-45` strong.** Two randomized trials (116 and 759 firms) and a follow-up
  with 382 entrepreneurs agree on the direction. The firms are startups in
  Italy and Europe, not engineers on a customer site.
- **`-50` folklore.** `[58]` reports that the popularity of 5 Whys is not the
  result of evidence that it works. `[57]` measured how often it fails.
- **`-51` moderate.** One descriptive study of 91 production cases, backed by
  the critique in `[58]`. The cases are manufacturing defects.
- **`-52` folklore.** `-01`, `-04` and `-05` contradict it.
- **`-53` folklore.** `[10]` found that students did not improve across three
  interviews without targeted feedback. `-11` is the correction.
- **`-54` unsupported.** Only `[60]` spoke to it, with 16 startups and an
  exploratory design. It found no relation between the number of validation
  events and performance. One small study cannot grade the claim either way.

## Open gaps

**Pass 3 is the L3 boundary pass.** It must give every `strong` and `moderate`
row a boundary. The rows that most need one:

- **`-01` to `-09`, technique rows.** Most primary studies used students in a
  lab with a role-played customer. The pass must look for field studies with
  professional analysts and real customers.
- **`-30` and `-31`, user involvement.** The meta-analyses cover information
  systems from 1980 to 2012. The pass must look for evidence from embedded,
  on-site work after 2015.
- **`-43` and `-45`.** These rows come from psychology and entrepreneurship.
  The pass must look for studies of enterprise buyers and of pilot customers.

**Subjects with no claim yet.** A forward deployment engineer works with a
customer that already pays. No query reached that setting directly. Pass 3
must try:

- elicitation in consulting, professional services and solution engineering
- requirements for integration with legacy systems at the customer site
- the effect of developer site visits and embedded engineers on outcomes
- interview question design: open against closed questions, and hypothetical
  against past-behavior questions
- stakeholder conflict and requirements negotiation, kept apart from the
  leadership bank's style questions

**What the queries returned and this ledger did not grade.** LLM-assisted
elicitation, simulated users and AI-generated personas belong to `agent_specs`.
Agile requirements practice, user story quality and backlog work belong to
`agile`. Incident root cause analysis belongs to `observability`. Crowd-based
elicitation and app-review mining returned results, but they do not fit work
on one customer site, so this ledger left them out.

No bank exists yet. `domain/src/customer-discovery-questions/` is the target of
a later ticket. The ledger holds 40 keyable claims for its 40 questions.

## Sources

1. [Effectiveness of Requirements Elicitation Techniques: Empirical Results Derived from a Systematic Review](https://consensus.app/papers/details/w:d1900857-271d-485c-8e27-89ad99813684/?utm_source=claude_desktop) (A.M. Davis, Óscar Dieste, and 3 others, 2006, IEEE International Requirements Engineering Conference (RE))
2. [Systematic review and aggregation of empirical studies on elicitation techniques](https://consensus.app/papers/details/w:ad726987-03ca-4e4f-b4b6-5f0abc4cec92/?utm_source=claude_desktop) (Óscar Dieste and Natália Juristo, 2010, IEEE Transactions on Software Engineering)
3. [Requirements elicitation techniques: a systematic literature review based on the maturity of the techniques](https://consensus.app/papers/details/w:76eadc92-78c9-47f1-a347-ea2728bc5f97/?utm_source=claude_desktop) (Carla Pacheco, Iván García, and Miryam Reyes, 2018, IET Software)
4. [The state-of-practice in requirements elicitation: an extended interview study at 12 companies](https://consensus.app/papers/details/w:cdfc0ef7-e35b-4bf5-976a-000d9c9fd1ef/?utm_source=claude_desktop) (Cristina Palomares, Xavier Franch, and 4 others, 2021, Requirements Engineering)
5. [Requirements elicitation methods based on interviews in comparison: A family of experiments](https://consensus.app/papers/details/w:3fa39f10-c478-480a-ac7f-573459bbf7f4/?utm_source=claude_desktop) (Silvia Rueda, José Ignacio Panach, and Damiano Distante, 2020, Information and Software Technology)
6. [Loud and Interactive Paper Prototyping in Requirements Elicitation: What is it Good for?](https://consensus.app/papers/details/w:041ced54-7aa6-40e4-b921-da711395e17c/?utm_source=claude_desktop) (Zahra Shakeri Hossein Abad, Sania Moazzam, and 4 others, 2018, IEEE International Workshop on Empirical Requirements Engineering (EmpiRE))
7. [An empirical experiment of a usability requirements elicitation method to design GUIs based on interviews](https://consensus.app/papers/details/w:20c23900-88a7-4de3-9be5-35afb9241091/?utm_source=claude_desktop) (Yeshica Isela Ormeño, José Ignacio Panach, and Óscar Pastor, 2023, Information and Software Technology)
8. [Improving requirements elicitation: an empirical investigation of procedural prompts](https://consensus.app/papers/details/w:7f946615-8820-4a6a-8c74-2d5fd1424f08/?utm_source=claude_desktop) (Mitzi G. Pitts and Glenn J. Browne, 2007, Information Systems Journal)
9. [How do requirements evolve during elicitation? An empirical study combining interviews and app store analysis](https://consensus.app/papers/details/w:52e7a6c5-5882-4472-862b-6d0b78b6eac6/?utm_source=claude_desktop) (Alessio Ferrari, Paola Spoletini, and Sourav Debnath, 2022, Requirements Engineering)
10. [Teaching requirements elicitation interviews: an empirical study of learning from mistakes](https://consensus.app/papers/details/w:1e1a9b03-6710-4d77-964a-dcfe93249759/?utm_source=claude_desktop) (Muneera Bano, Didar Zowghi, and 3 others, 2019, Requirements Engineering)
11. [Learning from Mistakes: An Empirical Study of Elicitation Interviews Performed by Novices](https://consensus.app/papers/details/w:c241b962-2283-4e71-91e2-7e8ed453bc1a/?utm_source=claude_desktop) (Muneera Bano, Didar Zowghi, and 3 others, 2018, IEEE International Requirements Engineering Conference (RE))
12. [Common Mistakes of Student Analysts in Requirements Elicitation Interviews](https://consensus.app/papers/details/w:c1ef95ee-f96e-47d8-9418-db9e974bcc03/?utm_source=claude_desktop) (Beatrice Donati, Alessio Ferrari, and 2 others, 2017, Lecture notes in computer science)
13. [Learning Requirements Elicitation Interviews with Role-Playing, Self-Assessment and Peer-Review](https://consensus.app/papers/details/w:e5b6afab-e8ef-4c88-aec4-8a6e0f1391db/?utm_source=claude_desktop) (Alessio Ferrari, Paola Spoletini, and 2 others, 2019, IEEE International Requirements Engineering Conference (RE))
14. [Interview Review: An Empirical Study on Detecting Ambiguities in Requirements Elicitation Interviews](https://consensus.app/papers/details/w:2b2b2bfc-1713-4944-9e13-4febd7082059/?utm_source=claude_desktop) (Paola Spoletini, Alessio Ferrari, and 3 others, 2018, Lecture notes in computer science)
15. [Interview Review: Detecting Latent Ambiguities to Improve the Requirements Elicitation Process](https://consensus.app/papers/details/w:877770b5-e8f8-4cf4-aaeb-17fdf208a38b/?utm_source=claude_desktop) (Alessio Ferrari, Paola Spoletini, and 3 others, 2017, IEEE International Requirements Engineering Conference (RE))
16. [Ambiguity as a resource to disclose tacit knowledge](https://consensus.app/papers/details/w:faae6771-6f18-42c8-bd2d-6068108604bc/?utm_source=claude_desktop) (Alessio Ferrari, Paola Spoletini, and Stefania Gnesi, 2015, IEEE International Requirements Engineering Conference (RE))
17. [Visibility of Domain Elements in the Elicitation Process Interviews: A Family of Empirical Studies](https://consensus.app/papers/details/w:40056ee2-d27f-4c63-8913-591a8938f3fc/?utm_source=claude_desktop) (Alejandrina M. Aranda, Óscar Dieste, and 2 others, 2026, IEEE Transactions on Software Engineering)
18. [Effect of Requirements Analyst Experience on Elicitation Effectiveness: A Family of Quasi-Experiments](https://consensus.app/papers/details/w:6275b05b-0e91-4ac1-8e6e-22a05486b2b5/?utm_source=claude_desktop) (Alejandrina M. Aranda, Óscar Dieste, and 2 others, 2022, IEEE Transactions on Software Engineering)
19. [Effect of Domain Knowledge on Elicitation Effectiveness: An Internally Replicated Controlled Experiment](https://consensus.app/papers/details/w:8cdee851-2987-4222-a1e6-0c1c3d4ba354/?utm_source=claude_desktop) (Alejandrina M. Aranda, Óscar Dieste, and Natália Juristo, 2015, IEEE Transactions on Software Engineering)
20. [The role of domain knowledge in requirements elicitation via interviews: an exploratory study](https://consensus.app/papers/details/w:c47be3ef-8bc2-4079-b3fb-0c0b07694749/?utm_source=claude_desktop) (Irit Hadar, Pnina Soffer, and Keren Kenzi, 2012, Requirements Engineering)
21. [The impact of domain knowledge on the effectiveness of requirements idea generation during requirements elicitation](https://consensus.app/papers/details/w:d150659b-a7c4-4471-b1a0-6a22ecf56e56/?utm_source=claude_desktop) (Ali Niknafs and Daniel M. Berry, 2012, IEEE International Requirements Engineering Conference (RE))
22. [The impact of domain knowledge on the effectiveness of requirements engineering activities](https://consensus.app/papers/details/w:5de1d125-bc38-4efd-b527-d65718243b94/?utm_source=claude_desktop) (Ali Niknafs and Daniel M. Berry, 2016, Empirical Software Engineering)
23. [A systematic literature review of stakeholder identification methods in requirements elicitation](https://consensus.app/papers/details/w:450e84a1-5ab6-41d3-b184-f08ffeacf003/?utm_source=claude_desktop) (Carla Pacheco and Iván García, 2012, Journal of Systems and Software)
24. [A Comparative Systematic Analysis of Stakeholder’s Identification Methods in Requirements Elicitation](https://consensus.app/papers/details/w:5f7e10ca-8bd0-47d2-8434-536c6d4a6625/?utm_source=claude_desktop) (Fahim Muhammad Khan, Javed Ali Khan, and 4 others, 2022, IEEE Access)
25. [Requirements - Understanding project sociology by modeling stakeholders](https://consensus.app/papers/details/w:50c9d084-aa8a-4e7b-a7f7-52eb75cf50e2/?utm_source=claude_desktop) (Ian F. Alexander and Suzanne Robertson, 2004, IEEE Software)
26. [Stakeholders Selection Model for Software Requirements Elicitation](https://consensus.app/papers/details/w:cddafaf4-03d1-4a00-8061-4d07cb5802b8/?utm_source=claude_desktop) (Fares Anwar and Rozilawati Razali, 2016, American Journal of Applied Sciences)
27. [Investigating Problem Definition and End-User Involvement in Agile Projects that Use Lean Inceptions](https://consensus.app/papers/details/w:7ba95421-83a5-4afe-9cff-bf945316a880/?utm_source=claude_desktop) (Bruna Ferreira, Marcos Kalinowski, and 4 others, 2021, Brazilian Symposium on Software Quality (SBQS))
28. [Requirements Perception Gap across Stakeholders: A Comparative Survey of Aged Care Digital Health Software](https://consensus.app/papers/details/w:980fc7de-f890-4081-81fc-7ccdd27bb8f4/?utm_source=claude_desktop) (Yuqing Xiao, John C. Grundy, and 2 others, 2026, arXiv)
29. [Requirements Engineering Issues Experienced by Software Practitioners: A Study on Stack Exchange](https://consensus.app/papers/details/w:51114b41-9358-4688-88ca-7e4e58a569c3/?utm_source=claude_desktop) (Sávio Freire, Felipe Gomes, and 6 others, 2023, Lecture notes in computer science)
30. [A systematic review on the relationship between user involvement and system success](https://consensus.app/papers/details/w:06835ba4-139d-495f-b810-3411cee8d907/?utm_source=claude_desktop) (Muneera Bano and Didar Zowghi, 2014, Information and Software Technology)
31. [The effect of user engagement on system success: A meta-analytical integration of research findings](https://consensus.app/papers/details/w:0a3f43c5-2d13-4e5e-b741-0b35cea95519/?utm_source=claude_desktop) (Mark I. Hwang and Ron G. Thorn, 1999, Information & Management)
32. [Understanding the Influence of User Participation and Involvement on System Success – a Systematic Mapping Study](https://consensus.app/papers/details/w:c3eaf7e0-50a0-49be-aa63-55e4ba59d49f/?utm_source=claude_desktop) (Ulrike Abelein and Barbara Paech, 2013, Empirical Software Engineering)
33. [The Role of User Participation in Information Systems Development: Implications from a Meta-Analysis](https://consensus.app/papers/details/w:a25c9e3f-c0b4-4f27-81c2-5618ef7e3ed0/?utm_source=claude_desktop) (Jun He and William Richard King, 2008, Journal of Management Information Systems)
34. [Factors affecting the success of management support systems: analysis and meta-analysis](https://consensus.app/papers/details/w:3fa38dc1-7eda-4b8a-9da3-6f3f1f1401b7/?utm_source=claude_desktop) (Maarten Gelderman, 1995, RePEc: Research Papers in Economics (preprint))
35. [Using ethnography in contextural design](https://consensus.app/papers/details/w:f26c13b5-1200-485b-a8b4-b542ea2189ce/?utm_source=claude_desktop) (Jesper Simonsen and Finn Kensing, 1997, Communications of the ACM)
36. [Knowns and Unknowns: An Experience Report on Discovering Tacit Knowledge of Maritime Surveyors](https://consensus.app/papers/details/w:a634c743-84b0-45c5-8205-af2dcb96e1d9/?utm_source=claude_desktop) (Tor Thorsrud Sporsem, Morten Hatling, and 2 others, 2023, Lecture notes in computer science)
37. [Identifying Key Factors for Using Ethnography in Software Requirements Elicitation: A Systematic Literature Review](https://consensus.app/papers/details/w:fbc8867d-4a3d-4e01-aadc-d2163157c9bc/?utm_source=claude_desktop) (Midguet Arturo García-Torres, Jorge Octavio Ocharán-Hernández, and 2 others, 2024, International Conference in Software Engineering Research and Innovation (CONISOFT))
38. [Analyzing Factors of Defect Correction Effort in a Multi-Vendor Information System Development](https://consensus.app/papers/details/w:f87a76b4-7473-4eb9-b298-fcc3e9cc9f05/?utm_source=claude_desktop) (Tomoko Matsumura, Shuji Morisaki, and 2 others, 2008, Journal of Computer Information Systems)
39. [8.4.2 Error Cost Escalation Through the Project Life Cycle](https://consensus.app/papers/details/w:9f493c15-feaf-46ea-8fe4-f4fbf91d0d4b/?utm_source=claude_desktop) (Bill R. Haskins, Jonette Stecklein, and 4 others, 2004, INCOSE International Symposium)
40. [Relative impact of early versus late design decisions in systems development](https://consensus.app/papers/details/w:f20d6a68-a6d3-4c4d-9f75-d7268564d675/?utm_source=claude_desktop) (James Tan, Kevin N. Otto, and Kristin Lee Wood, 2017, Design Science)
41. [Are delayed issues harder to resolve? Revisiting cost-to-fix of defects throughout the lifecycle](https://consensus.app/papers/details/w:226429a1-630b-41bc-b913-5e85ba7d03c3/?utm_source=claude_desktop) (Tim Menzies, William R. Nichols, and 2 others, 2016, Empirical Software Engineering)
42. [Costs and benefits of early defect detection: experiences from developing client server and host applications](https://consensus.app/papers/details/w:816556af-fc7a-42df-89be-25212ebefc0d/?utm_source=claude_desktop) (Rudolf van Megen and Dirk B. Meyerhoff, 1995, Software Quality Journal)
43. [We’re only human - An exploratory study of biases and strategic problem formulation performance](https://consensus.app/papers/details/w:008aaad1-72e0-4a53-b18a-c251ef3b3205/?utm_source=claude_desktop) (Bruce A. Heiman and Pia Hurmelinna‐Laukkanen, 2023, Innovation)
44. [Getting to the Root of Things: The Role of Epistemic Motivation and Construal Levels in Strategic Problem Formulation](https://consensus.app/papers/details/w:998e4ec0-4e23-4143-b084-c937dfa1c20f/?utm_source=claude_desktop) (Chan Hyung Park and Markus Baer, 2022, Strategy Science)
45. [Agile Requirements Engineering in Practice: Status Quo and Critical Problems](https://consensus.app/papers/details/w:30e3bdb2-e4cf-496a-8ecd-f906de43ca4b/?utm_source=claude_desktop) (Stefan Wagner, Daniel Méndez, and 2 others, 2018, CLEI electronic journal)
46. [Does changing behavioral intentions engender behavior change? A meta-analysis of the experimental evidence.](https://consensus.app/papers/details/w:5a54ce74-12e5-4150-94a3-9ec9efcf2cb4/?utm_source=claude_desktop) (Thomas Llewelyn Webb and Paschal Sheeran, 2006, Psychological Bulletin)
47. [The Intention–Behavior Gap](https://consensus.app/papers/details/w:3b4a3783-15a7-4b3a-92a8-ad52d79acb47/?utm_source=claude_desktop) (Paschal Sheeran and Thomas Llewelyn Webb, 2016, Social and Personality Psychology Compass)
48. [The relationship between entrepreneurial intention and behavior: A meta-analytic review](https://consensus.app/papers/details/w:9c57c9d5-94ae-4ba9-bb79-2daf6eb92eb0/?utm_source=claude_desktop) (Ean Tsou, Piers Steel, and Oleksiy Osiyevskyy, 2023, The International Journal of Entrepreneurship and Innovation)
49. [A Scientific Approach to Entrepreneurial Decision Making: Evidence from a Randomized Control Trial](https://consensus.app/papers/details/w:2d484d62-dc8c-4188-91ce-34c987b99358/?utm_source=claude_desktop) (Arnaldo Camuffo, Alessandro Cordova, and 2 others, 2019, Management Science)
50. [A scientific approach to entrepreneurial decision‐making: Large‐scale replication and extension](https://consensus.app/papers/details/w:0cc44dd6-e0c5-464e-b7a9-067273c6be15/?utm_source=claude_desktop) (Arnaldo Camuffo, Alfonso Gambardella, and 4 others, 2024, Strategic Management Journal)
51. [Scientific decision-making, project selection and longer-term outcomes](https://consensus.app/papers/details/w:a737470d-22cd-4c28-972a-8a25e147dd2e/?utm_source=claude_desktop) (Andrea Coali, Alfonso Gambardella, and Elena Novelli, 2024, Research Policy)
52. [Does a Theory-of-Value Add Value? Evidence from a Randomized Control Trial with Tanzanian Entrepreneurs](https://consensus.app/papers/details/w:4d970830-7fd4-400c-82ed-de72b6905771/?utm_source=claude_desktop) (Rajshree Agarwal, Francesca Bacco, and 8 others, 2025, Organization Science)
53. [The lean startup method: Early‐stage teams and hypothesis‐based probing of business ideas](https://consensus.app/papers/details/w:a438fc42-35d3-428b-8d86-c44410191db2/?utm_source=claude_desktop) (Michael Leatherbee and Riitta Katila, 2020, Strategic Entrepreneurship Journal)
54. [Lean Startup: Operationalizing Lean Startup Capability and testing its performance implications](https://consensus.app/papers/details/w:20210f07-a89f-43d0-8f45-bb8c99d65757/?utm_source=claude_desktop) (Rainer Harms and Mario Schwery, 2019, Journal of Small Business Management)
55. [Anchoring Bias in Value Function Elicitation Within Multiattribute Value Theory](https://consensus.app/papers/details/w:35f93817-1701-4b7d-a461-0145e938c1e9/?utm_source=claude_desktop) (Geqie Sun, Maarten Kroesen, and Jafar Rezaei, 2025, Decision Analysis)
56. [Anchoring Bias in the Tradeoff Procedure Within Multi‐Attribute Value Theory](https://consensus.app/papers/details/w:000a4d50-f9ac-4022-9bf8-0d1984052727/?utm_source=claude_desktop) (Geqie Sun, Maarten Kroesen, and Jafar Rezaei, 2026, Journal of Behavioral Decision Making)
57. [Unlocking insights: evaluating 5Whys methodology for root cause analysis and employee problem-solving skills in 91 case studies](https://consensus.app/papers/details/w:6d35ac23-a942-4dd4-b600-e65b6e60fcdd/?utm_source=claude_desktop) (Mohammad Al-Rifai, 2025, International Journal of Lean Six Sigma)
58. [The problem with ‘5 whys’](https://consensus.app/papers/details/w:b32ceb9d-adde-4e2f-8170-9da9ce5fe4b4/?utm_source=claude_desktop) (Alan J. Card, 2016, BMJ Quality & Safety)
59. [Exploring Problem Finding and Formulation in Innovation Strategy: A Qualitative Study](https://consensus.app/papers/details/w:7d358fda-48a3-464e-8173-6dcad78e914b/?utm_source=claude_desktop) (Carla Fonseca, Leandro Pereira, and 2 others, 2026, Journal of the Knowledge Economy)
60. [Validate Before You Build: Exploring Pre-MVP Evidence Levels—Not Quantity—And Startup Performance in Early-Stage Software Ventures](https://consensus.app/papers/details/w:98a94b8b-5ffd-4917-9aed-aa15df523c64/?utm_source=claude_desktop) (Frédéric Pattyn, Yannick Dillen, and Peter Goetz, 2026, Computers)
