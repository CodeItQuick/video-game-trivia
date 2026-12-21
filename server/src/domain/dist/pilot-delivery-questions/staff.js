"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const staffQuestions = [
    {
        setup: 'You look for a proven process model and a measure of information loss for software handovers.',
        question: 'What does the research base offer?',
        a: 'Several models',
        b: 'Industry standard',
        c: 'Neither exists',
        e: 'Both validated',
        mmr: 400,
        tags: ['Handover & Knowledge Transfer', 'Evidence Base'],
        explanation: 'A thesis over 61 companies and a 2026 systematic review of 48 studies, a preprint, both found ' +
            'software handover under-researched. No current process model and no measurement of information loss ' +
            'exist. A team that wants either must build its own and say so.'
    },
    {
        setup: 'In an IT outsourcing transition, you split effort between planning, knowledge transfer and the retained customer team.',
        question: 'Which matters most to transition performance?',
        a: 'Detailed planning',
        b: 'Retained organization',
        c: 'Knowledge transfer',
        e: 'Contract terms',
        mmr: 400,
        tags: ['Handover & Knowledge Transfer', 'Knowledge Transfer'],
        explanation: 'A global offshore engagement with 25 interviews found knowledge transfer the hardest part of the ' +
            'transition. With transition governance, it mattered more to transition performance than planning or the ' +
            'retained organization. A four-year case and a 2020 review chapter agree.'
    },
    {
        setup: 'A service design team hands its work to the engineers who will build it. You must pick what to transfer.',
        question: 'Which artefacts carry the most knowledge across that handover?',
        a: 'Meeting minutes',
        b: 'Style guides',
        c: 'Service vision',
        e: 'Org charts',
        mmr: 400,
        tags: ['Handover & Knowledge Transfer', 'Artefacts'],
        explanation: 'A 2022 systematic review of 41 studies on service design handover found that the service vision, ' +
            'the product backlog and the concept or prototype carried the most knowledge from design to ' +
            'implementation. Minutes and guides record activity, but they do not carry the intent.'
    },
    {
        setup: 'You assign experts to every starter task for the new customer engineers. More of their contributions succeed.',
        question: 'What did that study find about newcomer retention?',
        a: 'It rose',
        b: 'Stayed flat',
        c: 'It fell',
        e: 'Not tracked',
        mmr: 400,
        tags: ['Handover & Knowledge Transfer', 'Expert Involvement'],
        explanation: 'A 2023 study of 48,402 starter issues in 964 repositories found that expert involvement went with ' +
            'more successful contributions but lower newcomer retention. The data is correlational, so it does not ' +
            'show why. Help that makes the first task succeed does not by itself keep the newcomer.'
    },
    {
        setup: 'Your team plans a machine learning deployment and wants to staff the single hardest stage heavily.',
        question: 'Where do practitioners report the deployment problems?',
        a: 'Data collection only',
        b: 'Model training only',
        c: 'Throughout deployment',
        e: 'Monitoring only',
        mmr: 400,
        tags: ['Path to Production', 'Deployment Stages'],
        explanation: 'A survey of published deployment cases, a meta-summary of 50 papers covering over 4,758 ' +
            'practitioners and an MLOps review all found problems at every stage of moving machine learning into ' +
            'production. There is no single bottleneck to staff against.'
    },
    {
        setup: 'A board member says 95 percent of enterprise generative AI pilots fail. You review the field evidence.',
        question: 'What do studies of enterprise projects find?',
        a: 'Nearly all fail',
        b: 'Most reach production',
        c: 'Most stay pilots',
        e: 'Half reach production',
        mmr: 400,
        tags: ['Path to Production', 'Pilot Scale-up'],
        explanation: 'A 2025 study of 31 enterprise generative AI projects and a 2026 synthesis, a preprint, found that ' +
            'most projects stayed at the proof-of-concept stage. The 95 percent figure traces to one industry report ' +
            'that measured profit and loss impact, not failure. Neither source sampled projects systematically.'
    },
    {
        setup: 'You want a software engineering practice adopted across a customer company. You can offer research results or a local pilot.',
        question: 'What do industry practitioners prefer before company-wide rollout?',
        a: 'Published studies',
        b: 'Vendor demos',
        c: 'Company-specific pilots',
        e: 'Analyst reports',
        mmr: 400,
        tags: ['Pilots & Success Criteria', 'Pilot Design'],
        explanation: 'A 2023 mixed-methods survey on technology transfer in software engineering found that industry ' +
            'practitioners wanted company-specific pilot projects before a company-wide roll-out. They wanted those ' +
            'more than academic empirical evaluation.'
    },
    {
        setup: 'A proof of concept settled your architecture choice. Months later, nobody can find why that option won.',
        question: 'What does the literature on proofs of concept describe?',
        a: 'Detailed processes',
        b: 'Standard templates',
        c: 'Mostly outcomes',
        e: 'Decision records',
        mmr: 400,
        tags: ['Path to Production', 'Decision Records'],
        explanation: 'A 2026 systematic review of academic and grey literature, a preprint, found that writing on ' +
            'proofs of concept describes their outcomes but rarely their process. A proof of concept can drive an ' +
            'architectural decision without leaving a durable record. Write down what it tested and what it decided.'
    },
    {
        setup: 'A consultant says a poor handoff between project phases causes most later scope drift.',
        question: 'How well established is that causal link?',
        a: 'Firmly proven',
        b: 'Widely replicated',
        c: 'Weakly established',
        e: 'Disproven',
        mmr: 400,
        tags: ['Handover & Knowledge Transfer', 'Evidence Base'],
        explanation: 'A 2026 systematic review of 48 studies, a preprint, found the causal link between handoff quality ' +
            'and later scope drift weakly established. That is a statement about the literature. It does not show ' +
            'that handoffs do not matter, only that the claim outruns its evidence.'
    },
    {
        setup: 'Two practitioners argue about a pilot. One wants a real production use case from day one, the other no time pressure.',
        question: 'What does survey evidence say about this disagreement?',
        a: 'Production wins',
        b: 'Patience wins',
        c: 'Both views common',
        e: 'Neither view held',
        mmr: 400,
        tags: ['Pilots & Success Criteria', 'Technology Transfer'],
        explanation: 'Qualitative answers in a 2023 technology transfer survey showed that practitioners do not agree ' +
            'on what a pilot must be. Some wanted a relevant production use case from the start, and others wanted ' +
            'productive use without time pressure. Agree on which kind of pilot it is before it starts.'
    },
    {
        setup: 'A client cites the CHAOS report to argue that most projects fail. You check independent surveys.',
        question: 'What do independent surveys report against CHAOS figures?',
        a: 'Higher failure',
        b: 'Identical rates',
        c: 'Lower failure',
        e: 'Missing data',
        mmr: 400,
        tags: ['Pilots & Success Criteria', 'Failure Statistics'],
        explanation: 'Reviews found that the CHAOS figures came from an undisclosed method that sampled toward failure stories. A replicated survey of IT departments in 2005 and 2007 reported lower failure and overrun figures.'
    },
    {
        setup: 'One firm\'s dip after go-live ended within months. Four other firms waited about 18 months for ERP benefits.',
        question: 'What does the delay to ERP benefit depend on?',
        a: 'Vendor and license',
        b: 'Budget and contract',
        c: 'Firm and measure',
        e: 'Server and network',
        mmr: 400,
        tags: ['Go-Live & Adoption', 'Benefits Realization'],
        explanation: 'Four ERP companies took 18.5 months on average to realize benefits, while the dip at one US manufacturer ended within several months. Korean firms failed to gain benefit at all. The length of the delay varies by firm and by measure.'
    },
    {
        setup: 'A client wants to measure how much information your handover loses.',
        question: 'What measurement of handover information loss exists?',
        a: 'A validated index',
        b: 'Industry benchmarks',
        c: 'None yet',
        e: 'An ISO metric',
        mmr: 400,
        tags: ['Handover & Knowledge Transfer', 'Research Gaps'],
        explanation: 'A thesis over 61 companies and a 2026 review of 48 studies found no measurement of information loss in software handover. The review is a preprint, so the gap may narrow.'
    },
    {
        setup: 'Professionals changed a real system with and without UML documentation. Researchers counted the correct changes.',
        question: 'How many more changes were correct with UML?',
        a: 'About 5 percent',
        b: 'No difference',
        c: 'About 54 percent',
        e: 'About 200 percent',
        mmr: 400,
        tags: ['Handover Documentation', 'Design Diagrams'],
        explanation: 'A study of 20 professionals on a real system found 54 percent more correct changes with UML documentation. Time showed no significant change. Experiments at two locations agree that correctness, not speed, improves.'
    },
    {
        setup: 'Your customer CFO wants a figure for ML maintenance cost versus ordinary software. You cite the Google paper and a review.',
        question: 'How large a cost do those sources measure?',
        a: 'About double',
        b: 'Ten times',
        c: 'Unknown size',
        e: 'Half again',
        mmr: 400,
        tags: ['Path to Production', 'Maintenance Cost'],
        explanation: 'The 2015 Google paper and a 2022 review of 56 papers name risks such as data dependencies, entanglement and hidden feedback loops. They describe ongoing maintenance costs, but neither measures the cost. Do not quote a multiplier from them.'
    },
    {
        setup: 'The troubled project is nearly done, and the board feels pulled to finish it. You want to reduce that pull.',
        question: 'What reduced escalation in the completion experiments?',
        a: 'Bigger budget',
        b: 'Later deadline',
        c: 'Available alternative',
        e: 'Team praise',
        mmr: 400,
        tags: ['Pilots & Success Criteria', 'Escalation'],
        explanation: 'Experiments with business students found that willingness to continue rises as a project nears completion. An available alternative course of action reduced the escalation. The evidence is from role-play and laboratory settings.'
    },
    {
        setup: 'You weigh the cost of user participation. The client counts on it mainly for output gains.',
        question: 'How does the productivity effect of participation compare?',
        a: 'Larger than attitudes',
        b: 'Equal to attitudes',
        c: 'Smaller than attitudes',
        e: 'Negative overall',
        mmr: 400,
        tags: ['Go-Live & Adoption', 'User Participation'],
        explanation: 'Meta-analyses of 25 and 82 studies found that participation had a small to moderate positive effect on system success. The effect was stronger on attitudes and satisfaction than on productivity. One review counted 52 positive, 12 negative and 23 uncertain studies.'
    },
    {
        setup: 'The client switches from another vendor to you. The outgoing vendor resents the loss.',
        question: 'What moderates the threat of vendor opportunism?',
        a: 'Contract length',
        b: 'Project budget',
        c: 'Vendor relationship',
        e: 'Team size',
        mmr: 400,
        tags: ['Handover & Knowledge Transfer', 'Vendor Switch'],
        explanation: 'A study of three vendor switches found that the relationship between the outgoing and incoming vendors moderated the threat of opportunism. Relationship factors also appear among the factors for knowledge transfer success.'
    },
    {
        setup: 'A customer cites a mapping where most documentation papers study quality and few study cost. He says practitioners ignore cost.',
        question: 'What does that documentation mapping actually describe?',
        a: 'Practitioner habits',
        b: 'Industry budgets',
        c: 'Published literature',
        e: 'Team surveys',
        mmr: 400,
        tags: ['Handover Documentation', 'Documentation Cost'],
        explanation: 'A mapping of 69 papers found that 50 addressed quality, 37 benefit and 12 cost. It describes what researchers studied, not what practitioners do. It cannot show that practitioners ignore cost.'
    },
    {
        setup: 'You estimate ongoing effort for a model repository the customer will own. You use the repository-mining figure.',
        question: 'What share of model management work was maintenance?',
        a: 'About 10 percent',
        b: 'About 25 percent',
        c: 'About 58 percent',
        e: 'About 90 percent',
        mmr: 400,
        tags: ['Path to Production', 'Maintenance Work'],
        explanation: 'A study of 227 open-source ML repositories found that 57.9 percent of identified model management activities were maintenance, led by refactoring and documentation. It is one study of open-source repositories, so a customer codebase can differ.'
    },
    {
        setup: 'Growth-minded project managers escalate more after bad feedback. The client project uses a technology new to the team.',
        question: 'How does the unfamiliar technology change the effect?',
        a: 'Removes it',
        b: 'Reverses it',
        c: 'Strengthens it',
        e: 'Halves it',
        mmr: 400,
        tags: ['Pilots & Success Criteria', 'Escalation'],
        explanation: 'Three experiments with 351 IT project managers found that a growth belief about management ability raised commitment after negative feedback. The effect was stronger with an unfamiliar technology.'
    },
    {
        setup: 'You design success measures for the customer\'s ERP. The client wants one score taken at go-live.',
        question: 'Why is a single go-live score weak?',
        a: 'Too costly',
        b: 'Too complex',
        c: 'Too early',
        e: 'Too subjective',
        mmr: 400,
        tags: ['Go-Live & Adoption', 'Measuring Success'],
        explanation: 'A study of ERP adopters found that success depended on when it was measured, and early success related only loosely to later success. A single score at go-live misses the later phases where benefit appears or fails to appear.'
    },
    {
        setup: 'Experts guide every good first issue in your client\'s repository. Contribution success went up.',
        question: 'What happened to retention alongside expert involvement?',
        a: 'It rose',
        b: 'Unchanged',
        c: 'It fell',
        e: 'It doubled',
        mmr: 400,
        tags: ['Handover & Knowledge Transfer', 'Expert Involvement'],
        explanation: 'Across 48,402 good first issues in 964 repositories, expert involvement correlated positively with success and negatively with retention. The data is correlational, so it does not prove that experts drive newcomers away.'
    },
    {
        setup: 'In a large requirements survey, respondents named quality requirements as important. Some still documented none of them.',
        question: 'What share left important quality requirements undocumented?',
        a: 'Under 1 percent',
        b: 'About 5 percent',
        c: 'Over 22 percent',
        e: 'Over 90 percent',
        mmr: 400,
        tags: ['Handover Documentation', 'Quality Requirements'],
        explanation: 'In 398 responses to the NaPiRE survey, more than 22 percent did not document maintainability, reliability, usability or performance requirements that they called important. It is a sizeable minority. Check these at handover.'
    },
    {
        setup: 'An ad model gets click feedback days late. The customer wants alerts tied only to measured accuracy.',
        question: 'What is the cost of label-only alerting here?',
        a: 'No cost',
        b: 'False alarms',
        c: 'Late detection',
        e: 'Higher accuracy',
        mmr: 400,
        tags: ['Path to Production', 'Delayed Labels'],
        explanation: 'Ground-truth labels in production often arrive late or never. Studies of deep learning streams and Google ad models with delayed feedback found that monitoring that waits for measured accuracy detects a drop late.'
    },
    {
        setup: 'A sampled set of 120 health IT evaluation papers spanned 1982 to 2005.',
        question: 'What share of those papers were not randomized trials?',
        a: 'About 10 percent',
        b: 'About 30 percent',
        c: 'About 70 percent',
        e: 'About 95 percent',
        mmr: 400,
        tags: ['Pilots & Success Criteria', 'Evaluation Design'],
        explanation: 'In 120 randomly sampled evaluation papers, about 70 percent were not randomized trials. Many used an uncontrolled before-and-after comparison, and that limits the causal claims they support.'
    },
    {
        setup: 'A KPI chart after go-live shows a dip, then a climb past the old level. You cite the learning curve evidence.',
        question: 'Which question does the curve evidence leave open?',
        a: 'Direction of change',
        b: 'Existence of dip',
        c: 'Time to benefit',
        e: 'Final level',
        mmr: 400,
        tags: ['Go-Live & Adoption', 'Performance Curve'],
        explanation: 'A natural experiment at one manufacturer and KPI data from four ERP companies support the shape: a dip, then a climb past the old level. This evidence grades the shape of the curve, not how long it takes.'
    },
    {
        setup: 'A client claims that a poor handoff caused the scope drift on their project.',
        question: 'How strong is the evidence linking handoffs to drift?',
        a: 'Firmly causal',
        b: 'Disproven',
        c: 'Weakly established',
        e: 'Never studied',
        mmr: 400,
        tags: ['Handover & Knowledge Transfer', 'Scope Drift'],
        explanation: 'A 2026 review of 48 studies found the causal link between handoff quality and later scope drift weakly established. The review is a preprint, and it describes the literature, not the absence of an effect.'
    },
    {
        setup: 'You record only the rationale items that a task needs at least half of the time.',
        question: 'How much does that cut rationale documentation?',
        a: 'About 5 percent',
        b: 'About a tenth',
        c: 'About half',
        e: 'Nearly all',
        mmr: 400,
        tags: ['Handover Documentation', 'Design Rationale'],
        explanation: 'Controlled experiments with 75 master students found that this rule cut the rationale documentation to about half. Item value depends on category and task. The participants were students, so the figure is indicative.'
    },
    {
        setup: 'A deployed triage model looks worse each quarter. Clinicians act on its alerts, which prevents the predicted events.',
        question: 'Why is naive surveillance of this model misleading?',
        a: 'Server drift',
        b: 'Small screens',
        c: 'Changed outcomes',
        e: 'Vendor bias',
        mmr: 400,
        tags: ['Path to Production', 'Feedback Loops'],
        explanation: 'A model that works can change the data it is judged on. Alerts that prompt intervention turn high-risk cases into low-risk outcomes, and naive surveillance reads this as decay. The 2015 Google paper calls these hidden feedback loops.'
    },
    {
        setup: 'A review covered 236 US health IT studies from 2010 to 2013.',
        question: 'What share reported no context beyond basics?',
        a: 'About 10 percent',
        b: 'About 25 percent',
        c: 'About 60 percent',
        e: 'About 95 percent',
        mmr: 400,
        tags: ['Pilots & Success Criteria', 'Evaluation Design'],
        explanation: 'A review of 236 US health IT studies found that 61 percent reported no context beyond basic information. That gap makes it impossible to tell why some implementations succeed and others do not.'
    },
    {
        setup: 'Your customer\'s emergency department went live on a new EHR. A year later, throughput is still below baseline.',
        question: 'How does this compare with the EHR productivity evidence?',
        a: 'The usual case',
        b: 'Impossible result',
        c: 'Known exception',
        e: 'Universal pattern',
        mmr: 400,
        tags: ['Go-Live & Adoption', 'EHR Productivity'],
        explanation: 'Most studies found that physician productivity returned close to its earlier level within about 6 to 12 months. One emergency department did not recover to baseline. The case is rare but documented.'
    },
    {
        setup: 'Two studies measured how often abandoned open-source projects gained a new core developer. The rates differed.',
        question: 'What explains the gap between their recovery rates?',
        a: 'Coding language',
        b: 'License type',
        c: 'Sample popularity',
        e: 'Study year',
        mmr: 400,
        tags: ['Handover & Knowledge Transfer', 'Core Developer Loss'],
        explanation: 'One study of over 36,000 projects found 27 percent recovered, and one of 1,932 popular projects found 41 percent. The recovery share depends on how popular the sample is. Most projects still did not recover.'
    },
    {
        setup: 'In a task experiment, one group read documentation enriched with code examples. The other group read plain documentation.',
        question: 'How did examples change the number of completed tasks?',
        a: 'No change',
        b: 'Down 10 percent',
        c: 'Up 24 percent',
        e: 'Up 90 percent',
        mmr: 400,
        tags: ['Handover Documentation', 'Code Examples'],
        explanation: 'A 2019 task experiment found that documentation enriched with examples raised completed tasks by about 24 percent. Surveys of developers also call examples a primary resource for learning an API. It is a strong gain, not a multiple.'
    },
    {
        setup: 'You plan the handover between your data scientists and the customer engineers. You must pick where to add review meetings.',
        question: 'Which three points carry most collaboration problems?',
        a: 'Hiring, budget, travel',
        b: 'Design, marketing, sales',
        c: 'Requirements, data, integration',
        e: 'Hardware, licensing, offices',
        mmr: 400,
        tags: ['Path to Production', 'Role Collaboration'],
        explanation: 'Interviews with 45 practitioners in 28 organizations found collaboration problems between data scientists and software engineers at requirements, data and integration. The problems centered on communication, documentation, engineering and process.'
    },
    {
        setup: 'Your offshore engagement kept a warm client relationship. The delivered system missed its business outcome.',
        question: 'How do success studies grade such a project?',
        a: 'Clear success',
        b: 'Clear failure',
        c: 'Mixed verdict',
        e: 'Ungradable',
        mmr: 400,
        tags: ['Pilots & Success Criteria', 'Defining Success'],
        explanation: 'Dyadic offshore IS cases and a multi-domain framework found that one project can be a success on one dimension and a failure on another at the same time. A good relationship can sit beside a failed outcome.'
    },
    {
        setup: 'A hospital survey links low EHR usability to intent to leave. The client wants to cite it as the cause.',
        question: 'What limits a causal reading of this survey?',
        a: 'Small sample',
        b: 'Wrong country',
        c: 'Cross-sectional design',
        e: 'Old data',
        mmr: 400,
        tags: ['Go-Live & Adoption', 'Usability and Burnout'],
        explanation: 'Studies after EHR go-lives found that low perceived usability went with burnout, insomnia and intention to leave. The evidence is cross-sectional and comes only from healthcare, so it shows association, not cause.'
    },
    {
        setup: 'A replication of a Chromium turnover study looked at the rare worst knowledge losses.',
        question: 'How large were rare losses versus the average?',
        a: 'Equally large',
        b: 'Slightly larger',
        c: 'Several times larger',
        e: 'Half as large',
        mmr: 400,
        tags: ['Handover & Knowledge Transfer', 'Knowledge Loss'],
        explanation: 'A replication over Chromium and seven other open-source projects found rare losses several times larger than the average. The original study of Chromium and one Avaya project found losses more than three times the average.'
    },
    {
        setup: 'Experiments show that novices gain little from design diagrams. The customer maintainers are all senior professionals.',
        question: 'Who took part in most design diagram experiments?',
        a: 'Senior architects',
        b: 'Industry maintainers',
        c: 'University students',
        e: 'Product managers',
        mmr: 400,
        tags: ['Handover Documentation', 'Design Diagrams'],
        explanation: 'Families of experiments with up to 112 participants found that experienced readers gain from diagrams and novices gain little. Most participants were students. Apply the experience split to professionals with care.'
    },
    {
        setup: 'Your customer wants to hire only ML researchers to maintain their ML product. You check its code composition.',
        question: 'Which evidence base supports the mostly-traditional-code finding?',
        a: 'Controlled trials',
        b: 'Practitioner interviews',
        c: 'Open-source systems',
        e: 'Vendor surveys',
        mmr: 400,
        tags: ['Path to Production', 'System Composition'],
        explanation: 'A study of 2,928 open-source ML-enabled systems found that they consist mainly of traditional source code, not model code. It is one study of open-source systems, so the share in a closed customer codebase is not measured.'
    },
    {
        setup: 'You compare your pilot protocol with 248 anesthesiology pilot trials from 2018 to 2022.',
        question: 'What share of those trials pre-specified stop-or-go criteria?',
        a: 'About half',
        b: 'About a third',
        c: 'About a tenth',
        e: 'About three quarters',
        mmr: 400,
        tags: ['Pilots & Success Criteria', 'Stop-Go Criteria'],
        explanation: 'Only 27 of 248 anesthesiology pilot trials pre-specified stop-or-go criteria, about one in ten. An earlier review found about one in five. Both come from health research, and transfer to technology pilots is untested.'
    },
    {
        setup: 'A skeptical client wants proof that hands-on workshops beat self-paced study. You check the full evidence.',
        question: 'How consistent is the advantage of hands-on software training?',
        a: 'Fully uniform',
        b: 'Mostly negative',
        c: 'Mostly positive',
        e: 'Rarely present',
        mmr: 400,
        tags: ['Go-Live & Adoption', 'Training Format'],
        explanation: 'A field experiment with 160 novices and a longitudinal study found that demonstration with practice beat lecture and self-paced study. A 2009 study found a tie with instruction, and a 1995 study found no effect on performance.'
    },
    {
        setup: 'Your manager cites knowledge management research to justify a codified-only handover.',
        question: 'What does that research conclude about codified knowledge?',
        a: 'Sufficient alone',
        b: 'Actively harmful',
        c: 'Insufficient alone',
        e: 'Entirely irrelevant',
        mmr: 400,
        tags: ['Handover & Knowledge Transfer', 'Codification'],
        explanation: 'Reviews of 29 industry studies and of 32 agile team studies found that a focus on codified knowledge alone was not enough. They describe knowledge management practice, not measured handover outcomes.'
    },
    {
        setup: 'A meta-analysis found that design models help developers understand code. Your handover code is heavily commented.',
        question: 'What limits applying that model finding to your code?',
        a: 'Old languages',
        b: 'Small samples',
        c: 'Uncommented code',
        e: 'Paid participants',
        mmr: 400,
        tags: ['Handover Documentation', 'Design Models'],
        explanation: 'The meta-analysis covered 12 experiments with 333 observations, and the code in them had no comments. Design-level models helped and analysis-level models added time. Commented code was not part of the test.'
    },
    {
        setup: 'A customer wants a fully automated MLOps platform in month one. Their current practice is ad hoc scripts.',
        question: 'What do maturity studies say companies pass through?',
        a: 'Sudden leaps',
        b: 'Unordered steps',
        c: 'Ordered stages',
        e: 'Random order',
        mmr: 400,
        tags: ['Path to Production', 'MLOps Maturity'],
        explanation: 'Multi-case studies of seven and of fourteen companies and a review of 30 papers found that companies move through maturity stages that start with ad hoc work. A 2024 survey found limited MLOps adoption, so most companies are early.'
    },
    {
        setup: 'Your pilot missed one stop-or-go threshold. The sponsor still wants to continue, for reasons beyond the data.',
        question: 'What role do criteria play in real continue decisions?',
        a: 'Binding rules',
        b: 'No role',
        c: 'Loose guidelines',
        e: 'Budget caps',
        mmr: 400,
        tags: ['Pilots & Success Criteria', 'Stop-Go Criteria'],
        explanation: 'Interviews with 35 health pilot trial teams found that teams treat stop-or-go criteria as guidelines, not rules. Other factors and personal interest also enter the decision to continue.'
    },
];
exports.default = staffQuestions;
