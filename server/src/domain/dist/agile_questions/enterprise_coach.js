"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const enterpriseCoachQuestions = [
    {
        setup: 'Forty teams keep colliding on releases and nobody owns the dependencies.',
        question: 'What does SAFe most reliably deliver?',
        a: 'Speed',
        b: 'Savings',
        c: 'Visibility',
        e: 'Autonomy',
        mmr: 400,
        tags: ['Scaling & Transformation', 'Delivery'],
        explanation: 'The benefits most consistently reported from SAFe adoption are transparency and visibility, and ' +
            'improved coordination across teams. Note what is not on that list: speed, cost and defect rates are the ' +
            'reasons most often given for adopting it and are not what the reporting consistently shows. Forty teams that ' +
            'can see each other\'s dependencies is a real gain, and it is a different gain from shipping sooner.'
    },
    {
        setup: 'A leader asks why ten teams should lose two days to plan together.',
        question: 'What does the joint session buy?',
        a: 'Better estimates',
        b: 'Shorter backlogs',
        c: 'Surfaced dependencies',
        e: 'Fewer meetings',
        mmr: 400,
        tags: ['Scaling & Transformation', 'Facilitation'],
        explanation: 'Dependencies between ten teams surface in an afternoon of people in one room, or over weeks of ' +
            'messages and missed assumptions. Coordination across teams is one of the two benefits most consistently ' +
            'reported from scaled adoption, alongside transparency. Two days is the visible cost; the invisible one is the ' +
            'integration failure nobody predicted, and that is what is being bought off.'
    },
    {
        setup: 'You want a modular architecture and the org is three siloed functional departments.',
        question: 'How certain is the mirroring?',
        a: 'Always mirrors',
        b: 'Usually mirrors',
        c: 'Not necessarily',
        e: 'Mirrors backwards',
        mmr: 400,
        tags: ['Teams, Autonomy & Safety', 'Architecture'],
        explanation: 'Conway\'s Law is quoted with more confidence than the software evidence carries. Mirroring of ' +
            'organisational structure onto system architecture holds for physical systems and does not necessarily hold ' +
            'for software, and what realises the alignment is a task-level rather than a team-level view. Open-source ' +
            'projects largely do not obey it at all. The pressure is real; the outcome is not automatic.'
    },
    {
        setup: 'Every customer feature needs three teams and takes a quarter to deliver.',
        question: 'What does restructuring require to work?',
        a: 'No further investment',
        b: 'Much smaller teams',
        c: 'Training and coaching',
        e: 'New delivery tooling',
        mmr: 400,
        tags: ['Scaling & Transformation', 'Team Dynamics'],
        explanation: 'Cutting teams so one can deliver a whole slice is the standard advice and it is not free. In ' +
            'large-scale transformation, team interchangeability can be limited and specialisation may still be required, ' +
            'and without a common framework plus sufficient training and coaching the implementation lacks common ' +
            'direction. Nothing here supports the plain claim that feature teams outperform component teams.'
    },
    {
        setup: 'A year after a successful improvement programme, half the gains have quietly reverted.',
        question: 'What is the root cause?',
        a: 'A missing culture',
        b: 'Wrong tools',
        c: 'Leaders withdrew',
        e: 'Staff turnover',
        mmr: 400,
        tags: ['Retrospectives & Improvement', 'Measurement'],
        explanation: 'A longitudinal study of 204 improvement projects found about half backslide within a year and a third ' +
            'within two. The root cause is that sustaining improvement involves every level of the organisation, and ' +
            'leaders stop engaging. The myth the data debunks is that a continuous-improvement culture emerges among ' +
            'staff on its own.'
    },
    {
        setup: 'An org wants to scale but resists adding roles and layers, and asks LeSS or SAFe.',
        question: 'What does the comparison evidence show?',
        a: 'LeSS wins',
        b: 'SAFe wins',
        c: 'Barely any comparison',
        e: 'Context decides it',
        mmr: 400,
        tags: ['Scaling & Transformation', 'Architecture'],
        explanation: 'Large-scale agile methods had not been compared against each other on empirical evidence until very ' +
            'recently, and the literature emphasises the practices of commercial frameworks over their underlying ' +
            'principles. The reasoned answer is still available, that LeSS scales Scrum with minimal added structure while ' +
            'SAFe adds a great deal, but it is a reasoned answer and not a measured one. Say which you are giving.'
    },
    {
        setup: 'Standups happen, boards exist, and managers use both to track individuals.',
        question: 'What does adoption usually look like?',
        a: 'Full replacement',
        b: 'Clean rollout',
        c: 'Partial adoption',
        e: 'Rapid maturity',
        mmr: 400,
        tags: ['Scaling & Transformation', 'Team Dynamics'],
        explanation: 'Most organisations adopting a scaled framework keep running a mix of old and new methods and take up ' +
            'only a subset of what the framework specifies. The ceremonies get retained and the intent behind them gets ' +
            'inverted, which is what a board used to track individuals is. This is the normal state rather than a failed ' +
            'one, and knowing that changes what a coach works on: the mix, not the checklist.'
    },
    {
        setup: 'A director proposes ranking every team by velocity each month.',
        question: 'Why does the ranking not work?',
        a: 'Too infrequent',
        b: 'Too coarse',
        c: 'Scales differ',
        e: 'Teams object',
        mmr: 400,
        tags: ['Estimation & Planning', 'Measurement'],
        explanation: 'A point is defined by the team that estimated it, so two teams\' velocities are numbers on different ' +
            'scales and ranking them compares nothing. The measurement behind that: when twenty professionals completed ' +
            'the same five tasks, relative effort was far from developer-independent, especially for the least productive, ' +
            'so there is no common scale to normalise to.'
    },
    {
        setup: 'A programme demands the full year planned upfront because the process must be predictable.',
        question: 'What most predicts transformation success?',
        a: 'Upfront planning',
        b: 'Tooling choice',
        c: 'Management support',
        e: 'Framework brand',
        mmr: 400,
        tags: ['Scaling & Transformation', 'Delivery'],
        explanation: 'The most salient success factors for large-scale agile transformation are management support, ' +
            'choosing and customising the model rather than adopting it whole, training and coaching, and mindset and ' +
            'alignment. Planning depth is not among them. The argument that complex work resists upfront annual planning ' +
            'is intuitive and this ledger grades the underlying claim unsupported, so it is not what this question rests on.'
    },
    {
        setup: 'A transformation improved ceremonies but delivery got slower over two years.',
        question: 'Which practice was most likely skipped?',
        a: 'Daily standups',
        b: 'Backlog refinement',
        c: 'Technical excellence',
        e: 'Estimation sessions',
        mmr: 400,
        tags: ['Outcomes & Method Effect', 'Delivery'],
        explanation: 'Adopting agile principles relates significantly to project success, and regular delivery and ' +
            'technical excellence are the parts carrying that relationship. Ceremonies are the visible half and the ' +
            'cheapest to adopt. A transformation that installs the meetings and never touches the technical foundation ' +
            'gets slower as the debt compounds, which is the shape this scenario describes.'
    },
    {
        setup: 'A programme office wants to replace expert estimates with a formal model bought off the shelf.',
        question: 'What does the review find?',
        a: 'Models usually win',
        b: 'Always combine both',
        c: 'Experts usually win',
        e: 'No measurable difference',
        mmr: 400,
        tags: ['Estimation & Planning', 'Measurement'],
        explanation: 'Expert judgement was more accurate than formal estimation models in ten of sixteen studies, most often ' +
            'when the model was not calibrated to the organisation or the experts held contextual information the ' +
            'model lacked. Combining judgement with a model matched the best single method in the four studies that ' +
            'tried it.'
    },
    {
        setup: 'You want to reduce anchoring in a room of senior estimators without changing the process.',
        question: 'What blunts the anchor?',
        a: 'Nothing helps',
        b: 'Removing all numbers',
        c: 'A bias workshop',
        e: 'Anonymous silent votes',
        mmr: 400,
        tags: ['Estimation & Planning', 'Facilitation'],
        explanation: 'A workshop raising awareness of judgement biases reduced the anchoring effect on 410 professional ' +
            'developers from a large effect to a medium one and cut estimate variance threefold, without removing it. ' +
            'Learning about the bias mitigates it; nothing tested removes it.'
    },
    {
        setup: 'The estimation pack includes requirements already delivered, marked as obsolete.',
        question: 'What do obsolete items do?',
        a: 'Nothing',
        b: 'Underestimation',
        c: 'Overestimation',
        e: 'Faster estimates',
        mmr: 400,
        tags: ['Estimation & Planning', 'Requirements'],
        explanation: 'Across six experiments with 461 students and practitioners, obsolete requirements shown alongside the ' +
            'real ones triggered overestimation of roughly twice the percentage of obsolete requirements included. ' +
            'Marking them obsolete did not neutralise them; the estimators anchored on a larger system.'
    },
    {
        setup: 'A leader wants reflexivity to pay off across teams of different sizes and ages.',
        question: 'What moderates the benefit?',
        a: 'Nothing at all',
        b: 'Salary and grade',
        c: 'Size and tenure',
        e: 'Tooling and boards',
        mmr: 400,
        tags: ['Retrospectives & Improvement', 'Team Dynamics'],
        explanation: 'A meta-analysis found team reflexivity improves team performance, that the size of the benefit depends on ' +
            'team size and team tenure, and that leaders who support participation in discussion and decisions raise ' +
            'reflexivity through psychological safety. It spans work teams generally, not software alone.'
    },
    {
        setup: 'A large programme runs retrospectives and expects cross-team problems to surface in them.',
        question: 'What did they mostly raise?',
        a: 'Cross-team issues',
        b: 'Architecture',
        c: 'Team-level learning',
        e: 'Vendor issues',
        mmr: 400,
        tags: ['Retrospectives & Improvement', 'Delivery'],
        explanation: 'In one large-scale programme, 109 issues and 36 action items from retrospective reports mostly concerned ' +
            'team-level learning and improvement, with little reaching the cross-team level. A team retrospective ' +
            'looks inward, and the programme needs another mechanism for the seams.'
    },
    {
        setup: 'A programme sponsor asks what makes a retrospective produce measurable process change.',
        question: 'What turns actions into change?',
        a: 'More attendees present',
        b: 'Anonymous written input',
        c: 'Owners and sponsorship',
        e: 'Much shorter sessions',
        mmr: 400,
        tags: ['Retrospectives & Improvement', 'Facilitation'],
        explanation: 'Retrospectives measurably improve process when action items are given owners, tracked independently and ' +
            'sponsored by management. The meeting produces the list; the owner, the tracking and the sponsor are what ' +
            'turn the list into change.'
    },
    {
        setup: 'The board asks for the strongest study proving Kanban improves outcomes.',
        question: 'What kind of studies exist?',
        a: 'Controlled trials',
        b: 'Meta-analyses',
        c: 'Mostly description',
        e: 'Nothing at all',
        mmr: 400,
        tags: ['Flow & Work-in-Progress', 'Kanban'],
        explanation: 'Kanban research in software engineering is largely descriptive, which makes the true value of Kanban ' +
            'difficult to determine. The systematic mapping that found this compared 23 primary papers with 23 ' +
            'experience reports and found the same shape in both.'
    },
    {
        setup: 'A CFO asks whether paying for lean-agile coaching shows up in the numbers.',
        question: 'What did coaching change?',
        a: 'No measurable effect',
        b: 'Higher total costs',
        c: 'Cycle time halved',
        e: 'Slower feature delivery',
        mmr: 400,
        tags: ['Flow & Work-in-Progress', 'Delivery'],
        explanation: 'In two experiments with control groups, lean-agile retraining cut cycle time 81 percent against 23 ' +
            'percent for the control, and monthly coaching cut it 52 percent against 15, with development costs down ' +
            'about six percent in each. It is an unreviewed working paper, and it is the only experiment that priced ' +
            'the coaching.'
    },
    {
        setup: 'Features are finished on Friday and reach production three weeks later.',
        question: 'Where is the waste?',
        a: 'In development',
        b: 'In testing',
        c: 'In waiting',
        e: 'In planning',
        mmr: 400,
        tags: ['Flow & Work-in-Progress', 'Delivery'],
        explanation: 'A case built from version control and production logs found flow efficiency improved by cutting the idle ' +
            'time a finished feature waits before production, which is where the deployment pipeline\'s waste sat. The ' +
            'work is done; the value is not delivered; the gap is the waste.'
    },
    {
        setup: 'Six sites share one Kanban system and cannot agree on limits across them.',
        question: 'What is the named fix?',
        a: 'A central mandate',
        b: 'No limits anywhere',
        c: 'Limits by agreement',
        e: 'Separate site boards',
        mmr: 400,
        tags: ['Flow & Work-in-Progress', 'Kanban'],
        explanation: 'Defining WIP limits was a major challenge when a large multisite company scaled Kanban, alongside ' +
            'coordinating distributed teams and dividing features. The solutions found were limits set by common ' +
            'agreement between teams and a shared electronic board that teams pull from.'
    },
    {
        setup: 'A review of 74 studies asked how agile teams actually reach effectiveness.',
        question: 'Which processes matter?',
        a: 'Ceremonies and their cadence',
        b: 'Tooling and its dashboards',
        c: 'Reflexivity and shared leadership',
        e: 'Certification and its badges',
        mmr: 400,
        tags: ['Teams, Autonomy & Safety', 'Team Dynamics'],
        explanation: 'Across 74 studies, reflexivity, shared leadership and empowering behaviour are the processes through ' +
            'which agile teams reach effectiveness, and team orientation, psychological safety, shared mental models ' +
            'and transactive memory are the key emergent states. The ceremonies are the occasions those run on.'
    },
    {
        setup: 'Executives sponsored agile loudly for a year, and usage faded once they moved on.',
        question: 'What sustains usage?',
        a: 'Tooling, licences, dashboards',
        b: 'Certification, badges, titles',
        c: 'Training, mindset, resilience',
        e: 'Mandates, targets, audits',
        mmr: 400,
        tags: ['Teams, Autonomy & Safety', 'Delivery'],
        explanation: 'Management support drives sustained agile usage, mediated serially by agile training, agile mindset and ' +
            'team resilience, and all four are necessary. Support that stops at the announcement never reaches the ' +
            'mediators, so the usage it started does not survive it.'
    },
    {
        setup: 'A Scrum team has a part-time Product Owner and rotating members and asks why it stalls.',
        question: 'What does success depend on?',
        a: 'Velocity and points',
        b: 'Sprint length',
        c: 'Composition and roles',
        e: 'Tooling and boards',
        mmr: 400,
        tags: ['Teams, Autonomy & Safety', 'Facilitation'],
        explanation: 'Success at Scrum depends on team maturity, on team composition, meaning full allocation, low turnover, ' +
            'the required skills and self-management, on Scrum values, on all three roles being filled, and on the ' +
            'organisation. A part-time owner and a rotating roster fail two of those at once.'
    },
    {
        setup: 'A leader cites open-source projects as proof that structure always mirrors architecture.',
        question: 'Do open-source projects mirror?',
        a: 'Strict full mirroring',
        b: 'Partial loose mirroring',
        c: 'Largely no mirroring',
        e: 'Reverse causal mirroring',
        mmr: 400,
        tags: ['Teams, Autonomy & Safety', 'Architecture'],
        explanation: 'Open-source projects largely do not obey Conway\'s Law, owing to the scale-free structure of both the ' +
            'module network and the developer network. The example proves the opposite of what it was cited for.'
    },
    {
        setup: 'A board member asks what agile project management measurably changes for the people doing it.',
        question: 'Where is the effect largest?',
        a: 'Satisfaction and morale',
        b: 'Strain and stress',
        c: 'Performance and innovation',
        e: 'Commitment and loyalty',
        mmr: 400,
        tags: ['Outcomes & Method Effect', 'Measurement'],
        explanation: 'A pre-registered meta-analysis of 41 studies and 73,825 participants found agile project management has ' +
            'medium-to-large effects on performance and innovative behaviour, a medium effect on psychological ' +
            'empowerment, and only small effects on job satisfaction, strain and organisational commitment.'
    },
    {
        setup: 'A large company expects agile to sweep its divisions within a year of the mandate.',
        question: 'What did Microsoft measure?',
        a: 'Rapid full adoption',
        b: 'Complete practice adoption',
        c: 'Slower than expected',
        e: 'A clear reversal',
        mmr: 400,
        tags: ['Outcomes & Method Effect', 'Delivery'],
        explanation: 'Over six years and 1,969 practitioners at Microsoft, agile adoption grew more slowly than expected, no ' +
            'individual practice showed strong growth, and agile and non-agile practitioners agreed on the benefits ' +
            'and the problem areas. Scaling to large teams concerned everyone surveyed.'
    },
    {
        setup: 'A consultant says the benefits of agile are settled science.',
        question: 'What do reviews conclude?',
        a: 'Settled beyond doubt',
        b: 'Overwhelming and consistent',
        c: 'Far less than expected',
        e: 'None at all',
        mmr: 400,
        tags: ['Outcomes & Method Effect', 'Fundamentals'],
        explanation: 'A 2024 systematic review found far less scientifically confirmed empirical evidence for the benefits of ' +
            'agile than its popularity would suggest, consistent with the 2008 review that found 36 empirical studies ' +
            'among nearly two thousand. The adoption is settled; the evidence is thinner than the adoption.'
    },
    {
        setup: 'A PMO asks whether pure agile beats a hybrid that keeps some traditional planning.',
        question: 'Which scored highest?',
        a: 'Pure agile',
        b: 'Pure traditional',
        c: 'Traditional-leaning hybrid',
        e: 'No difference',
        mmr: 400,
        tags: ['Outcomes & Method Effect', 'Delivery'],
        explanation: 'A cluster analysis of project managers found a traditional-leaning hybrid with high teamwork quality ' +
            'scored highest on project success, ahead of pure agile and an agile-leaning hybrid. The authors advise ' +
            'sound traditional practice before adding agile, so each approach covers the other\'s risks.'
    },
    {
        setup: 'A PMO proposes collecting estimates by email and averaging them to save meeting time.',
        question: 'What does the average lose?',
        a: 'Nothing at all',
        b: 'A little precision',
        c: 'The bias correction',
        e: 'A little speed',
        mmr: 400,
        tags: ['Estimation & Planning', 'Facilitation'],
        explanation: 'Group discussion produced less optimistic and more accurate estimates than mechanically averaging the ' +
            'same individuals\' estimates, because the group identified activities the individuals left out. The ' +
            'average keeps the optimism and drops the correction.'
    },
    {
        setup: 'A programme replaces its expert estimator with a planning poker session and expects better numbers.',
        question: 'What does the study predict?',
        a: 'Better numbers',
        b: 'Worse numbers',
        c: 'Similar numbers',
        e: 'No numbers',
        mmr: 400,
        tags: ['Estimation & Planning', 'Measurement'],
        explanation: 'Planning poker does not outperform individual expert estimation of the same tasks; individual experts ' +
            'estimating control tasks in the same project reached similar accuracy. Poker beats the average of a ' +
            'group, which is a different bar than the expert.'
    },
    {
        setup: 'A vendor\'s rough quote is read out before your architects size the programme.',
        question: 'How much does the quote matter?',
        a: 'Not at all',
        b: 'Only if credible',
        c: 'A large effect',
        e: 'Only if precise',
        mmr: 400,
        tags: ['Estimation & Planning', 'Facilitation'],
        explanation: 'Numerical anchors had a large effect on 381 professionals\' estimates across three experiments, and ' +
            'neither lower numerical precision nor a low-credibility source reduced it. The quote anchors whether or ' +
            'not anyone believes the vendor.'
    },
    {
        setup: 'A divided team is told to reflect harder and the two camps grow further apart.',
        question: 'What helps instead?',
        a: 'More reflection',
        b: 'Fewer retros',
        c: 'Sharing information',
        e: 'A new lead',
        mmr: 400,
        tags: ['Retrospectives & Improvement', 'Team Dynamics'],
        explanation: 'Retrospectives raise both reflexivity and information elaboration; elaboration reduces the conflict ' +
            'subgroups cause, while the added reflexivity makes it worse. The mechanism to lean on in a divided team ' +
            'is the sharing, not the reflecting.'
    },
    {
        setup: 'A sponsor wants developers to own improvement and asks what makes them show up for it.',
        question: 'What did five projects show?',
        a: 'Incentive pay schemes',
        b: 'A formal mandate',
        c: 'Fast visible results',
        e: 'Peer pressure alone',
        mmr: 400,
        tags: ['Retrospectives & Improvement', 'Delivery'],
        explanation: 'An iterative improvement process inside agile teams produced positive effects across five consecutive ' +
            'projects, and developers took part willingly because the changes to their practices were rapid and ' +
            'visible. Participation followed the evidence that participating changed something.'
    },
    {
        setup: 'A portfolio lead wants to benchmark team effectiveness from the work tracker alone.',
        question: 'How many measures exist?',
        a: 'None',
        b: 'Three',
        c: 'Twenty-nine',
        e: 'Hundreds',
        mmr: 400,
        tags: ['Retrospectives & Improvement', 'Measurement'],
        explanation: 'A design-science study identified 29 objective measures across seven team effectiveness concepts, all ' +
            'derivable from work management systems such as Jira, including retrospective items solved by the next ' +
            'sprint. They are not yet validated against outcomes, and they are objective.'
    },
    {
        setup: 'A board asks which Kanban benefits it can count on and which are hopeful.',
        question: 'Which four have confidence?',
        a: 'Cost, speed, hiring, morale',
        b: 'Quality, cost, scope, risk',
        c: 'Visibility, control, flow, time-to-market',
        e: 'Safety, trust, pay, tenure',
        mmr: 400,
        tags: ['Flow & Work-in-Progress', 'Kanban'],
        explanation: 'A synthesis of twenty primary studies found the benefits with the most confidence to be work visibility, ' +
            'control of project activities, flow of work and time-to-market. Negative results are largely absent from ' +
            'the literature, so even those four carry inflated confidence.'
    },
    {
        setup: 'Your organisation is moving several teams off Scrum and a director calls it unusual.',
        question: 'How unusual is it?',
        a: 'Very unusual',
        b: 'Almost unheard of',
        c: 'The common direction',
        e: 'Usually reversed',
        mmr: 400,
        tags: ['Flow & Work-in-Progress', 'Kanban'],
        explanation: 'A review of 38 studies found nearly all reported transitions run from Scrum to Kanban or to a hybrid, and ' +
            'the stated reasons are problems experienced with Scrum. The reverse direction barely appears in the ' +
            'literature.'
    },
    {
        setup: 'A programme tracks progress with velocity and cannot see where its many parallel tasks queue.',
        question: 'What did practitioners adopt?',
        a: 'Sprint burndown charts',
        b: 'Story point totals',
        c: 'Cumulative flow measures',
        e: 'Weekly time sheets',
        mmr: 400,
        tags: ['Flow & Work-in-Progress', 'Measurement'],
        explanation: 'Flow measures built on cumulative flow diagrams were found useful by practitioners in one industrial ' +
            'case, especially for complex products with many tasks in parallel, and became part of the company\'s ' +
            'improvement work. Velocity counts what finished; the diagram shows what is waiting.'
    },
    {
        setup: 'A transformation budget is spent entirely on the launch, with nothing for the years after.',
        question: 'What does that neglect?',
        a: 'Launching',
        b: 'Tooling',
        c: 'Normalisation',
        e: 'Piloting',
        mmr: 400,
        tags: ['Scaling & Transformation', 'Delivery'],
        explanation: 'Focusing on initial adoption rather than on normalisation, meaning embedding and sustaining the method, ' +
            'is a main reason large-scale agile transformations fail. In one survey, 80 percent used SAFe and were ' +
            'still mid-transformation years later.'
    },
    {
        setup: 'A vendor cites twenty years of literature proving its framework beats the others.',
        question: 'When were they compared?',
        a: 'Since the start',
        b: 'Never',
        c: 'Only recently',
        e: 'Every year',
        mmr: 400,
        tags: ['Scaling & Transformation', 'Measurement'],
        explanation: 'Large-scale agile methods were not compared against each other on empirical evidence until recently, and ' +
            'the literature emphasises the practices of commercial frameworks over their principles. The comparison ' +
            'that finally ran found the differences negligible.'
    },
    {
        setup: 'Teams joining a release train complain they can no longer choose their own features.',
        question: 'What is the complaint?',
        a: 'A local failure',
        b: 'A rollout bug',
        c: 'The documented trade',
        e: 'A training gap',
        mmr: 400,
        tags: ['Scaling & Transformation', 'Team Dynamics'],
        explanation: 'Coordinating at scale requires teams to give up some autonomy; SAFe adoption brought better overview, ' +
            'better long-term decisions and more mutual help, and it cost limited feature choice and enforced ' +
            'refinement, across three organisations. Whether the trade is inherent to scale or to SAFe is untested.'
    },
    {
        setup: 'A portfolio lead wants to raise agile team productivity and asks for the single largest factor.',
        question: 'What does the research name?',
        a: 'Tool choice',
        b: 'Sprint length',
        c: 'Team management',
        e: 'Office design',
        mmr: 400,
        tags: ['Teams, Autonomy & Safety', 'Team Dynamics'],
        explanation: 'Agile team management is the most influential factor in agile team productivity, member turnover is ' +
            'negative for it, and team design remains a major factor. The levers are in how the team is managed and ' +
            'kept, not in the tooling.'
    },
    {
        setup: 'Leadership wants more reflection and better performance and asks what precedes both.',
        question: 'What comes first?',
        a: 'Better tooling',
        b: 'More headcount',
        c: 'Psychological safety',
        e: 'Tighter deadlines',
        mmr: 400,
        tags: ['Teams, Autonomy & Safety', 'Team Dynamics'],
        explanation: 'In software teams, autonomy increases psychological safety, and psychological safety has a positive ' +
            'effect on both team reflexivity and team performance. The safety-to-performance link is strong and ' +
            'general; the autonomy antecedent is contested against a study finding openness and a no-blame culture ' +
            'matter more.'
    },
    {
        setup: 'A board asks whether psychological safety is a wellbeing nicety or a performance variable.',
        question: 'What does it predict?',
        a: 'Wellbeing and morale',
        b: 'Nothing measured yet',
        c: 'Learning and performance',
        e: 'Turnover and absence',
        mmr: 400,
        tags: ['Teams, Autonomy & Safety', 'Team Dynamics'],
        explanation: 'Psychological safety predicts team learning behaviour and team performance, with learning behaviour ' +
            'mediating the effect, in the foundational study and a meta-analytic review. It is a performance variable ' +
            'that runs through what the team learns.'
    },
    {
        setup: 'A CFO asks whether agile or hybrid projects cost more than traditional ones for the same result.',
        question: 'What did the cost comparison show?',
        a: 'Agile costs more',
        b: 'Hybrid costs more',
        c: 'The same cost',
        e: 'Traditional costs more',
        mmr: 400,
        tags: ['Outcomes & Method Effect', 'Measurement'],
        explanation: 'Across 477 cross-industry projects, agile and hybrid approaches raised stakeholder success over ' +
            'traditional ones while achieving the same budget, time, scope and quality outcomes. Half the projects ' +
            'were hybrid, and hybrid matched agile.'
    },
    {
        setup: 'A programme adopts a practice for one reported benefit and is surprised by a side effect.',
        question: 'How common is the side effect?',
        a: 'Quite rare indeed',
        b: 'Never once reported',
        c: 'The usual case',
        e: 'Simply not possible',
        mmr: 400,
        tags: ['Outcomes & Method Effect', 'Measurement'],
        explanation: 'Two literature reviews found most commonly reported agile practices have both positive and negative ' +
            'reported effects on the conditions for project success, and only a few have a solely positive effect. The ' +
            'surprise is the expected shape.'
    },
    {
        setup: 'An executive expects agile to make people happier at work above all else.',
        question: 'How big is that effect?',
        a: 'Large',
        b: 'Medium',
        c: 'Small',
        e: 'Negative',
        mmr: 400,
        tags: ['Outcomes & Method Effect', 'Measurement'],
        explanation: 'A pre-registered meta-analysis of 41 studies found only small effects of agile project management on job ' +
            'satisfaction, strain and organisational commitment, against medium-to-large effects on performance and ' +
            'innovative behaviour. The happiness dividend is the smallest one measured.'
    },
    {
        setup: 'A portfolio office wants to price work across the company by summing story points.',
        question: 'What does the correlation allow?',
        a: 'Precise pricing',
        b: 'Rough pricing',
        c: 'Little pricing',
        e: 'Perfect pricing',
        mmr: 400,
        tags: ['Estimation & Planning', 'Measurement'],
        explanation: 'Human-estimated story points correlated strongly with development time in only 7 percent of 37 ' +
            'open-source projects and weakly in 35 percent, with misestimation in 78 percent of cases. A sum of points ' +
            'across teams inherits the weakest of those relationships, so it prices little.'
    },
    {
        setup: 'A programme staffs its estimation panel with its most technical engineers to get the tightest numbers.',
        question: 'What does the panel tend toward?',
        a: 'Accuracy',
        b: 'Pessimism',
        c: 'Optimism',
        e: 'Wide ranges',
        mmr: 400,
        tags: ['Estimation & Planning', 'Team Dynamics'],
        explanation: 'Estimators with high technical competence are more optimistic than less technical ones, and narrow ' +
            'intervals do not indicate higher accuracy. The mechanism offered is bottom-up estimation that leaves ' +
            'tasks out, and technical people are rated more skilled for optimistic estimates, which rewards the bias.'
    },
    {
        setup: 'A portfolio lead wants a leading indicator of defects across many teams.',
        question: 'What leads the bug count?',
        a: 'Velocity',
        b: 'Team size',
        c: 'Story quality',
        e: 'Sprint length',
        mmr: 400,
        tags: ['Estimation & Planning', 'Requirements'],
        explanation: 'In six agile open-source projects, a fall in user story quality preceded a rise in bugs by one to ' +
            'thirteen weeks, with rework and delayed issues following on their own lags. Story quality can be scored ' +
            'automatically, which makes it a leading indicator the portfolio can watch.'
    },
    {
        setup: 'A programme finds the same three topics in every team retrospective for two years.',
        question: 'What does recurrence signal?',
        a: 'Good memory',
        b: 'Bad facilitators',
        c: 'Uncontrollable topics',
        e: 'Lazy teams',
        mmr: 400,
        tags: ['Retrospectives & Improvement', 'Facilitation'],
        explanation: 'Over three years of retrospectives, certain topics recurred indefinitely either because they recur ' +
            'naturally as development proceeds or because the team cannot resolve them for lack of control or ' +
            'complexity. A topic that survives two years of retrospectives is one the team cannot fix from where it ' +
            'sits.'
    },
    {
        setup: 'A programme audits its retrospective outputs for reasoning and finds mostly bare instructions.',
        question: 'What share has reasoning?',
        a: 'A large majority',
        b: 'About half',
        c: 'A small minority',
        e: 'Every single one',
        mmr: 400,
        tags: ['Retrospectives & Improvement', 'Measurement'],
        explanation: 'In 963 statements from 32 student teams, only 13 percent provided justification for a strategy to be ' +
            'stopped, continued or started. It is an undergraduate sample, and it is the only count of its kind, and a ' +
            'programme audit landing near it is not a surprise.'
    },
    {
        setup: 'A programme wants a learning mechanism for problems between teams.',
        question: 'What will not supply it?',
        a: 'Programme retrospectives',
        b: 'Communities of practice',
        c: 'Team retrospectives',
        e: 'Inter-team stand-ups',
        mmr: 400,
        tags: ['Retrospectives & Improvement', 'Delivery'],
        explanation: 'In one large programme, most retrospective issues and action items concerned team-level learning, with ' +
            'little reaching across teams. The team retrospective is the mechanism that looks inward, and the ' +
            'cross-team seam needs a mechanism built for it.'
    },
    {
        setup: 'A programme mandates low WIP limits everywhere to raise throughput across the portfolio.',
        question: 'What might throughput do?',
        a: 'Rise',
        b: 'Hold',
        c: 'Fall',
        e: 'Double',
        mmr: 400,
        tags: ['Flow & Work-in-Progress', 'Measurement'],
        explanation: 'Work-in-progress correlated with productivity across 8,000 items, and a second study measured a positive ' +
            'WIP-throughput correlation of 0.4 across teams. Lower WIP buys shorter lead time and may cost throughput, ' +
            'and no study has established the limit where the trade turns.'
    },
    {
        setup: 'A board treats the Kanban literature as a balanced record of successes and failures.',
        question: 'What does the record lack?',
        a: 'Successes',
        b: 'Case studies',
        c: 'Failures',
        e: 'Definitions',
        mmr: 400,
        tags: ['Flow & Work-in-Progress', 'Measurement'],
        explanation: 'Negative results about Kanban are essentially absent from the published technical literature, and the ' +
            'research is largely descriptive. The confidence attaching to any reported benefit is inflated by the ' +
            'failures that were never written up.'
    },
    {
        setup: 'A programme invests in a faster build and lead time to production barely moves.',
        question: 'Where was the time?',
        a: 'In the build',
        b: 'In the tests',
        c: 'In the wait',
        e: 'In the code',
        mmr: 400,
        tags: ['Flow & Work-in-Progress', 'Delivery'],
        explanation: 'A case from version control and production logs found the waste in the deployment pipeline was the idle ' +
            'time a finished feature waited before production, and flow efficiency improved by cutting that wait. A ' +
            'faster build shortens the part that was already short.'
    },
    {
        setup: 'A programme keeps annual inter-team plans and quarterly team sprints and calls the mix best of both.',
        question: 'What does the case predict?',
        a: 'Best of both',
        b: 'Faster delivery',
        c: 'Lost dependency awareness',
        e: 'Lower cost',
        mmr: 400,
        tags: ['Scaling & Transformation', 'Delivery'],
        explanation: 'In a unit of thirteen teams, the hybrid of traditional inter-team planning and agile team development ' +
            'failed to coordinate because dependency awareness was lost when specification, prioritisation, estimation ' +
            'and allocation were misaligned between the levels. The two cycles could not see each other\'s ' +
            'dependencies.'
    },
    {
        setup: 'A programme treats every user story as a dependency risk and plans accordingly.',
        question: 'How many are risks?',
        a: 'All of them',
        b: 'Most of them',
        c: 'About a tenth',
        e: 'None of them',
        mmr: 400,
        tags: ['Scaling & Transformation', 'Measurement'],
        explanation: 'Tool data from more than 70 teams over five years showed dependencies affect about ten percent of user ' +
            'stories, and that those few have considerable effects on releases and coordination. Planning every story ' +
            'as a risk spends the effort on the ninety percent that carry none.'
    },
    {
        setup: 'A programme\'s coordination meetings drift from scheduled to ad hoc and back over two years.',
        question: 'What does the study make of it?',
        a: 'A failure',
        b: 'A rare event',
        c: 'A normal transition',
        e: 'A tooling gap',
        mmr: 400,
        tags: ['Scaling & Transformation', 'Facilitation'],
        explanation: 'Two large programmes moved both from scheduled to unscheduled coordination meetings and from unscheduled ' +
            'to scheduled ones, initiated top-down and bottom-up, as coordination needs changed over time. Programme ' +
            'management needs to track the need rather than fix the format.'
    },
    {
        setup: 'A programme wants innovative behaviour from teams and offers a bonus for ideas.',
        question: 'What does the research route through?',
        a: 'Incentives',
        b: 'Deadlines',
        c: 'Empowerment',
        e: 'Competition',
        mmr: 400,
        tags: ['Teams, Autonomy & Safety', 'Team Dynamics'],
        explanation: 'Team autonomy and agile communication contribute to psychological empowerment, which produces innovative ' +
            'team behaviour, which in turn affects project performance. The route runs through what the team is ' +
            'allowed to decide, not through what it is paid for deciding.'
    },
    {
        setup: 'A programme runs safety workshops for 38 teams and never states what each team expects of its members.',
        question: 'What did the study rank higher?',
        a: 'Felt safety',
        b: 'Safety workshops',
        c: 'Norm clarity',
        e: 'Team size',
        mmr: 400,
        tags: ['Teams, Autonomy & Safety', 'Team Dynamics'],
        explanation: 'In one study of 217 developers across 38 teams in five organisations, norm clarity predicted ' +
            'self-assessed team performance and job satisfaction 30 and 71 percent more strongly than psychological ' +
            'safety did. Not replicated, and the cheaper intervention.'
    },
    {
        setup: 'A programme wants developers to raise quality problems early and wonders what it costs.',
        question: 'What does safety buy?',
        a: 'Fewer questions',
        b: 'Faster releases',
        c: 'Admitted mistakes',
        e: 'Lower salaries',
        mmr: 400,
        tags: ['Teams, Autonomy & Safety', 'Team Dynamics'],
        explanation: 'Psychological safety in agile teams promotes software quality by making developers more willing to admit ' +
            'mistakes and to take initiative on quality issues, in a mixed-methods study of 20 interviews and 423 ' +
            'survey responses. The early report is the admitted mistake.'
    },
    {
        setup: 'A PMO plans to remove all traditional practice before it adds agile ones.',
        question: 'What did the profiles show?',
        a: 'Pure agile led',
        b: 'Pure traditional led',
        c: 'Traditional-leaning hybrid led',
        e: 'No profile led',
        mmr: 400,
        tags: ['Outcomes & Method Effect', 'Delivery'],
        explanation: 'A cluster analysis found a traditional-leaning hybrid with high teamwork quality scored highest on ' +
            'project success, ahead of pure agile and an agile-leaning hybrid. The authors advise sound traditional ' +
            'practice before adding agile, which is the opposite of removing it first.'
    },
    {
        setup: 'A programme ranks the agile principles by measured impact on success.',
        question: 'Which four led?',
        a: 'Simplicity, pace, tools, docs',
        b: 'Cost, scope, time, risk',
        c: 'Delivery, excellence, proactivity, collaboration',
        e: 'Pay, tenure, size, location',
        mmr: 400,
        tags: ['Outcomes & Method Effect', 'Agile Principles'],
        explanation: 'Among 298 practitioners, regular delivery, technical excellence, team proactivity and customer ' +
            'collaboration showed the highest impact on agile project success, and process simplicity was not ' +
            'significant. It is self-reported perception, which sits at the optimistic end of the measures.'
    },
    {
        setup: 'A programme claims agile beat traditional management on every one of five success dimensions.',
        question: 'On how many did it lead?',
        a: 'All five',
        b: 'Four',
        c: 'Two',
        e: 'None',
        mmr: 400,
        tags: ['Outcomes & Method Effect', 'Measurement'],
        explanation: 'Among 227 project professionals, agile led on two of five success dimensions, impact on the team and ' +
            'preparing for the future, and was undifferentiated on the other three. Undifferentiated is not reversed, ' +
            'and it is not a lead either.'
    },
    {
        setup: 'A programme relies on planning poker for its largest, riskiest epics.',
        question: 'Where is poker weakest?',
        a: 'On small items',
        b: 'On average items',
        c: 'On extreme items',
        e: 'On bug fixes',
        mmr: 400,
        tags: ['Estimation & Planning', 'Facilitation'],
        explanation: 'Planning poker improved a team\'s estimation performance in most cases but increased estimation error in ' +
            'the extreme cases, across 101 estimates from one XP team. The largest epics are the extreme cases, and ' +
            'the degradation there has not been replicated.'
    },
    {
        setup: 'A portfolio office keeps delivered requirements in the estimation pack for traceability.',
        question: 'What does the pack cost?',
        a: 'Nothing',
        b: 'Underestimates',
        c: 'Overestimates',
        e: 'Faster estimates',
        mmr: 400,
        tags: ['Estimation & Planning', 'Requirements'],
        explanation: 'Across six experiments with 461 subjects, obsolete requirements shown alongside real ones triggered ' +
            'overestimation systematically around twice the percentage of obsolete ones included. Traceability in the ' +
            'same document as estimation is paid for in inflated numbers.'
    },
    {
        setup: 'A programme circulates a rough size for a project before the estimators meet.',
        question: 'What does that create?',
        a: 'A useful shared baseline',
        b: 'Nothing that lasts',
        c: 'A lasting first impression',
        e: 'A short recency effect',
        mmr: 400,
        tags: ['Estimation & Planning', 'Facilitation'],
        explanation: 'A biased first impression of effort is stronger than later information pointing the other way, across ' +
            'four experiments, and telling estimators to forget it strengthened it. The circulated number becomes the ' +
            'first impression the estimate cannot shake.'
    },
    {
        setup: 'A programme rolls out one reflexivity practice to teams of every size and age.',
        question: 'What will vary?',
        a: 'Nothing',
        b: 'The cost',
        c: 'The benefit',
        e: 'The attendance',
        mmr: 400,
        tags: ['Retrospectives & Improvement', 'Team Dynamics'],
        explanation: 'A meta-analysis found team reflexivity improves team performance, and the size of the benefit depends on ' +
            'team size and team tenure. One practice across different teams produces different returns, by design of ' +
            'the teams rather than the practice.'
    },
    {
        setup: 'A programme wants its teams\' retrospectives to improve estimation with numbers instead of arguments.',
        question: 'Which statistics helped?',
        a: 'Lines of code',
        b: 'Hours logged',
        c: 'Points against effort',
        e: 'Meeting counts',
        mmr: 400,
        tags: ['Retrospectives & Improvement', 'Measurement'],
        explanation: 'In one organisation, statistics of the correlation between story points and actual effort and the ' +
            'consistency of relative estimation were convenient for inspecting and adapting estimation capability in ' +
            'retrospectives. Other statistics helped productivity and quality.'
    },
    {
        setup: 'A programme wants team-level improvements to reach the organisation and asks what that requires.',
        question: 'What did the case find?',
        a: 'Nothing extra',
        b: 'Better teams',
        c: 'Organisational change',
        e: 'More retros',
        mmr: 400,
        tags: ['Retrospectives & Improvement', 'Delivery'],
        explanation: 'A longitudinal case found that the novel improvement methods of agile teams require alterations in the ' +
            'activities of the organisational level to coexist, and identified several organisational activities ' +
            'needed. The improvements were fine; the organisation had to change to keep them.'
    },
    {
        setup: 'A programme has no shared definition of waste and each team optimises its own corner.',
        question: 'What did the study warn?',
        a: 'Nothing',
        b: 'Over-definition',
        c: 'Sub-optimisation',
        e: 'Slowness',
        mmr: 400,
        tags: ['Flow & Work-in-Progress', 'Delivery'],
        explanation: 'In 14 organisations, most had no definition of waste and few eliminated it beyond local initiatives. The ' +
            'study concludes that a joint, holistic view is needed, because waste on one level can be important on ' +
            'another, and sub-optimisation should be avoided.'
    },
    {
        setup: 'A CFO asks how coaching gains were translated into money.',
        question: 'What was reported?',
        a: 'No translation made',
        b: 'Higher product revenue',
        c: 'Lower development cost',
        e: 'Higher total headcount',
        mmr: 400,
        tags: ['Flow & Work-in-Progress', 'Delivery'],
        explanation: 'The training and coaching experiments reported 6.2 and 6.1 percent reductions in development costs, ' +
            'applying productivity and financial metrics from tangible manufacturing to software. It is an unreviewed ' +
            'working paper, and it is the one that priced the improvement.'
    },
    {
        setup: 'A programme wants a tracking system that shows status and raises throughput at once.',
        question: 'What was the diagram used for?',
        a: 'Only tracking',
        b: 'Only throughput',
        c: 'Both goals',
        e: 'Neither goal',
        mmr: 400,
        tags: ['Flow & Work-in-Progress', 'Measurement'],
        explanation: 'Novel measures on cumulative flow diagrams were defined to increase throughput and reduce lead time, and ' +
            'to provide a tracking system showing the progress of development. Practitioners found them useful for ' +
            'both, and they became part of the company\'s improvement work.'
    },
    {
        setup: 'A framework vendor says its principles have been empirically compared against rivals for years.',
        question: 'What does the literature emphasise?',
        a: 'Principles',
        b: 'Outcomes',
        c: 'Practices',
        e: 'Costs',
        mmr: 400,
        tags: ['Scaling & Transformation', 'Measurement'],
        explanation: 'The large-scale agile literature emphasises the practices of commercial frameworks at the expense of ' +
            'their underlying principles, and the methods were not compared against each other on empirical evidence ' +
            'until recently. The comparison that ran found the differences negligible.'
    },
    {
        setup: 'A board assumes that because SAFe is most adopted, most scaled organisations use a named framework.',
        question: 'What does the boundary say?',
        a: 'Nearly all of them use one',
        b: 'None of them use any',
        c: 'Many use custom or none',
        e: 'Only the banks use one',
        mmr: 400,
        tags: ['Scaling & Transformation', 'Delivery'],
        explanation: 'SAFe is the most widely adopted scaling framework among organisations that adopted a named one at all, ' +
            'and many organisations use custom approaches or no scaling framework. Prevalence among adopters is not ' +
            'prevalence among organisations.'
    },
    {
        setup: 'A programme wants to know whether the autonomy SAFe takes is inherent to scale or to SAFe.',
        question: 'What is known?',
        a: 'Inherent',
        b: 'Specific',
        c: 'Untested',
        e: 'Neither',
        mmr: 400,
        tags: ['Scaling & Transformation', 'Team Dynamics'],
        explanation: 'Across three organisations, all using SAFe, coordination at scale required teams to give up some ' +
            'autonomy. Whether the trade is inherent to coordination at scale or specific to SAFe\'s structure is ' +
            'untested, because no non-SAFe scaled organisation was in the sample.'
    },
    {
        setup: 'A board funds training and coaching and asks whether that alone will sustain agile usage.',
        question: 'What else is necessary?',
        a: 'Nothing else',
        b: 'Better tooling',
        c: 'Mindset and resilience',
        e: 'A firm mandate',
        mmr: 400,
        tags: ['Teams, Autonomy & Safety', 'Delivery'],
        explanation: 'Management support drives sustained agile usage, mediated serially by agile training, agile mindset and ' +
            'team resilience, and all four are necessary for sustained adoption. Training is the first mediator, and ' +
            'the chain runs through two more.'
    },
    {
        setup: 'A board asks whether team autonomy is the proven route to psychological safety.',
        question: 'How settled is that link?',
        a: 'Settled',
        b: 'Disproven',
        c: 'Contested',
        e: 'Unstudied',
        mmr: 400,
        tags: ['Teams, Autonomy & Safety', 'Team Dynamics'],
        explanation: 'In software teams, autonomy increases psychological safety and safety raises reflexivity and performance, ' +
            'but the autonomy antecedent is contested: another study finds safety arises from openness, a no-blame ' +
            'culture, collective decision-making and leadership ownership rather than autonomy. The ' +
            'safety-to-performance half is the strong one.'
    },
    {
        setup: 'A board asks how psychological safety reaches performance, if it does.',
        question: 'What carries the effect?',
        a: 'Team morale',
        b: 'Team tenure',
        c: 'Learning behaviour',
        e: 'Team pay',
        mmr: 400,
        tags: ['Teams, Autonomy & Safety', 'Team Dynamics'],
        explanation: 'Psychological safety predicts team learning behaviour and team performance, with learning behaviour ' +
            'mediating the effect, in the foundational study and a later meta-analytic review. The route from safety ' +
            'to performance runs through what the team learns.'
    },
    {
        setup: 'A board asks how many empirical studies of agile the first systematic review found.',
        question: 'How many, of nearly two thousand?',
        a: 'All',
        b: 'Half',
        c: 'Thirty-six',
        e: 'None',
        mmr: 400,
        tags: ['Outcomes & Method Effect', 'Fundamentals'],
        explanation: 'The 2008 systematic review identified 1,996 studies and found 36 empirical ones, and a 2024 review still ' +
            'finds far less confirmed evidence than adoption suggests. The number of papers about agile is not the ' +
            'number of measurements of it.'
    },
    {
        setup: 'A programme combines stage gates with agile sprints and expects the two to add up.',
        question: 'How do gates and sprints interact?',
        a: 'They add up',
        b: 'They cancel',
        c: 'A nuanced interaction',
        e: 'No interaction',
        mmr: 400,
        tags: ['Outcomes & Method Effect', 'Delivery'],
        explanation: 'A survey of 181 developers found a nuanced interaction between stage-gate and agile principles, both ' +
            'positive and negative depending on the principles considered, alongside stage gates relating negatively ' +
            'to speed and cost and sprints positively to quality and on-time completion.'
    },
    {
        setup: 'A board asks whether a hybrid approach is a poor second choice to full agile.',
        question: 'How did hybrid compare?',
        a: 'Hybrid is worse',
        b: 'Hybrid is better',
        c: 'Hybrid matches agile',
        e: 'Hybrid is rare',
        mmr: 400,
        tags: ['Outcomes & Method Effect', 'Measurement'],
        explanation: 'Across 477 cross-industry projects, hybrid approaches were similar in effectiveness to fully agile ones, ' +
            'both raising stakeholder success over traditional approaches at the same budget, time, scope and quality. ' +
            'Half the projects were hybrid, which the authors read as a leading approach rather than a compromise.'
    },
    {
        setup: 'A programme staffs planning poker sessions with experts and expects the method to do the rest.',
        question: 'What does the method add?',
        a: 'Nothing at all',
        b: 'A dose of optimism',
        c: 'A better combination',
        e: 'A burst of speed',
        mmr: 400,
        tags: ['Estimation & Planning', 'Facilitation'],
        explanation: 'Expert groups using planning poker produced estimates closer to actual effort than the statistical ' +
            'combination of their individual estimates, corroborated by four studies. The method combines what the ' +
            'experts know better than averaging does; it does not supply the expertise.'
    },
    {
        setup: 'A programme wants to know how well the extreme-case degradation in planning poker is established.',
        question: 'How replicated is it?',
        a: 'Very widely indeed',
        b: 'Twice over now',
        c: 'Not at all',
        e: 'Firmly refuted since',
        mmr: 400,
        tags: ['Estimation & Planning', 'Facilitation'],
        explanation: 'Planning poker improved estimation in most cases and increased error in the extreme cases, across 101 ' +
            'estimates from a single XP team, and the degradation in extreme cases has not been replicated. It is one ' +
            'team\'s finding with a plausible mechanism.'
    },
    {
        setup: 'A programme claims the group estimation literature proves the ceremony beats the individual expert.',
        question: 'Which comparison did it run?',
        a: 'Poker versus expert',
        b: 'Poker versus model',
        c: 'Poker versus average',
        e: 'Expert versus model',
        mmr: 400,
        tags: ['Estimation & Planning', 'Measurement'],
        explanation: 'Planning poker beats the mechanical average of the same individuals\' estimates and does not outperform ' +
            'individual expert estimation of the same tasks. The two comparisons are different claims, and the ' +
            'literature supports the first.'
    },
    {
        setup: 'A programme counts 109 retrospective issues and finds few that cross team boundaries.',
        question: 'What does the finding suggest?',
        a: 'The teams are fine',
        b: 'The retros have failed',
        c: 'Add a cross-team mechanism',
        e: 'Cancel the retros',
        mmr: 400,
        tags: ['Retrospectives & Improvement', 'Delivery'],
        explanation: 'In one large-scale programme, most retrospective issues related to team-level learning and improvement. ' +
            'The authors discuss the result against current advice on improving learning outcomes at scale, which is ' +
            'that the seams between teams need their own mechanism.'
    },
    {
        setup: 'A programme proposes a slow, quarterly improvement cycle and asks whether developers will stay engaged.',
        question: 'What did the five projects reward?',
        a: 'Quarterly review cycles',
        b: 'Annual review cycles',
        c: 'Rapid visible change',
        e: 'No cycles at all',
        mmr: 400,
        tags: ['Retrospectives & Improvement', 'Delivery'],
        explanation: 'Developers were willing to participate in an iterative improvement process because of the rapid and ' +
            'visible changes in their working practices, across five consecutive case projects. A quarterly cycle ' +
            'removes the property that kept them in the room.'
    },
    {
        setup: 'A programme wants to benchmark Scrum team effectiveness and asks how the 29 measures were derived.',
        question: 'How were they found?',
        a: 'One online survey',
        b: 'One single case',
        c: 'Review, groups, panel',
        e: 'One computer simulation',
        mmr: 400,
        tags: ['Retrospectives & Improvement', 'Measurement'],
        explanation: 'The 29 objective measures were identified through a design science methodology with a literature review, ' +
            'focus groups, interviews and an expert panel, and all can be derived from work management systems. They ' +
            'are a first insight into benchmarking, not yet validated against outcomes.'
    },
    {
        setup: 'A programme asks whether the nine-waste taxonomy generalises across all software cultures.',
        question: 'What do the authors say?',
        a: 'It generalises',
        b: 'It is universal',
        c: 'It may not',
        e: 'It is wrong',
        mmr: 400,
        tags: ['Flow & Work-in-Progress', 'Delivery'],
        explanation: 'The taxonomy came from constructivist grounded theory at one consultancy over two years and five months. ' +
            'Grounded theory does not support statistical generalisation, and organisations with different development ' +
            'cultures may experience different waste types, which the authors state as a limitation.'
    },
    {
        setup: 'A programme asks who benefits when the wait between finished and deployed is cut.',
        question: 'Who gains?',
        a: 'Only the users',
        b: 'Only the developers',
        c: 'Users and developers',
        e: 'Only the management',
        mmr: 400,
        tags: ['Flow & Work-in-Progress', 'Delivery'],
        explanation: 'Cutting the idle time a finished feature waits before production benefited both end users and developers ' +
            'in the case: users got access to new features and developers received timely feedback. The waste sat in ' +
            'the wait, and both sides were paying for it.'
    },
    {
        setup: 'A programme asks what the workflow-optimisation study minimised beyond queue length.',
        question: 'What else was minimised?',
        a: 'Story size',
        b: 'Team size',
        c: 'People\'s idleness',
        e: 'Board columns',
        mmr: 400,
        tags: ['Flow & Work-in-Progress', 'Kanban'],
        explanation: 'The simulation approach aimed at a sustainable workflow pace by reducing the number of work items in ' +
            'queues as well as people\'s idleness, through the relationship among replenishment, capacity and WIP ' +
            'limits. It is simulation, not field measurement.'
    },
    {
        setup: 'A programme wants to know whether halving coordination mechanisms meant better coordination.',
        question: 'What does the case claim?',
        a: 'Better coordination overall',
        b: 'Worse coordination overall',
        c: 'Only a count',
        e: 'No change at all',
        mmr: 400,
        tags: ['Scaling & Transformation', 'Facilitation'],
        explanation: 'The longitudinal case identified 27 coordination mechanisms under a first-generation method and 14 under ' +
            'a second-generation one, and developed five propositions on how the transition affects coordination. The ' +
            'reduction is a count of mechanisms, not a measured outcome.'
    },
    {
        setup: 'A board asks how much to trust the finding that scaling did not raise stress.',
        question: 'How firm is it?',
        a: 'Very firm',
        b: 'Widely replicated',
        c: 'Needs replication',
        e: 'Firmly refuted',
        mmr: 400,
        tags: ['Scaling & Transformation', 'Team Dynamics'],
        explanation: 'The absence of a stress effect in intentional large-scale adoption comes from two projects at one ' +
            'company, and a meta-analysis across 41 studies measures a small affective strain effect rather than none. ' +
            'That half is the one most needing replication.'
    },
    {
        setup: 'A board asks whether the transformation success factors matter after the transformation is done.',
        question: 'What do they concern?',
        a: 'The steady state',
        b: 'Both equally',
        c: 'The transition',
        e: 'Neither',
        mmr: 400,
        tags: ['Scaling & Transformation', 'Delivery'],
        explanation: 'The salient success factors concern the transition rather than the steady state: since framework choice ' +
            'contributes negligibly to team effectiveness, what management support, tailoring, coaching and mindset ' +
            'buy is a completed transition. They are drawn mostly from experience reports.'
    },
    {
        setup: 'A board asks how much stronger norm clarity was than safety as a predictor.',
        question: 'By how much?',
        a: 'A few percent only',
        b: 'Not at all',
        c: 'Thirty and seventy percent',
        e: 'Ten times over',
        mmr: 400,
        tags: ['Teams, Autonomy & Safety', 'Team Dynamics'],
        explanation: 'In one study of 217 developers in 38 teams across five organisations, team norm clarity was a 30 percent ' +
            'stronger predictor of self-assessed team performance and a 71 percent stronger predictor of job ' +
            'satisfaction than psychological safety. Not replicated, and not small.'
    },
    {
        setup: 'A board asks how the safety-to-quality finding was gathered.',
        question: 'What was the design?',
        a: 'A single interview',
        b: 'A single experiment',
        c: 'Interviews and a survey',
        e: 'A computer simulation',
        mmr: 400,
        tags: ['Teams, Autonomy & Safety', 'Team Dynamics'],
        explanation: 'Psychological safety promoting software quality in agile teams comes from one large mixed-methods study: ' +
            '20 interviews plus a survey of 423. The mechanism found is developers more willing to admit mistakes and ' +
            'to take initiative on quality issues.'
    },
    {
        setup: 'A board asks whether the psychological safety finding rests on one study.',
        question: 'What backs it?',
        a: 'A single field study alone',
        b: 'A single online survey alone',
        c: 'A study and a meta-analysis',
        e: 'Anecdote and practitioner opinion',
        mmr: 400,
        tags: ['Teams, Autonomy & Safety', 'Team Dynamics'],
        explanation: 'Psychological safety predicting team learning behaviour and performance rests on the foundational field ' +
            'study and a later meta-analytic review and extension. It was moved into this ledger from DevOps under ADR ' +
            '0003, because agile grades the subject.'
    },
    {
        setup: 'A board asks what complicates research on agile practices\' effects.',
        question: 'What did the reviews flag?',
        a: 'Too few practices',
        b: 'Too much data',
        c: 'Too many terms',
        e: 'Too few teams',
        mmr: 400,
        tags: ['Outcomes & Method Effect', 'Measurement'],
        explanation: 'The two literature reviews found an abundance of terms used for agile practices complicates the review of ' +
            'existing studies and the establishment of a common research agenda, alongside the finding that most ' +
            'practices have both positive and negative reported effects.'
    },
    {
        setup: 'A board asks what share of organisations run purely traditional or purely agile projects.',
        question: 'What share?',
        a: 'Most of them',
        b: 'About half',
        c: 'Under fifteen percent',
        e: 'None of them',
        mmr: 400,
        tags: ['Outcomes & Method Effect', 'Agile Principles'],
        explanation: 'Across 556 data points, only a small number of participants operate their projects in a purely ' +
            'traditional or purely agile manner, under 15 percent, and most disciplines show a trend toward more ' +
            'agility. Agility cannot be defined solely at the process level.'
    },
    {
        setup: 'A board asks how old the finding on intractable agile requirements risks is and what has changed.',
        question: 'What was corroborated later?',
        a: 'Both halves',
        b: 'Neither half',
        c: 'The customer half',
        e: 'The non-functional half',
        mmr: 400,
        tags: ['Outcomes & Method Effect', 'Requirements'],
        explanation: 'The two intractable risks come from sixteen US organisations in 2007. The customer-availability half is ' +
            'corroborated by later work on client collaboration; the neglect of non-functional requirements is not ' +
            'corroborated since.'
    }
];
exports.default = enterpriseCoachQuestions;
