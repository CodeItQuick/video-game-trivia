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
        setup: 'A sponsor wants a fixed date and fixed scope for a twelve-month programme.',
        question: 'What should you tell them?',
        a: 'Promise convergence',
        b: 'Add a buffer',
        c: 'Fix one only',
        e: 'Estimate in hours',
        mmr: 350,
        tags: ['Estimation & Planning', 'Delivery'],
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
        e: 'Tooling gap',
        mmr: 350,
        tags: ['Teams, Autonomy & Safety', 'Team Dynamics'],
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
        setup: 'A colleague argues that a team lacking trust will still deliver if the process is followed.',
        question: 'What sits at the base?',
        a: 'Accountability',
        b: 'Commitment',
        c: 'Trust',
        e: 'Conflict',
        mmr: 350,
        tags: ['Teams, Autonomy & Safety', 'Team Dynamics'],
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
        e: 'Risk register',
        mmr: 350,
        tags: ['Estimation & Planning', 'Requirements'],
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
        e: 'Poker is worst',
        mmr: 350,
        tags: ['Estimation & Planning', 'Measurement'],
        explanation: 'Planning Poker, the Bucket System and Affinity Estimation do not differ meaningfully in the accuracy ' +
            'they produce, so for sixty unanalysed items the right criterion is speed rather than method loyalty. Rough ' +
            'relative buckets get the ordering you need without pretending to a precision nobody has yet. Choosing on ' +
            'accuracy grounds here is choosing on a difference the measurements do not find.'
    }
];
exports.default = agileCoachQuestions;
