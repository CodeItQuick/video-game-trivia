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
    {
        setup: 'A public software tender scores bids on price alone. The client wants the deepest discount.',
        question: 'How do deep bid discounts relate to project success?',
        a: 'They help',
        b: 'No link',
        c: 'They hurt',
        e: 'Random effect',
        mmr: 200,
        tags: ['Contracts & Bidding', 'Bid Discounts'],
        explanation: 'An analysis of more than 100 software tenders found that higher bid discounts correlate negatively with project success. This matches the wider finding that the lowest bidder tends to be the most over-optimistic. The tender study is from a low-citation journal.'
    },
    {
        setup: 'Your client must choose which requirements go into the next release.',
        question: 'Which criteria weighed most for practitioners in release decisions?',
        a: 'Architecture fit',
        b: 'Requirement dependencies',
        c: 'Business criteria',
        e: 'Code impact',
        mmr: 200,
        tags: ['Scope Change & Prioritization', 'Release Criteria'],
        explanation: 'A survey and three case studies found that business-oriented and management-oriented criteria weigh more than technical concerns. Those technical concerns include architecture, impact analysis and requirement dependencies.'
    },
    {
        setup: 'A client runs cloud ERP. The vendor pushes updates on its own schedule.',
        question: 'What main update problem do cloud ERP clients report?',
        a: 'Rare updates',
        b: 'Mixed versions',
        c: 'Removed functions',
        e: 'Manual installs',
        mmr: 200,
        tags: ['Build or Buy', 'Vendor Updates'],
        explanation: 'A case study of 10 Norwegian clients found that the size and timing of updates, poor communication and removed functions are the main problems with vendor-imposed updates. Clients also liked that all users always share one version.'
    },
    {
        setup: 'A client reviews a polished, high-fidelity mockup of their dashboard.',
        question: 'What comments does a polished mockup mostly draw?',
        a: 'New concepts',
        b: 'Workflow rethinks',
        c: 'Surface details',
        e: 'Strategy shifts',
        mmr: 200,
        tags: ['Proofs of Concept & Prototypes', 'Feedback Type'],
        explanation: 'High-fidelity prototypes drew comments on surface details and refinements of the current design. Low-fidelity prototypes drew more new ideas. The samples were small.'
    },
    {
        setup: 'A bank runs large-scale agile delivery across 185 teams.',
        question: 'Which factor helped explain schedule deviations there?',
        a: 'Coding language',
        b: 'Office floor',
        c: 'Dependency count',
        e: 'Desk layout',
        mmr: 200,
        tags: ['Overruns & Failure Rates', 'Agile Delivery'],
        explanation: 'At one bank, project size, the number of dependencies, past delivery performance and team familiarity explained a large share of schedule deviations. It is one case study.'
    },
    {
        setup: 'On a web marketplace, a client stresses low price when hiring a provider.',
        question: 'What provider skill do price-focused clients end up choosing?',
        a: 'Higher skill',
        b: 'Same skill',
        c: 'Lower skill',
        e: 'Unknown skill',
        mmr: 200,
        tags: ['Contracts & Bidding', 'Low Price'],
        explanation: 'In 785,326 small marketplace projects, clients who stressed low price chose less skilled providers. The data covers small web marketplace projects only.'
    },
    {
        setup: 'Two requirements in the next release depend on each other in the code.',
        question: 'How do such dependencies affect release selection?',
        a: 'No effect',
        b: 'Minor effect',
        c: 'Strong effect',
        e: 'Positive only',
        mmr: 200,
        tags: ['Scope Change & Prioritization', 'Requirement Dependencies'],
        explanation: 'Simulations on real-life data and two industrial case studies found that dependencies between requirements strongly affect which requirements can go into a release and the resulting plan.'
    },
    {
        setup: 'A client wants one MLOps platform, a tool for running machine learning models in production, for the whole lifecycle.',
        question: 'How many tools do organizations usually combine for MLOps?',
        a: 'Exactly one',
        b: 'None at all',
        c: 'Several tools',
        e: 'Hundreds of tools',
        mmr: 200,
        tags: ['Build or Buy', 'MLOps Tooling'],
        explanation: 'A systematic review of MLOps tools found that no single tool or platform covers the whole machine learning lifecycle, so organizations combine several. A review of 13 platforms found the same.'
    },
    {
        setup: 'You have two days before a client review. You could build three rough concepts or polish one.',
        question: 'What did parallel prototyping produce besides better designs?',
        a: 'Less exploration',
        b: 'Faster builds',
        c: 'More exploration',
        e: 'Lower cost',
        mmr: 200,
        tags: ['Proofs of Concept & Prototypes', 'Parallel Prototyping'],
        explanation: 'Building several prototypes in parallel before feedback produced better designs and more exploration than refining one in series. The participants were novice designers and students.'
    },
    {
        setup: 'Your team was over-optimistic when it planned a client project.',
        question: 'What happens to that optimism during execution?',
        a: 'It vanishes',
        b: 'It reverses',
        c: 'It persists',
        e: 'It halves',
        mmr: 200,
        tags: ['Overruns & Failure Rates', 'Optimism'],
        explanation: 'A project management simulation found that over-optimism about outcomes persists from planning into execution. The evidence is one quasi-experiment.'
    },
    {
        setup: 'A client says strong trust makes a written contract unnecessary.',
        question: 'What happens when contracts and relational norms combine?',
        a: 'More opportunism',
        b: 'More disputes',
        c: 'Less opportunism',
        e: 'Higher costs',
        mmr: 200,
        tags: ['Contracts & Bidding', 'Relational Governance'],
        explanation: 'A meta-analysis of 149 studies found that formal contracts and relational governance work as complements. Together they raise relationship performance and lower opportunism. The evidence covers all interorganizational relationships, not only IT.'
    },
    {
        setup: 'Your bid sorts features into Must, Should, Could and Won\'t Have. Actual effort turns out 50 percent higher.',
        question: 'How likely is delivery of every Must Have feature?',
        a: 'Very unlikely',
        b: 'Coin flip',
        c: 'Very likely',
        e: 'Impossible',
        mmr: 200,
        tags: ['Scope Change & Prioritization', 'MoSCoW'],
        explanation: 'A Monte Carlo simulation found that under MoSCoW rules a team can deliver all Must Have features with very high probability, even with effort underestimated by up to 100 percent. It is a simulation, not observation of real projects.'
    },
    {
        setup: 'A public agency picks an open-source system. Its manager says the free license means it costs nothing to own.',
        question: 'How do procurers usually calculate open source ownership cost?',
        a: 'Precisely',
        b: 'Annually',
        c: 'Inconsistently',
        e: 'As zero',
        mmr: 200,
        tags: ['Build or Buy', 'Open Source TCO'],
        explanation: 'Interviews with agencies, integrators and companies found that organizations calculate the total cost of ownership of open source inconsistently or not at all. A free license does not mean zero cost. The evidence comes from one research group.'
    },
    {
        setup: 'Case studies followed five software startups and the MVPs they built.',
        question: 'Which roles did the five startups\' MVPs serve?',
        a: 'Learning only',
        b: 'Legal only',
        c: 'Several roles',
        e: 'Sales only',
        mmr: 200,
        tags: ['Proofs of Concept & Prototypes', 'MVP Roles'],
        explanation: 'Beyond validated learning, MVPs also served product design, communication with investors, developers and customers, and cost saving. The entrepreneurs were not fully aware of these roles.'
    },
    {
        setup: 'A client wants a budget with an 80 percent chance of holding. The base estimate is ready.',
        question: 'What uplift did a public IT study suggest?',
        a: 'About 5%',
        b: 'About 10%',
        c: 'About 38%',
        e: 'About 200%',
        mmr: 200,
        tags: ['Overruns & Failure Rates', 'Budget Uplift'],
        explanation: 'A reference class of 140 public IT projects needed an uplift of about 38 percent for an 80 percent chance of holding the budget. It is one conference study.'
    },
    {
        setup: 'A client holds a partnership contract alongside a fixed-price contract with your firm.',
        question: 'What did the partnership pairing strengthen?',
        a: 'Cost savings',
        b: 'Penalty use',
        c: 'Innovation effects',
        e: 'Staff turnover',
        mmr: 200,
        tags: ['Contracts & Bidding', 'Partnership Contracts'],
        explanation: 'Among 248 large client firms, only a partnership contract held alongside a fixed-price or time-and-materials contract strengthened the effect of relationship quality on strategic innovation. Either contract alone showed no such effect.'
    },
    {
        setup: 'Your team logs every change request on a client project from start to finish.',
        question: 'When did industrial case studies see the most volatility?',
        a: 'Final weeks',
        b: 'After release',
        c: 'Specification review',
        e: 'First day',
        mmr: 200,
        tags: ['Scope Change & Prioritization', 'Volatility Timing'],
        explanation: 'Case studies in one multi-site organization found volatility highest around the completion and review of the specification, falling toward the end. Main causes were changing needs, growing developer understanding and policy changes.'
    },
    {
        setup: 'A client faces two questions: build or buy the billing system, and use an in-house or outsourced team.',
        question: 'How do firms usually make these two choices?',
        a: 'Separately',
        b: 'Randomly',
        c: 'Jointly',
        e: 'Annually',
        mmr: 200,
        tags: ['Build or Buy', 'Sourcing Choices'],
        explanation: 'Field data on actual business decisions found that firms decide build or buy and in-house or outsource together, because the two decisions interact. The work comes from one research group.'
    },
    {
        setup: 'Interviewed founders named their main difficulties in building a first MVP.',
        question: 'Which MVP difficulty did founders name most?',
        a: 'Office space',
        b: 'Excess funding',
        c: 'Little experience',
        e: 'Strict regulation',
        mmr: 200,
        tags: ['Proofs of Concept & Prototypes', 'Founder Skills'],
        explanation: 'Founders named lack of development experience and choice of technology as their main MVP difficulties. MVP development depends most on the founders\' experience and technical skills.'
    },
    {
        setup: 'An IS audit survey asked how often projects show escalation of commitment, meaning continued investment despite bad signs.',
        question: 'What share of IS projects showed escalation?',
        a: 'Under 5%',
        b: 'Over 90%',
        c: 'About 35%',
        e: 'About 75%',
        mmr: 200,
        tags: ['Overruns & Failure Rates', 'Escalation Rate'],
        explanation: 'A survey of IS audit professionals found that 30 to 40 percent of IS projects show some escalation. Outcomes were as perceived by the respondents.'
    },
    {
        setup: 'An offshore project pairs a very specific contract with mechanistic governance, meaning formal rules and monitoring.',
        question: 'How did formal monitoring change specificity\'s effect on cost?',
        a: 'Weakened it',
        b: 'Reversed it',
        c: 'Strengthened it',
        e: 'Removed it',
        mmr: 200,
        tags: ['Contracts & Bidding', 'Formal Governance'],
        explanation: 'In 160 offshore projects by Indian vendors, mechanistic governance strengthened the link between contract specificity and both cost and quality performance. The study is a field study of one vendor region.'
    },
    {
        setup: 'A client requirement passes design and moves on into testing.',
        question: 'What happens to the criteria that decide its fate?',
        a: 'Fixed importance',
        b: 'No importance',
        c: 'Shifting importance',
        e: 'Equal importance',
        mmr: 200,
        tags: ['Scope Change & Prioritization', 'Shifting Criteria'],
        explanation: 'An analysis of 32,139 prioritization decisions on 11,110 requirements found that the criteria change in importance as a requirement moves through development. The data comes from one completed project.'
    },
    {
        setup: 'A client has never used cloud systems. The business case is strong, yet the decision keeps stalling.',
        question: 'What holds back organizations that have not adopted cloud?',
        a: 'Too little choice',
        b: 'Low prices',
        c: 'Status quo bias',
        e: 'Fast networks',
        mmr: 200,
        tags: ['Build or Buy', 'Cloud Inertia'],
        explanation: 'Studies of cloud adopters and non-adopters found that status quo bias, such as inertia and loss aversion, holds back organizations that have not yet adopted cloud systems.'
    },
    {
        setup: 'One hackathon team has eight members and six technologies. Another has two members and one technology.',
        question: 'Which hackathon team\'s code was likelier to be reused?',
        a: 'Smaller team',
        b: 'No difference',
        c: 'Larger team',
        e: 'Solo coder',
        mmr: 200,
        tags: ['Proofs of Concept & Prototypes', 'Hackathon Reuse'],
        explanation: 'Reuse of hackathon code was more likely when the project had more participants and used more technologies. About a third of hackathon code was later reused.'
    },
    {
        setup: 'Two failing client projects need funding. One is nearly finished, and the other just started.',
        question: 'Which one gets more funding in experiments?',
        a: 'Just started',
        b: 'Equal funding',
        c: 'Nearly finished',
        e: 'Cheaper one',
        mmr: 200,
        tags: ['Overruns & Failure Rates', 'Near Completion'],
        explanation: 'Decision makers keep funding a failing IT project more readily when it is closer to completion and when more money is spent. The role-playing experiments repeated across cultures.'
    },
    {
        setup: 'A client wants to strip flexibility and termination-for-convenience clauses from an outsourcing contract.',
        question: 'What do those clauses go with in renegotiations?',
        a: 'Vendor losses',
        b: 'Mutual gains',
        c: 'Client losses',
        e: 'Legal disputes',
        mmr: 200,
        tags: ['Contracts & Bidding', 'Renegotiation'],
        explanation: 'In 141 IT outsourcing contracts, flexibility provisions, termination-for-convenience rights and vendor rights to reuse know-how went with renegotiations that improved value for both parties. The results held after checks for endogeneity.'
    },
    {
        setup: 'A vendor pitches a new requirements prioritization technique from research papers.',
        question: 'What do literature reviews say most such techniques lack?',
        a: 'Academic citations',
        b: 'Formal definitions',
        c: 'Industrial evaluation',
        e: 'Publication venues',
        mmr: 200,
        tags: ['Scope Change & Prioritization', 'Prioritization Techniques'],
        explanation: 'Two literature reviews of 73 and 102 papers found that most proposed prioritization techniques lack evaluation in real industrial settings. Scalability is their main limit.'
    },
    {
        setup: 'A client executive says outsourcing always beats doing the work in-house.',
        question: 'What does the outcome of outsourcing depend on?',
        a: 'Vendor size',
        b: 'Office location',
        c: 'Situational fit',
        e: 'Team headcount',
        mmr: 200,
        tags: ['Build or Buy', 'Outsourcing Outcomes'],
        explanation: 'Studies of semiconductor firms and of outsourcing across firms found that neither outsourcing nor in-house work performs better by itself. The outcome depends on how well the choice fits the transaction and the firm. Neither study is about software alone.'
    },
    {
        setup: 'A product owner asks why the team spends two days on a spike before it estimates.',
        question: 'What does a spike reveal in a user story?',
        a: 'Final price',
        b: 'Team morale',
        c: 'Hidden unknowns',
        e: 'Code style',
        mmr: 200,
        tags: ['Proofs of Concept & Prototypes', 'Spikes'],
        explanation: 'Practitioners reported that a spike manages risk through an investigation that reveals the uncertainty in a user story. The evidence comes from one research group.'
    },
    {
        setup: 'A troubled software project keeps going, and the team will not stop it.',
        question: 'Who most often reduces commitment to such projects?',
        a: 'Project team',
        b: 'Lead developer',
        c: 'Outside parties',
        e: 'Project manager',
        mmr: 200,
        tags: ['Overruns & Failure Rates', 'De-escalation'],
        explanation: 'Commitment to a troubled software project is most often reduced by people outside the team, such as senior managers, auditors or consultants. External scrutiny and a change of leadership also help.'
    },
    {
        setup: 'Your client signs a third contract with your firm. A teammate says trust means less contingency planning now.',
        question: 'How does contingency planning change in repeat contracts?',
        a: 'It decreases',
        b: 'It stays level',
        c: 'It increases',
        e: 'It fluctuates',
        mmr: 200,
        tags: ['Contracts & Bidding', 'Repeat Contracts'],
        explanation: 'In 386 IT services contracts, firms that contracted repeatedly with the same provider put more contingency planning into later contracts, not less. Contingency planning and task description behaved as complements.'
    },
    {
        setup: 'A public agency asks you to bid fixed scope with one big final delivery.',
        question: 'Which contract term went with higher public-sector success?',
        a: 'Fixed scope',
        b: 'Single delivery',
        c: 'Flexible scope',
        e: 'Higher penalties',
        mmr: 200,
        tags: ['Scope Change & Prioritization', 'Flexible Scope'],
        explanation: 'A study of 35 Norwegian public-sector projects found that flexible scope and frequent delivery raised the success rate of contracted software projects.'
    },
    {
        setup: 'A hospital ERP package clashes with a new government reporting rule.',
        question: 'How are externally imposed misfits mostly resolved?',
        a: 'Process change',
        b: 'Manual workaround',
        c: 'Package customization',
        e: 'Vendor switch',
        mmr: 200,
        tags: ['Build or Buy', 'Imposed Misfits'],
        explanation: 'Studies of three hospitals and over 400 misalignments found that misfits imposed from outside, such as regulation, are mostly resolved by customizing the package. Misfits from chosen practices are mostly resolved by changing the organization.'
    },
    {
        setup: 'Researchers observed 46 meetings of a distributed agile project that used prototypes.',
        question: 'What did the prototypes help those groups do?',
        a: 'Skip meetings',
        b: 'Cut budgets',
        c: 'Bridge gaps',
        e: 'Avoid users',
        mmr: 200,
        tags: ['Proofs of Concept & Prototypes', 'Shared Understanding'],
        explanation: 'Prototypes acted as boundary objects that bridged knowledge gaps between groups. The evidence comes from one distributed agile project, one product case and five startups.'
    },
    {
        setup: 'You set the first budget and schedule goals for a client project.',
        question: 'Which goals limit escalation in the experiment?',
        a: 'Vague easy goals',
        b: 'No set goals',
        c: 'Hard specific goals',
        e: 'Flexible soft goals',
        mmr: 200,
        tags: ['Overruns & Failure Rates', 'Goal Setting'],
        explanation: 'A laboratory experiment with 349 IT professionals found that very difficult and very specific initial goals limit escalation. Goal commitment also changed escalation directly.'
    },
    {
        setup: 'A teammate says reverse auctions always damage supplier relationships. Your client still plans one.',
        question: 'Which auction design choice went with better relationships?',
        a: 'No design helps',
        b: 'Fewer bidders',
        c: 'More bidders',
        e: 'Open price display',
        mmr: 200,
        tags: ['Contracts & Bidding', 'Auction Design'],
        explanation: 'In industrial procurement studies, more bidders, higher stakes, less price visibility and procedural fairness went with a better buyer-supplier relationship. The relational effect of an auction depends on its design. The studies did not cover software services.'
    },
    {
        setup: 'Your client adopts agile requirements practices to cure its overscoping.',
        question: 'What did overscoping do under agile practices?',
        a: 'Vanished',
        b: 'Doubled',
        c: 'Persisted',
        e: 'Reversed',
        mmr: 200,
        tags: ['Scope Change & Prioritization', 'Agile Overscoping'],
        explanation: 'At one case company, overscoping still occurred under agile practices. Continuous prioritization, gradual detailing and close cooperation made the overload more manageable and less wasteful, as perceived by staff.'
    },
    {
        setup: 'A teammate wants to depend on a new Maven library. You check how long such libraries usually last.',
        question: 'About how many Maven libraries die in their creation year?',
        a: 'One in 1,000',
        b: 'One in 100',
        c: 'One in four',
        e: 'Nine in ten',
        mmr: 200,
        tags: ['Build or Buy', 'Library Survival'],
        explanation: 'A study of Maven found that about one in four libraries did not survive beyond their creation year. Abandonment is common across ecosystems, even for widely used packages.'
    },
    {
        setup: 'Some practitioners in large organizations avoid prototyping on their projects.',
        question: 'What reasons did those prototyping avoiders cite?',
        a: 'Speed and flexibility',
        b: 'Early user feedback',
        c: 'Control and robustness',
        e: 'Communication and buy-in',
        mmr: 200,
        tags: ['Proofs of Concept & Prototypes', 'Evolutionary Prototyping'],
        explanation: 'Practitioners who avoid prototyping cite control and the robustness and maintainability of the result. Evolutionary prototyping projects were harder to control. All the studies predate agile methods.'
    },
    {
        setup: 'A project manager is very confident in their own project management skill.',
        question: 'How do such managers judge a troubled project\'s risk?',
        a: 'Overestimate it',
        b: 'Gauge it exactly',
        c: 'Underestimate it',
        e: 'Double-check it',
        mmr: 200,
        tags: ['Overruns & Failure Rates', 'Manager Confidence'],
        explanation: 'Experiments found that managers more confident in their own ability underestimate the risk of a troubled project and commit more to it. The effect was stronger with unfamiliar technology.'
    },
    {
        setup: 'A client adds detailed change provisions to your service level agreement.',
        question: 'How can SLA change provisions affect client trust?',
        a: 'Raise it',
        b: 'Guarantee it',
        c: 'Dampen it',
        e: 'Replace it',
        mmr: 200,
        tags: ['Contracts & Bidding', 'Service Levels'],
        explanation: 'Well-structured service level agreements raise trust and commitment, but the change provisions of an SLA can dampen them. The dampening concerns the change characteristics only. The surveys were mainly of South Korean IT executives.'
    },
    {
        setup: 'A consultant proposes an optimization model to plan your client\'s releases.',
        question: 'How often are such models validated in full industry use?',
        a: 'Routinely',
        b: 'Always',
        c: 'Seldom',
        e: 'Usually',
        mmr: 200,
        tags: ['Scope Change & Prioritization', 'Release Planning'],
        explanation: 'A review of 24 strategic release planning models found that optimization-based models are seldom validated in full-scale industry use. Release planning in practice behaves like a wicked problem.'
    },
    {
        setup: 'You compare two candidate libraries for a client. One has ten times the downloads of the other.',
        question: 'What does the download gap say about code quality?',
        a: 'Popular one better',
        b: 'Popular one worse',
        c: 'Very little',
        e: 'Tenfold better',
        mmr: 200,
        tags: ['Build or Buy', 'Usage vs Quality'],
        explanation: 'A study of 2,406 Maven components across 55,191 projects found no link between how widely a library is used and its defect density. Judge the code, not the download count.'
    },
    {
        setup: 'Your pilot succeeded at one client site. Nobody owns it for the wider rollout.',
        question: 'What kind of scaling barrier is missing ownership?',
        a: 'Technological',
        b: 'Contractual',
        c: 'Organizational',
        e: 'Jurisdictional',
        mmr: 200,
        tags: ['Proofs of Concept & Prototypes', 'Pilot Scaling'],
        explanation: 'Pilots that fail to scale fail mainly for organizational reasons such as unclear ownership, missing governance and poor integration. The studies cover manufacturing, pharmaceutical and construction firms.'
    },
    {
        setup: 'A client compresses the schedule a little. A cost model says compression needs more total hours.',
        question: 'What do most studies find for mild pressure?',
        a: 'Lower efficiency',
        b: 'Equal efficiency',
        c: 'Higher efficiency',
        e: 'Zero output',
        mmr: 200,
        tags: ['Overruns & Failure Rates', 'Schedule Compression'],
        explanation: 'Most empirical studies find that small to moderate time pressure raises efficiency, although most cost models assume the opposite. The evidence covers well-structured tasks.'
    },
    {
        setup: 'A client says their new commercial CRM, a customer records system, will drop into place without changes.',
        question: 'How often do commercial products fit without adaptation?',
        a: 'Always',
        b: 'Usually',
        c: 'Seldom',
        e: 'Never',
        mmr: 200,
        tags: ['Build or Buy', 'Product Fit'],
        explanation: 'Studies found that commercial products seldom fit without adaptation, and integration effort for off-the-shelf components is commonly underestimated. Seldom is not never.'
    },
    {
        setup: 'A manager says deadline debt always comes from developers who did not notice their shortcuts.',
        question: 'How was much deadline debt taken on?',
        a: 'By accident',
        b: 'By vendors',
        c: 'On purpose',
        e: 'By auditors',
        mmr: 200,
        tags: ['Proofs of Concept & Prototypes', 'Debt Causes'],
        explanation: 'Time pressure is the most cited cause of technical debt, and much of that debt is taken on intentionally to meet a deadline. The evidence includes 653 practitioners and a review of 38 agile studies.'
    },
    {
        setup: 'A post-mortem of 70 failed projects counted failure factors per project.',
        question: 'How many factors did each failed project show?',
        a: 'Exactly one',
        b: 'One or two',
        c: '5 to 47',
        e: 'Over 500',
        mmr: 200,
        tags: ['Overruns & Failure Rates', 'Failure Factors'],
        explanation: 'In 70 failed projects, each showed 5 to 47 failure factors. Failure usually has many interconnected causes, not one.'
    },
    {
        setup: 'Three competitors of your client moved to the same software as a service suite last year.',
        question: 'How does peer adoption affect software as a service uptake?',
        a: 'Lowers it',
        b: 'No effect',
        c: 'Raises it',
        e: 'Halts it',
        mmr: 200,
        tags: ['Build or Buy', 'Peer Influence'],
        explanation: 'Large studies of small and medium firms and of German firms found that organizations adopt software as a service partly because peers and competitors adopt it. Peer adoption raises uptake beyond technical merit.'
    },
    {
        setup: 'Randomized trials compared the strategic pivots of trained and untrained entrepreneurs.',
        question: 'How many pivots did hypothesis-trained entrepreneurs make?',
        a: 'None at all',
        b: 'Very many',
        c: 'Some pivots',
        e: 'Exactly one',
        mmr: 200,
        tags: ['Proofs of Concept & Prototypes', 'Hypothesis Testing'],
        explanation: 'Entrepreneurs trained to state ideas as hypotheses and test them made a few strategic pivots instead of none or many. They also dropped more ideas.'
    },
    {
        setup: 'A contract-based project you joined was cancelled in its second year.',
        question: 'Where did such cancellations often begin?',
        a: 'During testing',
        b: 'After launch',
        c: 'During tendering',
        e: 'In maintenance',
        mmr: 200,
        tags: ['Overruns & Failure Rates', 'Tendering'],
        explanation: 'Post-mortems of five cancelled contract projects found the cause in a mistake before the start, in tendering or negotiation, in four cases. All four were delivered to an external customer.'
    },
    {
        setup: 'Your client is a startup with a small, unstable customer base and a product that is not modular.',
        question: 'What happens to A/B testing gains there?',
        a: 'They double',
        b: 'They hold',
        c: 'They weaken',
        e: 'They triple',
        mmr: 200,
        tags: ['Proofs of Concept & Prototypes', 'A/B Testing'],
        explanation: 'A/B testing improves startup performance on average. The gain weakens or reverses when the customer base is small or unstable, the product is not modular, or customers differ widely.'
    },
    {
        setup: 'A state oversight board audits the status of your client\'s IT project.',
        question: 'What can external auditing create with the team?',
        a: 'Instant trust',
        b: 'Faster delivery',
        c: 'Distrust cycle',
        e: 'Lower costs',
        mmr: 200,
        tags: ['Overruns & Failure Rates', 'External Audits'],
        explanation: 'A grounded theory study of nine state IT projects found that external status auditing can create a self-reinforcing cycle of distrust between team and auditors. It covers one state\'s agencies.'
    },
    {
        setup: 'A client\'s data scientist says machine learning deployment problems only appear at the final release step.',
        question: 'Where in the workflow did ML deployment problems appear?',
        a: 'Only training',
        b: 'Only release',
        c: 'Throughout workflow',
        e: 'Only data',
        mmr: 200,
        tags: ['Proofs of Concept & Prototypes', 'ML Deployment'],
        explanation: 'A survey of published deployment case reports found that machine learning projects meet deployment problems at every stage of the workflow. The evidence rests mainly on that one survey.'
    },
];
exports.default = midQuestions;
