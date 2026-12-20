# Pilots & Handover: Practice Evidence

- **Area:** `pilot_delivery`
- **Banks:** `domain/src/pilot-delivery-questions/{junior,mid,senior,staff}.ts`
- **Maturity:** L2
- **Passes:** 2
- **Last researched:** 2026-12-19

This area was opened on 2026-12-19 by QUIZ-987, for the Pilots & Handover
branch of the Forward Deployment Engineer track (E69). It covers the end of a
customer engagement: the success criteria of a pilot, the move from a pilot or
proof of concept to production use, the handover to a customer team, and the
knowledge transfer and documentation that a customer team uses after the
handover. The bank files do not exist yet. QUIZ-988 writes them.

No study returned names the forward deployment engineer role. The claims come
from four adjacent literatures: pilot implementation and scale-up of
information systems, software handover from development to maintenance,
the transition phase of IT outsourcing, and the move of machine learning
prototypes to production. Each boundary names the literature that the claim
comes from, so that a reader can judge the transfer to a customer engagement.

**The overlap line (ADR 0003), drawn before any claim was graded.** The ledger
that grades a claim owns its subject.

- **`devops` keeps** deployment and release practice: continuous delivery and
  deployment, release cadence, feature toggles, canary and gradual rollout,
  change approval, build pipelines and code review against post-release defects
  (`devops-01` to `-93`). This ledger grades whether a pilot becomes a system
  that a customer uses and owns. How a release is shipped is not graded here.
- **`solution_scoping` keeps** estimates, scope negotiation and build-or-buy
  decisions, in its own ledger. This ledger starts after the scope is agreed.
  The success criteria of a pilot are graded here because they decide whether
  the pilot continues, not what it costs.
- **`code_quality` keeps** code comments and readability (`code_quality-26`,
  `-53` to `-56`). Pass 2 ran one comments query and took no claim from it.
  This ledger grades documents that a receiving team uses.
- **`ai_workflow` keeps** AI explanations as an onboarding aid
  (`ai_workflow-18`). This ledger grades mentoring and tasks as transfer
  mechanisms.
- **`vibe_coding` keeps** the fitness for production of applications built
  from prompts. `-42` and `-43` here grade the move of a machine learning
  notebook prototype, which a developer wrote and reads.

## Claims ledger

| ID | Claim | Grade | Boundary | Sources | Questions |
|---|---|---|---|---|---|
| pilot_delivery-01 | Many technology pilots do not scale up, spread or last, and programs with complexity in several domains rarely, if ever, became part of routine service | strong | Health and care technology. Six programs followed for up to three years plus a review of 28 frameworks [29], a 2026 review of 19 East African studies in which no intervention met its scale-up criteria [33], and a national registry that needed seven years of pilots to reach scale [32] | [29][33][32] | `junior.ts#1:key` |
| pilot_delivery-02 | A pilot is not a small version of a full implementation: it has its own problems of scope, unexpected technical faults and user commitment, and a failed pilot can teach almost nothing | moderate | Two health information system pilots, in Denmark and Australia. In the 2025 case, early technical faults drove away users who did not return after the faults were fixed | [31][30] | `junior.ts#2:key` |
| pilot_delivery-03 | A pilot that succeeds predicts that the same system will succeed at full scale | folklore | Searched for and contradicted. Pilots that showed benefit did not reach sustained scale in a 2026 review [33], the extra support and the non-critical setup of a pilot enlarged its effects in a 2023 case [2], and the NASSS work found that complexity, not pilot results, decided mainstreaming [29] | [29][33][2][31] | `junior.ts#1:distractor` |
| pilot_delivery-04 | When a pilot has no formal evaluation, its value is not shown to leaders or to users, and this blocks its continuation | moderate | One 2025 hospital pilot that did not continue [30]. 23 public IT projects in 2023 spent few resources to evaluate and document the benefits they realized [50] | [30][50] | `mid.ts#1:key` |
| pilot_delivery-05 | When companies define success criteria formally and then measure them, IT project outcomes improve and resources are used better | moderate | Exploratory study of 36 Australian companies, 2008 [48], and one 2018 implementation in a multinational [51]. Correlational | [48][51] | `senior.ts#1:key` |
| pilot_delivery-06 | IT project success has no agreed definition, and studies that judge success on time, cost and scope alone miss post-project outcomes such as whether the client uses the deliverables | strong | A 2021 systematic review [52], a 2024 survey of experienced project managers [49] and the 2008 company study [48] converge | [52][49][48] | `senior.ts#2:key` |
| pilot_delivery-07 | Most IT projects fail | folklore | Searched for and contradicted. A 2024 survey found high levels of success when objective post-project criteria were used, and named the narrow criteria and samples of the well-known failure reports as a source of bias | [49] | — |
| pilot_delivery-08 | The benefits of an enterprise system arrive long after go-live: four companies took on average 18.5 months to realize them, after a drop in performance in the first months | moderate | ERP systems. 24 months of KPI data from four companies, 2026 [41]. Korean firms in 2013 also failed to gain benefit after go-live regardless of initial success [42] | [41][42] | `junior.ts#3:key` |
| pilot_delivery-09 | Go-live is the end of a delivery, and the project team can leave once the system is live | folklore | Searched for and contradicted. Benefits took 18.5 months on average [41], post-implementation effort predicted performance [42], users kept learning after go-live [43], and support teams stayed dependent on the project team long after the project closed [6] | [41][42][43][6] | `junior.ts#3:distractor`, `mid.ts#2:distractor` |
| pilot_delivery-10 | Continuous improvement and ongoing organizational support after go-live predict the performance of an enterprise system | moderate | ERP systems in Korea, 2013 [42], and in Saudi SMEs with 177 users, 2022 [53]. Survey and PLS models | [42][53] | `mid.ts#2:key` |
| pilot_delivery-11 | Learning by users after implementation raises how much they use the system and its impact on their work | moderate | 812 ERP users in 2009 and 659 in 2011, from one research group. Self-reported | [43][54] | `junior.ts#4:key` |
| pilot_delivery-12 | User participation in development has a small to moderate positive effect on system success, stronger on attitudes and satisfaction than on productivity | strong | Meta-analyses of 25 studies [34] and 82 studies [36], a review of 87 studies in which 52 were positive, 12 negative and 23 uncertain [35], and a meta-analysis of structural models [55]. The elicitation side belongs to `customer_discovery` | [34][36][35][55] | `mid.ts#3:key` |
| pilot_delivery-13 | Extensive user participation is enough by itself to make a system succeed | folklore | Searched for and contradicted. Participation alone is not sufficient [36], it is a double-edged sword that causes problems when it is not managed [35], and a 1984 review found its benefits not convincingly shown [37] | [36][35][37] | `mid.ts#3:distractor` |
| pilot_delivery-14 | Including the maintenance staff in the development process improves a software handover | moderate | 30 agile teams, 2013 [4], and one case at ABB, 2014, which advised naming the maintenance staff as early as possible [10] | [4][10] | `mid.ts#4:key` |
| pilot_delivery-15 | The core problems of a software handover are insufficient system knowledge, missing domain knowledge, insufficient communication, inadequate documentation and changes that are hard to track | moderate | Five IT organizations in 2010 [7], extended to 61 companies by the same group [8]. One ABB case adds that maintenance was not planned for [10] | [7][8][10] | `mid.ts#5:key` |
| pilot_delivery-16 | Software handover is under-researched: no current process model and no measurement of information loss exist | moderate | A thesis over 61 companies, 2013 [8], and a 2026 systematic review of 48 studies, a preprint [11] | [8][11] | `staff.ts#1:key` |
| pilot_delivery-17 | In a handover, receiving teams find the largest gaps in the usefulness of design and requirements documentation | moderate | 30 agile teams, 2013 [4]. One ABB case found the transferred documentation lacking [10] | [4][10] | `mid.ts#6:key` |
| pilot_delivery-18 | The most critical knowledge in a maintenance transfer is knowledge of the software itself, and engineers acquire it through guided learning tasks on real work with direction from experts | moderate | Five transfers at one Swiss bank, 2020 [5]. Laboratory experiments agree that people learn best by observation [23] | [5][23] | `mid.ts#7:key` |
| pilot_delivery-19 | Of three transfer mechanisms, observation gave better transition performance than training, and training better than a manual, with codification and task complexity as moderators | moderate | Laboratory experiments in one 2010 dissertation, built on a longitudinal field study | [23] | `senior.ts#3:key` |
| pilot_delivery-20 | A complete handover document is enough to transfer a system to a new team | folklore | Searched for and contradicted. Software knowledge came from guided tasks [5], a manual was the weakest mechanism tested [23], support teams stayed dependent on the project team despite documents [6], and a 2021 model treats documents and personal interaction as co-agents [28] | [5][23][6][28] | `mid.ts#7:distractor`, `senior.ts#3:distractor` |
| pilot_delivery-21 | Knowledge transfer after a project needs both formal and informal mechanisms: documents are the main carrier of technical knowledge, but without people who move between teams the support team stays dependent on the project team | moderate | Three ERP cases, 2022 [6], and a 2021 model with preliminary confirmation in large enterprise system projects [28] | [6][28] | `senior.ts#4:key` |
| pilot_delivery-22 | Knowledge transfer is the hardest part of an IT outsourcing transition, and with transition governance it matters more to transition performance than planning or the retained organization | moderate | One global offshore engagement with 25 interviews, 2011 [22], a four-year case, 2018 [24], and a 2020 review chapter [56] | [22][24][56] | `staff.ts#2:key` |
| pilot_delivery-23 | A transition moves through distinct phases, and the knowledge at risk and the decisions needed change from phase to phase | moderate | Four phases in a four-year European to Indian transition, 2018 [24]. Three phases in a longitudinal utility case, 2009 [25] | [24][25] | `senior.ts#5:key` |
| pilot_delivery-24 | When a client switches vendors, opportunism by the outgoing vendor threatens the transition, and the relationship between the vendors moderates it | moderate | Three projects, 22 interviews, 2020 [21]. Relationship factors also appear among four factor sets for knowledge transfer success, 2011 [57] | [21][57] | `senior.ts#6:key` |
| pilot_delivery-25 | Out-of-date documentation remains useful in many circumstances | moderate | Three studies by one group in 2003 [16] and a survey of 48 professionals in 2002 [17] | [16][17] | `junior.ts#5:key` |
| pilot_delivery-26 | Engineers do not update documentation as promptly or as completely as managers advocate | strong | Three studies in 2003 [16], a 2021 mapping of 63 studies that names documentation out of sync as a challenge [19], and over 3,000 GitHub projects in 2023 [20] | [16][19][20] | `junior.ts#6:key` |
| pilot_delivery-27 | During maintenance, engineers prefer source code as their information source and consult technical documentation least | moderate | One industrial case: 55 documents, 1,630 revisions and 25 staff, 2014 | [18] | `junior.ts#7:key` |
| pilot_delivery-28 | Continuous software development treats documentation as waste and lets it drift from the software, and its practices do not solve knowledge loss during maintenance | moderate | A 2021 mapping of 63 studies [19]. 79 agile practitioners reported too little documentation in their projects [26] | [19][26] | `senior.ts#7:key` |
| pilot_delivery-29 | Agile teams do not need documentation, because face-to-face conversation replaces it | folklore | Searched for and contradicted. Over half of 79 agile practitioners found documentation important and did not agree with the face-to-face principle [26], 58 practitioners described deliberate documentation strategies [27], and 19 agile teams used 55 artefacts [58] | [26][27][58] | `junior.ts#8:distractor` |
| pilot_delivery-30 | Agile practitioners rate documentation as important and report too little of it in their projects | moderate | 79 practitioners in 13 countries [26]. A 2023 review of 74 studies found a minimal level of documentation essential [59] | [26][59] | `junior.ts#8:key` |
| pilot_delivery-31 | Agile teams document for specific reasons: customer change decisions, business terminology, work with non-agile teams, quality assurance and governance | moderate | Grounded theory of 58 practitioners, 2012 [27], and 19 teams, 2018 [58] | [27][58] | `mid.ts#8:key` |
| pilot_delivery-32 | Practitioners rank up-to-dateness among the most important qualities of documentation, but they also say that outdated documents still work | moderate | 48 professionals, 2002 [17], and one industrial case, 2014, where up-to-date information, accuracy and precision had the highest impact on usefulness [18] | [17][18] | `senior.ts#8:key` |
| pilot_delivery-33 | Outdated references in repository documentation are pervasive: most of over 3,000 GitHub projects contained at least one at some point in their history | moderate | Open-source projects, 2023 | [20] | `mid.ts#9:key` |
| pilot_delivery-34 | Documentation that is out of date is useless and is worse than none | folklore | Searched for and contradicted for human readers. Out-of-date documentation remained useful in many circumstances [16], and practitioners said not-so-up-to-date documents were still an effective resource [17]. `agent_specs-52` grades the different case of a model that reads wrong documentation | [16][17] | `junior.ts#5:distractor`, `senior.ts#8:distractor` |
| pilot_delivery-35 | The artefacts that carry the most knowledge across a handover from design to implementation are the service vision, the product backlog and the concept or prototype | moderate | A 2022 systematic review of 41 studies on service design handover | [9] | `staff.ts#3:key` |
| pilot_delivery-36 | Newcomers to a software team report mentoring as the most important form of onboarding | moderate | One agile company, 39 survey responses and 18 interviews, 2024 [45]. Mentored students in nine open-source projects, 2014 [46] | [45][46] | `junior.ts#9:key` |
| pilot_delivery-37 | Newcomers who receive deliberate mentoring become active earlier than newcomers who enter a project without it | moderate | More than 120 students in nine open-source projects, 2014 [46]. Expert involvement correlated with successful contributions across 48,402 good first issues, 2023 [60] | [46][60] | `junior.ts#10:key` |
| pilot_delivery-38 | Expert involvement in newcomer tasks correlates positively with successful contributions but negatively with newcomer retention | moderate | 48,402 good first issues in 964 repositories, 2023. Correlational | [60] | `staff.ts#4:key` |
| pilot_delivery-39 | The tasks given to a newcomer shape three things: learning, confidence and socialization | moderate | Microsoft, 32 developers and 15 managers interviewed, triangulated with surveys of 189 developers and 37 managers, 2021 | [47] | `mid.ts#10:key` |
| pilot_delivery-40 | Practitioners meet problems at every stage of moving machine learning into production, not at one bottleneck | strong | A survey of published deployment cases, 2022 [12], a meta-summary of 50 papers covering over 4,758 practitioners, 2023 [15], and an MLOps review with expert interviews, 2023 [13] | [12][15][13] | `staff.ts#5:key` |
| pilot_delivery-41 | Practitioners name the architecture of production infrastructure and integration with legacy applications as problems of machine learning deployment | moderate | 188 respondents in 25 countries, 2024 [14], and the 2022 case survey [12] | [14][12] | `senior.ts#9:key` |
| pilot_delivery-42 | Moving a notebook prototype to production repays a debt that the notebook format makes unavoidable, so a plan that budgets only for code restructuring underestimates the work | moderate | 13 machine learning practitioners, 2026. One qualitative study | [44] | `senior.ts#10:key` |
| pilot_delivery-43 | Turning a working prototype into a production system is mostly a cleanup of its code | folklore | Searched for and contradicted. Much of the work is new infrastructure that replaces the oversight the notebook gave [44], and problems arise at every deployment stage [12] | [44][12] | `senior.ts#10:distractor` |
| pilot_delivery-44 | Most enterprise generative AI projects stay at the proof-of-concept stage | moderate | 31 projects with first-hand access, 2025 [39], and a 2026 synthesis of field studies, a preprint [38]. Selection was not systematic | [39][38] | `staff.ts#6:key` |
| pilot_delivery-45 | 95 percent of enterprise generative AI pilots fail | folklore | Widely repeated. Every returned paper traces the figure to one industry field report that the search did not return, and that report measured profit-and-loss impact, not failure [38][40]. Another 2026 preprint cites a different figure, fewer than 20 percent reaching production [61] | [38][40][61] | `staff.ts#6:distractor` |
| pilot_delivery-46 | The main barrier between an enterprise generative AI pilot and production is organizational, not model capability | contested | Conceptual 2026 preprints argue the organizational case [38][61]. The 2025 study of 31 projects names the unpredictability of model outputs as the first barrier [39]. The kind of evidence decides it: syntheses say organization, primary cases name the model | [38][61][39] | — |
| pilot_delivery-47 | Industry practitioners want company-specific pilot projects before a company-wide roll-out, more than academic empirical evaluation | moderate | Mixed-methods survey on technology transfer in software engineering, 2023 | [1] | `staff.ts#7:key` |
| pilot_delivery-48 | The literature on proofs of concept describes their outcomes but rarely their process, and a proof of concept can drive an architectural decision without leaving a durable record | moderate | A 2026 systematic review of academic and grey literature, a preprint | [3] | `staff.ts#8:key` |
| pilot_delivery-49 | The causal link between the quality of a handoff and later scope drift is weakly established | moderate | A 2026 systematic review of 48 studies, a preprint. A statement about the literature | [11] | `staff.ts#9:key` |
| pilot_delivery-50 | Practitioners do not agree on what a pilot must be: some want a relevant production use case from the start, others want productive use without time pressure | moderate | Qualitative answers in the 2023 technology transfer survey | [1] | `staff.ts#10:key` |

## Research log

| Pass | Date | Level reached | Queries | Added |
|---|---|---|---|---|
| 1 | 2026-12-19 | L1 | 6 | QUIZ-987. Landscape over pilots, handover, outsourcing transition, documentation use and machine learning deployment: 34 claims enumerated |
| 2 | 2026-12-19 | L2 | 8 | QUIZ-987. Every claim graded, 16 more claims. Two belief-aimed queries (agile documentation, self-documenting code) and the claim-phrased queries gave 9 folklore rows beside the findings that correct them. 5 strong, 35 moderate, 1 contested, 9 folklore |

### Queries already run

Verbatim, so a later pass can target what these did not reach.

- `proof of concept pilot to production transition software projects empirical study`
- `software project handover knowledge transfer to maintenance team empirical study`
- `machine learning projects fail to move from prototype to production deployment challenges`
- `how practitioners use software documentation out of date relevance survey`
- `offshore outsourcing transition phase knowledge transfer success factors vendor takeover`
- `successful pilot fails to scale up information systems implementation pilot results do not generalize`
- `practitioner beliefs about documentation not supported by evidence agile comprehensive documentation misconception`
- `user participation involvement information system success meta-analysis`
- `generative AI enterprise pilots fail to reach production adoption empirical`
- `ERP go-live user training post-implementation stabilization system use outcomes`
- `prototype code reused in production technical debt throwaway prototyping`
- `self-documenting code belief developers comments documentation evidence program comprehension`
- `onboarding software developers mentoring versus documentation newcomer productivity empirical`
- `pilot project evaluation predefined success criteria benefits realization measurable objectives IT projects`

## Open gaps

The next pass is L3, the boundary pass. Target these, in this order:

1. **Handover to a customer, not to an internal team.** Every handover claim
   (`-14` to `-24`) comes from development-to-maintenance handover inside one
   organization or from outsourcing. No study returned a vendor team handing a
   system to the client's own engineers. Query that directly, for example
   "consultant knowledge transfer to client IT staff after implementation".
2. **Pilot success criteria.** `-04` and `-05` rest on general IT project
   success and one hospital pilot. No study returned compares pilots with and
   without exit criteria agreed before the start. The bank needs this for its
   pilot questions.
3. **Single-study rows.** `-19`, `-27`, `-33`, `-35`, `-38`, `-39`, `-42`,
   `-47`, `-48`, `-49` and `-50` rest on one study each. Find a second study
   for each or bound it to its context.
4. **Preprints.** `-16`, `-44` to `-46`, `-48` and `-49` cite 2026 preprints.
   Look for peer-reviewed confirmation, and give `-46` a two-condition
   boundary or a regrade.
5. **Folklore without a pair.** `-45` (the 95 percent figure) has no keyable
   row that states a measured share of AI pilots that reach production. A
   measured figure gives the distractor a key to stand against.
6. **The forward deployment role itself.** No query returned a study of
   solutions engineers, field engineers or forward deployed engineers. One
   belief-aimed query on that role is worth one pass. If it returns nothing,
   record that and stop.

`-12` and `-13` touch elicitation. If `customer_discovery` grades user
participation in requirements work, move the elicitation reading there and keep
the adoption reading here.

## Sources

1. [An industry survey on approaches, success factors, and barriers for technology transfer in software engineering](https://consensus.app/papers/details/w:a8b8dca8-ef56-4a89-8dae-147cc854841b/?utm_source=claude_desktop) (Marian Daun et al., 2023, Software Practice and Experience, DOI: 10.1002/spe.3200)
2. [Agile Transformation: A Case Study on Early Stage of Agile Adoption](https://consensus.app/papers/details/w:d395f5f6-74a6-42be-a252-06e52df6c55c/?utm_source=claude_desktop) (Peter Helmlinger, 2023, Our Economy Journal of Contemporary Issues in Economics and Business, DOI: 10.2478/ngoe-2023-0006)
3. [Proof of Concept as a First-Class Architectural Decision Instrument](https://consensus.app/papers/details/w:44d1a049-61a1-4576-96e3-fddf057bb77f/?utm_source=claude_desktop) (Bruno Fernando Antognolli and Fabio Petrillo, 2026, arXiv, DOI: 10.48550/arxiv.2604.05835)
4. [Is there an agile handover? An empirical study of documentation and project handover practices across agile software teams](https://consensus.app/papers/details/w:289701f4-5f2f-4fef-b188-0cb592352e8e/?utm_source=claude_desktop) (Christoph Johann Stettina and Egbert Kroon, 2013, IEEE ICE/ITMC, DOI: 10.1109/itmc.2013.7352703)
5. [Knowledge Transfer in Software Maintenance Outsourcing: The Key Roles of Software Knowledge and Guided Learning Tasks](https://consensus.app/papers/details/w:70d3afb0-d150-427b-bbcc-fc49c3095dfe/?utm_source=claude_desktop) (Oliver Krancher and Jens Dibbern, 2020, Progress in IS, DOI: 10.1007/978-3-030-45819-5_7)
6. [The ERP post-implementation stage: a knowledge transfer challenge](https://consensus.app/papers/details/w:0681ee3e-e6e4-490a-b082-8a4feef92246/?utm_source=claude_desktop) (Sylvain Goyette et al., 2022, International Journal of Information Systems and Project Management, DOI: 10.12821/ijispm030201)
7. [Core handover problems](https://consensus.app/papers/details/w:b14ae702-f44f-46cc-9d82-61812f81caa7/?utm_source=claude_desktop) (Ahmad Salman Khan and Mira Kajko-Mattsson, 2010, Product Focused Software Process Improvement, DOI: 10.1145/1961258.1961292)
8. [A Framework for Software System Handover](https://consensus.app/papers/details/w:c00e6d20-60b0-4ece-85ce-0256708bb230/?utm_source=claude_desktop) (Ahmad Salman Khan, 2013, KTH Royal Institute of Technology)
9. [Service Design Handover to user experience design – a systematic literature review](https://consensus.app/papers/details/w:2632f959-382e-42bf-8205-5973aaef5db8/?utm_source=claude_desktop) (Aarne Leinonen and Virpi Roto, 2022, Information and Software Technology, DOI: 10.1016/j.infsof.2022.107087)
10. [Tehokas tietämyksen siirto ohjelmistoprojektista ylläpitoon](https://consensus.app/papers/details/w:f825c83a-b2ae-4043-900b-245883ece86d/?utm_source=claude_desktop) (Marjaana Krista Ilona Liukkonen, 2014, Aalto University)
11. [Information Loss at IT Project Phase Boundaries: A Systematic Review](https://consensus.app/papers/details/w:bdb4c023-d61b-40c9-8bbb-bdbd8c0efb4b/?utm_source=claude_desktop) (Abhishek Singh, 2026, SSRN Electronic Journal, DOI: 10.2139/ssrn.7308279)
12. [Challenges in Deploying Machine Learning: A Survey of Case Studies](https://consensus.app/papers/details/w:82d784ab-58ab-4d8e-9abf-173149c59b24/?utm_source=claude_desktop) (Andrei Paleyes, Raoul-Gabriel Urma and Neil David Lawrence, 2022, ACM Computing Surveys, DOI: 10.1145/3533378)
13. [Machine Learning Operations (MLOps): Overview, Definition, and Architecture](https://consensus.app/papers/details/w:83123198-9fa2-453a-b737-5f92a826ee9d/?utm_source=claude_desktop) (Dominik Kreuzberger, Niklas Kühl and Sebastian Hirschl, 2023, IEEE Access, DOI: 10.1109/access.2023.3262138)
14. [ML-Enabled Systems Model Deployment and Monitoring: Status Quo and Problems](https://consensus.app/papers/details/w:1fff93d5-6cd8-451d-9a16-741aebf9f1e0/?utm_source=claude_desktop) (Eduardo Zimelewicz et al., 2024, Lecture Notes in Business Information Processing, DOI: 10.1007/978-3-031-56281-5_7)
15. [A Meta-Summary of Challenges in Building Products with ML Components – Collecting Experiences from 4758+ Practitioners](https://consensus.app/papers/details/w:43612b6e-a18b-4ea3-bd63-9c2b11dea0b1/?utm_source=claude_desktop) (Nadia Nahar et al., 2023, IEEE/ACM CAIN, DOI: 10.1109/cain58948.2023.00034)
16. [How software engineers use documentation: the state of the practice](https://consensus.app/papers/details/w:c0da4e0d-567a-4602-bf7d-1e777650b8e0/?utm_source=claude_desktop) (Timothy Christian Lethbridge, Janice Singer and Andrew Forward, 2003, IEEE Software, DOI: 10.1109/ms.2003.1241364)
17. [Qualities of Relevant Software Documentation: An Industrial Study](https://consensus.app/papers/details/w:5a2efbbd-f334-4224-857c-8426d796801f/?utm_source=claude_desktop) (Andrew Forward and Timothy Christian Lethbridge, 2002)
18. [Usage and usefulness of technical software documentation: An industrial case study](https://consensus.app/papers/details/w:76e3f6a7-4f20-40b4-b08b-36997040318e/?utm_source=claude_desktop) (Golara Garousi et al., 2014, Information and Software Technology, DOI: 10.1016/j.infsof.2014.08.003)
19. [A mapping study on documentation in Continuous Software Development](https://consensus.app/papers/details/w:339bd7d3-941f-401d-bf00-e53c0cfdf02c/?utm_source=claude_desktop) (Theo Theunissen, Uwe van Heesch and Paris Avgeriou, 2021, Information and Software Technology, DOI: 10.1016/j.infsof.2021.106733)
20. [Detecting outdated code element references in software repository documentation](https://consensus.app/papers/details/w:7bc1bfd9-9a1d-4126-8a86-94e835dc8e17/?utm_source=claude_desktop) (Wen Siang Tan, Markus Wagner and Christoph Treude, 2023, Empirical Software Engineering, DOI: 10.1007/s10664-023-10397-6)
21. [Vendor Switching: Factors that matter when engineers onboard their own replacement](https://consensus.app/papers/details/w:e4d55136-c2a0-4400-ad60-e61bb59bc772/?utm_source=claude_desktop) (Darja Šmite and Nils Brede Moe, 2020, Journal of Systems and Software, DOI: 10.1016/j.jss.2020.110719)
22. [Understanding transition performance during offshore IT outsourcing](https://consensus.app/papers/details/w:47a2117b-2550-40ed-8fd0-62eebb5a0a29/?utm_source=claude_desktop) (Erik Beulen, Vinay Tiwari and Eric van Heck, 2011, Strategic Outsourcing: An International Journal, DOI: 10.1108/17538291111185449)
23. [Transition Process and Performance in IT Outsourcing: Evidence from a Field Study and Laboratory Experiments](https://consensus.app/papers/details/w:657268f5-98f9-4334-8e03-e6b2b5f75791/?utm_source=claude_desktop) (Vinay Tiwari, 2010, Erasmus University Rotterdam)
24. [Exploring the transition phase in offshore outsourcing: Decision making amidst knowledge at risk](https://consensus.app/papers/details/w:6db9feeb-d41a-4fed-8262-8cd5ca6f9913/?utm_source=claude_desktop) (Christopher Williams and Susanne Durst, 2018, Journal of Business Research, DOI: 10.1016/j.jbusres.2018.01.013)
25. [TRANSITION DURING OFFSHORE OUTSOURCING : A PROCESS MODEL Social and Organizational Aspects of Information Systems](https://consensus.app/papers/details/w:0f61f0ee-2853-4318-8a90-0ffc92225ada/?utm_source=claude_desktop) (Vinay Tiwari, 2009, ICIS 2009 Proceedings)
26. [General Terms](https://consensus.app/papers/details/w:1c24c171-3ca4-4587-a943-9b4319c9ce0a/?utm_source=claude_desktop) (Christoph Johann Stettina and Werner Heijstek, a PDF at liacs.nl. The connector returned this title for a questionnaire study of 79 agile practitioners on documentation)
27. [Documentation strategies on agile software development projects](https://consensus.app/papers/details/w:3d5cef21-bcba-4048-a8d1-28be6e7fe92c/?utm_source=claude_desktop) (Rashina Hoda, James Noble and Stuart Marshall, 2012, International Journal of Agile and Extreme Software Development, DOI: 10.1504/ijaesd.2012.048308)
28. [Agility and system documentation in large-scale enterprise system projects: a knowledge management perspective](https://consensus.app/papers/details/w:00281beb-7a4c-49fe-a491-c3b77439da06/?utm_source=claude_desktop) (Makoto Nakayama, Eli Hustad and Norma G. Sutcliffe, 2021, Procedia Computer Science, DOI: 10.1016/j.procs.2021.01.181)
29. [Beyond Adoption: A New Framework for Theorizing and Evaluating Nonadoption, Abandonment, and Challenges to the Scale-Up, Spread, and Sustainability of Health and Care Technologies](https://consensus.app/papers/details/w:47c0203c-56d5-4197-9f15-576c16410c2c/?utm_source=claude_desktop) (Trisha Greenhalgh et al., 2017, Journal of Medical Internet Research, DOI: 10.2196/jmir.8775)
30. [Opportunities and Challenges Associated with the Pilot Implementation of Clinical Decision Support Systems in a Rural Hospital: A Qualitative Study](https://consensus.app/papers/details/w:00f16425-3157-43f4-809a-6f62a511dd96/?utm_source=claude_desktop) (Nicki Newton et al., 2025, Applied Clinical Informatics, DOI: 10.1055/a-2581-6236)
31. [Pilot implementation of health information systems: Issues and challenges](https://consensus.app/papers/details/w:a2291bf9-0f87-441f-bb51-22eb274927d7/?utm_source=claude_desktop) (Jørgen P. Bansler and Erling C. Havn, 2010, International Journal of Medical Informatics, DOI: 10.1016/j.ijmedinf.2010.05.004)
32. [Determinants of Scale-up From a Small Pilot to a National Electronic Immunization Registry in Vietnam: Qualitative Evaluation](https://consensus.app/papers/details/w:e06594a0-66f4-4b6f-a54c-48102961a2c0/?utm_source=claude_desktop) (Huyen Dang et al., 2020, Journal of Medical Internet Research, DOI: 10.2196/19923)
33. [A systematic review: Evaluating the implementation determinants and progress of artificial intelligence, big data, and cloud computing with East African healthcare systems](https://consensus.app/papers/details/w:f12bf24e-b03e-49a7-87a1-c900314dad1a/?utm_source=claude_desktop) (Raidah R Gangji and Mohamed Zahir Alimohamed, 2026, Digital Health, DOI: 10.1177/20552076261490181)
34. [The effect of user engagement on system success: A meta-analytical integration of research findings](https://consensus.app/papers/details/w:0a3f43c5-2d13-4e5e-b741-0b35cea95519/?utm_source=claude_desktop) (Mark I. Hwang and Ron G. Thorn, 1999, Information & Management, DOI: 10.1016/s0378-7206(98)00092-5)
35. [A systematic review on the relationship between user involvement and system success](https://consensus.app/papers/details/w:06835ba4-139d-495f-b810-3411cee8d907/?utm_source=claude_desktop) (Muneera Bano and Didar Zowghi, 2014, Information and Software Technology, DOI: 10.1016/j.infsof.2014.06.011)
36. [The Role of User Participation in Information Systems Development: Implications from a Meta-Analysis](https://consensus.app/papers/details/w:a25c9e3f-c0b4-4f27-81c2-5618ef7e3ed0/?utm_source=claude_desktop) (Jun He and William Richard King, 2008, Journal of Management Information Systems, DOI: 10.2753/mis0742-1222250111)
37. [User Involvement and MIS Success: A Review of Research](https://consensus.app/papers/details/w:4c40d4b0-5ce5-497e-8bd6-d7d2094244f1/?utm_source=claude_desktop) (Blake Ives and Margrethe H. Olson, 1984, Management Science, DOI: 10.1287/mnsc.30.5.586)
38. [The Deployment Wall: A Diagnostic Framework and Instrument for Enterprise AI in the Deployment Era](https://consensus.app/papers/details/w:12a180bb-f2c9-4935-99e7-74c88a80f886/?utm_source=claude_desktop) (Fabricio F. Costa, 2026, arXiv, DOI: 10.48550/arxiv.2607.29089)
39. [Bridging the Hype and Reality of Generative AI: Insights from Real-World Enterprise Implementations](https://consensus.app/papers/details/w:47cdfa8e-b700-48ab-9884-54893ed16588/?utm_source=claude_desktop) (Miquel Oliver and Daniel López-Fernandez, 2025, Econstor)
40. [The GenAI Divide: Why 95% of Enterprise AI Investments Fail—and How the 5% Succeed](https://consensus.app/papers/details/w:ab924a68-b9c0-4194-8fb6-1e663c55d532/?utm_source=claude_desktop) (Jonathan Westover, 2025, Human Capital Leadership Review, DOI: 10.70175/hclreview.2020.28.3.4)
41. [Benefit Management for ERP systems](https://consensus.app/papers/details/w:69f9ff87-6cde-45d4-83b5-dd454772ffb2/?utm_source=claude_desktop) (Gerhard Jurasek, 2026, Journal of Universal Computer Science, DOI: 10.3897/jucs.165524)
42. [Factors affecting the performance of Enterprise Resource Planning (ERP) systems in the post-implementation stage](https://consensus.app/papers/details/w:48efb679-4ceb-4512-83c7-75c8b830f047/?utm_source=claude_desktop) (Young Mok Ha and Hyung Jun Ahn, 2013, Behaviour and Information Technology, DOI: 10.1080/0144929x.2013.799229)
43. [Drivers and effects of enterprise resource planning post-implementation learning](https://consensus.app/papers/details/w:af991970-47fa-47da-8875-eb5ee873d29c/?utm_source=claude_desktop) (Hsiu-Hua Chang and Huey-Wen Chou, 2009, Behaviour and Information Technology, DOI: 10.1080/01449290903300923)
44. ["It Comes in Notebooks": Changes and Challenges When Operationalizing ML Prototypes](https://consensus.app/papers/details/w:201efbcc-ff9f-43e7-a72e-330e4c691ef7/?utm_source=claude_desktop) (Arumoy Shome et al., 2026, IEEE ICSME, DOI: 10.1109/icsme67971.2026.00020)
45. [Onboarding for an Agile Software Development Company](https://consensus.app/papers/details/w:f5759352-0e04-438a-a7e4-db5659ff9cdf/?utm_source=claude_desktop) (Tomi Enberg, Sari Alander and Maria Paasivaara, 2024, Lecture Notes in Business Information Processing, DOI: 10.1007/978-3-031-61154-4_10)
46. [The role of mentoring and project characteristics for onboarding in open source software projects](https://consensus.app/papers/details/w:758ea53d-81f4-4c78-9cd9-2cc93dac0cbb/?utm_source=claude_desktop) (Fabian Fagerholm et al., 2014, ESEM, DOI: 10.1145/2652524.2652540)
47. [A Case Study of Onboarding in Software Teams: Tasks and Strategies](https://consensus.app/papers/details/w:69b9afc2-b094-492c-a841-f5c61a349148/?utm_source=claude_desktop) (An Ju et al., 2021, ICSE, DOI: 10.1109/icse43902.2021.00063)
48. [Success in IT projects: A matter of definition?](https://consensus.app/papers/details/w:baa5f8d7-dd26-4f9a-99b4-4333c38ee7da/?utm_source=claude_desktop) (Graeme Thomas and Walter D. Fernandez, 2008, International Journal of Project Management, DOI: 10.1016/j.ijproman.2008.06.003)
49. [Assessing IT Project Success: Perception vs. Reality](https://consensus.app/papers/details/w:488afa0b-8e2f-4a77-b550-9ea35f13668f/?utm_source=claude_desktop) (João Eduardo Varajão and António Trigo, 2024, Queue, DOI: 10.1145/3687999)
50. [Successful IT projects – A multiple case study of benefits management practices](https://consensus.app/papers/details/w:25c5b8e3-b118-41c2-9218-60618de70893/?utm_source=claude_desktop) (Helene Berg et al., 2023, Procedia Computer Science, DOI: 10.1016/j.procs.2023.01.482)
51. [Implementing Success Management in an IT project](https://consensus.app/papers/details/w:b1323c13-187e-4633-9a83-84e7fa8dc187/?utm_source=claude_desktop) (João Eduardo Varajão et al., 2018, Procedia Computer Science, DOI: 10.1016/j.procs.2018.10.116)
52. [IT projects success factors: a literature review](https://consensus.app/papers/details/w:aafb3324-53f1-4afa-abd3-38ff36ac186a/?utm_source=claude_desktop) (Carmen Iriarte and Sussy Bayona-Oré, 2021, International Journal of Information Systems and Project Management, DOI: 10.12821/ijispm080203)
53. [Critical Success Factors for ERP Systems' Post-Implementations of SMEs in Saudi Arabia: A Top Management and Vendors' Perspective](https://consensus.app/papers/details/w:3b4ddd3b-b6b6-46aa-967c-37a786e8e065/?utm_source=claude_desktop) (Sayeed Haider Salih et al., 2022, IEEE Access, DOI: 10.1109/access.2022.3202954)
54. [ERP Post-Implementation Learning, ERP Usage And Individual Performance Impact](https://consensus.app/papers/details/w:f696028e-2765-45fd-9abe-83b8028f5678/?utm_source=claude_desktop) (Hsiu Hua Chang et al., 2011, PACIS 2011 Proceedings)
55. [Understanding the Influence of User Participation and Involvement on System Success – a Systematic Mapping Study](https://consensus.app/papers/details/w:c3eaf7e0-50a0-49be-aa63-55e4ba59d49f/?utm_source=claude_desktop) (Ulrike Abelein and Barbara Paech, 2013, Empirical Software Engineering, DOI: 10.1007/s10664-013-9278-4)
56. [Knowledge transfer in the transition phase](https://consensus.app/papers/details/w:920db40f-78f3-45af-8ebe-e26bf2c9e602/?utm_source=claude_desktop) (Oliver Krancher, 2020, Routledge eBooks, DOI: 10.4324/9781351037785-13)
57. [Factors impacting knowledge transfer success in information systems outsourcing](https://consensus.app/papers/details/w:4735e693-95b4-4b22-9c59-a5c8a7a36a9e/?utm_source=claude_desktop) (Zahran S. Al-Salti and Ray Hackney, 2011, Journal of Enterprise Information Management, DOI: 10.1108/17410391111166521)
58. [Working software over comprehensive documentation – Rationales of agile teams for artefacts usage](https://consensus.app/papers/details/w:ed006753-cf25-427d-9f4e-2bf954705afe/?utm_source=claude_desktop) (Gerard Wagenaar et al., 2018, Journal of Software Engineering Research and Development, DOI: 10.1186/s40411-018-0051-7)
59. [Documentation Practices in Agile Software Development: A Systematic Literature Review](https://consensus.app/papers/details/w:9402ffca-0d04-425d-b2a7-529460b09f86/?utm_source=claude_desktop) (Md Athikul Islam, Rizbanul Hasan and Nasir U. Eisty, 2023, IEEE/ACIS SERA, DOI: 10.1109/sera57763.2023.10197828)
60. [Is It Enough to Recommend Tasks to Newcomers? Understanding Mentoring on Good First Issues](https://consensus.app/papers/details/w:2e38a032-de29-461a-b0b0-830675c3cf4e/?utm_source=claude_desktop) (Xin Lin Tan et al., 2023, ICSE, DOI: 10.1109/icse48619.2023.00064)
61. [The AI Capability Trap: Why Enterprise AI Investments Fail to Scale Beyond Pilots](https://consensus.app/papers/details/w:2d249010-2a2f-428d-8de1-0364015966de/?utm_source=claude_desktop) (Ali Sadhik Shaik, 2026, SSRN Electronic Journal, DOI: 10.2139/ssrn.6514144)
