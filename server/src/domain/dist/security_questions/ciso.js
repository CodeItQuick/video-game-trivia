"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const cisoQuestions = [
    {
        setup: 'A vendor cites forty studies showing their awareness training works and asks for renewal.',
        question: 'What weakens that evidence base?',
        a: 'Conflicting trial results',
        b: 'Outdated survey findings',
        c: 'Uncontrolled study designs',
        e: 'Vendor authored papers',
        mmr: 400,
        tags: ['Awareness Training & Behaviour', 'Training'],
        explanation: 'A systematic review of 142 studies found the great majority reporting training as effective, and the ' +
            'literature dominated by non-experimental pretest-posttest designs with small samples, often run on populations ' +
            'that were not employees. The results do not conflict, which is part of the problem: a body of uncontrolled ' +
            'studies agreeing with each other is weaker evidence than it looks, because none of them could have found no effect.'
    },
    {
        setup: 'Your programme already runs video, game and text training. Someone proposes adding classroom sessions.',
        question: 'What did the trial measure?',
        a: 'Large further drop',
        b: 'Moderate further drop',
        c: 'No further drop',
        e: 'Drop among seniors',
        mmr: 400,
        tags: ['Awareness Training & Behaviour', 'Training'],
        explanation: 'A mixed factorial trial added instructor-led classroom training on top of an existing video, game and ' +
            'text package and found no significant further reduction in phishing susceptibility. Participants nonetheless ' +
            'preferred the classroom format when forced to choose one. Preference and effect are different measurements, and ' +
            'a programme that buys the preferred format is buying satisfaction rather than protection.'
    },
    {
        setup: 'Your annual phishing session is done, and the team believes behaviour will now change.',
        question: 'What makes simulation training work?',
        a: 'One annual delivery',
        b: 'Longer training sessions',
        c: 'Repeated adaptive practice',
        e: 'Mandatory certification tests',
        mmr: 400,
        tags: ['Awareness Training & Behaviour', 'Phishing'],
        explanation: 'Simulation-based training reduced susceptibility most where it was adaptive, aware of the individual\'s ' +
            'behaviour, and reinforced over time rather than delivered as a single event. A once-a-year session is the format ' +
            'the evidence supports least, and it is also the format most organisations buy, because it is the one that fits ' +
            'a compliance calendar. Fatigue and demographic differences moderate the effect further.'
    },
    {
        setup: 'You must choose one delivery format for a mandatory security module across the company.',
        question: 'Where does format actually matter?',
        a: 'Raising knowledge',
        b: 'Raising completion',
        c: 'Changing behaviour',
        e: 'Meeting audit',
        mmr: 400,
        tags: ['Awareness Training & Behaviour', 'Training'],
        explanation: 'Testing several intervention strategies against knowledge, attitude and behaviour, all formats raised ' +
            'knowledge about equally. Where they separated was behaviour, with text-based and game-based formats ahead of the ' +
            'others, and attitudes, which shifted more when the same message arrived through more than one channel. Choosing ' +
            'a format on knowledge outcomes therefore optimises the one measure that does not discriminate.'
    },
    {
        setup: 'You can mandate secure coding standards or invest in developers caring about security.',
        question: 'Which produced better security outcomes?',
        a: 'The mandate',
        b: 'Neither approach',
        c: 'The motivation',
        e: 'Mandate then motivation',
        mmr: 400,
        tags: ['Practice Adoption & Governance', 'Security Culture'],
        explanation: 'Interviews with developers, read through self-determination theory, associated better security outcomes ' +
            'with teams driven internally toward security rather than responding to an external requirement. Knowledge and ' +
            'motivation turned out to be entangled: developers who wanted to get it right also sought out the learning. A ' +
            'mandate produces compliance, and compliance is the posture that misses whatever the standard forgot to mention.'
    },
    {
        setup: 'You survey which secure development practices your teams use, and why they use them.',
        question: 'Which factor tracked actual use?',
        a: 'Perceived ease',
        b: 'Perceived effectiveness',
        c: 'Prior training',
        e: 'Tool availability',
        mmr: 400,
        tags: ['Practice Adoption & Governance', 'Training'],
        explanation: 'Surveying security-focused projects against thirteen common practices, training correlated positively ' +
            'with practice use, while perceived ease of use and perceived effectiveness did not show the expected ' +
            'relationship and varied practice by practice. That inverts the usual assumption, which is that people adopt what ' +
            'they find easy and believe in. What they adopt is what somebody taught them.'
    },
    {
        setup: 'National guidance dropped password expiry in 2020. Your peers insist it still improves security.',
        question: 'How many companies still required it?',
        a: 'Almost none',
        b: 'About a tenth',
        c: 'About a half',
        e: 'Nearly all',
        mmr: 400,
        tags: ['Passwords & Authentication', 'Compliance'],
        explanation: 'Surveyed three years after the German federal guidance removed password expiry, 45% of companies still ' +
            'used it. The two reasons given were that it increases security, which the research does not support, and that ' +
            'some stakeholder still demands it, which is the more honest answer. Withdrawing a recommendation does not ' +
            'withdraw the practice, and a governance programme has to plan for that lag rather than assume it away.'
    },
    {
        setup: 'Reviewers flag security concerns on your team, and you count each flag as a defect prevented.',
        question: 'What does that count overstate?',
        a: 'Reviewer workload',
        b: 'Defect severity',
        c: 'Actual remediation',
        e: 'Tool accuracy',
        mmr: 400,
        tags: ['Secure Code Review', 'Risk Management'],
        explanation: 'Across 135,560 review comments in OpenSSL and PHP, developers acted on roughly four in ten security ' +
            'concerns raised. About a third were merely acknowledged, and around a fifth went unfixed because the developer ' +
            'and reviewer disagreed on the solution. Raising a concern and resolving one are separate events, so a metric ' +
            'built on flags counts the first and reports it as the second.'
    },
    {
        setup: 'You are budgeting security practices and assume threat modelling is already common across teams.',
        question: 'Where does its adoption actually sit?',
        a: 'Highest adoption rate',
        b: 'Second most adopted',
        c: 'Among least adopted',
        e: 'Rising fastest',
        mmr: 400,
        tags: ['Secure Design & Lifecycle', 'Threat Modelling'],
        explanation: 'Practitioner surveys put threat modelling near the bottom of adoption, far behind penetration testing ' +
            'and code review, despite its prominence in every secure development lifecycle model. Cost, expertise and the ' +
            'difficulty of fitting it into an iterative workflow are the reasons practitioners give. The gap between how ' +
            'often a practice is recommended and how often it is done is worth checking before budgeting against the diagram.'
    },
    {
        setup: 'You roll one security practice bundle across teams of very different size and maturity.',
        question: 'Where does the bundle pay off most?',
        a: 'Brand new teams',
        b: 'Smallest inactive teams',
        c: 'Established busy teams',
        e: 'Equally across everything',
        mmr: 400,
        tags: ['Practice Adoption & Governance', 'Risk Management'],
        explanation: 'Across 145,000 packages, the same measurable practices produced better outcomes in repositories that ' +
            'were mature, actively maintained, larger, widely used and carrying many contributors than in small or dormant ' +
            'ones. Practice effectiveness is moderated by the context it lands in, so a uniform mandate buys unequal value. ' +
            'The corollary is uncomfortable: the projects least able to absorb the overhead also gain least from it.'
    }
];
exports.default = cisoQuestions;
