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
        mmr: 200,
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
        mmr: 200,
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
        mmr: 200,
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
        mmr: 200,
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
        mmr: 200,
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
        mmr: 200,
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
        mmr: 200,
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
        mmr: 200,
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
        mmr: 200,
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
        mmr: 200,
        tags: ['Scope Change & Prioritization', 'Flexible Scope'],
        explanation: 'In 35 Norwegian public-sector projects, flexible scope and frequent delivery raised the success ' +
            'rate of contracted software work. A related study names agile practices as part of why contract types ' +
            'differ in outcome.'
    },
    {
        setup: 'You price a fixed bid. A colleague says overruns cluster tightly around the average.',
        question: 'How are IT cost overruns distributed?',
        a: 'Bell curve',
        b: 'Uniform spread',
        c: 'Fat tail',
        e: 'Fixed ceiling',
        mmr: 200,
        tags: ['Overruns & Failure Rates', 'Overrun Distribution'],
        explanation: 'Across 5,392 projects, IT cost overruns followed a power law. Most projects overrun a little, and a fat tail overrun by extreme amounts.'
    },
    {
        setup: 'A client says fixed price will rescue a troubled program, because the provider then carries the cost risk.',
        question: 'What explains outcomes better than the contract type?',
        a: 'Risk transfer',
        b: 'Contract length',
        c: 'Provider selection',
        e: 'Payment currency',
        mmr: 200,
        tags: ['Contracts & Bidding', 'Contract Outcomes'],
        explanation: 'A study of Norwegian public-sector projects found that outcome differences came from how the provider was selected, how the client took part, agile practices and benefit management. The contract type alone did not explain them.'
    },
    {
        setup: 'Your team wants steadier requirements on a client project that keeps changing.',
        question: 'Which practice went with more stable requirements?',
        a: 'Longer documents',
        b: 'Fewer meetings',
        c: 'Frequent communication',
        e: 'Stricter contracts',
        mmr: 200,
        tags: ['Scope Change & Prioritization', 'Requirements Volatility'],
        explanation: 'The surveys that linked requirements volatility to overruns also found that frequent communication between users and developers went with more stable requirements. This is an association from survey data.'
    },
    {
        setup: 'A case survey covered 22 industrial sourcing decisions. People judged each final decision afterwards.',
        question: 'How many final sourcing decisions were perceived negatively?',
        a: 'None',
        b: 'Two',
        c: 'Nine',
        e: 'Twenty',
        mmr: 200,
        tags: ['Build or Buy', 'Decision Outcomes'],
        explanation: 'In 22 industrial cases, the final component sourcing decision was perceived negatively in nine and positively in seven. The rest were neither. It is a case survey, so it reports perceptions.'
    },
    {
        setup: 'Seven small teams built one product. Some prototyped it and some specified it first.',
        question: 'Which quality did the prototyped products score higher on?',
        a: 'Robustness',
        b: 'Features',
        c: 'Usability',
        e: 'Integration',
        mmr: 200,
        tags: ['Proofs of Concept & Prototypes', 'Prototype Quality'],
        explanation: 'The prototyped products scored higher on ease of use but lower on functionality and robustness. The specified designs were more coherent and easier to integrate. The experiment used small teams and one small product.'
    },
    {
        setup: 'A client compares IT project risk with road and building projects.',
        question: 'How does the IT overrun tail compare?',
        a: 'Thinner tail',
        b: 'Equal tail',
        c: 'Fatter tail',
        e: 'No tail',
        mmr: 200,
        tags: ['Overruns & Failure Rates', 'Overrun Tails'],
        explanation: 'IT projects had a fatter cost-overrun tail than any of 22 other project types. The finding comes from one research group across two papers.'
    },
    {
        setup: 'A target-price contract caps the overrun the provider shares. The client wants to remove the cap.',
        question: 'How does the provider\'s focus on client benefit change?',
        a: 'It rises',
        b: 'It holds',
        c: 'It drops',
        e: 'It alternates',
        mmr: 200,
        tags: ['Contracts & Bidding', 'Risk Sharing'],
        explanation: 'When a contract puts more overrun risk on the provider, the provider focuses less on client benefit and projects are less successful. The finding comes from 24 professionals who compared target-price contracts with and without a cap.'
    },
    {
        setup: 'In a waterfall project, the client files change requests to fill in incomplete requirements.',
        question: 'What effect did requests for incomplete requirements show?',
        a: 'More defects',
        b: 'More effort',
        c: 'Flat results',
        e: 'Fewer defects',
        mmr: 200,
        tags: ['Scope Change & Prioritization', 'Change Causes'],
        explanation: 'In 49 waterfall projects at one CMMI level 5 organization, change requests for incomplete requirements had no measurable effect. Requests for new requirements raised effort and defects, and requests for incorrect requirements raised defects.'
    },
    {
        setup: 'A client asks for research proving that open source is cheaper than building in-house.',
        question: 'What does the research on component origin offer?',
        a: 'Open source wins',
        b: 'In-house wins',
        c: 'Little evidence',
        e: 'Outsourcing wins',
        mmr: 200,
        tags: ['Build or Buy', 'Evidence Base'],
        explanation: 'A review of 24 primary studies found little evidence on how component origin changes cost, time or quality. It is a statement about the evidence, not a verdict on any option.'
    },
    {
        setup: 'After a polished prototype demo, the client\'s managers push for an early release date.',
        question: 'What view can a convincing prototype give stakeholders?',
        a: 'Too skeptical',
        b: 'Less interested',
        c: 'Too optimistic',
        e: 'Well calibrated',
        mmr: 200,
        tags: ['Proofs of Concept & Prototypes', 'Stakeholder Views'],
        explanation: 'A prototype can give stakeholders an overly positive view that pushes an early release. This is reported from earlier work, not measured in a new sample.'
    },
    {
        setup: 'A client wants to plan around the CHAOS average overrun of 189 percent.',
        question: 'What replacement figure do the critiques offer?',
        a: 'Half',
        b: 'All',
        c: 'None',
        e: 'Fifth',
        mmr: 200,
        tags: ['Overruns & Failure Rates', 'CHAOS Figures'],
        explanation: 'Three critiques agree that the 189 percent figure is too high and its sample was probably biased toward failed projects. None of them supplies a replacement figure for all projects.'
    },
    {
        setup: 'An offshore vendor runs both fixed-price and time-and-materials projects for one large client.',
        question: 'Which projects did the vendor staff with better-trained people?',
        a: 'Time-and-materials ones',
        b: 'Neither type',
        c: 'Fixed-price ones',
        e: 'Internal ones',
        mmr: 200,
        tags: ['Contracts & Bidding', 'Vendor Staffing'],
        explanation: 'At one offshore vendor, fixed-price projects were staffed with better-trained people and delivered higher technical quality. The quality advantage held for technical measures, not for every measure of quality.'
    },
    {
        setup: 'A change request adds a brand new requirement to a waterfall project.',
        question: 'What did new-requirement change requests increase?',
        a: 'Effort',
        b: 'Defects',
        c: 'Both',
        e: 'Neither',
        mmr: 200,
        tags: ['Scope Change & Prioritization', 'New Requirements'],
        explanation: 'In 49 waterfall projects at one organization, change requests for new requirements increased both effort and injected defects. The study separated change requests by cause, so other causes behaved differently.'
    },
    {
        setup: 'Two customer projects ran side by side. One used commercial components, the other open-source components.',
        question: 'Which projects struggled more to estimate selection effort?',
        a: 'Open-source ones',
        b: 'In-house ones',
        c: 'Commercial ones',
        e: 'Both equally',
        mmr: 200,
        tags: ['Build or Buy', 'Commercial vs Open'],
        explanation: 'A study of 115 projects in Norway, Italy and Germany found that projects with commercial components had more difficulty estimating selection effort than projects with open-source components.'
    },
    {
        setup: 'Two consultants on a client site use the term proof of concept to mean different things.',
        question: 'Why do proof of concept meanings vary so much?',
        a: 'Strict standards',
        b: 'Vendor contracts',
        c: 'Underdefined concept',
        e: 'Regional legislation',
        mmr: 200,
        tags: ['Proofs of Concept & Prototypes', 'Proof of Concept'],
        explanation: 'Proofs of concept are conceptually underdefined in the literature. The finding comes from one research group, and one of its papers is a preprint.'
    },
    {
        setup: 'Your firm can split a large IT contract into medium-sized projects.',
        question: 'Which project size succeeds more often?',
        a: 'Large',
        b: 'Equal',
        c: 'Medium',
        e: 'Unpredictable',
        mmr: 200,
        tags: ['Overruns & Failure Rates', 'Contract Splitting'],
        explanation: 'Large IT projects succeed less often than medium-sized ones. The finding is about success as a category, not about percent cost overrun.'
    },
    {
        setup: 'A teammate proposes a fixed-price contract for work with very uncertain requirements.',
        question: 'How does a mismatched contract type affect budget overruns?',
        a: 'Less likely',
        b: 'No effect',
        c: 'More likely',
        e: 'Fully prevented',
        mmr: 200,
        tags: ['Contracts & Bidding', 'Contract Fit'],
        explanation: 'Contracts whose type matched the transaction were less likely to overrun budget than contracts that did not match. Time-and-materials suits uncertain requirements. The evidence comes from application service provider contracts.'
    },
    {
        setup: 'A developer keeps adding features beyond what the customer asked for.',
        question: 'What did a survey of 307 developers link this to?',
        a: 'Customer pressure',
        b: 'Deadline pressure',
        c: 'Emotional attachment',
        e: 'Tool limits',
        mmr: 200,
        tags: ['Scope Change & Prioritization', 'Gold Plating'],
        explanation: 'A survey of 307 developers found that emotional attachment drives development beyond customer needs. The traits and behavior were self-reported.'
    },
];
exports.default = midQuestions;
