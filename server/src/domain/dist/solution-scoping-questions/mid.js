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
    {
        setup: 'A client plans to drop its IT services vendor. The CFO calls the switching cost trivial.',
        question: 'What do switching costs average against yearly services spend?',
        a: 'Under 1%',
        b: 'About 5%',
        c: 'About 33%',
        e: 'Over 300%',
        mmr: 200,
        tags: ['Build or Buy', 'Switching Costs'],
        explanation: 'Accounting data from 1,318 US credit unions over 11 years put the average cost of switching an IT service vendor at about one third of a year of professional services spending. Firms that stayed faced higher costs than firms that switched.'
    },
    {
        setup: 'A startup CTO says all of their technical debt came from careless developers.',
        question: 'How did interview studies describe startup debt?',
        a: 'Mostly careless',
        b: 'Fully avoided',
        c: 'Often deliberate',
        e: 'Investor imposed',
        mmr: 200,
        tags: ['Proofs of Concept & Prototypes', 'Deliberate Debt'],
        explanation: 'Startups take on technical debt on purpose to reach a good-enough level, and trade speed to market against restructuring later. The evidence comes from interview and grounded-theory studies.'
    },
    {
        setup: 'A review of 43 articles counted the factors behind software project success.',
        question: 'What share of those factors were non-technical?',
        a: 'About 30%',
        b: 'About 50%',
        c: 'About 94%',
        e: 'About 10%',
        mmr: 200,
        tags: ['Overruns & Failure Rates', 'Success Factors'],
        explanation: 'Across 43 articles, non-technical factors made up 94 percent of the success factors. These are perceived factors, not measured effects.'
    },
    {
        setup: 'A client needs a contract for a large-scope task that needs little specialized knowledge.',
        question: 'Which contract type do clients choose more often here?',
        a: 'Time-and-materials',
        b: 'Profit sharing',
        c: 'Fixed-price',
        e: 'Partnership',
        mmr: 200,
        tags: ['Contracts & Bidding', 'Contract Choice'],
        explanation: 'In 1,035 contract choices at 223 clients, fixed price was chosen more often when knowledge specificity was low and task scope was large. This describes how clients choose, not which choice worked better.'
    },
    {
        setup: 'A coach says that in agile teams the client always drives value and business value always decides priority.',
        question: 'How did these assumptions hold in eight organizations?',
        a: 'Held everywhere',
        b: 'Never held',
        c: 'Context dependent',
        e: 'Held reversed',
        mmr: 200,
        tags: ['Scope Change & Prioritization', 'Agile Assumptions'],
        explanation: 'An exploratory study of eight agile organizations found that these assumptions did not hold in all contexts. That covers client-driven value, business value as the main criterion and prioritization driving goals.'
    },
    {
        setup: 'A bank moves its core systems to the cloud. Its budget covers only the subscription price.',
        question: 'What do cloud migrations commonly underestimate?',
        a: 'Subscription price',
        b: 'Hardware resale',
        c: 'Rework costs',
        e: 'Usage discounts',
        mmr: 200,
        tags: ['Build or Buy', 'Cloud Costs'],
        explanation: 'Studies of ten corporate banks and expert interviews found that organizations commonly underestimate costs beyond the subscription, such as re-architecting, dependency management, compliance and change management.'
    },
    {
        setup: 'You audit a startup\'s code before a partnership deal. You have time to check one area deeply.',
        question: 'Where did 86 startups carry the most debt?',
        a: 'System design',
        b: 'User docs',
        c: 'Test suites',
        e: 'Libraries',
        mmr: 200,
        tags: ['Proofs of Concept & Prototypes', 'Debt Location'],
        explanation: 'Across 86 startup cases, most technical debt accumulated in testing. Larger startup teams accumulated more of it.'
    },
    {
        setup: 'A late project has tasks that run in strict sequence. The client adds staff in the final weeks.',
        question: 'What did simulations find for that schedule?',
        a: 'It shortens',
        b: 'No effect',
        c: 'It slips',
        e: 'It halves',
        mmr: 200,
        tags: ['Overruns & Failure Rates', 'Late Staffing'],
        explanation: 'Simulations found that added staff delay a late project when they join after a certain point and tasks have sequential constraints. The evidence comes from simulation, not observed projects.'
    },
    {
        setup: 'Your offshore team faces a high risk of staff attrition on a new project.',
        question: 'Which contract type did the offshore vendor prefer then?',
        a: 'Fixed bid',
        b: 'Penalty clauses',
        c: 'Hourly rates',
        e: 'Shared savings',
        mmr: 200,
        tags: ['Contracts & Bidding', 'Contract Choice'],
        explanation: 'At one Indian vendor, across 93 projects, time-and-materials was preferred when the risk of staff attrition was high. Fixed price was preferred for larger and longer projects with larger teams.'
    },
    {
        setup: 'You triage feature requests that come from app store reviews for a client.',
        question: 'Which factor do mobile practitioners rank most influential?',
        a: 'Star rating',
        b: 'Request wording',
        c: 'Business value',
        e: 'Review length',
        mmr: 200,
        tags: ['Scope Change & Prioritization', 'App Review Requests'],
        explanation: 'A survey of 169 mobile practitioners named business value, implementation cost and technical risk as the most influential factors. These are perceived factors, not measured effects.'
    },
    {
        setup: 'A client app depends on an npm package that its maintainer abandoned last year.',
        question: 'When do dependents drop abandoned packages faster?',
        a: 'Fork announced',
        b: 'Stars drop',
        c: 'End-of-life declared',
        e: 'License changes',
        mmr: 200,
        tags: ['Build or Buy', 'Abandoned Packages'],
        explanation: 'An analysis of widely used npm packages found that dependent projects often do not respond to abandonment. They remove the package significantly faster when its end-of-life status is stated explicitly. The data covers one ecosystem.'
    },
    {
        setup: 'A colleague says the architect alone must pick the experiment object for every client test.',
        question: 'What orientation guided that choice in eight companies?',
        a: 'Technology',
        b: 'Cost',
        c: 'Customer',
        e: 'Schedule',
        mmr: 200,
        tags: ['Proofs of Concept & Prototypes', 'Experiment Objects'],
        explanation: 'In eight companies, the choice between a prototype, an MVP, a proof of concept and a wireframe was a collaborative decision oriented to the customer. The sample is small.'
    },
    {
        setup: 'One study measures project size by actual cost. Another measures it by estimated cost.',
        question: 'Why do their size effects on overrun disagree?',
        a: 'Sampling luck',
        b: 'Different industries',
        c: 'Statistical artifact',
        e: 'Coding errors',
        mmr: 200,
        tags: ['Overruns & Failure Rates', 'Size Measures'],
        explanation: 'Studies that size projects by actual cost find percent overrun rising with size, and studies that use estimated cost find it falling or flat. The size effect is partly a statistical artifact. The re-analysis measures no size effect of its own.'
    },
    {
        setup: 'A teammate argues fixed-price freelancers build better products because they own the outcome.',
        question: 'How did fixed-price freelancers compare on product quality?',
        a: 'Better quality',
        b: 'Top quality',
        c: 'Same quality',
        e: 'Perfect quality',
        mmr: 200,
        tags: ['Contracts & Bidding', 'Payment Terms'],
        explanation: 'In a randomized field experiment, fixed-price freelancers showed no better process or product than hourly freelancers, and hourly pay cost less. The trial covered 16 small projects.'
    },
    {
        setup: 'A startup client wants to know which features its users actually value.',
        question: 'Which data showed potential to estimate perceived value?',
        a: 'Code size',
        b: 'Commit counts',
        c: 'Usage metrics',
        e: 'Bug counts',
        mmr: 200,
        tags: ['Scope Change & Prioritization', 'Usage Metrics'],
        explanation: 'Two exploratory case studies in one startup found that feature usage metrics have significant potential to estimate the value customers perceive. The evidence is early and from one research group.'
    },
    {
        setup: 'An ERP consultant lists 40 custom changes the client wants. Several copy features the package already ships.',
        question: 'What do some ERP customizations answer?',
        a: 'Vendor bugs',
        b: 'Hardware limits',
        c: 'Perceived misfits',
        e: 'Tax audits',
        mmr: 200,
        tags: ['Build or Buy', 'ERP Misfits'],
        explanation: 'Qualitative studies of ERP projects found that part of the customization rebuilds functions the standard package already has, or answers misfits that are perceived rather than real. The evidence is qualitative and small.'
    },
    {
        setup: 'Your manager wants a pixel-perfect build before a client user test. A clickable sketch is ready today.',
        question: 'What is your next move for the usability test?',
        a: 'Wait for polish',
        b: 'Skip testing',
        c: 'Test it now',
        e: 'Survey users',
        mmr: 200,
        tags: ['Proofs of Concept & Prototypes', 'Prototype Fidelity'],
        explanation: 'Low-fidelity and high-fidelity prototypes uncover substantially the same usability problems in user tests. Error counts differed a little in some studies, but the problem types did not.'
    },
    {
        setup: 'You review 1,355 large public-sector IT projects before a bid.',
        question: 'What share overran cost by over 25 percent?',
        a: 'About 2%',
        b: 'About 50%',
        c: 'About 18%',
        e: 'About 80%',
        mmr: 200,
        tags: ['Overruns & Failure Rates', 'Cost Overrun Share'],
        explanation: 'In 1,355 public-sector IT projects, 18 percent overran cost by more than 25 percent, although the typical project had no cost overrun. The study is a preprint.'
    },
];
exports.default = midQuestions;
