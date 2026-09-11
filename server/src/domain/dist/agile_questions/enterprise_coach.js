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
    }
];
exports.default = enterpriseCoachQuestions;
