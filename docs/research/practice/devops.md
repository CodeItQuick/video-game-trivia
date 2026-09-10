# Devops — Practice Evidence

- **Area:** `devops`
- **Banks:** `domain/src/devops_questions/{rookie,sre,platform,staff}.ts`
- **Maturity:** L3
- **Passes:** 6
- **Last researched:** 2026-09-10

## Claims ledger

| ID | Claim | Grade | Boundary | Sources | Questions |
|---|---|---|---|---|---|
| devops-01 | Continuous delivery practices reduce change failure rates and improve IT performance | strong | Holds at the level of delivery outcomes and not uniformly. Klotins finds the benefits of CI/CD overstated in the literature "without considering the contextual and domain complexities rendering some benefits infeasible" [47], and the obstacle is usually the customer contract rather than the pipeline. Leppanen interviewed 15 companies and **none** ran a fully automatic deployment pipeline; several chose not to, on domain restrictions and customer desires [48]. Laukkanen shows that what is achievable differs between a startup and a large mature company holding a comparable product [49]. Huang reports that both the direction and the magnitude of a measured CI effect shift with the composition of the project sample [51]. Bounded further at the build level by devops-22 | [1], [17], [20], [21], [47], [48], [49], [51] | — |
| devops-02 | Mature CI/CD implementation increases deployment frequency, reduces lead time, and improves system stability through a lower change failure rate | moderate | The direction is corroborated by industrial measurement [20], [21], [22] and by continuous-deployment studies at scale [18], [19]; the specific four-metric DORA formulation still rests on a 0-citation source [2] | [2], [18], [19], [20], [21], [22] | `sre.ts#3:key` |
| devops-03 | Higher DevOps maturity is associated with faster and safer software delivery, with effects moderated by culture, leadership, regulation level, legacy burden, and team scale | contested | The moderators are well-corroborated [25], [26]. What is contested is maturity itself as a lever: Marnewick and Langerman [24] question whether DevOps maturity models improve organisational performance at all | [3], [24], [25], [26] | — |
| devops-04 | Higher technical debt density is associated with degraded deployment frequency, longer lead time for changes, and higher change failure rate | contested | Holds when debt is measured as code quality over files and codebases [30], [31]. Does not hold when measured as normalised SonarQube density against component-level Jira lead time: three studies found little, no, or negative association [27], [28], [29] | [4], [27], [28], [29], [30], [31] | — |
| devops-05 | Trunk-based development favors fast-paced projects with experienced, smaller teams, while branch-based development suits larger, less experienced teams better | unsupported | The team-size and experience moderation was not reached by any query in either pass. The sole source [5] remains uncorroborated — this is a coverage gap, not a negative finding | [5] | — |
| devops-06 | Developing on mainline (via feature toggles, or branch by abstraction for larger changes) is more suited to continuous delivery than branch-by-feature workflows | moderate | The corroborating evidence is about branch isolation rather than mainline specifically — see devops-20. What is supported is that long-lived isolation is costly; that mainline is the best answer to it is argued from literature [6], not measured | [6], [37], [38], [39] | `staff.ts#5:key` |
| devops-07 | Large tech companies use trunk-based development with feature toggles to avoid branch-merging challenges, though the literature lacks empirical evidence for the benefits and limitations of feature toggles | retired | Superseded. The "lacks evidence" half was true of the 2020 journal version [7] but the same authors' preprint [32] reports the measured effect, and the toggle literature has since accumulated. Replaced by devops-17 and devops-18 | [7], [32] | — |
| devops-08 | DevOps adoption improves software delivery speed and software/code quality through more frequent releases | strong | The product half holds and the source-code half does not. Rubert followed one company for 12 months: delivered product quality improved on defects reported by customers, demands delivered a month, and user satisfaction, while the number of bugs, security vulnerabilities, code smells, duplicated code and complexity did not [50]. So "improves quality" is supported for what the customer receives and unsupported for what the repository contains. Riungu-Kalliosaari also records that DevOps "might not be suitable for all industries", with dissimilar development and production environments as the technical barrier [53] | [8], [43], [44], [22], [50], [52], [53] | — |
| devops-09 | The most commonly reported benefits of DevOps adoption in implementation case studies are faster time-to-market and improved synergy/automation, while reduction in failed changes and security issues are less commonly reported | moderate | A claim about what the literature reports, resting on one systematic review [9]; no contradicting synthesis returned | [9] | — |
| devops-10 | Successful DevOps adoption is hindered by organizational culture, technical infrastructure gaps, skill gaps, regulatory compliance requirements, and resource constraints | strong | Consistent across a decade and five countries, and it is `strong` by convergence rather than on any one study: 11 impediments in one company [55], five inhibiting factors in South African organisations [56], ten critical challenges [25], a six-month diary study in a UK SME [26], and the same five categories again [10]. The boundary is what it does not say. This is a list of what practitioners report blocking them, not a measurement of which barrier costs most, and no study consulted ranks them by measured effect on delivery | [10], [25], [26], [55], [56] | `platform.ts#3:key` |
| devops-11 | DevOps adoption success factors span technical, organizational, and social/cultural dimensions, with nearly 100 distinct critical success factors identified across the literature | strong | The number is a property of the literature and not of practice. Nearly a hundred distinct critical success factors are identified [11] because dozens of studies each name their own. Luz reaches the opposite conclusion from the same ground: collaboration is the core concern, "contrasting with an existing wisdom that automation and tooling can be enough to achieve DevOps" [54]. A question keyed here must ask what the literature reports and never which factor a team should act on. devops-12 is the claim about what actually converges | [11], [54] | `platform.ts#3:distractor` |
| devops-12 | Team collaboration and communication is the DevOps capability most consistently reinforced as crucial across the literature | strong | Converges from three directions: as the top capability [12], as the top critical challenge when absent [25], and as the first CSF grouping [11] | [11], [12], [25] | `platform.ts#3:distractor` |
| devops-13 | Psychological safety in agile software teams arises from openness, a no-blame culture, collective decision-making, and leadership ownership — not from team autonomy, technical safety-net practices, or slack time | retired | Moved to the agile ledger as `agile-66` on 2026-09-10 by QUIZ-232. Agile grades transformation, culture and team autonomy at L4 across roughly eight claims and DevOps graded the same ground across five, so under `docs/adr/0003-one-bank-owns-a-subject.md` the subject belongs to agile. The ID stays and is never reused | — | — |
| devops-14 | In software teams, autonomy increases psychological safety, and psychological safety has a positive effect on both team reflexivity and team performance | retired | Moved to the agile ledger as `agile-67` on 2026-09-10 by QUIZ-232. Agile grades transformation, culture and team autonomy at L4 across roughly eight claims and DevOps graded the same ground across five, so under `docs/adr/0003-one-bank-owns-a-subject.md` the subject belongs to agile. The ID stays and is never reused | — | — |
| devops-15 | Team norm clarity predicts software developers' self-assessed team performance and job satisfaction more strongly than psychological safety does | retired | Moved to the agile ledger as `agile-68` on 2026-09-10 by QUIZ-232. Agile grades transformation, culture and team autonomy at L4 across roughly eight claims and DevOps graded the same ground across five, so under `docs/adr/0003-one-bank-owns-a-subject.md` the subject belongs to agile. The ID stays and is never reused | — | — |
| devops-16 | Psychological safety in agile teams promotes software quality by making developers more willing to admit mistakes and take initiative on quality issues | retired | Moved to the agile ledger as `agile-69` on 2026-09-10 by QUIZ-232. Agile grades transformation, culture and team autonomy at L4 across roughly eight claims and DevOps graded the same ground across five, so under `docs/adr/0003-one-bank-owns-a-subject.md` the subject belongs to agile. The ID stays and is never reused | — | — |
| devops-17 | Adopting feature toggles reduces average merge effort but increases the average total time needed to fix defects | moderate | Measured across 949 open-source projects in 6 languages [32]. The benefit and the cost are both real and land on different metrics — this is the finding devops-07 said did not exist | [32], [7] | `sre.ts#6:key` |
| devops-18 | Feature toggles accumulate as technical debt: removal lags addition, and a small fraction become permanent | moderate | Consistent across Chrome [33], Python projects where 75% are removed within 49 weeks but not all [34], and Kubernetes/GitLab where removal lags additions by 35% and 13% [35]. Toggle usage patterns also measurably raise code complexity [36] | [33], [34], [35], [36] | `sre.ts#6:distractor` |
| devops-19 | Psychological safety predicts team learning behaviour and team performance, with learning behaviour mediating the effect | retired | Moved to the agile ledger as `agile-70` on 2026-09-10 by QUIZ-232. Agile grades transformation, culture and team autonomy at L4 across roughly eight claims and DevOps graded the same ground across five, so under `docs/adr/0003-one-bank-owns-a-subject.md` the subject belongs to agile. The ID stays and is never reused | — | — |
| devops-20 | Merge conflicts are frequent, the code involved is substantially more defect-prone, and branch isolation time is the factor practitioners most associate with conflicts | strong | Roughly 1 in 5 merges conflict, and conflicted code is twice as likely to carry a bug — 26x when manual resolution is needed [37]; 10–20% conflict rate across 2,731 projects [38]; practitioners name isolation duration and communication as the leading factors [39] | [37], [38], [39] | `staff.ts#5:distractor` |
| devops-21 | Formal change-approval boards reduce change failure rate relative to peer review and automated gating | unsupported | A query aimed directly at this returned requirements-change-management and CAB-automation work, not a test of the claim. One low-citation industry paper reports governance automation and velocity as complementary rather than opposed [45], which is adjacent but not the comparison. The literature consulted was silent — this says nothing about whether the claim is true | [45] | — |
| devops-22 | Reducing continuous-integration build duration and reducing build breakage can trade off against each other | moderate | Across 924,616 builds in 588 projects, nearly a third showed one measure sacrificed for the other; actions taken to fix breakages increase duration without guaranteeing passing builds [23]. Bounds the "speed and stability rise together" story in devops-01 at the build level, where the trade-off is real. CI practices can also introduce constraints that hurt cycle time [46]. **The bank boundary, added 2026-09-10.** `software_testing` grades what a failing build means across `software_testing-91` to `-96`, and this ledger grades the build as a delivery mechanism. `docs/adr/0003-one-bank-owns-a-subject.md` records that its tie-break returns a tie here, so the seam is drawn by hand: a question about build duration, breakage rate or pipeline cost is DevOps, and a question about what a red test inside the build tells you is software testing | [23], [46] | `sre.ts#7:key` |
| devops-23 | Infrastructure as code eliminates configuration drift | folklore | — | — | — |
| devops-24 | Deploying more often makes a team more productive | folklore | — | — | — |
| devops-25 | Adopting the tooling is what makes a team DevOps | folklore | — | — | — |
| devops-26 | Infrastructure code is safe from the defects application code has, because it is declarative | folklore | — | — | — |
| devops-27 | Deployment frequency does not by itself affect developer productivity or software quality; what improves is release and deployment automation, which in turn reduces developer workload | moderate | Seven years of Facebook Android metrics as the release cadence went from every eight weeks to every week [19], alongside the Facebook and OANDA study [18]. The mechanism the authors propose is that raising the frequency forces the automation, so the automation is the cause and the frequency is the forcing function. A question keyed here must not promise that deploying more often is itself the benefit | [19], [18] | — |
| devops-28 | Infrastructure code files are large, churn frequently, and are coupled most tightly to the test files of the same project | moderate | Version-control analysis of 265 OpenStack projects [58]. The coupling to tests is the part practitioners least expect: changing the test framework often forces an infrastructure change in the same commit. Bounded to Puppet and Chef in one large open-source ecosystem | [58] | — |
| devops-29 | Practitioners leave infrastructure provider dependencies far out of date: technical lag rose steadily to a monthly average of about nine months by 2025, and only 1.86% of Terraform commits update a provider | moderate | 23,404 Terraform commits across 194 open-source projects [59]. Bounded to the AWS provider and to open source, where nobody is paying for the upgrade. The review effort is the stated reason: a provider update touches a median of seven files across several directories | [59] | — |
| devops-30 | Using delivery metrics as key performance indicators produces metric gaming and ranking pressure alongside the measured improvement | moderate | Mixed-methods case study in a large financial organisation: a leadership interview, quantitative analysis of 1,074 projects and a survey of 17 developers [61]. The metric improvements were real and so were the unintended behaviours, so this bounds devops-02 rather than contradicting it. The multidimensional argument is older [62] | [61], [62] | — |
| devops-31 | Security smells are prevalent in infrastructure code and long-lived: 21,201 occurrences across 15,232 scripts, including 1,326 hard-coded passwords, with a hard-coded secret persisting as long as 98 months and a median of 20 months | strong | Qualitative analysis of 1,726 scripts to derive the seven smells, then a static analyser over 15,232 scripts from 293 repositories [64]. 148 of 212 reported occurrences were accepted for fixing by the development teams, so this is not a tool artefact. Replicated on two further languages by devops-32 | [64] | — |
| devops-32 | The same security smells appear at comparable rates across infrastructure languages: 46,600 occurrences in 50,323 Ansible and Chef scripts, including 7,849 hard-coded passwords | strong | A replication of devops-31 on two different languages, plus two smells the original did not have: a missing default in a case statement, and no integrity check [65]. Agreement on 65 of 94 bug reports. The consistency across Puppet, Ansible and Chef is what makes the pair strong rather than either alone | [65], [64] | — |
| devops-33 | Most infrastructure files carry a smell, and smelly ones change and break more: 74% of files are smelly, 52% of those carry two or more, and smelly files are modified 3.8 times more often, carry 3.1 times more churn, and are 3.3 times more defect-prone | moderate | 82 Puppet projects, 12 smell types across implementation and design [66]. Association and not causation: a file that is central enough to be edited constantly is also a file where smells accumulate, and the study does not separate the two | [66] | — |
| devops-34 | Design-level configuration smells co-occur with each other about 9% more than implementation-level ones, and design smell density falls as a configuration system grows while implementation smell density does not track size at all | moderate | 4,621 Puppet repositories and 8.9 million lines [67]. The size relationship is the counter-intuitive half: bigger configuration systems are not proportionally worse designed. Bounded to Puppet and to one catalogue of 13 implementation and 11 design smells | [67] | — |
| devops-35 | Developers disagree about whether an infrastructure smell is present far more than they disagree about smells in ordinary code: 46.3% of infrastructure smell incidences drew a dissenting vote among three inspectors, against 1.6% for traditional source code | moderate | Re-analysis of the oracle dataset behind a state-of-the-art detector [68]. Admins-by-default, empty passwords and hard-coded secrets are the categories raters read most differently. The consequence is methodological: majority voting does not represent the range of interpretation, so a detector benchmarked against it inherits the ambiguity | [68] | — |
| devops-36 | Detecting an infrastructure security smell accurately needs control and data flow rather than syntax: over 55% of security smells involve data-flow indirection and over 32% require a whole-project analysis to find at all | moderate | Measured across more than 15,000 Ansible scripts, against an oracle of 243 real security smells [69]. This bounds every tool result above it, including devops-31 and devops-32, whose detectors are syntactic and therefore report a floor | [69] | — |
| devops-37 | Variable smells in infrastructure code are introduced faster than they are fixed: 31,334 instances across 4,260 of 21,931 Ansible roles, trending upward over time, with code changes more often introducing new smells than fixing existing ones | moderate | Program-dependence-graph analysis of six smells specific to Ansible variable precedence and lazy template evaluation [70]. Bounded to one language whose variable semantics are unusually intricate, which is also why the smells exist | [70] | — |
| devops-38 | Infrastructure code is not immune to ordinary programming faults: 360 catalogued bugs across Ansible, Puppet and Chef, many reproducible only under particular system state such as an operating-system version | moderate | The first in-depth study of bug characteristics in these ecosystems, covering how the bugs manifest, their root causes, their reproduction requirements and their fixes [71]. The reproduction requirement is the practically important half: a declarative specification does not make a fault deterministic | [71] | — |
| devops-39 | Missing version pinning is the single largest source of container definition quality issues at 28.6%, and about a third of Dockerfiles in a representative sample could not be built at all | strong | Over 70,000 Dockerfiles, with the 34% build failure measured on a representative sample of 560 projects [72]. Corroborated at far greater scale by devops-40 and across 9.4 million Dockerfiles by the World of Code replication | [72] | — |
| devops-40 | A container definition that builds is usually still not reproducible: of 2,000 sampled repositories only 56% produced a buildable image, and just 2.7% of those were bitwise reproducible; after fixing infrastructure configuration 78.7% of buildable Dockerfiles remained non-reproducible | moderate | A measurement pipeline over a stratified sample of GitHub repositories [73]. The dominant causes are developer-controlled rather than environmental: uncleaned caches, logs, documentation and floating versions, not timestamps and metadata. This is the measured version of the folklore in devops-26 and the top rung of this category | [73] | — |
| devops-41 | Container smells cost image size measurably: repairing 16,145 smells across 11,313 Dockerfiles removed 48.06 MB on average, about 4.6% of an image, and up to 89% of image size in specific cases | moderate | The most impactful smells relate to package managers, are common, and are relatively easy to fix [74]. 26 of 34 pull requests offering the fix were merged, contributing a 3.46 GB saving, so the effect is real and accepted by maintainers | [74] | — |
| devops-42 | Developers accept container fixes aimed at image size and build time far more readily than fixes aimed at other quality attributes, and resist some common ones outright | moderate | Survivability analysis of smells across 53,456 unique Dockerfiles, with a manually validated sample of smell-removing commits, followed by pull requests monitored for seven months [75]. Missing version pinning for operating-system packages is the named exception developers decline, which sits directly against devops-39 | [75] | — |
| devops-43 | Experts prioritise a small fraction of the catalogued container smells over the rest, and name additional bad practices that no existing catalogue holds | moderate | 94 responses covering 17 smells representative of 24, from developers whose Dockerfile change history was mined first [76]. The output is a ranked catalogue with 26 further smells. It bounds every prevalence study above: a smell count treats all smells as equal and practitioners do not | [76] | — |
| devops-44 | The container ecosystem is improving on the measures practitioners were told to watch and worsening on one they were not: image sizes and smell counts trend downward across 3.36 million images, while the use of obsolete operating-system base images trends upward | moderate | Data from Docker Hub, GitHub and Bitbucket covering 3,364,529 images and 378,615 repositories [77]. Also finds problematic use of the latest tag, including version lagging. The divergence is the finding: a linted measure improves and an unlinted security measure degrades underneath it | [77] | — |
| devops-45 | Misconfiguration is a dominant cause of system failure, and a large majority of it is mistakes in parameter values: 70.0% to 85.5% across 546 real cases, with 21.7% to 57.3% of misconfigurations involving configuration external to the system being examined | strong | 309 cases from a commercial storage system deployed at thousands of customers plus 237 from CentOS, MySQL, Apache and OpenLDAP [78]. The external-configuration figure is the one practitioners underestimate: over half of misconfigurations in some systems are not in the system at all. 38.1% to 53.7% of parameter mistakes violate a format or rule and could be caught automatically | [78] | — |
| devops-46 | Orchestration manifests carry security misconfigurations at scale: 1,051 found across 2,039 open-source Kubernetes manifests in 11 categories, including absent resource limits and absent security contexts | strong | 92 open-source repositories, with a static analyser built for the study [79]. Practitioners agreed to fix 60% of the ten misconfigurations reported to them, which is the corroboration that these are real rather than stylistic | [79] | — |
| devops-47 | Orchestration configuration defects include categories no previously studied system exhibited, and the available static analysis tools miss more than half of them: 719 defects in 15 categories across 2,260 scripts, 7 categories new, and 8 publicly available tools detect only 8 of the 15 | moderate | Qualitative analysis over open-source repositories, with a purpose-built linter finding 26 previously unknown defects of which 19 were fixed by practitioners [80]. Precision and recall are highest for defects about data fields, which is where the tooling is strongest and the risk is lowest | [80] | — |
| devops-48 | Encryption at rest is the most neglected infrastructure security policy across the three major cloud providers, while access policy is the most widely adopted, and repository popularity correlates positively with adopting these policies at all | moderate | 812 open-source projects scanned with two static analysers, covering AWS, Azure and Google Cloud [63]. AWS and Azure behave similarly on which policies are attended and which are neglected. The popularity correlation is association, not a mechanism: a widely starred project is also a widely reviewed one | [63] | — |

## Research log

| Pass | Date | Level reached | Queries | Added |
|---|---|---|---|---|
| 1 | 2026-08-09 | L1 | 5 | 16 claims, ungraded |
| 2 | 2026-08-23 | L2 | 6 | 16 claims graded, 6 claims added, 30 sources added |
| 3 | 2026-09-10 | L2 | 6 | Probe, no rung advanced. No claims. QUIZ-228 probed two candidate categories for supply before E20 committed its vocabulary |
| 4 | 2026-09-10 | L3 | 2 | QUIZ-233. Bounded devops-01, -08, -10 and -11, the four keyable claims still showing no boundary, and drew the CI seam against software_testing on devops-22. 11 sources added |
| 5 | 2026-09-10 | L3 | 2 | QUIZ-234. Folklore harvest. 4 folklore claims, the first this ledger has ever held, plus 4 keyable claims the same queries produced. 6 sources added |
| 6 | 2026-09-10 | L3 | 4 | QUIZ-236. Evidence for Environments & Reproducibility. 18 claims, 18 keyable, 17 sources added. The category goes from 0 keyable claims to 18 |

### Queries already run

Verbatim, so a later pass can target what these did not reach.

- `software delivery performance deployment frequency lead time change failure rate`
- `continuous delivery practices organizational performance empirical study`
- `trunk based development branching strategy delivery performance`
- `DevOps adoption outcomes systematic literature review`
- `psychological safety organizational culture software team performance`
- `deployment frequency and stability improve together rather than trading off`
- `DevOps maturity moderated by organizational culture legacy systems regulation`
- `technical debt reduces deployment frequency increases lead time for changes`
- `feature toggles branch by abstraction merge conflicts defects empirical evidence`
- `team norm clarity predicts software developer job satisfaction more than psychological safety`
- `formal change approval board effect on change failure rate software delivery`

Pass 3, the QUIZ-228 probe:

- `canary release blue-green deployment strategy failure rate empirical study`
- `continuous deployment rollback production failures release engineering`
- `change approval governance software release risk empirical`
- `infrastructure as code defects smells Puppet Chef Ansible empirical study`
- `Dockerfile smells container image quality empirical analysis repositories`
- `software configuration errors production outages misconfiguration empirical study`

Pass 4, QUIZ-233 taking the ledger to L3:

- `continuous delivery benefits not realized context moderators limitations empirical`
- `DevOps adoption barriers regulated legacy organizations case study limits`

Pass 5, the QUIZ-234 folklore harvest:

- `infrastructure as code does not eliminate configuration drift empirical evidence`
- `deployment frequency as productivity measure criticism developer productivity metrics`

Pass 6, QUIZ-236 on Environments & Reproducibility. The first three ran in the QUIZ-228
probe and are repeated here because this pass entered their claims:

- `infrastructure as code defects smells Puppet Chef Ansible empirical study`
- `Dockerfile smells container image quality empirical analysis repositories`
- `software configuration errors production outages misconfiguration empirical study`
- `reproducible builds container image reproducibility empirical study software environments`

## Open gaps

### The QUIZ-228 probe, 2026-09-10

E20 draws five categories for this bank and two of them opened at zero keyable
claims. Five categories is a one-way door, so this pass measured whether either
line can reach a gate of sixteen before the vocabulary was committed. **Both
clear it. The vocabulary stands.** No claim was entered; QUIZ-235 and QUIZ-236
enter them.

**Environments & Reproducibility clears the gate easily, and it is the richest
unqueried ground in this area.** Three queries returned a large, well-cited,
genuinely measured literature in top venues:

- **Infrastructure-as-code smells.** Rahman's seven sins at ICSE 2019 (222
  citations) reports 21,201 smell occurrences over 15,232 scripts, including
  1,326 hard-coded passwords, with a median lifetime of 20 months. Sharma's
  MSR 2016 catalogue (182 citations) covers 4,621 Puppet repositories and 8.9
  million lines. Bessghaier at SANER 2024 reports that 74% of IaC files are
  smelly and that smelly files are 3.3 times more defect-prone.
- **Container image quality.** Cito at MSR 2017 (141 citations) finds 28.6% of
  quality issues come from missing version pinning, and that 34% of a
  representative sample of Dockerfiles could not be built at all. Durieux at
  ICSE 2024 measures Docker smells at 48.06 MB of added image size on average.
- **Misconfiguration.** Yin at SOSP 2011 (294 citations) characterises 546 real
  misconfigurations and reports that 21.7% to 57.3% involve configuration
  external to the system examined. Rahman's Kubernetes manifest study at TOSEM
  2023 (112 citations) finds 1,051 security misconfigurations in 2,039
  manifests.

Sixteen keyable claims is a floor here rather than a target. Thirty is
plausible.

**Release & Change Control clears the gate, and not where the category name
suggests.** The canary and blue-green literature is thin and mostly assertion:
of twenty results, the majority sit in low-citation venues publishing
practitioner frameworks rather than measurement, and **those must not be graded
as evidence.** The measured exceptions are Schermann's multi-method study of
continuous experimentation at IST 2018 (65 citations, 31 interviews and 187
survey responses), Rudrabhatla's zero-downtime comparison (20 citations) and
Chen's continuous delivery experience report at IEEE Software 2015 (296
citations).

**The line's real evidence base is change risk and release gating**, and it is
strong: Kamei's just-in-time quality assurance at TSE 2013 (708 citations),
Mockus on predicting the risk of software changes (439), McIntosh on review
coverage and post-release defects (364), Shihab's industrial study of risky
changes (161), and Mockus's code-freeze work at TOSEM 2025, which reports Meta
landing 42% more changes with 52% fewer outages by gating on risk rather than on
the calendar.

So the line is kept and its centre of gravity moves. QUIZ-235 aims at change
risk, gating and freeze policy first, and at deployment topology second.

**One caution for QUIZ-235 and QUIZ-236.** Both subjects attract a large volume
of low-quality publication. A source with no citations in a journal that
publishes frameworks rather than measurements is not evidence, whatever its
abstract claims. `devops-21` is already graded `unsupported` on exactly this
ground.

**Ready to key questions at L4:** devops-01, devops-08, devops-10, devops-11, devops-12, devops-19,
devops-20. These are the `strong` claims and the only ones that may carry a keyed answer without
further work.

**Grade first at L3** (bounding pass): devops-01 and devops-02 need their boundary found, because
devops-22 shows the speed/stability story does not hold uniformly — at the CI-build level the two
measures demonstrably trade off in about a third of projects, while at the delivery level they rise
together. Where the boundary sits between those two levels is exactly what an L3 pass should
establish, and it is the single most useful thing left to learn in this area.

**The two contested claims are the most valuable question material in the ledger**, because each is a
place where a confident practitioner is likely to be wrong in a specific direction:

- **devops-04** — practitioners assert technical debt slows delivery as though it were measured.
  It is measured, and it mostly does not replicate at component level [27], [28], [29]. The
  code-quality framing [30] survives; the SonarQube-density-versus-lead-time framing does not.
  Neither half may key an answer while the claim is `contested`.
- **devops-13 / devops-14** — these two claims disagree with each other about autonomy, and both
  are in the ledger. An L3 pass should find the boundary rather than picking a winner; the
  candidate explanation is that Alami [13] measures autonomy as a team-level practice while Buvik
  [14] measures it as a work-design characteristic, but nothing returned confirms that.

**Retired this pass:** devops-07. Its "the literature lacks evidence" clause was accurate for the
2020 journal article but the same authors' preprint [32] carries the result, and four further toggle
studies have landed since. Replaced by devops-17 and devops-18. The ID stays in place and is never
reused.

**Newly recorded as `unsupported`:** devops-21. The canonical Accelerate-era claim about change
approval boards was targeted directly this pass and the literature did not answer it either way.
This is a coverage gap and must not be graded `folklore` on the strength of one query — but it is
also the claim `staff.ts` would most naturally lean on if a question about change governance is ever
authored, so it needs a differently-phrased query before that happens.

**No claim in this ledger is graded `folklore` yet.** That is a real weakness for question authoring:
the grading rubric asks that at least one distractor per authored question be a graded `folklore`
claim, and this area currently offers none. An L3 pass should deliberately search for the
widely-asserted devops beliefs that fail to survive contact with the literature — candidates worth
targeting are "adopting Kubernetes improves delivery performance", "microservices improve delivery
speed", and "more monitoring reduces incident duration". None of these are claims anyone has entered
here yet, and all three are things `sre.ts` and `platform.ts` candidates plausibly believe.

Still not reached, carried forward from pass 1:

- **SRE-specific practice** — error budgets, blameless postmortems, on-call practice and SLO-setting
  still have no query behind them. `platform.ts` now asks about error-budget policy and about what a
  retrospective should produce, so this gap has grown more urgent since the bank was revised.
- **Platform engineering / internal developer platforms** — still unqueried as a named practice.
  `staff.ts` asks directly about the platform-team value proposition.
- **DevSecOps / security integration** — surfaced as a theme repeatedly across both passes, never as
  a claim with a measured outcome.
- **Does reflexivity mediate the psychological-safety to performance link?** — devops-19 now records
  that *learning behaviour* mediates it in Edmondson's original work [40]. Whether team reflexivity
  plays the same mediating role in software teams is still not established; Buvik [14] reports the
  two effects separately without testing mediation.
- **rookie.ts is in scope as of 2026-09-10 and is entirely unqueried.** QUIZ-231 added it to
  the `Banks:` line above. It was excluded when the bank held ten entry-tier questions; at 400 it
  holds a hundred, a quarter of the bank that could never key a claim or show a player a source.
  `agile` made the same move for `team_member.ts`, on the reason that every candidate starts at the
  entry tier and most never leave it. Every claim this ledger holds was chosen for a senior rung, so
  the entry-rung half of each category is the gap QUIZ-235 and QUIZ-236 must not overlook.

**Note on the bank:** `domain/src/devops_questions/` was revised on 2026-08-23 by
`sharpening-quiz-questions`, which converted 34 of 40 stems from definitional recall to scenarios.
Question indices are unchanged and no `Questions` rows exist yet, so nothing in this ledger is
invalidated. But several revised questions now assert practice claims rather than defining terms —
`platform.ts#2` on error-budget policy and `staff.ts#7` on platform-team value are the clearest —
so the L4 mapping pass should read those two against this ledger with particular care.

**Validator note, corrected 2026-09-10.** An earlier pass recorded that `countQuestions` in
`validate-ledger.mjs` hard-excludes `rookie.ts`. It does not. `countQuestions` at
`validate-ledger.mjs:216` reads the `Banks:` line above and excludes nothing, so adding `rookie.ts`
to that line is the whole of what QUIZ-231 needed. The note was wrong when written or has been
overtaken; either way it is the same defect QUIZ-224 records in the code quality ledger, and a
ledger that asserts something false about its own tooling is worse than one that says nothing.

## Sources

1. [The Role of Continuous Delivery in IT and Organizational Performance](https://consensus.app/papers/details/af1c68bc52ca57bc8f614ce818894e36/?utm_source=claude_desktop) (Nicole Forsgren et al., 2015, 25 citations, Unknown Journal)
2. [Redefining Speed and Stability: A Meta Analysis of CI/CD Performance through DORA Metrics](https://consensus.app/papers/details/85b4f1c5b7a252599872cdfc13f78f24/?utm_source=claude_desktop) (Sugianto Universitas Jayabaya, 2025, 0 citations, Digitus : Journal of Computer Science Applications)
3. [EXPLORING THE IMPACT OF DEVOPS MATURITY ON PROJECT SUCCESS: A SYSTEMATIC LITERATURE REVIEW](https://consensus.app/papers/details/b2b6cc7934a0519b95930d0f7dec0606/?utm_source=claude_desktop) (T. Madhushan, 2025, 0 citations, Third Desk Research Conference)
4. [Technical Debt Quantification and Its Impact on Software Delivery Performance: A Cost-Benefit Analysis Framework for Enterprise Systems](https://consensus.app/papers/details/f1b16c4e0a6455218ee007402b0286d9/?utm_source=claude_desktop) (Alexey Karelin et al., 2026, 0 citations, American Impact Review)
5. [Choosing the Right Git Workflow: A Comparative Analysis of Trunk-based vs. Branch-based Approaches](https://consensus.app/papers/details/19e39901a0855fd2b449b6ef0cd39008/?utm_source=claude_desktop) (Pedro Lopes et al., 2025, 1 citations, Unknown Journal)
6. [Branching Strategies for Developing New Features within the Context of Continuous Delivery](https://consensus.app/papers/details/98e56c41101b5c2ca31eaf62f6bc0205/?utm_source=claude_desktop) (K. Schneid, 2017, 4 citations, Unknown Journal)
7. [How the adoption of feature toggles correlates with branch merges and defects in open‐source projects?](https://consensus.app/papers/details/353450cd63665fbb9ed500eafce95539/?utm_source=claude_desktop) (Eduardo Smil Prutchi et al., 2020, 7 citations, Software: Practice and Experience)
8. [DevOps Adoption Guidelines, Challenges and Benefits: A Systematic Literature Review](https://consensus.app/papers/details/c551130260b955ceb7bd5e14d65c4f9b/?utm_source=claude_desktop) (Usman Hamza et al., 2024, 5 citations, Journal of Advanced Research in Applied Sciences and Engineering Technology)
9. [DevOps benefits: A systematic literature review](https://consensus.app/papers/details/c655864556c357608c7aa884ead49a60/?utm_source=claude_desktop) (J. Faustino et al., 2022, 37 citations, Software: Practice and Experience)
10. [Challenges Affecting the Successful Adoption of DevOps Practices: A Systematic Literature Review](https://consensus.app/papers/details/0a91db543e4c5acaa247b250202e77e9/?utm_source=claude_desktop) (Akalanka Nayanajith et al., 2024, 7 citations, 2024 4th International Conference on Advanced Research in Computing (ICARC))
11. [DevOps critical success factors - A systematic literature review](https://consensus.app/papers/details/7e9f262e7ffd57faae64a6ab42888af7/?utm_source=claude_desktop) (Nasreen Azad et al., 2023, 72 citations, Inf. Softw. Technol.)
12. [Capabilities and Practices in DevOps: A Multivocal Literature Review](https://consensus.app/papers/details/de065ff059c35238981ac36e4d81276f/?utm_source=claude_desktop) (Ricardo Amaro et al., 2023, 30 citations, IEEE Transactions on Software Engineering)
13. [Antecedents of psychological safety in agile software development teams](https://consensus.app/papers/details/9eff2b19c7a2531aaac9da42772bbad4/?utm_source=claude_desktop) (A. Alami et al., 2023, 49 citations, Inf. Softw. Technol.)
14. [Psychological Safety in Agile Software Development Teams: Work Design Antecedents and Performance Consequences](https://consensus.app/papers/details/9e975470d49550848f79e955dbb60582/?utm_source=claude_desktop) (M. Buvik et al., 2021, 29 citations, Unknown Journal)
15. [Psychological Safety and Norm Clarity in Software Engineering Teams](https://consensus.app/papers/details/4f763cd5111d5429bbebc6834044e137/?utm_source=claude_desktop) (Per Lenberg et al., 2018, 47 citations, 2018 IEEE/ACM 11th International Workshop on Cooperative and Human Aspects of Software Engineering (CHASE))
16. [The role of psychological safety in promoting software quality in agile teams](https://consensus.app/papers/details/fbe8ecff9e4d542b97b80623f9c6cbbd/?utm_source=claude_desktop) (Adam Alami et al., 2024, 23 citations, Empirical Software Engineering)
17. [Continuous Integration, Delivery and Deployment: A Systematic Review on Approaches, Tools, Challenges and Practices](https://consensus.app/papers/details/10f0a2f9123d5ea4ac5af9c8d85b1f43/?utm_source=claude_desktop) (Mojtaba Shahin et al., 2017, 647 citations, IEEE Access, DOI: 10.1109/access.2017.2685629)
18. [Continuous Deployment at Facebook and OANDA](https://consensus.app/papers/details/f0fa2281285553bc801876a3b271eb81/?utm_source=claude_desktop) (T. Savor et al., 2016, 171 citations, 2016 IEEE/ACM 38th International Conference on Software Engineering Companion (ICSE-C), DOI: 10.1145/2889160.2889223)
19. [Continuous deployment of mobile software at facebook (showcase)](https://consensus.app/papers/details/42e1ade6041c5063889e72ddf94efcd5/?utm_source=claude_desktop) (Chuck Rossi et al., 2016, 38 citations, Proceedings of the 2016 24th ACM SIGSOFT International Symposium on Foundations of Software Engineering, DOI: 10.1145/2950290.2994157)
20. [On the importance of CI/CD practices for database applications](https://consensus.app/papers/details/b9d9e0482c0a5dd2a34e48c54caa0338/?utm_source=claude_desktop) (Jasmin Fluri et al., 2024, 8 citations, Journal of Software: Evolution and Process, DOI: 10.1002/smr.2720)
21. [Measuring the Benefits of CI/CD Practices for Database Application Development](https://consensus.app/papers/details/1aad60920f2454f388c5440ad4fd3985/?utm_source=claude_desktop) (Jasmin Fluri et al., 2023, 7 citations, 2023 IEEE/ACM International Conference on Software and System Processes (ICSSP), DOI: 10.1109/icssp59042.2023.00015)
22. [DevOps Capabilities, Practices, and Challenges: Insights from a Case Study](https://consensus.app/papers/details/d908285b5a2e53929c4c3ce19c57598d/?utm_source=claude_desktop) (Mali Senapathi et al., 2018, 147 citations, Proceedings of the 22nd International Conference on Evaluation and Assessment in Software Engineering 2018, DOI: 10.1145/3210459.3210465)
23. [Studying the Interplay Between the Durations and Breakages of Continuous Integration Builds](https://consensus.app/papers/details/50cc2dc0ba10571fbadd04bdb6434e9b/?utm_source=claude_desktop) (T. A. Ghaleb et al., 2023, 23 citations, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2022.3222160)
24. [DevOps and Organizational Performance: The Fallacy of Chasing Maturity](https://consensus.app/papers/details/cb100d8bf5bb5ac99d5bd072eadfab95/?utm_source=claude_desktop) (C. Marnewick et al., 2021, 26 citations, IEEE Software, DOI: 10.1109/ms.2020.3023298)
25. [Critical Challenges to Adopt DevOps Culture in Software Organizations: A Systematic Review](https://consensus.app/papers/details/4dbb2b7c85575028afc55799821695d7/?utm_source=claude_desktop) (Muhammad Shoaib Khan et al., 2022, 77 citations, IEEE Access, DOI: 10.1109/access.2022.3145970)
26. [Management challenges for DevOps adoption within UK SMEs](https://consensus.app/papers/details/e77558f54ae25c569a9b6f522e5e7af9/?utm_source=claude_desktop) (Stephen D. Jones et al., 2016, 43 citations, Proceedings of the 2nd International Workshop on Quality-Aware DevOps, DOI: 10.1145/2945408.2945410)
27. [Towards Measuring the Impact of Technical Debt on Lead Time: An Industrial Case Study](https://consensus.app/papers/details/b598b0b262e150bb824086a0b4222f2d/?utm_source=claude_desktop) (Bhuwan Paudel et al., 2024, 3 citations, ArXiv, DOI: 10.48550/arxiv.2406.01578)
28. [Exploring the Relationship Between Technical Debt and Lead Time: An Industrial Case Study](https://consensus.app/papers/details/2f73b07839395e0d93e865271f572df0/?utm_source=claude_desktop) (Bhuwan Paudel et al., 2025, 2 citations, 2025 IEEE International Conference on Software Analysis, Evolution and Reengineering (SANER), DOI: 10.1109/saner64311.2025.00071)
29. [Technical Debt Impacting Lead-Times: An Exploratory Study](https://consensus.app/papers/details/07b1e24794a35dceb403b816a9b054d2/?utm_source=claude_desktop) (Valentina Lenarduzzi et al., 2021, 6 citations, 2021 47th Euromicro Conference on Software Engineering and Advanced Applications (SEAA), DOI: 10.1109/seaa53835.2021.00032)
30. [Code Red: The Business Impact of Code Quality - A Quantitative Study of 39 Proprietary Production Codebases](https://consensus.app/papers/details/5c782fd4c19a59cea50dd50bc502d224/?utm_source=claude_desktop) (Adam Tornhill et al., 2022, 47 citations, 2022 IEEE/ACM International Conference on Technical Debt (TechDebt), DOI: 10.1145/3524843.3528091)
31. [Technical Debt and Firm Performance](https://consensus.app/papers/details/fe524692303a52ac86039c9ada5c3104/?utm_source=claude_desktop) (R. Banker et al., 2020, 23 citations, Manag. Sci., DOI: 10.1287/mnsc.2019.3542)
32. [How the adoption of feature toggles affects branch merges and defects in open-source projects?](https://consensus.app/papers/details/98842ce0b07d50d0994f9b9a602030e0/?utm_source=claude_desktop) (Eduardo Smil Prutchi et al., 2020, 0 citations, ArXiv)
33. [Feature Toggles: Practitioner Practices and a Case Study](https://consensus.app/papers/details/b3f2d5f0090c5a12bb3de14281d80f78/?utm_source=claude_desktop) (Md Tajmilur Rahman et al., 2016, 78 citations, 2016 IEEE/ACM 13th Working Conference on Mining Software Repositories (MSR), DOI: 10.1145/2901739.2901745)
34. [On the Removal of Feature Toggles](https://consensus.app/papers/details/d85f8ed9a0e35aae9f0742db9a59a1ca/?utm_source=claude_desktop) (J. Hoyos et al., 2021, 10 citations, Empirical Software Engineering, DOI: 10.1007/s10664-020-09902-y)
35. [Feature Toggle Dynamics in Large-Scale Systems: Prevalence, Growth, Lifespan, and Benchmarking](https://consensus.app/papers/details/455d1b78018e5ffaa5c9dfba31864689/?utm_source=claude_desktop) (Xhevahire Tërnava, 2026, 0 citations, ArXiv, DOI: 10.48550/arxiv.2604.15872)
36. [Feature toggles as code: Heuristics and metrics for structuring feature toggles](https://consensus.app/papers/details/d38d5ae612e75616bf71d6155b751326/?utm_source=claude_desktop) (Rezvan Mahdavi-Hezaveh et al., 2022, 13 citations, Inf. Softw. Technol., DOI: 10.1016/j.infsof.2021.106813)
37. [An empirical investigation into merge conflicts and their effect on software quality](https://consensus.app/papers/details/517de64c8e7355238a9efbf21e7f0dac/?utm_source=claude_desktop) (Caius Brindescu et al., 2019, 36 citations, Empirical Software Engineering, DOI: 10.1007/s10664-019-09735-4)
38. [On the Nature of Merge Conflicts: A Study of 2,731 Open Source Java Projects Hosted by GitHub](https://consensus.app/papers/details/97a50c7cd26a58f2a2b49b274bed52e1/?utm_source=claude_desktop) (Gleiph Ghiotto et al., 2020, 81 citations, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2018.2871083)
39. [Factors that Affect Merge Conflicts: A Software Developers’ Perspective](https://consensus.app/papers/details/8db1e83206435ec39700a89aec2447f3/?utm_source=claude_desktop) (Catarina Costa et al., 2021, 4 citations, Proceedings of the XXXV Brazilian Symposium on Software Engineering, DOI: 10.1145/3474624.3474641)
40. [Psychological Safety and Learning Behavior in Work Teams](https://consensus.app/papers/details/6406e13b009c58afa46c3ef11857f3fe/?utm_source=claude_desktop) (A. Edmondson, 1999, 10475 citations, Administrative Science Quarterly, DOI: 10.2307/2666999)
41. [Psychological Safety: A Meta‐Analytic Review and Extension](https://consensus.app/papers/details/028006c040fd5b0b9a3d82e7c50f0395/?utm_source=claude_desktop) (J. Nightingale et al., 2017, 927 citations, Personnel Psychology, DOI: 10.1111/peps.12183)
42. [Psychological safety in software workplaces: A systematic literature review](https://consensus.app/papers/details/2c9636071f4456cea743613d31444f1d/?utm_source=claude_desktop) (Beatriz Santana et al., 2025, 15 citations, Inf. Softw. Technol., DOI: 10.1016/j.infsof.2025.107838)
43. [DevOps and software quality: A systematic mapping](https://consensus.app/papers/details/f987bba9fb5659fabf7bbf8b8ef0facf/?utm_source=claude_desktop) (A. Mishra et al., 2020, 149 citations, Comput. Sci. Rev., DOI: 10.1016/j.cosrev.2020.100308)
44. [DevOps in practice: A multiple case study of five companies](https://consensus.app/papers/details/d82dea1c2229508c90466fae781df17e/?utm_source=claude_desktop) (Lucy Ellen Lwakatare et al., 2019, 170 citations, Inf. Softw. Technol., DOI: 10.1016/j.infsof.2019.06.010)
45. [Unified Release Governance Framework for Enterprise SaaS Platforms: Risk-Gated, Auditable, and Automated End-to-End Release Management](https://consensus.app/papers/details/da31d20a92915e17938c56a2b8720b4d/?utm_source=claude_desktop) (Lalith Chandra Bandaru et al., 2021, 2 citations, International Journal of Innovative Research and Creative Technology, DOI: 10.62970/ijirct.v7.i6.2605038)
46. [Uncovering the Benefits and Challenges of Continuous Integration Practices](https://consensus.app/papers/details/d8b765ef358f59708eee6a3a606ee9d9/?utm_source=claude_desktop) (Omar Elazhary et al., 2021, 67 citations, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2021.3064953)
47. [Towards cost-benefit evaluation for continuous software engineering activities](https://consensus.app/papers/details/25508e45e1115e49bbd5f66a461e4779/?utm_source=claude_desktop) (E. Klotins et al., 2022, 25 citations, Empirical Software Engineering, DOI: 10.1007/s10664-022-10191-w)
48. [The highways and country roads to continuous deployment](https://consensus.app/papers/details/b1be3724892655078d8b7b44da269a3e/?utm_source=claude_desktop) (Marko Leppänen et al., 2015, 167 citations, IEEE Software, DOI: 10.1109/ms.2015.50)
49. [Comparison of release engineering practices in a large mature company and a startup](https://consensus.app/papers/details/0d384915c2d756b1b9ceb3ea41091942/?utm_source=claude_desktop) (E. Laukkanen et al., 2018, 17 citations, Empirical Software Engineering, DOI: 10.1007/s10664-018-9616-7)
50. [On the effects of continuous delivery on code quality: A case study in industry](https://consensus.app/papers/details/abb2e61c1ebe5b79bde91b31358e05f7/?utm_source=claude_desktop) (M. Rubert et al., 2021, 21 citations, Comput. Stand. Interfaces, DOI: 10.1016/j.csi.2021.103588)
51. [A Taxonomy of Contextual Factors in Continuous Integration Processes](https://consensus.app/papers/details/3911094fc0755b5aaa4e9896a60927ed/?utm_source=claude_desktop) (Shujun Huang et al., 2025, 1 citations, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2025.3572382)
52. [A qualitative study of DevOps usage in practice](https://consensus.app/papers/details/954cfe4e842b5932944f66c89c4fdc48/?utm_source=claude_desktop) (Floris Erich et al., 2017, 211 citations, Journal of Software: Evolution and Process, DOI: 10.1002/smr.1885)
53. [DevOps Adoption Benefits and Challenges in Practice: A Case Study](https://consensus.app/papers/details/75c6502c14dd5b599bffd706061f3ea8/?utm_source=claude_desktop) (Leah Riungu-Kalliosaari et al., 2016, 148 citations, Unknown Journal, DOI: 10.1007/978-3-319-49094-6_44)
54. [Adopting DevOps in the real world: A theory, a model, and a case study](https://consensus.app/papers/details/13bd21a75ed25d4391cc0e6c99a1e985/?utm_source=claude_desktop) (W. Luz et al., 2019, 136 citations, J. Syst. Softw., DOI: 10.1016/j.jss.2019.07.083)
55. [DevOps: A Definition and Perceived Adoption Impediments](https://consensus.app/papers/details/e2be54fd86785e04931088b29f51b826/?utm_source=claude_desktop) (Jens Smeds et al., 2015, 164 citations, Unknown Journal, DOI: 10.1007/978-3-319-18612-2_14)
56. [Factors inhibiting the adoption of DevOps in large organisations: South African context](https://consensus.app/papers/details/6d6535c1dadc5164924e4bee9d57708d/?utm_source=claude_desktop) (Morgan B. Kamuto et al., 2017, 39 citations, 2017 2nd IEEE International Conference on Recent Trends in Electronics, Information & Communication Technology (RTEICT), DOI: 10.1109/rteict.2017.8256556)
57. [The effects of continuous integration on software development: a systematic literature review](https://consensus.app/papers/details/3635e9cdff23561b8f16add780d45048/?utm_source=claude_desktop) (Eliezio Soares et al., 2021, 49 citations, Empirical Software Engineering, DOI: 10.1007/s10664-021-10114-1)
58. [Co-evolution of Infrastructure and Source Code - An Empirical Study](https://consensus.app/papers/details/7f0bdc08b3505f209ceab7006b28c7b8/?utm_source=claude_desktop) (Yujuan Jiang et al., 2015, 86 citations, 2015 IEEE/ACM 12th Working Conference on Mining Software Repositories, DOI: 10.1109/msr.2015.12)
59. [Understanding AWS Provider Dependency Updates in Infrastructure-As-Code: Empirical Study, Taxonomy, and Insights](https://consensus.app/papers/details/38abd3940b3e555e9b7c1d5959331b46/?utm_source=claude_desktop) (Mahi Begoug et al., 2025, 2 citations, IEEE Transactions on Services Computing, DOI: 10.1109/tsc.2025.3601051)
60. [Automated Cloud Infrastructure-as-Code Reconciliation with AI Agents](https://consensus.app/papers/details/863a022337705cfc9f816cd757afea77/?utm_source=claude_desktop) (Zhenning Yang et al., 2025, 6 citations, ArXiv, DOI: 10.48550/arxiv.2510.20211)
61. [Beyond the Numbers: Evaluating DevOps Adoption in an Enterprise Software Development Organisation](https://consensus.app/papers/details/98d3bcbfd58952e88676ca78d4544cc6/?utm_source=claude_desktop) (Callum Peacock et al., 2026, 0 citations, Proceedings of the 34th ACM International Conference on the Foundations of Software Engineering, DOI: 10.1145/3803437.3805247)
62. [The SPACE of developer productivity](https://consensus.app/papers/details/dad73c30a0285231a5b44fb003db72c4/?utm_source=claude_desktop) (Nicole Forsgren et al., 2021, 150 citations, Communications of the ACM, DOI: 10.1145/3453928)
63. [Assessing the adoption of security policies by developers in terraform across different cloud providers](https://consensus.app/papers/details/364bcf1779ac5e649dee0a45792aae6a/?utm_source=claude_desktop) (Alexandre Verdet et al., 2025, 9 citations, Empirical Software Engineering, DOI: 10.1007/s10664-024-10610-0)
64. [The Seven Sins: Security Smells in Infrastructure as Code Scripts](https://consensus.app/papers/details/3dcb63365096511cb93e8745229afde6/?utm_source=claude_desktop) (A. Rahman et al., 2019, 222 citations, 2019 IEEE/ACM 41st International Conference on Software Engineering (ICSE), DOI: 10.1109/icse.2019.00033)
65. [Security Smells in Ansible and Chef Scripts](https://consensus.app/papers/details/01e01979328c5b0baa82f2b3dcadaa0c/?utm_source=claude_desktop) (A. Rahman et al., 2019, 77 citations, ACM Transactions on Software Engineering and Methodology (TOSEM), DOI: 10.1145/3408897)
66. [On the Prevalence, Co-occurrence, and Impact of Infrastructure-as-Code Smells](https://consensus.app/papers/details/6fd5593daa165d47b563255fe33e06a4/?utm_source=claude_desktop) (Narjes Bessghaier et al., 2024, 8 citations, 2024 IEEE International Conference on Software Analysis, Evolution and Reengineering (SANER), DOI: 10.1109/saner60148.2024.00009)
67. [Does Your Configuration Code Smell?](https://consensus.app/papers/details/a47678944ef559fa90f10d46a2f5ed64/?utm_source=claude_desktop) (Tushar Sharma et al., 2016, 182 citations, 2016 IEEE/ACM 13th Working Conference on Mining Software Repositories (MSR), DOI: 10.1145/2901739.2901761)
68. [Do Experts Agree About Smelly Infrastructure?](https://consensus.app/papers/details/5c17eaea845253ff8d88b8e97a312148/?utm_source=claude_desktop) (Sogol Masoumzadeh et al., 2025, 3 citations, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2025.3553383)
69. [Control and Data Flow in Security Smell Detection for Infrastructure as Code: Is It Worth the Effort?](https://consensus.app/papers/details/652a4b4d8ce45e5a8b9630dc6641dc5e/?utm_source=claude_desktop) (Ruben Opdebeeck et al., 2023, 33 citations, 2023 IEEE/ACM 20th International Conference on Mining Software Repositories (MSR), DOI: 10.1109/msr59073.2023.00079)
70. [Smelly Variables in Ansible Infrastructure Code: Detection, Prevalence, and Lifetime](https://consensus.app/papers/details/8fa8db83deeb5096adfa7159f4869814/?utm_source=claude_desktop) (Ruben Opdebeeck et al., 2022, 27 citations, 2022 IEEE/ACM 19th International Conference on Mining Software Repositories (MSR), DOI: 10.1145/3524842.3527964)
71. [When Your Infrastructure Is a Buggy Program: Understanding Faults in Infrastructure as Code Ecosystems](https://consensus.app/papers/details/58a30dbe683d547f8f4a826de30cbbd3/?utm_source=claude_desktop) (Georgios-Petros Drosos et al., 2024, 23 citations, Proceedings of the ACM on Programming Languages, DOI: 10.1145/3689799)
72. [An Empirical Analysis of the Docker Container Ecosystem on GitHub](https://consensus.app/papers/details/68b456471a745afb8f8f27541f10f528/?utm_source=claude_desktop) (Jürgen Cito et al., 2017, 141 citations, 2017 IEEE/ACM 14th International Conference on Mining Software Repositories (MSR), DOI: 10.7287/peerj.preprints.2905v1)
73. [It's Not Just Timestamps: A Study on Docker Reproducibility](https://consensus.app/papers/details/ff6d3989fd9b510f9fc1cb71d2739777/?utm_source=claude_desktop) (Oreofe Solarin, 2026, 0 citations, Proceedings of the 34th ACM International Conference on the Foundations of Software Engineering, DOI: 10.1145/3803437.3804434)
74. [Empirical Study of the Docker Smells Impact on the Image Size](https://consensus.app/papers/details/d3f44a0d43d45aae864ff0ac1488e606/?utm_source=claude_desktop) (Thomas Durieux, 2023, 17 citations, 2024 IEEE/ACM 46th International Conference on Software Engineering (ICSE), DOI: 10.1145/3597503.3639143)
75. [Fixing Dockerfile smells: an empirical study](https://consensus.app/papers/details/88959c18bda95038a6c9d80bef46a6a3/?utm_source=claude_desktop) (Giovanni Rosa et al., 2022, 20 citations, Empirical Software Engineering, DOI: 10.1007/s10664-024-10471-7)
76. [Not all Dockerfile Smells are the Same: An Empirical Evaluation of Hadolint Writing Practices by Experts](https://consensus.app/papers/details/937b2c4f62b95586aba5b3cfc2b17e6b/?utm_source=claude_desktop) (Giovanni Rosa et al., 2024, 11 citations, 2024 IEEE/ACM 21st International Conference on Mining Software Repositories (MSR), DOI: 10.1145/3643991.3644905)
77. [A Large-scale Data Set and an Empirical Study of Docker Images Hosted on Docker Hub](https://consensus.app/papers/details/d15aba1a0634548aaf6fb982e5286765/?utm_source=claude_desktop) (Chang-Yang Lin et al., 2020, 36 citations, 2020 IEEE International Conference on Software Maintenance and Evolution (ICSME), DOI: 10.1109/icsme46990.2020.00043)
78. [An empirical study on configuration errors in commercial and open source systems](https://consensus.app/papers/details/97ba38a7f7e058db97f4ecc805114236/?utm_source=claude_desktop) (Zuoning Yin et al., 2011, 294 citations, Proceedings of the Twenty-Third ACM Symposium on Operating Systems Principles, DOI: 10.1145/2043556.2043572)
79. [Security Misconfigurations in Open Source Kubernetes Manifests: An Empirical Study](https://consensus.app/papers/details/427cd35e1f5a54d5a19b7c7367a0f9d0/?utm_source=claude_desktop) (A. Rahman et al., 2023, 112 citations, ACM Transactions on Software Engineering and Methodology, DOI: 10.1145/3579639)
80. [Configuration Defects in Kubernetes](https://consensus.app/papers/details/830bd590638c5d6aa3fe3ed0e438cef2/?utm_source=claude_desktop) (Yue Zhang et al., 2025, 1 citations, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2026.3659785)
