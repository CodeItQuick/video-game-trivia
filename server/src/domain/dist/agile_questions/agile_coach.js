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
    }
];
exports.default = agileCoachQuestions;
