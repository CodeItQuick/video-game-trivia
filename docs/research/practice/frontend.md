# Frontend: Practice Evidence

- **Area:** `frontend`
- **Banks:** `domain/src/frontend_questions/{ui_developer,frontend_developer,senior_frontend,principal_frontend}.ts`
- **Maturity:** L2
- **Passes:** 2
- **Last researched:** 2026-08-30

This area was moved into scope on 2026-08-28, having previously been listed as
out permanently. The reason for that listing still holds for most of the bank:
box-sizing, inline layout, the event loop and the DOM are specification
behaviour, and no study finds them. Three subjects do have literature, and this
ledger covers those three only. See `## Open gaps` for what can never be
covered.

## Claims ledger

| ID | Claim | Grade | Boundary | Sources | Questions |
|---|---|---|---|---|---|
| frontend-01 | Automated accessibility tools cover at most about half of the WCAG success criteria, with completeness between 14% and 38% and correctness between 66% and 71%, so relying on them alone leaves most criteria unexamined | strong | The exact percentages are tool-specific and move as tools improve; the shape, that automation covers a minority, is what replicates | [1][2][5] | `principal_frontend.ts#1:key` |
| frontend-02 | Different automated accessibility tools return materially different results for the same page, and a combination of tools reaches higher coverage than any one of them | strong | Four independent comparisons; no single tool was best on every axis in any of them | [1][6][7][10] | `principal_frontend.ts#2:key` |
| frontend-03 | Automated tools report large numbers of potential issues that require human judgement, and manually inspecting those potential issues significantly changes the evaluation result | moderate | Two case studies, both on public-sector sites in Greece | [8][9] | — |
| frontend-04 | WCAG conformance is hard to apply consistently even for trained evaluators: 65% of success criteria fail to reach 80% inter-rater agreement, and 86% are judged not correctly addressed by automatic tools | moderate | One study, computer science students as evaluators, MOOC content | [10] | `principal_frontend.ts#5:key` |
| frontend-05 | Image alt text, link names and colour contrast are the most prevalent accessibility failures in large-scale scans, and the large majority of failures are against Level A rather than AA | moderate | Large scan, single country and sector | [4] | — |
| frontend-06 | Most real-world sites scanned in the literature fail WCAG Level A, so failing AA is the normal case rather than the exception | moderate | Systematic review plus one large scan; both skew toward educational and government sites, which are the sectors under legal obligation and so probably better than average | [3][4] | — |
| frontend-07 | Large language models classify more WCAG criteria than traditional tools but are less reliable at deciding applicability, so they suit human-in-the-loop review rather than replacing it | moderate | One 2026 study; the models tested will date quickly | [11] | — |
| frontend-08 | Simple completion metrics such as onLoad are knowingly inaccurate proxies for perceived experience, while metrics better correlated with it are computationally expensive and largely confined to the lab | strong | Two independent lines of evidence, one analytic and one a large crowdsourced perception study in which onLoad and time-to-first-byte matched majority human perception less than 60% of the time | [12][42] | `senior_frontend.ts#3:key` |
| frontend-09 | Quality-of-experience metrics designed for desktop do not transfer to mobile: metrics focusing on fast initiation or fast completion of page load fail to estimate actual experience, and measuring only the above-the-fold area is insufficient | moderate | Single study | [13] | `principal_frontend.ts#9:key` |
| frontend-10 | A user's experience is a series of waiting times across a session rather than one page load, and the interactive-load-time curve deviates from the page-load-time curve | moderate | Single study; consistent with the checkout-stage sensitivity in `-27` | [14] | — |
| frontend-11 | Longer page load time is associated with lower conversion and higher abandonment, but the effect size varies enough between sites, metrics and acquisition channels that it has to be measured per site | strong | Four independent commercial settings plus a controlled online-retail study; direction is not in doubt, magnitude always is | [15][16][17][18][40] | `principal_frontend.ts#6:key` |
| frontend-12 | Users tolerate approximately two seconds of waiting for information retrieval | contested | [19] reports about two seconds. [1] ran 0 to 12 second delays and found the decline in performance and behavioural intentions flattens around four seconds, and attitudes around eight; [39] found users only reliably notice the difference at five. The two-second figure is the best known and the least supported of the three | [1][19][39] | — |
| frontend-13 | Perceived waiting time can be changed without changing actual waiting time, through loading animations, expectation anchoring, and fast-loading placeholder pages | strong | Three independent mechanisms, three independent studies, spanning 2000 to 2025 | [20][21][22] | — |
| frontend-14 | The effect of delay is moderated rather than uniform: familiarity with the site, site breadth, task type and device all change how much a given delay costs | strong | Replicated across controlled experiments and one real e-commerce platform; mobile users and fast navigators are the more sensitive groups | [17][23][24] | `principal_frontend.ts#7:key` |
| frontend-15 | JavaScript files containing code smells have substantially higher fault hazard rates than smell-free files, reported between 33% and 65% higher | moderate | Two studies, the second a large-scale replication of the first; smell detection is tool-defined | [25][26] | — |
| frontend-16 | Variable re-assignment and assignment inside conditional statements carry the highest fault hazard rates among JavaScript smells, and variable re-assignment is also the most prevalent | moderate | Same two studies as `-15` | [25][26] | — |
| frontend-17 | JavaScript code smells are usually introduced at the moment the file is created and then persist for a long time | moderate | One large study; matches the same finding in `code_quality-13` for other languages, which is corroboration across areas rather than replication | [26] | — |
| frontend-18 | CSS code smells such as duplicated rules and hard-coded values are highly prevalent even in sites built with established web frameworks | moderate | One thesis and one detector paper; prevalence only, no outcome measured | [27][31] | — |
| frontend-19 | Code smells in web applications do contribute causally to issues, bugs and time-to-release, but the contribution is between 10% and 20%: real and statistically detectable rather than dominant | moderate | One causal-inference study; the causal claim is stronger than the usual correlational work here, and rests on a single design | [28] | `principal_frontend.ts#10:key` |
| frontend-20 | The overall role of code smells in maintainability is relatively minor, with roughly 30% of observed maintenance problems relating to smelly files, and interactions between co-located or coupled smells explain more than individual smells do | moderate | Two studies, one research group, not web-specific | [29][30] | `principal_frontend.ts#10:d` |
| frontend-21 | Installing an accessibility overlay widget makes a site conformant and removes the legal exposure of an inaccessible site | folklore | Four evaluations agree. Automated checks report improvement while manual keyboard and screen-reader testing finds severe violations remaining, including on pages the overlay itself reports as 100% compliant. Blind and low-vision users report overlays conflicting with their assistive technology and making navigation harder | [32][33][34][35] | `principal_frontend.ts#3:distractor` |
| frontend-22 | Overlays do reliably fix a narrow class of failures, principally missing alt text and unlabelled form fields | moderate | The same evaluations that reject the conformance claim in `-21` record this; the boundary is what makes `-21` a measured finding rather than a slogan | [32][34][35] | `principal_frontend.ts#3:key` |
| frontend-23 | Automated evaluation covers under 40% of accessibility problem types on websites and under 20% on mobile apps, and a significant share of real problems are found only by testing with disabled users | strong | Meta-analysis over 38 studies; expert inspection sits between automation and user testing | [36] | `principal_frontend.ts#4:key` |
| frontend-24 | Accessible design measurably benefits users without disabilities, raising task completion rate, completion time and satisfaction | moderate | One controlled usability study across two age groups and two devices, one psychophysiological study with 20 participants. The direction is consistent; the samples are small | [37][38] | — |
| frontend-25 | The cost of delay is non-linear and flattens: performance and behavioural intentions stop declining much beyond about four seconds, attitudes beyond about eight | moderate | One experiment, 196 students, seven delay levels; explained variance was low except on the familiar site | [1] | `principal_frontend.ts#8:key` |
| frontend-26 | Sensitivity to slowdown varies across a single session, and is highest at the checkout stage | moderate | One online retailer, observational | [40] | `principal_frontend.ts#7:d` |
| frontend-27 | Speed does not matter uniformly across a page: which region of the page is slow changes the size of the effect | moderate | Rule of thumb generalised from thousands of controlled experiments at several large properties; the authors state these are not provably correct and known exceptions exist | [41] | — |
| frontend-28 | The widely quoted per-100-milliseconds conversion figures transfer between sites | folklore | The best-known figures come from single companies in single years, and the controlled work reports effects varying by site, device, familiarity, acquisition channel and journey stage. The direction replicates everywhere; the coefficient replicates nowhere. `-11` is the supported form of this | [17][40][41] | `principal_frontend.ts#6:distractor` |
| frontend-29 | A high lab performance score means users experience the page as fast | folklore | Navigation metrics such as onLoad and time-to-first-byte match majority human perception less than 60% of the time, desktop quality-of-experience metrics fail on mobile, and a session is a series of waits rather than one load. This is the belief `-08`, `-09` and `-10` correct, stated as practitioners hold it | [12][13][14][42] | `principal_frontend.ts#9:distractor` |

## Research log

| Pass | Date | Level reached | Queries | Added |
|---|---|---|---|---|
| 1 | 2026-08-28 | L1 | 4 | 20 claims, ungraded |
| 2 | 2026-08-30 | L2 | 2 | 20 claims graded, 9 claims added (3 folklore), 11 sources |

### Queries already run

- `web accessibility conformance automated evaluation tools empirical study`
- `web performance lab metrics versus field metrics user experience empirical study`
- `web page load time user abandonment conversion empirical study`
- `JavaScript CSS code smells maintainability web front-end empirical study`
- `accessibility overlay widgets effectiveness evaluation websites users with disabilities`
- `web performance beliefs page speed one second delay conversion claim evidence`

## Open gaps

### Two queries, aimed at belief

Following the shape that worked on `code_quality`, both L2 queries went at
practitioner belief rather than at findings, and both landed: overlays
(`-21`) and the transferable per-100ms conversion figure (`-28`). `-29` fell
out of the existing performance claims once they were read as the correction to
a belief rather than as findings. Three folklore rows against a ledger this
small is a good return, and it is the query shape that produced them.

### The ceiling was five to seven. It is one.

QUIZ-069 wired this ledger and found exactly **one** question in the forty that
a graded claim reaches: `senior_frontend.ts#3`, the Lighthouse score of 98
against a failing field metric, keying `-08`. That is the measured outcome, not
an estimate, and it is well under the five to seven this section predicted at
L1.

The four the L1 pass nominated do not survive contact. `ui_developer.ts#3`
(semantic markup) and `#8` (responsive against a separate mobile site),
`frontend_developer.ts#6` (what WCAG AA means) and `#8` (lazy loading), and
`senior_frontend.ts#7` (what ARIA supplies) are all correct, all useful, and all
testing what the platform specifies rather than a belief the evidence corrects.
A claim can sit adjacent to such a question without keying it, and recording
that adjacency as a reference would make the Evidence panel a decoration.

**The constraint is the bank, not the ledger.** Twenty-six keyable claims sat
here with one reference between them. Closing that needed the treatment
`code_quality` got in QUIZ-067: replace the questions, keying each to a claim,
rather than annotate the ones already written. Filed as its own ticket, because
it is a content rewrite and not a wiring change.

### Resolved for one tier, 2026-08-30 by QUIZ-098

`principal_frontend.ts` was replaced in full, ten new questions keying ten
claims, and the area now carries 16 references rather than 1. All three folklore
rows are placed as distractors: `-21` on `#3`, `-28` on `#6`, `-29` on `#9`.

**The top tier was the right one to convert, and the only one.** Every question
in it was API recall: `IntersectionObserver`, `will-change`, hydration,
`ResizeObserver`, container queries, `requestIdleCallback`, the `postMessage`
transfer list. Those are correct questions and they are the wrong questions for
a principal tier, which is where judgement about evidence belongs. The three
lower tiers keep their specification questions untouched, exactly as
**What the evidence can never reach** above says they should: the box model, the
cascade, the microtask queue and the rest are how the platform is defined, and
replacing them to raise a coverage number would make the bank worse.

**One question was lost that is worth noting.** `#3` tested Content-Security-
Policy as defence in depth behind an XSS fix. It was the best question in the
file and it is security rather than frontend practice, so it belongs in
`security_questions`. Nothing was done about that here. It is recorded so the
question is rewritten there rather than quietly forgotten.

**Thirteen keyable claims remain uncovered**, which is the designed outcome, not
a shortfall. A tier holds ten questions, so covering a fourteenth claim means
displacing one of these ten.

### What the evidence can never reach

Naming these again so a later pass does not hunt:

- **`ui_developer.ts`** — the box model (`#1`), inline layout (`#2`), the `alt`
  attribute's function (`#4`), the cascade and specificity (`#5`), loose
  equality (`#6`), what the DOM is (`#7`), media queries (`#9`), event
  delegation (`#10`). These are how the platform is defined. `#3` (semantic
  markup) and `#8` (responsive versus a separate mobile site) touch
  accessibility and performance and are reachable.
- **`frontend_developer.ts`** — the critical rendering path (`#1`), `null`
  against a missing key (`#2`), custom properties (`#3`), the Virtual DOM (`#4`),
  flexbox (`#5`), storage lifetimes (`#7`), grid (`#9`) and the microtask queue
  (`#10`) are all specification. `#6` (WCAG AA) maps to `-04` and `-06`, and
  `#8` (lazy loading) maps to the performance claims.
- **`senior_frontend.ts`** — `#3` is squarely `-29`: it asks how a lab score of
  98 coexists with a failing field metric, which is now a graded folklore claim
  rather than an ungraded observation. `#7` (ARIA) touches the accessibility
  cluster. The rest, including layout thrashing, tree shaking, shadow DOM and
  containment, is platform mechanics.
- **`principal_frontend.ts`** — `#3` (CSP) is security rather than frontend
  practice and belongs to `docs/research/practice/security.md`, which now
  exists at L2. The rest is API behaviour.

### Where a third pass should go

- **Framework and bundle-size claims.** Nothing here speaks to single-page
  application architecture, hydration cost, or whether a framework choice
  predicts any measured outcome. It is the largest untouched subject and the one
  practitioners argue about most.
- **Design-system and component-library outcomes.** Asserted constantly,
  measured rarely, so likely folklore ground of the same kind as `-21`.
- **Mobile-first as a practice** rather than as a media-query technique.
  `ui_developer.ts#8` rests on it and nothing grades it.

## Sources

1. [Towards Automated Web Accessibility Evaluation: A Comparative Study](https://consensus.app/papers/details/50bea2267aff554191f2c2b6f82bc738/?utm_source=claude_desktop) (Siddikjon Gaibullojonovich Abduganiev, 2017, International Journal of Information Technology and Computer Science, DOI: 10.5815/ijitcs.2017.09.03)
2. [Benchmarking web accessibility evaluation tools: measuring the harm of sole reliance on automated tests](https://consensus.app/papers/details/8ebad74318df5081a74b1b8090972199/?utm_source=claude_desktop) (Markel Vigo et al., 2013, DOI: 10.1145/2461121.2461124)
3. [Empirical Studies on Web Accessibility of Educational Websites: A Systematic Literature Review](https://consensus.app/papers/details/2055e435fd3c5640ad6d2ba090f7fe7f/?utm_source=claude_desktop) (Milton Campoverde-Molina et al., 2020, IEEE Access, DOI: 10.1109/access.2020.2994288)
4. [Web accessibility of university websites in China: An empirical study](https://consensus.app/papers/details/4dfc85b6fa2151318f91cee48adecd2f/?utm_source=claude_desktop) (Hao Liu et al., 2026, Journal of King Saud University Computer and Information Sciences, DOI: 10.1007/s44443-026-00544-6)
5. [Coverage of web accessibility guidelines provided by automated checking tools](https://consensus.app/papers/details/af5f0795db985afa9aa3d50df321c922/?utm_source=claude_desktop) (Thomas Fischer et al., 2025, Universal Access in the Information Society, DOI: 10.1007/s10209-025-01263-x)
6. [Comparison of Online Accessibility Evaluation Tools: An Analysis of Tool Effectiveness](https://consensus.app/papers/details/7550ee6b08af5d54baeddae3d1105ef6/?utm_source=claude_desktop) (Rita Ismailova et al., 2022, IEEE Access, DOI: 10.1109/access.2022.3179375)
7. [Comparing ten WCAG tools for accessibility evaluation of websites](https://consensus.app/papers/details/392f43752f8d5ddea8bcff53359be815/?utm_source=claude_desktop) (Shashank Kumar et al., 2021, Technology and Disability, DOI: 10.3233/tad-210329)
8. [Effect of Potential Issues Flagged by Automated Tools on Web Accessibility Evaluation Results: A Case Study on University Department Websites](https://consensus.app/papers/details/b2410f8c57905b43b3a4dc3d29f899ef/?utm_source=claude_desktop) (G. Akritidis et al., 2021, DOI: 10.1145/3503823.3503845)
9. [Do Potential Issues Reported by Automated Tools Affect Guideline-based Web Accessibility Evaluation? A Case Study on Greek Public Hospitals](https://consensus.app/papers/details/eb7c9ff4fd065ed5bfd9c82b2fd11493/?utm_source=claude_desktop) (Ilias Tzimas et al., 2024, DOI: 10.1145/3716554.3716596)
10. [The use of WCAG and automatic tools by computer science students: a case study evaluating MOOC accessibility](https://consensus.app/papers/details/f0cce08484115e45b70dc248cf1cbc47/?utm_source=claude_desktop) (Francisco Iniesto et al., 2024, J. Univers. Comput. Sci., DOI: 10.3897/jucs.101704)
11. [An empirical investigation of Large Language Models for automated software compliance testing: Evidence from web accessibility](https://consensus.app/papers/details/42958ed4b96f5dfb9a71e1523c311824/?utm_source=claude_desktop) (Juan Miguel López et al., 2026, Inf. Softw. Technol., DOI: 10.1016/j.infsof.2026.108215)
12. [Measuring the Quality of Experience of Web users](https://consensus.app/papers/details/e1c4363280af591b8d03082fc2620a9d/?utm_source=claude_desktop) (E. Bocchi et al., 2016, DOI: 10.1145/3027947.3027949)
13. [WebMythBusters: An In-depth Study of Mobile Web Experience](https://consensus.app/papers/details/4df0385fed2c5bf981a6bc77e17fe289/?utm_source=claude_desktop) (Seonghoon Park et al., 2021, IEEE INFOCOM 2021, DOI: 10.1109/infocom42981.2021.9488671)
14. [Beyond First Impressions: Estimating Quality of Experience for Interactive Web Applications](https://consensus.app/papers/details/d1d8d5e60bb75dc89f7265aacd05fea0/?utm_source=claude_desktop) (Hamed Z. Jahromi et al., 2020, IEEE Access, DOI: 10.1109/access.2020.2979385)
15. [The Impact of Web Pages' Load Time on the Conversion Rate of an E-Commerce Platform](https://consensus.app/papers/details/df8e637d8ecc5ebead7191cb50f01da7/?utm_source=claude_desktop) (Wiktor Stadnik et al., 2017, DOI: 10.1007/978-3-319-67220-5_31)
16. [EFFECTS OF LOADING SPEED ON THE SITE TRAFFIC CONVERSION](https://consensus.app/papers/details/c5ec158f572359ffa39301f07a9e955a/?utm_source=claude_desktop) (M. Yakovliev et al., 2019, DOI: 10.26906/sunz.2019.5.092)
17. [On Latency of E-Commerce Platforms](https://consensus.app/papers/details/d33d9550af3d562ba2bbe4ceb8e2834a/?utm_source=claude_desktop) (Marcus Basalla et al., 2021, Journal of Organizational Computing and Electronic Commerce, DOI: 10.1080/10919392.2021.1882240)
18. [Measuring the Effect of User-Perceived Load Metrics on Conversion Rate in the Context of TransferWise](https://consensus.app/papers/details/23d81f1690ef57aeb04a85fb6b401e07/?utm_source=claude_desktop) (Oliver Viljamaa et al., 2018)
19. [A study on tolerable waiting time: how long are Web users willing to wait?](https://consensus.app/papers/details/77da12fdabc751c1a8ad66483781d102/?utm_source=claude_desktop) (F. Nah, 2004, Behaviour & Information Technology, DOI: 10.1080/01449290410001669914)
20. [Website Loading Animation and Perceived Waiting Time: The Role of Temporal Attention](https://consensus.app/papers/details/9a5352b7a12f5d13b2183af8e77ca72e/?utm_source=claude_desktop) (Bin Wang et al., 2025, J. Theor. Appl. Electron. Commer. Res., DOI: 10.3390/jtaer20040306)
21. [Don't keep your Internet customers waiting too long at the (virtual) front door](https://consensus.app/papers/details/4e5bfbd3cc47578b92692c852e2c5481/?utm_source=claude_desktop) (B. Weinberg, 2000, Journal of Interactive Marketing, DOI: 10.1002/(sici)1520-6653(200024)14:1<30::aid-dir3>3.0.co;2-m)
22. [Fake it 'til you load it: User Perceptions and Performance with Fast-Loading "False Front" Web Pages](https://consensus.app/papers/details/cd82d4fb9cfb5e3f8acbf2e61b925a49/?utm_source=claude_desktop) (Taylan Dufresne et al., 2025, Proceedings of the ACM on Human-Computer Interaction, DOI: 10.1145/3735593)
23. [Web Site Delays: How Tolerant are Users?](https://consensus.app/papers/details/ee7d76e7deae537ba3425bcd983e26cb/?utm_source=claude_desktop) (D. Galletta et al., 2004, J. Assoc. Inf. Syst., DOI: 10.17705/1jais.00044)
24. [When the Wait Isn't So Bad: The Interacting Effects of Website Delay, Familiarity, and Breadth](https://consensus.app/papers/details/e0074f584683575588096b4a652361a2/?utm_source=claude_desktop) (D. Galletta et al., 2006, Inf. Syst. Res., DOI: 10.1287/isre.1050.0073)
25. [An empirical study of code smells in JavaScript projects](https://consensus.app/papers/details/cc9925adee105f39a3b5637431823ddf/?utm_source=claude_desktop) (Amir Saboury et al., 2017, IEEE SANER 2017, DOI: 10.1109/saner.2017.7884630)
26. [A large-scale empirical study of code smells in JavaScript projects](https://consensus.app/papers/details/4b209234f93e5c55b886030882fcf729/?utm_source=claude_desktop) (David Johannes et al., 2019, Software Quality Journal, DOI: 10.1007/s11219-019-09442-9)
27. [An Empirical Study of CSS Code Smells in Web Frameworks](https://consensus.app/papers/details/71b16fb0e0f65162882243407831d549/?utm_source=claude_desktop) (T. Bleisch, 2018, DOI: 10.15368/theses.2018.105)
28. [Causal inference of server- and client-side code smells in web apps evolution](https://consensus.app/papers/details/cf3e7a4d4038578c82f328509eea1cb6/?utm_source=claude_desktop) (Américo Rio et al., 2024, Empirical Software Engineering, DOI: 10.1007/s10664-024-10478-0)
29. [To what extent can maintenance problems be predicted by code smell detection? An empirical study](https://consensus.app/papers/details/dcf602f5a07c58518f01b75e60813678/?utm_source=claude_desktop) (A. Yamashita et al., 2013, Inf. Softw. Technol., DOI: 10.1016/j.infsof.2013.08.002)
30. [Exploring the impact of inter-smell relations on software maintainability: An empirical study](https://consensus.app/papers/details/f02b16619a32570b858a351e75199cff/?utm_source=claude_desktop) (A. Yamashita et al., 2013, ICSE 2013, DOI: 10.1109/icse.2013.6606614)
31. [JSNOSE: Detecting JavaScript Code Smells](https://consensus.app/papers/details/e68e4b25b1e25a6cb130cacc60c672db/?utm_source=claude_desktop) (Amin Milani Fard et al., 2013, IEEE SCAM 2013, DOI: 10.1109/scam.2013.6648192)
32. [Evaluating AI-Powered Website Accessibility Overlays](https://consensus.app/papers/details/25fff7ed78cb5829a3049d9c8852e3a0/?utm_source=claude_desktop) (Parker Hartman et al., 2025, 4 citations, ACM SIGACCESS ASSETS 2025, DOI: 10.1145/3663547.3759761)
33. [The Promise and Pitfalls of Web Accessibility Overlays for Blind and Low Vision Users](https://consensus.app/papers/details/5ab53188049a59aabe634681fab211d3/?utm_source=claude_desktop) (Tlamelo Makati et al., 2024, 13 citations, ACM SIGACCESS ASSETS 2024, DOI: 10.1145/3663548.3675650)
34. [Overlay Tools as a Support for Accessible Websites - Possibilities and Limitations](https://consensus.app/papers/details/df82607173415fbe9093bbd25e5c2c2c/?utm_source=claude_desktop) (Niklas Egger et al., 2022, 4 citations, Unknown Journal, DOI: 10.1007/978-3-031-08645-8_2)
35. [Future Imperfect? Evaluating Whether AI-Powered Web Accessibility Overlays are Worth the Hype](https://consensus.app/papers/details/73ff998180175a0b9d6d7349ecd11b2c/?utm_source=claude_desktop) (Parker Hartman et al., 2026, 0 citations, ACM FAccT 2026, DOI: 10.1145/3805689.3812259)
36. [A Systematic Mapping of Accessibility Problems Encountered on Websites and Mobile Apps: A Comparison Between Automated Tests, Manual Inspections and User Evaluations](https://consensus.app/papers/details/043d243f5be259b099458e8b7e4354c2/?utm_source=claude_desktop) (D. A. Mateus et al., 2021, 25 citations, J. Interact. Syst., DOI: 10.5753/jis.2021.1778)
37. [Effects of accessible website design on nondisabled users: age and device as moderating factors](https://consensus.app/papers/details/9469a0145c44597ca771d1a81555fa24/?utm_source=claude_desktop) (S. Schmutz et al., 2018, 23 citations, Ergonomics, DOI: 10.1080/00140139.2017.1405080)
38. [Impact of web accessibility on cognitive engagement in individuals without disabilities: Evidence from a psychophysiological study](https://consensus.app/papers/details/c14d33682d845cca9cf5c62820449966/?utm_source=claude_desktop) (Merve Ekin et al., 2025, 5 citations, PLOS One, DOI: 10.1371/journal.pone.0328552)
39. [User Preference and Search Engine Latency](https://consensus.app/papers/details/56d55f9cf3885e65a2fac01bdd97e94c/?utm_source=claude_desktop) (J. Brutlag et al., 2008, 58 citations, Unknown Journal)
40. [Need for Speed: The Impact of In-Process Delays on Customer Behavior in Online Retail](https://consensus.app/papers/details/05bb8ce52f185cd58e2f8e933fe956ac/?utm_source=claude_desktop) (Santiago Gallino et al., 2022, 31 citations, Oper. Res., DOI: 10.1287/opre.2022.2262)
41. [Seven rules of thumb for web site experimenters](https://consensus.app/papers/details/7a9217ae30875239aa48c3f1e0759e96/?utm_source=claude_desktop) (Ron Kohavi et al., 2014, 206 citations, ACM SIGKDD 2014, DOI: 10.1145/2623330.2623341)
42. [Perceived Performance of Top Retail Webpages In the Wild: Insights from Large-scale Crowdsourcing of Above-the-Fold QoE](https://consensus.app/papers/details/90586de618845bc287c458ab02b889b2/?utm_source=claude_desktop) (Qingzhu Gao et al., 2017, 51 citations, Workshop on QoE-based Analysis and Management of Data Communication Networks, DOI: 10.1145/3098603.3098606)
