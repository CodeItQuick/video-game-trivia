# Data Structures and Algorithms: Practice Evidence

- **Area:** `dsa`
- **Banks:** `domain/src/dsa_questions/{junior_developer,software_engineer,senior_engineer,principal_engineer}.ts`
- **Maturity:** L1
- **Passes:** 1
- **Last researched:** 2026-08-30

This area was moved out of **Out permanently** on 2026-08-30 by QUIZ-093. The
reason for that listing was correct and still binds most of the bank: a binary
search is logarithmic because of a proof, not because anyone measured it, and
**no claim in this ledger may state a mathematical fact as an empirical
finding.** What does have literature is three things next to the mathematics:
how people reason about algorithms and where that reasoning fails, whether
algorithm-style assessment measures what it is taken to measure, and how data
structures actually behave once run on hardware. This pass covers those three.
See `## Open gaps` for what can never be covered.

## Claims ledger

| ID | Claim | Grade | Boundary | Sources | Questions |
|---|---|---|---|---|---|
| dsa-01 | Seven data structures and algorithms concept inventories yield a catalog of 92 distinct student misconceptions and difficulties, mapped onto the 2023 curriculum recommendations |  |  | [1] | — |
| dsa-02 | Students construct several non-viable mental models of recursion alongside the viable copies model, including looping, active, step, magic and return-value models |  |  | [2][3] | — |
| dsa-03 | A student who can correctly trace a recursive function may still misunderstand it: those with viable trace models had difficulty with the active flow, confusion about the passive flow, and misconceptions about the limiting case |  |  | [5] | — |
| dsa-04 | Recognising the base case is a specific persistent difficulty: students write redundant base cases, ignore boundary and degenerate values, avoid out-of-range values, and sometimes define no base case at all |  |  | [6] | — |
| dsa-05 | Difficulty with dynamic programming concentrates in three places, technique selection, recurrence building and inefficient implementation, and this replicated across larger samples at public, private and liberal arts institutions |  |  | [7] | — |
| dsa-06 | Recursion remains among the concepts educators find hardest to teach twenty years after the same survey, and most secondary educators judge that it does not belong in a first course |  |  | [8] | — |
| dsa-07 | Despite four decades of literature on teaching recursion, evidence for the effectiveness of most published teaching methods is absent; a review of 224 papers found many present a method with no efficacy evidence |  |  | [4] | — |
| dsa-08 | Explicit instruction in efficiency is near-universally omitted from secondary recursion teaching materials, across four national education systems that otherwise differ substantially |  |  | [9] | — |
| dsa-09 | Tasks with more than one recursive call are markedly harder for novices, and the passive flow of control and the end of the recursion chain are counterintuitive to them |  |  | [10] | — |
| dsa-10 | How students use an algorithm visualisation has a greater impact on its effectiveness than what the visualisation shows them |  |  | [12] | — |
| dsa-11 | Learning from algorithm visualisation increases with engagement level: interacting with a visualisation and answering embedded questions beat merely viewing it |  |  | [13] | — |
| dsa-12 | The single most important feature of an algorithm visualisation is direct control over its pace, while a pseudocode display, guiding questions and the ability to step backwards showed no significant effect on learning |  |  | [14] | — |
| dsa-13 | The engagement-level result does not replicate uniformly: one controlled comparison of viewing against changing against constructing found no significant learning difference, and another found differences only after regrouping students by observed rather than assigned behaviour |  |  | [15][16] | — |
| dsa-14 | Being watched by an interviewer more than halves technical interview performance: a randomised controlled trial comparing public and private whiteboard settings found performance reduced by more than half, with significantly higher stress and cognitive load |  |  | [17] | — |
| dsa-15 | Solving the same problems at a whiteboard rather than on paper produces shorter fixation durations and around three times as many regressions, indicating higher cognitive load |  |  | [18] | — |
| dsa-16 | Coding-challenge performance is predicted by exam grades and programming experience, and conscientious as well as sad software engineers performed worse |  |  | [19] | — |
| dsa-17 | Candidates and interviewers disagree about what a technical interview assesses, and the criteria interviewers actually apply vary significantly across companies |  |  | [20] | — |
| dsa-18 | Employment interview assessments show criterion-related validity around .30 for task performance and .28 for contextual performance, and evaluations predict the targeted construct better than alternative constructs |  |  | [21] | — |
| dsa-19 | Preparation for technical interviews is unequally available: in one multi-university sample, students differed systematically in when they began preparing, how long they prepared and how many offers they received, with cultural and caring obligations affecting availability |  |  | [22] | — |
| dsa-20 | The data structure with the lowest asymptotic complexity is not always the fastest in practice, and performance profiles vary drastically and non-linearly with the computational architecture |  |  | [23] | — |
| dsa-21 | Alternative collection implementations can cut memory consumption by 60% to 88% against the standard library while matching or beating its execution time, with some operations 1.5x to 50x faster, for minimal code change |  |  | [24] | — |
| dsa-22 | Automatically selecting a data structure for a given program, input and microarchitecture produced average performance improvements of 27% and 33% on two microarchitectures |  |  | [25] | — |
| dsa-23 | Microbenchmark design itself changes reported concurrent data structure performance by 10x to 100x, and can invert which of two implementations looks better |  |  | [26] | — |
| dsa-24 | Benchmarking collections with realistic sequences of calls rather than single methods reverses common results: TreeMap and LinkedHashMap outperformed HashMap in 84% of sequence-based benchmarks |  |  | [27] | — |

## Research log

| Pass | Date | Level reached | Queries | Added |
|---|---|---|---|---|
| 1 | 2026-08-30 | L1 | 4 | 24 claims, ungraded |

### Queries already run

Verbatim, so a later pass can target what these did not reach.

- `students misconceptions recursion algorithm complexity computer science education`
- `technical interview whiteboard algorithm assessment predicts software engineer job performance`
- `algorithm visualization effectiveness student engagement learning outcomes meta-analysis`
- `developers data structure selection performance practice empirical study collections`

## Open gaps

### This is an L1 pass, so nothing is graded

Every claim above landed ungraded, which is what L1 produces. No `Questions`
reference may be added and `dsa` must stay out of `ENABLED_AREAS` in
`scripts/generate-citations.mjs` until an L2 pass grades these claims.

### The boundary this ledger must not cross

This matters more here than the coverage does, so it is stated before the gaps.

**Mathematics is not evidence, and must never be graded as though it were.**
That a hash lookup is amortised constant time, that comparison sorting is
bounded below by n log n, that a balanced tree is logarithmic in height: these
are proved, not measured, and a `strong` grade on any of them would say the
opposite of what a grade means in this repo. Recording one would discredit every
other ledger here, because it would show the apparatus cannot tell a proof from
a finding.

The distinction that keeps `dsa-20` through `dsa-24` legitimate is that they are
claims about **what happens when the mathematics meets a machine**: cache
behaviour, constant factors, allocator overhead, and the fact that measured
rankings disagree with asymptotic ones. Those are empirical and were measured.
The asymptotics they contradict are not thereby wrong; the claim is about which
one predicts a running program.

### What the evidence can never reach

Most of the forty questions in this bank are the mathematics, and no further
research will produce a claim for them. Naming them now stops the L2 pass
hunting:

- Complexity of a named operation on a named structure, in any tier.
- Why an operation has the complexity it has: rebalancing, amortisation, load
  factor, collision resolution.
- The mechanics of a named algorithm, including traversal order, partitioning
  and relaxation.
- Correctness conditions, such as which structures a binary search requires.

**These are good questions and should stay.** An uncited question here is the
normal case, not a shortfall to engineer around, and QUIZ-066 says the same.

### Where the second pass should go

- **`dsa-14` first.** A randomised controlled trial finding that being watched
  halves performance is the most consequential claim here for what this product
  is, and it is also the most quotable, which is a reason to grade it carefully
  rather than eagerly. Check the sample, the task and whether anything replicates
  it.
- **`dsa-20` and `dsa-24` next**, because they are the two that can carry a
  question a working developer will get wrong, and both need their boundaries
  written precisely enough that the question cannot be read as denying the
  asymptotics.
- **Aim at least one query at practitioner belief**, which is what produced the
  folklore rows in `code_quality` and `frontend`. Candidates worth testing:
  that linked lists are the right structure for frequent insertion, that
  premature optimisation makes measurement unnecessary, and that
  interview-style algorithm performance predicts on-the-job performance. The
  last is partly reached by `dsa-16` and `dsa-18` and deserves its own query.
- **Not yet asked at all:** whether competitive-programming ability transfers to
  software engineering work, and whether algorithm knowledge predicts anything
  about code a developer later writes.

## Sources

1. [Data structures and algorithms misconceptions in concept inventories: a systematic literature review](https://consensus.app/papers/details/5625ddb34d9755da83a043a29b81119e/?utm_source=claude_desktop) (Artturi Tilanterä et al., 2026, 0 citations, Computer Science Education, DOI: 10.1080/08993408.2026.2633989)
2. [Mental models of recursion](https://consensus.app/papers/details/2a7d8f0e47085142ba8033275e3fff5d/?utm_source=claude_desktop) (Tina Götschi et al., 2003, 102 citations, DOI: 10.1145/611892.612004)
3. [Teaching and learning recursive programming: a review of the research literature](https://consensus.app/papers/details/7f1f5bdae2a656d2aeae15577a6a9274/?utm_source=claude_desktop) (Renée A. McCauley et al., 2015, 81 citations, Computer Science Education, DOI: 10.1080/08993408.2015.1033205)
4. [What Does Literature Tell Us About Recursion?](https://consensus.app/papers/details/f3e2e876b99e56e0853cdc84e6b37fa1/?utm_source=claude_desktop) (S. Mackay, 2022, 1 citations, SIGCSE 2022, DOI: 10.1145/3478432.3499210)
5. [First year students' understanding of the flow of control in recursive algorithms](https://consensus.app/papers/details/22e900776de75ed88dd12d32acda5ee6/?utm_source=claude_desktop) (I. Sanders et al., 2012, 9 citations, African Journal of Research in Mathematics, Science and Technology Education, DOI: 10.1080/10288457.2012.10740750)
6. [The case of base cases: why are they so difficult to recognize? student difficulties with recursion](https://consensus.app/papers/details/f3cf958fce4f599496a0fce7c99b2c33/?utm_source=claude_desktop) (B. Haberman et al., 2002, 57 citations, DOI: 10.1145/544414.544441)
7. [Student misconceptions of dynamic programming: a replication study](https://consensus.app/papers/details/b180ef67dfc35385bdc8e9fd797176c7/?utm_source=claude_desktop) (Michael Shindler et al., 2022, 14 citations, Computer Science Education, DOI: 10.1080/08993408.2022.2079865)
8. [20 Years Later: A Replication Study on Teaching CS1 Concepts](https://consensus.app/papers/details/f2119be466ac509aa29b6c7a5d575fd8/?utm_source=claude_desktop) (Rita Garcia et al., 2025, 6 citations, ACM Transactions on Computing Education, DOI: 10.1145/3730405)
9. [Pedagogical approaches to teaching recursion in secondary computer science education: a comparative analysis of teaching materials](https://consensus.app/papers/details/771f7732d5ba5ab88351240a9d3732de/?utm_source=claude_desktop) (Karmela Wrigley-Pimley-McKerr, 2026, 0 citations, Computer Science Education, DOI: 10.1080/08993408.2026.2687104)
10. [Mental Models of Recursion: A Secondary Analysis of Novice Learners' Steps and Errors in Java Exercises](https://consensus.app/papers/details/f4e880f54d445a179b7d994a8da1f08d/?utm_source=claude_desktop) (Natalie Kiesler, 2022, 5 citations, Unknown Journal)
11. [Students' Misconceptions and Other Difficulties in Introductory Programming](https://consensus.app/papers/details/ec117bf9838b5c7da7e19a2e29e7e7dc/?utm_source=claude_desktop) (Yizhou Qian et al., 2017, 606 citations, ACM Transactions on Computing Education, DOI: 10.1145/3077618)
12. [A Meta-Study of Algorithm Visualization Effectiveness](https://consensus.app/papers/details/a3726539d139598ea90e2fe4ce5611da/?utm_source=claude_desktop) (2000, 99 citations, Unknown Journal)
13. [Algorithm visualization in CS education: comparing levels of student engagement](https://consensus.app/papers/details/a63a8b2200e85828951bb1cad3358f5e/?utm_source=claude_desktop) (Scott Grissom et al., 2003, 184 citations, DOI: 10.1145/774833.774846)
14. [Effective features of algorithm visualizations](https://consensus.app/papers/details/f53dc93502a95a689598778a1f7df471/?utm_source=claude_desktop) (Purvi Saraiya et al., 2004, 82 citations, DOI: 10.1145/971300.971432)
15. [Learner interaction with algorithm visualizations: viewing vs. changing vs. constructing](https://consensus.app/papers/details/42a24ad4a0655102b4ad4db4b0c6a206/?utm_source=claude_desktop) (T. Lauer, 2006, 24 citations, DOI: 10.1145/1140124.1140179)
16. [Comparing Learning Performance of Students Using Algorithm Visualizations Collaboratively on Different Engagement Levels](https://consensus.app/papers/details/3580d0ba6f535d9daa5ea50e628a4089/?utm_source=claude_desktop) (M. Laakso et al., 2009, 46 citations, J. Educ. Technol. Soc.)
17. [Does stress impact technical interview performance?](https://consensus.app/papers/details/e5d99377a82c56179aecb37892c5fb58/?utm_source=claude_desktop) (Mahnaz Behroozi et al., 2020, 44 citations, ESEC/FSE 2020, DOI: 10.1145/3368089.3409712)
18. [Dazed: Measuring the Cognitive Load of Solving Technical Interview Problems at the Whiteboard](https://consensus.app/papers/details/48c0b7c2f9c4555fb420666a645ffdae/?utm_source=claude_desktop) (Mahnaz Behroozi et al., 2018, 60 citations, ICSE-NIER 2018, DOI: 10.1145/3183399.3183415)
19. [A theory on individual characteristics of successful coding challenge solvers](https://consensus.app/papers/details/85708489ef075c5aa489d16b7637d577/?utm_source=claude_desktop) (Marvin Wyrich et al., 2019, 24 citations, PeerJ Computer Science, DOI: 10.7717/peerj-cs.173)
20. [The Tech-Talk Balance: What Technical Interviewers Expect from Technical Candidates](https://consensus.app/papers/details/7372e4e4dad15d798434e48981393710/?utm_source=claude_desktop) (Denae Ford et al., 2017, 34 citations, CHASE 2017, DOI: 10.1109/chase.2017.8)
21. [Evaluating interview criterion-related validity for distinct constructs: A meta-analysis](https://consensus.app/papers/details/4f68d2c4c07158f7a00abe2bf79d361a/?utm_source=claude_desktop) (Timothy G. Wingate et al., 2024, 10 citations, International Journal of Selection and Assessment, DOI: 10.1111/ijsa.12494)
22. [Uneven Playing Field: Examining Preparation for Technical Interviews in Computing and the Role of Cultural Experiences](https://consensus.app/papers/details/c68c559c357c5d40aad51485c8bc8ac7/?utm_source=claude_desktop) (S. Lunn et al., 2024, 13 citations, ASEE 2021, DOI: 10.18260/1-2--37973)
23. [Data structures for non-dominated sets: implementations and empirical assessment of two decades of advances](https://consensus.app/papers/details/bc945a290ede5609bb5f82d318a74e4f/?utm_source=claude_desktop) (J. Fieldsend, 2020, 14 citations, GECCO 2020, DOI: 10.1145/3377930.3390150)
24. [Empirical Study of Usage and Performance of Java Collections](https://consensus.app/papers/details/9ba440d6d90e57e2945604ed57d59a89/?utm_source=claude_desktop) (D. Costa et al., 2017, 45 citations, ICPE 2017, DOI: 10.1145/3030207.3030221)
25. [Brainy: effective selection of data structures](https://consensus.app/papers/details/91e4e15077ef5be48a0e9d54c034790e/?utm_source=claude_desktop) (Changhee Jung et al., 2011, 87 citations, DOI: 10.1145/1993498.1993509)
26. [Performance Anomalies in Concurrent Data Structure Microbenchmarks](https://consensus.app/papers/details/85150846925559988ae1c0e80eecbadb/?utm_source=claude_desktop) (Rosina F. Kharal et al., 2022, 3 citations, ArXiv, DOI: 10.48550/arxiv.2208.08469)
27. [JBrainy: Micro-benchmarking Java Collections with Interference](https://consensus.app/papers/details/62837d71a9495431b950dfdf98f2b658/?utm_source=claude_desktop) (N. Couderc et al., 2020, 3 citations, ICPE Companion 2020, DOI: 10.1145/3375555.3383760)
28. [Darwinian data structure selection](https://consensus.app/papers/details/ab47918742865dd8ba36f560af39d469/?utm_source=claude_desktop) (Michail Basios et al., 2017, 40 citations, ESEC/FSE 2018, DOI: 10.1145/3236024.3236043)
