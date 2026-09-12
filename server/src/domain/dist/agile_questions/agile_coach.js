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
    },
    {
        setup: 'A data scientist proposes replacing all estimation with a model trained on past tickets.',
        question: 'What do most teams use?',
        a: 'Trained models',
        b: 'Function points',
        c: 'Expert judgement',
        e: 'No estimation',
        mmr: 350,
        tags: ['Estimation & Planning', 'Measurement'],
        explanation: 'Expert-based estimation, meaning planning poker, analogy and expert judgement, remains the most ' +
            'frequently used approach in agile, with story points the dominant size metric. That is a claim about ' +
            'prevalence, and prevalence and accuracy are different questions.'
    },
    {
        setup: 'You tell estimators to disregard the misleading number they heard earlier.',
        question: 'What does the instruction do?',
        a: 'Removes the bias',
        b: 'Halves the bias',
        c: 'Strengthens the bias',
        e: 'Delays the bias',
        mmr: 350,
        tags: ['Estimation & Planning', 'Facilitation'],
        explanation: 'Across four experiments, a biased first impression outlasted later contradicting information, and the ' +
            'explicit instruction to forget the first information had the paradoxical effect of strengthening it. ' +
            'First impressions are easy to create and hard to remove, and telling people to remove them makes them ' +
            'stick.'
    },
    {
        setup: 'Your sprint plans always deliver the same value and a bank asks whether a model can do better.',
        question: 'What did the model change?',
        a: 'Nothing at all',
        b: 'Only planning speed',
        c: 'Value and delay risk',
        e: 'Only team morale',
        mmr: 350,
        tags: ['Estimation & Planning', 'Requirements'],
        explanation: 'A model tuned to each team\'s own planning history at a bank, across 4,841 sprints, produced plans with ' +
            'more business value, closer alignment to sprint goals and less delay risk than the team\'s historical ' +
            'plans. The criteria it learned were urgency, sprint-goal fit and business value.'
    },
    {
        setup: 'A coach says every team she knows runs retrospectives on the numbers.',
        question: 'What do four studies find?',
        a: 'Numbers dominate',
        b: 'Numbers and memory',
        c: 'Memory dominates',
        e: 'Nobody measures',
        mmr: 350,
        tags: ['Retrospectives & Improvement', 'Measurement'],
        explanation: 'Teams routinely collect project data and seldom use it systematically in retrospectives, relying on ' +
            'memory and anecdote, consistently across four studies. No study yet measures whether the data-informed ' +
            'retrospective outperforms; the finding is that the data is not the input.'
    },
    {
        setup: 'A coach designs an improvement loop and wants developers to keep turning up.',
        question: 'What keeps them coming?',
        a: 'Attendance rules',
        b: 'Refreshments',
        c: 'Visible change',
        e: 'Long sessions',
        mmr: 350,
        tags: ['Retrospectives & Improvement', 'Delivery'],
        explanation: 'An iterative improvement process inside agile teams produced positive effects across five consecutive ' +
            'projects, and developers took part willingly because the changes to their practices were rapid and ' +
            'visible. Nothing about the loop mandated attendance; the results did.'
    },
    {
        setup: 'A coach wants to show a team its improvement without asking how it feels.',
        question: 'Which measure is objective?',
        a: 'Reported team mood',
        b: 'Perceived code quality',
        c: 'Retro items solved',
        e: 'A satisfaction score',
        mmr: 350,
        tags: ['Retrospectives & Improvement', 'Measurement'],
        explanation: 'A design-science study identified 29 objective measures of Scrum team effectiveness from work management ' +
            'systems, such as retrospective items solved by the next sprint and sprint goals met. They are not yet ' +
            'validated against outcomes, and they need no survey.'
    },
    {
        setup: 'A team calls Kanban easy and then misapplies its key concepts for a year.',
        question: 'What do both facts share?',
        a: 'Nothing',
        b: 'Bad tooling',
        c: 'The survey',
        e: 'Bad luck',
        mmr: 350,
        tags: ['Flow & Work-in-Progress', 'Kanban'],
        explanation: 'Among 146 experienced practitioners, Kanban was rated easy to learn and useful, and the reported ' +
            'challenges were organisational support and culture, implementation difficulty, lack of training and ' +
            'misunderstanding of key concepts. Easy to learn and misunderstood are the same respondents.'
    },
    {
        setup: 'A coach is asked why so many Scrum teams end up with a flow-based hybrid.',
        question: 'What drives the move?',
        a: 'Marketing for Kanban',
        b: 'Pressure from vendors',
        c: 'Problems with Scrum',
        e: 'Mandates from executives',
        mmr: 350,
        tags: ['Flow & Work-in-Progress', 'Kanban'],
        explanation: 'A review of 38 studies found nearly all method transitions run from Scrum to Kanban or to a hybrid, with ' +
            'problems experienced with Scrum as the stated reasons, and nearly all hybrid teams use flow rather than ' +
            'sprints. The push comes from inside the sprint.'
    },
    {
        setup: 'A coach lists psychological distress as a software waste and is told that is not a real waste.',
        question: 'Is it on the list?',
        a: 'No',
        b: 'Sometimes',
        c: 'Yes',
        e: 'Never',
        mmr: 350,
        tags: ['Flow & Work-in-Progress', 'Delivery'],
        explanation: 'The empirical taxonomy from two years of participant observation names nine software wastes, and ' +
            'psychological distress is one of them, alongside extraneous cognitive load and knowledge loss. The ' +
            'taxonomy comes from a grounded theory study and is not statistically generalisable, but distress is on ' +
            'it.'
    },
    {
        setup: 'A coach is asked to pick the scaling framework that will make the teams most effective.',
        question: 'Which framework wins?',
        a: 'SAFe above all',
        b: 'LeSS above all',
        c: 'None in particular',
        e: 'Scrum of Scrums',
        mmr: 350,
        tags: ['Scaling & Transformation', 'Measurement'],
        explanation: 'Across 15,078 team members in 4,013 teams, the choice among SAFe, LeSS, Scrum of Scrums, a custom method ' +
            'or none did not markedly influence team effectiveness. Differences were detectable and too small to ' +
            'matter, so the pick is not where the effectiveness comes from.'
    },
    {
        setup: 'A programme assumes a self-managing team cannot sit inside a hierarchy.',
        question: 'Can the two coexist?',
        a: 'They cannot',
        b: 'Hierarchy wins',
        c: 'They coexisted',
        e: 'Teams win',
        mmr: 350,
        tags: ['Scaling & Transformation', 'Delivery'],
        explanation: 'In a longitudinal large-scale case, self-managing and hierarchically organised teams coexisted, agile and ' +
            'plan-driven practices were mutually enabling, and the method did not scale by adding identical teams. The ' +
            'nine propositions are a case study\'s, not measured effects.'
    },
    {
        setup: 'A coach tries to map how teams coordinate and finds meetings, roles and artefacts everywhere.',
        question: 'What kinds were found?',
        a: 'Meetings and nothing else',
        b: 'Tools and nothing else',
        c: 'Meetings, roles, tools',
        e: 'Roles and nothing else',
        mmr: 350,
        tags: ['Scaling & Transformation', 'Facilitation'],
        explanation: 'Over 1.5 years in one firm, 27 inter-team coordination mechanisms fell into three kinds, coordination ' +
            'meetings such as communities of practice, coordination roles such as program architects, and tools and ' +
            'artefacts such as inter-team boards, each with technical, organisational, physical and social ' +
            'characteristics.'
    },
    {
        setup: 'A coach works with two low-distance distributed teams whose integration is going fine.',
        question: 'Why is that plausible?',
        a: 'Luck is involved',
        b: 'Tooling is better',
        c: 'Distance is small',
        e: 'Modules are fewer',
        mmr: 350,
        tags: ['Teams, Autonomy & Safety', 'Architecture'],
        explanation: 'Communication structure and architecture are aligned in distributed development and integration is where ' +
            'it breaks first, but the effect is strongest where distance is greatest, and low-distance distributed ' +
            'teams are reported to overcome it. Two nearby teams are the case the boundary describes.'
    },
    {
        setup: 'A coach is asked which team states to build, beyond running the ceremonies.',
        question: 'Which states matter?',
        a: 'Velocity and pace',
        b: 'Tooling and boards',
        c: 'Safety and shared models',
        e: 'Titles and grades',
        mmr: 350,
        tags: ['Teams, Autonomy & Safety', 'Team Dynamics'],
        explanation: 'Across 74 studies, team orientation, psychological safety, shared mental models and transactive memory ' +
            'are the key emergent states through which agile teams reach effectiveness, and reflexivity, shared ' +
            'leadership and empowering behaviour are the processes. The ceremonies are the occasions those run on.'
    },
    {
        setup: 'A coach assesses a Scrum team on responsiveness, stakeholder concern and improvement, and stops there.',
        question: 'Which two are missing?',
        a: 'Tooling and cadence',
        b: 'Velocity and size',
        c: 'Autonomy and support',
        e: 'Pay and tenure',
        mmr: 350,
        tags: ['Teams, Autonomy & Safety', 'Facilitation'],
        explanation: 'Scrum team effectiveness depends on five factors: responsiveness, stakeholder concern, continuous ' +
            'improvement, team autonomy and management support, validated on about 5,000 developers. Autonomy and ' +
            'management support are the two a team-level assessment tends to leave out.'
    },
    {
        setup: 'A coach is told stage gates give the organisation speed and control at once.',
        question: 'What did 181 developers report?',
        a: 'Gates raised speed',
        b: 'Gates cut cost',
        c: 'Gates slowed and cost',
        e: 'Gates did nothing',
        mmr: 350,
        tags: ['Outcomes & Method Effect', 'Delivery'],
        explanation: 'In a survey of 181 software developers, adopting stage-gate principles was negatively associated with ' +
            'speed and cost performance, while sprints related positively to quality and to on-time and on-budget ' +
            'completion. Control was not measured; speed and cost went the wrong way.'
    },
    {
        setup: 'A coach is asked to promise that Scrum will fix a programme\'s cost overruns.',
        question: 'What did practitioners report?',
        a: 'Costs were fixed',
        b: 'Schedules were fixed',
        c: 'No cost benefit',
        e: 'Scope was fixed',
        mmr: 350,
        tags: ['Outcomes & Method Effect', 'Measurement'],
        explanation: 'Eighty-eight Scrum professionals reported no demonstrable benefit on cost control, schedule management or ' +
            'scope handling, and modest gains in quality, benefits realisation and stakeholder connection. The promise ' +
            'the coach is asked for is the one the data does not support.'
    },
    {
        setup: 'A coach wants project agility and asks what the team itself contributes to it.',
        question: 'What raises agility?',
        a: 'Tenure and seniority',
        b: 'Size and budget',
        c: 'Autonomy and diversity',
        e: 'Fewer clients involved',
        mmr: 350,
        tags: ['Outcomes & Method Effect', 'Team Dynamics'],
        explanation: 'Across 292 agile projects, team autonomy, team diversity and client collaboration related positively to ' +
            'project agility, which related to on-time and on-budget completion and to success ratings from sponsor, ' +
            'client and team. The team\'s adaptive performance carried part of the effect.'
    },
    {
        setup: 'A coach is asked whether agile teams measure for different reasons than traditional projects.',
        question: 'What did the review conclude?',
        a: 'Entirely different',
        b: 'Mostly different',
        c: 'Much the same',
        e: 'Not at all',
        mmr: 350,
        tags: ['Estimation & Planning', 'Measurement'],
        explanation: 'A review of thirty industrial studies found metric use in agile teams resembles traditional development: ' +
            'sprint planning, progress tracking, quality measurement, fixing process problems and motivating people. ' +
            'Velocity and effort estimates were the most influential metrics.'
    },
    {
        setup: 'A coach proposes improving estimates by targeting consistency rather than accuracy first.',
        question: 'Why does that make sense?',
        a: 'It is easier',
        b: 'It is cheaper',
        c: 'Inconsistency blocks learning',
        e: 'It is faster',
        mmr: 350,
        tags: ['Estimation & Planning', 'Measurement'],
        explanation: 'The same professional estimating the same task twice differed by a mean of 71 percent. Highly ' +
            'inconsistent estimates will, on average, be inaccurate and difficult to learn from, so consistency is the ' +
            'precondition for the feedback loop that accuracy needs.'
    },
    {
        setup: 'A coach is told user stories have been proven ineffective and should be dropped.',
        question: 'What is the actual state?',
        a: 'Proven ineffective',
        b: 'Proven effective',
        c: 'Perceived effective',
        e: 'Never studied',
        mmr: 350,
        tags: ['Estimation & Planning', 'Requirements'],
        explanation: 'Practitioners agree that user stories, a template and INVEST-style guidelines improve their productivity ' +
            'and deliverable quality, in a survey of 182 with 21 interviews. That is perceived effectiveness; the ' +
            'authors note no scientific evidence of actual effectiveness existed. Neither proven claim is true.'
    },
    {
        setup: 'A coach is asked whether reflexivity affects effectiveness and efficiency the same way.',
        question: 'Do the two move together?',
        a: 'The same way',
        b: 'Neither affected',
        c: 'Opposite ways',
        e: 'Only efficiency',
        mmr: 350,
        tags: ['Retrospectives & Improvement', 'Team Dynamics'],
        explanation: 'Across 332 members of 34 software projects, reflexivity and outcome interdependence had synergistic and ' +
            'antagonistic effects on effectiveness, and the opposite pattern held for efficiency. Agile teams were ' +
            'more effective and less efficient than plan-driven ones on that account.'
    },
    {
        setup: 'A coach is asked whether retrospectives make a team more reflexive.',
        question: 'What did the survey find?',
        a: 'Less reflexive',
        b: 'No change',
        c: 'More reflexive',
        e: 'Only stand-ups do',
        mmr: 350,
        tags: ['Retrospectives & Improvement', 'Team Dynamics'],
        explanation: 'Retrospectives enhance team reflexivity and elaboration of information, in a survey of agile teams. ' +
            'Elaboration attenuates subgroup conflict, and the reflexivity, unexpectedly, exacerbates it, so the ' +
            'practice does what it promises and the promise has a cost.'
    },
    {
        setup: 'A coach wants to prove that data-informed retrospectives outperform experience-based ones.',
        question: 'Does that study exist?',
        a: 'Strong proof of it',
        b: 'Weak proof of it',
        c: 'No such study',
        e: 'Proof against it',
        mmr: 350,
        tags: ['Retrospectives & Improvement', 'Measurement'],
        explanation: 'Four studies agree that teams collect data and seldom use it in retrospectives, and all are survey or ' +
            'interview based. No study measures whether a data-informed retrospective outperforms an experience-based ' +
            'one on any outcome, so the proof the coach wants does not yet exist.'
    },
    {
        setup: 'A coach is asked how lean improves a software process rather than whether it does.',
        question: 'What mechanism was found?',
        a: 'Fewer people employed',
        b: 'Longer work batches',
        c: 'Earlier problem finding',
        e: 'More approval steps',
        mmr: 350,
        tags: ['Flow & Work-in-Progress', 'Delivery'],
        explanation: 'At a software services firm, lean projects outperformed non-lean ones, and the techniques improved ' +
            'learning by better problem identification and resolution, with the extension that problems must be found ' +
            'early and kept together with their solutions in time, space and person.'
    },
    {
        setup: 'A coach is asked why two teams with identical WIP limits get different flow.',
        question: 'What differs?',
        a: 'Nothing at all',
        b: 'The board colour',
        c: 'Capacity and refill',
        e: 'The sprint length',
        mmr: 350,
        tags: ['Flow & Work-in-Progress', 'Kanban'],
        explanation: 'Sustainable flow depends on the relationship between replenishment rate, resource capacity and WIP ' +
            'limits, not on the limit alone, per simulation. Two teams with the same limit and different capacity or ' +
            'refill rates get different queues and different idle time.'
    },
    {
        setup: 'A coach is asked which lean practices the BBC team actually used to get its result.',
        question: 'Which were named?',
        a: 'Sprints, points and velocity charts',
        b: 'Gates, sign-offs and formal reviews',
        c: 'Visual management and small batches',
        e: 'Pairing, test-first and refactoring',
        mmr: 350,
        tags: ['Flow & Work-in-Progress', 'Measurement'],
        explanation: 'The BBC Worldwide case attributes its 37 percent lead-time gain to visual management, team-based problem ' +
            'solving, smaller batch sizes and statistical process control, over twelve months of direct observation. ' +
            'It is one team, and the practices are named.'
    },
    {
        setup: 'A coach is told the transformation will let any developer be swapped onto any team.',
        question: 'What does research say?',
        a: 'Full interchangeability',
        b: 'No interchangeability',
        c: 'Limited interchangeability',
        e: 'Only for juniors',
        mmr: 350,
        tags: ['Scaling & Transformation', 'Team Dynamics'],
        explanation: 'In a large-scale transformation, team interchangeability can be limited and specialisation may be ' +
            'required. Without a common framework and sufficient training and coaching, the recipe fails, which a ' +
            'second study independently corroborates.'
    },
    {
        setup: 'A coach reviews a transformation whose teams still call themselves mid-transformation years on.',
        question: 'How many stay mid-transformation?',
        a: 'Almost none',
        b: 'About a fifth',
        c: 'Most of them',
        e: 'None at all',
        mmr: 350,
        tags: ['Scaling & Transformation', 'Delivery'],
        explanation: 'In one survey, 80 percent of organisations used SAFe and were still mid-transformation years later, ' +
            'corroborating the finding that focusing on initial adoption rather than normalisation is a main reason ' +
            'large-scale transformations fail. Being mid-transformation for years is the norm the finding describes.'
    },
    {
        setup: 'A coach is asked to promise a transformation will succeed because it is agile.',
        question: 'What do change efforts usually do?',
        a: 'Agile is exempt',
        b: 'Most succeed',
        c: 'Two thirds fail',
        e: 'Nobody knows',
        mmr: 350,
        tags: ['Scaling & Transformation', 'Delivery'],
        explanation: 'About two thirds of organisational change efforts are judged unsuccessful regardless of the change method ' +
            'used, and agile is unlikely to deliver the expected results for most organisations. The figure is from ' +
            'the general change literature, and a transformation is a change effort.'
    },
    {
        setup: 'A coach is told to restructure teams to match a target architecture, citing open-source projects as the model.',
        question: 'What is wrong with the model?',
        a: 'Nothing is wrong',
        b: 'They are too small',
        c: 'They do not mirror',
        e: 'They are too old',
        mmr: 350,
        tags: ['Teams, Autonomy & Safety', 'Architecture'],
        explanation: 'Open-source projects largely do not obey Conway\'s Law, owing to the scale-free structure of both the ' +
            'module network and the developer network. Open-source contribution differs from employed teams with ' +
            'assigned ownership, so it is a poor model in either direction.'
    },
    {
        setup: 'A coach sees a new team settle into a common structure within its first year.',
        question: 'What should the coach expect?',
        a: 'Fewest defects',
        b: 'Stable structure',
        c: 'More defects',
        e: 'Faster delivery',
        mmr: 350,
        tags: ['Teams, Autonomy & Safety', 'Team Dynamics'],
        explanation: 'Among thirty agile teams, the most common organisational pattern, found in over 37 percent, was ' +
            'characteristic of communities under twelve months old and carried the highest number of defects. It ' +
            'disappears in established teams, so the first year is when it bites.'
    },
    {
        setup: 'A coach is asked what shared leadership and empowering behaviour do for a team.',
        question: 'What are they?',
        a: 'Emergent states',
        b: 'Team inputs',
        c: 'Effectiveness processes',
        e: 'Team outcomes',
        mmr: 350,
        tags: ['Teams, Autonomy & Safety', 'Team Dynamics'],
        explanation: 'Across 74 studies, reflexivity, shared leadership and empowering behaviour are the processes through ' +
            'which agile teams reach effectiveness, distinct from the emergent states such as psychological safety and ' +
            'shared mental models. The review uses the input-mediator-outcome model to sort them.'
    },
    {
        setup: 'A coach is asked whether the meta-analytic effects of agile are larger inside software than outside it.',
        question: 'Where are they larger?',
        a: 'Inside software',
        b: 'Equal everywhere',
        c: 'Outside software',
        e: 'Nowhere',
        mmr: 350,
        tags: ['Outcomes & Method Effect', 'Measurement'],
        explanation: 'A pre-registered meta-analysis of 41 studies found agile project management effects stronger outside ' +
            'software than within it, and stronger in published than unpublished records. The software-specific figure ' +
            'is the lower bound of the two.'
    },
    {
        setup: 'A coach is asked why agile teams in one study were more effective and less efficient than plan-driven ones.',
        question: 'What explained it?',
        a: 'Tooling and dashboards',
        b: 'Team size and budget',
        c: 'Reflexivity and interdependence',
        e: 'Sprint length and cadence',
        mmr: 350,
        tags: ['Outcomes & Method Effect', 'Delivery'],
        explanation: 'Agile teams demonstrated higher outcome interdependence and team reflexivity, and thereby higher ' +
            'effectiveness but lower efficiency, compared to plan-driven teams, across 332 members of 34 projects. ' +
            'Agile also did better on innovative work and plan-driven on routine work.'
    },
    {
        setup: 'A coach is told that once a large company adopts agile, every practice grows quickly.',
        question: 'Which practices grew strongly?',
        a: 'Every practice grew',
        b: 'One practice grew',
        c: 'No strong growth',
        e: 'All practices fell',
        mmr: 350,
        tags: ['Outcomes & Method Effect', 'Delivery'],
        explanation: 'Over six years and 1,969 practitioners at Microsoft, no individual agile practice exhibited strong growth ' +
            'trends, and adoption overall grew more slowly than expected. Some teams with similar practices declared ' +
            'themselves agile and others did not.'
    },
    {
        setup: 'A coach is told experienced point-estimators do not suffer the accuracy penalty found in novices.',
        question: 'What did experience change?',
        a: 'Removal',
        b: 'Reversal',
        c: 'Nothing',
        e: 'Doubling',
        mmr: 350,
        tags: ['Estimation & Planning', 'Measurement'],
        explanation: 'Relative estimates in story points were less accurate and slower to produce than absolute estimates in ' +
            'hours, even when only considering developers with extensive prior experience in story-point estimation ' +
            'for both tasks. Experience did not buy the penalty back.'
    },
    {
        setup: 'A coach is asked whether making an anchor vaguer would weaken its pull.',
        question: 'What did the experiments find?',
        a: 'Vaguer is weaker',
        b: 'Vaguer is stronger',
        c: 'No difference',
        e: 'Vaguer is neutral',
        mmr: 350,
        tags: ['Estimation & Planning', 'Facilitation'],
        explanation: 'Three experiments with 381 professionals found no decrease in the anchoring effect with decreasing anchor ' +
            'precision or source credibility. Vaguer numbers from less credible people anchored just as hard, so all ' +
            'potentially anchoring information should be kept away from estimation.'
    },
    {
        setup: 'A coach wants to know whether obsolete requirements bias practitioners as much as students.',
        question: 'What did the field show?',
        a: 'A larger effect',
        b: 'The same effect',
        c: 'A smaller effect',
        e: 'No effect',
        mmr: 350,
        tags: ['Estimation & Planning', 'Requirements'],
        explanation: 'Across six experiments, obsolete requirements triggered overestimation in every one, and the effect was ' +
            'smaller in the field setting than with students as subjects. It was still systematic, around twice the ' +
            'share of obsolete requirements included, with a wide credible interval.'
    },
    {
        setup: 'A coach is told owners on actions are enough and no facilitator or sponsor is needed.',
        question: 'What did the one study need?',
        a: 'Owners and nothing',
        b: 'Nothing at all',
        c: 'A facilitator too',
        e: 'A tracking tool',
        mmr: 350,
        tags: ['Retrospectives & Improvement', 'Facilitation'],
        explanation: 'Retrospectives measurably improve process when actions have owners, are tracked independently and are ' +
            'sponsored by management, and the one study demonstrating the effect also required a dedicated ' +
            'facilitator. Without that scaffolding, follow-through is inconsistent.'
    },
    {
        setup: 'A coach is asked to name the failure modes that make improvement programmes backslide.',
        question: 'Which is one of the four?',
        a: 'Too much training',
        b: 'Too few tools',
        c: 'Chasing short-term metrics',
        e: 'Too much autonomy',
        mmr: 350,
        tags: ['Retrospectives & Improvement', 'Delivery'],
        explanation: 'The longitudinal study of 204 improvement projects identified four failure modes: initiative fatigue as ' +
            'leaders withdraw support, tool overzeal that switches approaches, chasing short-term metrics misaligned ' +
            'with purpose, and dogmatic implementations that shut out meaningful engagement.'
    },
    {
        setup: 'A coach compares agile and plan-driven teams on reflexivity and interdependence.',
        question: 'Which scored higher on both?',
        a: 'Plan-driven',
        b: 'Neither',
        c: 'Agile',
        e: 'Both equal',
        mmr: 350,
        tags: ['Retrospectives & Improvement', 'Team Dynamics'],
        explanation: 'Agile teams demonstrated higher outcome interdependence and team reflexivity, and thereby higher ' +
            'effectiveness but lower efficiency, compared to teams adopting plan-driven methods, across 332 members of ' +
            '34 projects. The two factors interact, and agile teams carry more of each.'
    },
    {
        setup: 'A coach is asked what determines whether practitioners keep using Kanban.',
        question: 'What keeps Kanban in use?',
        a: 'Board features and colours',
        b: 'Sprint length and cadence',
        c: 'Support and social influence',
        e: 'Ticket volume and size',
        mmr: 350,
        tags: ['Flow & Work-in-Progress', 'Kanban'],
        explanation: 'Among 146 experienced Kanban practitioners, organisational support and social influence were considered ' +
            'important determinants for Kanban use, alongside perceiving it as easy to learn and useful. The ' +
            'challenges named were culture, implementation, training and misunderstood concepts.'
    },
    {
        setup: 'A coach is asked what most hybrid Scrum-Kanban teams keep from each side.',
        question: 'What do nearly all keep?',
        a: 'Sprints from Scrum',
        b: 'Nothing from Kanban',
        c: 'Flow from Kanban',
        e: 'Nothing from Scrum',
        mmr: 350,
        tags: ['Flow & Work-in-Progress', 'Kanban'],
        explanation: 'A review of 38 studies found almost all teams combining Scrum and Kanban use flow instead of a sprint, ' +
            'and nearly all transitions run from Scrum toward Kanban or a hybrid, for reasons rooted in problems with ' +
            'Scrum. The sprint is the part that goes.'
    },
    {
        setup: 'A coach cites lean results and is asked what the two supporting comparisons fail to control.',
        question: 'What is uncontrolled?',
        a: 'Size of the team',
        b: 'Choice of language',
        c: 'Selection into lean',
        e: 'Choice of tooling',
        mmr: 350,
        tags: ['Flow & Work-in-Progress', 'Delivery'],
        explanation: 'Lean practices outperformed non-lean ones in two single-organisation comparisons, an Indian services firm ' +
            'and a BBC division, and neither controls for selection into the lean programme. The projects that went ' +
            'lean may have differed before they did.'
    },
    {
        setup: 'A coach is asked which planning activities have to line up between programme and team levels.',
        question: 'Which four?',
        a: 'Hiring, budget, tooling, review',
        b: 'Testing, release, support, sales',
        c: 'Specification, prioritisation, estimation, allocation',
        e: 'Design, coding, testing, deployment',
        mmr: 350,
        tags: ['Scaling & Transformation', 'Delivery'],
        explanation: 'In a unit of thirteen teams, a lack of dependency awareness emerged from misaligned specification, ' +
            'prioritisation, estimation and allocation between the agile team level and the traditional inter-team ' +
            'level, and that lack prevented effective coordination. Those four are the seam.'
    },
    {
        setup: 'A coach is asked whether dependencies between stories are rare enough to ignore.',
        question: 'What did five years of data say?',
        a: 'Rare and harmless',
        b: 'Common and harmless',
        c: 'Rare and costly',
        e: 'Common and costly',
        mmr: 350,
        tags: ['Scaling & Transformation', 'Measurement'],
        explanation: 'Across more than 70 teams over five years, dependencies among user stories affected around ten percent of ' +
            'stories and had considerable implications: impact on releases and increased coordination complexity for ' +
            'members of different teams. Rare is not the same as ignorable.'
    },
    {
        setup: 'A coach is asked who initiates changes in a programme\'s coordination meetings.',
        question: 'Who did, in the two programmes?',
        a: 'Only managers',
        b: 'Only teams',
        c: 'Both directions',
        e: 'Only coaches',
        mmr: 350,
        tags: ['Scaling & Transformation', 'Facilitation'],
        explanation: 'In two large programmes, transitions between scheduled and unscheduled coordination meetings were ' +
            'initiated both bottom-up and top-down. Programme management needs to be sensitive to coordination needs ' +
            'as they change, rather than own the format.'
    },
    {
        setup: 'A coach is asked how autonomy reaches project performance, if it does.',
        question: 'What is the chain?',
        a: 'Autonomy to speed',
        b: 'Autonomy to cost',
        c: 'Empowerment to innovation',
        e: 'Autonomy to tenure',
        mmr: 350,
        tags: ['Teams, Autonomy & Safety', 'Team Dynamics'],
        explanation: 'Team autonomy and agile communication contribute to psychological empowerment, which produces innovative ' +
            'team behaviour, which in turn affects project performance. Autonomy is corroborated as a factor by two ' +
            'other studies in the ledger.'
    },
    {
        setup: 'A coach is asked whether the four links in sustained agile usage are each optional.',
        question: 'How many are necessary?',
        a: 'Only one',
        b: 'Only two',
        c: 'All four',
        e: 'None at all',
        mmr: 350,
        tags: ['Teams, Autonomy & Safety', 'Delivery'],
        explanation: 'Management support drives sustained agile usage, mediated serially by agile training, agile mindset and ' +
            'team resilience, and all four are necessary for sustained adoption. Management support is independently ' +
            'corroborated by three other studies in the ledger.'
    },
    {
        setup: 'A coach is asked which two team outcomes psychological safety improves in software teams.',
        question: 'Which two?',
        a: 'Pay and tenure',
        b: 'Speed and cost',
        c: 'Reflexivity and performance',
        e: 'Size and scope',
        mmr: 350,
        tags: ['Teams, Autonomy & Safety', 'Team Dynamics'],
        explanation: 'In software teams, psychological safety has a positive effect on both team reflexivity and team ' +
            'performance, and autonomy increases safety. The safety-to-performance link is strong and general; the ' +
            'autonomy antecedent is contested.'
    },
    {
        setup: 'A coach is asked how project success was measured in the 292-project agility study.',
        question: 'What was in the measure?',
        a: 'Velocity, points, sprints, tickets',
        b: 'Satisfaction, morale, mood, trust',
        c: 'Time, budget, specs, ratings',
        e: 'Cost, revenue, margin, profit',
        mmr: 350,
        tags: ['Outcomes & Method Effect', 'Measurement'],
        explanation: 'Project success was measured by on-time completion, on-budget completion, specifications\' attainment, and ' +
            'success ratings by the sponsor, client and team members. Project agility related positively to that ' +
            'measure, partly through the team\'s adaptive performance.'
    },
    {
        setup: 'A coach is asked what the hybrid study recommends organisations develop first.',
        question: 'Which practice comes first?',
        a: 'Agile practice',
        b: 'Modern tooling',
        c: 'Traditional practice',
        e: 'Formal certification',
        mmr: 350,
        tags: ['Outcomes & Method Effect', 'Delivery'],
        explanation: 'The study of project managers found a traditional-leaning hybrid with high teamwork quality scored ' +
            'highest, and recommends organisations have good traditional project management practices before planning ' +
            'to implement agile ones, so each approach compensates for the other\'s risks.'
    },
    {
        setup: 'A coach is asked whether the practice-count finding holds for very large organisations.',
        question: 'Does size change it?',
        a: 'It strengthens',
        b: 'It holds steady',
        c: 'Size blunts it',
        e: 'It fully reverses',
        mmr: 350,
        tags: ['Outcomes & Method Effect', 'Agile Principles'],
        explanation: 'Adopting more practices in combination correlates with better outcomes within the range studied, and ' +
            'large organisation size and a traditional culture are detrimental however many practices are adopted. The ' +
            'finding holds inside the container it was measured in.'
    }
];
exports.default = agileCoachQuestions;
