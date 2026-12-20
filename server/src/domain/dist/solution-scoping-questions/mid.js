"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const midQuestions = [
    {
        setup: 'Your team lets small extra requests in without review. Scope creep is this slow growth of scope.',
        question: 'How do scope creep factors relate to project success?',
        a: 'Higher success',
        b: 'Unrelated success',
        c: 'Lower success',
        e: 'Faster success',
        mmr: 100,
        tags: ['Scope Change & Prioritization', 'Scope Creep'],
        explanation: 'A survey of software companies, analysed with structural equation modelling, found that the ' +
            'factors that cause scope creep are negatively associated with project success. It is a survey of small and ' +
            'medium firms, so it shows an association, not a measured cause.'
    },
    {
        setup: 'The client asks for a design change while the release is already in testing.',
        question: 'What did a study link late design changes to?',
        a: 'Fewer defects',
        b: 'Cosmetic defects',
        c: 'Severe defects',
        e: 'Faster releases',
        mmr: 100,
        tags: ['Scope Change & Prioritization', 'Change Requests'],
        explanation: 'In four e-commerce projects with 30 releases, change requests from the client correlated with ' +
            'defects. Design changes made during coding, testing or after release related to high-severity defects. It ' +
            'is one study, so treat the size of the effect with care.'
    },
    {
        setup: 'You draft a contract for work whose requirements are still uncertain.',
        question: 'What made budget overruns less likely in such contracts?',
        a: 'Lowest price',
        b: 'Longest term',
        c: 'Right type',
        e: 'Frozen scope',
        mmr: 100,
        tags: ['Contracts & Bidding', 'Contract Fit'],
        explanation: 'Contracts whose type matched the transaction were less likely to overrun budget than contracts ' +
            'that did not match. For uncertain requirements, the match is a time-and-materials contract. The finding ' +
            'comes from application service provider contracts.'
    },
    {
        setup: 'A client wants a contract that puts all overrun risk on your firm. They say this protects them.',
        question: 'What happens to project success when providers carry more risk?',
        a: 'Higher success',
        b: 'Same success',
        c: 'Lower success',
        e: 'Guaranteed success',
        mmr: 100,
        tags: ['Contracts & Bidding', 'Risk Sharing'],
        explanation: 'When a contract puts more overrun risk on the provider, projects are less successful. The provider ' +
            'focuses less on client benefit, and the client spends more effort on administration. Fixed price as client ' +
            'protection is a belief the evidence does not back.'
    },
    {
        setup: 'A randomized field experiment hired freelancers for small software projects under two payment terms.',
        question: 'Which payment term gave the lower cost?',
        a: 'Fixed price',
        b: 'Bonus pay',
        c: 'Hourly pay',
        e: 'Equity stake',
        mmr: 100,
        tags: ['Contracts & Bidding', 'Payment Terms'],
        explanation: 'In a randomized field experiment with 16 small projects, freelancers paid by the hour delivered at ' +
            'lower cost than freelancers on fixed price, with no better process or product. A two-hour work-sample test ' +
            'did not predict how each freelancer performed.'
    },
    {
        setup: 'Some companies gave an early price from a brief, incomplete description. Later, all companies bid on the full specification.',
        question: 'How did the early pricers bid on the full specification?',
        a: 'Much lower',
        b: 'Slightly lower',
        c: 'Much higher',
        e: 'Slightly higher',
        mmr: 100,
        tags: ['Contracts & Bidding', 'Early Estimates'],
        explanation: 'In one real bidding round with 35 companies, those that gave an early price indication from a brief ' +
            'description later bid about 70 percent higher on the full specification. An early number from thin ' +
            'requirements does not stay put.'
    },
    {
        setup: 'A study looked at 19,652 Java projects and asked how many removed at least one library.',
        question: 'What share of projects removed a library?',
        a: 'Almost none',
        b: 'About 5%',
        c: 'About 40%',
        e: 'Nearly all',
        mmr: 100,
        tags: ['Build or Buy', 'Library Migration'],
        explanation: 'About 41 percent of the projects removed at least one library, and 8 to 25 percent replaced one ' +
            'with another. Migrations cluster in logging, JSON, testing and web-service libraries. A library you pick ' +
            'today has a real chance of being swapped out later.'
    },
    {
        setup: 'Practitioners ranked the attributes they weigh when they select a software component.',
        question: 'Which attribute ranked as most important?',
        a: 'Popularity',
        b: 'Size',
        c: 'Cost',
        e: 'Branding',
        mmr: 100,
        tags: ['Build or Buy', 'Component Selection'],
        explanation: 'Practitioners ranked cost as the most important attribute when they select a component, and some ' +
            'still treated in-house development as the only option. Larger organizations with mature products were ' +
            'considerably more cost aware than smaller ones.'
    },
    {
        setup: 'The client team already knows the technologies that your outsourced project uses.',
        question: 'What happens to the project requirements?',
        a: 'More volatile',
        b: 'Fully frozen',
        c: 'More stable',
        e: 'Less clear',
        mmr: 100,
        tags: ['Scope Change & Prioritization', 'Client Knowledge'],
        explanation: 'A survey of 205 US managers of outsourced IT projects found that client knowledge of the ' +
            'technologies went with more stable requirements. Stable requirements in turn improved client satisfaction ' +
            'and time performance.'
    },
    {
        setup: 'A public agency contracts software with flexible scope and frequent delivery.',
        question: 'What happened to the success rate of such projects?',
        a: 'Lower success',
        b: 'Same success',
        c: 'Higher success',
        e: 'Halved success',
        mmr: 100,
        tags: ['Scope Change & Prioritization', 'Flexible Scope'],
        explanation: 'In 35 Norwegian public-sector projects, flexible scope and frequent delivery raised the success ' +
            'rate of contracted software work. A related study names agile practices as part of why contract types ' +
            'differ in outcome.'
    },
];
exports.default = midQuestions;
