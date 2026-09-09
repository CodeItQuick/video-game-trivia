# Code Quality — Practice Evidence

- **Area:** `code_quality`
- **Banks:** `domain/src/code_quality_questions/{code_reviewer,clean_coder,software_craftsperson,principal_engineer}.ts`
- **Maturity:** L3
- **Passes:** 3
- **Last researched:** 2026-09-09

## Claims ledger

| ID | Claim | Grade | Boundary | Sources | Questions |
|---|---|---|---|---|---|
| code_quality-01 | Low-quality code carries substantially more defects, takes markedly longer to change, and has far less predictable issue-resolution times than high-quality code | moderate | One study of 39 proprietary codebases, with quality assessed by the authors' own tool; the direction is consistent with the metric literature but the effect sizes are not replicated | [1] | `software_craftsperson.ts#1:key` |
| code_quality-02 | Code review coverage, reviewer participation and reviewer expertise are each significantly associated with post-release defect density | strong | Observational, so association not causation; open-source projects (Qt, VTK, ITK) | [2][3] | `code_reviewer.ts#9:key` |
| code_quality-03 | Components with low review coverage or low review participation are more prone to design anti-patterns, not only to post-release defects | moderate | Single case study over the same three projects as [2][3] | [4] | `clean_coder.ts#10:key` |
| code_quality-04 | Defect-finding is the stated motivation for code review, but the outcomes developers actually realise are dominated by knowledge transfer, team awareness and generation of alternative solutions | strong | Replicated across Microsoft and open source, by survey and by observation | [5][57] | `code_reviewer.ts#1:key` |
| code_quality-05 | Code review process smells (LGTM reviews, review buddies, sleeping reviews, large changesets) show little to no correlation with the level of code smells in the reviewed code | moderate | Recent and thinly cited; measures code smells specifically, not defects | [6][7] | `clean_coder.ts#7:key` |
| code_quality-06 | Test-driven development has a small positive effect on external quality and little to no effect on productivity, with both the quality gain and the productivity cost larger in industrial than in academic settings | strong | Meta-analysis plus two independent systematic reviews; the effect is small, not absent and not large | [8][9][10] | `code_reviewer.ts#5:key` , `principal_engineer.ts#4:key` |
| code_quality-07 | The benefits attributed to TDD come from fine-grained, uniform development cycles rather than from the test-first ordering itself | moderate | One dissection study and one experiment family, same research group | [11] | `clean_coder.ts#1:key` |
| code_quality-08 | Test-first and iterative test-last produce indistinguishable external quality once cycle granularity is held constant | moderate | Same evidence base as -07 | [11][12] | `software_craftsperson.ts#8:key` |
| code_quality-09 | The task being developed determines external quality in TDD experiments more than the development approach does | moderate | Experiment family with student and professional subjects | [12] | `principal_engineer.ts#1:key` |
| code_quality-10 | Classes containing code smells are more change-prone and more fault-prone than smell-free classes | strong | Two large independent studies; smell detection is tool-dependent | [13][14] | `code_reviewer.ts#4:key` |
| code_quality-11 | The impact of code smells is not uniform: smells characterised by long or complex code are the most diffused and the most strongly linked to faults, while other smell types show weak or opposite effects on different quality attributes | strong | Holds across a large study and a systematic review | [13][15] | `clean_coder.ts#5:key` |
| code_quality-12 | Interactions between co-located and coupled code smells degrade maintainability beyond the effect of the individual smells | moderate | Single study, industrial setting | [16] | `software_craftsperson.ts#9:key` |
| code_quality-13 | Most code smells are introduced when the affected file is first committed, contradicting the common belief that smells accumulate gradually through evolutionary maintenance | moderate | One large mining study; introduction at creation is measured against commit history, not intent | [17] | `code_reviewer.ts#7:key` |
| code_quality-14 | Code smell counts are strongly confounded by system size and are unsuitable for comparing maintainability across systems of differing size; expert judgement was the more accurate system-level assessment | moderate | Four systems, one study | [18] | `software_craftsperson.ts#2:key` |
| code_quality-15 | Refactoring does not uniformly improve quality: individual refactoring scenarios have opposite effects on different internal and external quality attributes | strong | Systematic review plus independent empirical work | [19][20] | `clean_coder.ts#2:key` |
| code_quality-16 | A sustained refactoring period significantly improves maintainability even though single refactorings make little difference and sometimes decrease it | moderate | One industrial programme; the aggregate effect is what was measured, not any single change | [21] | `software_craftsperson.ts#3:key` |
| code_quality-17 | Refactorings are not uniformly safe: hierarchy-involving refactorings such as pull-up method induce faults frequently, while other kinds rarely do | moderate | Single mining study, detector-dependent | [22] | `clean_coder.ts#3:key` |
| code_quality-18 | Refactored classes are significantly less fault-prone during and after the refactoring period, and less change-prone afterwards, than comparable non-refactored classes | moderate | One commercial C# system; selection effect not ruled out, since developers choose what to refactor | [23] | `software_craftsperson.ts#4:key` |
| code_quality-19 | Developers perceive refactoring as carrying substantial cost and risk, and its measured benefit is multi-dimensional, reduced inter-module dependencies and complexity alongside increased size | moderate | Microsoft only | [24] | `software_craftsperson.ts#5:key` |
| code_quality-20 | Pair programming has a small positive overall effect on quality, a medium positive effect on duration, and a medium negative effect on effort | strong | Meta-analysis; mostly short experimental tasks | [25] | `code_reviewer.ts#6:key` |
| code_quality-21 | The quality benefit of pair programming concentrates on complex tasks and less experienced developers; on simple tasks it buys speed at the cost of quality | strong | Meta-analysis plus the large controlled experiment underlying the moderator | [25][26] | `clean_coder.ts#4:key` |
| code_quality-22 | In real industrial development projects pair programming did not consistently deliver the quality or productivity benefits reported in the experimental literature | moderate | Multiple case study, small n, one organisation | [27] | `software_craftsperson.ts#6:key` |
| code_quality-23 | Full-word identifier names are comprehended faster and more accurately than single letters or abbreviations, with the gap largest on tasks requiring semantic understanding | strong | Replicated across four controlled experiments including 72 professional developers | [28][29][30][43] | `code_reviewer.ts#2:key` |
| code_quality-24 | Identifier naming flaws are statistically associated with static-analysis-detected code quality issues at both class and method granularity | moderate | Association only, and both sides are tool-measured | [31] | `software_craftsperson.ts#7:key` |
| code_quality-25 | Identifier casing style affects accuracy and effort for beginners but has little effect on experienced developers | moderate | Single large controlled experiment | [32] | `clean_coder.ts#6:key` |
| code_quality-26 | Comments improve perceived readability but their effect on measured comprehension is inconsistent, and perceived readability is a poor proxy for comprehension | contested | [33][34] find a positive effect on judged readability; [48] finds comments matter less than blank lines to readability judgements, and [49] found numerous comments hindered readability. The disagreement is real, not a sample-size artefact | [33][34][48][49] | — |
| code_quality-27 | Coupling and size metrics are the strongest structural predictors of class fault-proneness, while most cohesion and inheritance metrics add little once class size is controlled | strong | Confirmed by vote-counting across 99 primary studies; inheritance measures may be context-dependent rather than useless | [35][36][37][38][61] | `code_reviewer.ts#10:key` , `principal_engineer.ts#5:key` |
| code_quality-28 | There is no universal quality model: the design-measure-to-fault-proneness relationship holds in broad shape across systems but must be calibrated locally | moderate | Replicated case studies, one research group | [39] | `principal_engineer.ts#2:key` |
| code_quality-29 | AI-assisted code generation reduces development time while raising defect density and cyclomatic complexity relative to manual implementation | moderate | Weakest sourcing in this ledger: one 0-citation 2026 paper and one 21-participant study using lines added and deleted as a proxy. Do not grade higher without corroboration | [40][41] | `principal_engineer.ts#3:key` |
| code_quality-30 | Refactoring a legacy codebase toward Clean Code style produces an immediate measurable gain in understandability | contested | [47] found the control group on unrefactored code solved two of three tasks faster; [45] found clean code needed fewer and shorter fixations. Task-dependent, and both studies are small | [45][47] | — |
| code_quality-31 | Decomposing code into small single-responsibility functions improves comprehension | folklore | Named as folk-wisdom and tested directly by [46], which found the influence on understanding inconclusive. Not disproven: unsupported by the one controlled study that asked | [46] | — |
| code_quality-32 | Minimising nesting reduces the time spent reading code and raises the reader's confidence in their understanding | moderate | Replicated once, online then by eye tracking; the accuracy gain in finding bugs was not significant | [43][44] | `code_reviewer.ts#8:key` |
| code_quality-33 | A widely taught readability rule can have no measurable effect: avoiding do-while loops changed neither comprehension time nor understanding, while participants who followed it were more accurate | contested | Two studies, same authors and materials; participants themselves rated the rule unimportant | [43][44] | — |
| code_quality-34 | Static quality metrics capture the quality improvement developers believe they have made | folklore | Two independent studies mined commits where the developer stated the intended improvement; more often than not, cohesion, coupling, readability and complexity metrics did not register it. Some metrics do move on perfective changes, so the failure is per-attribute rather than total | [51][54] | `software_craftsperson.ts#10:distractor` |
| code_quality-35 | There is no commonly accepted definition of code quality among students, educators and professional developers; readability is the property all three groups name most often | strong | Interview studies across Europe and the US plus a 50-practitioner follow-up; formal education ranked lowest as a source of quality knowledge in every group | [50][52][53] | `code_reviewer.ts#3:key` , `principal_engineer.ts#6:key` |
| code_quality-36 | Applying object-oriented quality design guidelines improves the maintainability of designs | moderate | Two controlled experiments, replicating each other, on Coad and Yourdon guidelines. The authors state the result likely generalises only to programmers with little object-oriented experience | [58] | `clean_coder.ts#8:key` |
| code_quality-37 | The SOLID principles specifically improve maintainability and scalability | folklore | The literature advancing SOLID is expository, or prototype-scale metric exercises with no controlled comparison and no defect or effort outcome. [58] supports design guidelines in general, not these five | [60] | `clean_coder.ts#8:distractor` |
| code_quality-38 | Using GoF design patterns improves software quality | folklore | A systematic review of 611 candidate papers found firm support for none of the claims made for patterns in general, with qualitative indication they do not help novices learn design. Later maintainability-index studies are small and measure a metric, not an outcome | [59][62] | `clean_coder.ts#8:distractor` |
| code_quality-39 | Cyclomatic complexity carries information about a program that lines of code does not | contested | [63] predicts roughly 90% of cyclomatic complexity variance from lines of code alone across 1.2 million files, and [64] argues it is often outperformed by size. [65] disputes the strength of that linearity, and [68] finds the correlation nearly absent in test code | [63][64][65][68] | — |
| code_quality-40 | Cognitive Complexity measures code understandability better than traditional size and control-flow metrics | folklore | Introduced in 2018 for exactly this purpose and tested twice by the same group: models using it perform extremely close to models without it. [56] separately found the SonarSource measure deviates considerably from measured programmer cognitive load | [56][66][67] | `code_reviewer.ts#10:d`istractor |
| code_quality-41 | Structural code measures alone cannot predict code understandability to a useful accuracy | moderate | One study with students on real maintenance tasks; average prediction error around 30 percent. Argues process measures are needed, which is untested here | [67] | `clean_coder.ts#9:key` |
| code_quality-42 | Increases in perceived code quality are followed by increases in self-reported developer productivity, and not the reverse | moderate | Lagged panel analysis at Google, self-reported on both sides; the strongest directional evidence available and still one company | [55] | `software_craftsperson.ts#10:key` |
| code_quality-43 | Ten years of software modernization research identifies eight strategies and fourteen driving forces, with reduced operating cost, better performance and scalability, and reduced complexity the most common drivers; the field's three main open challenges are tooling support, an agreed modernization process, and better evaluation metrics | moderate | One rapid review of 126 studies drawn from 3,460 candidates. It describes the field rather than measuring an effect | [69] | `principal_engineer.ts#7:key` |
| code_quality-44 | The Strangler Fig pattern delivers specific quantified risk reductions, such as 60 to 70 percent fewer post-migration incidents than a big-bang replacement | folklore | The papers carrying these numbers are single-organisation case reports, most with zero citations, and none reports a controlled comparison against the big-bang baseline it beats. Read from the research side, [69] names better evaluation metrics as one of the field's three main open challenges, which is the same gap. The pattern may well work: the numbers attached to it are not measurements | [72][73][69] | `principal_engineer.ts#7:distractor` |
| code_quality-45 | Legacy-to-microservice modernization initiatives in the literature are evaluated mostly by the groups proposing them, and the field consolidates into six macro-activities rather than a validated method | moderate | Systematic mapping of 43 studies plus an evaluation by industry practitioners | [70] | — |
| code_quality-46 | Legacy modernization outcomes turn on human, process and organisational factors alongside technical ones, and a purely technical programme is the common failure shape | moderate | Qualitative, 19 informants, public sector only | [71] | — |
| code_quality-47 | Duplicated code is more defect-prone than non-duplicated code | contested | [75] found most bugs not significantly associated with clones, clones possibly less defect-prone than non-cloned code, and no evidence that more copies means more errors. [78] found classes with clones significantly more fault-prone. [76] found cloned code generally more change-prone across twelve systems. The disagreement is real and partly methodological, per -51 | [74][75][76][78] | — |
| code_quality-48 | The cost of duplication is carried by inconsistent change rather than by duplication itself: inconsistent changes to clones are very frequent, and a significant number of faults trace to them | moderate | One large case study over commercial and open-source systems; detector-dependent | [74] | — |
| code_quality-49 | Near-miss clones, Type 2 and Type 3, are more fault-prone and more expensive to maintain than exact Type 1 clones, so clone management must prioritise them | moderate | Replicated across several mining studies, all detector-dependent | [77][78][79][81] | — |
| code_quality-50 | Up to 10 percent of code clones carry a replicated bug, and about 55 percent of all the bugs experienced by clones were replicated through cloning | moderate | Six systems in C and Java over thousands of revisions | [79] | — |
| code_quality-51 | The contradictory findings on clone stability are explained by methodology and not by the systems studied: different detection tools, different stability metrics and different subject systems produce different answers | moderate | One comprehensive replication implementing seven prior methodologies under a single framework across twelve systems | [76][80] | — |
| code_quality-52 | Duplicated code is a bad smell and must be removed | folklore | [75] tested the folk claim directly against four open-source projects and did not support it, finding the great majority of bugs unassociated with clones and no disproportionate effort to fix clone-dense bugs. [80] found cloning often used deliberately as a templating strategy whose copies evolve independently. The measured cost of duplication is real and conditional, per -48 and -49, which is a different claim from the smell | [75][80] | — |
| code_quality-53 | The effect of comments on comprehension varies by code snippet from a 30 percent decrease to a 34 percent increase, while comments reliably capture attention, accounting for up to 23 percent of fixations and promoting a more linear reading order | moderate | Eye tracking, 20 computer science students | [82] | — |
| code_quality-54 | Developers rate proper identifiers as more helpful than comments for small programming tasks, and professionals prefer to work from identifier names where novices lean on comments | moderate | 277 participants, mostly professional, plus one ethnographic study of 30 | [83][89] | — |
| code_quality-55 | The presence of comments improves both perceived readability and measured comprehension | contested | [86] found comments and identifier length improve both, for novices and experienced programmers alike. [84] found a significant difference in perceived readability and none in comprehension. [85] replicated [84] and found the opposite on perceived readability. Same materials, opposite results | [84][85][86] | — |
| code_quality-56 | Comment style guides mostly specify content rather than syntax or structure, and developers follow the content and writing-style conventions more often than the syntax and structure ones | moderate | Java and Python only | [87] | — |
| code_quality-57 | There is no agreed definition of comment quality: a decade of research concentrates on Java and on four of twenty-one identified quality attributes, predominantly consistency between a comment and its code, assessed manually or by heuristic | moderate | Systematic literature review over 2,353 papers, 47 reviewed | [88] | — |
| code_quality-58 | Documenting which design pattern a piece of code implements improves maintenance speed or accuracy, even when the code already carries sufficient comments | moderate | Two controlled experiments on 360 to 560 line programs, plus a family of four experiments with 88 participants of mixed experience. This supports documenting a pattern and says nothing about whether using one improves quality, which -38 grades folklore | [90][91] | — |
| code_quality-59 | Over 42 percent of code review comments concern code understandability, 83.9 percent of those suggestions are accepted, and fewer than 1 percent are later reverted, while four well-known linters flag under 30 percent of the issues raised | moderate | 2,401 comments from Java open-source projects on GitHub | [92] | — |
| code_quality-60 | Coupling and cohesion act on maintenance effort through their interaction and not separately: a controlled experiment with professionals found a significant interaction effect and no main effect for either alone | moderate | One experiment covering procedural and object-oriented maintenance tasks | [93] | — |
| code_quality-61 | Developers' own modular structures beat arbitrary ones on cohesion and coupling and still leave about 25 percent improvement available, but taking that improvement requires changing more than 57 percent of the structure, which developers avoid | moderate | 233 sequential releases of ten systems; the largest longitudinal study of its kind | [94] | — |
| code_quality-62 | Developers modularize toward an optimal balance of cohesion and coupling | folklore | Remodularization recommenders are built on this assumption, and [95] states there is no empirical evidence that the balance is what developers actually pursue. Its study of 100 systems and survey of 29 developers finds other driving factors. [94] separately shows developers accept structures well short of the optimum rather than take the disruption | [95][94] | — |
| code_quality-63 | The Law of Demeter improves maintainability | folklore | The papers stating the benefits are the two that propose the law, and they assert them rather than measure them: "you tend to get the following related benefits". [98] calls it "accepted as a useful design principle" and is about enforcement, not evidence. Six queries returned no study measuring its effect on any outcome. Same shape as -37 for SOLID | [96][97][98] | — |
| code_quality-64 | Static coupling measures are imprecise because polymorphism, dynamic binding and dead code hide what happens at runtime; coupling measured dynamically indicates change-proneness and complements the static measures | moderate | Maintenance releases of one large Java system; the authors describe the results as preliminary | [99] | — |
| code_quality-65 | Cohesion measurement in object-oriented systems has produced many measures, few defined operationally, fewer built on an explicit empirical model, and fewer still empirically validated | moderate | A 1997 framework and review, so it bounds the older measures rather than every later one | [101] | — |
| code_quality-66 | Class size and import direct coupling predict class maintainability; inheritance, cohesion and indirect or export coupling do not | moderate | Two studies over three open-source systems and one medium-sized system's maintenance history. Consistent with -27 | [100][102] | — |
| code_quality-67 | The empirical validity of a code metric is largely explained by its correlation with size: the more a metric correlates with size the better it predicts external features, and controlling for size tends to eliminate its predictive power | moderate | One study over a suite of 26 metrics including Chidamber and Kemerer, using non-parametric transformations, with R-squared as high as 0.97. Strengthens -39 and generalises it past cyclomatic complexity | [103] | — |
| code_quality-68 | Parameter names matter more to comprehension than local variable names, and a poor or misleading name erases the benefit that a meaningful one is supposed to carry | moderate | Nine professional developers over six methods, so small. The null results came from bad names already present in the production code studied, which is the finding rather than a flaw | [104] | — |
| code_quality-69 | Readability and understandability are different constructs: automated readability models predict human readability judgements well and correlate with defect reports and code churn, while none of 121 code, documentation and developer metrics captures understandability | moderate | [48] and [106] are the readability models. [105] is the negative result, over 444 human evaluations from 63 developers, and its authors state the models are far from practical use | [48][105][106] | — |
| code_quality-70 | Readability models trained on isolated snippets fail to detect the incremental readability improvements developers actually make, and up to a third of inter-developer readability evaluations are self-contradictory | moderate | Two studies, one building a commit-level model and one auditing the datasets. The self-contradiction figure bounds every snippet-level model, including the ones -69 credits | [107][109] | — |
| code_quality-71 | Developers' real readability improvements fall into 26 distinct types, most of them making code more intuitive, more modular and less verbose, and a leading static analyser detected 26 of 370 of them | moderate | 370 improvements from 284 merged pull requests across 109 repositories; one analyser | [108] | — |
| code_quality-72 | Regular code, which repeats the same basic pattern, is read with sharply decaying effort: initial segments draw far more fixations and later ones are skimmed, so size and control-flow metrics overstate what repetition costs a reader | moderate | Eye tracking, 20 subjects. The decay fits an exponential model | [110] | — |
| code_quality-73 | Professional developers spend about 58 percent of their working time on program comprehension, and senior developers spend a significantly smaller share of their time on it than juniors | moderate | Field study instrumenting activity across all applications rather than the IDE alone: 78 professionals, seven projects, 3,148 working hours | [111] | — |

## Uncited by design

Opened by QUIZ-213 on 2026-09-09, after pass 3 asked for this evidence and found
none. These questions stay because the craft is right and the measurement does
not exist, which is a fact about the subject rather than a hole in the search.
Each was queried directly by
`legacy system modernization strangler fig incremental migration empirical outcomes`.

- `principal_engineer.ts#8` — seams. A seam is a place where behaviour can be
  changed without editing the code at that place. The construct is practitioner
  vocabulary and no returned study measures its effect on anything.
- `principal_engineer.ts#9` — characterisation testing. Pinning current
  behaviour before changing it is sound and unmeasured. The nearest evidence is
  `-18`, that refactored classes are less fault-prone during and after the
  refactoring period, which says nothing about how the safety net was built.
- `principal_engineer.ts#10` — step size in a refactoring. The measured
  neighbours are `-16`, that sustained refactoring improves maintainability, and
  `-17`, that hierarchy refactorings induce faults often. Neither is about
  reversibility, so keying this to either would be a costume rather than a
  citation.

**A fourth was rewritten instead of listed.** `principal_engineer.ts#7` used to
ask what shape a legacy migration takes, and its explanation asserted that this
evidence base has nothing to say about migration strategies. Pass 3 made that
false. It now asks what a quoted migration statistic rests on, keying `-43` with
`-44` as its distractor.

## Research log

| Pass | Date | Level reached | Queries | Added |
|---|---|---|---|---|
| 1 | 2026-08-22 | L1 | 7 | 29 claims, ungraded |
| 2 | 2026-08-30 | L2 | 4 | 29 claims graded, 13 claims added (5 folklore), 27 sources |
| 3 | 2026-09-09 | L3 | 6 | 31 claims added, 25 of them keyable (2 folklore, 2 contested), 43 sources |

### Queries already run

Verbatim, so a later pass can target what these did not reach.

- `software code quality practices defect density empirical study`
- `code review practices software quality systematic literature review`
- `test driven development external quality productivity meta-analysis`
- `code smells maintainability change proneness fault proneness empirical study`
- `refactoring effect on software maintainability and defects empirical study`
- `pair programming effect on quality and effort meta-analysis`
- `code readability comprehension identifier naming comments empirical study`
- `clean code rules short functions naming empirical evaluation readability`
- `developer perceptions of code quality versus measured code quality`
- `SOLID design principles DRY empirical evidence maintainability object-oriented`
- `cyclomatic complexity predicts maintainability beyond lines of code correlation`

Pass 3, aimed at the four subjects the eleven queries above never reached:

- `legacy system modernization strangler fig incremental migration empirical outcomes`
- `code duplication clones maintenance cost fault proneness empirical study`
- `source code comments quality conventions documentation comprehension controlled experiment`
- `coupling cohesion law of demeter don't repeat yourself principle empirical evaluation maintainability`
- `method length function size decomposition program comprehension controlled experiment`
- `code readability models automated prediction agreement with developer judgement`

## Open gaps

**The folklore shortfall closed here, and this is why.** `security` finished
with 9 folklore rows against 40 questions and `system_design` with 6, because a
findings-only pass produces none. Aiming two of four queries at practitioner
*belief* rather than at findings produced five folklore rows in one pass
(`-31`, `-34`, `-37`, `-38`, `-40`) plus three contested ones. Code quality is
the richest ground for this in the repo, because most of its practitioner
literature is assertion: SOLID, design patterns and Clean Code are all argued
rather than measured, and the measurement that exists disagrees with them.
Later areas should copy the query shape, not the topic.

**What the bank now covers, after QUIZ-067.** All four tiers converted, every
question a Replace. `Banks:` was widened to include `code_reviewer.ts` for the
reason `software_testing` widened `junior_tester.ts`: every candidate starts at
the entry tier, and the beliefs this area corrects, about SOLID, Clean Code and
patterns, are exactly the ones a junior holds. Every keyable claim now carries
at least one reference, and `-06`, `-27` and `-35` carry two, each asking about
a different part of the same claim.

**Four questions are deliberately uncited**, `principal_engineer.ts#7` through
`#10`: the Strangler Fig, seams, characterisation testing and refactoring in
reversible steps. Legacy-code practice was named as unreachable at L1 and two
research passes have not moved it. Those four say so in their own
`explanation` rather than resting on a claim that does not exist. A contrived
reference would have been worse than the gap.

**Pass 3 closed three of the four gaps pass 2 named, and it closed them
unevenly.** What follows records which, and what replaced them.

- **Duplication: closed, and richer than expected.** `-47` through `-52` came
  from one query. The subject is genuinely contested at the top level, `-47`,
  with two moderate claims underneath it that are not, `-48` and `-49`. The
  useful shape for a question is that the folk claim ("duplication is a smell",
  `-52`) is unsupported while the mechanism it gestures at (inconsistent change)
  is supported.
- **Comment conventions: closed.** `-56` and `-57` address conventions as
  distinct from presence. `-55` records that comment presence is contested on the
  same materials, with `[85]` replicating `[84]` and reversing its result.
- **Law of Demeter: closed as folklore**, `-63`. The only papers stating its
  benefits are the two that propose it, and they assert rather than measure.
- **Legacy-code practice: only half closed.** Strangler Fig is now covered by
  `-43` through `-46`, and `-44` grades its quantified claims folklore. **Seams,
  characterisation testing and the Mikado Method returned nothing.** Those are
  practitioner constructs with no measurement behind them, which is a finding
  about the subject rather than about the search. QUIZ-213 keyed
  `principal_engineer.ts#7` to `-43` and listed the other three under
  `## Uncited by design`, because a contrived reference would be worse than the
  gap.

  **The indices in this section used to be wrong.** Passes 1 and 2 named
  `principal_engineer.ts#1,3,5,8` as the uncited legacy questions. Questions 1
  to 6 of that file are all keyed, and the uncited four were `#7` to `#10`.
  Corrected by QUIZ-213 on 2026-09-09.

**Still not reached, and worth a query each at L4 or a later deepening pass:**

- **DRY, YAGNI, tell-don't-ask, connascence.** The pass-3 query reached the Law
  of Demeter and the coupling and cohesion literature behind it, and returned
  nothing on the other four. They stay ungraded rather than graded
  `unsupported`, because the query that would settle them has not been asked in
  their own terms.
- **Comment *content* rules** as distinct from conventions: Javadoc completeness,
  TODO hygiene, and the "a comment is a failure to express intent in code"
  assertion. `-56` covers what guides specify and `-57` covers how quality is
  assessed. Neither reaches that assertion, which remains the strongest
  unclaimed folklore candidate in this area.
- **Code review at scale**, meaning review latency, batch size and reviewer load
  as opposed to coverage and participation, which `-02` and `-03` already carry.

~~**Coverage thresholds and mutation testing**~~ — **resolved 2026-08-22: these
belong to `software_testing`.** `clean_coder.ts#9`, `principal_engineer.ts#6`
and `principal_engineer.ts#10` rest on `software_testing-06` through `-13`. The
authoring pass here must assess those three against that ledger, not this one.

**Validator note:** `countQuestions` in `validate-ledger.mjs` hard-excludes
`rookie.ts` only. The `Banks:` line above is what decides which files may carry a
reference, and it is authoritative. This area's entry tier, `code_reviewer.ts`
(mmr 250), **is** on that line and carries eight references. QUIZ-067 widened it,
for the reason `software_testing` widened `junior_tester.ts`: every candidate
starts at the entry tier, and the beliefs this area corrects are the ones a
junior holds. The exclusion does not need generalising.

An earlier version of this note said the opposite, that `code_reviewer.ts` was
deliberately absent and could carry no reference. That was stale from before
QUIZ-067 and is corrected by QUIZ-224. A note that contradicts the file it
describes is worse than no note, because a later pass reads it as a rule.

## Sources

1. [Code Red: The Business Impact of Code Quality - A Quantitative Study of 39 Proprietary Production Codebases](https://consensus.app/papers/details/5c782fd4c19a59cea50dd50bc502d224/?utm_source=claude_desktop) (Adam Tornhill et al., 2022, 47 citations, IEEE/ACM International Conference on Technical Debt, DOI: 10.1145/3524843.3528091)
2. [An empirical study of the impact of modern code review practices on software quality](https://consensus.app/papers/details/9dea1065648b551c9fc55580884f63e2/?utm_source=claude_desktop) (Shane McIntosh et al., 2015, 362 citations, Empirical Software Engineering, DOI: 10.1007/s10664-015-9381-9)
3. [The impact of code review coverage and code review participation on software quality: a case study of the qt, VTK, and ITK projects](https://consensus.app/papers/details/9df353c159125748a2059e3dd7a7388c/?utm_source=claude_desktop) (Shane McIntosh et al., 2014, 345 citations, DOI: 10.1145/2597073.2597076)
4. [Do code review practices impact design quality? A case study of the Qt, VTK, and ITK projects](https://consensus.app/papers/details/50e4c7390df25709a5770a6b29a43a96/?utm_source=claude_desktop) (Rodrigo Morales et al., 2015, 143 citations, IEEE SANER 2015, DOI: 10.1109/saner.2015.7081827)
5. [Expectations, outcomes, and challenges of modern code review](https://consensus.app/papers/details/6fc7253ce1565f6b928f40b0b98cafe1/?utm_source=claude_desktop) (Alberto Bacchelli et al., 2013, 870 citations, ICSE 2013, DOI: 10.1109/icse.2013.6606617)
6. [Do code reviews lead to fewer code smells?](https://consensus.app/papers/details/1272c90389605ac9b43b467236179a97/?utm_source=claude_desktop) (Erdem Tuna et al., 2024, 7 citations, J. Syst. Softw., DOI: 10.1016/j.jss.2024.112101)
7. [Towards a taxonomy of code review smells](https://consensus.app/papers/details/0e04af9fc639529eab9f917849ad5cfb/?utm_source=claude_desktop) (Emre Dogan et al., 2021, 49 citations, Inf. Softw. Technol., DOI: 10.1016/j.infsof.2021.106737)
8. [The Effects of Test-Driven Development on External Quality and Productivity: A Meta-Analysis](https://consensus.app/papers/details/f0aed334e38b577aa13a8de6d0fc33ae/?utm_source=claude_desktop) (Yahya Rafique et al., 2013, 124 citations, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2012.28)
9. [The effects of test driven development on internal quality, external quality and productivity: A systematic review](https://consensus.app/papers/details/75cbf04a440c52a6ae981b6260306b14/?utm_source=claude_desktop) (Wilson Bissi et al., 2016, 75 citations, Inf. Softw. Technol., DOI: 10.1016/j.infsof.2016.02.004)
10. [Considering rigor and relevance when evaluating test driven development: A systematic review](https://consensus.app/papers/details/30433e3a040754f48f012f1dc87f9bb7/?utm_source=claude_desktop) (Hussan Munir et al., 2014, 109 citations, Inf. Softw. Technol., DOI: 10.1016/j.infsof.2014.01.002)
11. [A Dissection of the Test-Driven Development Process: Does It Really Matter to Test-First or to Test-Last?](https://consensus.app/papers/details/ab77b4486d155c40b4f2cb88bffd5374/?utm_source=claude_desktop) (D. Fucci et al., 2016, 84 citations, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2016.2616877)
12. [A family of experiments on test-driven development](https://consensus.app/papers/details/1faed84e2a5452a48ebeea31d9923a05/?utm_source=claude_desktop) (Adrián Santos et al., 2020, 30 citations, Empirical Software Engineering, DOI: 10.1007/s10664-020-09895-8)
13. [On the diffuseness and the impact on maintainability of code smells: a large scale empirical investigation](https://consensus.app/papers/details/b97c49bb00f15324a32d61b65fb195e6/?utm_source=claude_desktop) (Fabio Palomba et al., 2017, 343 citations, Empirical Software Engineering, DOI: 10.1007/s10664-017-9535-z)
14. [An Exploratory Study of the Impact of Code Smells on Software Change-proneness](https://consensus.app/papers/details/a11f93389c3e5db498861f5206be1676/?utm_source=claude_desktop) (F. Khomh et al., 2009, 339 citations, WCRE 2009, DOI: 10.1109/wcre.2009.28)
15. [A Systematic Literature Review on Empirical Analysis of the Relationship Between Code Smells and Software Quality Attributes](https://consensus.app/papers/details/f57cfaf80ab6549082e7dfd72c8d4767/?utm_source=claude_desktop) (Amandeep Kaur, 2019, 59 citations, Archives of Computational Methods in Engineering, DOI: 10.1007/s11831-019-09348-6)
16. [Exploring the impact of inter-smell relations on software maintainability: An empirical study](https://consensus.app/papers/details/f02b16619a32570b858a351e75199cff/?utm_source=claude_desktop) (A. Yamashita et al., 2013, 220 citations, ICSE 2013, DOI: 10.1109/icse.2013.6606614)
17. [When and Why Your Code Starts to Smell Bad (and Whether the Smells Go Away)](https://consensus.app/papers/details/ce1ec644d1d954b19ad6fe105483c2b7/?utm_source=claude_desktop) (Michele Tufano et al., 2017, 477 citations, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2017.2653105)
18. [Code smells as system-level indicators of maintainability: An empirical study](https://consensus.app/papers/details/58ad0b8b4b1f5d51add1f85feac20ce7/?utm_source=claude_desktop) (A. Yamashita et al., 2013, 106 citations, J. Syst. Softw., DOI: 10.1016/j.jss.2013.05.007)
19. [Empirical Evaluation of the Impact of Object-Oriented Code Refactoring on Quality Attributes: A Systematic Literature Review](https://consensus.app/papers/details/1f5dfb2166375415b9fb8263dac30d80/?utm_source=claude_desktop) (Jehad Al Dallal et al., 2017, 98 citations, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2017.2658573)
20. [Empirical investigation of refactoring effect on software quality](https://consensus.app/papers/details/49f0facf46f35d9cb66030cde48c4617/?utm_source=claude_desktop) (M. Alshayeb, 2009, 162 citations, Inf. Softw. Technol., DOI: 10.1016/j.infsof.2009.04.002)
21. [Empirical study on refactoring large-scale industrial systems and its effects on maintainability](https://consensus.app/papers/details/92a404a7008a516b94d124498e86c0ab/?utm_source=claude_desktop) (Gábor Szoke et al., 2017, 43 citations, J. Syst. Softw., DOI: 10.1016/j.jss.2016.08.071)
22. [When Does a Refactoring Induce Bugs? An Empirical Study](https://consensus.app/papers/details/aefa98066d475eacaec73d5524ec042f/?utm_source=claude_desktop) (G. Bavota et al., 2012, 186 citations, SCAM 2012, DOI: 10.1109/scam.2012.20)
23. [The effect of refactoring on change and fault-proneness in commercial C# software](https://consensus.app/papers/details/739e869c53ac573b84841cd770842999/?utm_source=claude_desktop) (Matt Gatrell et al., 2015, 39 citations, Sci. Comput. Program., DOI: 10.1016/j.scico.2014.12.002)
24. [An Empirical Study of Refactoring Challenges and Benefits at Microsoft](https://consensus.app/papers/details/f130b13f890c5ce7a51f195a1e1887d2/?utm_source=claude_desktop) (Miryung Kim et al., 2014, 227 citations, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2014.2318734)
25. [The effectiveness of pair programming: A meta-analysis](https://consensus.app/papers/details/1b2f19124125581a961cd1977bf0bf58/?utm_source=claude_desktop) (J. Hannay et al., 2009, 284 citations, Inf. Softw. Technol., DOI: 10.1016/j.infsof.2009.02.001)
26. [Evaluating Pair Programming with Respect to System Complexity and Programmer Expertise](https://consensus.app/papers/details/f292d9fe596a5724a9ff2a18a3c71e9f/?utm_source=claude_desktop) (E. Arisholm et al., 2007, 298 citations, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2007.17)
27. [A multiple case study on the impact of pair programming on product quality](https://consensus.app/papers/details/89f0e08aea925dfb861bee9d6269ea8c/?utm_source=claude_desktop) (H. Hulkko et al., 2005, 169 citations, ICSE 2005, DOI: 10.1145/1062455.1062545)
28. [Shorter identifier names take longer to comprehend](https://consensus.app/papers/details/416dc7be214358509fe68b044739aa09/?utm_source=claude_desktop) (Johannes C. Hofmeister et al., 2017, 138 citations, Empirical Software Engineering, DOI: 10.1007/s10664-018-9621-x)
29. [Descriptive Compound Identifier Names Improve Source Code Comprehension](https://consensus.app/papers/details/129014cd7a285020a92a9cefd846bb41/?utm_source=claude_desktop) (Andrea Schankin et al., 2018, 79 citations, ICPC 2018, DOI: 10.1145/3196321.3196332)
30. [Effective identifier names for comprehension and memory](https://consensus.app/papers/details/858e3e0adeac57c2a339aeb562f5a3fe/?utm_source=claude_desktop) (Dawn J Lawrie et al., 2007, 133 citations, Innovations in Systems and Software Engineering, DOI: 10.1007/s11334-007-0031-2)
31. [Relating Identifier Naming Flaws and Code Quality: An Empirical Study](https://consensus.app/papers/details/d97e9c5c7179566cba1e8b89a1d68a50/?utm_source=claude_desktop) (Simon Butler et al., 2009, 107 citations, WCRE 2009, DOI: 10.1109/wcre.2009.50)
32. [The impact of identifier style on effort and comprehension](https://consensus.app/papers/details/bc1de475661950889dce2516487e97a5/?utm_source=claude_desktop) (D. Binkley et al., 2013, 167 citations, Empirical Software Engineering, DOI: 10.1007/s10664-012-9201-4)
33. [The Role of Method Chains and Comments in Software Readability and Comprehension—An Experiment](https://consensus.app/papers/details/eb2cebffb6d254ab80cbabc154c8386b/?utm_source=claude_desktop) (J. Börstler et al., 2016, 59 citations, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2016.2527791)
34. [On the Investigation of Empirical Contradictions - Aggregated Results of Local Studies on Readability and Comprehensibility of Source Code](https://consensus.app/papers/details/b61e5d596bc35538b608043f19d491de/?utm_source=claude_desktop) (T. V. Ribeiro et al., 2023, 8 citations, Empirical Software Engineering, DOI: 10.1007/s10664-023-10360-5)
35. [A Validation of Object-Oriented Design Metrics as Quality Indicators](https://consensus.app/papers/details/361ab63e9f255f1c86421ea6335a7cbd/?utm_source=claude_desktop) (V. Basili et al., 1995, 1948 citations, IEEE Trans. Software Eng., DOI: 10.1109/32.544352)
36. [A comprehensive empirical validation of design measures for object-oriented systems](https://consensus.app/papers/details/8cfdd722eb765898901e883de23b0e7d/?utm_source=claude_desktop) (L. Briand et al., 1998, 144 citations, Fifth International Software Metrics Symposium, DOI: 10.1109/metric.1998.731251)
37. [A Validation of Object-oriented Metrics](https://consensus.app/papers/details/59514cc14cde5ac09af803e779098516/?utm_source=claude_desktop) (K. Emam et al., 1999, 73 citations)
38. [A Systematic Review of the Empirical Validation of Object-Oriented Metrics towards Fault-proneness Prediction](https://consensus.app/papers/details/4d0b98cc08335a5fb70b42079c660c46/?utm_source=claude_desktop) (Bassey Isong et al., 2013, 25 citations, Int. J. Softw. Eng. Knowl. Eng., DOI: 10.1142/s0218194013500484)
39. [Replicated Case Studies for Investigating Quality Factors in Object-Oriented Designs](https://consensus.app/papers/details/cfe782ff77315986af5f80bb817e78dc/?utm_source=claude_desktop) (L. Briand et al., 2001, 195 citations, Empirical Software Engineering, DOI: 10.1023/a:1009815306478)
40. [Vibe Coding and its Quality Implication: An Empirical Study of AI-Native Development Practices on Software Reliability](https://consensus.app/papers/details/cdd6e65038555f2cb99f0ed56191ebb8/?utm_source=claude_desktop) (Somasundaraprabhu Suryanarayanan, 2026, 0 citations, ICICI 2026, DOI: 10.1109/icici68773.2026.11581171)
41. [Is GitHub Copilot a Substitute for Human Pair-programming? An Empirical Study](https://consensus.app/papers/details/3902cb4af62d57c2b4293606f7628304/?utm_source=claude_desktop) (Saki Imai, 2022, 208 citations, ICSE-Companion 2022, DOI: 10.1145/3510454.3522684)
42. [Evaluating Code Readability and Legibility: An Examination of Human-centric Studies](https://consensus.app/papers/details/141d1a2754ff50f086c52d14c62c3e59/?utm_source=claude_desktop) (Delano Oliveira et al., 2020, 71 citations, ICSME 2020, DOI: 10.1109/icsme46990.2020.00041)
43. [An eye tracking study assessing source code readability rules for program comprehension](https://consensus.app/papers/details/a873f8cd59065bbe8651b85b312f4058/?utm_source=claude_desktop) (Kang-il Park et al., 2024, 11 citations, Empirical Software Engineering, DOI: 10.1007/s10664-024-10532-x)
44. [An Empirical Study Assessing Source Code Readability in Comprehension](https://consensus.app/papers/details/daf3cb306ec3520eaf1b1a7fb3b93f1c/?utm_source=claude_desktop) (John Johnson et al., 2019, 42 citations, ICSME 2019, DOI: 10.1109/icsme.2019.00085)
45. [Clean and Dirty Code Comprehension by Eye-tracking Based Evaluation using GP3 Eye Tracker](https://consensus.app/papers/details/ab54ed9d07215bc48e1863b2e6f9c808/?utm_source=claude_desktop) (József Katona, 2021, 31 citations, Acta Polytechnica Hungarica, DOI: 10.12700/aph.18.1.2021.1.6)
46. [On the comprehensibility of functional decomposition: An empirical study](https://consensus.app/papers/details/2a2b02aea6d6501d95ed567d741ea71a/?utm_source=claude_desktop) (E. Tempero et al., 2024, 8 citations, ICPC 2024, DOI: 10.1145/3643916.3644432)
47. [Effects of Clean Code on Understandability: An Experiment and Analysis](https://consensus.app/papers/details/0bd89ea2e80f5db9b531c92adee5a449/?utm_source=claude_desktop) (H. Koller, 2016, 6 citations, Unknown Journal)
48. [Learning a Metric for Code Readability](https://consensus.app/papers/details/af4dacb3cbcd5970aa0ed447652558db/?utm_source=claude_desktop) (Raymond P. L. Buse et al., 2010, 432 citations, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2009.70)
49. [Assessing code readability in Python programming courses using eye-tracking](https://consensus.app/papers/details/2e39b5b3a4515950a0b289dd14e65c62/?utm_source=claude_desktop) (M. Segedinac et al., 2023, 6 citations, Computer Applications in Engineering Education, DOI: 10.1002/cae.22685)
50. [Developers talking about code quality](https://consensus.app/papers/details/6662043848015e4fac97d65b1fdd2a43/?utm_source=claude_desktop) (J. Börstler et al., 2023, 29 citations, Empirical Software Engineering, DOI: 10.1007/s10664-023-10381-0)
51. [Improving Code: The (Mis) Perception of Quality Metrics](https://consensus.app/papers/details/eb48ccc57e5e5d9ba7dae4d292d27eaf/?utm_source=claude_desktop) (Jevgenija Pantiuchina et al., 2018, 64 citations, ICSME 2018, DOI: 10.1109/icsme.2018.00017)
52. ["I know it when I see it" Perceptions of Code Quality: ITiCSE '17 Working Group Report](https://consensus.app/papers/details/769776da036e5a9ea72bd27c861c8ae7/?utm_source=claude_desktop) (J. Börstler et al., 2018, 61 citations, ITiCSE Working Group Reports, DOI: 10.1145/3174781.3174785)
53. [How have views on Software Quality differed over time? Research and practice viewpoints](https://consensus.app/papers/details/b1544411770355e4a38c5494be3a33fc/?utm_source=claude_desktop) (Ifeanyi G. Ndukwe et al., 2022, 11 citations, Journal of Systems and Software, DOI: 10.1016/j.jss.2022.111524)
54. [Improving Source Code Readability: Theory and Practice](https://consensus.app/papers/details/2cd491879e4a55d298b5f3fcd231c8ca/?utm_source=claude_desktop) (Sarah Fakhoury et al., 2019, 70 citations, ICPC 2019, DOI: 10.1109/icpc.2019.00014)
55. [What improves developer productivity at google? code quality](https://consensus.app/papers/details/6ed1ffbc13c6533da75849d9dbbcb822/?utm_source=claude_desktop) (Lan Cheng et al., 2022, 28 citations, ESEC/FSE 2022, DOI: 10.1145/3540250.3558940)
56. [On the accuracy of code complexity metrics: A neuroscience-based guideline for improvement](https://consensus.app/papers/details/084bbd86690e5e63a8391b7551ced036/?utm_source=claude_desktop) (Gao Hao et al., 2023, 21 citations, Frontiers in Neuroscience, DOI: 10.3389/fnins.2022.1065366)
57. [Process Aspects and Social Dynamics of Contemporary Code Review: Insights from Open Source Development and Industrial Practice at Microsoft](https://consensus.app/papers/details/752cda1dcba25c619b0afca4752a5649/?utm_source=claude_desktop) (A. Bosu et al., 2016, 155 citations, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2016.2576451)
58. [A Controlled Experiment for Evaluating Quality Guidelines on the Maintainability of Object-Oriented Designs](https://consensus.app/papers/details/fb07591e80b75d7eab2d8923db1bbe97/?utm_source=claude_desktop) (L. Briand et al., 2001, 227 citations, IEEE Trans. Software Eng., DOI: 10.1109/32.926174)
59. [What Do We Know about the Effectiveness of Software Design Patterns?](https://consensus.app/papers/details/b4685f3a31ed5b4ba6db7aa6dd08c56a/?utm_source=claude_desktop) (Cheng Zhang et al., 2012, 141 citations, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2011.79)
60. [Effect of SOLID Design Principles on Quality of Software: An Empirical Assessment](https://consensus.app/papers/details/ebe25a215d2f52bab6d6e343998b5b84/?utm_source=claude_desktop) (Syed Harmeet Singh et al., 2015, 16 citations, Unknown Journal)
61. [Empirical evidence on the link between object-oriented measures and external quality attributes: a systematic literature review](https://consensus.app/papers/details/e75b8091248956f8847f0481fc04554d/?utm_source=claude_desktop) (Ronald Jabangwe et al., 2014, 112 citations, Empirical Software Engineering, DOI: 10.1007/s10664-013-9291-7)
62. [An Empirical Study on Maintainability Index of Software Design Patterns](https://consensus.app/papers/details/e92e48e470f95dd4a977392b02dabcff/?utm_source=claude_desktop) (Mahmoud O. Elish, 2025, 3 citations, IEEE/ACIS SERA 2025, DOI: 10.1109/sera65747.2025.11154571)
63. [Cyclomatic Complexity and Lines of Code: Empirical Evidence of a Stable Linear Relationship](https://consensus.app/papers/details/e0d7cd8dc0c95f518319ed1b7e7c0756/?utm_source=claude_desktop) (Graylin Jay et al., 2009, 105 citations, J. Softw. Eng. Appl., DOI: 10.4236/jsea.2009.23020)
64. [A critique of cyclomatic complexity as a software metric](https://consensus.app/papers/details/d4ebdca92b055210963f324ad77c8c2d/?utm_source=claude_desktop) (M. Shepperd, 1988, 271 citations, Softw. Eng. J., DOI: 10.1049/sej.1988.0003)
65. [Empirical analysis of the relationship between CC and SLOC in a large corpus of Java methods and C functions](https://consensus.app/papers/details/aae8a3165efa5b7e948ccb61d614ba89/?utm_source=claude_desktop) (D. Landman et al., 2016, 54 citations, Journal of Software: Evolution and Process, DOI: 10.1002/smr.1760)
66. [An empirical evaluation of the "Cognitive Complexity" measure as a predictor of code understandability](https://consensus.app/papers/details/70aafd5de61e5e9fbca964b896d9f591/?utm_source=claude_desktop) (L. Lavazza et al., 2022, 24 citations, J. Syst. Softw., DOI: 10.1016/j.jss.2022.111561)
67. [An empirical study on software understandability and its dependence on code characteristics](https://consensus.app/papers/details/46c14e17ca0f5699bbe874453cbbc7da/?utm_source=claude_desktop) (L. Lavazza et al., 2023, 20 citations, Empirical Software Engineering, DOI: 10.1007/s10664-023-10396-7)
68. [Predictors of Software Metric Correlation: A Non-parametric Analysis](https://consensus.app/papers/details/88fdd7c88b225316815eb6c4fef9f8bc/?utm_source=claude_desktop) (Daniel Afriyie et al., 2021, 2 citations, IEEE QRS 2021, DOI: 10.1109/qrs54544.2021.00063)
69. [Contemporary Software Modernization: Strategies, Driving Forces, and Research Opportunities](https://consensus.app/papers/details/76af4d790e92531383f4362ca1a89f0e/?utm_source=claude_desktop) (W. K. Assunção et al., 2024, 17 citations, ACM Transactions on Software Engineering and Methodology, DOI: 10.1145/3708527)
70. [A Systematic Mapping Study on the Modernization of Legacy Systems to Microservice Architecture](https://consensus.app/papers/details/57a84dc676075264b0c49d450f6f8024/?utm_source=claude_desktop) (Lucas Fernando Fávero et al., 2025, 8 citations, Applied System Innovation, DOI: 10.3390/asi8040086)
71. [A Qualitative Study of Legacy Systems Modernisation for Citizen-Centric Digital Government](https://consensus.app/papers/details/814d50d4f35f5db1bcec788f0b52dfc1/?utm_source=claude_desktop) (Humairath Abu Bakar et al., 2022, 22 citations, Sustainability, DOI: 10.3390/su141710951)
72. [Legacy Core Modernization via Strangler-Fig with Micro Frontends: Risk-Reduced Migration Patterns: A Case Study with Defect/Incident Deltas](https://consensus.app/papers/details/10e731efcf215acfbb335717a3934af7/?utm_source=claude_desktop) (VijayKumar Pasunoori, 2026, 0 citations, International Journal of Computational and Experimental Science and Engineering, DOI: 10.22399/ijcesen.4965)
73. [Modernizing Legacy Healthcare Systems: A Framework For Seamless Clinical Pharmacy Transitions](https://consensus.app/papers/details/828aecbec1ce544997def0feccf6e387/?utm_source=claude_desktop) (Chandra Kiran Yelagam, 2025, 0 citations, Journal of International Crisis and Risk Communication Research, DOI: 10.63278/jicrcr.vi.3602)
74. [Do code clones matter?](https://consensus.app/papers/details/ee2445cef8d15e40b14dc23b54a17823/?utm_source=claude_desktop) (Elmar Jürgens et al., 2009, 492 citations, 2009 IEEE 31st International Conference on Software Engineering, DOI: 10.1109/icse.2009.5070547)
75. [Clones: what is that smell?](https://consensus.app/papers/details/ceece3a9c3c05438bab132cbb5cc7121/?utm_source=claude_desktop) (Foyzur Rahman et al., 2010, 203 citations, Empirical Software Engineering, DOI: 10.1007/s10664-011-9195-3)
76. [Is cloned code really stable?](https://consensus.app/papers/details/5f761a175e2956cc8b63f222f8f91ca2/?utm_source=claude_desktop) (Manishankar Mondal et al., 2017, 36 citations, Empirical Software Engineering, DOI: 10.1007/s10664-017-9528-y)
77. [Does cloned code increase maintenance effort?](https://consensus.app/papers/details/bd077bdf81d75af79bf141c119d185a6/?utm_source=claude_desktop) (Manishankar Mondal et al., 2017, 29 citations, 2017 IEEE 11th International Workshop on Software Clones (IWSC), DOI: 10.1109/iwsc.2017.7880507)
78. [On the association between code cloning and fault-proneness: An empirical investigation](https://consensus.app/papers/details/3576ee6465f457d08bad77bbfa14d259/?utm_source=claude_desktop) (Mahmoud O. Elish, 2017, 2 citations, 2017 Computing Conference, DOI: 10.1109/sai.2017.8252205)
79. [Bug Replication in Code Clones: An Empirical Study](https://consensus.app/papers/details/f0ac613cffa85d17a32838318bee2c85/?utm_source=claude_desktop) (Judith F. Islam et al., 2016, 45 citations, 2016 IEEE 23rd International Conference on Software Analysis, Evolution, and Reengineering (SANER), DOI: 10.1109/saner.2016.78)
80. [An empirical study on the maintenance of source code clones](https://consensus.app/papers/details/e78b89852a305a15998bf24b6bb1254f/?utm_source=claude_desktop) (Suresh Thummalapenta et al., 2010, 218 citations, Empirical Software Engineering, DOI: 10.1007/s10664-009-9108-x)
81. [An empirical study of the fault-proneness of clone mutation and clone migration](https://consensus.app/papers/details/828beeccf3de5b188d55172baf477ca0/?utm_source=claude_desktop) (Shuai Xie et al., 2013, 41 citations, 2013 10th Working Conference on Mining Software Repositories (MSR), DOI: 10.1109/msr.2013.6624022)
82. [The Effect of Comments on Program Comprehension: An Eye-tracking Study](https://consensus.app/papers/details/f57b5231ba9e55d986ec8adac319dbc0/?utm_source=claude_desktop) (Youssef Abdelsalam et al., 2026, 2 citations, Empirical Software Engineering, DOI: 10.1007/s10664-025-10721-2)
83. [Commenting source code: is it worth it for small programming tasks?](https://consensus.app/papers/details/767ac44b47a55a45a55eb85b0d6d866f/?utm_source=claude_desktop) (Sebastian Nielebock et al., 2018, 35 citations, Empirical Software Engineering, DOI: 10.1007/s10664-018-9664-z)
84. [The Role of Method Chains and Comments in Software Readability and Comprehension—An Experiment](https://consensus.app/papers/details/eb2cebffb6d254ab80cbabc154c8386b/?utm_source=claude_desktop) (J. Börstler et al., 2016, 59 citations, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2016.2527791)
85. [Replication of a Study about the Impact of Method Chaining and Comments on Readability and Comprehension](https://consensus.app/papers/details/1855efef6db958b39772ae3f3b93545a/?utm_source=claude_desktop) (I. Sampaio et al., 2024, 1 citations, 2024 4th International Conference on Code Quality (ICCQ), DOI: 10.1109/iccq60895.2024.10576941)
86. [On the Investigation of Empirical Contradictions - Aggregated Results of Local Studies on Readability and Comprehensibility of Source Code](https://consensus.app/papers/details/b61e5d596bc35538b608043f19d491de/?utm_source=claude_desktop) (T. V. Ribeiro et al., 2023, 8 citations, Empirical Software Engineering, DOI: 10.1007/s10664-023-10360-5)
87. [Do Comments follow Commenting Conventions? A Case Study in Java and Python](https://consensus.app/papers/details/5fc32d7b94345d42ad1dd59a2536afbc/?utm_source=claude_desktop) (Pooja Rani et al., 2021, 14 citations, 2021 IEEE 21st International Working Conference on Source Code Analysis and Manipulation (SCAM), DOI: 10.1109/scam52516.2021.00028)
88. [A Decade of Code Comment Quality Assessment: A Systematic Literature Review](https://consensus.app/papers/details/816880eac2c153849e8e4152de989386/?utm_source=claude_desktop) (Pooja Rani et al., 2022, 59 citations, ArXiv, DOI: 10.1016/j.jss.2022.111515)
89. [Dealing with identifiers and comments in source code comprehension and maintenance: results from an ethnographically-informed study with students and professionals](https://consensus.app/papers/details/53be42e03b5f5fecaffe299d56bb9c52/?utm_source=claude_desktop) (Felice Salviulo et al., 2014, 51 citations, Unknown Journal, DOI: 10.1145/2601248.2601251)
90. [Two Controlled Experiments Assessing the Usefulness of Design Pattern Documentation in Program Maintenance](https://consensus.app/papers/details/e88042f3d0ab51a7a57b185495a43787/?utm_source=claude_desktop) (L. Prechelt et al., 2002, 201 citations, IEEE Trans. Software Eng., DOI: 10.1109/tse.2002.1010061)
91. [Documenting Design-Pattern Instances: A Family of Experiments on Source-Code Comprehensibility](https://consensus.app/papers/details/9dd0fff5103b52d1a9b98e2adacef094/?utm_source=claude_desktop) (G. Scanniello et al., 2015, 35 citations, ACM Trans. Softw. Eng. Methodol., DOI: 10.1145/2699696)
92. [Understanding Code Understandability Improvements in Code Reviews](https://consensus.app/papers/details/c961d4af81a2598386b37a17926bf3da/?utm_source=claude_desktop) (Delano Oliveira et al., 2024, 7 citations, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2024.3453783)
93. [The structural complexity of software an experimental test](https://consensus.app/papers/details/1d08582346d8501f84e61ee88c3eeaab/?utm_source=claude_desktop) (D. Darcy et al., 2005, 159 citations, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2005.130)
94. [An Empirical Study of Cohesion and Coupling: Balancing Optimization and Disruption](https://consensus.app/papers/details/0bdf82bcbbab530999fd617fd348621d/?utm_source=claude_desktop) (M. Paixão et al., 2018, 34 citations, IEEE Transactions on Evolutionary Computation, DOI: 10.1109/tevc.2017.2691281)
95. [Using Cohesion and Coupling for Software Remodularization](https://consensus.app/papers/details/718e8d4644f553b7a036c4133cddce4c/?utm_source=claude_desktop) (Ivan Candela et al., 2016, 92 citations, ACM Transactions on Software Engineering and Methodology (TOSEM), DOI: 10.1145/2928268)
96. [Assuring good style for object-oriented programs](https://consensus.app/papers/details/4642c3f2025e52f493f85252f453ead2/?utm_source=claude_desktop) (K. Lieberherr et al., 1989, 311 citations, IEEE Software, DOI: 10.1109/52.35588)
97. [Object-oriented programming: an objective sense of style](https://consensus.app/papers/details/3bf6704147455a009f2d30aa244f8f51/?utm_source=claude_desktop) (K. Lieberherr et al., 1988, 199 citations, Unknown Journal, DOI: 10.1145/62083.62113)
98. [Imposing The Law of Demeter and Its Variations](https://consensus.app/papers/details/fa67cd26a9965ed8987f3b3aa27edf5f/?utm_source=claude_desktop) (N. Minsky, 1996, 14 citations, Unknown Journal)
99. [Dynamic coupling measurement for object-oriented software](https://consensus.app/papers/details/760d99ef62905ab6b6b62d8675afc254/?utm_source=claude_desktop) (E. Arisholm et al., 2004, 404 citations, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2004.41)
100. [Predicting maintainability with object-oriented metrics -an empirical comparison](https://consensus.app/papers/details/c38c7e57f2fc5fd296fe4b336bced758/?utm_source=claude_desktop) (Melis Dagpinar et al., 2003, 157 citations, 10th Working Conference on Reverse Engineering, 2003. WCRE 2003. Proceedings., DOI: 10.1109/wcre.2003.1287246)
101. [A Unified Framework for Cohesion Measurement in Object-Oriented Systems](https://consensus.app/papers/details/f961f1e07d0f540dae11776dcef711bc/?utm_source=claude_desktop) (L. Briand et al., 1997, 684 citations, Empirical Software Engineering, DOI: 10.1023/a:1009783721306)
102. [Object-oriented class maintainability prediction using internal quality attributes](https://consensus.app/papers/details/bb656e2a113b5fb9bee662b94d2d1976/?utm_source=claude_desktop) (J. Dallal, 2013, 110 citations, Inf. Softw. Technol., DOI: 10.1016/j.infsof.2013.07.005)
103. [On the correlation between size and metric validity](https://consensus.app/papers/details/d8d6983538605af79db8857d82d759af/?utm_source=claude_desktop) (J. Gil et al., 2017, 68 citations, Empirical Software Engineering, DOI: 10.1007/s10664-017-9513-5)
104. [Effects of Variable Names on Comprehension: An Empirical Study](https://consensus.app/papers/details/25ac9c4a967b5341bc3d9364e2bd3199/?utm_source=claude_desktop) (Eran Avidan et al., 2017, 76 citations, 2017 IEEE/ACM 25th International Conference on Program Comprehension (ICPC), DOI: 10.1109/icpc.2017.27)
105. [Automatically Assessing Code Understandability](https://consensus.app/papers/details/863406be366e5c64a6b4495d128a2e06/?utm_source=claude_desktop) (Simone Scalabrino et al., 2019, 98 citations, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2019.2901468)
106. [A comprehensive model for code readability](https://consensus.app/papers/details/c564f4592c4755b9af77cdc9d660b285/?utm_source=claude_desktop) (Simone Scalabrino et al., 2018, 127 citations, Journal of Software: Evolution and Process, DOI: 10.1002/smr.1958)
107. [Personalized Code Readability Assessment: Are We There Yet?](https://consensus.app/papers/details/74fb2ab32a2e5c6ea0f4f812b559f5ee/?utm_source=claude_desktop) (Antonio Vitale et al., 2025, 5 citations, 2025 IEEE/ACM 33rd International Conference on Program Comprehension (ICPC), DOI: 10.1109/icpc66645.2025.00019)
108. [How do Developers Improve Code Readability? An Empirical Study of Pull Requests](https://consensus.app/papers/details/28ffb0f100c5551d92758d0a4eea0a31/?utm_source=claude_desktop) (C. Dantas et al., 2023, 9 citations, 2023 IEEE International Conference on Software Maintenance and Evolution (ICSME), DOI: 10.1109/icsme58846.2023.00022)
109. [A Model to Detect Readability Improvements in Incremental Changes](https://consensus.app/papers/details/94916f7a06cd50cbbc7cc1bb94dc684e/?utm_source=claude_desktop) (Devjeet Roy et al., 2020, 10 citations, 2020 IEEE/ACM 28th International Conference on Program Comprehension (ICPC), DOI: 10.1145/3387904.3389255)
110. [How programmers read regular code: a controlled experiment using eye tracking](https://consensus.app/papers/details/c23b745397e95d9c85210c2e219492cb/?utm_source=claude_desktop) (Ahmad Jbara et al., 2015, 83 citations, Empirical Software Engineering, DOI: 10.1007/s10664-016-9477-x)
111. [Measuring Program Comprehension: A Large-Scale Field Study with Professionals](https://consensus.app/papers/details/2c25e0b2725c5270bd8a7b4254902fe7/?utm_source=claude_desktop) (Xin Xia et al., 2018, 352 citations, IEEE Transactions on Software Engineering, DOI: 10.1145/3180155.3182538)
