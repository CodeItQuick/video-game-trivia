# Agile — Practice Evidence

- **Area:** `agile`
- **Banks:** `domain/src/agile_questions/{team_member,scrum_master,agile_coach,enterprise_coach}.ts`

**`team_member.ts` was added on 2026-08-30**, for the reason `software_testing`
lists `junior_tester.ts` and `security` and `system_design` list all four tiers:
every candidate starts at the entry tier and most never leave it, so excluding it
puts the evidence base out of reach of almost everyone who plays. The standard is
unchanged — entry-tier questions key `strong` or `moderate` claims like any other.
- **Maturity:** L4
- **Passes:** 6
- **Last researched:** 2026-09-11

## Claims ledger

| ID | Claim | Grade | Boundary | Sources | Questions |
|---|---|---|---|---|---|
| agile-01 | Agile use has a positive effect on both dimensions of project success — efficiency and overall stakeholder satisfaction — across 1,002 projects in multiple industries | strong | Bounded by the meta-analysis [88]: effects on performance and innovative behaviour are medium to large, but effects on job satisfaction, strain and commitment are only small, and effect sizes are stronger outside software than within it. [90] narrows it further, finding agile ahead of traditional on only two of five success dimensions | [2] | — |
| agile-02 | Adopting agile principles relates significantly to project success, with regular delivery, technical excellence, team proactivity and customer collaboration showing the highest impact, while process simplicity is not significant | moderate | Perceptions self-reported by 298 practitioners. [88] finds published records report stronger effects than unpublished ones, so perception measures of this kind sit at the optimistic end | [3] | `enterprise_coach.ts#10:key`, `enterprise_coach.ts#10:d` |
| agile-03 | Customer factors and agile process factors predict process efficiency, product quality and stakeholder satisfaction more strongly than other factor groups | moderate | The factor rankings do not replicate: [92] failed to confirm an earlier success model, disconfirming individual factors and questioning the scheme as a whole. [91] argues any factor's effect is contingent on project characteristics rather than fixed | [4] | — |
| agile-04 | Adopting more agile practices in combination correlates with better project outcomes than adopting few | moderate | Holds within the range studied. [93] finds the appropriate method depends on project size, and that large organisation size and a traditional culture are detrimental however many practices are adopted | [7] | — |
| agile-05 | Agile practices improve either a team's response effectiveness or its response efficiency, but not both | moderate | One organisation's field study; no replication returned across three passes | [12] | — |
| agile-06 | Intentional large-scale agile adoption correlates with knowledge sharing, project visibility and coordination effectiveness, and shows no correlation with increased pressure and stress | moderate | Two projects at one company. The absence of a stress effect is the half most needing replication, since [88] measures affective strain across 41 studies and finds a small effect rather than none | [8] | — |
| agile-07 | No development method or practice guarantees or prevents agility; the selection of practices affects the degree of agility more strongly than the choice of method | moderate | Corroborated at the scaling level by [89], where choosing among SAFe, LeSS, Scrum of Scrums and custom approaches produced differences too small to matter for team effectiveness | [9] | `scrum_master.ts#6:key` |
| agile-08 | Two risks remain intractable to agile requirements practices: customer inability and lack of concurrence among customers, and the neglect of non-functional requirements such as security and scalability | moderate | Sixteen US organisations, 2007. The customer-availability half is corroborated by later work on client collaboration [99]; the non-functional-requirements half is not | [10] | `team_member.ts#3:key` |
| agile-09 | Inspect-and-adapt cycles and iterative development are double-edged: without them most benefits are unrealisable, but excessive execution of them triggers critical issues | unsupported | Rests on one 0-citation dissertation [13] with no corroboration returned; a coverage gap, not a negative finding | [13] | — |
| agile-10 | Financial effects are not a prominent benefit of agile methods; the benefits accrue mainly to developers, the team, the process, the customer and the product | unsupported | Same single source [13]; needs corroboration before anything keys on it | [13] | — |
| agile-11 | Scaling agile produces managerial tensions and unintended side effects at the organisational, top-management, middle-management and team levels | moderate | Corroborated from three directions: managerial tensions [47], SAFe cost and rigidity [64], and measured autonomy losses [62] | [47] | — |
| agile-12 | Scrum team effectiveness depends on five factors: responsiveness, stakeholder concern, continuous improvement, team autonomy and management support | moderate | One very large validated study (~5,000 developers, 2,000 teams); autonomy and management support are independently corroborated by [17] and [41] | [15] | `team_member.ts#5:key` |
| agile-13 | Success at Scrum depends on team maturity, on team composition (full allocation, low turnover, required skills, self-management), on Scrum values, on all three roles, and on holding all the events | moderate | Perceived success self-reported by 182 team members, with no outcome measure. [89] suggests the framework wrapper matters less than the team-level factors this claim lists | [17] | `team_member.ts#9:key` |
| agile-14 | Agile team management is the most influential factor in agile team productivity; member turnover is negative for it and team design remains a major factor | moderate | Turnover as a negative is independently corroborated by [17] | [16] | `team_member.ts#4:key` |
| agile-15 | The relationship between Scrum use and productivity may be positive, on a limited evidence base of 28 studies | moderate | A claim about the state of the evidence rather than about Scrum; the thinness it reports is corroborated by [38] and [81] | [18] | — |
| agile-16 | Distributed Scrum has no impact, positive or negative, on overall project success | moderate | A case meta-analysis rather than a primary study; no contradicting synthesis returned | [19] | — |
| agile-17 | Expert-based estimation — planning poker, analogy and expert judgement — remains the most frequently used approach in agile, with story points the dominant size metric | strong | A claim about prevalence, not effectiveness. It describes what teams do; agile-20 to agile-23 record that prevalence and accuracy are different questions | [20], [23], [24] | `team_member.ts#7:key` |
| agile-18 | Planning poker increased over-optimism among inexperienced estimators, while expert groups using it produced estimates closer to actual effort than the statistical combination of their individual estimates | moderate | Expertise is the boundary. The expert half is corroborated by [55], [56], [57] and [58]; the over-optimism half is a student sample | [21] | — |
| agile-19 | Planning poker improved a team's estimation performance in most cases but increased estimation error in the extreme cases | moderate | 101 estimates from a single XP team; the degradation in extreme cases has not been replicated | [22] | — |
| agile-20 | Agile estimation accuracy does not improve over time, contrary to the claim that short frequent feedback makes teams better estimators | contested | Contradicted by [61], where estimation and planning skill improved sprint on sprint under Team Estimation Game; the technique may be the moderator | [25] | — |
| agile-21 | Underestimation is the dominant error direction in agile estimation, and 52% of practitioners believe their estimates are off by 25% or more | contested | Contradicted by [55] and [57], which found group estimates unbiased with the typical task perfectly on target | [24] | — |
| agile-22 | Planning Poker, the Bucket System and Affinity Estimation do not differ significantly in accuracy, but the latter two take about half the time | moderate | Student teams on a three-week project. The efficiency difference is the more robust half; the accuracy equivalence rests on a small sample | [26] | `agile_coach.ts#10:key` |
| agile-23 | Wideband Delphi produced more accurate estimates than Planning Poker, while Planning Poker was the more efficient of the two | contested | Directly contradicted by [59], which found Planning Poker more accurate than Wideband Delphi in two industrial cases | [27] | — |
| agile-24 | The Sprint Retrospective is the agile practice most likely to be implemented improperly or sacrificed when teams are under delivery pressure | moderate | Reported as an established pattern rather than measured directly in that study; the mechanism is corroborated by the inconsistent follow-through in [78] | [28] | — |
| agile-25 | Holding retrospective meetings does not by itself produce the deeper levels of reflection the practice is meant to achieve | strong | Established across student and industry samples. [74] is the dissenting case, finding teams satisfied and able to implement improvements, though still reaching only single-loop learning | [29] | `team_member.ts#8:key` |
| agile-26 | Retrospective discussions can reflect participants' opinions rather than reality when unsupported by evidence, and some topics recur indefinitely because the team cannot control or resolve them | moderate | Follow-through inconsistency independently corroborated by [78] | [30] | — |
| agile-27 | Teams routinely collect project data but seldom use it systematically in retrospectives, relying instead on memory and anecdote | strong | Consistent across four studies, but all are survey or interview based; no study measures whether data-informed retrospectives outperform experience-based ones on any outcome | [31], [32] | `agile_coach.ts#2:key` |
| agile-28 | Structured retrospective formats — games, and scaffolding that prompts justification and critique — raise participation and the measured depth of reflection | strong | Includes a randomised controlled experiment [75] and an automated-feedback case study [76], not only qualitative reports | [28], [33] | `agile_coach.ts#3:key` |
| agile-29 | A one-hour training intervention on writing SMART action points was insufficient to raise team reflexivity in retrospectives | unsupported | A single 0-citation thesis; the negative result is plausible but uncorroborated | [34] | — |
| agile-30 | Only 13% of statements in student retrospectives provided justification for a strategy to be stopped, continued or started | moderate | Undergraduate sample; industry comparison not established | [35] | — |
| agile-31 | Lower work-in-progress correlates with shorter lead time, consistent with the claim made in the Kanban literature | strong | Supported by Little's law [69], an industrial case [67], simulation [70] and the measured correlation in [36] | [36] | `scrum_master.ts#1:d` |
| agile-32 | Work-in-progress also correlates with productivity, which is inconsistent with the claim that lowering WIP above a threshold improves productivity; no published study establishes an optimal WIP limit | moderate | No longer single-source: [66] independently measured a positive WIP-throughput correlation of 0.4 across teams | [36] | — |
| agile-33 | The Kanban benefits carrying the most empirical confidence are work visibility, control of project activities, flow of work and time-to-market; organisational culture is the dominant challenge | strong | These are the four benefits with the strongest aggregation confidence, not the only ones claimed. agile-35 records that negative results are largely absent, so the confidence attaching to any Kanban benefit is inflated by publication practice | [37] | `scrum_master.ts#1:key`, `agile_coach.ts#6:key` |
| agile-34 | Kanban research is largely descriptive, making the true value of Kanban in software engineering difficult to determine | strong | Covers literature to 2016 [38] and 2015 [39]. Later quantitative work exists [36], [66] but remains sparse | [38], [39] | — |
| agile-35 | Negative results about Kanban are essentially absent from the published technical literature | moderate | A methodological observation rather than a measured result; no contradiction returned | [37] | — |
| agile-36 | Setting effective work-in-progress limits is among the hardest parts of adopting Kanban, and is a named challenge when scaling it across sites | strong | [71] shows why the limit is hard to set: flow depends on the relationship between replenishment rate, capacity and the limit rather than the limit alone, so a single correct number does not exist to be found | [40] | — |
| agile-37 | The most salient success factors for large-scale agile transformation are management support, choosing and customising the agile model, training and coaching, and mindset and alignment | strong | Derived overwhelmingly from experience reports (agile-38). [89] bounds the practical stakes: since framework choice contributes negligibly to team effectiveness, these factors concern the transition rather than the steady state | [41] | `enterprise_coach.ts#9:key` |
| agile-38 | Almost 90% of the published large-scale agile transformation literature consists of experience reports rather than academic studies | strong | Independently corroborated by [81], which found 47 of 52 SAFe adoption cases came from grey literature | [41] | — |
| agile-39 | Company culture, prior agile and lean experience, management support and value unification are key scaling success factors, while resistance to change, aggressive roll-out timeframes, quality assurance concerns and integration with pre-existing non-agile processes are the critical challenges | strong | Consistent across studies, but all are self-reported by participants in transformations they took part in; no counterfactual organisation is observed in any of them | [42] | — |
| agile-40 | In a large-scale transformation, team interchangeability can be limited and specialisation may be required; without a common framework and sufficient training and coaching, the implementation lacks common direction | moderate | The "cooking recipe" failure mode is independently corroborated by [85] | [44] | `enterprise_coach.ts#4:key` |
| agile-41 | Focusing on initial adoption rather than on normalisation — embedding and sustaining the method — is a main reason large-scale agile transformations fail | moderate | Corroborated by [83], where 80% used SAFe yet were still mid-transformation years later | [45] | `agile_coach.ts#1:key` |
| agile-42 | About two-thirds of organisational change efforts are judged unsuccessful regardless of the change method used, and agile is unlikely to deliver the expected results for most organisations | moderate | Drawn from the general organisational-change literature rather than software-specific measurement | [46] | — |
| agile-43 | Large-scale agile methods have not been compared against each other on empirical evidence until recently, and the literature emphasises the practices of commercial frameworks at the expense of their underlying principles | strong | Partly superseded. [89] is the cross-method empirical comparison this claim says was missing, and it finds the differences between methods negligible | [43] | `enterprise_coach.ts#6:key` |
| agile-44 | Communication structure and software architecture are aligned in geographically distributed development, and integration is where that alignment breaks down first | moderate | Strongest where distance is greatest. [98] found no significant difference between distributed and co-located agile teams on knowledge-management adoption, and low-distance distributed teams are reported to overcome the constraint | [48], [51] | — |
| agile-45 | The mirroring of organisational structure onto system architecture applies to physical systems but does not necessarily apply to software systems; a task-level rather than team-level view is what realises the alignment | moderate | The task-level reframing is proposed rather than tested at scale; [47] is the closest measurement and it does find an organisation-architecture association in agile teams | [49] | `enterprise_coach.ts#3:key` |
| agile-46 | Open-source projects largely do not obey Conway's Law, owing to the scale-free structure of both the module network and the developer network | moderate | Open-source contribution patterns differ structurally from employed teams; the finding may not transfer to organisations with assigned module ownership | [50] | — |
| agile-47 | Among agile teams one organisational structure pattern recurs in over 37% of cases, is characteristic of communities under twelve months old, and carries the highest number of reported architecture smells | moderate | Thirty teams. The pattern is characteristic of communities under twelve months old and disappears in established ones, so this is a claim about young teams specifically | [52] | — |
| agile-48 | A controlled experiment found every treatment group's design ended closer to the ideal architecture than to its own organisational structure, which may contradict Conway's Law | unsupported | The authors state the result is inconclusive owing to the small scale of the pilot; it cannot bear weight either way | [53] | — |
| agile-49 | Team autonomy and agile communication contribute to psychological empowerment, which produces innovative team behaviour, which in turn affects project performance | moderate | Autonomy as a factor is independently corroborated by [15] and [17] | [5] | `team_member.ts#2:key` |
| agile-50 | Team autonomy and iterative incremental development are necessary conditions for customer satisfaction rather than merely contributing factors | unsupported | A single 0-citation source making a strong necessary-condition claim; needs replication | [6] | — |
| agile-51 | Management support drives sustained agile usage, mediated serially by agile training, agile mindset and team resilience, and all four are necessary for sustained adoption | moderate | Management support is independently corroborated by [41], [42] and [15] | [14] | — |
| agile-52 | Scrum is the most frequently adopted agile method in industry, ahead of Extreme Programming and Kanban | strong | A prevalence claim measured by surveying practitioners who already use agile; it says nothing about fit or outcome | [11] | `team_member.ts#1:key` |
| agile-53 | SAFe is the most widely adopted agile scaling framework | strong | Prevalence among organisations that adopted a named framework at all; [89] finds many organisations use custom approaches or no scaling framework | [79], [83], [85] | — |
| agile-54 | The benefits most consistently reported from SAFe adoption are transparency and visibility, and improved collaboration and dependency management between teams | strong | These are perceived benefits reported by adopters. [89] measured team effectiveness directly across scaling approaches and found the choice negligible, so the perception may track the act of transforming rather than the framework itself | [79], [80], [82], [83] | `enterprise_coach.ts#1:key`, `enterprise_coach.ts#2:key` |
| agile-55 | Adopting SAFe produces large productivity gains in every team | folklore | Claimed by the framework's own authors and contradicted by the only multi-organisation survey to test the perception: across 154 respondents in three organisations, lack of productivity, focus and efficiency were the most commonly reported drawbacks | [82] | — |
| agile-56 | Coordinating at scale requires teams to give up some autonomy; adopting SAFe brings both gains (better overview, better long-term decisions, giving and receiving help) and losses (limited feature choice, enforced refinement) | moderate | Three organisations, all using SAFe. Whether the trade is inherent to coordination at scale or specific to SAFe's structure is untested | [62] | `scrum_master.ts#4:key` |
| agile-57 | SAFe is demanding in effort and cost, and is effective only where the organisation invests substantially in training, coaching and time for the framework to be absorbed | moderate | The evidence comes from organisations that completed an adoption; those that abandoned one are represented in none of the three sources | [64], [84], [86] | — |
| agile-58 | Most organisations adopting SAFe continue to run a mix of old and new methods and take up only a subset of the framework's practices | moderate | Finnish and Irish samples. Whether partial adoption is a transitional state or a stable end state is not established | [83], [86] | `enterprise_coach.ts#7:key`, `enterprise_coach.ts#7:d` |
| agile-59 | Retrospectives measurably improve process when action items are given owners, tracked independently and sponsored by management | moderate | The one study demonstrating the effect [73] also required a dedicated facilitator; without that scaffolding, follow-through on formulated actions is inconsistent [78] | [73], [74] | `scrum_master.ts#7:key`, `scrum_master.ts#7:d` |
| agile-60 | Planning poker produces less optimistic and more accurate estimates than mechanically averaging the same individuals' estimates | strong | The comparison is against averaging the same group's first-round estimates. Against individual experts it does not hold (agile-61), and the advantage narrows as estimator expertise rises [21] | [21], [55], [56], [57], [58] | `scrum_master.ts#2:key` |
| agile-61 | Planning poker does not outperform individual expert estimation of the same tasks | moderate | This is a different comparison from agile-60: individual experts estimating control tasks in the same project reached accuracy similar to the planning-poker group [55] | [55] | — |
| agile-62 | Lean practices applied to software development outperform non-lean approaches on most performance outcomes | moderate | Two single-organisation comparisons, an Indian services firm and a BBC division; neither controls for selection into the lean programme | [67], [68] | — |
| agile-63 | The choice of agile scaling approach — SAFe, LeSS, Scrum of Scrums, a custom method, or none — does not markedly influence agile team effectiveness | strong | Differences were statistically detectable but their effect sizes were judged too small to carry practical significance, across 15,078 team members in 4,013 teams with stakeholder satisfaction data from 529 of them, controlling for team experience and organisation size [89] | [89] | — |
| agile-64 | Agile project management has medium-to-large effects on performance and innovative behaviour, a medium effect on psychological empowerment, and only small effects on job satisfaction, strain and organisational commitment | strong | From a pre-registered meta-analysis of 41 independent studies and 73,825 participants [88]. Effect sizes are stronger outside software than within it, and stronger in published than unpublished records, so the software-specific figure is the lower bound of the two | [88] | — |
| agile-65 | Agile outperforms traditional project management on two of five success dimensions — impact on the team, and preparing for the future — rather than across the board | moderate | 227 project professionals classified by cluster analysis into agile, hybrid and traditional profiles [90]; the dimensions where agile did not lead are not reported as reversed, only as undifferentiated | [90] | `agile_coach.ts#7:key` |
| agile-66 | Psychological safety in agile software teams arises from openness, a no-blame culture, collective decision-making, and leadership ownership — not from team autonomy, technical safety-net practices, or slack time | contested | The positive antecedents are consistent across studies. The negative finding on autonomy is directly contradicted by Buvik et al. [104], who find autonomy boosts psychological safety, and by a later systematic review [109] listing team autonomy among the antecedents. Moved from `devops-13` on 2026-09-10 by QUIZ-232 under ADR 0003 | [103], [104], [109] | — |
| agile-67 | In software teams, autonomy increases psychological safety, and psychological safety has a positive effect on both team reflexivity and team performance | moderate | Two halves with different standing. The psychological-safety-to-performance link is strong and general — see agile-70. The autonomy antecedent is contested against [103]. Moved from `devops-14` on 2026-09-10 by QUIZ-232 under ADR 0003 | [104], [109] | — |
| agile-68 | Team norm clarity predicts software developers' self-assessed team performance and job satisfaction more strongly than psychological safety does | moderate | One well-designed industry study (N=217, 38 teams, 5 organisations) reporting norm clarity as a 30% and 71% stronger predictor [105]; no contradiction returned, but not replicated either. Moved from `devops-15` on 2026-09-10 by QUIZ-232 under ADR 0003 | [105] | — |
| agile-69 | Psychological safety in agile teams promotes software quality by making developers more willing to admit mistakes and take initiative on quality issues | moderate | One large mixed-methods study, 20 interviews plus N=423 survey [106]. Moved from `devops-16` on 2026-09-10 by QUIZ-232 under ADR 0003 | [106] | — |
| agile-70 | Psychological safety predicts team learning behaviour and team performance, with learning behaviour mediating the effect | strong | The foundational study [107] plus a meta-analysis over 136 samples and ~22,000 individuals [108]. General to work teams, not software-specific — the software-specific extensions are agile-67 and agile-69. Moved from `devops-19` on 2026-09-10 by QUIZ-232 under ADR 0003 | [107], [108] | — |
| agile-71 | Story points reliably track how long a user story takes to develop | folklore | The working assumption behind velocity-based forecasting. [110] measures it across 37,440 stories in 37 open-source projects and finds a strong correlation in 7% of them | [110] | — |
| agile-72 | Human-estimated story points correlate strongly with development time in only 7% of projects, moderately in 58% and weakly in 35%, and the estimator misestimates in 78% of cases | moderate | Open-source projects only, with development time approximated where it was not recorded; no industrial replication returned | [110] | — |
| agile-73 | Relative estimates in story points are more accurate and faster to produce than absolute estimates in hours | folklore | The stated rationale for story points. [111] tests it directly with 102 professionals and finds the opposite on both counts | [111] | — |
| agile-74 | In an experiment with 102 professional developers, relative estimates in story points were less accurate and took longer to produce than absolute estimates in hours, and relative effort was far from developer-independent | moderate | Two experiments, five programming tasks in the second; extensive prior story-point experience did not change the result | [111] | — |
| agile-75 | Estimates get more accurate over time because short iterations give fast feedback | folklore | [25] records this as the agile community's belief and finds no improvement over time on a large project. agile-20 carries the measured side as `contested` | [25] | — |
| agile-76 | Velocity can be compared between teams once their point scales are normalised | folklore | [113] proposes exactly that. [114] argues velocity is a relative measure meaningful only to the team using it, and [111] finds relative effort is developer-dependent, which removes the common scale a comparison needs | [111], [113], [114] | — |
| agile-77 | Velocity and effort estimates are the most influential metrics agile teams use in industrial studies, and metric use in agile teams resembles traditional development: sprint planning, progress tracking, quality and process problems | strong | SLR of 30 primary studies to 2015; custom metrics beyond the agile literature were common | [112] | — |
| agile-78 | Holding a retrospective every sprint makes a team reflective | folklore | [29] finds teams may not reach the deeper levels of reflection by performing the meeting; agile-25 carries that finding | [29] | — |
| agile-79 | More team reflection is always better for team performance | folklore | [119] and [120] both find the benefit conditional: on outcome interdependence in software teams, and on team size and tenure across work teams | [119], [120] | — |
| agile-80 | Team reflexivity raised team effectiveness only where outcome interdependence was high, and at low interdependence more reflexivity reduced effectiveness; the reverse pattern held for efficiency | moderate | 332 members of 34 software projects, one survey; agile teams showed higher interdependence and reflexivity than plan-driven ones | [119] | — |
| agile-81 | Team reflexivity improves team performance, the size of the benefit depends on team size and team tenure, and leaders who support participation raise reflexivity through psychological safety | strong | Meta-analysis across work teams generally, not software-specific | [120] | — |
| agile-82 | Retrospectives raise team reflexivity and information elaboration; elaboration reduces the conflict that subgroups cause, while the added reflexivity makes the subgroup effect on conflict and satisfaction worse | moderate | One survey of agile teams; the reflexivity effect was unexpected by the authors | [121] | — |
| agile-83 | Retrospectives reduce conflict inside a team | folklore | [121] finds the reflexivity they raise exacerbates subgroup conflict, and only the information sharing they prompt attenuates it | [121] | — |
| agile-84 | Lowering the WIP limit on its own raises a team's throughput | folklore | [36] finds WIP correlates with productivity across 8,000 work items, against the claim; agile-32 carries the finding | [36] | — |
| agile-85 | Kanban needs no training because it is only a board and a limit | folklore | Practitioners rate it easy to learn [122], and the most-reported adoption challenges in both surveys and the SLR are lack of training and misunderstanding of key concepts [122], [123] | [122], [123] | — |
| agile-86 | Kanban practitioners perceive it as easy to learn and useful, and the challenges they report are organisational support and culture, implementation difficulty, lack of training and misunderstanding of key concepts | moderate | 146 responses from a LeanKanban community survey, self-selected and experienced | [122] | — |
| agile-87 | Nearly all reported method transitions run from Scrum to Kanban or to a hybrid, and the stated reasons are problems experienced with Scrum | moderate | SLR of 38 studies; nearly all hybrid teams use flow rather than sprints | [124] | — |
| agile-88 | A sustainable workflow on a Kanban board depends on the relationship between replenishment rate, resource capacity and WIP limits, not on the WIP limit alone | moderate | Simulation scenarios, not a field measurement | [128] | — |
| agile-89 | Adopting a named scaling framework improves team effectiveness | folklore | agile-63 measures it across SAFe, LeSS, Scrum of Scrums, custom and none, and finds differences too small to matter | [89] | — |
| agile-90 | Agile scales by adding teams that each run the same team-level method | folklore | [125] problematises this linear composition with a longitudinal case in which agile and plan-driven practices were mutually enabling | [125] | — |
| agile-91 | In a longitudinal large-scale case, agile and plan-driven practices were mutually enabling rather than exclusive, self-managing and hierarchical teams coexisted, and the method did not scale by linear composition | moderate | One case study yielding nine propositions, not measured effects | [125] | — |
| agile-92 | Every developer values the daily stand-up | folklore | [116] surveys 221 developers and finds the average neutral and the majority polarised, with seniors and members of large teams most negative | [116] | — |
| agile-93 | Attitudes to the daily stand-up are driven positively by information sharing and problem solving, and negatively by status reporting to a manager and by meetings that are too frequent or too long | moderate | Grounded theory from 60 interviews and 79 observed meetings across 12 teams in four countries | [115] | — |
| agile-94 | Daily stand-ups relate positively to psychological safety, and through it to work satisfaction and perceived team performance | moderate | A two-wave survey of 318 agile employees and a student intervention of 58 against 50; the outcomes are perceptions | [117] | — |
| agile-95 | A mismatch between the agile practices a team enacts and the ones a developer needs lowers well-being in either direction, and frequent team feedback seeking amplifies the harm | moderate | 149 developers and 1,510 daily observations; well-being only, not performance | [118] | — |
| agile-96 | Distributed teams cannot run Scrum effectively | folklore | agile-16 finds distributed Scrum has no impact on project success in either direction | [19] | — |
| agile-97 | Agile's measured benefits are largest in software development | folklore | [88] finds effect sizes stronger outside software, in manufacturing, health care and logistics | [88] | — |
| agile-98 | Agile outperforms plan-driven development on every kind of project | folklore | [119] finds plan-driven methods performed better for routine development, and agile-65 finds agile leads on two of five success dimensions | [90], [119] | — |
| agile-99 | Agile projects outperformed plan-driven ones on innovative software development, and plan-driven projects outperformed agile on routine development | moderate | The same 332-member survey as agile-80 | [119] | — |
| agile-100 | Over six years and 1,969 practitioners at one large company, agile adoption grew more slowly than expected, no individual practice showed strong growth, and agile and non-agile practitioners agreed on the benefits and the problem areas | moderate | One company, self-declared agility; the ability to scale to large teams concerned all respondents | [126] | — |
| agile-101 | The scientifically confirmed evidence for agile's benefits is far smaller than its adoption suggests | moderate | A 2024 SLR with no citations yet, consistent with [1] from 2008 | [127] | — |
| agile-102 | Numerical anchors have a large effect on professionals' effort estimates, and neither lower numerical precision nor a low-credibility source reduces it | strong | Three experiments with 381 software professionals; even implausible anchors from low-credibility sources anchored | [129] | — |
| agile-103 | A workshop raising awareness of judgement biases reduced the anchoring effect on professionals from a large effect to a medium one and cut estimate variance threefold, without removing it | moderate | 410 developers in company settings; the reduction was mainly on the high anchor | [130] | — |
| agile-104 | Obsolete requirements shown alongside real ones trigger overestimation of roughly twice the percentage of obsolete requirements included | moderate | Six experiments, 461 students and practitioners, Bayesian analysis; the effect was smaller in the field than with students | [131] | — |
| agile-105 | A biased first impression of effort is stronger than later information pointing the other way, and instructing the estimator to forget the first information strengthens its effect | moderate | Four experiments; the recency effect was noticeable but weaker | [132] | — |
| agile-106 | The same professional estimating the same task on two occasions differs by a mean of 71 percent, with a correlation of 0.7 between the pairs | moderate | Seven experienced professionals, sixty tasks over three months, six estimated twice | [133] | — |
| agile-107 | Expert judgement was more accurate than formal estimation models in ten of sixteen studies, most often when the model was not calibrated to the organisation, and combining judgement with a model matched the best single method | strong | Review of sixteen studies to 2007; the combination result rests on four of them | [134] | — |
| agile-108 | Technically expert estimators are more optimistic than less technical ones, and narrow prediction intervals or fine-grained estimates do not indicate higher accuracy | moderate | A thesis analysing web-development project data and one experiment; the mechanism offered is bottom-up estimation leaving tasks out | [139] | — |
| agile-109 | Practitioners agree that user stories, a story template and quality guidelines such as INVEST improve their productivity and the quality of their deliverables | moderate | 182 survey responses and 21 interviews; perceived effectiveness, and the authors note no prior scientific evidence of actual effectiveness | [135] | — |
| agile-110 | A fall in user story quality is followed by more bugs within one to thirteen weeks, more rework and more delayed issues, with the lag depending on project length | moderate | Six agile open-source projects, automated quality scoring, time-lagged cross-correlation | [136] | — |
| agile-111 | Urgency, sprint-goal alignment and business value are the top criteria teams use to pick stories into a sprint, and a model tuned to a team's own history produced plans with more value and less delay risk | moderate | One bank, 4,841 sprints; the improvement is against the team's own historical plans | [138] | — |
| agile-112 | Retrospectives that inspect estimation statistics, such as the correlation between story points and actual effort and the consistency of relative estimates, improved teams' estimation capability | moderate | One organisation's experience over several retrospectives; no control | [140] | — |
| agile-113 | The use of sprints relates positively to product quality and to on-time and on-budget completion, while early and frequent user feedback appears to lengthen time-to-market; stage-gate principles relate negatively to speed and cost | moderate | Survey of 181 software developers; exploratory, self-reported performance | [137] | — |
| agile-114 | Scrum helps teams reach quality through collaboration, psychological safety, accountability and transparency plus iterative development and inspection, and fails to when the implementation is inconsistent, culture constrains it, the team is in tension, or end-users are inaccessible | moderate | 39 interviews and two case studies; qualitative, and project complexity aggravates every failure condition | [141] | — |

## Research log

| Pass | Date | Level reached | Queries | Added |
|---|---|---|---|---|
| 1 | 2026-08-24 | L1 | 7 | 52 claims, ungraded |
| 2 | 2026-08-24 | L2 | 4 | 52 claims graded, 10 claims added, 33 sources added |
| 3 | 2026-08-24 | L3 | 2 | 33 boundaries added, 3 claims added, 15 sources added |
| 4 | 2026-08-24 | L4 | 0 | 12 question mappings recorded; 22 of 30 in-scope questions flagged |
| 5 | 2026-09-11 | L4 | 6 | 31 claims added: 15 folklore and 16 keyable, 19 sources added. QUIZ-253 |
| 6 | 2026-09-11 | L4 | 2 | 13 keyable claims added, 13 sources added. QUIZ-254, Estimation & Planning to 19 |

### Queries already run

Verbatim, so a later pass can target what these did not reach.

- `agile software development practices outcomes empirical study`
- `Scrum adoption team productivity empirical study`
- `agile effort estimation planning poker story points accuracy empirical`
- `retrospective meetings software team process improvement empirical study`
- `large-scale agile transformation challenges success factors empirical study`
- `Kanban work in progress limits flow software teams empirical study`
- `Conway's law organizational structure mirrors software architecture empirical study`
- `group estimation planning poker versus individual expert judgement accuracy bias`
- `limiting work in progress improves throughput productivity software development teams`
- `retrospective action items implemented improve subsequent team performance software`
- `SAFe Scaled Agile Framework adoption reported outcomes benefits evaluation`
- `agile method effectiveness moderating factors project size complexity criticality context`
- `agile practices distributed versus colocated teams size boundary conditions effectiveness`
- `story points converted to hours estimation misconception agile teams empirical`
- `agile practitioners beliefs versus empirical evidence misconceptions software development`
- `velocity metric comparison between agile teams misuse productivity measure`
- `daily stand-up meeting perceived value versus problems empirical study software teams`
- `sprint retrospective practitioner perceptions versus measured outcomes team reflexivity software`
- `Kanban adoption misconceptions WIP limits challenges software teams empirical`
- `software effort estimation anchoring expert judgment bias experiment professionals`
- `sprint planning commitment reliability backlog refinement user story quality INVEST empirical`

## Open gaps

**Pass 4 was the mapping pass over `domain/src/agile_questions/`. The result is that 8 of the 30
in-scope questions trace to a graded claim and 22 do not.** Twelve `Questions` rows were recorded.
The remaining twenty-two are recorded below as prose, because a question resting on a `folklore`,
`contested` or `unsupported` claim cannot be recorded as a row — the validator rejects that shape by
design, and it is the shape this section exists to hold.

`team_member.ts` is the entry tier (mmr 250) and was not examined.

### Questions that key a claim this ledger contradicts

These are the substantive defects. They are not form problems and `sharpening-quiz-questions` will
not find them.

- **`enterprise_coach.ts#3` — Conway's Law, keyed without qualification.** The key states that an
  organisation of three siloed departments will produce an architecture mirroring those three silos.
  agile-45 (`moderate`) records that the mirroring of organisational structure onto system
  architecture applies to physical systems but *does not necessarily apply to software*, and that a
  task-level rather than team-level view is what realises the alignment. agile-46 (`moderate`) finds
  open-source projects largely do not obey Conway's Law at all. The defensible version of this
  question is narrower: agile-44 (`moderate`) supports the alignment specifically in geographically
  distributed development, and identifies integration as where it breaks down first. As written the
  question keys the general claim, which is the one the evidence qualifies.
- **`agile_coach.ts#4` — the Cone of Uncertainty, and a magnitude with nothing behind it.** The key
  cites the Cone and the partial-credit answer asserts that estimates made now can be out by a
  factor of four. Fourteen queries across four passes have returned nothing establishing those
  magnitudes. This is the worse half of the problem: a partial-credit answer that awards points for
  a specific quantitative figure the ledger cannot source. Related claims cut against it rather than
  for it — agile-21 is `contested` on whether underestimation even dominates, and [55] and [57]
  found group estimates unbiased with the typical task on target.
- **`enterprise_coach.ts#6` — LeSS against SAFe, framed as a choice that matters.** The descriptive
  half of the key is accurate: LeSS scales Scrum with minimal added structure where SAFe adds
  considerably more, which matches the account in agile-43. The prescriptive framing is what
  agile-63 (`strong`) undercuts — across 15,078 team members in 4,013 teams the choice among SAFe,
  LeSS, Scrum of Scrums, a custom method and none produced differences too small to have practical
  significance [89]. A question asking which to pick implies a difference the best-powered study of
  the question could not detect.
- **`enterprise_coach.ts#9` — fixed 2026-08-30 by QUIZ-065.** It now asks what predicts
  transformation success and keys agile-37. The original defect, kept because it is the useful
  part: the key argued that
  complex work resists upfront annual planning and that empiricism means inspecting and adapting
  instead. The inspect-and-adapt claim in this ledger is agile-09, graded `unsupported` and barred
  from every role. Nothing else supports the specific mechanism. The claim is plausible and may well
  be true; it is simply not established here.
- **`scrum_master.ts#6` — fixed 2026-08-30 by QUIZ-065.** The question now keys agile-07 directly:
  it asks what affects agility more, and the key is the practices chosen rather than the method. The
  original defect, kept here because it is the useful part: the key asserted a method-to-context
  fit that no claim measures. agile-07 (`moderate`) points the other way: no method guarantees or
  prevents agility, and the selection of *practices* affects the degree of agility more strongly
  than the choice of method. agile-63 says the same thing one level up.
- **`enterprise_coach.ts#4` — fixed 2026-08-30 by QUIZ-065.** It now asks what restructuring
  requires in order to work and keys agile-40. The original defect: nothing supported feature teams
  outperforming, and agile-40 (`moderate`) reports the opposite pressure: in large-scale
  transformation team interchangeability can be limited and specialisation may be required.

### Correction to a flag carried since pass 2

**`scrum_master.ts#1` is fine and the previous two passes were wrong about it.** Passes 2 and 3
recorded that this question keys "the bottleneck-exposure rationale, which agile-32 shows is the
half of the WIP story the measurements do not support." Reading the options rather than the topic
label shows that is not what it keys. The key is that a WIP limit caps what each stage may hold so
the queue becomes visible, and the partial-credit answer is that it forces work to finish before
more is pulled. Neither asserts that lowering WIP raises productivity, which is the claim agile-32
qualifies. Visibility and flow of work are two of the four Kanban benefits agile-33 grades `strong`.
The question is now recorded against agile-33 and agile-31.

### Questions with no claim either way

Uncovered, but not contradicted. Most are definitional and several are legitimately out of this
ledger's scope.

- **The four DORA questions were rewritten in place by QUIZ-252 on 2026-09-11**, because
  devops owns that subject under ADR 0003. `scrum_master.ts#4` now keys agile-56, `agile_coach.ts#1`
  agile-41, `agile_coach.ts#2` agile-27 and `agile_coach.ts#7` agile-65.
- **Definitional, and reasonable to leave as recall** — `scrum_master.ts#3` (lead time against cycle
  time), `scrum_master.ts#10` (the four Manifesto values), `agile_coach.ts#5` (impediment against
  behavioural pattern).
- **Named gaps, unchanged from pass 3** — `scrum_master.ts#5` (burndown), `scrum_master.ts#8`
  (INVEST and story quality), `scrum_master.ts#9` (backlog refinement), `agile_coach.ts#9`
  (Definition of Ready), `enterprise_coach.ts#5` (OKRs), `enterprise_coach.ts#8` (velocity as a
  cross-team measure).

**Velocity and burndown remain the largest gap, and pass 4 sharpens why.** Two questions key them —
`scrum_master.ts#5` on what a burndown shows and `enterprise_coach.ts#8` on velocity not being
comparable between teams and inflating once targeted. Fourteen queries have established nothing
about what either instrument predicts. The velocity key is the more exposed of the two: it asserts a
Goodhart-style inflation effect by analogy rather than from any measurement in this ledger. A
dedicated pass should query burndown and velocity as *instruments* — what they predict, and whether
targeting them changes them — rather than as Scrum artefacts, which is how earlier queries were
phrased and why they returned process descriptions instead.

### One question keys a practitioner model with no research behind it

**`agile_coach.ts#8` keys Lencioni's five dysfunctions of a team.** Fourteen queries have never
returned it, because it is a consultancy model rather than a research finding. The researched
analogue is psychological safety, which `agile_coach.ts#3` already keys. Before this question can be
defended it needs a query of its own, and the honest expectation is that it grades `folklore` — in
which case the pyramid becomes distractor material rather than a key.

**`agile_coach.ts#3` is the near-miss worth revisiting.** It keys low psychological safety as the
reason retrospectives stay polite, which is plausible and is where the devops ledger's evidence
sits. But the intervention this ledger measures is different: agile-25 (`strong`) establishes that
holding retrospectives does not by itself produce deeper reflection, and agile-28 (`strong`,
including a randomised controlled experiment) establishes that structured formats and scaffolding
that prompt justification and critique raise both participation and measured depth. On this
ledger's own evidence the better-supported answer to a shallow retrospective is *structure*, not
diagnosis of the team's safety. Worth reworking so the two are distinguishable rather than merged.

### Coverage of the ledger, seen from the other direction

Fifty-six claims are graded `strong` or `moderate` and only eight carry a question. The validator
warns on each of the remaining forty-eight. Most of that gap is real and expected — a ten-question
tier cannot cover sixty-five claims — but three clusters are well-established, directly testable,
and entirely absent from the bank:

- **agile-64 and agile-65**, which split the outcome question. Agile has medium-to-large effects on
  performance and innovative behaviour and only small effects on satisfaction, strain and commitment
  [88], and leads traditional management on two of five success dimensions rather than across the
  board [90]. Nothing in the bank distinguishes which outcome is being claimed.
- **agile-25, agile-27 and agile-28**, the retrospective cluster, all `strong`. Only agile-59 is
  covered, through `scrum_master.ts#7`. That teams collect project data and then run retrospectives
  from memory and anecdote (agile-27) is a good scenario and is untested anywhere in the bank.
- **agile-37, agile-38 and agile-39**, the transformation cluster, all `strong`, and the whole of
  `enterprise_coach.ts` is the tier that should be testing them.

### Folklore was the binding constraint on authoring, and QUIZ-253 paid it

agile-55 was the only `folklore` claim in seventy until 2026-09-11. Pass 5 queried the disconnect
rather than the subject, as `evidence-based-practice-questions` prescribes, and added fifteen
folklore rows with the measurement that stands against each: four in Estimation & Planning
(agile-71, -73, -75, -76), three in Retrospectives & Improvement (-78, -79, -83), two in Flow &
Work-in-Progress (-84, -85), two more in Scaling & Transformation (-89, -90), two in Teams, Autonomy
& Safety (-92, -96) and two in Outcomes & Method Effect (-97, -98). Every line now holds at least
two, which is what E21's authoring rounds need.

Two of the four candidates named by pass 3 were taken (the scaling framework, and benefits strongest
in software). The planning-poker-beats-experts belief is still uncaptured as a row and agile-61 still
corrects it. The Scrum-events belief was not queried.

### The devops boundary is now blocking, not merely open

Four questions in this bank key DORA metrics and a fifth keys technical excellence. Both ledgers can
claim them and neither owns them, so those five are currently mapped in neither. Pass 3 added
evidence bearing on the same seam: Barros [94] reports a competing dynamic between team autonomy and
psychological safety, which is the tension the unresolved `devops-13` against `devops-14` dispute
turns on, and agile-56 adds that at scale autonomy is partly traded away on purpose. The proposed
rule is unchanged and now needs a decision rather than a restatement: devops owns claims about
delivery outcomes measured on the DORA metrics; agile owns claims about team process and framework
adoption; cross-reference where a question spans both.

### What comes next

This area is at L4 and the research ladder is finished. There are only two things left to do with
it, and they are different kinds of work:

1. **Author or revise questions (step 6 of the skill), one tier file per invocation, only when
   asked.** The six contradicted questions above are the queue, in that order. This has never been
   requested and must not be started without an explicit request.
2. **A targeted research pass on the named gaps** — burndown and velocity as instruments, Definition
   of Ready and Definition of Done, and OKRs — plus a folklore-confirming pass on the six
   candidates. That work does not advance maturity; it fills holes at the level already reached.

**Validator note, now load-bearing.** `countQuestions` in `validate-ledger.mjs` hard-excludes only
`rookie.ts`. For this area the entry tier is `team_member.ts`, so the exclusion does not fire and a
reference to an out-of-scope entry-tier question would be silently accepted. It did not bite this
pass because no `team_member.ts` rows were written, but it is now the only thing standing between a
scope error and a passing validation. The same generalisation is outstanding for `code_quality`
(`code_reviewer.ts`) and `software_testing` (`junior_tester.ts`).

## Sources

1. [Empirical studies of agile software development: A systematic review](https://consensus.app/papers/details/8578816aaa175f18b3fd6388b4ec9d82/?utm_source=claude_desktop) (T. Dybå et al., 2008, 1267 citations, Inf. Softw. Technol., DOI: 10.1016/j.infsof.2008.01.006)
2. [Does Agile work? - A quantitative analysis of agile project success](https://consensus.app/papers/details/c9fe02e67dd9531c867d34c0746d6318/?utm_source=claude_desktop) (Pedro Serrador et al., 2015, 746 citations, International Journal of Project Management, DOI: 10.1016/j.ijproman.2015.01.006)
3. [Perceived impact of agile principles: Insights from a survey-based study on agile software development project success](https://consensus.app/papers/details/b8995210a398585896726d2cc151f1f0/?utm_source=claude_desktop) (Yulianus Palopak et al., 2024, 9 citations, Inf. Softw. Technol., DOI: 10.1016/j.infsof.2024.107552)
4. [Factors Affecting Agile Software Project Success](https://consensus.app/papers/details/d507dd099b6f5dd6b83679b97cc145da/?utm_source=claude_desktop) (Burcu Binboga et al., 2024, 21 citations, IEEE Access, DOI: 10.1109/access.2024.3384410)
5. [Agile practices and performance: Examining the role of psychological empowerment](https://consensus.app/papers/details/e4493a0cf78b5774b5b9fd2c05600fce/?utm_source=claude_desktop) (Mohsin Malik et al., 2020, 226 citations, International Journal of Project Management, DOI: 10.1016/j.ijproman.2020.09.002)
6. [Exploring the role of agile practices on information systems development success: a sufficient and necessary condition analysis](https://consensus.app/papers/details/ae57d596130a5b259473d1c63c210ea3/?utm_source=claude_desktop) (Soumya Prakash Rath et al., 2026, 0 citations, The TQM Journal, DOI: 10.1108/tqm-05-2025-0302)
7. [The Impact of Agile Development Practices on Project Outcomes](https://consensus.app/papers/details/a94c21825f995257b8090751a2e3ccfa/?utm_source=claude_desktop) (Dipendra Ghimire et al., 2022, 31 citations, Softw., DOI: 10.3390/software1030012)
8. [The Impact of Agile Principles and Practices on Large-Scale Software Development Projects: A Multiple-Case Study of Two Projects at Ericsson](https://consensus.app/papers/details/404a365daa0a5ae4ad0c47af54f3dd41/?utm_source=claude_desktop) (L. Lagerberg et al., 2013, 81 citations, 2013 ACM / IEEE International Symposium on Empirical Software Engineering and Measurement, DOI: 10.1109/esem.2013.53)
9. [What Makes Agile Software Development Agile?](https://consensus.app/papers/details/0b998031fef7528c816de75168fdbf49/?utm_source=claude_desktop) (M. Kuhrmann et al., 2021, 76 citations, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2021.3099532)
10. [Agile requirements engineering practices and challenges: an empirical study](https://consensus.app/papers/details/e359202561075b9eb2992d25dbfa6ed5/?utm_source=claude_desktop) (B. Ramesh et al., 2007, 422 citations, Information Systems Journal, DOI: 10.1111/j.1365-2575.2007.00259.x)
11. [Empirical Study of Agile Software Development Methodologies: A Comparative Analysis](https://consensus.app/papers/details/0aea1cad42d151ca828da1952ac24df4/?utm_source=claude_desktop) (G. Matharu et al., 2015, 190 citations, ACM SIGSOFT Softw. Eng. Notes, DOI: 10.1145/2693208.2693233)
12. [How Agile Practices Impact Customer Responsiveness and Development Success: A Field Study](https://consensus.app/papers/details/c771b0ba30ad5dc396dde29920112ffa/?utm_source=claude_desktop) (Jan Recker et al., 2017, 72 citations, Project Management Journal, DOI: 10.1177/875697281704800208)
13. [The Business Value and the Dark Sides of Agile Software Development Methodologies : Theoretical Foundations and Empirical Evidence](https://consensus.app/papers/details/2f581c84dbb25ebd8e32ffceb90b6103/?utm_source=claude_desktop) (Jan-Niklas Meckenstock, 2026, 0 citations, Unknown Journal, DOI: 10.20378/irb-113764)
14. [Does management support drive sustained agile usage? a serial mediation model and cIPMA perspective](https://consensus.app/papers/details/5762fcde31ef50b0958e4e08f56d9641/?utm_source=claude_desktop) (U. Wijesinghe et al., 2025, 7 citations, PLOS ONE, DOI: 10.1371/journal.pone.0316538)
15. [A Theory of Scrum Team Effectiveness](https://consensus.app/papers/details/788f7fd5186f5903a4b30b38aea5372c/?utm_source=claude_desktop) (Christiaan Verwijs et al., 2021, 66 citations, ACM Transactions on Software Engineering and Methodology, DOI: 10.1145/3571849)
16. [Interpretative case studies on agile team productivity and management](https://consensus.app/papers/details/96f5235d099456939e20dcd51c4a0f5e/?utm_source=claude_desktop) (C. Melo et al., 2013, 183 citations, Inf. Softw. Technol., DOI: 10.1016/j.infsof.2012.09.004)
17. [Mastering scrum with a focus on team maturity and key components of scrum](https://consensus.app/papers/details/f0c1a2c9c9da5b69bdfee68c989d9e24/?utm_source=claude_desktop) (M. Kadenic et al., 2022, 53 citations, Inf. Softw. Technol., DOI: 10.1016/j.infsof.2022.107079)
18. [SCRUM and Productivity in Software Projects: A Systematic Literature Review](https://consensus.app/papers/details/2030c35311f95cf39c4b4a9140264b92/?utm_source=claude_desktop) (Elisa S. F. Cardozo et al., 2010, 66 citations, Unknown Journal, DOI: 10.14236/ewic/ease2010.16)
19. [Distributed Scrum: A Case Meta-analysis](https://consensus.app/papers/details/a9e8aa75e07656c5a09eefe3ddcf612e/?utm_source=claude_desktop) (Ronnie de Souza Santos et al., 2023, 7 citations, ACM Computing Surveys, DOI: 10.1145/3626519)
20. [An Update on Effort Estimation in Agile Software Development: A Systematic Literature Review](https://consensus.app/papers/details/5ea735a8094057489ca235eb34dd73e7/?utm_source=claude_desktop) (M. Fernández-Diego et al., 2020, 84 citations, IEEE Access, DOI: 10.1109/access.2020.3021664)
21. [On using planning poker for estimating user stories](https://consensus.app/papers/details/74a11f62a54d5733952f39f78744f519/?utm_source=claude_desktop) (V. Mahnic et al., 2012, 170 citations, J. Syst. Softw., DOI: 10.1016/j.jss.2012.04.005)
22. [An empirical study of using planning poker for user story estimation](https://consensus.app/papers/details/efe6dece117e5568920213715acf6bb3/?utm_source=claude_desktop) (Nils Christian Haugen, 2006, 143 citations, AGILE 2006 (AGILE'06), DOI: 10.1109/agile.2006.16)
23. [Effort estimation in agile software development: a systematic literature review](https://consensus.app/papers/details/15ecb74d00505aef90076261f2d41a05/?utm_source=claude_desktop) (M. Usman et al., 2014, 124 citations, Proceedings of the 10th International Conference on Predictive Models in Software Engineering, DOI: 10.1145/2639490.2639503)
24. [Effort estimation in agile software development: a survey on the state of the practice](https://consensus.app/papers/details/1643717fd47654b799fa30b15668caef/?utm_source=claude_desktop) (M. Usman et al., 2015, 102 citations, Proceedings of the 19th International Conference on Evaluation and Assessment in Software Engineering, DOI: 10.1145/2745802.2745813)
25. [Estimating Efforts for Various Activities in Agile Software Development: An Empirical Study](https://consensus.app/papers/details/a5b395caa09b51b9a927fae5d9f04ffb/?utm_source=claude_desktop) (Lan Cao, 2022, 9 citations, IEEE Access, DOI: 10.1109/access.2022.3196923)
26. [Agile Effort Estimation: Comparing the Accuracy and Efficiency of Planning Poker, Bucket System, and Affinity Estimation methods](https://consensus.app/papers/details/c67a8162c9a45a2ba6542c4af1d5c126/?utm_source=claude_desktop) (Marko Pozenel et al., 2023, 9 citations, ArXiv, DOI: 10.1142/s021819402350064x)
27. [A Comparative Study of the Accuracy and Efficiency of Wideband Delphi and Planning Poker Software Effort Estimation Techniques](https://consensus.app/papers/details/a1ea45f324db5daa9e5256c8f48667f1/?utm_source=claude_desktop) (M. Mateen et al., 2023, 4 citations, 2023 International Conference on IT and Industrial Technologies (ICIT), DOI: 10.1109/icit59216.2023.10335782)
28. [Game-based Sprint retrospectives: multiple action research](https://consensus.app/papers/details/6d1865aa62c0569d944bf709e3ad97d4/?utm_source=claude_desktop) (Adam Przybyłek et al., 2021, 45 citations, Empirical Software Engineering, DOI: 10.1007/s10664-021-10043-z)
29. [Reflection in Agile Retrospectives](https://consensus.app/papers/details/d66b441a04e75c2389ca716ead806073/?utm_source=claude_desktop) (Yanti Andriyani et al., 2017, 42 citations, Unknown Journal, DOI: 10.1007/978-3-319-57633-6_1)
30. [Recurring opinions or productive improvements—what agile teams actually discuss in retrospectives](https://consensus.app/papers/details/e2b7f2f3907d59038f938a439bf69976/?utm_source=claude_desktop) (Timo O. A. Lehtinen et al., 2016, 27 citations, Empirical Software Engineering, DOI: 10.1007/s10664-016-9464-2)
31. [Exploring Retrospective Meeting Practices and the Use of Data in Agile Teams](https://consensus.app/papers/details/5dc47ec788b15574bb8e00c0f61f5b55/?utm_source=claude_desktop) (Alessandra Maciel Paz Milani et al., 2025, 4 citations, 2025 IEEE/ACM 18th International Conference on Cooperative and Human Aspects of Software Engineering (CHASE), DOI: 10.1109/chase66643.2025.00022)
32. [Experience vs Data: A Case for More Data-informed Retrospective Activities](https://consensus.app/papers/details/09f7dde72c55591d88e35f755f0b90f0/?utm_source=claude_desktop) (Christoph Matthies et al., 2021, 10 citations, ArXiv, DOI: 10.1007/978-3-030-67084-9_8)
33. [Improving Agile Retrospectives through Metacognitive Scaffolding](https://consensus.app/papers/details/89b620859b3e5893b9bdebf477f96579/?utm_source=claude_desktop) (Ahsun Tariq et al., 2025, 2 citations, Proceedings of the 56th ACM Technical Symposium on Computer Science Education V. 1, DOI: 10.1145/3641554.3701927)
34. [Realizing the potential of retrospectives with team reflexivity : an intervention study to improve reflection and planning in evaluation meetings of Scrum teams](https://consensus.app/papers/details/e288a4466a3551ae99967eba8709ac99/?utm_source=claude_desktop) (C. Patzak, 2018, 0 citations, Unknown Journal)
35. [An Empirical Study of the Content and Quality of Sprint Retrospectives in Undergraduate Team Software Projects](https://consensus.app/papers/details/3d6e05765f0657a7ac47d2d8af3e8c0f/?utm_source=claude_desktop) (C. Hundhausen et al., 2024, 6 citations, 2024 IEEE/ACM 46th International Conference on Software Engineering: Software Engineering Education and Training (ICSE-SEET), DOI: 10.1145/3639474.3640074)
36. [An empirical study of WIP in kanban teams](https://consensus.app/papers/details/f77f0f84dfe15608aad8413e6d2d03fb/?utm_source=claude_desktop) (Dag I.K. Sjøberg, 2018, 6 citations, Proceedings of the 12th ACM/IEEE International Symposium on Empirical Software Engineering and Measurement, DOI: 10.1145/3239235.3239238)
37. [On the benefits and challenges of using kanban in software engineering: a structured synthesis study](https://consensus.app/papers/details/ef10901e768255c9883448de6d62d1a9/?utm_source=claude_desktop) (Paulo Santos et al., 2018, 26 citations, Journal of Software Engineering Research and Development, DOI: 10.1186/s40411-018-0057-1)
38. [Kanban in software engineering: A systematic mapping study](https://consensus.app/papers/details/d382177c1ff858c4aaceb3b0313faef3/?utm_source=claude_desktop) (M. Ahmad et al., 2018, 122 citations, J. Syst. Softw., DOI: 10.1016/j.jss.2017.11.045)
39. [The kanban approach, between agility and leanness: a systematic review](https://consensus.app/papers/details/bc2f141127b55cea867356ce639eed3a/?utm_source=claude_desktop) (Osama Al-Baik et al., 2015, 66 citations, Empirical Software Engineering, DOI: 10.1007/s10664-014-9340-x)
40. [Scaling Kanban for Software Development in a Multisite Organization: Challenges and Potential Solutions](https://consensus.app/papers/details/cb6a0cdc236c5e819713095e2932a635/?utm_source=claude_desktop) (Nirnaya Tripathi et al., 2015, 25 citations, Unknown Journal, DOI: 10.1007/978-3-319-18612-2_15)
41. [Challenges and success factors for large-scale agile transformations: A systematic literature review](https://consensus.app/papers/details/09caf9809b345639a8d4ff80e269746e/?utm_source=claude_desktop) (Kim-Karol Dikert et al., 2016, 805 citations, J. Syst. Softw., DOI: 10.1016/j.jss.2016.06.013)
42. [Scaling agile in large organizations: Practices, challenges, and success factors](https://consensus.app/papers/details/21c6286584e555db9230b96dfb981b0d/?utm_source=claude_desktop) (Martin Kalenda et al., 2018, 190 citations, Journal of Software: Evolution and Process, DOI: 10.1002/smr.1954)
43. [Comparing Methods for Large-Scale Agile Software Development: A Systematic Literature Review](https://consensus.app/papers/details/b8499e5b9939500c9e6312159b24d89d/?utm_source=claude_desktop) (Henry Edison et al., 2022, 161 citations, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2021.3069039)
44. [Large-scale agile transformation at Ericsson: a case study](https://consensus.app/papers/details/3f3fe545a09855f79c5361c27b0c222b/?utm_source=claude_desktop) (M. Paasivaara et al., 2018, 156 citations, Empirical Software Engineering, DOI: 10.1007/s10664-017-9555-8)
45. [From transformation to normalisation: An exploratory study of a large-scale agile transformation](https://consensus.app/papers/details/5c18b686672f5c0783fa28d32a2f5f91/?utm_source=claude_desktop) (N. Carroll et al., 2023, 49 citations, Journal of Information Technology, DOI: 10.1177/02683962231164428)
46. [Is agile the latest management fad? A review of success factors of agile transformations](https://consensus.app/papers/details/84a9be21509b518c895e5fe57d93af5a/?utm_source=claude_desktop) (Dag Näslund et al., 2020, 30 citations, International Journal of Quality and Service Sciences, DOI: 10.1108/ijqss-12-2019-0142)
47. [Challenges of scaling agile in large enterprises and implications for project management](https://consensus.app/papers/details/aa2a5687b27f52eaa717484e65e5fa0a/?utm_source=claude_desktop) (Ewa Sońta-Drączkowska et al., 2024, 19 citations, International Journal of Managing Projects in Business, DOI: 10.1108/ijmpb-11-2023-0244)
48. [Splitting the organization and integrating the code: Conway's law revisited](https://consensus.app/papers/details/6727b172e142569bb27d25451df6d455/?utm_source=claude_desktop) (J. Herbsleb et al., 1999, 549 citations, Proceedings of the 1999 International Conference on Software Engineering (IEEE Cat. No.99CB37002), DOI: 10.1145/302405.302455)
49. [Conway's Law Revisited: The Evidence for a Task-Based Perspective](https://consensus.app/papers/details/5e50db105dda5d06884bb5632264ee61/?utm_source=claude_desktop) (Irwin Kwan et al., 2011, 40 citations, IEEE Software, DOI: 10.1109/ms.2012.3)
50. [How to Verify Conway’s Law for Open Source Projects](https://consensus.app/papers/details/ab7b64ce3c8c5d29a7d23a6609e4f48f/?utm_source=claude_desktop) (M. Kamola, 2019, 8 citations, IEEE Access, DOI: 10.1109/access.2019.2905671)
51. [Empirical study of communication structures and barriers in geographically distributed teams](https://consensus.app/papers/details/521bdec4a47c5718ba1fd9de6e29b8f1/?utm_source=claude_desktop) (Muneera Bano et al., 2016, 18 citations, IET Softw., DOI: 10.1049/iet-sen.2015.0112)
52. [On the Relationship Between Organizational Structure Patterns and Architecture in Agile Teams](https://consensus.app/papers/details/9127e732b852507892c2bacf8b2cd1f9/?utm_source=claude_desktop) (D. Tamburri et al., 2023, 10 citations, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2022.3150415)
53. [Impact of Communication Structure on System Design: Towards a Controlled Test of Conway's Law](https://consensus.app/papers/details/3b8affa5ea325c389b7ecad6a605b1c1/?utm_source=claude_desktop) (K. L. Blatter et al., 2013, 4 citations, 2013 3rd International Workshop on Replication in Empirical Software Engineering Research, DOI: 10.1109/reser.2013.13)
54. [Relationships Between Communication Structure and Software Architecture: An Empirical Investigation of the Conway's Law at the Federal University of Pernambuco](https://consensus.app/papers/details/33d1573b98595615a3e1404ef66a717a/?utm_source=claude_desktop) (Anderson M. De Santana et al., 2013, 11 citations, 2013 3rd International Workshop on Replication in Empirical Software Engineering Research, DOI: 10.1109/reser.2013.18)
55. [Using planning poker for combining expert estimates in software projects](https://consensus.app/papers/details/3d4ee5cf55705ea88f20dd2d73b1b46d/?utm_source=claude_desktop) (Kjetil Moløkken-Østvold et al., 2008, 109 citations, J. Syst. Softw., DOI: 10.1016/j.jss.2008.03.058)
56. [Combining Estimates with Planning Poker--An Empirical Study](https://consensus.app/papers/details/38ac2137f48251e6888ff5420cab686a/?utm_source=claude_desktop) (Kjetil Moløkken-Østvold et al., 2007, 38 citations, 2007 Australian Software Engineering Conference (ASWEC 07), DOI: 10.1109/aswec.2007.15)
57. [Group Processes in Software Effort Estimation](https://consensus.app/papers/details/4c16f1c1aeb55587afebf06c76f25e4a/?utm_source=claude_desktop) (Kjetil Moløkken-Østvold et al., 2004, 75 citations, Empirical Software Engineering, DOI: 10.1023/b:emse.0000039882.39206.5a)
58. [Planning Poker in cost estimation in Agile methods: Averaging Vs. Consensus](https://consensus.app/papers/details/ad3482a6a6045a7e9fa38dc3c14bc75b/?utm_source=claude_desktop) (T. Gandomani et al., 2019, 25 citations, 2019 5th Conference on Knowledge Based Engineering and Innovation (KBEI), DOI: 10.1109/kbei.2019.8734960)
59. [A case study research on software cost estimation using experts estimates, Wideband Delphi, and Planning Poker technique](https://consensus.app/papers/details/4e4b2d86790758eb95cb74e46f5f8cc1/?utm_source=claude_desktop) (T. Gandomani et al., 2014, 20 citations, Unknown Journal)
60. [A Comparative Analysis of Popular Software Effort Estimation Techniques](https://consensus.app/papers/details/fb794b13bc4a572fbaba37662a140318/?utm_source=claude_desktop) (M. Awais et al., 2023, 1 citations, 2023 International Conference on IT and Industrial Technologies (ICIT), DOI: 10.1109/icit59216.2023.10335868)
61. [A comparison of the planning poker and team estimation game: a case study in software development capstone project course](https://consensus.app/papers/details/a1a43c54e9cc5a24b7304cb38c929239/?utm_source=claude_desktop) (Marko Poženel et al., 2019, 5 citations, International Journal of Engineering Education)
62. [Changes to team autonomy in large-scale software development: a multiple case study of Scaled Agile Framework (SAFe) implementations](https://consensus.app/papers/details/791e811a9cb9530d83db5b9ef6442a09/?utm_source=claude_desktop) (Tomas Gustavsson et al., 2022, 26 citations, International Journal of Information Systems and Project Management, DOI: 10.12821/ijispm100102)
63. [The Benefits and Challenges of Planning Poker in Software Development: Comparison Between Theory and Practice](https://consensus.app/papers/details/a72234aeffed5e469f037609d8b105e2/?utm_source=claude_desktop) (Zhaoyang Zhang, 2017, 2 citations, Unknown Journal)
64. [Issues in the Adoption of the Scaled Agile Framework](https://consensus.app/papers/details/c95f0b7ce1c05fe5ab740d726cf8f3f5/?utm_source=claude_desktop) (P. Ciancarini et al., 2022, 22 citations, 2022 IEEE/ACM 44th International Conference on Software Engineering: Software Engineering in Practice (ICSE-SEIP), DOI: 10.1145/3510457.3513028)
65. [Playing Planning Poker in Crowds: Human Computation of Software Effort Estimates](https://consensus.app/papers/details/d5b1712b40c95ffb9f5a44b470a150b3/?utm_source=claude_desktop) (Mohammed Alhamed et al., 2021, 16 citations, 2021 IEEE/ACM 43rd International Conference on Software Engineering (ICSE), DOI: 10.1109/icse43902.2021.00014)
66. [Does Limit on Work-In-Progress (WIP) in Software Development Matter?](https://consensus.app/papers/details/a33a1767572c503f82dc52da000768ae/?utm_source=claude_desktop) (T. Skeie, 2014, 4 citations, Unknown Journal)
67. [Lean Software Management: BBC Worldwide Case Study](https://consensus.app/papers/details/3b368f94256d5e2ba96470a4c8aba00e/?utm_source=claude_desktop) (Peter J. Middleton et al., 2012, 119 citations, IEEE Transactions on Engineering Management, DOI: 10.1109/tem.2010.2081675)
68. [Lean principles, learning, and knowledge work: Evidence from a software services provider](https://consensus.app/papers/details/a4bf28a09c3b50cbb3cde1a28a8abf1d/?utm_source=claude_desktop) (Bradley R. Staats et al., 2011, 384 citations, Journal of Operations Management, DOI: 10.1016/j.jom.2010.11.005)
69. [Making Architecture Visible to Improve Flow Management in Lean Software Development](https://consensus.app/papers/details/f5d6469710be5c8ba1aceda79e5cfcbf/?utm_source=claude_desktop) (R. Nord et al., 2012, 43 citations, IEEE Software, DOI: 10.1109/ms.2012.109)
70. [Simulation of software maintenance process, with and without a work‐in‐process limit](https://consensus.app/papers/details/38a74fb0918a5dd78163997b5f55850b/?utm_source=claude_desktop) (G. Concas et al., 2013, 32 citations, Journal of Software: Evolution and Process, DOI: 10.1002/smr.1599)
71. [An Approach to Optimizing Kanban Board Workflow and Shortening the Project Management Plan](https://consensus.app/papers/details/338fc6bd282255c8be4234bb001b26cc/?utm_source=claude_desktop) (Nadja Damij et al., 2021, 16 citations, IEEE Transactions on Engineering Management, DOI: 10.1109/tem.2021.3120984)
72. [Systems Thinking Approach to Implementing Kanban: A case study](https://consensus.app/papers/details/39371d1ed2df5bd384890e3b7a03dbb2/?utm_source=claude_desktop) (Mali Senapathi et al., 2020, 31 citations, Journal of Software: Evolution and Process, DOI: 10.1002/smr.2322)
73. [The impact of project retrospectives on process improvement initiatives: A case study](https://consensus.app/papers/details/c783ac72b9ad57b296b9380c54914636/?utm_source=claude_desktop) (D. Hayes et al., 2011, 1 citations, 2011 IEEE Long Island Systems, Applications and Technology Conference, DOI: 10.1109/lisat.2011.5784234)
74. [Agile Retrospectives: An Empirical Study of Characteristics and Organizational Learning](https://consensus.app/papers/details/9dad69e7fa9b5c0599d40fd2b05fa6c7/?utm_source=claude_desktop) (Alf Magnus Stålesen et al., 2015, 3 citations, Unknown Journal)
75. [Retrospector: Rapid collaborative reflection to improve collaborative practices](https://consensus.app/papers/details/efccf9638730524d846f89b696ab9031/?utm_source=claude_desktop) (Soya Park et al., 2023, 11 citations, Proceedings of the ACM on Human-Computer Interaction, DOI: 10.1145/3610084)
76. [Behavior-Driven Dynamics in Agile Development: The Effect of Fast Feedback on Teams](https://consensus.app/papers/details/cae806ada749576a8a70a842e8646e71/?utm_source=claude_desktop) (Fabian Kortum et al., 2019, 20 citations, 2019 IEEE/ACM International Conference on Software and System Processes (ICSSP), DOI: 10.1109/icssp.2019.00015)
77. [Learning in the Large - An Exploratory Study of Retrospectives in Large-Scale Agile Development](https://consensus.app/papers/details/462e565b0119532e8602670fff9def11/?utm_source=claude_desktop) (Torgeir Dingsøyr et al., 2018, 23 citations, ArXiv, DOI: 10.1007/978-3-319-91602-6_13)
78. [The Role of the Retrospective Meetings in Detecting, Refactoring and Monitoring Community Smells: A Qualitative Study](https://consensus.app/papers/details/5d4d0892ea7b5395ab7d3466a804648d/?utm_source=claude_desktop) (Carlos Dantas et al., 2025, 0 citations, 2025 IEEE/ACM 18th International Conference on Cooperative and Human Aspects of Software Engineering (CHASE), DOI: 10.1109/chase66643.2025.00021)
79. [Why Do Organizations Adopt Agile Scaling Frameworks?: A Survey of Practitioners](https://consensus.app/papers/details/803b4941510253c9bb67a7a47db4f224/?utm_source=claude_desktop) (Abheeshta Putta et al., 2021, 16 citations, Proceedings of the 15th ACM / IEEE International Symposium on Empirical Software Engineering and Measurement (ESEM), DOI: 10.1145/3475716.3475788)
80. [Benefits and Challenges of Adopting SAFe - An Empirical Survey](https://consensus.app/papers/details/93283663a9bf5646b51f363d6f0354ba/?utm_source=claude_desktop) (Abheeshta Putta et al., 2021, 10 citations, Unknown Journal, DOI: 10.1007/978-3-030-78098-2_11)
81. [Benefits and Challenges of Adopting the Scaled Agile Framework (SAFe): Preliminary Results from a Multivocal Literature Review](https://consensus.app/papers/details/1a0ca28ff22d5d20a402f0a456378ed1/?utm_source=claude_desktop) (Abheeshta Putta et al., 2018, 64 citations, Unknown Journal, DOI: 10.1007/978-3-030-03673-7_24)
82. [Perceived Impacts of Using the Scaled Agile Framework for Large-Scale Agile Software Development](https://consensus.app/papers/details/116966979009578aa9c6095ccda33142/?utm_source=claude_desktop) (Tomas Gustavsson et al., 2019, 6 citations, Unknown Journal)
83. [SAFe Adoptions in Finland: A Survey Research](https://consensus.app/papers/details/f2a353878b825639a5bbe7c791e78dc1/?utm_source=claude_desktop) (M. Laanti et al., 2019, 22 citations, Unknown Journal, DOI: 10.1007/978-3-030-30126-2_10)
84. [Adopting SAFe to Scale Agile in a Globally Distributed Organization](https://consensus.app/papers/details/d9a4f80675e958c79d4bfb7f9b996a0d/?utm_source=claude_desktop) (M. Paasivaara, 2017, 106 citations, 2017 IEEE 12th International Conference on Global Software Engineering (ICGSE), DOI: 10.1109/icgse.2017.15)
85. [Evolution of the Agile Scaling Frameworks](https://consensus.app/papers/details/fcb0d174062d54a981e60b0e719bf430/?utm_source=claude_desktop) (Ömer Uludağ et al., 2021, 23 citations, Unknown Journal, DOI: 10.1007/978-3-030-78098-2_8)
86. [Scaling Agile across the Global Organization: An Early Stage Industrial SAFe Self-Assessment](https://consensus.app/papers/details/edb39e9689ef54b8827aae7d0462405a/?utm_source=claude_desktop) (M. Razzak et al., 2018, 19 citations, 2018 IEEE/ACM 13th International Conference on Global Software Engineering (ICGSE), DOI: 10.1145/3196369.3196373)
87. [SAFe transformation in a large financial corporation](https://consensus.app/papers/details/00f40386dcbe5b2c9d583120cfb2ee9e/?utm_source=claude_desktop) (Abheeshta Putta et al., 2023, 6 citations, Empirical Software Engineering, DOI: 10.1007/s10664-023-10420-w)
88. [The affective, behavioural and cognitive outcomes of agile project management: A preliminary meta‐analysis](https://consensus.app/papers/details/e591079f08075c80b57e8a63da3de9b0/?utm_source=claude_desktop) (Jan Koch et al., 2023, 33 citations, Journal of Occupational and Organizational Psychology, DOI: 10.1111/joop.12429)
89. [Do Agile scaling approaches make a difference? an empirical comparison of team effectiveness across popular scaling approaches](https://consensus.app/papers/details/3bc0aadcf1005578bfac2ea3884af9e5/?utm_source=claude_desktop) (Christiaan Verwijs et al., 2023, 11 citations, Empirical Software Engineering, DOI: 10.1007/s10664-024-10481-5)
90. [How project management approach impact project success? From traditional to agile](https://consensus.app/papers/details/2f455417240051df9aa5d09e129abbeb/?utm_source=claude_desktop) (D. Ćirić Lalić et al., 2022, 96 citations, International Journal of Managing Projects in Business, DOI: 10.1108/ijmpb-04-2021-0108)
91. [A contingency fit model of critical success factors for software development projects: A comparison of agile and traditional plan-based methodologies](https://consensus.app/papers/details/e9761b7c33355deca92f3b0d0319a498/?utm_source=claude_desktop) (Arthur Ahimbisibwe et al., 2015, 139 citations, J. Enterp. Inf. Manag., DOI: 10.1108/jeim-08-2013-0060)
92. [A survey study of critical success factors in agile software projects](https://consensus.app/papers/details/e81c3e37afcf5ca883b8d3ef92147402/?utm_source=claude_desktop) (Tsun Chow et al., 2008, 1114 citations, J. Syst. Softw., DOI: 10.1016/j.jss.2007.08.020)
93. [Organizational issues in embracing Agile methods: an empirical assessment](https://consensus.app/papers/details/131d9b2f0669523e90186bc705e5ca75/?utm_source=claude_desktop) (A. Mishra et al., 2021, 34 citations, International Journal of System Assurance Engineering and Management, DOI: 10.1007/s13198-021-01350-1)
94. [Agile software development projects-Unveiling the human-related critical success factors](https://consensus.app/papers/details/e0bebf1d14885522938daeb41b0eea48/?utm_source=claude_desktop) (Leonor Barros et al., 2024, 47 citations, Inf. Softw. Technol., DOI: 10.1016/j.infsof.2024.107432)
95. [Optimising project outcomes in complex environments: empirical insights on agile practices and stakeholder dynamics](https://consensus.app/papers/details/f9feb040b02e590bb32c5a70677658b7/?utm_source=claude_desktop) (T. S. Nguyen et al., 2024, 2 citations, Built Environment Project and Asset Management, DOI: 10.1108/bepam-06-2023-0107)
96. [A teamwork effectiveness model for agile software development](https://consensus.app/papers/details/4f0c29701cc65db993abde2a53643639/?utm_source=claude_desktop) (D. Strode et al., 2022, 123 citations, Empirical Software Engineering, DOI: 10.1007/s10664-021-10115-0)
97. [Understanding how agile teams reach effectiveness: A systematic literature review to take stock and look forward](https://consensus.app/papers/details/6b348ea4ee3e5ff9ad8a2f387c5451e7/?utm_source=claude_desktop) (R. Steegh et al., 2024, 25 citations, Human Resource Management Review, DOI: 10.1016/j.hrmr.2024.101056)
98. [An empirical study to design an effective agile knowledge management framework](https://consensus.app/papers/details/aecb1d3c268f5809972a0cf6b31e5164/?utm_source=claude_desktop) (Ashutosh Kumar Singh et al., 2022, 19 citations, Multimedia Tools and Applications, DOI: 10.1007/s11042-022-13871-3)
99. [The impact of project team characteristics and client collaboration on project agility and project success: An empirical study](https://consensus.app/papers/details/dc9a6bc6156c523ebc8c18afe00481b3/?utm_source=claude_desktop) (Abirami Radhakrishnan et al., 2021, 54 citations, European Management Journal, DOI: 10.1016/j.emj.2021.09.011)
100. [The Critical Communication Challenges Between Geographically Distributed Agile Development Teams: Empirical Findings](https://consensus.app/papers/details/45f96d2f751b5194b7f9cc157483ea02/?utm_source=claude_desktop) (Y. Alzoubi et al., 2021, 27 citations, IEEE Transactions on Professional Communication, DOI: 10.1109/tpc.2021.3110396)
101. [Team Performance in Software Development: Research Results versus Agile Principles](https://consensus.app/papers/details/d03c6e787d705739a8a443b2c39e7c78/?utm_source=claude_desktop) (Torgeir Dingsøyr et al., 2016, 70 citations, IEEE Software, DOI: 10.1109/ms.2016.100)
102. [Critical Success Factors for Agile Software Development](https://consensus.app/papers/details/85920d752d1c55d6a8aec410a1899942/?utm_source=claude_desktop) (A. C. P. Júnior et al., 2024, 13 citations, IEEE Transactions on Engineering Management, DOI: 10.1109/tem.2024.3441829)
103. [Antecedents of psychological safety in agile software development teams](https://consensus.app/papers/details/9eff2b19c7a2531aaac9da42772bbad4/?utm_source=claude_desktop) (A. Alami et al., 2023, 49 citations, Inf. Softw. Technol.)
104. [Psychological Safety in Agile Software Development Teams: Work Design Antecedents and Performance Consequences](https://consensus.app/papers/details/9e975470d49550848f79e955dbb60582/?utm_source=claude_desktop) (M. Buvik et al., 2021, 29 citations, Unknown Journal)
105. [Psychological Safety and Norm Clarity in Software Engineering Teams](https://consensus.app/papers/details/4f763cd5111d5429bbebc6834044e137/?utm_source=claude_desktop) (Per Lenberg et al., 2018, 47 citations, 2018 IEEE/ACM 11th International Workshop on Cooperative and Human Aspects of Software Engineering (CHASE))
106. [The role of psychological safety in promoting software quality in agile teams](https://consensus.app/papers/details/fbe8ecff9e4d542b97b80623f9c6cbbd/?utm_source=claude_desktop) (Adam Alami et al., 2024, 23 citations, Empirical Software Engineering)
107. [Psychological Safety and Learning Behavior in Work Teams](https://consensus.app/papers/details/6406e13b009c58afa46c3ef11857f3fe/?utm_source=claude_desktop) (A. Edmondson, 1999, 10475 citations, Administrative Science Quarterly, DOI: 10.2307/2666999)
108. [Psychological Safety: A Meta‐Analytic Review and Extension](https://consensus.app/papers/details/028006c040fd5b0b9a3d82e7c50f0395/?utm_source=claude_desktop) (J. Nightingale et al., 2017, 927 citations, Personnel Psychology, DOI: 10.1111/peps.12183)
109. [Psychological safety in software workplaces: A systematic literature review](https://consensus.app/papers/details/2c9636071f4456cea743613d31444f1d/?utm_source=claude_desktop) (Beatriz Santana et al., 2025, 15 citations, Inf. Softw. Technol., DOI: 10.1016/j.infsof.2025.107838)
110. [On the Relationship Between Story Points and Development Effort in Agile Open-Source Software](https://consensus.app/papers/details/13ebee47c5e85783bbf1b793ebda7609/?utm_source=claude_desktop) (Vali Tawosi et al., 2022, 11 citations, Proceedings of the 16th ACM / IEEE International Symposium on Empirical Software Engineering and Measurement, DOI: 10.1145/3544902.3546238)
111. [Relative estimates of software development effort: Are they more accurate or less time-consuming to produce than absolute estimates, and to what extent are they person-independent?](https://consensus.app/papers/details/e0b5dbfce82f54b69f5e76b72d81eb3c/?utm_source=claude_desktop) (M. Jørgensen et al., 2021, 6 citations, Inf. Softw. Technol., DOI: 10.1016/j.infsof.2021.106782)
112. [Using metrics in Agile and Lean Software Development - A systematic literature review of industrial studies](https://consensus.app/papers/details/2c952f0d3b2f5ca3abb02317298fd6c2/?utm_source=claude_desktop) (Eetu Kupiainen et al., 2015, 229 citations, Inf. Softw. Technol., DOI: 10.1016/j.infsof.2015.02.005)
113. [Scrum Metrics for Hyperproductive Teams: How They Fly like Fighter Aircraft](https://consensus.app/papers/details/4aa3dfba56d05372b8fac351be8213b2/?utm_source=claude_desktop) (Scott Downey et al., 2013, 63 citations, 2013 46th Hawaii International Conference on System Sciences, DOI: 10.1109/hicss.2013.471)
114. [Process Efficiency - Adapting Flow to the Agile Improvement Effort](https://consensus.app/papers/details/eb97b89743e553c6b99535db3fe387af/?utm_source=claude_desktop) (F. Verbruggen et al., 2019, 2 citations, DOI: 10.24251/hicss.2019.837)
115. [The daily stand-up meeting: A grounded theory study](https://consensus.app/papers/details/ba175010b57a56a19a94539432b8ce41/?utm_source=claude_desktop) (V. Stray et al., 2016, 135 citations, J. Syst. Softw., DOI: 10.1016/j.jss.2016.01.004)
116. [Are Daily Stand-up Meetings Valuable? A Survey of Developers in Software Teams](https://consensus.app/papers/details/f83858bfef285e8bbdc5d454c4bcd533/?utm_source=claude_desktop) (V. Stray et al., 2017, 33 citations, DOI: 10.1007/978-3-319-57633-6_20)
117. [Relations between daily stand-up meetings, work satisfaction, and team performance perceptions: the role of psychological safety](https://consensus.app/papers/details/9b3a7d41bbe05495860448fbf35fff15/?utm_source=claude_desktop) (Sarah Rietze et al., 2025, 6 citations, European Journal of Work and Organizational Psychology, DOI: 10.1080/1359432x.2025.2508178)
118. [Team-Enacted Use vs. Developer-Needed Use of Agile Practices: How Perceptual (In-)Congruence and Team Feedback-Seeking Shape Developer Well-Being](https://consensus.app/papers/details/38f6370d16cf57b299c00e9fe2e586d1/?utm_source=claude_desktop) (Alexander Benlian et al., 2025, 7 citations, Inf. Syst. Res., DOI: 10.1287/isre.2023.0402)
119. [Do Reflexive Software Development Teams Perform Better?](https://consensus.app/papers/details/02725472b45753de81f9eb2fca0feb4c/?utm_source=claude_desktop) (Adarsh Kumar Kakar, 2017, 21 citations, Business & Information Systems Engineering, DOI: 10.1007/s12599-017-0481-5)
120. [A meta-analysis of team reflexivity: Antecedents, outcomes, and boundary conditions](https://consensus.app/papers/details/3ae045a2b0eb52bf9195b60b70b155ca/?utm_source=claude_desktop) (P. Leblanc et al., 2024, 37 citations, Human Resource Management Review, DOI: 10.1016/j.hrmr.2024.101042)
121. [The Influence of Agile Practices on Performance in Software Engineering Teams: A Subgroup Perspective](https://consensus.app/papers/details/80aa30a31e445674af6be593305040ba/?utm_source=claude_desktop) (Leonard Przybilla et al., 2018, 29 citations, Proceedings of the 2018 ACM SIGMIS Conference on Computers and People Research, DOI: 10.1145/3209626.3209703)
122. [Insights into the Perceived Benefits of Kanban in Software Companies: Practitioners' Views](https://consensus.app/papers/details/306bc110e46d5978ad0cdc600af00fc0/?utm_source=claude_desktop) (M. Ahmad et al., 2016, 22 citations, DOI: 10.1007/978-3-319-33515-5_13)
123. [Kanban in software development: A systematic literature review](https://consensus.app/papers/details/8101769b63b5513cb64b374b80337cb8/?utm_source=claude_desktop) (M. Ahmad et al., 2013, 189 citations, 2013 39th Euromicro Conference on Software Engineering and Advanced Applications, DOI: 10.1109/seaa.2013.28)
124. [Scrum, Kanban or a Mix of Both? A Systematic Literature Review](https://consensus.app/papers/details/1871d29aadbb52aabda62e809a5c0570/?utm_source=claude_desktop) (N. Ozkan et al., 2022, 16 citations, 2022 17th Conference on Computer Science and Intelligence Systems (FedCSIS), DOI: 10.15439/2022f143)
125. [Acrobats and Safety Nets: Problematizing Large-Scale Agile Software Development](https://consensus.app/papers/details/218bfe2e575757f4b6d7346bb8a9ed1f/?utm_source=claude_desktop) (Knut H. Rolland et al., 2023, 14 citations, ACM Transactions on Software Engineering and Methodology, DOI: 10.1145/3617169)
126. [Have Agile Techniques been the Silver Bullet for Software Development at Microsoft?](https://consensus.app/papers/details/33a026b5f4eb51f289f7de4d3ca096b4/?utm_source=claude_desktop) (Brendan Murphy et al., 2013, 84 citations, 2013 ACM / IEEE International Symposium on Empirical Software Engineering and Measurement, DOI: 10.1109/esem.2013.21)
127. [Empirical Evidence on Benefits of Agile Methods: How Much We Really Know?](https://consensus.app/papers/details/2f7936e9316854e694ad1ece137cc4b8/?utm_source=claude_desktop) (Jussi Rytkönen et al., 2024, 0 citations, DOI: 10.1007/978-3-031-78386-9_21)
128. [An Approach to Optimizing Kanban Board Workflow and Shortening the Project Management Plan](https://consensus.app/papers/details/338fc6bd282255c8be4234bb001b26cc/?utm_source=claude_desktop) (Nadja Damij et al., 2021, 16 citations, IEEE Transactions on Engineering Management, DOI: 10.1109/tem.2021.3120984)
129. [Numerical anchors and their strong effects on software development effort estimates](https://consensus.app/papers/details/433d5e4f05125d1c8c381a7dc0661bd0/?utm_source=claude_desktop) (E. Løhre et al., 2016, 30 citations, J. Syst. Softw., DOI: 10.1016/j.jss.2015.03.015)
130. [An experimental evaluation of a de-biasing intervention for professional software developers](https://consensus.app/papers/details/e2ab18643e555dd0a23daed828c1c746/?utm_source=claude_desktop) (M. Shepperd et al., 2018, 28 citations, Proceedings of the 33rd Annual ACM Symposium on Applied Computing, DOI: 10.1145/3167132.3167293)
131. [Is it possible to disregard obsolete requirements? a family of experiments in software effort estimation](https://consensus.app/papers/details/864f7c4f451756f89fcb69aac8a23368/?utm_source=claude_desktop) (Lucas Gren et al., 2021, 11 citations, Requirements Engineering, DOI: 10.1007/s00766-021-00351-7)
132. [First impressions in software development effort estimation: Easy to create and difficult to neutralize](https://consensus.app/papers/details/1f696f1782c3565f97aed3d41f10fb84/?utm_source=claude_desktop) (M. Jørgensen et al., 2012, 6 citations, DOI: 10.1049/ic.2012.0028)
133. [Inconsistency of expert judgment-based estimates of software development effort](https://consensus.app/papers/details/c44021db2ccc5be3afb922f0fa8d2b5b/?utm_source=claude_desktop) (Stein Grimstad et al., 2007, 78 citations, J. Syst. Softw., DOI: 10.1016/j.jss.2007.03.001)
134. [Forecasting of software development work effort: Evidence on expert judgement and formal models](https://consensus.app/papers/details/9d39c3797bbd5e4e82adbfee945b7c48/?utm_source=claude_desktop) (M. Jørgensen, 2007, 178 citations, International Journal of Forecasting, DOI: 10.1016/j.ijforecast.2007.05.008)
135. [The Use and Effectiveness of User Stories in Practice](https://consensus.app/papers/details/0bc621fb67cb5fd3ba23585ce258268a/?utm_source=claude_desktop) (G. Lucassen et al., 2016, 186 citations, DOI: 10.1007/978-3-319-30282-9_14)
136. [An Empirical Study of User Story Quality and Its Impact on Open Source Project Performance](https://consensus.app/papers/details/73d212083103534eacf700bc4025d462/?utm_source=claude_desktop) (E. Scott et al., 2021, 4 citations, DOI: 10.1007/978-3-030-65854-0_10)
137. [Agile, Stage-Gate and their combination: Exploring how they relate to performance in software development](https://consensus.app/papers/details/aa1d4a7bcdf454818aea93e3a926142a/?utm_source=claude_desktop) (M. Bianchi et al., 2020, 128 citations, Journal of Business Research, DOI: 10.1016/j.jbusres.2018.05.003)
138. [Context-Aware Automated Sprint Plan Generation for Agile Software Development](https://consensus.app/papers/details/62e104422b415987ac72fa9aa7a0b538/?utm_source=claude_desktop) (E. Kula et al., 2024, 4 citations, 2024 39th IEEE/ACM International Conference on Automated Software Engineering (ASE), DOI: 10.1145/3691620.3695540)
139. [Expert Estimation of Web-development Effort : Individual Biases and Group Processes](https://consensus.app/papers/details/54b57def6f83554c82a0dea62655f43e/?utm_source=claude_desktop) (Kjetil Moløkken, 2002, 8 citations)
140. [More effective sprint retrospective with statistical analysis](https://consensus.app/papers/details/eb30ae84ef285bd282f21a208f2c9160/?utm_source=claude_desktop) (Onur Erdoğan et al., 2018, 13 citations, Journal of Software: Evolution and Process, DOI: 10.1002/smr.1933)
141. [How Scrum adds value to achieving software quality?](https://consensus.app/papers/details/e39afafd1cfe563ebb79fa7120785227/?utm_source=claude_desktop) (A. Alami et al., 2022, 51 citations, Empirical Software Engineering, DOI: 10.1007/s10664-022-10208-4)
