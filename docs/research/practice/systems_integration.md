# Systems Integration: Practice Evidence

- **Area:** `systems_integration`
- **Banks:** `domain/src/systems-integration-questions/{junior,mid,senior,staff}.ts`
- **Maturity:** L2
- **Passes:** 2
- **Last researched:** 2026-12-19

This area was opened on 2026-12-19 by QUIZ-985, for the `systems-integration`
branch of the Forward Deployment Engineer track (E69). The ticket asked for the
ledger at L2 in one ticket, so the L1 landscape pass and the L2 graded pass ran
in one session. They are logged as two passes. The L2 pass holds the
belief-aimed queries. No bank exists yet, so no claim carries a question.

**What this ledger covers.** A forward deployment engineer connects a solution
to customer systems that the engineer does not own. The ledger grades what is
measured about that work: a provider API and its change over time, the
documentation of a system you do not own, data contracts and data that crosses
an organization boundary, legacy systems, the partnership behind an
interorganizational system, identity federation between organizations, and
failure at an integration point. Definitional facts stay out: what SAML
stands for, what a webhook is, or what an ETL job does.

**What it leaves to other ledgers (ADR 0003).**

- `api_design` owns the interface that you design and publish. Its bank asks
  about HTTP semantics, status codes, versioning and deprecation of your own
  API, the classification of a change to your own contract, consumer-driven
  contract tests, and the timeout and circuit breaker that protect your own
  service. No ledger file exists for `api_design`. This ledger grades the
  interface that you consume and cannot change: what providers measurably do to
  their clients (`-01` to `-14`), and how integrations measurably fail
  (`-61` to `-68`). A claim about how to version or deprecate your own API is
  never graded here.
- `security` owns vulnerabilities, multi-factor authentication, password
  policy, token storage and every attack on OAuth, OpenID Connect or SAML. The
  OAuth query in pass 2 returned mostly vulnerability studies, and none of them
  is graded here. This ledger grades the adoption, the agreements and the
  conformance gaps of federation between two organizations (`-54` to `-60`).
- `databases` owns schema evolution inside one owned database, including the
  co-evolution of schema and code. The schema query in pass 1 returned only
  that subject, so it yielded no claim here. This ledger grades data that
  crosses an organization boundary (`-21` to `-29`).
- `system_design` owns the outcome of a migration to microservices. This
  ledger grades the legacy system as a system you must understand and connect
  to (`-30` to `-38`).
- `observability` owns monitoring, detection and the general cascade of
  failures. `llm_apis` owns retries and rate limits against a hosted model.
  Rows `-61` to `-68` grade failure between independent systems only.

## Claims ledger

| ID | Claim | Grade | Boundary | Sources | Questions |
|---|---|---|---|---|---|
| systems_integration-01 | Many web APIs that use semantic versioning do not signal their breaking changes: of 3,075 APIs, 517 consistently released a major version for a breaking change, and 1,970 sometimes released a breaking change in a minor or patch version | moderate | Open-source OpenAPI descriptions mined from GitHub | [1] | `mid.ts#1:key` |
| systems_integration-02 | Almost half of the breaking changes that impact Maven clients arrive in non-major updates, and most behavioral breaking changes that fail client tests also arrive in non-major updates | moderate | Java and Maven only | [5][6] | `junior.ts#8:key` |
| systems_integration-03 | A dependency that follows semantic versioning will not break its client in a minor or patch upgrade | folklore | Searched for and contradicted by [1], [5] and [6]. A systematic review names the failure of semantic versioning as a trust mechanism as an open challenge [7] | | — |
| systems_integration-04 | Few web API providers deprecate an operation before they remove it: of 41,627 OpenAPI APIs, 0.6 percent deprecated operations first, and 24.6 percent removed operations with no warning | moderate | OpenAPI and Swagger descriptions in public repositories | [8] | `mid.ts#2:key` |
| systems_integration-05 | A deprecated web API operation is rarely removed: 5.2 percent of explicitly deprecated operations ended with a removal | moderate | Same dataset as `-04` | [8] | `mid.ts#3:key` |
| systems_integration-06 | About 15 percent of API changes in 317 Java libraries break compatibility, the frequency of breaking changes rises over time, and about 2.5 percent of clients are impacted | moderate | Java libraries and their clients, not web APIs | [3] | `senior.ts#1:key` |
| systems_integration-07 | Libraries with more frequent breaking changes are larger, more popular and more active | moderate | Same 317 Java libraries | [3] | `senior.ts#2:key` |
| systems_integration-08 | A popular, actively maintained dependency breaks its clients less often than an obscure one | folklore | Searched for and contradicted by [3], which found the opposite association | | — |
| systems_integration-09 | A web API client often cannot stay on the old version, because the provider stops serving it, and web API migration has challenges that library migration does not have | moderate | Five popular web APIs in [2], four major providers in [4], one case study in [9] | [2][4][9] | `mid.ts#4:key` |
| systems_integration-10 | Web API client developers report that the provider sets the pace of change and that they must follow it | moderate | Six interviewed developers in [4] and a national developer survey in [13] | [4][13] | `mid.ts#5:key` |
| systems_integration-11 | The problems that web API consumers rate most critical are changes from API evolution and documentation that is missing or poor | moderate | Developer survey in Argentina [13] and one case study of evolving APIs [9] | [9][13] | `junior.ts#9:key` |
| systems_integration-12 | In 2.43 million API error responses at a payment provider, most integration faults trace to invalid or missing request data from the consumer, and consumers name missing guidance on error recovery as a main challenge | moderate | One payment provider, with a survey of 40 consumers | [11] | `junior.ts#3:key` |
| systems_integration-13 | Authorization is one of the main topics of questions from developers who build on web services, and authorization error is one of the issue types that web API users meet | moderate | Stack Overflow posts in [12] and [14] | [12][14] | `junior.ts#4:key` |
| systems_integration-14 | Developers who use more web APIs report a wider range of web API issue types | moderate | Survey of 191 web API users | [12] | — |
| systems_integration-15 | The most severe obstacles that developers meet when they learn a new API concern its documentation and other learning resources | strong | Over 440 Microsoft developers in [15] and [16], and 323 developers in [17] | [15][16][17] | `junior.ts#1:key` |
| systems_integration-16 | Ambiguity, incompleteness and incorrectness are the most severe problems in API documentation, and developers name several documentation problems as blockers that made them change to another API | moderate | Two surveys with 323 developers and 179 documentation units | [17] | `mid.ts#6:key` |
| systems_integration-17 | API behavior that the documentation does not explain is a distinct obstacle to learning an API | moderate | Microsoft developers | [16] | `junior.ts#2:key` |
| systems_integration-18 | Providers of public web APIs do not know the needs of their consumers and find documentation costly to create and maintain | moderate | 13 expert interviews | [18] | — |
| systems_integration-19 | The documentation of a customer or vendor API is an accurate account of how the system behaves | folklore | Searched for and contradicted by [17], [16] and [6] | | — |
| systems_integration-20 | Library developers did not adequately document the exceptions that precondition violations throw in behavioral breaking changes | moderate | Java and Maven | [6] | `mid.ts#7:key` |
| systems_integration-21 | Incorrect data types are the leading root cause of data-related issues in data pipelines (33 percent), and data integration and ingestion are the most frequent topic of developer questions (47 percent) | moderate | GitHub projects and Stack Overflow posts | [19] | `junior.ts#5:key` |
| systems_integration-22 | Compatibility issues form a separate problem area in data pipelines, in addition to the usual processing stages | moderate | Same study as `-21` | [19] | `mid.ts#8:key` |
| systems_integration-23 | Laboratory results exchanged between two institutions over a standard HL7 platform lost the specimen source, carried inconsistent units and reference ranges, and used discordant LOINC codes | moderate | One case report, nine laboratory tests. [65] finds the same mapping problems in a national FHIR rollout | [60][65] | `senior.ts#3:key` |
| systems_integration-24 | A common data model did not give patient-level interoperability between two organizations, because they had no uniform patient identifiers, used different vocabularies and mapped source data differently | moderate | Five patients, two organizations. [61] reports patient matching as a barrier in 58 percent of hospitals | [61][62] | `senior.ts#4:key` |
| systems_integration-25 | When two organizations adopt a common standard such as HL7 FHIR or a shared data model, their systems interoperate | folklore | Searched for and contradicted by [60], [62], [64] and [65] | | — |
| systems_integration-26 | Independent implementations of one exchange standard interpret identical valid input differently: 59 parser differentials across seven FHIR implementations | moderate | One differential fuzzing study | [64] | `senior.ts#5:key` |
| systems_integration-27 | Barriers to exchange remain after organizations join an exchange: 82 percent of South Carolina hospitals took part in 2020, and 65 percent named adapting to different vendor platforms as a barrier | moderate | 69 hospitals in one state, 2014 to 2020 | [61] | — |
| systems_integration-28 | Interoperability of electronic health records improves the safety and quality of care | contested | A systematic review found positive effects on medication safety and mixed effects on time and workflow, and called true effects uncertain because outcome measures differ | [63] | — |
| systems_integration-29 | Mapping local data to a standard terminology and choosing a profile are major pain points for implementers of a national exchange platform | moderate | Messages in one developer group for one national platform | [65] | — |
| systems_integration-30 | Practitioners value their legacy systems highly, and the challenges of modernization that they report are business and organizational as well as technical | moderate | 26 interviews and 198 survey responses | [20][21] | `staff.ts#8:key` |
| systems_integration-31 | The organization that runs a legacy system regards it as a low-value burden that waits for replacement | folklore | Searched for and contradicted by [20] | | — |
| systems_integration-32 | Difficulty in understanding the code and a shortage of people who know the technology are the main reported challenges of maintaining a legacy system, and maintenance cost drives the decision about its future | moderate | One survey of 33 professionals | [23] | `senior.ts#9:key` |
| systems_integration-33 | Practitioners describe large legacy landscapes as fragmented and inflexible, made of many dispersed and fragile applications, and report difficulty in a move from batch processing to near real-time | moderate | 16 interviews in government and large enterprises | [25] | `senior.ts#10:key` |
| systems_integration-34 | Academic methods for legacy modernization rarely fit industry, with 97 percent judged unfit for industrial purposes, and the literature lacks empirical studies of their benefits | moderate | One dissertation and one mapping study | [21][22] | `staff.ts#9:key` |
| systems_integration-35 | Stakeholder-centered requirements work on a legacy modernization produced requirements that stakeholders found correct, but did not produce agreement on how those requirements map to legacy functions | moderate | One action research study in one energy company | [26] | — |
| systems_integration-36 | An incremental migration always carries less risk than a single cutover | folklore | Searched for in pass 2. The support returned was assertion, not measurement. A case report describes a single cutover with no unplanned outage [69], and a review model finds that a controlled full cutover can carry lower risk [70] | | — |
| systems_integration-37 | An incremental strangler migration cuts post-migration incident rates by 60 to 70 percent against a full replacement | unsupported | Asserted in [71] with no measurement returned | | — |
| systems_integration-38 | Moving a legacy system to the cloud is a difficult, high-cost process with technical and non-technical challenges | moderate | Literature synthesis with domain expert review | [24] | — |
| systems_integration-39 | Most challenges of enterprise systems integration are social and organizational, and management and governance problems affect an integration from design through maintenance | strong | Qualitative studies: a 20-year ERP case [28], nine integration professionals [29], a banking case [27], 35 interviews [32] | [27][28][29][32] | `staff.ts#1:key` |
| systems_integration-40 | Integration is mainly a technical problem that the right middleware or integration tool solves | folklore | Searched for and contradicted by [27], [28], [29] and [20] | | — |
| systems_integration-41 | Business integration must come before technology integration in an enterprise application integration project, and some custom adapter work is unavoidable when custom applications must connect | moderate | One financial services case | [27] | — |
| systems_integration-42 | The value of integration is usually assumed with no evidence, and practitioners report downsides of application integration as well as benefits | moderate | 51 interviews and 926 survey responses in three organizations | [30] | `staff.ts#10:key` |
| systems_integration-43 | Integration problems depend on the relationship between the integrated business units, and differences between the units contribute to the problems | moderate | One three-year longitudinal case | [31] | — |
| systems_integration-44 | Developers, QA managers and project managers perceive integration challenges very differently, and responsibility, requirements and knowledge are the challenge types that they agree on | moderate | Nine practitioners in one company | [66] | — |
| systems_integration-45 | Integration failures in distributed development come from many factors, among them unclear assumptions about interfaces, informal changes to specifications and incompatible components that appear only at integration | moderate | Literature review with an industrial survey | [67] | — |
| systems_integration-46 | Practitioners who test heterogeneous systems use manual exploratory testing most often, and they are undecided whether their techniques detect interoperability issues | moderate | 27 survey responses | [68] | — |
| systems_integration-47 | Coercive power that forces a trading partner onto an interorganizational system does not raise its use, while trust and reciprocal investment by the stronger partner do | strong | EDI between buyers and suppliers, survey data from 233 suppliers in [53] | [51][52][53] | `staff.ts#2:key` |
| systems_integration-48 | A dominant customer can make an integration succeed by an order to its partners to adopt it | folklore | Searched for and contradicted by [52] and [53] | | — |
| systems_integration-49 | External pressure and organizational readiness predict the intent to adopt EDI more strongly than perceived benefits, and institutional pressures influence that intent | strong | Survey studies of purchasing managers and executives | [54][56][57] | `staff.ts#3:key` |
| systems_integration-50 | Firms that adopt an interorganizational system on their own initiative integrate the exchanged data into their internal applications better than firms that adopt under partner pressure | moderate | 201 firms with matched respondents | [54] | `staff.ts#4:key` |
| systems_integration-51 | Technical and organizational compatibility predict the implementation success of EDI | moderate | 201 firms in the United States | [55] | — |
| systems_integration-52 | The benefits of an interorganizational system are unequal and interdependent, so the way that a partner implements it changes the benefit to the firm that started it | moderate | Two buyer-initiated EDI systems | [58] | — |
| systems_integration-53 | EDI adoption delivers consistent benefits to the firms that adopt it | contested | A meta-analysis of the EDI literature reports conflicting and inconclusive results and builds a framework of contextual variables to explain them | [59] | — |
| systems_integration-54 | Federated identity between organizations stayed far below the adoption that was predicted for a decade, although the technology was mature | strong | Surveys, a literature review and interview studies, several in the Norwegian oil and gas industry | [33][34][35][36][37] | `staff.ts#5:key` |
| systems_integration-55 | The main barriers to federated identity between organizations are trust between partners, the cost of contracts, liability and complexity, and some benefits of adoption are offset by its challenges | moderate | Same studies as `-54` | [34][35][36][37] | `staff.ts#6:key` |
| systems_integration-56 | When both organizations support a standard federation protocol, sign-on across the boundary is only a configuration task | folklore | Searched for and contradicted by [34], [38], [40] and [41] | | — |
| systems_integration-57 | Identity providers diverge from the standards that they implement: an average OAuth provider leaves 34 percent of the security specifications unimplemented, and 7 of 14 providers fully comply with the native-app best practice | moderate | Conformance only. What the gaps expose belongs to `security` | [40][41] | `staff.ts#7:key` |
| systems_integration-58 | About 25 percent of websites with single sign-on integrate it through a third-party broker | moderate | One large web measurement | [42] | — |
| systems_integration-59 | The adoption of federated digital identifiers for patient health records stayed below 30 percent in most countries, and the one country with 90 percent adoption used an opt-out model | moderate | Rapid review of 93 references across 11 countries | [39] | — |
| systems_integration-60 | Existing federation standards share shortcomings that slow adoption in large heterogeneous service infrastructures | moderate | One standards analysis, supported by the complexity barrier in [36] | [38][36] | — |
| systems_integration-61 | Many production cloud incidents come from interaction failures between systems, where each system behaves correctly by its own specification, and the unit and integration tests inside each system do not find them | moderate | 11 cloud incidents and 120 failure cases in seven open-source systems | [43] | `senior.ts#6:key` |
| systems_integration-62 | Cloud outages often affect several related services, some cascade during resolution, some impacts cross organizational boundaries, and measured availability of many cloud services was below 99 percent | moderate | Public outage database, 2013 | [44] | `senior.ts#7:key` |
| systems_integration-63 | User-facing services fail less often than the low-level infrastructure services under them | moderate | Failure reports from users and operators | [45] | `senior.ts#8:key` |
| systems_integration-64 | Timeout problems are widespread in cloud server systems, and 60 percent of timeout bugs produce no error message while 12 percent produce a misleading one | moderate | 11 open-source cloud server systems | [46] | `junior.ts#6:key` |
| systems_integration-65 | The root causes of timeout problems are misused timeouts, missing timeouts, incorrect timeout handling, unnecessary timeouts and clock drift | moderate | Same study as `-64` | [46] | `mid.ts#9:key` |
| systems_integration-66 | Larger retry parameters (initial backoff, backoff multiplier, maximum retries) reduce response time but increase execution time, and the effect grows as the failure rate grows | moderate | One controlled experiment over 125 configurations in two libraries | [48] | `mid.ts#10:key` |
| systems_integration-67 | More retries on calls to a dependency always make an integration more reliable | folklore | Searched for and contradicted. A preprint simulation found that naive retries under correlated failure lowered the success rate below no retries [47], and retry is named as a driver of metastable failure [49] | | — |
| systems_integration-68 | Retry logic is difficult to implement and test, and its ad hoc implementations carry real defects | moderate | Study of real-world retry issues in large systems | [50] | `junior.ts#7:key` |
| systems_integration-69 | About five dominant topics cover at least half of the questions that client developers ask about each web API | moderate | 32 web APIs, 92,471 forum and Stack Overflow discussions | [10] | `junior.ts#10:key` |

## Research log

| Pass | Date | Level reached | Queries | Added |
|---|---|---|---|---|
| 1 | 2026-12-19 | L1 | 4 | Landscape over enterprise integration, web API evolution, legacy modernization and schema evolution. The schema query fell to `databases` |
| 2 | 2026-12-19 | L2 | 12 | 69 claims graded: 5 strong, 51 moderate, 10 folklore, 2 contested, 1 unsupported. Three queries aimed at practitioner belief |

### Queries already run

Verbatim, so a later pass can target what these did not reach.

- `enterprise application integration challenges empirical study`
- `web API evolution breaking changes impact on client applications empirical study`
- `legacy system modernization migration outcomes empirical study practitioners`
- `database schema evolution impact on applications empirical study`
- `data pipeline failures root causes upstream data changes data quality empirical study`
- `third-party web API integration problems faced by client developers empirical study`
- `cloud service incidents outages root causes empirical study dependency failures`
- `federated identity management single sign-on interorganizational adoption challenges`
- `timeout bugs and retry misconfiguration in distributed cloud systems empirical study`
- `practitioner misconceptions about legacy systems and modernization not supported by evidence`
- `API documentation obstacles developers face when learning third-party APIs`
- `interorganizational systems EDI integration adoption benefits trust power empirical`
- `big bang versus incremental phased cutover legacy system migration risk empirical`
- `developers difficulties implementing OAuth OpenID Connect single sign-on integration study`
- `health information exchange interoperability interface data mapping errors empirical study`
- `integration testing challenges in industry practitioners survey interfaces between systems`

## Open gaps

**The three belief-aimed queries** were the legacy misconceptions query, the
big-bang query and the OAuth query. They earned `-31`, `-36` and `-56`. The
other folklore rows come from papers whose findings contradict a belief that
the paper names, as the deepening pass describes.

**What the L3 pass must bound.** Many rows rest on one study (`-12`, `-18`,
`-32`, `-35`, `-41`, `-44`, `-46`, `-58`). The L3 pass must find where each
holds, or move it to `unsupported`. `-01` to `-08` come from open-source APIs
and Java libraries, and the L3 pass must test whether commercial providers
behave the same. `-47` to `-53` come from EDI research of the 1990s and 2000s,
and the L3 pass must test whether they hold for API partnerships today.

**Thin subjects.** The searches returned no measured study on these subjects,
and the next pass must query them by name:

- webhooks, message duplication and idempotency at a customer boundary
- change data capture and file transfer from a legacy system
- sandbox and test environments that a customer provides, and how well they
  match production
- rate limits that a customer system imposes on an integration
- integration effort estimates against actual effort

**Data contracts.** The data pipeline search returned mostly proposals with no
measurement. Only `-21` and `-22` are graded from it. The formal data contract
between a producer team and a consumer team has no measured study here yet.

**Retry evidence.** The claim that naive retries lower the success rate under
correlated failure rests on one preprint simulation [47]. It supports the
folklore row `-67` only, and it does not key a claim of its own.

## Sources

1. [How Many Web APIs Evolve Following Semantic Versioning?](https://consensus.app/papers/details/w:8c7f7a42-e867-4b66-b922-f0855efb3bf0/?utm_source=claude_desktop) (Souhaila Serbout and Cesare Pautasso, 2024, Lecture notes in computer science, DOI: 10.1007/978-3-031-62362-2_25)
2. [How Does Web Service API Evolution Affect Clients?](https://consensus.app/papers/details/w:e5f04844-70f2-484c-af95-82b1c070cc09/?utm_source=claude_desktop) (Li Jun, Yingfei Xiong et al., 2013, IEEE ICWS, DOI: 10.1109/icws.2013.48)
3. [Historical and impact analysis of API breaking changes: A large-scale study](https://consensus.app/papers/details/w:56446237-cf1f-4080-b46c-1a51997797f1/?utm_source=claude_desktop) (Laerte Xavier, Aline Brito et al., 2017, IEEE SANER, DOI: 10.1109/saner.2017.7884616)
4. [Web API Growing Pains: Loosely Coupled yet Strongly Tied](https://consensus.app/papers/details/w:3b8e74d8-2eab-4782-b238-138fb38d9c9c/?utm_source=claude_desktop) (Tiago Espinha, Andy Zaidman and Hans-Gerhard Groß, 2014, Journal of Systems and Software, DOI: 10.1016/j.jss.2014.10.014)
5. [Understanding Breaking Changes in the Wild](https://consensus.app/papers/details/w:e91bd963-8c68-40e7-9623-b8a49a911221/?utm_source=claude_desktop) (Dhanushka Jayasuriya, Valerio Terragni et al., 2023, ISSTA, DOI: 10.1145/3597926.3598147)
6. [Understanding the Impact of APIs Behavioral Breaking Changes on Client Applications](https://consensus.app/papers/details/w:fa284320-b2fa-4960-84da-9a6a7ee015bf/?utm_source=claude_desktop) (Dhanushka Jayasuriya, Valerio Terragni et al., 2024, Proceedings of the ACM on Software Engineering, DOI: 10.1145/3643782)
7. [Breaking Changes in Software Ecosystems: A Systematic Literature Review](https://consensus.app/papers/details/w:ece8cf7a-1f13-4fe7-b5b8-1d337d90edb2/?utm_source=claude_desktop) (Juntao Chen, Tingting Bi et al., 2026, arXiv, DOI: 10.48550/arxiv.2605.24397)
8. [To Deprecate or to Simply Drop Operations? An Empirical Study on the Evolution of a Large OpenAPI Collection](https://consensus.app/papers/details/w:f6d4f9c2-4694-40ce-84df-700988410a64/?utm_source=claude_desktop) (Fabio Di Lauro, Souhaila Serbout and Cesare Pautasso, 2022, Lecture notes in computer science, DOI: 10.1007/978-3-031-16697-6_3)
9. [A Case Study of Web API Evolution](https://consensus.app/papers/details/w:eaa260ed-4117-44b9-8225-40622f581053/?utm_source=claude_desktop) (S. M. Sohan, Craig Anslow and Frank Maurer, 2015, IEEE World Congress on Services, DOI: 10.1109/services.2015.43)
10. [What Do Client Developers Concern When Using Web APIs? An Empirical Study on Developer Forums and Stack Overflow](https://consensus.app/papers/details/w:80cb4df4-efbf-404f-bb4b-c07accae1209/?utm_source=claude_desktop) (Pradeep K. Venkatesh, Shaohua Wang et al., 2016, IEEE ICWS, DOI: 10.1109/icws.2016.25)
11. [An exploratory study on faults in web API integration in a large-scale payment company](https://consensus.app/papers/details/w:14ae71db-c032-4caa-8a7b-9e05d4e3e60e/?utm_source=claude_desktop) (Joop Aué, Mauricio Finavaro Aniche et al., 2018, ICSE-SEIP)
12. [Web APIs: Features, Issues, and Expectations – A Large-Scale Empirical Study of Web APIs From Two Publicly Accessible Registries Using Stack Overflow and a User Survey](https://consensus.app/papers/details/w:06da7be4-c5c8-434c-bf35-d4021b357e0f/?utm_source=claude_desktop) (Neng Zhang, Ying Zou et al., 2022, IEEE Transactions on Software Engineering)
13. [Usos y problemas de las APIs Web en la República Argentina](https://consensus.app/papers/details/w:0f82afba-19cd-49af-8b97-be6c4f620e14/?utm_source=claude_desktop) (Marcela Alejandra Constanzo, Sandra Isabel Casas et al., 2022, Revista Tecnología y Ciencia, DOI: 10.33414/rtyc.44.79-97.2022)
14. [An Empirical Study of Web Services Topics in Web Developer Discussions on Stack Overflow](https://consensus.app/papers/details/w:2c4b3f49-3edd-44b6-a76c-bf8d44f92bff/?utm_source=claude_desktop) (Khalid Mahmood, Ghulam Rasool et al., 2023, IEEE Access, DOI: 10.1109/access.2023.3238813)
15. [A field study of API learning obstacles](https://consensus.app/papers/details/w:4fd14a04-d941-4bdb-b119-3a53ad1a3a2a/?utm_source=claude_desktop) (Martin P. Robillard and Robert A DeLine, 2010, Empirical Software Engineering, DOI: 10.1007/s10664-010-9150-8)
16. [What Makes APIs Hard to Learn? The Answers of Developers](https://consensus.app/papers/details/w:64a20b8a-66f1-4cf0-8bce-e7b70d0787cc/?utm_source=claude_desktop) (Martin P. Robillard, 2009, IEEE Software, DOI: 10.1109/ms.2009.116)
17. [How API Documentation Fails](https://consensus.app/papers/details/w:1b22b65c-ac51-4824-beba-4c17ef4dfc55/?utm_source=claude_desktop) (Gias Uddin and Martin P. Robillard, 2015, IEEE Software, DOI: 10.1109/ms.2014.80)
18. [Challenges of API Documentation from a Provider Perspective and Best Practices for Examples in Public Web API Documentation](https://consensus.app/papers/details/w:4e6599cb-7610-48e3-98db-07f5daec34d4/?utm_source=claude_desktop) (Gloria Bondel, Arif Cerit and Florian Matthes, 2022, International Conference on Enterprise Information Systems, DOI: 10.5220/0011089700003179)
19. [Data pipeline quality: Influencing factors, root causes of data-related issues, and processing problem areas for developers](https://consensus.app/papers/details/w:e93ba261-2b08-480d-961d-8b36adc52fac/?utm_source=claude_desktop) (Harald Foidl, Valentina Golendukhina et al., 2023, Journal of Systems and Software, DOI: 10.1016/j.jss.2023.111855)
20. [How do professionals perceive legacy systems and software modernization?](https://consensus.app/papers/details/w:6a2b413c-9593-4d6c-b70e-b85bcf71ae45/?utm_source=claude_desktop) (Ravi Khadka, Belfrit V. Batlajery et al., 2014, ICSE, DOI: 10.1145/2568225.2568318)
21. [Revisiting Legacy Software System Modernization](https://consensus.app/papers/details/w:79321304-b920-4d0e-858a-4e2a43dfba7b/?utm_source=claude_desktop) (Ravi Khadka, 2016, Utrecht University Repository)
22. [A Systematic Mapping Study on Legacy System Modernization](https://consensus.app/papers/details/w:4805abbc-6d7d-403e-ae1b-144554f7165d/?utm_source=claude_desktop) (Everton de Vargas Agilar, Rodrigo Bonifácio and Edna Dias Canedo, 2016, SEKE, DOI: 10.18293/seke2016-059)
23. [An Industry View about Legacy Systems](https://consensus.app/papers/details/w:9d484b62-560a-421a-be62-f84303ada945/?utm_source=claude_desktop) (Andréa Sabedra Bordin and Luiza Garcia, 2024, VEM 2024, DOI: 10.5753/vem.2024.3914)
24. [Challenges in migrating legacy software systems to the cloud — an empirical study](https://consensus.app/papers/details/w:a582f424-4960-4ef5-a39a-83d6c7eac031/?utm_source=claude_desktop) (Mahdi Fahmideh, Farhad Daneshgar et al., 2017, Information Systems, DOI: 10.1016/j.is.2017.03.008)
25. [Redefining Legacy: A Technical Debt Perspective](https://consensus.app/papers/details/w:64eba95e-7632-4b9e-b196-0d8c3ac80d28/?utm_source=claude_desktop) (Ben D. Monaghan and Julian Michael Bass, 2020, Lecture notes in computer science, DOI: 10.1007/978-3-030-64148-1_16)
26. [When Stakeholder-Centric Requirements Engineering is not Enough: An Action Research Study on Legacy System Modernisation](https://consensus.app/papers/details/w:3ddf9583-3b79-4617-a362-8dc6cf445843/?utm_source=claude_desktop) (Ruward S. Karper, Damian A. Tamburri et al., 2026, IEEE RE, DOI: 10.1109/re68928.2026.00040)
27. [Investigating success factors in enterprise application integration: a case-driven analysis](https://consensus.app/papers/details/w:c316e3ea-85a4-43c7-862b-60b4f66ace62/?utm_source=claude_desktop) (Wing Lam, 2005, European Journal of Information Systems, DOI: 10.1057/palgrave.ejis.3000530)
28. [Understanding and Managing Enterprise Systems Integration](https://consensus.app/papers/details/w:811cfee9-a498-404f-8054-2db91504bde2/?utm_source=claude_desktop) (Tommi Kähkönen, 2017, LUTPub)
29. [Managing application integration capabilities](https://consensus.app/papers/details/w:aad709bf-db49-41b1-936b-8222e6061ecb/?utm_source=claude_desktop) (Annika Jokinen, 2021, University of Turku)
30. [Empirical study of attributes and perceived benefits of applications integration for enterprise systems](https://consensus.app/papers/details/w:9f17464a-6a1d-4fc3-bb0c-2fe769c2abe1/?utm_source=claude_desktop) (Lester A. Singletary, 2003, Louisiana State University, DOI: 10.31390/gradschool_dissertations.1776)
31. [Understanding enterprise systems-enabled integration](https://consensus.app/papers/details/w:f9b3d70a-ab7a-4d0b-997f-52aa8251c896/?utm_source=claude_desktop) (Olga Volkoff, Diane M. Strong and Michael B. Elmes, 2005, European Journal of Information Systems, DOI: 10.1057/palgrave.ejis.3000528)
32. [A framework for addressing the challenges of business process change during enterprise systems integration](https://consensus.app/papers/details/w:f6705ab5-ecf2-4f13-87f0-fa7e169ebbae/?utm_source=claude_desktop) (Vahid Javidroozi, Hanifa Shah and Gerald Feldman, 2019, Business Process Management Journal, DOI: 10.1108/bpmj-03-2019-0128)
33. [Federated Identity Management Challenges](https://consensus.app/papers/details/w:69607ab6-b99c-4292-a39e-d8264879f17c/?utm_source=claude_desktop) (Jostein Jensen, 2012, ARES, DOI: 10.1109/ares.2012.68)
34. [30P. Federated Identity Management: Why is Adoption so Low?](https://consensus.app/papers/details/w:b04c39f2-2826-4c96-bf5c-2bcf85ae2786/?utm_source=claude_desktop) (Keith Ivy, Sue A. Conger and Brett J. L. Landry, 2010, CONF-IRM 2010 Proceedings)
35. [Federated Identity Management - We Built It; Why Won't They Come?](https://consensus.app/papers/details/w:3fca941f-b84e-4e87-97d5-deef139d09ac/?utm_source=claude_desktop) (Jostein Jensen and Martin Gilje Jaatun, 2013, IEEE Security & Privacy, DOI: 10.1109/msp.2012.135)
36. [Benefits of Federated Identity Management - A Survey from an Integrated Operations Viewpoint](https://consensus.app/papers/details/w:998acc68-18af-4851-80a3-8acc7f0e3ef4/?utm_source=claude_desktop) (Jostein Jensen, 2011, Lecture notes in computer science, DOI: 10.1007/978-3-642-23300-5_1)
37. [Federated Identity Management and Usage Control - Obstacles to Industry Adoption](https://consensus.app/papers/details/w:5c6746ae-2777-4d5a-8f71-8a248ec0d92e/?utm_source=claude_desktop) (Jostein Jensen and Åsmund Ahlmann Nyre, 2013, ARES, DOI: 10.1109/ares.2013.10)
38. [Federated Identity Management: Shortcomings of existing standards](https://consensus.app/papers/details/w:5418ad67-9fc0-4dc9-b070-83c32fa76bf2/?utm_source=claude_desktop) (Wolfgang Hommel and Helmut Reiser, 2005)
39. [The Implementation of Federated Digital Identifiers in Health Care: Rapid Review](https://consensus.app/papers/details/w:aad37ce7-0df7-464c-bf0c-6c3f7433de6c/?utm_source=claude_desktop) (Karishini Ramamoorthi, Vess Stamenova et al., 2024, Journal of Medical Internet Research, DOI: 10.2196/45751)
40. [OAuch: Exploring Security Compliance in the OAuth 2.0 Ecosystem](https://consensus.app/papers/details/w:53d74640-92a5-42a7-998d-7162a774935e/?utm_source=claude_desktop) (Pieter Philippaerts, Davy Preuveneers and Wouter Joosen, 2022, RAID, DOI: 10.1145/3545948.3545955)
41. [Best current practices for OAuth/OIDC Native Apps](https://consensus.app/papers/details/w:97a331c1-0e6d-4e44-8397-f6f31eed1b30/?utm_source=claude_desktop) (Amir Sharif, Roberto Carbone et al., 2022, Journal of Information Security and Applications, DOI: 10.1016/j.jisa.2021.103097)
42. [“Only as Strong as the Weakest Link”: On the Security of Brokered Single Sign-On on the Web](https://consensus.app/papers/details/w:e97ad9bf-d4f2-4ada-9855-23a6ff386787/?utm_source=claude_desktop) (Tommaso Innocenti, Louis Jannett et al., 2025, IEEE Symposium on Security and Privacy, DOI: 10.1109/sp61157.2025.00024)
43. [Fail through the Cracks: Cross-System Interaction Failures in Modern Cloud Systems](https://consensus.app/papers/details/w:149940ee-57f4-4149-83bf-ebfbea28c7df/?utm_source=claude_desktop) (Lilia Tang, Chaitanya Bhandari et al., 2023, EuroSys, DOI: 10.1145/3552326.3587448)
44. [Cloud Incident Data: An Empirical Analysis](https://consensus.app/papers/details/w:9c636ab4-535e-40c1-9db7-6e69f7d665d1/?utm_source=claude_desktop) (Lance Fiondella, Swapna S. Gokhale and Veena B. Mendiratta, 2013, IEEE International Conference on Cloud Engineering, DOI: 10.1109/ic2e.2013.28)
45. [Cloud Uptime Archive: Open-Access Availability Data of Web, Cloud, and Gaming Services](https://consensus.app/papers/details/w:54e66a03-de26-4b41-914a-6e29ddbbe0b5/?utm_source=claude_desktop) (Sacheendra Talluri, Dante Niewenhuis et al., 2026, IEEE Transactions on Parallel and Distributed Systems, DOI: 10.1109/tpds.2026.3673519)
46. [Understanding Real-World Timeout Problems in Cloud Server Systems](https://consensus.app/papers/details/w:f22486ed-1bc1-47e4-9376-aa01a0d52f21/?utm_source=claude_desktop) (Ting Dai, Jingzhu He et al., 2018, IEEE International Conference on Cloud Engineering, DOI: 10.1109/ic2e.2018.00022)
47. [Retry Amplification in Distributed Systems: ASystematic Analysis of Retry Policies and TheirRole in Cascading Failures](https://consensus.app/papers/details/w:6c927aea-b75e-4fae-9783-b6d6c7e6a850/?utm_source=claude_desktop) (Rishabh Mehan, 2026, SSRN Electronic Journal, preprint, DOI: 10.2139/ssrn.6313332)
48. [How The Retry Pattern Impacts Application Performance: A Controlled Experiment](https://consensus.app/papers/details/w:b084b598-49a7-4fc8-b807-8b56c184e5c4/?utm_source=claude_desktop) (Carlos Mendes Aderaldo and Nabor C. Mendonça, 2023, Brazilian Symposium on Software Engineering, DOI: 10.1145/3613372.3613409)
49. [Metastable failures in distributed systems](https://consensus.app/papers/details/w:6a892ab9-d31d-4991-b27f-1090233ca65c/?utm_source=claude_desktop) (Nathan Grasso Bronson, Abutalib Aghayev et al., 2021, HotOS, DOI: 10.1145/3458336.3465286)
50. [If At First You Don’t Succeed, Try, Try, Again...? Insights and LLM-informed Tooling for Detecting Retry Bugs in Software Systems](https://consensus.app/papers/details/w:8b7f4abb-41fd-44f7-b675-42ef58470b25/?utm_source=claude_desktop) (Bogdan Alexandru Stoica, Utsav Sethi et al., 2024, SOSP, DOI: 10.1145/3694715.3695971)
51. [Power and Trust: Critical Factors in the Adoption and Use of Electronic Data Interchange](https://consensus.app/papers/details/w:462bb5d9-e19f-4381-b503-28e3ac23b64b/?utm_source=claude_desktop) (Paul Hart and Carol Saunders, 1997, Organization Science, DOI: 10.1287/orsc.8.1.23)
52. [Emerging Electronic Partnerships: Antecedents and Dimensions of EDI Use from the Supplier’s Perspective](https://consensus.app/papers/details/w:f8beb3bc-52bd-4391-b1bf-19352cedec1c/?utm_source=claude_desktop) (Paul J. Hart and Carol Saunders, 1998, Journal of Management Information Systems, DOI: 10.1080/07421222.1998.11518187)
53. [Effects of Relational Factors and Channel Climate on EDI Usage in the Customer-Supplier Relationship](https://consensus.app/papers/details/w:fb040a71-274a-48eb-bc4e-7f9b202f182d/?utm_source=claude_desktop) (Jai-Yeol Son, Sridhar Narasimhan and Frederick J. Riggins, 2005, Journal of Management Information Systems, DOI: 10.1080/07421222.2003.11045839)
54. [The Role of Interorganizational and Organizational Factors on the Decision Mode for Adoption of Interorganizational Systems](https://consensus.app/papers/details/w:d03de4d6-7a4b-4c79-b447-b212e6201afb/?utm_source=claude_desktop) (G. Prem Premkumar and Keshavamurthy Ramamurthy, 1995, Decision Sciences, DOI: 10.1111/j.1540-5915.1995.tb01431.x)
55. [Implementation of Electronic Data Interchange: An Innovation Diffusion Perspective](https://consensus.app/papers/details/w:1e3fbb68-ac6c-4019-9e68-e48522662f42/?utm_source=claude_desktop) (G. Prem Premkumar, Keshavamurthy Ramamurthy and Sree Nilakanta, 1994, Journal of Management Information Systems, DOI: 10.1080/07421222.1994.11518044)
56. [Research Report: Empirical Test of an EDI Adoption Model](https://consensus.app/papers/details/w:d7c85a54-74bc-4600-bf08-2af4aabbcafb/?utm_source=claude_desktop) (Paul Chwelos, Izak Benbasat and Albert S. Dexter, 2001, Information Systems Research, DOI: 10.1287/isre.12.3.304.9708)
57. [Predicting Intention to Adopt Interorganizational Linkages: An Institutional Perspective](https://consensus.app/papers/details/w:215aeba0-e8b5-45c6-bcd7-ad3260b1aa07/?utm_source=claude_desktop) (H. H. Teo, Kwok‐Kee Wei and Izak Benbasat, 2003, MIS Quarterly, DOI: 10.2307/30036518)
58. [Interdependent Benefits from Interorganizational Systems: Opportunities for Business Partner Reengineering](https://consensus.app/papers/details/w:c346be8e-590c-48a5-8215-6948148c421b/?utm_source=claude_desktop) (Frederick J. Riggins and Tridas Mukhopadhyay, 1994, Journal of Management Information Systems, DOI: 10.1080/07421222.1994.11518039)
59. [Electronic Data Interchange: Research Review and Future Directions](https://consensus.app/papers/details/w:51e71a60-c97a-479d-80a8-bf62f69d5f03/?utm_source=claude_desktop) (Sriram Narayanan, Ann S. Marucheck and Robert B. Handfield, 2009, Decision Sciences, DOI: 10.1111/j.1540-5915.2008.00218.x)
60. [Analysis of laboratory data transmission between two healthcare institutions using a widely used point-to-point health information exchange platform: a case report](https://consensus.app/papers/details/w:d586a2ea-a8e9-4935-b7fe-04d5c3ac8ff0/?utm_source=claude_desktop) (Hung S. Luu, Walter Scott Campbell et al., 2024, JAMIA Open, DOI: 10.1093/jamiaopen/ooae032)
61. [Successes and Barriers of Health Information Exchange Participation Across Hospitals in South Carolina From 2014 to 2020: Longitudinal Observational Study](https://consensus.app/papers/details/w:ade48199-f5af-4328-8765-da1b4a141c56/?utm_source=claude_desktop) (Zhong Li, Melinda A. Merrell et al., 2023, JMIR Medical Informatics, DOI: 10.2196/40959)
62. [Success and Challenges Querying OMOP-transformed EHR Data from Different Healthcare Organizations](https://consensus.app/papers/details/w:b7e7d817-ce15-4a36-887b-8ed6d15ff1fd/?utm_source=claude_desktop) (Colin Purmal, Michael Edwin Matheny et al., 2025, ACI Open, DOI: 10.1055/a-2668-3461)
63. [The Impact of Electronic Health Record Interoperability on Safety and Quality of Care in High-Income Countries: Systematic Review](https://consensus.app/papers/details/w:5fb2b5a2-1229-4344-a771-db623d5d47b8/?utm_source=claude_desktop) (Edmond Li, Jonathan M Clarke et al., 2022, Journal of Medical Internet Research, DOI: 10.2196/38144)
64. [Differential Protocol Parsing Exploits in Distributed Health Information Exchange Networks: Language-Theoretic Security Analysis of Federated EHR Interoperability Infrastructure](https://consensus.app/papers/details/w:512e1b10-90ae-4606-ab44-3052a42279de/?utm_source=claude_desktop) (Jitendra Gupta, 2026, International Journal of Intelligent Systems and Data Science, DOI: 10.67231/drve8d67)
65. [Fast Healthcare Interoperability Resources (FHIR)–Based Interoperability Design in Indonesia: Content Analysis of Developer Hub’s Social Networking Service](https://consensus.app/papers/details/w:e7a55d96-004d-47c8-8029-8d59ccd48126/?utm_source=claude_desktop) (Lukman Heryawan, Yukiko Mori et al., 2025, JMIR Formative Research, DOI: 10.2196/51270)
66. [Challenges in enterprise software integration: An industrial study using repertory grids](https://consensus.app/papers/details/w:682b2a25-9587-4e25-89c7-8b9a36610393/?utm_source=claude_desktop) (Heidi J. Rognerud and Jo Erskine Hannay, 2009, ESEM, DOI: 10.1109/esem.2009.5316045)
67. [Taxonomy of Factors Causing Integration Failure during Global Software Development](https://consensus.app/papers/details/w:fad74102-3901-46c1-a014-5f3a4b082f66/?utm_source=claude_desktop) (Atique Ahmad Zafar, Shahela Saif et al., 2017, IEEE Access, DOI: 10.1109/access.2017.2782843)
68. [Heterogeneous Systems Testing Techniques: An Exploratory Survey](https://consensus.app/papers/details/w:69f1aa04-50e1-408d-b5f9-157762b141c6/?utm_source=claude_desktop) (Ahmad Nauman Ghazi, Kai Petersen and Jürgen Börstler, 2015, Lecture notes in business information processing, DOI: 10.1007/978-3-319-13251-8_5)
69. [De-Risking Big-Bang ERP Cutover: A Rehearsal-and-Reconciliation Discipline for Coupled, Multi-Company Environments](https://consensus.app/papers/details/w:0e76dffb-c05e-4c8a-a318-e195ebccd43b/?utm_source=claude_desktop) (Luiz Fernando Trinca, 2026, Zenodo working paper, DOI: 10.5281/zenodo.22566538)
70. [A Typology of Phased Migration Strategies for Legacy JSP Interfaces of Clinical Information Systems to React Component Architecture](https://consensus.app/papers/details/w:4121109c-dcb9-40fd-be1f-7df3247308d7/?utm_source=claude_desktop) (Md Thofiq Imamsab, 2026, International Journal of Computer)
71. [Modernizing Legacy Healthcare Systems: A Framework For Seamless Clinical Pharmacy Transitions](https://consensus.app/papers/details/w:eb7e656d-e35d-48da-91b7-cbc5d53bf434/?utm_source=claude_desktop) (Chandra Kiran Yelagam, 2025, Journal of International Crisis and Risk Communication Research, DOI: 10.63278/jicrcr.vi.3602)
