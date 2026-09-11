"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const agileCoachQuestions = [
    {
        setup: 'A transformation ran a strong pilot two years ago and every team still calls itself mid-transformation.',
        question: 'What was neglected?',
        a: 'The pilot',
        b: 'Tool licences',
        c: 'Sustaining it',
        e: 'The framework',
        mmr: 350,
        tags: ['Scaling & Transformation', 'Delivery'],
        explanation: 'Large-scale transformations fail more often on normalisation than on adoption: embedding and sustaining ' +
            'the method after the pilot rather than starting it. In one survey 80 percent of organisations used SAFe ' +
            'and were still mid-transformation years later. The pilot and the framework were the parts that went well.'
    },
    {
        setup: 'Your team tracks cycle time and defect counts every sprint, and its retrospectives run on whoever remembers most.',
        question: 'What is the team not doing?',
        a: 'Meeting often',
        b: 'Collecting it',
        c: 'Using it',
        e: 'Assigning blame',
        mmr: 350,
        tags: ['Retrospectives & Improvement', 'Measurement'],
        explanation: 'Teams routinely collect project data and seldom use it systematically in retrospectives, relying on ' +
            'memory and anecdote instead. That is consistent across four studies, all survey or interview based, and ' +
            'none measures whether a data-informed retrospective outperforms an experience-based one. The data is ' +
            'already there, and the meeting already happens.'
    },
    {
        setup: 'Retrospectives are polite, nothing real surfaces, and everyone already knows the problem.',
        question: 'What raises the level of reflection?',
        a: 'More time',
        b: 'Smaller groups',
        c: 'Structured formats',
        e: 'Senior facilitation',
        mmr: 350,
        tags: ['Retrospectives & Improvement', 'Facilitation'],
        explanation: 'Structured formats, including retrospective games and scaffolding that prompts people to justify a ' +
            'strategy rather than merely state it, measurably raise the depth of reflection. That matters because holding ' +
            'the meeting does not produce it on its own. One study of student retrospectives found only about one ' +
            'statement in eight offered any justification at all. Politeness is a symptom; the format is the lever.'
    },
    {
        setup: 'Fourteen embedded-software organisations were asked which lean wastes hurt them most.',
        question: 'Which ranked first?',
        a: 'Extra features',
        b: 'Waiting',
        c: 'Task-switching',
        e: 'Defects',
        mmr: 350,
        tags: ['Flow & Work-in-Progress', 'Delivery'],
        explanation: 'Practitioners ranked task-switching as the most important waste and extra features as the least. Few of ' +
            'the organisations had a definition of waste, and very few identified or eliminated it beyond local ' +
            'project initiatives, so the ranking is what people feel, not what was measured.'
    },
    {
        setup: 'A firm runs one team on routine maintenance work and another on a novel product, and wants both agile.',
        question: 'Where does agile win?',
        a: 'Both equally',
        b: 'Routine work',
        c: 'Novel work',
        e: 'Neither one',
        mmr: 350,
        tags: ['Outcomes & Method Effect', 'Team Dynamics'],
        explanation: 'Across 332 members of 34 software projects, agile projects performed better than plan-driven ones for ' +
            'innovative development, and plan-driven projects performed better than agile for routine development. ' +
            'Agile teams showed higher reflexivity and outcome interdependence, which helped effectiveness and cost ' +
            'efficiency.'
    },
    {
        setup: 'One band on your cumulative flow diagram keeps widening while the others stay thin.',
        question: 'What does the widening band mean?',
        a: 'A fast stage',
        b: 'An idle stage',
        c: 'A bottleneck',
        e: 'A tooling fault',
        mmr: 350,
        tags: ['Flow & Work-in-Progress', 'Kanban'],
        explanation: 'The band grows because work arrives at that stage faster than it leaves, so the queue in front of it ' +
            'builds. Making that visible is the point of the diagram, and work visibility is one of the Kanban benefits ' +
            'carrying the most empirical confidence, alongside flow, lead time and productivity. Note the limit of that ' +
            'confidence: Kanban research is largely descriptive, and negative results are essentially absent from it.'
    },
    {
        setup: 'A sponsor asks whether moving to agile will improve the programme on every measure of success.',
        question: 'Where does agile lead?',
        a: 'Every dimension',
        b: 'Cost and schedule',
        c: 'Two of five',
        e: 'None of them',
        mmr: 350,
        tags: ['Outcomes & Method Effect', 'Measurement'],
        explanation: 'Among 227 project professionals classified into agile, hybrid and traditional profiles, agile led on two ' +
            'of five success dimensions: impact on the team, and preparing for the future. On the other three it was ' +
            'undifferentiated, not reversed. A claim of across-the-board improvement is not what the comparison found.'
    },
    {
        setup: 'A colleague argues that a team that follows the process will deliver whether or not people feel safe to speak up.',
        question: 'What does safety predict?',
        a: 'Only team morale',
        b: 'Only staff turnover',
        c: 'Learning and performance',
        e: 'Only meeting attendance',
        mmr: 350,
        tags: ['Teams, Autonomy & Safety', 'Team Dynamics'],
        explanation: 'Psychological safety predicts team learning behaviour and team performance, with learning behaviour ' +
            'carrying the effect. The belief that it is safe to take interpersonal risks is what lets a team ask, ' +
            'admit and correct, and that is where the performance comes from.'
    },
    {
        setup: 'The quality of your user stories has slipped for a month and nothing has broken yet.',
        question: 'What comes next?',
        a: 'Nothing at all',
        b: 'Faster delivery soon',
        c: 'More bugs later',
        e: 'Fewer stories written',
        mmr: 350,
        tags: ['Estimation & Planning', 'Requirements'],
        explanation: 'In six agile open-source projects, a fall in user story quality was followed by more bugs within one to ' +
            'thirteen weeks, more rework, and more delayed issues, with the lag depending on the project\'s length. ' +
            'The story is the leading indicator and the bug count is the lagging one.'
    },
    {
        setup: 'You need to order sixty roadmap items nobody has analysed, and points would take days.',
        question: 'What does the evidence say about alternatives?',
        a: 'Poker is best',
        b: 'Buckets are best',
        c: 'Methods perform alike',
        e: 'Poker is worst',
        mmr: 350,
        tags: ['Estimation & Planning', 'Measurement'],
        explanation: 'Planning Poker, the Bucket System and Affinity Estimation do not differ meaningfully in the accuracy ' +
            'they produce, so for sixty unanalysed items the right criterion is speed rather than method loyalty. Rough ' +
            'relative buckets get the ordering you need without pretending to a precision nobody has yet. Choosing on ' +
            'accuracy grounds here is choosing on a difference the measurements do not find.'
    },
    {
        setup: 'A newly formed team plays planning poker and its estimates come out more optimistic than before.',
        question: 'Who does poker help?',
        a: 'Every group',
        b: 'No group',
        c: 'Experienced groups',
        e: 'Novice groups',
        mmr: 350,
        tags: ['Estimation & Planning', 'Facilitation'],
        explanation: 'Planning poker increased over-optimism among inexperienced estimators, while expert groups using it ' +
            'produced estimates closer to actual effort than the statistical combination of their individual ' +
            'estimates. The method amplifies what the room already knows, in either direction.'
    },
    {
        setup: 'A team of experts asks whether planning poker beats each of them estimating alone.',
        question: 'Does poker beat the expert?',
        a: 'Poker wins',
        b: 'Solo wins',
        c: 'No advantage',
        e: 'Depends on size',
        mmr: 350,
        tags: ['Estimation & Planning', 'Measurement'],
        explanation: 'Planning poker does not outperform individual expert estimation of the same tasks. It beats the ' +
            'mechanical average of the individuals, which is a different comparison, and the belief that the ceremony ' +
            'beats the expert is not what was measured.'
    },
    {
        setup: 'Your best estimator gave two different numbers for the same task a month apart.',
        question: 'How large is that effect?',
        a: 'Under 10 percent',
        b: 'About 25 percent',
        c: 'About 70 percent',
        e: 'Negligible',
        mmr: 350,
        tags: ['Estimation & Planning', 'Measurement'],
        explanation: 'When seven experienced professionals estimated sixty tasks over three months with six repeated, the same ' +
            'estimator differed from themselves by a mean of 71 percent, with a correlation of 0.7 between the pairs. ' +
            'An estimate that inconsistent is hard to learn from, which is why consistency is a target in its own ' +
            'right.'
    },
    {
        setup: 'A coach pushes every team toward deeper reflection regardless of how their goals link.',
        question: 'When does reflection hurt?',
        a: 'Never',
        b: 'In small teams',
        c: 'Low interdependence',
        e: 'With juniors',
        mmr: 350,
        tags: ['Retrospectives & Improvement', 'Team Dynamics'],
        explanation: 'Across 332 members of 34 software projects, team reflexivity raised effectiveness only where outcome ' +
            'interdependence was high, and at low interdependence more reflexivity reduced effectiveness. A team whose ' +
            'members do not need each other to succeed gains nothing from reflecting together, and can lose by it.'
    },
    {
        setup: 'A team with two cliques runs more retrospectives, and the friction gets worse.',
        question: 'What did more retros do?',
        a: 'Retros heal cliques',
        b: 'No link',
        c: 'Reflexivity worsens it',
        e: 'Only stand-ups help',
        mmr: 350,
        tags: ['Retrospectives & Improvement', 'Team Dynamics'],
        explanation: 'Retrospectives raise team reflexivity and information elaboration. Elaboration reduces the conflict that ' +
            'subgroups cause, while the added reflexivity, to the authors\' surprise, makes the subgroup effect on ' +
            'conflict and satisfaction worse. The sharing helps and the reflecting does not.'
    },
    {
        setup: 'Teams improve their own process and the organisation keeps running the old one around them.',
        question: 'What gets lost?',
        a: 'Nothing',
        b: 'Only morale',
        c: 'Validated improvements',
        e: 'Only velocity',
        mmr: 350,
        tags: ['Retrospectives & Improvement', 'Delivery'],
        explanation: 'Improvements validated inside agile project teams are lost unless organisational-level process ' +
            'improvement changes to receive them. The longitudinal case found the seam between project and ' +
            'organisation was where the knowledge died.'
    },
    {
        setup: 'A colleague notes that every Kanban paper reports success and asks what to make of it.',
        question: 'What does Kanban research lack?',
        a: 'Case studies',
        b: 'Practitioner reports',
        c: 'Negative results',
        e: 'Definitions',
        mmr: 350,
        tags: ['Flow & Work-in-Progress', 'Kanban'],
        explanation: 'Negative results about Kanban are essentially absent from the published technical literature, and the ' +
            'research is largely descriptive. A body of work with no failures in it is not proof that nothing fails; ' +
            'it is a gap the synthesis authors flag themselves.'
    },
    {
        setup: 'A team tuned its WIP limits carefully, and the board still starves and floods.',
        question: 'What else governs flow?',
        a: 'Nothing else',
        b: 'Team size only',
        c: 'Capacity and replenishment',
        e: 'Story size only',
        mmr: 350,
        tags: ['Flow & Work-in-Progress', 'Kanban'],
        explanation: 'A sustainable workflow on a Kanban board depends on the relationship between replenishment rate, resource ' +
            'capacity and WIP limits, not on the WIP limit alone. That result comes from simulation rather than field ' +
            'measurement, and it explains a board that misbehaves with a well-chosen limit.'
    },
    {
        setup: 'A firm applied lean practices to some software projects and compared them with the rest.',
        question: 'How did lean projects do?',
        a: 'Worse on most',
        b: 'About the same',
        c: 'Better on most',
        e: 'Better on cost only',
        mmr: 350,
        tags: ['Flow & Work-in-Progress', 'Delivery'],
        explanation: 'Lean practices applied to software development outperformed non-lean approaches on most performance ' +
            'outcomes, in a detailed case and empirical analysis at an Indian software services firm. The mechanism ' +
            'offered is earlier problem identification and keeping problem and solution together in time, space and ' +
            'person.'
    },
    {
        setup: 'Two divisions start the same transformation; one has years of lean experience and the other has none.',
        question: 'What sets the divisions apart?',
        a: 'Budget',
        b: 'Team size',
        c: 'Prior experience',
        e: 'Tool choice',
        mmr: 350,
        tags: ['Scaling & Transformation', 'Delivery'],
        explanation: 'Company culture, prior agile and lean experience, management support and value unification are key ' +
            'scaling success factors, while resistance to change and an aggressive roll-out are the named failure ' +
            'factors. The division with the history starts ahead, whatever the budget.'
    },
    {
        setup: 'Management plans across teams the old way while teams run sprints, and nobody sees the dependencies.',
        question: 'What breaks coordination?',
        a: 'Too many meetings',
        b: 'Tool mismatch',
        c: 'Misaligned planning',
        e: 'Team size',
        mmr: 350,
        tags: ['Scaling & Transformation', 'Delivery'],
        explanation: 'In a unit of thirteen teams, hybrids of traditional inter-team planning and agile team development failed ' +
            'to coordinate because dependency awareness was lost when specification, prioritisation, estimation and ' +
            'allocation were misaligned between the two levels. The dependencies existed; the two planning cycles ' +
            'could not see each other.'
    },
    {
        setup: 'A programme starts with few scheduled meetings to stay agile and struggles to build shared understanding.',
        question: 'Which meetings come first?',
        a: 'Fewer meetings',
        b: 'Only ad hoc ones',
        c: 'Scheduled ones early',
        e: 'No meetings',
        mmr: 350,
        tags: ['Scaling & Transformation', 'Facilitation'],
        explanation: 'Two large programmes moved both from scheduled to unscheduled coordination meetings and back, initiated ' +
            'top-down and bottom-up. The recommendation is to identify the important scheduled meetings early, because ' +
            'enough of them is what builds a common understanding of the domain.'
    },
    {
        setup: 'A team with real autonomy starts proposing product ideas nobody asked for.',
        question: 'What is the mechanism?',
        a: 'Boredom',
        b: 'Peer pressure',
        c: 'Psychological empowerment',
        e: 'Slack time',
        mmr: 350,
        tags: ['Teams, Autonomy & Safety', 'Team Dynamics'],
        explanation: 'Team autonomy and agile communication contribute to psychological empowerment, which produces innovative ' +
            'team behaviour, which in turn affects project performance. The unasked-for ideas are the empowerment ' +
            'showing.'
    },
    {
        setup: 'Two teams feel equally safe; one has clear norms and reports far higher satisfaction.',
        question: 'What predicts satisfaction more?',
        a: 'Felt safety',
        b: 'Team autonomy',
        c: 'Norm clarity',
        e: 'Team size',
        mmr: 350,
        tags: ['Teams, Autonomy & Safety', 'Team Dynamics'],
        explanation: 'Team norm clarity predicts software developers\' self-assessed team performance and job satisfaction more ' +
            'strongly than psychological safety does. Knowing what the team expects of you does more for satisfaction ' +
            'than knowing you will not be punished.'
    },
    {
        setup: 'A team runs every ceremony by the book, and one developer says it is too much.',
        question: 'What does the mismatch cost?',
        a: 'Nothing',
        b: 'Velocity',
        c: 'Well-being',
        e: 'Trust',
        mmr: 350,
        tags: ['Teams, Autonomy & Safety', 'Facilitation'],
        explanation: 'Across 149 developers and 1,510 daily observations, a mismatch between the agile practices a team enacts ' +
            'and the ones a developer needs lowered well-being in either direction, and frequent team feedback seeking ' +
            'amplified the harm. Too much practice is a mismatch as much as too little.'
    },
    {
        setup: 'A team adopted agile practices to respond both faster and better to change.',
        question: 'What did the field study find?',
        a: 'Both of them improve',
        b: 'Neither of them improves',
        c: 'One or the other',
        e: 'Only speed improves',
        mmr: 350,
        tags: ['Outcomes & Method Effect', 'Delivery'],
        explanation: 'Agile practices improved either a team\'s response effectiveness or its response efficiency, but not both, ' +
            'in one organisation\'s field study. No replication came back across three passes, so the finding is one ' +
            'organisation\'s, and it is the only measurement of that trade-off.'
    },
    {
        setup: 'A product team uses sprints but skips early user feedback to protect the deadline.',
        question: 'What does the survey link to speed?',
        a: 'Feedback',
        b: 'Gates',
        c: 'Sprints',
        e: 'Documents',
        mmr: 350,
        tags: ['Outcomes & Method Effect', 'Delivery'],
        explanation: 'In a survey of 181 developers, the use of sprints related positively to product quality and to on-time ' +
            'and on-budget completion, while early and frequent user feedback appeared to lengthen time-to-market, and ' +
            'stage-gate principles related negatively to speed and cost. Skipping the feedback protects the date and ' +
            'forfeits what the feedback was for.'
    },
    {
        setup: 'A team adopted Scrum expecting cost and schedule control to improve.',
        question: 'Where were the gains?',
        a: 'Cost and budget',
        b: 'Schedule and dates',
        c: 'Quality and stakeholders',
        e: 'Scope and change',
        mmr: 350,
        tags: ['Outcomes & Method Effect', 'Measurement'],
        explanation: 'Eighty-eight Scrum professionals reported no demonstrable benefit on cost control, schedule management or ' +
            'scope handling from adopting Scrum, and modest gains in quality control, benefits realisation and ' +
            'stakeholder connection. The gains were real and not the across-the-board step change anticipated.'
    },
    {
        setup: 'A team abandons planning poker for affinity estimation and worries it is trading accuracy for speed.',
        question: 'What is traded?',
        a: 'Estimate accuracy',
        b: 'Estimate consistency',
        c: 'Nothing measured',
        e: 'Team buy-in',
        mmr: 350,
        tags: ['Estimation & Planning', 'Measurement'],
        explanation: 'Planning poker, the bucket system and affinity estimation did not differ significantly in accuracy, and ' +
            'the latter two took about half the time, on student teams over three weeks. The efficiency half is the ' +
            'robust half; the accuracy equivalence rests on a small sample.'
    },
    {
        setup: 'A quarter of the requirements in the estimation pack are struck through as already delivered.',
        question: 'How large is the bias?',
        a: 'None',
        b: 'About a quarter',
        c: 'About half',
        e: 'About a tenth',
        mmr: 350,
        tags: ['Estimation & Planning', 'Requirements'],
        explanation: 'Across six experiments with 461 subjects, obsolete requirements triggered overestimation systematically ' +
            'around twice the percentage of obsolete requirements included, with a wide credible interval and a ' +
            'smaller effect in the field than with students. A quarter struck through is roughly half again on the ' +
            'estimate.'
    },
    {
        setup: 'A developer asks for the study proving user stories improve delivered quality.',
        question: 'What exists?',
        a: 'A controlled trial',
        b: 'A meta-analysis',
        c: 'Practitioner agreement',
        e: 'Nothing whatever',
        mmr: 350,
        tags: ['Estimation & Planning', 'Requirements'],
        explanation: 'In a survey of 182 practitioners and 21 interviews, respondents agreed that user stories, a template and ' +
            'guidelines such as INVEST improve productivity and deliverable quality. The authors note no scientific ' +
            'evidence of actual effectiveness existed at the time. What exists is agreement, and it is worth knowing ' +
            'which.'
    },
    {
        setup: 'Your teams report and respond in retrospectives and never reconstruct how they work.',
        question: 'What level are they at?',
        a: 'The deepest',
        b: 'The middle',
        c: 'The shallowest',
        e: 'Beyond the model',
        mmr: 350,
        tags: ['Retrospectives & Improvement', 'Facilitation'],
        explanation: 'A framework of retrospective reflection has three levels: reporting and responding, relating and ' +
            'reasoning, and reconstructing. Teams may not reach the deeper levels simply by holding the meeting, which ' +
            'is what the case study of four teams found and what a satisfied dissenting team confirmed by stopping at ' +
            'single-loop learning.'
    },
    {
        setup: 'You are two years into a successful improvement programme and asked how many such programmes last.',
        question: 'How many hold at two years?',
        a: 'Nearly all of them',
        b: 'About half of them',
        c: 'About one in three',
        e: 'Almost none of them',
        mmr: 350,
        tags: ['Retrospectives & Improvement', 'Delivery'],
        explanation: 'A longitudinal study of 204 improvement projects found about half backslide within a year and after two ' +
            'years one in three projects is still backsliding, so roughly two thirds hold. The root cause named is ' +
            'leaders withdrawing support rather than a missing culture.'
    },
    {
        setup: 'A programme with ten teams relies on team retrospectives to catch problems between the teams.',
        question: 'What do they catch?',
        a: 'Cross-team issues',
        b: 'Vendor issues',
        c: 'Team-level issues',
        e: 'Architecture issues',
        mmr: 350,
        tags: ['Retrospectives & Improvement', 'Facilitation'],
        explanation: 'In one large-scale programme, most of the 109 issues and 36 action items in retrospective reports ' +
            'concerned team-level learning and improvement. The seams between teams need a mechanism of their own, ' +
            'because a team looks inward when it reflects.'
    },
    {
        setup: 'A coach cites Little\'s law to argue that halving WIP halves lead time.',
        question: 'What supports the claim?',
        a: 'Only the law',
        b: 'Nothing empirical at all',
        c: 'Law, case and data',
        e: 'Only one case',
        mmr: 350,
        tags: ['Flow & Work-in-Progress', 'Kanban'],
        explanation: 'Lower work-in-progress correlating with shorter lead time is supported from four directions: Little\'s ' +
            'law, an industrial case, simulation, and the measured correlation across 8,000 work items. The ' +
            'productivity half of the promise is a different claim with weaker standing.'
    },
    {
        setup: 'A team wants the one correct WIP limit and asks why no study gives it.',
        question: 'Why is there no number?',
        a: 'Nobody measured',
        b: 'It is secret',
        c: 'Flow has three inputs',
        e: 'It is always two',
        mmr: 350,
        tags: ['Flow & Work-in-Progress', 'Kanban'],
        explanation: 'Setting effective WIP limits is among the hardest parts of adopting Kanban, and simulation shows why: ' +
            'flow depends on the relationship between replenishment rate, capacity and the limit rather than the limit ' +
            'alone, so a single correct number does not exist to be found.'
    },
    {
        setup: 'A lean pilot claims big gains and you ask what a well-observed case actually measured.',
        question: 'What did the BBC team gain?',
        a: 'Nothing observable whatsoever',
        b: 'Only morale and mood',
        c: 'Lead time and quality',
        e: 'Only raw delivery speed',
        mmr: 350,
        tags: ['Flow & Work-in-Progress', 'Measurement'],
        explanation: 'Over twelve months, a nine-person team\'s lead time improved 37 percent, delivery consistency rose 47 ' +
            'percent and customer-reported defects fell 24 percent, under direct observation and statistical process ' +
            'control. It is one team, and it is the clearest measured lean result in software.'
    },
    {
        setup: 'A transformation lead lists tooling, headcount and a launch event as the plan.',
        question: 'What does the research list?',
        a: 'Tooling and events',
        b: 'Headcount and budget',
        c: 'Support, tailoring, coaching',
        e: 'Speed and mandates',
        mmr: 350,
        tags: ['Scaling & Transformation', 'Delivery'],
        explanation: 'The most salient success factors for large-scale agile transformation are management support, choosing ' +
            'and customising the agile model, training and coaching, and mindset. They are drawn mostly from ' +
            'experience reports, and they concern the transition rather than the steady state.'
    },
    {
        setup: 'A sceptic says SAFe adopters report nothing but productivity gains.',
        question: 'What do they report?',
        a: 'Productivity and throughput',
        b: 'Cost and savings',
        c: 'Visibility and collaboration',
        e: 'Hiring and retention',
        mmr: 350,
        tags: ['Scaling & Transformation', 'Delivery'],
        explanation: 'The benefits most consistently reported from SAFe adoption are transparency and visibility, and improved ' +
            'collaboration and dependency management between teams. Large productivity gains in every team is the ' +
            'folklore; the perceived benefit may track the act of transforming rather than the framework.'
    },
    {
        setup: 'A ten-team programme changed its scaling method and wants to know what changed in coordination.',
        question: 'What happened to mechanisms?',
        a: 'They doubled',
        b: 'Nothing changed',
        c: 'They halved',
        e: 'They vanished',
        mmr: 350,
        tags: ['Scaling & Transformation', 'Facilitation'],
        explanation: 'Moving a ten-team programme from a first-generation to a second-generation large-scale agile method cut ' +
            'its coordination mechanisms from 27 to 14 in one longitudinal case. The count changed; the study does not ' +
            'measure whether coordination got better.'
    },
    {
        setup: 'A team has every role filled, low turnover and full allocation, and still asks what else Scrum needs.',
        question: 'What else is on the list?',
        a: 'A faster board',
        b: 'Longer sprints',
        c: 'Values and maturity',
        e: 'A bigger team',
        mmr: 350,
        tags: ['Teams, Autonomy & Safety', 'Facilitation'],
        explanation: 'Success at Scrum depends on team maturity, on team composition, on Scrum values, on all three roles, and ' +
            'on the organisation. Composition and roles are the visible half; the values and the maturity are the half ' +
            'a staffing plan cannot supply.'
    },
    {
        setup: 'An architect says Conway\'s Law is settled physics and applies to software without exception.',
        question: 'Is the law settled for software?',
        a: 'Settled for software',
        b: 'Disproven everywhere',
        c: 'Not necessarily software',
        e: 'Only for hardware',
        mmr: 350,
        tags: ['Teams, Autonomy & Safety', 'Architecture'],
        explanation: 'The mirroring of organisational structure onto system architecture applies to physical systems but does ' +
            'not necessarily apply to software systems, and a task-level reframing has been proposed but not tested at ' +
            'scale. The closest measurement in agile teams does find an association, so the honest answer is a maybe ' +
            'with a direction.'
    },
    {
        setup: 'Executives back agile, and nobody has been trained or given time to adapt.',
        question: 'What is broken in the chain?',
        a: 'The support',
        b: 'The teams',
        c: 'The mediators',
        e: 'The tooling',
        mmr: 350,
        tags: ['Teams, Autonomy & Safety', 'Delivery'],
        explanation: 'Management support drives sustained agile usage, mediated serially by agile training, agile mindset and ' +
            'team resilience, and all four are necessary. Support without training never reaches the mindset, and ' +
            'usage does not sustain.'
    },
    {
        setup: 'A large traditional company adopts twelve agile practices and sees little change.',
        question: 'What limits the effect?',
        a: 'Too few practices',
        b: 'Wrong practices',
        c: 'Size and culture',
        e: 'Wrong framework',
        mmr: 350,
        tags: ['Outcomes & Method Effect', 'Agile Principles'],
        explanation: 'Adopting more agile practices in combination correlates with better outcomes than adopting few, within ' +
            'the range studied, and large organisation size and a traditional culture are detrimental however many ' +
            'practices are adopted. The count was fine; the container was not.'
    },
    {
        setup: 'Your agile requirements practice is good, and two risks keep biting anyway.',
        question: 'Which two resist it?',
        a: 'Scope and budget',
        b: 'Tooling and staffing',
        c: 'Customer and non-functionals',
        e: 'Testing and release',
        mmr: 350,
        tags: ['Outcomes & Method Effect', 'Requirements'],
        explanation: 'Two risks remain intractable to agile requirements practices: customer inability and lack of concurrence ' +
            'among customers, and the neglect of non-functional requirements. The customer half is corroborated by ' +
            'later work on client collaboration; the non-functional half is not.'
    },
    {
        setup: 'A company assumes non-agile teams will see the benefits differently from agile ones.',
        question: 'What did Microsoft find?',
        a: 'Total disagreement',
        b: 'Agile teams saw none',
        c: 'Broad agreement',
        e: 'Nobody answered',
        mmr: 350,
        tags: ['Outcomes & Method Effect', 'Delivery'],
        explanation: 'Over six years and 1,969 practitioners, agile and non-agile practitioners agreed on the relative benefits ' +
            'and problem areas of agile techniques, with non-agile practitioners less enamoured of the benefits and ' +
            'more worried about the problems. The disagreement was of degree.'
    }
];
exports.default = agileCoachQuestions;
