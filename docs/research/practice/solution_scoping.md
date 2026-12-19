# Solution Scoping: Practice Evidence

- **Area:** `solution_scoping`
- **Banks:** `domain/src/solution-scoping-questions/{junior,mid,senior,staff}.ts`
- **Maturity:** L2
- **Passes:** 2
- **Last researched:** 2026-12-19

This area was opened on 2026-12-19 by QUIZ-983, for the Solution Scoping branch
of the Forward Deployment Engineer track (E69). A forward deployment engineer
works with a customer on site and must scope a solution: give an estimate that
becomes a price or a promise, negotiate what is in and out, choose to build or
to buy, and decide when a proof of concept is enough and when a production build
is necessary. The ledger lists all four tiers, because a new track starts every
player at the entry tier.

**The overlap line (ADR 0003), drawn before any claim was graded.**

- **`agile` keeps how an estimate is produced inside a team.** The agile ledger
  grades estimation techniques and the biases of the estimator: expert-based
  estimation (`agile-17`), planning poker (`agile-18`, `-19`, `-22`, `-23`,
  `-60`, `-61`), story points and velocity (`agile-71` to `-76`), anchoring and
  estimate reliability (`agile-102` to `-108`), and the Cone of Uncertainty (in
  its `## Open gaps`). It also keeps the selection of stories into a sprint
  (`agile-111`) and customer collaboration inside an agile team (`agile-03`,
  `agile-135`). This ledger grades what happens to an estimate after it becomes
  a price, a bid or a contract, and the overrun distribution of the projects
  that result. The bidding claims (`-25` to `-28`) are about the format of the
  procurement process that a client runs, not about the anchoring of one
  estimator.
- **`customer_discovery` keeps problem interviews, requirement elicitation and
  finding the real user.** This ledger starts when a requirement exists and its
  cost, its priority or its change is negotiated with the customer.

## Claims ledger

| ID | Claim | Grade | Boundary | Sources | Questions |
|---|---|---|---|---|---|
| solution_scoping-01 | IT project cost overruns follow a power-law distribution: most projects overrun a little, and a fat tail of projects overrun by extreme amounts | moderate | 5,392 projects. A plan that assumes a normal distribution of overruns underestimates the probability of a very large overrun | [3][4] | `senior.ts#1:key` |
| solution_scoping-02 | IT projects have a fatter cost-overrun tail than any of 22 other project types, and IT is the only type whose tail parameter implies an unbounded mean | moderate | One research group across two papers. The authors name bespoke work and fast decisions as likely causes, which their data does not prove | [4] | `senior.ts#2:key` |
| solution_scoping-03 | Requirements volatility significantly increases schedule overrun and cost overrun in software projects | moderate | Survey-based. Frequent communication between users and developers was associated with more stable requirements | [2][70] | `junior.ts#3:key` |
| solution_scoping-04 | Change requests that the client starts correlate with software defects, and design changes made during coding, testing or after release relate to high-severity defects | moderate | Four e-commerce projects with 30 releases | [42] | `mid.ts#2:key` |
| solution_scoping-05 | The factors that cause scope creep are negatively associated with software project success | moderate | Software SMEs, survey with structural equation modelling after a literature review and expert interviews | [1] | `mid.ts#1:key` |
| solution_scoping-06 | A requirement or design issue that is found late costs about 100 times more to fix than the same issue found early | folklore | Recorded as a common belief in [41]. The largest test, 171 projects in [40], found no consistent delayed-issue effect | — | `junior.ts#1:distractor` |
| solution_scoping-07 | Across 171 projects from 2006 to 2014, the effort to resolve an issue in a later phase was not consistently or substantially greater than the effort soon after the issue was introduced | moderate | The authors say that the effect can still occur in some kinds of project. It is not a constant across all projects | [40] | `junior.ts#1:key` |
| solution_scoping-08 | About 70 percent of software projects fail, as the CHAOS reports show | folklore | [20] traces the belief to one source. [17], [18] and [19] find the CHAOS method biased toward failed projects and the figures much higher than other surveys | — | `junior.ts#2:distractor` |
| solution_scoping-09 | Independent surveys find that most software projects deliver, and that the cancellation rate is well below the rate in the CHAOS reports | moderate | [17]: global web survey of IT departments in 2005 and 2007. [22]: 320 projects, 48 percent successful and 7 percent failed. The overall failure rate is still high for an applied discipline | [17][22] | `junior.ts#2:key` |
| solution_scoping-10 | The 1994 CHAOS figure of a 189 percent average cost overrun is far higher than other estimation surveys report, and its sample was probably biased toward failed projects | strong | Three independent critiques agree. None of them supplies a replacement figure for all projects | [18][19][20] | `senior.ts#3:key` |
| solution_scoping-11 | A cancelled software project is a failed project | folklore | [21] argues that many projects are correctly stopped when their original assumptions change. This is a commentary, not a measurement | — | — |
| solution_scoping-12 | Large IT projects succeed less often than medium-sized ones | moderate | [22]: success falls as size rises. [67]: medium projects did better than both small and large ones in military IT | [22][67] | `junior.ts#8:key` |
| solution_scoping-13 | Practitioners and literature reviews rank non-technical factors, such as clear requirements, client involvement and realistic schedules and budgets, above technical factors as software project success factors | moderate | Perceived success factors, not measured effects. [23]: non-technical factors are 94 percent of the factors across 43 articles | [23][24] | `junior.ts#6:key` |
| solution_scoping-14 | Fixed-price contracts carry a higher risk of software project failure than time-and-materials contracts | contested | [9] finds a higher failure risk under fixed price in two datasets. [10] finds higher quality under fixed price at one offshore vendor. [11] finds lower cost under hourly payment but no better process or product | [9][10][11] | — |
| solution_scoping-15 | The difference in outcome between contract types is explained by how the provider is selected, how the client takes part, the use of agile practices and benefit management, not by the contract type alone | moderate | Norwegian public-sector projects in the second study of [9] | [9][66] | `senior.ts#6:key` |
| solution_scoping-16 | A fixed-price contract protects the client, because the provider carries the cost risk | folklore | [9] relates fixed price to a higher failure risk, and [16] relates more provider risk to less successful projects | — | `mid.ts#4:distractor` |
| solution_scoping-17 | When a contract puts more of the overrun risk on the provider, projects are less successful, the provider focuses less on client benefit and the client spends more effort on administration | moderate | [16]: 24 professionals compared target-price contracts with and without a cap on risk sharing | [16][9] | `mid.ts#4:key` |
| solution_scoping-18 | An offshore vendor staffed fixed-price projects with better-trained people and delivered higher quality on them than on time-and-materials projects | moderate | 100 projects at one Indian vendor | [10] | — |
| solution_scoping-19 | Contracts whose type matches the transaction, for example time-and-materials when requirements are uncertain, are less likely to overrun budget than contracts that do not match | moderate | Application service provider contracts | [15] | `mid.ts#3:key` |
| solution_scoping-20 | Clients choose fixed-price contracts more often when knowledge specificity is low and task scope is large, and project size affects the choice through how detailed the project is | moderate | [12]: 1,035 contract choices at 223 clients. [14]: one European bank's contract portfolio | [12][14] | — |
| solution_scoping-21 | An offshore vendor prefers fixed price for larger and longer projects with larger teams, and time-and-materials when the risk of staff attrition is high | moderate | 93 projects at one Indian vendor | [13] | — |
| solution_scoping-22 | In a randomized field experiment, freelancers paid by the hour delivered at lower cost than freelancers on fixed price, with no better process or product | moderate | 16 small projects. A two-hour work-sample test did not predict project performance | [11] | `mid.ts#5:key` |
| solution_scoping-23 | Selecting the lowest bidder tends to select the most over-optimistic provider and raises the risk that the project fails | strong | Consistent across a marketplace dataset [32], a real bidding round [31], a longitudinal outsourcing case [35] and 5,434 public engineering contracts [36] | [31][32][35][36] | `junior.ts#7:key` |
| solution_scoping-24 | In 785,326 small marketplace projects, choosing a bid 25 percent below the average bid raised the failure frequency by 9 percent at the same provider skill, and clients who stressed low price chose less skilled providers | moderate | Small-scale web marketplace projects | [32] | `senior.ts#4:key` |
| solution_scoping-25 | Companies that gave an early price indication from a brief, incomplete requirements description later bid about 70 percent higher on the full specification than companies that did not | moderate | One real bidding round with 35 companies | [34] | `mid.ts#6:key` |
| solution_scoping-26 | A bidding round that starts from the full specification and then asks for a reduced one produces winning prices about 40 percent lower than a round that starts from the reduced one | moderate | 30 outsourcing companies in one project | [33] | `senior.ts#5:key` |
| solution_scoping-27 | The lowest bid gives the client the best value | folklore | [32] and [31] find that low-price selection raises failure risk and selects less skilled or more over-optimistic providers | — | `junior.ts#7:distractor` |
| solution_scoping-28 | Research gives little evidence on how the component origin (in-house, commercial off-the-shelf, open source or outsourced) changes cost, time or quality | moderate | A literature review of 24 primary studies. It is a statement about the evidence, not about the options | [5] | `staff.ts#1:key` |
| solution_scoping-29 | Component sourcing decisions in industry rest mainly on expert judgment, not on the optimization methods that research proposes | moderate | [7]: 188 responses. [6]: 22 industrial cases | [7][6] | `staff.ts#2:key` |
| solution_scoping-30 | In 22 industrial cases, the final component sourcing decision was perceived negatively in nine and positively in seven | moderate | Case survey | [6] | `staff.ts#3:key` |
| solution_scoping-31 | Practitioners rank cost as the most important attribute when they select a component, and some still treat in-house development as the only option | moderate | Larger organizations with mature products were considerably more cost aware than smaller ones | [8] | `mid.ts#8:key` |
| solution_scoping-32 | Developers select open-source components by first fit, not best fit, in an ad hoc and situational way, and seldom use normative selection methods | strong | Interviews in 16 Norwegian companies [48], 16 interviews and 115 survey responses [47], 188 survey responses [7], and five open-source projects [51] | [48][47][7][51] | `staff.ts#4:key` |
| solution_scoping-33 | Library migration is common: 41 percent of 19,652 Java projects removed at least one library, and 8 to 25 percent replaced one with another | moderate | Migrations concentrate in logging, JSON, testing and web-service libraries and run mostly in one direction. [50] finds the same pattern in Java, JavaScript and Python | [49][50] | `mid.ts#7:key` |
| solution_scoping-34 | Off-the-shelf components normally do not lower the quality of the whole system | moderate | [52]: 133 projects in three countries. [57]: systematic reuse related to lower defect density in industrial studies | [52][57] | `junior.ts#5:key` |
| solution_scoping-35 | Third-party components lower the quality of the system that integrates them | folklore | [52] names this as the common expectation and finds that it does not hold | — | `junior.ts#5:distractor` |
| solution_scoping-36 | The integration effort for off-the-shelf components is commonly underestimated | moderate | [52]: still a problem in 133 projects. [56]: commercial products seldom fit without adaptation | [52][56] | `junior.ts#4:key` |
| solution_scoping-37 | A bought component plugs in, so buying removes the integration work | folklore | [55] reports a case that grew from two people for six months to five people for two years. [56] and [52] contradict it. [54] states related figures as hypotheses only | — | `junior.ts#4:distractor` |
| solution_scoping-38 | Projects that used commercial components had more difficulty estimating selection effort and following customer requirement changes than projects that used open-source components | moderate | 115 projects in Norway, Italy and Germany | [53] | `senior.ts#8:key` |
| solution_scoping-39 | Systematic software reuse relates to lower defect density and less effort to correct problems in industrial studies | moderate | Eleven observational studies, combined by vote counting. The productivity gains were found in only three | [57] | `staff.ts#5:key` |
| solution_scoping-40 | The Analytic Hierarchy Process is the most accurate technique to prioritize requirements | contested | [43] concludes that it is the most accurate and most used. [44] finds no significant accuracy difference between the techniques it tested, and manual pair-wise comparison the slowest | [43][44] | — |
| solution_scoping-41 | Most proposed requirements prioritization techniques lack evaluation in real industrial settings, and scalability is their main limit | moderate | Two literature reviews, 73 and 102 papers | [45][43] | `staff.ts#6:key` |
| solution_scoping-42 | The criteria that decide whether a requirement is implemented change in importance as the requirement moves through development | moderate | 32,139 prioritization decisions on 11,110 requirements in one completed project | [46] | `senior.ts#7:key` |
| solution_scoping-43 | Flexible scope and frequent delivery raised the success rate of contracted public-sector software projects | moderate | [66]: 35 Norwegian public-sector projects. [9] names agile practices as part of the contract-type difference | [66][9] | `mid.ts#10:key` |
| solution_scoping-44 | In outsourced projects, information exchange, joint problem solving and joint decision making between client and provider reduce cost overruns and raise success | moderate | [64]: 155 offshore projects. [65]: 60 outsourced projects, where continuous analysis had a negative effect | [64][65] | `junior.ts#10:key` |
| solution_scoping-45 | When the client knows the technologies of an outsourced project, requirements are more stable, and stable requirements improve client satisfaction and time performance | moderate | 205 US managers of outsourced IT projects | [68] | `mid.ts#9:key` |
| solution_scoping-46 | About two thirds of the features in a typical software system are rarely or never used, as research has shown | folklore | Asserted in [58] and in [59]. No measurement of a typical system came back. The direction is not contradicted, so a distractor must target the confident figure and its claimed research basis | — | — |
| solution_scoping-47 | In a seven-team experiment, prototyping produced about 40 percent less code with 45 percent less effort than specifying, with lower functionality and robustness but higher ease of use | moderate | 1984, small teams, one product of 2,000 to 4,000 instructions. Specifying produced more coherent designs that were easier to integrate | [60] | `senior.ts#10:key` |
| solution_scoping-48 | Using prototype code as production code puts product quality at risk (scalability, security, robustness) and can give stakeholders an overly positive view that pushes an early release | moderate | [61] reports this from earlier research. [60] measured lower robustness in prototyped products | [61][60] | `senior.ts#9:key` |
| solution_scoping-49 | Proofs of concept are conceptually underdefined, and the literature describes their outcomes but rarely their process | moderate | One research group. [62] is a preprint | [62][63] | `staff.ts#7:key` |
| solution_scoping-50 | Startups take on technical debt on purpose to reach a good-enough level, and trade speed to market against restructuring later | moderate | Interview and grounded-theory studies | [37][39] | `staff.ts#8:key` |
| solution_scoping-51 | Startups accumulate most of their technical debt in testing, and larger startup teams accumulate more | moderate | 86 startup cases | [38] | `staff.ts#9:key` |
| solution_scoping-52 | Technical debt in a prototype or MVP costs nothing if the product fails, because the code is thrown away | unsupported | [38] records the belief among startups. No study that tested it came back | — | — |
| solution_scoping-53 | In practice, the choice between a prototype, an MVP, a proof of concept and a wireframe as the experiment object is a collaborative decision oriented to the customer | moderate | Eight companies | [69] | `staff.ts#10:key` |
| solution_scoping-54 | Adding people to a late software project always makes it later | folklore | Simulations in [25] and [26] find that the effect depends on when people are added and on task constraints. [30] finds very few empirical studies of the law | — | `junior.ts#9:distractor` |
| solution_scoping-55 | Added staff always raise project cost, but they delay a late project only when they are added after a certain point in time and when tasks have sequential constraints | moderate | Simulation studies, not observations of real projects | [25][26] | `junior.ts#9:key` |
| solution_scoping-56 | Larger software teams produce less output per developer | contested | [27] (58 open-source projects) and [28] (117 Finnish projects, preprint) find a negative relation. [29] shows that other repository studies find a linear or super-linear relation, depending on the productivity measure | [27][28][29] | — |

## Research log

| Pass | Date | Level reached | Queries | Added |
|---|---|---|---|---|
| 1 | 2026-12-19 | L1 | 8 | Landscape of scope change, contracts, bidding, build-or-buy, prototypes and failure-rate claims |
| 2 | 2026-12-19 | L2 | 8 | 56 claims graded: 3 strong, 40 moderate, 3 contested, 9 folklore, 1 unsupported |

### Queries already run

Verbatim, so a later pass can target what these did not reach.

- `software project scope creep requirements change cost overrun empirical study`
- `build versus buy decision software COTS open source component selection empirical study`
- `throwaway prototype proof of concept software development outcomes reused in production empirical`
- `fixed-price versus time-and-materials contracts software outsourcing project outcomes empirical`
- `Standish CHAOS report software project failure rate criticism validity`
- `Brooks' law adding people to a late software project empirical evidence`
- `winner's curse software development bidding lowest price provider selection project outcome`
- `minimum viable product prototype technical debt startups production code quality`
- `cost of change curve requirements defects 100 times later phases empirical evidence myth`
- `fixed price contract client believes protects against cost overrun software risk transfer evidence`
- `requirements prioritization techniques comparison stakeholders release planning empirical evaluation`
- `how developers select open source libraries dependencies criteria empirical study`
- `percentage of software features rarely or never used by users empirical feature usage`
- `COTS off-the-shelf component integration effort underestimated problems industrial projects`
- `evolutionary versus throwaway prototyping software quality maintainability experiment`
- `client involvement during software project execution outsourcing project success empirical`

## Open gaps

### Where the folklore rows came from

Four pass-2 queries aimed at practitioner belief: the delayed-issue cost
multiplier, fixed price as client protection, the features-never-used figure,
and plug-in components. Together with the CHAOS and Brooks queries of pass 1,
they produced the nine folklore rows. Each folklore row names in its boundary
the source that records the belief or the source that contradicts it.

**`-46` is the weakest folklore row.** No measurement contradicts the direction
of the claim. Only the confident figure and its claimed research basis are
unsupported. A question that uses it as a distractor must make the figure the
error, not the idea that some features go unused.

**`-52` is graded `unsupported`, not `folklore`.** The belief is documented, but
no study that tested it came back. Do not use it in any question role.

### Thin areas for the L3 pass

- **Proofs of concept against production builds.** Only `-47` to `-49` and
  `-53` reach this subject, and `-47` is one small 1984 experiment. The L3 pass
  must look for measured outcomes of a proof of concept that became production
  code.
- **Scope negotiation with a customer.** The prioritization claims (`-40` to
  `-42`) are about techniques, not about the negotiation. Look for studies of
  scope trade-offs, change control boards and change-request pricing in
  contracted work.
- **Build or buy for software as a service.** The component claims come from
  on-premise COTS and open-source libraries. Subscription services and
  platform lock-in are not covered.
- **Contract types.** `-14` is contested. The L3 pass must find the boundary
  that decides it: project size, requirement certainty, or client capability.

### Boundaries to fill at L3

Several moderate rows rest on one study (`-04`, `-18`, `-22`, `-30`, `-45`,
`-47`, `-53`). The L3 pass must either find a second study or state the
boundary in the row. `-55` rests on simulations only.

## Sources

1. [The Impact of Scope Creep on Project Success: An Empirical Investigation](https://consensus.app/papers/details/w:82dbcd2f-bc7f-435e-a6c2-5b39f2649519/?utm_source=claude_desktop) (Bakhtawar Komal, Uzair Iqbal Janjua, and 5 others, 2020, IEEE Access)
2. [A study of the impact of requirements volatility on software project performance](https://consensus.app/papers/details/w:4a4e6082-1141-48fc-b4c9-df0f01d295cf/?utm_source=claude_desktop) (Didar Zowghi and Nurie Nurmuliani, 2003, Asia-Pacific Software Engineering Conference (APSEC))
3. [The Empirical Reality of IT Project Cost Overruns: Discovering A Power-Law Distribution](https://consensus.app/papers/details/w:6728169d-e112-4325-8f52-f7c310e90486/?utm_source=claude_desktop) (Bent Flyvbjerg, Alexander Budzier, and 4 others, 2022, Journal of Management Information Systems)
4. [The Uniqueness of IT Cost Risk: A Cross-Group Comparison of 23 Project Types](https://consensus.app/papers/details/w:e23041ae-4919-475b-918f-5b551ec98a6e/?utm_source=claude_desktop) (Bent Flyvbjerg, Alexander Budzier, and 3 others, 2025, Project Management Journal)
5. [Software component decision-making: In-house, OSS, COTS or outsourcing - A systematic literature review](https://consensus.app/papers/details/w:f8c0e9ab-4aab-46f7-882e-a8f26c0f6e44/?utm_source=claude_desktop) (Deepika Badampudi, Claes Wohlin, and Kai Petersen, 2016, Journal of Systems and Software)
6. [Choosing Component Origins for Software Intensive Systems: In-House, COTS, OSS or Outsourcing?—A Case Survey](https://consensus.app/papers/details/w:15a9bf6a-d680-44e3-8c5e-b66780a49cf5/?utm_source=claude_desktop) (Kai Petersen, Deepika Badampudi, and 8 others, 2017, IEEE Transactions on Software Engineering)
7. [Selecting Software Component Sourcing Options : Detailed Survey Description and Analysis](https://consensus.app/papers/details/w:c2b55f1b-8a5e-4f52-a628-930fc588739e/?utm_source=claude_desktop) (Markus Borg, Panagiota Chatzipetrou, and 6 others, 2018, DiVA (Blekinge Institute of Technology))
8. [Component attributes and their importance in decisions and component selection](https://consensus.app/papers/details/w:1c2db87a-3d5a-4748-89fd-d7b91b489bfc/?utm_source=claude_desktop) (Panagiota Chatzipetrou, Efi Papatheocharous, and 4 others, 2019, Software Quality Journal)
9. [Direct and indirect connections between type of contract and software project outcome](https://consensus.app/papers/details/w:2c1c4ef0-cac0-4f17-9ac2-a4923c78e555/?utm_source=claude_desktop) (Magne Jørgensen, Parastoo Mohagheghi, and Stein Grimstad, 2017, International Journal of Project Management)
10. [The Role of Contracts on Quality and Returns to Quality in Offshore Software Development Outsourcing](https://consensus.app/papers/details/w:5035283b-0084-4230-901a-2bcb41f0e72d/?utm_source=claude_desktop) (Anandasivam Gopal and Balaji R. Koka, 2010, Decision Sciences)
11. [A field experiment on trialsourcing and the effect of contract types on outsourced software development](https://consensus.app/papers/details/w:7558d328-86ff-460e-bfda-ba5767a3f122/?utm_source=claude_desktop) (Magne Jørgensen and Jon Grov, 2021, Information and Software Technology)
12. [A Knowledge-Based Perspective on Contract Choice in Application Outsourcing](https://consensus.app/papers/details/w:296a7270-d256-43f1-9318-bba467d8aa67/?utm_source=claude_desktop) (Oliver Krancher and Matthias Stuermer, 2018, Multikonferenz Wirtschaftsinformatik)
13. [Research Note —On Vendor Preferences for Contract Types in Offshore Software Projects: The Case of Fixed Price vs. Time and Materials Contracts](https://consensus.app/papers/details/w:5cce1e2c-3887-4eec-aeb8-86102f9c8375/?utm_source=claude_desktop) (Anandasivam Gopal and Konduru Sivaramakrishnan, 2008, Information Systems Research)
14. [Why project size matters for contract choice in software development outsourcing](https://consensus.app/papers/details/w:2729195b-70c1-44b6-8ad6-7f7d44fc622d/?utm_source=claude_desktop) (Lior Fink and Yossi Lichtenstein, 2014, ACM SIGMIS Database: the DATABASE for Advances in Information Systems)
15. [A Transaction Cost Perspective of the "Software as a Service" Business Model](https://consensus.app/papers/details/w:9a36bda9-80e4-4bd9-94f2-c61094fa8024/?utm_source=claude_desktop) (Anjana Susarla, Anitesh Barua, and Andrew B. Whinston, 2009, Journal of Management Information Systems)
16. [Software Development Contracts: The Impact of the Provider's Risk of Financial Loss on Project Success](https://consensus.app/papers/details/w:af0370bb-64f8-4529-8fd2-9b378fe1c6b0/?utm_source=claude_desktop) (Magne Joergensen, 2017, International Workshop on Cooperative and Human Aspects of Software Engineering (CHASE))
17. [A Replicated Survey of IT Software Project Failures](https://consensus.app/papers/details/w:39b9d095-77a7-4755-8d61-fe100f0e525e/?utm_source=claude_desktop) (Khaled El Emam and A. Güneş Koru, 2008, IEEE Software)
18. [How large are software cost overruns? A review of the 1994 CHAOS report](https://consensus.app/papers/details/w:1f5d350b-815d-40d3-90c9-5ca3d0221902/?utm_source=claude_desktop) (Magne Jørgensen and Kjetil Molokken-Ostvold, 2005, Information and Software Technology)
19. [The rise and fall of the Chaos report figures](https://consensus.app/papers/details/w:5f4a011a-9eba-47b0-a197-e20a5c64d248/?utm_source=claude_desktop) (J.L. Eveleens and Chris Verhoef, 2009, IEEE Software)
20. [IT Failure Rates - 70% or 10-15%?](https://consensus.app/papers/details/w:a0d8fab0-2d5f-4383-881b-fb8fdfe89a30/?utm_source=claude_desktop) (Robert L. Glass, 2005, IEEE Software)
21. [Project termination doesn't equal project failure](https://consensus.app/papers/details/w:518f86fa-ca2f-4d36-b4a3-7d8075737c62/?utm_source=claude_desktop) (Barry W. Boehm, 2000, Computer)
22. [Project success/failure rates in Turkey](https://consensus.app/papers/details/w:fba2a306-7a63-4bf5-8f0d-9b06cde21d6b/?utm_source=claude_desktop) (Canser Bilir and Elif Yafez, 2022, International journal of information systems and project management)
23. [Critical success factors for software projects: A comparative study](https://consensus.app/papers/details/w:9ec0f3a2-a2b2-4fb2-83fb-67387f3f2822/?utm_source=claude_desktop) (Hairul Nizam Nasir Mohd and Shamsul Sahibuddin, 2011, Scientific Research and Essays)
24. [Critical success factors in Software Development Projects](https://consensus.app/papers/details/w:6ad9326f-3e09-4744-bba0-20c8f2f5c556/?utm_source=claude_desktop) (Moketo Ephraim Bogopa and Carl Marnewick, 2022, South African Computer Journal)
25. [Brooks' law revisited: a system dynamics approach](https://consensus.app/papers/details/w:f9f8f367-f497-409c-89d4-a9acb711edc1/?utm_source=claude_desktop) (Pei Hsia, Chih‐Tung Hsu, and David Chenho Kung, 2003, IEEE Annual International Computer Software and Applications Conference (COMPSAC))
26. [The system dynamics of Brooks’ Law in team production](https://consensus.app/papers/details/w:aa98ad0d-2007-4d2b-85c1-ac83bd2743d3/?utm_source=claude_desktop) (D. Chernoguz, 2011, SIMULATION)
27. [From Aristotle to Ringelmann: a large-scale analysis of team productivity and coordination in Open Source Software projects](https://consensus.app/papers/details/w:1c146e3f-1f28-4bfa-b086-258e5e0ed340/?utm_source=claude_desktop) (Ingo Scholtes, Pavlin Mavrodiev, and Frank Schweitzer, 2015, Empirical Software Engineering)
28. [Brooks' Law Revisited: Improving Software Productivity by Managing Complexity](https://consensus.app/papers/details/w:d5e754cb-2cad-4066-a9c8-72e751d6e9fd/?utm_source=claude_desktop) (Joseph D. Blackburn, Michael A. Lapré, and Luk Noel Van Wassenhove, 2006, SSRN Electronic Journal)
29. [Big data = big insights? operationalising brooks' law in a massive GitHub data set](https://consensus.app/papers/details/w:016f2fe3-641c-443d-90fd-9a7ca54819e8/?utm_source=claude_desktop) (Christoph Gote, Pavlin Mavrodiev, and 2 others, 2022, ACM/IEEE International Conference on Software Engineering: Companion Proceedings (ICSE-Companion))
30. [A Fourth Explanation to Brooks' Law - The Aspect of Group Developmental Psychology](https://consensus.app/papers/details/w:c909938e-8c64-46cd-b2f2-ac5e44aeb35d/?utm_source=claude_desktop) (Lucas Gren, 2017, International Workshop on Cooperative and Human Aspects of Software Engineering (CHASE))
31. [Over-Optimism in Software Development Projects: "The Winner’s Curse"](https://consensus.app/papers/details/w:b19fc7a7-59c1-464f-bb28-7e484736a4bb/?utm_source=claude_desktop) (Magne Jørgensen and Stein Grimstad, 2005, International Conference on Electronics, Communications, and Computers)
32. [A strong focus on low price when selecting software providers increases the likelihood of failure in software outsourcing projects](https://consensus.app/papers/details/w:4aa5df1c-cad7-4529-90c0-3b1f9c8f26ac/?utm_source=claude_desktop) (Magne Jørgensen, 2013, International Conference on Evaluation and Assessment in Software Engineering (EASE))
33. [The effects of the format of software project bidding processes](https://consensus.app/papers/details/w:3859f75e-c0f9-4aa6-97f3-a4af2941f915/?utm_source=claude_desktop) (Magne Jørgensen, 2006, International Journal of Project Management)
34. [An empirical study of software project bidding](https://consensus.app/papers/details/w:37b0f83e-4832-4775-8c19-81fac4374454/?utm_source=claude_desktop) (Magne Jørgensen and Gunnar J. Carelius, 2004, IEEE Transactions on Software Engineering)
35. [The Winner's Curse in IT Outsourcing: Strategies for Avoiding Relational Trauma](https://consensus.app/papers/details/w:b40604ff-b5ee-4158-bdd9-1d9825b2d667/?utm_source=claude_desktop) (Thomas Kern, Leslie P. Willcocks, and Eric van Heck, 2002, California Management Review)
36. [You Get What You Pay for: An Analysis of Public Contracts for Engineering Services](https://consensus.app/papers/details/w:0e27bc39-1e07-498a-8ccc-5f626c6a1cb3/?utm_source=claude_desktop) (Caio César de Medeiros Costa, 2024, Administration & Society)
37. [Embracing Technical Debt, from a Startup Company Perspective](https://consensus.app/papers/details/w:1a9eb113-89cd-40ce-85a5-3789f6743147/?utm_source=claude_desktop) (Terese Besker, Antonio Martini, and 3 others, 2018, IEEE International Conference on Software Maintenance (ICSM))
38. [Exploration of technical debt in start-ups](https://consensus.app/papers/details/w:bc9b3102-7be3-4829-8445-97235138ebc5/?utm_source=claude_desktop) (Eriks Klotins, Michael Unterkalmsteiner, and 5 others, 2018, IEEE/ACM International Conference on Software Engineering: Software Engineering in Practice (ICSE-SEIP))
39. [Software Development in Startup Companies: The Greenfield Startup Model](https://consensus.app/papers/details/w:edb4785b-e0aa-412a-8fbe-a1888c852cbb/?utm_source=claude_desktop) (Carmine Giardino, Nicolò Paternoster, and 3 others, 2015, IEEE Transactions on Software Engineering)
40. [Are delayed issues harder to resolve? Revisiting cost-to-fix of defects throughout the lifecycle](https://consensus.app/papers/details/w:226429a1-630b-41bc-b913-5e85ba7d03c3/?utm_source=claude_desktop) (Tim Menzies, William R. Nichols, and 2 others, 2016, Empirical Software Engineering)
41. [An ounce of prevention](https://consensus.app/papers/details/w:92c6f689-081d-4980-9003-1c8e6e39b4ed/?utm_source=claude_desktop) (Steve McConnell, 2001, IEEE Software)
42. [A study to investigate the impact of requirements instability on software defects](https://consensus.app/papers/details/w:2c4da699-8240-472a-bb2a-61e56414a7f0/?utm_source=claude_desktop) (Talha Javed, M. Maqsood, and Qaiser S. Durrani, 2004, ACM SIGSOFT Software Engineering Notes)
43. [A systematic literature review on requirement prioritization techniques and their empirical evaluation](https://consensus.app/papers/details/w:47a56203-1d30-4eeb-810b-ade653980a47/?utm_source=claude_desktop) (Faiza Allah Bukhsh, Zaharah Allah Bukhsh, and Maya Daneva, 2019, Computer Standards & Interfaces)
44. [Pair-wise comparisons versus planning game partitioning—experiments on requirements prioritisation techniques](https://consensus.app/papers/details/w:f0e6893b-d6fa-409a-9532-686f8831cef9/?utm_source=claude_desktop) (Lena Karlsson, Thomas Thelin, and 3 others, 2006, Empirical Software Engineering)
45. [A systematic literature review of software requirements prioritization research](https://consensus.app/papers/details/w:8e6fde55-10e4-4383-950a-2bdd1c60f641/?utm_source=claude_desktop) (Philip Achimugu, Ali Selamat, and 2 others, 2014, Information and Software Technology)
46. [Not all requirements prioritization criteria are equal at all times: A quantitative analysis](https://consensus.app/papers/details/w:247e8692-d283-480e-b7ba-ef443013723f/?utm_source=claude_desktop) (Richard Berntsson Svensson and Richard Torkar, 2023, Journal of Systems and Software)
47. [Selecting third-party libraries: the practitioners’ perspective](https://consensus.app/papers/details/w:fdaafa9d-8e05-4ec8-ac8b-2dbd61674b7d/?utm_source=claude_desktop) (Enrique Larios Vargas, Mauricio Finavaro Aniche, and 3 others, 2020, ACM Joint European Software Engineering Conference and Symposium on the Foundations of Software Engineering (ESEC/FSE))
48. [An empirical study on selection of Open Source Software - Preliminary results](https://consensus.app/papers/details/w:e23c2911-297c-4f8b-82ec-56fef364320c/?utm_source=claude_desktop) (Øyvind Hauge, Thomas Østerlie, and 2 others, 2009, ICSE Workshop on Emerging Trends in Free/Libre/Open Source Software Research and Development (FLOSS))
49. [A large-scale empirical study on Java library migrations: prevalence, trends, and rationales](https://consensus.app/papers/details/w:43ae4083-8d81-47e6-a05d-98f7c8a1b664/?utm_source=claude_desktop) (Hao He, Runzhi He, and 2 others, 2021, ACM Joint European Software Engineering Conference and Symposium on the Foundations of Software Engineering (ESEC/FSE))
50. [Self-Admitted Library Migrations in Java, JavaScript, and Python Packaging Ecosystems: A Comparative Study](https://consensus.app/papers/details/w:d2cec4cd-68e3-459d-a4c1-bb20ff53ff6e/?utm_source=claude_desktop) (Haiqiao Gu, Hao He, and Minghui Zhou, 2023, IEEE International Conference on Software Analysis, Evolution and Reengineering (SANER))
51. [An Empirical Study on the Reuse of Third-Party Libraries in Open-Source Software Development](https://consensus.app/papers/details/w:f7452b5a-c1c4-4132-98b0-423852af06a1/?utm_source=claude_desktop) (Asimina Zaimi, Apostolos Ampatzoglou, and 7 others, 2015, Balkan Conference in Informatics)
52. [A State-of-the-Practice Survey of Risk Management in Development with Off-the-Shelf Software Components](https://consensus.app/papers/details/w:cb383402-aaa6-423c-9ad1-43bf39e5c815/?utm_source=claude_desktop) (Jingyue Li, Odd Petter N. Slyngstad, and 3 others, 2008, IEEE Transactions on Software Engineering)
53. [An Empirical Study on Off-the-Shelf Component Usage in Industrial Projects](https://consensus.app/papers/details/w:7606e35d-fa6b-4afa-b91a-9e7a92c68d32/?utm_source=claude_desktop) (Jingyue Li, Reidar Conradi, and 5 others, 2005, Lecture notes in computer science)
54. [COTS-based systems top 10 list](https://consensus.app/papers/details/w:74df0e0a-0ea8-44f2-982c-d41ef5eb8e5c/?utm_source=claude_desktop) (Victor Robert Basili and Barry W. Boehm, 2001, Computer)
55. [Management COTS Integration: Plug and Pray?](https://consensus.app/papers/details/w:c4247bc9-6900-4c98-847c-0b8d9a039b5d/?utm_source=claude_desktop) (Barry Boehm and Chris Abts, n.d., USC Center for Software Engineering technical report)
56. [Lessons Learned Applying Commercial Off-the-Shelf Products](https://consensus.app/papers/details/w:c161f292-2ffc-4408-83db-712c42d900e9/?utm_source=claude_desktop) (Lisa Brownsword and Patrick R. H. Place, 2000, US Dept of the Air Force)
57. [Quality, productivity and economic benefits of software reuse: a review of industrial studies](https://consensus.app/papers/details/w:a4404a50-88b9-439b-b636-3070964ca5c6/?utm_source=claude_desktop) (Parastoo Mohagheghi and Reidar Conradi, 2007, Empirical Software Engineering)
58. [Architecting to Ensure Requirement Relevance: Keynote TwinPeaks Workshop](https://consensus.app/papers/details/w:a0b39852-6b66-42aa-8425-eaf865b1e919/?utm_source=claude_desktop) (Jan Bosch, 2015, 2015 IEEE/ACM 5th International Workshop on the Twin Peaks of Requirements and Architecture)
59. [Human factors-pruning your program's unused functions](https://consensus.app/papers/details/w:3c8e65ab-3718-49b0-a596-c94cf4fe0c36/?utm_source=claude_desktop) (Kathy Potosnak, 1990, IEEE Software)
60. [Prototyping Versus Specifying: A Multiproject Experiment](https://consensus.app/papers/details/w:ff8043ab-e1e4-4ec9-9c1b-48c29e6c9853/?utm_source=claude_desktop) (Barry W. Boehm, Terence E. Gray, and Thomas Seewaldt, 1984, IEEE Transactions on Software Engineering)
61. [An empirically based model of software prototyping: a mapping study and a multi-case study](https://consensus.app/papers/details/w:3d618a7a-205c-4341-855e-dd74be9580c3/?utm_source=claude_desktop) (Elizabeth Bjarnason, Franz Lang, and Alexander Mjöberg, 2023, Empirical Software Engineering)
62. [Proof of Concept as a First-Class Architectural Decision Instrument](https://consensus.app/papers/details/w:44d1a049-61a1-4576-96e3-fddf057bb77f/?utm_source=claude_desktop) (Bruno Fernando Antognolli and Fabio Petrillo, 2026, arXiv)
63. [Proofs of Concept as First-Class Architectural Decision Instruments](https://consensus.app/papers/details/w:28ea240f-a802-4726-a26a-1bd0851183df/?utm_source=claude_desktop) (Fabio Petrillo and Bruno Fernando Antognolli, 2026, ACM/IEEE International Conference on Software Engineering: Companion Proceedings (ICSE-Companion))
64. [Offshore Information Systems Project Success: The Role of Social Embeddedness and Cultural Characteristics1](https://consensus.app/papers/details/w:c54f221f-3b53-43dc-ba15-80e9d81e76cf/?utm_source=claude_desktop) (Rai, Likoebe M. Maruping, and Viswanath Venkatesh, 2009, MIS Quarterly)
65. [Agile Software Development Practices and Success in Outsourced Projects: The Moderating Role of Requirements Risk](https://consensus.app/papers/details/w:8203c974-2bbf-437b-93b8-7fdd62bdc6cc/?utm_source=claude_desktop) (Oliver Krancher, 2020, Lecture notes in business information processing)
66. [What Contributes to the Success of IT Projects? Success Factors, Challenges and Lessons Learned from an Empirical Study of Software Projects in the Norwegian Public Sector](https://consensus.app/papers/details/w:6a6beb7e-981d-48d3-bfa3-c98e1abda3ae/?utm_source=claude_desktop) (Parastoo Mohagheghi and Magne Jørgensen, 2017, ACM/IEEE International Conference on Software Engineering: Companion Proceedings (ICSE-Companion))
67. [The characteristics of successful military IT projects: a cross-country empirical study](https://consensus.app/papers/details/w:c2521024-24db-46b4-a09b-d24aedb63eaa/?utm_source=claude_desktop) (Helene Berg and Jonathan D. Ritschel, 2023, International journal of information systems and project management)
68. [Client Peripheral Knowledge and Outsourcing Project Outcomes](https://consensus.app/papers/details/w:4340862d-4e29-4b38-ad37-806c70fc4cf4/?utm_source=claude_desktop) (Akhilesh Bajaj, Lori N. K. Leonard, and Li Sun, 2023, Journal of Computer Information Systems)
69. [Designing experiment objects for Continuous Experimentation: An exploratory multiple-case study](https://consensus.app/papers/details/w:f1b105d7-9477-4093-811c-d5541845745f/?utm_source=claude_desktop) (Başak Amasya and Fabian Fagerholm, 2025, International Conference on Evaluation and Assessment in Software Engineering (EASE))
70. [Requirements Volatility and Its Impact on Change Effort: Evidence-based Research in Software Development Projects Return to Published Papers](https://consensus.app/papers/details/w:2b74cdaf-f97e-496a-a5ea-74056734f900/?utm_source=claude_desktop) (Unknown authors, 2006, Unknown Journal)
