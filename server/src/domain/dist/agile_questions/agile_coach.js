"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const agileCoachQuestions = [
    {
        setup: 'A team deploys once a quarter and asks why that number matters to delivery performance.',
        question: 'What does the interval imply?',
        a: 'Careful releases',
        b: 'Stable requirements',
        c: 'Large batches',
        d: 'Low demand',
        e: 'Strong testing',
        f: 'Mature process',
        mmr: 350,
        tags: ['Delivery', 'Flow'],
        explanation: 'Deploy frequency is a proxy for batch size. Three months of change arriving at once means more that ' +
            'can go wrong per release, a harder diagnosis when it does, and a longer wait before anyone learns whether the ' +
            'work was right. What deployment frequency predicts about delivery performance belongs to the devops evidence ' +
            'base rather than this one, and is mapped there.'
    },
    {
        setup: 'Your delivery lead time looks fine but the board shows work stuck for days.',
        question: 'Why can both be true?',
        a: 'Measurement error',
        b: 'Board lag',
        c: 'Different start points',
        d: 'Weekend exclusion',
        e: 'Tool disagreement',
        f: 'Deliberate gaming',
        mmr: 350,
        tags: ['Flow', 'Measurement'],
        explanation: 'Delivery lead time in the four-metric sense runs from commit to running in production. Board cycle ' +
            'time runs from when work starts to when it is done. A team can commit and ship quickly while items sit ' +
            'untouched in a column for days, because the clock the first measure runs has not started yet. Neither is ' +
            'wrong; they answer different questions and the gap between them is where the waiting lives.'
    },
    {
        setup: 'Retrospectives are polite, nothing real surfaces, and everyone already knows the problem.',
        question: 'What raises the level of reflection?',
        a: 'More time',
        b: 'Smaller groups',
        c: 'Structured formats',
        d: 'Anonymous notes',
        e: 'Senior facilitation',
        f: 'Written agendas',
        mmr: 350,
        tags: ['Retrospectives', 'Facilitation'],
        explanation: 'Structured formats, including retrospective games and scaffolding that prompts people to justify a ' +
            'strategy rather than merely state it, measurably raise the depth of reflection. That matters because holding ' +
            'the meeting does not produce it on its own. One study of student retrospectives found only about one ' +
            'statement in eight offered any justification at all. Politeness is a symptom; the format is the lever.'
    },
    {
        setup: 'A sponsor wants a fixed date and fixed scope for a twelve-month programme.',
        question: 'What should you tell them?',
        a: 'Promise convergence',
        b: 'Add a buffer',
        c: 'Fix one only',
        d: 'Re-estimate monthly',
        e: 'Estimate in hours',
        f: 'Add more people',
        mmr: 350,
        tags: ['Estimation', 'Delivery'],
        explanation: 'Fixing date and scope together leaves quality as the only variable that can move, and it is the one ' +
            'nobody agreed to trade. The comfortable answer, that estimates narrow as delivery reveals more, is exactly ' +
            'what this ledger records as contested: one line of evidence finds agile estimation accuracy does not improve ' +
            'over time. Promising convergence is therefore a weaker position than it feels, which is why it is not the key.'
    },
    {
        setup: 'A team says its blocker is that the members do not trust each other.',
        question: 'What kind of problem is it?',
        a: 'External blocker',
        b: 'Technical blocker',
        c: 'Behavioural pattern',
        d: 'Process gap',
        e: 'Tooling gap',
        f: 'Resourcing gap',
        mmr: 350,
        tags: ['Facilitation', 'Team Dynamics'],
        explanation: 'An impediment is something outside the team that blocks it and can be cleared by someone with the ' +
            'authority to clear it. Distrust is a pattern inside the team, and treating it as a ticket to be escalated is ' +
            'how it hardens. It is worked on rather than removed, over time and by the team. This is a distinction of ' +
            'definition rather than a research finding, and no claim in this ledger measures it.'
    },
    {
        setup: 'One band on your cumulative flow diagram keeps widening while the others stay thin.',
        question: 'What does the widening band mean?',
        a: 'A fast stage',
        b: 'An idle stage',
        c: 'A bottleneck',
        d: 'A staffing gap',
        e: 'A tooling fault',
        f: 'A reporting error',
        mmr: 350,
        tags: ['Kanban', 'Flow'],
        explanation: 'The band grows because work arrives at that stage faster than it leaves, so the queue in front of it ' +
            'builds. Making that visible is the point of the diagram, and work visibility is one of the Kanban benefits ' +
            'carrying the most empirical confidence, alongside flow, lead time and productivity. Note the limit of that ' +
            'confidence: Kanban research is largely descriptive, and negative results are essentially absent from it.'
    },
    {
        setup: 'A team boasts of a two percent change failure rate but takes a day to recover.',
        question: 'What does that pair describe?',
        a: 'Uniformly strong',
        b: 'Rare, long outages',
        c: 'Frequent short outages',
        d: 'Uniformly weak',
        e: 'Untrustworthy data',
        f: 'Nothing meaningful',
        mmr: 350,
        tags: ['Delivery', 'Measurement'],
        explanation: 'They rarely break production and pay heavily when they do. The two measures answer different ' +
            'questions, which is why the four are read together rather than singly: a team can look excellent on one and ' +
            'expose the business badly on another. What the pairing predicts about outcomes sits in the devops evidence ' +
            'base, not this one.'
    },
    {
        setup: 'A colleague argues that a team lacking trust will still deliver if the process is followed.',
        question: 'What sits at the base?',
        a: 'Accountability',
        b: 'Commitment',
        c: 'Trust',
        d: 'Results',
        e: 'Conflict',
        f: 'Process',
        mmr: 350,
        tags: ['Team Dynamics', 'Facilitation'],
        explanation: 'The model stacks: absence of trust makes people avoid conflict, avoided conflict produces weak ' +
            'commitment, weak commitment removes accountability, and without accountability results are ignored. Trust sits ' +
            'at the base, so process discipline higher up cannot substitute for it. This is a widely used practitioner ' +
            'framework rather than a measured finding, and this ledger records no claim that tests it.'
    },
    {
        setup: 'A team keeps pulling in stories nobody understands, then stalls mid-sprint.',
        question: 'What is absent?',
        a: 'Sprint goal',
        b: 'Story owner',
        c: 'Readiness criteria',
        d: 'Done criteria',
        e: 'Risk register',
        f: 'Capacity plan',
        mmr: 350,
        tags: ['Scrum', 'Requirements'],
        explanation: 'A Definition of Ready gates what may be pulled into a sprint at all, so an item nobody understands ' +
            'does not get committed to in the first place. The Definition of Done is the closest wrong answer and sits at ' +
            'the other end: it decides when work may leave, not when it may enter. Whether a Definition of Ready changes ' +
            'delivery outcomes is a named gap here, so the reasoning is mechanical rather than evidential.'
    },
    {
        setup: 'You need to order sixty roadmap items nobody has analysed, and points would take days.',
        question: 'What does the evidence say about alternatives?',
        a: 'Poker is best',
        b: 'Buckets are best',
        c: 'Methods perform alike',
        d: 'Affinity is worst',
        e: 'Poker is worst',
        f: 'Buckets are worst',
        mmr: 350,
        tags: ['Estimation', 'Measurement'],
        explanation: 'Planning Poker, the Bucket System and Affinity Estimation do not differ meaningfully in the accuracy ' +
            'they produce, so for sixty unanalysed items the right criterion is speed rather than method loyalty. Rough ' +
            'relative buckets get the ordering you need without pretending to a precision nobody has yet. Choosing on ' +
            'accuracy grounds here is choosing on a difference the measurements do not find.'
    }
];
exports.default = agileCoachQuestions;
