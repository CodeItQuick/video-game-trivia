# APIs & HTTP: Practice Evidence

- **Area:** `api_design`
- **Banks:** `domain/src/api-design-questions/{api-consumer,api-developer,api-designer,principal-api-architect}.ts`
- **Maturity:** L2
- **Passes:** 2
- **Last researched:** 2026-12-21

This area was opened on 2026-12-21 by QUIZ-1063, the first ticket of E74. All
four tiers are in scope, on the reasoning that `security`, `system_design` and
`databases` use: every candidate starts at the entry tier and most never leave
it. No question keys a claim yet.

**The boundary that bounds this ledger.** The area is the HTTP API that a
developer designs, builds and publishes. Most of the bank is vocabulary: which
status code a server returns, what a safe method is, what PUT means against
PATCH. None of that is an empirical claim and none of it belongs here, as in
`security` and `databases`. What has literature is what happens when a team
designs and runs its own API: whether design rules change how well people
understand it, how far real APIs follow REST, what GraphQL measurably costs
against REST, how a provider evolves its own contract, and how often rate
limits, cache headers and CORS policies come out wrong.

**The overlap lines (ADR 0003), drawn before any claim was graded.** The ledger
that grades a claim owns its subject. A source that a neighbour ledger already
cites is not cited here.

- **Against `systems_integration`.** That ledger owns the interface that you
  consume and cannot change. It keeps what providers measurably do to their
  clients and how clients react: semantic versioning violations and the
  deprecate-then-remove data from mined OpenAPI collections
  (`systems_integration-01` to `-14`), API documentation as a consumer meets it
  (`-15` to `-20`), deprecation notices, client reaction and release notes
  (`-70` to `-90`, with the shared-quota backoff row `-89`), failure, timeouts,
  retries and idempotency at an integration point (`-61` to `-68`, `-181` to
  `-200`), and the firm-level effect of opening public APIs (`-170`). This
  ledger owns the interface that you design and publish: HTTP semantics and
  their conformance, REST design rules, the choice of query style, how you
  evolve your own contract, and the limits, cache headers and cross-origin
  policy that you set on your own service. The timeout, circuit breaker and
  retry questions in the bank (`principal-api-architect.ts#3`, `#5`) sit on the
  far side of this line.
- **Against `system_design`.** That ledger owns whole-system architecture. It
  keeps microservice migration outcomes (`system_design-01` to `-13`, `-88` to
  `-90`), consistency, CAP and isolation (`-14` to `-20`, `-43` to `-47`, `-78`
  to `-83`), poor API design as a microservice debt (`-30`), and scaling and
  autoscaling (`-68` to `-77`). Caching tiers and CDN placement stay there too.
  This ledger grades the design of one API surface, not the architecture
  around it.
- **Against `security`.** That ledger owns vulnerabilities, every attack on
  authentication, token handling, multi-factor authentication (`security-109`
  to `-118`) and cryptographic API misuse (`-119` to `-126`). This ledger
  grades CORS only as a design outcome: how often a policy is misconfigured and
  whether developers understand it (`-30`, `-31`). It never grades an exploit.
  The web cache poisoning study that the caching query returned is left to
  `security`. Row `-17` grades a GraphQL schema with no limit on query cost as
  a design outcome, not as an attack.
- **Against `software_testing`.** Consumer-driven contract testing stays with
  `software_testing-37`, and the microservice testing rows `-38` and `-39` stay
  there too. The contract testing query in this pass returned the same
  systematic review, so it yielded no row here.
- **Against `databases`.** What an OFFSET or a keyset query costs inside an
  engine stays with `databases`. This ledger may grade pagination only as an
  API contract that a client sees.

## Claims ledger

| ID | Claim | Grade | Boundary | Sources | Questions |
|---|---|---|---|---|---|
| api_design-01 | Violating common RESTful API design rules lowers how well developers understand an API: in a controlled experiment with 105 participants, the violating version did significantly worse on comprehension for 11 of 12 rules, and experience made no difference | moderate | — | [1] | — |
| api_design-02 | REST API practitioners name adherence to conventions as the most important factor in API usability, but they resist strict guidelines and follow some guidelines while they reject others | moderate | — | [3][4] | — |
| api_design-03 | Few public web APIs that claim to be RESTful follow all REST constraints: of 500 such APIs, 0.8 percent complied strictly with all REST principles | strong | — | [2][5][6][8] | — |
| api_design-04 | Hypermedia controls (HATEOAS, Richardson level 3) are the least implemented REST constraint, and the lack of an agreed hypermedia format is a reported reason | moderate | — | [5][6][7] | — |
| api_design-05 | Industry API experts rate the design rules for Richardson level 2 as critical and the rules for level 3 as less important: of 82 rules, they rated 28 high, 17 medium and 37 low in importance | moderate | — | [8] | — |
| api_design-06 | Adding hypermedia links to an otherwise identical API cut the URLs hardcoded in the client from 17 to 2, but raised the payload by 223 to 314 percent and the latency by 104 to 248 percent | moderate | — | [9] | — |
| api_design-07 | An API at Richardson level 3 is better designed than an API at level 2 | folklore | Searched for and contradicted by [6], which says that a maturity level gives no information about API quality, and by [8], where experts rated level 3 rules as less important | | — |
| api_design-08 | HTTP status code misuse is frequent and systematic in real REST APIs, for example a success code on a response that carries an error | moderate | — | [10][11] | — |
| api_design-09 | REST API designers report that specifications and documentation are often missing, vague or outdated, and that standard error reporting is not sufficient for end users or for debugging | moderate | — | [4] | — |
| api_design-10 | A consistent machine-readable error format measurably lowers the effort of a client integration | unsupported | The error message query returned misuse studies and consumer-side fault data, and no measurement of an error format. The pass 2 error query returned compiler error message studies with novice programmers and consumer-side fault data, and still no measurement of an API error format | | — |
| api_design-11 | In a controlled experiment, developers needed less time to implement queries in GraphQL than in REST (6 against 9 minutes, median), and the gap grew for REST endpoints with many parameters | moderate | — | [12] | — |
| api_design-12 | Whether REST or GraphQL performs better depends on the query: REST was faster for flat queries and large result sets, and GraphQL was faster for nested queries and returned smaller responses when the client selected fields | moderate | — | [13][14][16][34] | — |
| api_design-13 | A GraphQL server uses more CPU than a REST server that returns the same data | contested | Pass 2 regraded this from moderate. [15], [17] and [18] found more CPU use for GraphQL, but in a large information system [34] found GraphQL used 37 percent less CPU and 40 percent less memory than REST. The workload and the fields that the client selects decide | [15][17][18][34] | — |
| api_design-14 | GraphQL is faster than REST, so a move to GraphQL improves API performance | folklore | The belief is documented in [34]. Searched for and contradicted by [13], [15] and [17], where REST was faster for flat queries and large results | | — |
| api_design-15 | Published REST against GraphQL comparisons are small benchmarks with no standard method or production-scale test, and they reach no consensus on which performs better | moderate | — | [18][19][64] | — |
| api_design-16 | Developers at a company that runs both styles judge that neither GraphQL nor REST can replace the other | moderate | — | [20] | — |
| api_design-17 | A majority of GraphQL APIs are open to denial of service through complex queries, because their schemas do not limit query cost | moderate | — | [21] | — |
| api_design-18 | Teams that evolve their own microservice APIs rely mainly on backward compatibility, versioning and close collaboration between teams, and they name change impact analysis and poor communication of changes as main challenges | moderate | — | [22] | — |
| api_design-19 | Consumers that stay on outdated versions push the provider API toward design degradation, and providers report tight organizational coupling and consumer lock-in as the result | moderate | — | [22] | — |
| api_design-20 | Web APIs mostly grow in size over their history, although some shrink | moderate | — | [23][24] | — |
| api_design-21 | A backward-compatible web API only ever grows | folklore | The expectation is documented and contradicted in [24], which found APIs with a more variable history, and in [23] | | — |
| api_design-22 | In one provider's collection of public REST APIs, the number of breaking changes per release tended to fall as new versions were released | moderate | — | [25] | — |
| api_design-23 | A new version of a provider's REST API can break requests that worked before, in the service as well as in its specification: 17 versions of one cloud API held 14 regressions, 5 in the specifications and 9 in the services | moderate | — | [26] | — |
| api_design-24 | The effect of an API rate limit on the success and failure rates that clients see can be predicted from the workload and the limit, with a low prediction error, and few studies measure that effect at all | moderate | — | [27] | — |
| api_design-25 | No shared standard exists for how to configure an API rate limit, and some API management platforms do not support the techniques that a provider needs | moderate | — | [28][80] | — |
| api_design-26 | API-first (design-first) development has been shown to reduce integration failures and to speed delivery | folklore | Asserted in [35] and [36] with no measurement. [36] states that it gives none. [29] and [30] report that academic studies of API-first are scarce. The pass 2 design-first query returned one team burndown chart, one anonymous case report and one interview thesis, and no controlled measurement | | — |
| api_design-27 | API-first development has almost no academic study, and in one case study the dependence on tools forced changes to the specification and limited automated implementation | moderate | — | [29][30] | — |
| api_design-28 | Missing cache headers and redundant API calls are common in production web applications: each affected 67 percent of 18 measured sites | moderate | — | [31][57] | — |
| api_design-29 | Conditional requests with ETags measurably cut the bandwidth that web API clients use in production | unsupported | The caching query returned simulations of web objects and security studies, and no measurement of conditional requests on an API. Two pass 2 caching queries returned validator error rates and a latency simulation, and still no bandwidth measurement on an API | | — |
| api_design-30 | Many CORS policies are misconfigured: of 6,862 sites in the top 50,000 that use CORS, 2,014 (29.4 percent) had at least one flaw in origin validation | moderate | — | [32] | — |
| api_design-31 | Developers do not understand CORS well, and its policy model and its interactions with other web mechanisms lead to misconfiguration | moderate | — | [33] | — |
| api_design-32 | Offset pagination makes clients see repeated or skipped items when items are inserted during a walk through an API collection | unsupported | The pagination query returned guides and engine benchmarks that assert this, and no measurement on an API. The pass 2 pattern-mining query returned collection patterns from OpenAPI files, and still no measurement of pagination on an API | | — |
| api_design-33 | Linguistic antipatterns, poor naming and documentation of URIs, occur in major public REST APIs: detection studies found them in 15 and 18 widely used APIs such as Facebook and Twitter, in 19 IoT APIs and in microservice APIs, with non-pertinent documentation the most common | moderate | — | [37][38][40][41][42] | — |
| api_design-34 | Private REST APIs have the poorest linguistic design: of 37 public, partner and private APIs with more than 2,500 endpoints, private APIs lacked linguistic design quality the most | moderate | — | [39] | — |
| api_design-35 | Providers in one domain do not share a vocabulary: across 16 cloud computing REST APIs, 90 percent of the terms (3,561 of 3,947) were used by only one provider | moderate | — | [41] | — |
| api_design-36 | How RESTful an API is and how well it is named are largely unrelated: in Google APIs, most pairs of REST patterns and linguistic patterns showed no or a negligible relationship | moderate | — | [43][44] | — |
| api_design-37 | An API that follows REST design principles also has good names | folklore | Contradicted by [43] and [44], which found a negligible relationship between RESTful design quality and linguistic quality in Google APIs | | — |
| api_design-38 | API developers in a survey judged that APIs which follow linguistic patterns are easier to understand and read | moderate | — | [86] | — |
| api_design-39 | Microservice API patterns improve understandability: in a controlled experiment, five of six patterns made participants answer faster or more correctly, mostly with small effects | moderate | — | [45] | — |
| api_design-40 | Experienced developers are not slowed down by an API that breaks REST design rules | folklore | Contradicted by [1], where violations did worse on comprehension for 11 of 12 rules and experience made no difference | | — |
| api_design-41 | Good documentation makes up for an API that breaks REST design rules | folklore | Contradicted by [1], which concludes that documentation only partly mitigates the comprehension problems that rule violations cause and is not a sufficient remedy | | — |
| api_design-42 | Company REST API style guides disagree with each other: a comparison of guidelines from different companies found a lack of consistency on several topics and different readings of simple and intuitive, and practitioners tailor guidelines to their own organization | moderate | — | [82][3] | — |
| api_design-43 | API producers at a large API provider rated its published design rules, its API linter and its readability program positively | moderate | — | [83] | — |
| api_design-44 | Almost no deployed HTTP system or published API description conforms fully to the HTTP specifications: most of 9,990 live hosts broke at least one of 106 rules, only about 1 percent of 3,916 OpenAPI documents had no violation of 390 rules, and few popular websites implement HTTP completely | strong | — | [46][48][49] | — |
| api_design-45 | Static analysis of more than 2,300 public OpenAPI descriptions found a median of 20 REST design rule violations per API: a missing Content-Type and a missing 401 response were the most frequent, and tunneling other methods through GET or POST was rare (0.26 percent) | moderate | — | [47] | — |
| api_design-46 | Few web resources advertise PUT, PATCH or DELETE: of 40,870 live URIs, about 55 percent claimed GET and POST in the Allow header and less than 2 percent claimed PUT, PATCH or DELETE | moderate | — | [50] | — |
| api_design-47 | Real REST APIs break HTTP method semantics in ways that only a sequence of calls shows: fuzzing with HTTP semantic oracles, such as a check that PUT is idempotent, found 166 faults in 36 real-world APIs | moderate | — | [51] | — |
| api_design-48 | Many real REST APIs put implementation or format extensions such as .php or .json in their URLs, while most of them meet the other URL naming heuristics | moderate | — | [5] | — |
| api_design-49 | Even the REST APIs of major cloud providers follow only part of the published best practices: Google Cloud followed 66 percent, OpenStack 62 percent and OCCI 56 percent of 73 practices | moderate | — | [52] | — |
| api_design-50 | Websites that break HTTP do so because of their configuration, not because their servers cannot implement HTTP correctly | moderate | — | [49] | — |
| api_design-51 | The HTTP change validators Last-Modified and ETag are often missing or wrong, and a significant fraction of responses carry detectable errors in timestamp header fields | moderate | — | [58][59] | — |
| api_design-52 | Missing or inaccurate cache directives leave reusable responses uncached: over 33 percent of unchanged HTML resources carried no Last-Modified time or other directive, 15 to 40 percent of web objects could not be cached, and proper server configuration could make more than 30 percent of uncachable objects cachable | strong | — | [53][54][55][56][57] | — |
| api_design-53 | The cache headers that a server sets do not always reach the client unchanged: 25 percent of measured networks modified HTTP headers, and 5 percent edited a preset Cache-Control header | moderate | — | [60] | — |
| api_design-54 | A Cache-Control directive behaves the same way in every browser | folklore | Contradicted by [62], whose 397 test cases found many differences and discrepancies with the caching standards in desktop and mobile Chrome, Firefox, Safari and Edge | | — |
| api_design-55 | The headers on a response tell whether a cache served it | folklore | Contradicted by [61], which found hidden caches that do not advertise themselves through headers on 5.8 percent of the Tranco top 50,000 sites, and by [60], where networks added, edited or removed cache headers | | — |
| api_design-56 | Moving clients from REST to GraphQL cuts response size: in seven migrated systems the JSON returned fell by 94 percent in fields and 99 percent in bytes (median), and field selection made responses up to 94 percent smaller | moderate | — | [63][14] | — |
| api_design-57 | One GraphQL query can replace many REST calls: studies report between 17 and 1,002 REST requests reduced to one GraphQL request, and for a workflow of five sequential calls, fetch time fell by a factor of 2 to 4 | moderate | — | [64][65] | — |
| api_design-58 | A GraphQL response can be much larger than its query suggests, and static query cost analyses that ignore common GraphQL conventions both over-estimate and under-estimate the cost | moderate | — | [66][67] | — |
| api_design-59 | How a GraphQL server resolves nested fields, the N+1 problem, has a significant effect on its performance, and tools that solve it differ in how much they help | moderate | — | [68][69] | — |
| api_design-60 | GraphQL always sends less data over the network than REST | folklore | Asserted in [71]. Contradicted by [70], where GraphQL consistently transferred more data than REST because nested queries returned full objects | | — |
| api_design-61 | gRPC sends smaller payloads than REST with JSON: benchmarks found the smallest data volume for gRPC, an exchange volume about 2.5 times smaller, and lower payloads under load | moderate | — | [72][73][74] | — |
| api_design-62 | gRPC is faster than REST | contested | REST did better for small payloads and low traffic in [75] and [76], and had the best throughput and response time in [72]. gRPC did better for large payloads in [75] and [76], and for small messages in [77]. [76] found no statistically significant difference and notes that its REST used HTTP/1.1 while its gRPC used HTTP/2. Payload size, load and protocol version decide | [72][75][76][77] | — |
| api_design-63 | Developer-written OpenAPI descriptions leave out much of the implemented API: across 53 real APIs, generated specifications covered on average 43.54 percent more entities than the developer-provided ones, and REST API designers report that specifications are often missing, vague or outdated | moderate | — | [81][4] | — |
| api_design-64 | A diff of two API specifications sees structural changes and misses behavioral ones: the standard OpenAPI diff tool detects no behavioral change, and in one cloud API, 9 of 14 regressions were in the service and not in its specification | moderate | — | [85][26] | — |
| api_design-65 | Providers version their APIs in many different ways: across 603,293 API specifications, developers used more than 50 version identifier formats and a mix of metadata, URL, header and dynamic versioning, and some APIs served up to 14 versions at the same time | moderate | — | [78][79] | — |
| api_design-66 | About two thirds of 500 public REST APIs let a client select the major version in the request | moderate | — | [22] | — |
| api_design-67 | Rate limits are rarely machine readable in an API description: OpenAPI has no construct for them, only 316 of 168,402 OpenAPI descriptions declared limit information through response headers, and API limitations are neither structured nor standardized | moderate | — | [28][80] | — |
| api_design-68 | Transactional idempotency keys prevent duplicate effects from retried requests: in fault-injection runs, naive order designs created one order per retried submission, while a design with idempotency keys showed no invariant violation at about 2.7 times the median latency | moderate | — | [84] | — |

## Research log

| Pass | Date | Level reached | Queries | Added |
|---|---|---|---|---|
| 1 | 2026-12-21 | L1 | 11 | 32 claims, graded: 1 strong, 24 moderate, 4 folklore, 3 unsupported |
| 2 | 2026-12-21 | L2 | 18 | 36 claims (`-33` to `-68`): 2 strong, 27 moderate, 6 folklore, 1 contested. `-13` regraded from moderate to contested. `-12`, `-15`, `-25` and `-28` gained a source |

The second query hit one rate limit. It ran again after a wait of 30 seconds
and returned results.

Pass 2 (QUIZ-1063) hit no rate limit. It aimed at the thinnest lines first.
Five queries returned no new row: pagination, error formats, design-first,
CORS and the second idempotency angle. Three returned sources that a neighbour
ledger already cites, and the pass dropped them: the breaking change
literature review, the Respector specification study and the payment fault
study all sit in `systems_integration`. The cache poisoning and cache
deception studies stay with `security`. The LLM agent idempotency studies stay
with the agent ledgers.

### Queries already run

Verbatim, so a later pass can target what these did not reach.

- `REST API design rules adherence empirical analysis of web APIs`
- `GraphQL versus REST empirical comparison developers performance`
- `web API error messages HTTP status codes effect on developers empirical study`
- `breaking change detection classification OpenAPI specification evolution REST API providers`
- `HTTP caching conditional requests ETag Cache-Control web APIs measurement study`
- `API rate limiting design provider quota policies empirical study`
- `API-first specification-first development OpenAPI design practice industrial case study`
- `CORS misconfiguration measurement cross-origin resource sharing deployment in the wild`
- `consumer-driven contract testing microservices API empirical study practitioners`
- `pagination design web APIs offset cursor collections empirical analysis`
- `hypermedia HATEOAS adoption in web APIs empirical evidence`
- `REST API URI naming design linguistic antipatterns detection`
- `HTTP method semantics idempotency safe methods conformance violations in real-world REST APIs`
- `HTTP cache-control header misconfiguration measurement websites cacheability`
- `large-scale explorative study of web caching validators Last-Modified ETag usage in responses`
- `GraphQL reduces over-fetching response size number of requests migration study`
- `gRPC versus REST latency throughput payload size experimental comparison`
- `OpenAPI diff tools breaking change detection accuracy evaluation false positives`
- `web API versioning strategies URI header versioning adopted by API providers empirical analysis`
- `rate limit headers and throttling policies declared in OpenAPI descriptions of web APIs`
- `API design patterns adoption in OpenAPI specifications pagination filtering mining study`
- `web API error response messages quality developers debugging problems empirical study`
- `API style guide governance linting adoption in organizations REST API guidelines analysis`
- `practitioner beliefs about REST API design not supported by empirical evidence misconceptions`
- `misconceptions about GraphQL performance N+1 problem caching difficulties practitioners`
- `design-first versus code-first OpenAPI specification development comparison developers`
- `Access-Control-Allow-Origin wildcard credentials misconfiguration prevalence web servers APIs`
- `idempotency keys for POST requests duplicate request handling web API design evaluation`
- `web developers misunderstand HTTP caching headers survey developer knowledge cache directives`

## Open gaps

**Five candidate category lines for the bank**, with the keyable claims that
each holds after pass 2, counted by hand. QUIZ-1064 decides the final lines.

| Line | Keyable | Folklore | Contested | Claims |
|---|---|---|---|---|
| REST Design & Usability | 12 | 3 | 0 | `-01`, `-02`, `-05`, `-09`, `-33` to `-36`, `-38`, `-39`, `-42`, `-43`, folklore `-37`, `-40`, `-41` |
| HTTP Semantics & Conformance | 12 | 1 | 0 | `-03`, `-04`, `-06`, `-08`, `-44` to `-51`, folklore `-07` |
| Query Styles (REST and GraphQL) | 10 | 2 | 2 | `-11`, `-12`, `-15` to `-17`, `-56` to `-59`, `-61`, folklore `-14`, `-60`, contested `-13`, `-62` |
| Contracts, Versioning & Evolution | 10 | 2 | 0 | `-18` to `-20`, `-22`, `-23`, `-27`, `-63` to `-66`, folklore `-21`, `-26` |
| Protective Design (limits, caching, CORS) | 9 | 2 | 0 | `-24`, `-25`, `-28`, `-30`, `-31`, `-52`, `-53`, `-67`, `-68`, folklore `-54`, `-55` |

That is 53 keyable claims over five lines, up from 25. Two lines reach 12.
Every line now has at least one folklore row.

**No line reaches 16, and two cannot reach it on the supply that this pass
found.** Contracts, Versioning & Evolution is thin because `systems_integration`
owns the mined OpenAPI datasets, the semantic versioning data and the
deprecation data. Protective Design is thin because the CORS and cache
literature is mostly attack research, which `security` owns. The redraw that
fits the supply is four lines:

- **REST Design & Usability**, 12, unchanged.
- **HTTP Semantics & Caching**, 15: the 12 conformance claims plus the cache
  header claims `-28`, `-52` and `-53`, with folklore `-07`, `-54` and `-55`.
- **Query Styles (REST, GraphQL and gRPC)**, 10, unchanged.
- **Contracts, Limits & Evolution**, 16: the 10 contract claims plus `-24`,
  `-25`, `-30`, `-31`, `-67` and `-68`.

Two of the four lines still need claims before a gate of 16. Query Styles needs
6: production-scale GraphQL studies, gRPC developer usability, and GraphQL
caching. REST Design & Usability needs 4: controlled experiments on URI naming
and on error formats, and a second source for `-05`, `-34`, `-38`, `-39` and
`-43`.

**What no claim can ever reach.** These questions test vocabulary, and no
finding speaks to vocabulary:

- `api-consumer.ts` #1 (404), #2 (safe method), #3 (201 with Location), #4 (401
  against 403), #6 (Content-Type), #10 (what HTTPS gives)
- `api-developer.ts` #1 (DELETE is idempotent), #3 (ETag with If-None-Match),
  #4 (429 and Retry-After), #5 (PUT against PATCH), #7 (why a preflight), #9
  (no-store)
- `api-designer.ts` #6 (409 Conflict)

Three more questions sit in neighbour ledgers. `principal-api-architect.ts` #3
(timeout and circuit breaker) and #5 (retry amplification) are on the
`systems_integration` side of the line (`-64` to `-68`, `-181`, `-182`).
`api-developer.ts` #10 (a size limit before parsing) is input validation, which
`security` owns. A question in a 400-question bank on these subjects must stay
uncited or move to a subject this ledger grades. Some of the vocabulary
questions can move to an adjacent claim: #3 (ETag) to `-51`, #9 (no-store) to
`-53` or `-54`, and #5 (PUT against PATCH) to `-47`.

**What the L3 pass must target.**

- Boundaries for every strong and moderate claim. Many rows rest on one study,
  one dataset or one preprint: `-46`, `-47` and `-68` are preprints, `-50`,
  `-51` and `-52` rest on data from before 2008, and the GraphQL and gRPC
  benchmarks are small.
- Pagination as an API contract (`-32`), error format effects (`-10`) and
  conditional request savings (`-29`). Three queries over two passes found no
  measurement. A fourth query that still finds none can close them as
  coverage gaps.
- A second source for the single-study rows: `-05`, `-06`, `-11`, `-16`,
  `-17`, `-22` to `-24`, `-30`, `-34`, `-35`, `-38`, `-39`, `-43`, `-45` to
  `-51`, `-53`, `-66`, `-68`.
- CORS as a design outcome. Only `-30` and `-31` stand, and the pass 2 query
  returned attack studies only.

## Sources

1. [Do RESTful API design rules have an impact on the understandability of Web APIs?](https://consensus.app/papers/details/w:8af48303-d744-45c7-ad7a-1b9c7e6902da/?utm_source=claude_desktop) (Justus Bogner et al., 2023, Empirical Software Engineering)
2. [An Analysis of Public REST Web Service APIs](https://consensus.app/papers/details/w:f5982b40-2af4-431d-8199-0d36d4ee0380/?utm_source=claude_desktop) (Andy Neumann et al., 2018, IEEE Transactions on Services Computing)
3. [Developer Perspectives on REST API Usability: A Study of REST API Guidelines](https://consensus.app/papers/details/w:ff5e8fca-ff18-43a6-a93f-e90946b9ac68/?utm_source=claude_desktop) (Sven Matthias Peldszus et al., 2026, ESEC/FSE)
4. [A Qualitative Study of REST API Design and Specification Practices](https://consensus.app/papers/details/w:3fe19abd-627a-4546-9e61-74c9a020c50e/?utm_source=claude_desktop) (Michael J. Coblenz et al., 2023, IEEE VL/HCC)
5. [REST APIs: A Large-Scale Analysis of Compliance with Principles and Best Practices](https://consensus.app/papers/details/w:2203128a-94cb-45e8-bcfe-9669b7ea8d18/?utm_source=claude_desktop) (Carlos Rodríguez et al., 2016, Lecture notes in computer science)
6. [Evaluating the RESTfulness of “APIs from the Rough”](https://consensus.app/papers/details/w:db1ab8c8-2e78-4f60-88cc-64701ab2f6d7/?utm_source=claude_desktop) (Arne Koschel et al., 2019, International Conference on Web Information Systems and Technologies)
7. [Navigational Support for Non HATEOAS-Compliant Web-Based APIs](https://consensus.app/papers/details/w:aa84b7d8-ea9b-4973-bf5e-f85be17290b3/?utm_source=claude_desktop) (Sebastian Kotstein and Christian Decker, 2020, Communications in computer and information science)
8. [Which RESTful API Design Rules Are Important and How Do They Improve Software Quality? A Delphi Study with Industry Experts](https://consensus.app/papers/details/w:767f932b-4e1b-4fdf-b3ac-a252fbf3d954/?utm_source=claude_desktop) (Sebastian Kotstein and Justus Bogner, 2021, Communications in computer and information science)
9. [Impacto de HATEOAS en el rendimiento y la mantenibilidad de APIs REST: comparativa entre los niveles 2 y 3 del RMM](https://consensus.app/papers/details/w:7de3575e-3fe7-4b77-9342-3f10c61fc405/?utm_source=claude_desktop) (Patricio Neptali Vaca Escobar and Jenny Graciela Tamayo Guallpa, 2026, INSTA MAGAZINE)
10. [Detecting HTTP Status Code Misuses in REST APIs via Static and Dynamic Analysis](https://consensus.app/papers/details/w:c9dd09db-f139-4d66-a901-61e3d6545257/?utm_source=claude_desktop) (A. Decrop et al., 2026, arXiv, preprint)
11. [Your OK is a KO to Me: Automated Identification of Anti-Patterns in REST API HTTP Responses](https://consensus.app/papers/details/w:3a886ffd-7627-478e-8e99-cfd063a33b95/?utm_source=claude_desktop) (Sofia Mari et al., 2026, IEEE ICSME)
12. [REST vs GraphQL: A Controlled Experiment](https://consensus.app/papers/details/w:5f069c01-bd32-4e5c-b74f-877775fad0e2/?utm_source=claude_desktop) (Gleison Brito and Marco Túlio Valente, 2020, IEEE ICSA)
13. [Comparison of REST and GraphQL web technology performance](https://consensus.app/papers/details/w:c3350a72-dced-42b0-a03d-0ff76a5fe61f/?utm_source=claude_desktop) (Mateusz Mikuła and Mariusz Dzieńkowski, 2020, Journal of Computer Sciences Institute)
14. [Performance evaluation of REST and GraphQL API aproaches in data retrieval scenarios using NestJS](https://consensus.app/papers/details/w:5490c5f6-c40d-4b05-ae8b-47b7ac4d3e37/?utm_source=claude_desktop) (Kacper Stępień and Maria Skublewska‐Paszkowska, 2025, Journal of Computer Sciences Institute)
15. [GraphQL vs. REST : A Comparison of Runtime Performance](https://consensus.app/papers/details/w:733c18db-c0a3-49ee-a84d-e2bc0244e372/?utm_source=claude_desktop) (Elias Frigård, 2022, DiVA (Linnaeus University))
16. [REST and GraphQL comparative analysis](https://consensus.app/papers/details/w:8488e415-3349-49e4-824e-4ca8fc247039/?utm_source=claude_desktop) (Piotr Margański and Beata Pańczyk, 2021, Journal of Computer Sciences Institute)
17. [Performance evaluation of microservices communication with REST, GraphQL, and gRPC](https://consensus.app/papers/details/w:7d6a0bf7-55fe-4970-910c-de29a34df6e9/?utm_source=claude_desktop) (Muhammad Niswar et al., 2024, International Journal of Electronics and Telecommunications)
18. [Performance Comparison of API Protocols: A Systematic Review of REST, GRPC and Graph QL](https://consensus.app/papers/details/w:fc511153-a288-4342-8739-d1dd57a25a25/?utm_source=claude_desktop) (Munir Ali Mohammed et al., 2026, International Journal of Latest Technology in Engineering Management & Applied Science)
19. [Performance Analysis of Web Microservices with Technological Convergence between REST and GraphQL API Architectures](https://consensus.app/papers/details/w:4d14b795-4627-4b82-8fb0-2ce1aa519119/?utm_source=claude_desktop) (Carlos Arturo Aguilar-Díaz et al., 2026, International Journal of Combinatorial Optimization Problems and Informatics)
20. [Can GraphQL Replace REST? A Study of Their Efficiency and Viability](https://consensus.app/papers/details/w:956cc2a3-5cf4-4593-baf8-347dde1017e6/?utm_source=claude_desktop) (Sri Lakshmi Vadlamani et al., 2021, IEEE/ACM SER&IP)
21. [An Empirical Study of GraphQL Schemas](https://consensus.app/papers/details/w:3a2178bf-a612-4eb3-80cc-d1fe480217ba/?utm_source=claude_desktop) (Erik Wittern et al., 2019, Lecture notes in computer science)
22. [Microservice API Evolution in Practice: A Study on Strategies and Challenges](https://consensus.app/papers/details/w:1bc8bf82-c79e-4cf3-8f31-1b9b1a998d18/?utm_source=claude_desktop) (Alexander Lercher et al., 2024, Journal of Systems and Software)
23. [A Large-scale Empirical Assessment of Web API Size Evolution](https://consensus.app/papers/details/w:99bf1630-0d7a-4495-a529-af46a10ce6ad/?utm_source=claude_desktop) (Fabio Di Lauro et al., 2022, Journal of Web Engineering)
24. [Towards Large-Scale Empirical Assessment of Web APIs Evolution](https://consensus.app/papers/details/w:352479bf-578c-4138-9f78-faabfc7dd15b/?utm_source=claude_desktop) (Fabio Di Lauro et al., 2021, Lecture notes in computer science)
25. [Exploratory Analysis of the Structural Evolution of public REST APIs](https://consensus.app/papers/details/w:cd058f9a-0a86-4e02-b409-a8d17c9037eb/?utm_source=claude_desktop) (Nicolás Robles et al., 2023, CIbSE)
26. [Differential regression testing for REST APIs](https://consensus.app/papers/details/w:b2fa3ba4-a171-4e6c-a6f9-0c8fa4470aed/?utm_source=claude_desktop) (Patrice Godefroid et al., 2020, ACM ISSTA)
27. [Impact of API Rate Limit on Reliability of Microservices-Based Architectures](https://consensus.app/papers/details/w:35ba3ddf-9654-4cbd-905a-29e50f8e490b/?utm_source=claude_desktop) (Amine El Malki et al., 2022, IEEE SOSE)
28. [API Rate Limit Adoption -- A pattern collection](https://consensus.app/papers/details/w:4e49c2e0-ea2f-47d2-8c99-6067fd8e5da8/?utm_source=claude_desktop) (Souhaila Serbout et al., 2023, European Conference on Pattern Languages of Programs)
29. [Adopción de enfoque API-First: Caso de estudio](https://consensus.app/papers/details/w:6d0ed8e5-12a5-462b-86b1-3c70347fe1c1/?utm_source=claude_desktop) (Gustavo Guanuco et al., 2024, Informes Científicos - Técnicos UNPA)
30. [Propuesta y aplicación de una Guía Técnica para adoptar API-FIRST](https://consensus.app/papers/details/w:62b6cda2-bb9f-47b8-8bb6-b5663af5bebb/?utm_source=claude_desktop) (Juan Gabriel Enriquez et al., 2025, Aibi revista de investigación administración e ingeniería)
31. [Software Testing at the Network Layer: Automated HTTP API Quality Assessment and Security Analysis of Production Web Applications](https://consensus.app/papers/details/w:811fc2df-bb41-43a1-8a69-f1a859d819c8/?utm_source=claude_desktop) (Ali Hassaan Mughal et al., 2026, SSRN Electronic Journal, preprint)
32. [Mind the CORS](https://consensus.app/papers/details/w:9cca90a9-267d-43c4-aa4a-8b568abf1794/?utm_source=claude_desktop) (Matteo Golinelli et al., 2023, IEEE TPS-ISA)
33. [We Still Don't Have Secure Cross-Domain Requests: an Empirical Study of CORS](https://consensus.app/papers/details/w:b1bab231-56e0-439e-854f-a82a3b33402b/?utm_source=claude_desktop) (2018, USENIX Security Symposium)
34. [Evaluating GraphQL and REST API Services Performance in a Massive and Intensive Accessible Information System](https://consensus.app/papers/details/w:570ce123-b931-458f-a009-ab0a8ba4302c/?utm_source=claude_desktop) (Armin Lawi et al., 2021, Computers)
35. [Role of Contract-First API Design in Reducing Integration Failures in Large Enterprises](https://consensus.app/papers/details/w:09ec1523-5f71-4770-b661-fc70dde4c426/?utm_source=claude_desktop) (Viplove Goswami, 2025, Journal of Advances in Developmental Research)
36. [API-FIRST ARCHITECTURE: A MODERN APPROACH AND PRACTICAL IMPLEMENTATION IN SOFTWARE ENGINEERING](https://consensus.app/papers/details/w:383570b7-e7db-4412-aa65-38535125ee1a/?utm_source=claude_desktop) (Taner Ahmedov, 2026, Matteh ...)
37. [Semantic Analysis of RESTful APIs for the Detection of Linguistic Patterns and Antipatterns](https://consensus.app/papers/details/w:0bd17a0b-ac22-4f31-8f46-1f7fff6b9f7d/?utm_source=claude_desktop) (Francis Palma, Javier González‐Huerta et al., 2017, International Journal of Cooperative Information Systems)
38. [Are RESTful APIs Well-Designed? Detection of their Linguistic (Anti)Patterns](https://consensus.app/papers/details/w:81c6a396-1205-400e-b2f6-28bbe511020f/?utm_source=claude_desktop) (Francis Palma, Javier González‐Huerta et al., 2015, Lecture notes in computer science)
39. [Investigating the Linguistic Design Quality of Public, Partner, and Private REST APIs](https://consensus.app/papers/details/w:5102f8a3-21b3-44cb-be8b-3b4329d67f0b/?utm_source=claude_desktop) (Francis Palma, Tobias Olsson et al., 2022, IEEE International Conference on Services Computing)
40. [Assessing the linguistic quality of REST APIs for IoT applications](https://consensus.app/papers/details/w:b2ae65cc-dd7f-49de-ab87-0449a0b053f9/?utm_source=claude_desktop) (Francis Palma, Tobias Olsson et al., 2022, Journal of Systems and Software)
41. [A Lexical and Semantical Analysis on REST Cloud Computing APIs](https://consensus.app/papers/details/w:62eeff1a-f082-425d-9526-47757d28224b/?utm_source=claude_desktop) (Fabio Petrillo, Philippe Merle et al., 2018, Communications in computer and information science)
42. [Assessing the Linguistic Design Quality of APIs of Distributed Systems and Microservices](https://consensus.app/papers/details/w:1532085a-4fc1-40ba-89dd-5a2776395c75/?utm_source=claude_desktop) (Krishno Dey, Hung Cao and Francis Palma, 2024, IEEE CASCON)
43. [Are Developers Equally Concerned About Making Their APIs RESTful and the Linguistic Quality? A Study on Google APIs](https://consensus.app/papers/details/w:05a5fcc0-3380-4386-8381-b8e248b004dc/?utm_source=claude_desktop) (Francis Palma, Osama Zarraa and Ahmad Sadia, 2021, Lecture notes in computer science)
44. [Are APIs with Poor Design Subject to Poor Lexicon? : A Google Perspective](https://consensus.app/papers/details/w:87d040a6-217a-41cf-8ce5-fbbb436c88f1/?utm_source=claude_desktop) (Ahmad Sadia and Osama Zarraa, 2020, DiVA (Linnaeus University))
45. [How Do Microservice API Patterns Impact Understandability? A Controlled Experiment](https://consensus.app/papers/details/w:790022a1-762c-496b-9417-039818041fab/?utm_source=claude_desktop) (Justus Bogner, Pawel Wójcik and Olaf Zimmermann, 2024, IEEE ICSA)
46. [Who's Breaking the Rules? Studying Conformance to the HTTP Specifications and its Security Impact](https://consensus.app/papers/details/w:3e5887c5-c7a3-405a-8666-25eee79c20b1/?utm_source=claude_desktop) (Jannis Rautenstrauch and Ben Stock, 2024, ACM ASIA CCS)
47. [RESTRuler: Towards Automatically Identifying Violations of RESTful Design Rules in Web APIs](https://consensus.app/papers/details/w:89f99340-b812-424b-b651-10467dc182fc/?utm_source=claude_desktop) (Justus Bogner, Sebastian Kotstein et al., 2024, IEEE ICSA)
48. [Broken Contracts? Towards Automated Conformance Testing for HTTP Semantics](https://consensus.app/papers/details/w:67ced665-2b72-45c6-963a-0212327ea491/?utm_source=claude_desktop) (Matthias Keckl, Lorenz Gruber et al., 2026, International Conference on Web Information Systems and Technologies)
49. [Non-compliant and Proud: A Case Study of HTTP Compliance](https://consensus.app/papers/details/w:c8dd1e41-2693-4f81-95a7-af2a908cb951/?utm_source=claude_desktop) (Paul Adamczyk, Munawar Hafiz and Ralph E. Johnson, 2008, IDEALS (University of Illinois Urbana-Champaign))
50. [Support for Various HTTP Methods on the Web](https://consensus.app/papers/details/w:1a8ba00b-7636-49e7-a080-40518ed26965/?utm_source=claude_desktop) (Sawood Alam, Charles L. Cartledge and Michael L. Nelson, 2014, arXiv, preprint)
51. [Validating HTTP Semantics in REST APIs With Constructed Call Sequence Scenarios](https://consensus.app/papers/details/w:4bf40a3d-b907-49c0-bf30-1862e782fb10/?utm_source=claude_desktop) (Ömür Şahin and Andrea Arcuri, 2026, arXiv, preprint)
52. [Are REST APIs for Cloud Computing Well-Designed? An Exploratory Study](https://consensus.app/papers/details/w:557d601c-1b9c-43c7-b0d8-94742aad600e/?utm_source=claude_desktop) (Fabio Petrillo, Philippe Merle et al., 2016, Lecture notes in computer science)
53. [Towards a better understanding of Web resources and server responses for improved caching](https://consensus.app/papers/details/w:4aa8def7-cfb0-4491-ab96-04c0068096c7/?utm_source=claude_desktop) (Craig E. Wills and Mikhail Mikhailov, 1999, Computer Networks)
54. [Examining the Cacheability of User-Requested Web Resources](https://consensus.app/papers/details/w:33c08536-4bdd-4536-a054-da10330bcd90/?utm_source=claude_desktop) (Craig Wills and Mikhail Mikhailov, 1999, Web Caching Workshop)
55. [Web Caching Performance: How Much Is Lost Unwarily?](https://consensus.app/papers/details/w:ed5674ec-ead5-447e-a233-39f60c1b7e03/?utm_source=claude_desktop) (Junli Yuan and Chi‐Hung Chi, 2003, Lecture notes in computer science)
56. [Cachability of Web Objects](https://consensus.app/papers/details/w:f621bd00-2736-48ce-94c9-6b164b918532/?utm_source=claude_desktop) (Xiaohui Zhang, 2000, OpenBU (Boston University))
57. [Demystifying the Imperfect Client-Side Cache Performance of Mobile Web Browsing](https://consensus.app/papers/details/w:73ef4d84-f53f-4345-a7bd-bfc84bdc0b23/?utm_source=claude_desktop) (Xuanzhe Liu, Yun Ma et al., 2015, IEEE Transactions on Mobile Computing)
58. [Concerning Etags and Datestamps](https://consensus.app/papers/details/w:4a23a6cf-6b58-4970-92fd-95b92d1a3148/?utm_source=claude_desktop) (Lars Clausen, 2004)
59. [Errors in timestamp-based HTTP header values](https://consensus.app/papers/details/w:c798541c-b74c-427a-8fa8-3d6e65a27398/?utm_source=claude_desktop) (Jeffrey C. Mogul, 2007)
60. [Exploring HTTP Header Manipulation In-The-Wild](https://consensus.app/papers/details/w:9c13932e-8971-49ae-b378-0127e5b8af6f/?utm_source=claude_desktop) (Gareth Tyson, Shan Huang et al., 2017, International World Wide Web Conference (WWW))
61. [Hidden Web Caches Discovery](https://consensus.app/papers/details/w:be1d08ac-5146-442e-84ee-081773ec4569/?utm_source=claude_desktop) (Matteo Golinelli and Bruno Crispo, 2024, RAID)
62. [Systematic Analysis of Web Browser Caches](https://consensus.app/papers/details/w:262f9509-0495-48aa-a552-322f02dfc166/?utm_source=claude_desktop) (Hoai Viet Nguyen, Luigi Lo Iacono and Hannes Federrath, 2018, International Conference on Web Studies)
63. [Migrating to GraphQL: A Practical Assessment](https://consensus.app/papers/details/w:acb147b0-1f79-4bbc-8e17-68268f3de055/?utm_source=claude_desktop) (Gleison Brito, Thaís Mombach and Marco Túlio Valente, 2019, IEEE SANER)
64. [GraphQL: A Systematic Mapping Study](https://consensus.app/papers/details/w:0e40c3c9-4ba3-49a0-99f9-fd950487d6cc/?utm_source=claude_desktop) (Antonio Quiña‐Mera, Pablo Fernández et al., 2023, ACM Computing Surveys)
65. [GraphQLify: Automated and Type Safety-Preserving GraphQL API Adoption](https://consensus.app/papers/details/w:e3f8b996-694f-4f26-9055-6198c109ef95/?utm_source=claude_desktop) (Saleh Amareen, Arif Rahman et al., 2026, Proceedings of the ACM on Software Engineering)
66. [Semantics and Complexity of GraphQL](https://consensus.app/papers/details/w:ae94d7fd-579a-4d0c-9cb4-78b0fde67a69/?utm_source=claude_desktop) (Olaf Hartig and Jorge Eduardo Pérez Pérez, 2018, International World Wide Web Conference (WWW))
67. [A principled approach to GraphQL query cost analysis](https://consensus.app/papers/details/w:7c4302df-d289-454f-bab8-0119f5f657af/?utm_source=claude_desktop) (Alan Cha, Erik Wittern et al., 2020, ESEC/FSE)
68. [Evaluating execution strategies of GraphQL queries](https://consensus.app/papers/details/w:2f55bb94-f7b3-46a8-a5ec-862754dae5b9/?utm_source=claude_desktop) (Piotr Roksela, Marek Konieczny and Sławomir Zieliński, 2020, International Conference on Telecommunications and Signal Processing (TSP))
69. [Prestanda i ett GraphQL-API : Ett experiment med databaser och verktyg för hantering av N+1-problemet](https://consensus.app/papers/details/w:8b629604-6aba-4f28-b92f-d7fa7c0d35a9/?utm_source=claude_desktop) (Martin Fooladi and Pontus Åkerberg, 2024, DiVA (Blekinge Institute of Technology))
70. [En jämförelse av cache-hantering och prestanda i REST och GraphQL](https://consensus.app/papers/details/w:56719877-cf95-44d0-89ca-51f389500bce/?utm_source=claude_desktop) (Ajou Shirin, 2026, DiVA (Blekinge Institute of Technology))
71. [Enhancing Data Query Flexibility with GraphQL: Implementation and Best Practices](https://consensus.app/papers/details/w:c2a0eeb4-51f5-4320-bd33-f12800b0d16e/?utm_source=claude_desktop) (Nagaraju Thallapally, 2024, Journal of Computer Science and Technology Studies)
72. [Performance comparison of programming interfaces on the example of REST API, GraphQL and gRPC](https://consensus.app/papers/details/w:4d7202b1-ddc5-4678-ad58-1e3bb1981f0c/?utm_source=claude_desktop) (Mariusz Śliwa and Beata Pańczyk, 2021, Journal of Computer Sciences Institute)
73. [COMPARATIVE ANALYSIS OF INTER-SERVICE COMMUNICATION USING REST AND GRPC IN .NET 8 ENVIRONMENT](https://consensus.app/papers/details/w:2b1263b8-a940-48a3-9b2e-3082ee29c345/?utm_source=claude_desktop) (Kira Bobrovnikova, Ivan Hurman et al., 2026, Management Information System and Devises)
74. [An Empirical Evaluation of gRPC and REST Communication Patterns in Microservice Architectures](https://consensus.app/papers/details/w:feb43cdb-eda8-4a60-bbe7-8ed3359a1999/?utm_source=claude_desktop) (T. Vairam, Vishal K et al., 2026, ICISCoIS)
75. [Mätning av genomströmningen av förfrågningar hos konventionella API-anrop och gRPC : En jämförande studie mellan REST och gRPC](https://consensus.app/papers/details/w:cf72e035-d54c-4d0f-8ebc-6de18b7a8d54/?utm_source=claude_desktop) (Johan Berg and Daniel Mebrahtu Redi, 2023, KTH Publication Database DiVA)
76. [Comparative Performance Analysis of GRPC and Rest API Under Various Traffic Conditions and Data Sizes Using a Quantitative Approach](https://consensus.app/papers/details/w:40086b60-02b5-40a9-808f-2b29213486d9/?utm_source=claude_desktop) (Moch. Zukhruf Ain, Rizka Ardiansyah et al., 2025, Journal of Applied Informatics and Computing)
77. [Mätning och prestandaanalys av kommunikationsprotokoll : En jämförande fallstudie av gRPC, REST och SOAP](https://consensus.app/papers/details/w:c22127d0-15a1-4d45-a334-0ac95c5d4ce0/?utm_source=claude_desktop) (Markus Newton Hedelin, 2024, KTH Publication Database DiVA)
78. [How Are Web APIs Versioned in Practice? A Large-Scale Empirical Study](https://consensus.app/papers/details/w:e828a904-b65e-40d3-99a9-dbbb6a4be353/?utm_source=claude_desktop) (Souhaila Serbout and Cesare Pautasso, 2024, Journal of Web Engineering)
79. [An Empirical Study of Web API Versioning Practices](https://consensus.app/papers/details/w:4cbabf85-27d6-47b9-a170-b8a1a56535cd/?utm_source=claude_desktop) (Souhaila Serbout and Cesare Pautasso, 2023, Lecture notes in computer science)
80. [Pricing4APIs: A rigorous model for RESTful API pricings](https://consensus.app/papers/details/w:b62dcc71-f19a-43c8-928b-be47af8af9c9/?utm_source=claude_desktop) (Rafael Fresno–Aranda, Pablo Fernández et al., 2024, Computer Standards & Interfaces)
81. [LRASGen: LLM-based RESTful API Specification Generation](https://consensus.app/papers/details/w:eacb550a-b306-4b55-af97-67c74b7a9fa7/?utm_source=claude_desktop) (Sida Deng, Rubing Huang et al., 2026, ACM Transactions on Software Engineering and Methodology)
82. [Preliminary Analysis of REST API Style Guidelines](https://consensus.app/papers/details/w:852ab41d-57b1-4207-9e79-ca3ff4cb1a4d/?utm_source=claude_desktop) (Lauren M. Murphy, Tosin Alliyu et al., 2017)
83. [API Governance at Scale](https://consensus.app/papers/details/w:f63bdf6c-0864-49e2-a485-eeec80eeaa41/?utm_source=claude_desktop) (Mak Ahmad, J. J. Geewax et al., 2024, ICSE-SEIP)
84. [Order Systems That Do Not Lose Money: A Reference Design and Fault-Injection Evaluation of Consistency Patterns on a Single Relational Database](https://consensus.app/papers/details/w:d420c783-b035-4194-b695-171b302b8ccc/?utm_source=claude_desktop) (Nitesh Das, 2026, Zenodo, preprint)
85. [Managing API Evolution in Microservice Architecture](https://consensus.app/papers/details/w:b9c6e234-869a-4c6e-8d96-0f0559b991a1/?utm_source=claude_desktop) (Alexander Lercher, 2024, ICSE-Companion)
86. [Linguistic patterns and antipatterns detection and their impact on understandability and readability of APIs](https://consensus.app/papers/details/w:9c27d716-dc8f-48b5-b3cb-28eaaf2f92cc/?utm_source=claude_desktop) (Krishno Dey, 2025, UNB Scholar Research Repository)
