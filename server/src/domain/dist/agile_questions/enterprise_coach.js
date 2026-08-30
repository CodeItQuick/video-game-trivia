"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const enterpriseCoachQuestions = [
    {
        setup: 'Forty teams keep colliding on releases and nobody owns the dependencies.',
        question: 'What does SAFe most reliably deliver?',
        a: 'Faster delivery',
        b: 'Lower cost',
        c: 'Visibility',
        d: 'Fewer defects',
        e: 'Smaller teams',
        f: 'Simpler architecture',
        mmr: 400,
        tags: ['Scaling', 'Delivery'],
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
        d: 'Higher morale',
        e: 'Fewer meetings',
        f: 'Cheaper delivery',
        mmr: 400,
        tags: ['Scaling', 'Facilitation'],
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
        d: 'Never mirrors',
        e: 'Mirrors backwards',
        f: 'Mirrors slowly',
        mmr: 400,
        tags: ['Architecture', 'Scaling'],
        explanation: 'Conway\'s Law is quoted with more confidence than the software evidence carries. Mirroring of ' +
            'organisational structure onto system architecture holds for physical systems and does not necessarily hold ' +
            'for software, and what realises the alignment is a task-level rather than a team-level view. Open-source ' +
            'projects largely do not obey it at all. The pressure is real; the outcome is not automatic.'
    },
    {
        setup: 'Every customer feature needs three teams and takes a quarter to deliver.',
        question: 'What does restructuring require to work?',
        a: 'Nothing further',
        b: 'Smaller teams',
        c: 'Training and coaching',
        d: 'More specialists',
        e: 'New tooling',
        f: 'Longer quarters',
        mmr: 400,
        tags: ['Scaling', 'Team Dynamics'],
        explanation: 'Cutting teams so one can deliver a whole slice is the standard advice and it is not free. In ' +
            'large-scale transformation, team interchangeability can be limited and specialisation may still be required, ' +
            'and without a common framework plus sufficient training and coaching the implementation lacks common ' +
            'direction. Nothing here supports the plain claim that feature teams outperform component teams.'
    },
    {
        setup: 'Teams ship everything asked of them and nobody can say whether it helped.',
        question: 'What is missing from the goals?',
        a: 'More detail',
        b: 'Earlier deadlines',
        c: 'Measurable outcomes',
        d: 'Named owners',
        e: 'Tighter scope',
        f: 'Executive sign-off',
        mmr: 400,
        tags: ['Measurement', 'Delivery'],
        explanation: 'Output was tracked and outcome was not, so nobody can tell a useful quarter from a busy one. ' +
            'Objectives give direction and key results make success checkable, which is the standard answer and, in this ' +
            'evidence base, an uncited one: whether goal frameworks change delivery outcomes is a named gap here. Treat it ' +
            'as a reasonable practice rather than a demonstrated one.'
    },
    {
        setup: 'An org wants to scale but resists adding roles and layers, and asks LeSS or SAFe.',
        question: 'What does the comparison evidence show?',
        a: 'LeSS wins',
        b: 'SAFe wins',
        c: 'Barely any comparison',
        d: 'Both fail equally',
        e: 'Context decides it',
        f: 'Scrum beats both',
        mmr: 400,
        tags: ['Scaling', 'Architecture'],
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
        d: 'Complete rejection',
        e: 'Rapid maturity',
        f: 'Uniform practice',
        mmr: 400,
        tags: ['Scaling', 'Team Dynamics'],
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
        d: 'Data is late',
        e: 'Teams object',
        f: 'Tooling lacks it',
        mmr: 400,
        tags: ['Measurement', 'Scaling'],
        explanation: 'A point is defined by the team that estimated it, so two teams\' velocities are numbers on different ' +
            'scales and ranking them compares nothing. The further claim, that a targeted velocity inflates, follows the ' +
            'well-known pattern for any measure turned into a goal, and this evidence base does not measure it. That is a ' +
            'named gap: fourteen queries have established nothing about what velocity predicts.'
    },
    {
        setup: 'A programme demands the full year planned upfront because the process must be predictable.',
        question: 'What most predicts transformation success?',
        a: 'Upfront planning',
        b: 'Tooling choice',
        c: 'Management support',
        d: 'Team size',
        e: 'Framework brand',
        f: 'Contract structure',
        mmr: 400,
        tags: ['Scaling', 'Delivery'],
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
        d: 'Sprint reviews',
        e: 'Estimation sessions',
        f: 'Stakeholder demos',
        mmr: 400,
        tags: ['Delivery', 'Scaling'],
        explanation: 'Adopting agile principles relates significantly to project success, and regular delivery and ' +
            'technical excellence are the parts carrying that relationship. Ceremonies are the visible half and the ' +
            'cheapest to adopt. A transformation that installs the meetings and never touches the technical foundation ' +
            'gets slower as the debt compounds, which is the shape this scenario describes.'
    }
];
exports.default = enterpriseCoachQuestions;
