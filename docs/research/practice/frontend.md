# Frontend: Practice Evidence

- **Area:** `frontend`
- **Banks:** `domain/src/frontend_questions/{ui_developer,frontend_developer,senior_frontend,principal_frontend}.ts`
- **Maturity:** L1
- **Passes:** 1
- **Last researched:** 2026-08-28

This area was moved into scope on 2026-08-28, having previously been listed as
out permanently. The reason for that listing still holds for most of the bank:
box-sizing, inline layout, the event loop and the DOM are specification
behaviour, and no study finds them. Three subjects do have literature, and this
pass covers those three only. See `## Open gaps` for what can never be covered.

## Claims ledger

| ID | Claim | Grade | Boundary | Sources | Questions |
|---|---|---|---|---|---|
| frontend-01 | Automated accessibility tools cover at most about half of the WCAG success criteria, with completeness between 14% and 38% and correctness between 66% and 71%, so relying on them alone leaves most criteria unexamined |  |  | [1][2][5] | — |
| frontend-02 | Different automated accessibility tools return materially different results for the same page, and a combination of tools reaches higher coverage than any one of them |  |  | [1][6][7][10] | — |
| frontend-03 | Automated tools report large numbers of potential issues that require human judgement, and manually inspecting those potential issues significantly changes the evaluation result |  |  | [8][9] | — |
| frontend-04 | WCAG conformance is hard to apply consistently even for trained evaluators: 65% of success criteria fail to reach 80% inter-rater agreement, and 86% are judged not correctly addressed by automatic tools |  |  | [10] | — |
| frontend-05 | Image alt text, link names and colour contrast are the most prevalent accessibility failures in large-scale scans, and the large majority of failures are against Level A rather than AA |  |  | [4] | — |
| frontend-06 | Most real-world sites scanned in the literature fail WCAG Level A, so failing AA is the normal case rather than the exception |  |  | [3][4] | — |
| frontend-07 | Large language models classify more WCAG criteria than traditional tools but are less reliable at deciding applicability, so they suit human-in-the-loop review rather than replacing it |  |  | [11] | — |
| frontend-08 | Simple completion metrics such as onLoad are knowingly inaccurate proxies for perceived experience, while metrics better correlated with it are computationally expensive and largely confined to the lab |  |  | [12] | — |
| frontend-09 | Quality-of-experience metrics designed for desktop do not transfer to mobile: metrics focusing on fast initiation or fast completion of page load fail to estimate actual experience, and measuring only the above-the-fold area is insufficient |  |  | [13] | — |
| frontend-10 | A user's experience is a series of waiting times across a session rather than one page load, and the interactive-load-time curve deviates from the page-load-time curve |  |  | [14] | — |
| frontend-11 | Longer page load time is associated with lower conversion and higher abandonment, but the effect size varies enough between sites, metrics and acquisition channels that it has to be measured per site |  |  | [15][16][17][18] | — |
| frontend-12 | Tolerable waiting time for information retrieval is approximately two seconds, and the presence of feedback during the wait prolongs what users will tolerate |  |  | [19] | — |
| frontend-13 | Perceived waiting time can be changed without changing actual waiting time, through loading animations, expectation anchoring, and fast-loading placeholder pages |  |  | [20][21][22] | — |
| frontend-14 | The effect of delay is moderated rather than uniform: familiarity with the site, site breadth, task type and device all change how much a given delay costs |  |  | [17][23][24] | — |
| frontend-15 | JavaScript files containing code smells have substantially higher fault hazard rates than smell-free files, reported between 33% and 65% higher |  |  | [25][26] | — |
| frontend-16 | Variable re-assignment and assignment inside conditional statements carry the highest fault hazard rates among JavaScript smells, and variable re-assignment is also the most prevalent |  |  | [25][26] | — |
| frontend-17 | JavaScript code smells are usually introduced at the moment the file is created and then persist for a long time |  |  | [26] | — |
| frontend-18 | CSS code smells such as duplicated rules and hard-coded values are highly prevalent even in sites built with established web frameworks |  |  | [27][31] | — |
| frontend-19 | Code smells in web applications do contribute causally to issues, bugs and time-to-release, but the contribution is between 10% and 20%: real and statistically detectable rather than dominant |  |  | [28] | — |
| frontend-20 | The overall role of code smells in maintainability is relatively minor, with roughly 30% of observed maintenance problems relating to smelly files, and interactions between co-located or coupled smells explain more than individual smells do |  |  | [29][30] | — |

## Research log

| Pass | Date | Level reached | Queries | Added |
|---|---|---|---|---|
| 1 | 2026-08-28 | L1 | 4 | 20 claims, ungraded |

### Queries already run

- `web accessibility conformance automated evaluation tools empirical study`
- `web performance lab metrics versus field metrics user experience empirical study`
- `web page load time user abandonment conversion empirical study`
- `JavaScript CSS code smells maintainability web front-end empirical study`

## Open gaps

### This is an L1 pass, so nothing is graded

Every claim above landed ungraded, which is what L1 produces. No `Questions`
reference may be added and `frontend` must stay out of `ENABLED_AREAS` in
`scripts/generate-citations.mjs` until an L2 pass grades these claims. An
ungraded claim cannot key an answer.

### What the evidence can never reach

Most of this bank is specification behaviour, and no amount of further research
will produce a claim for it. Naming these now stops a later pass from hunting:

- **`ui_developer.ts`** — the box model (`#1`), inline layout (`#2`), the `alt`
  attribute's function (`#4`), the cascade and specificity (`#5`), loose
  equality (`#6`), what the DOM is (`#7`), media queries (`#9`), event
  delegation (`#10`). These are how the platform is defined. `#3` (semantic
  markup) and `#8` (responsive versus a separate mobile site) touch
  accessibility and performance and may be reachable at L2.
- **`frontend_developer.ts`** — the critical rendering path (`#1`), `null`
  against a missing key (`#2`), custom properties (`#3`), the Virtual DOM (`#4`),
  flexbox (`#5`), storage lifetimes (`#7`), grid (`#9`) and the microtask queue
  (`#10`) are all specification. `#6` (WCAG AA) maps to `-04` and `-06`, and
  `#8` (lazy loading) maps to the performance claims.
- **`senior_frontend.ts`** — `#3` is squarely `-08`, `-09` and `-14`: it asks how
  a lab score of 98 coexists with a failing field metric, which is exactly what
  the QoE literature documents. `#7` (ARIA) touches the accessibility cluster.
  The rest, including layout thrashing, tree shaking, shadow DOM and containment,
  is platform mechanics.
- **`principal_frontend.ts`** — `#3` (CSP) is security rather than frontend
  practice and would belong to a `security` ledger. The rest is API behaviour.

So a realistic ceiling is roughly five to seven cited questions out of forty.
That is the honest outcome for this area and should not be treated as a coverage
failure to engineer around.

### Where a second pass should go

`-11` is the claim most worth grading first, because the bank does not yet
contain a question about it and the folklore version ("a one-second delay costs
7% of conversions") is repeated constantly with a precision the literature does
not support. `-12` and `-13` together would make a good calibration question:
users tolerate about two seconds, and feedback moves that number without moving
the clock.

`-01` through `-03` are the strongest candidate cluster for a keyed question,
since "we run axe in CI, so we are accessible" is a live and testable belief.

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
