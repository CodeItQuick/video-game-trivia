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
    {
        setup: 'Your customer\'s training gains vanished within a year. Turnover in the team ran at 30 percent.',
        question: 'What can cancel the gains of ERP training?',
        a: 'Shorter courses',
        b: 'Better manuals',
        c: 'Staff turnover',
        e: 'Frequent use',
        mmr: 400,
        tags: ['Go-Live & Adoption', 'Knowledge Decay'],
        explanation: 'Post-implementation studies in three large organizations found that ERP knowledge degraded without systematic ongoing training. Staff turnover could cancel the gains of training. Procedural skills also decay when they are not used.'
    },
    {
        setup: 'Your customer must staff both a large legacy product and a small new service.',
        question: 'Where will newcomer ramp-up take longer?',
        a: 'The new service',
        b: 'Equal in both',
        c: 'The legacy product',
        e: 'Neither noticeably',
        mmr: 400,
        tags: ['Handover & Knowledge Transfer', 'Ramp-Up'],
        explanation: 'Microsoft and telecom studies found that ramp-up took weeks to months and was longer in larger and legacy projects. Distributed legacy projects added distance from the original knowledge sources.'
    },
    {
        setup: 'Customers who visit your API tutorial pages adopt the API more often. A manager wants to force tutorial visits.',
        question: 'What does the page-view evidence fail to show?',
        a: 'Any correlation',
        b: 'Visit counts',
        c: 'Causal effect',
        e: 'Page order',
        mmr: 400,
        tags: ['Handover Documentation', 'Documentation Usage'],
        explanation: 'Logs of more than 100,000 users of four cloud services showed that page visits correlate with past experience and later adoption. The study is correlational. Forcing visits assumes a causal link that it does not show.'
    },
    {
        setup: 'You are choosing which customer ML team to coach on engineering practice. One team has four people and one has forty.',
        question: 'Which team likely adopts more practices already?',
        a: 'The smaller one',
        b: 'Both equally',
        c: 'The larger one',
        e: 'Neither team',
        mmr: 400,
        tags: ['Path to Production', 'Practice Adoption'],
        explanation: 'A survey of 313 practitioners, extended in 2023, found that larger ML teams adopt more practices. Traditional software engineering practices were adopted less than ML-specific ones.'
    },
    {
        setup: 'A survey of 1,386 projects correlated efficiency with overall project success.',
        question: 'What correlation coefficient did that survey find?',
        a: 'Around 0.1',
        b: 'Around 0.3',
        c: 'Around 0.6',
        e: 'Around 0.95',
        mmr: 400,
        tags: ['Pilots & Success Criteria', 'Project Efficiency'],
        explanation: 'The 2014 survey found that time, cost and scope efficiency correlates with overall project success at about r = 0.6. That is a moderate link, so efficiency is neither the whole of success nor negligible.'
    },
    {
        setup: 'Your report rests on a technology acceptance model survey. The client reads it as proof that people use the system.',
        question: 'What does such a survey usually fail to measure?',
        a: 'Stated intention',
        b: 'User beliefs',
        c: 'Actual use',
        e: 'User attitudes',
        mmr: 400,
        tags: ['Go-Live & Adoption', 'Acceptance Surveys'],
        explanation: 'A review of 79 studies and a meta-analysis of 95 found that acceptance beliefs predicted intention better than actual use. Most studies measured only intention or self-reported use.'
    },
    {
        setup: 'A manager hires only former interns because they ramp up faster at first.',
        question: 'What happens to the intern advantage over time?',
        a: 'It grows',
        b: 'It holds',
        c: 'It shrinks',
        e: 'It reverses',
        mmr: 400,
        tags: ['Handover & Knowledge Transfer', 'Ramp-Up'],
        explanation: 'Version control data from Microsoft found that former interns and hires near the core team ramped up faster at first. The advantage shrank over the ramp-up journey. It is one large study by one group.'
    },
    {
        setup: 'One study found structured architecture documents no better than narrative essays for newcomers.',
        question: 'Who answered questions in that architecture format study?',
        a: 'Senior architects',
        b: 'Industry newcomers',
        c: 'Upper-year students',
        e: 'Open-source maintainers',
        mmr: 400,
        tags: ['Handover Documentation', 'Architecture Documents'],
        explanation: 'The randomized study used 65 upper-year students at two universities, one system and two formats. Prior exposure to the source code mattered most. Treat the result as a caution, not a law.'
    },
    {
        setup: 'Your post-mortem lists only model faults for a failed AI project. A sponsor asks if the analysis is complete.',
        question: 'Which other cause do expert interviews often name?',
        a: 'Weak algorithm',
        b: 'Old framework',
        c: 'Scarce resources',
        e: 'Slow GPU clusters',
        mmr: 400,
        tags: ['Path to Production', 'Failure Causes'],
        explanation: 'Expert interviews and RAND interviews traced AI failure to organizational causes as well as technical ones: unrealistic expectations, use case problems, organizational constraints and missing key resources. A post-mortem with only model faults is incomplete.'
    },
    {
        setup: 'You want evidence that pilot effects shrink at scale. The client asks whether it was measured on IT systems.',
        question: 'What did the scale-up studies actually measure?',
        a: 'IT systems',
        b: 'Retail pricing',
        c: 'Behavioral programs',
        e: 'Factory lines',
        mmr: 400,
        tags: ['Pilots & Success Criteria', 'Scale-Up Effects'],
        explanation: 'The finding that pilot effects exceed scaled effects comes from behavioral, education and health interventions, such as nudge units, tutoring and obesity programs. It was not measured on IT systems, so transfer is an inference.'
    },
    {
        setup: 'Continuance findings come mostly from personal and e-learning systems. You plan retention for a corporate system.',
        question: 'How does the satisfaction effect compare for corporate systems?',
        a: 'Much larger',
        b: 'Same size',
        c: 'Smaller effect',
        e: 'Reversed sign',
        mmr: 400,
        tags: ['Go-Live & Adoption', 'Continued Use'],
        explanation: 'Meta-analyses found that satisfaction from confirmed expectations drives continued use, with a correlation of about 0.55 in one model of 214 studies. A meta-analysis of 72 studies found smaller effects for corporate systems than for personal and e-learning systems.'
    },
    {
        setup: 'A client must cut either the mentor program or the formal training budget. A manager calls training the key driver.',
        question: 'Which cut harms onboarding less, per the research?',
        a: 'Mentor program',
        b: 'Neither',
        c: 'Course budget',
        e: 'Both equally',
        mmr: 400,
        tags: ['Handover & Knowledge Transfer', 'Onboarding Support'],
        explanation: 'A survey of 102 software professionals found that support such as a mentor predicted onboarding success and that training was less important. Microsoft new hires also named a mentor as a factor that shortens ramp-up.'
    },
    {
        setup: 'A review of open-source newcomer studies sorted the barriers into five categories.',
        question: 'In how many of 20 studies did social barriers appear?',
        a: '2 of 20',
        b: '5 of 20',
        c: '15 of 20',
        e: '20 of 20',
        mmr: 400,
        tags: ['Handover Documentation', 'Newcomer Barriers'],
        explanation: 'A 2014 systematic review of 20 empirical studies found socialization barriers in 15 of them. Documentation was one of five categories and was reported less often. Social barriers dominate the reports.'
    },
    {
        setup: 'In life sciences AI use cases, you compare successes by data source and model type. A director expects strong links.',
        question: 'How strongly did model type relate to success?',
        a: 'Very strongly',
        b: 'Moderately',
        c: 'Unrelated',
        e: 'Inversely',
        mmr: 400,
        tags: ['Path to Production', 'Business Value'],
        explanation: 'A 2026 study of life sciences AI use cases found no association between data sources or model types and success. Surveys of 319 corporations linked business value to data and platform maturity, top management support and organizational maturity.'
    },
    {
        setup: 'Planning the scale-up, the client lists what will change from the pilot.',
        question: 'Which change predicts the biggest effect loss?',
        a: 'New branding',
        b: 'New office',
        c: 'Less support',
        e: 'New domain name',
        mmr: 400,
        tags: ['Pilots & Success Criteria', 'Scale-Up Effects'],
        explanation: 'Pilot and trial pairs in behavioral health lost more effect when the scaled version changed who delivered it, the implementation support, or the duration. Transfer to vendor-run pilots is plausible but untested.'
    },
    {
        setup: 'The new ordering system beats the old one, yet buyers keep the old routine.',
        question: 'What is lowering acceptance of the better system?',
        a: 'Skill gaps',
        b: 'Missing features',
        c: 'Habitual inertia',
        e: 'Low pay',
        mmr: 400,
        tags: ['Go-Live & Adoption', 'Habit and Inertia'],
        explanation: 'A survey on new system acceptance and a case at a petrochemical firm found that habitual use of the old system created inertia. That inertia lowered acceptance of the new system, even when the new one was better.'
    },
    {
        setup: 'Absorptive capacity is a receiver\'s prior knowledge and IT skill. One consulting study found client traits did not matter.',
        question: 'Where does the absorptive capacity evidence mainly hold?',
        a: 'All consulting',
        b: 'Retail sales',
        c: 'IS outsourcing',
        e: 'Manufacturing lines',
        mmr: 400,
        tags: ['Handover & Knowledge Transfer', 'Absorptive Capacity'],
        explanation: 'Studies in Korea, Singapore, Taiwan and China found absorptive capacity drove knowledge transfer in IS outsourcing and ERP projects. A study of 80 management consulting assignments outside IS found client traits not significant.'
    },
    {
        setup: 'Professional developers rated documentation smells, such as bloat, in Java API documentation.',
        question: 'What share said such smells hurt their productivity?',
        a: 'About 10 percent',
        b: 'About 40 percent',
        c: 'About 95 percent',
        e: 'About 60 percent',
        mmr: 400,
        tags: ['Handover Documentation', 'Presentation'],
        explanation: 'Twenty-one professional developers rated five smells in 1,000 Java API documentation units. 95.2 percent said the smells hurt their productivity. The sample is small but the agreement is near total.'
    },
    {
        setup: 'A deep tech prototype passed lab validation. The funder expects smooth progress up the readiness scale to an operational system.',
        question: 'Where does research technology often stall?',
        a: 'Levels 1-2',
        b: 'Levels 8-9',
        c: 'Levels 4-7',
        e: 'Levels 2-3',
        mmr: 400,
        tags: ['Path to Production', 'Readiness Gap'],
        explanation: 'Interviews in a deep tech ecosystem, a thesis, and aerospace practice found that technology often stalls between a validated prototype and operational use, around readiness levels 4 to 7. The causes there are cumulative and institutional, not only technical.'
    },
    {
        setup: 'A 30-user pilot gave a 12 percent gain with a wide interval. The client wants it as the planning number.',
        question: 'Why is that pilot estimate unsafe to plan on?',
        a: 'Wrong users',
        b: 'Old data',
        c: 'Too imprecise',
        e: 'Wrong metric',
        mmr: 400,
        tags: ['Pilots & Success Criteria', 'Pilot Purpose'],
        explanation: 'A methods paper and simulations found that a small pilot tests feasibility and does not give an effect size precise enough to plan the full study on. The evidence is from clinical and experimental research.'
    },
    {
        setup: 'Your system works as specified, but nurses resist it. The roll-out changed who enters orders and when.',
        question: 'What best explains resistance to a working system?',
        a: 'Personality traits',
        b: 'Software defects',
        c: 'Work changes',
        e: 'Age gaps',
        mmr: 400,
        tags: ['Go-Live & Adoption', 'User Resistance'],
        explanation: 'An HR system study and a classic case analysis found that users resisted the changes a system made to their routines and context. The interaction of system and organizational context explained resistance better than people or system alone.'
    },
    {
        setup: 'During an enterprise system rollout, the client asks how consultant trust reaches project outcomes.',
        question: 'What carries consultant trust into project outcomes?',
        a: 'Contract terms',
        b: 'Status reports',
        c: 'Knowledge transfer',
        e: 'Steering meetings',
        mmr: 400,
        tags: ['Handover & Knowledge Transfer', 'Consultant Trust'],
        explanation: 'Enterprise system studies found that trust improved knowledge transfer, and knowledge transfer carried that trust into project outcomes. The evidence covers ERP and enterprise system projects.'
    },
    {
        setup: 'Newcomers to the customer project ask how to pick a first task. Your CONTRIBUTING file skips that.',
        question: 'What share of open-source guides gave no task guidance?',
        a: 'Under 10 percent',
        b: 'About 30 percent',
        c: 'Over 75 percent',
        e: 'About half',
        mmr: 400,
        tags: ['Handover Documentation', 'Contribution Guides'],
        explanation: 'A study of CONTRIBUTING files in 500 open-source projects found that more than 75 percent gave no guidance on choosing a task or setting up a workspace. Those are the barriers newcomers meet. The evidence is from open source.'
    },
    {
        setup: 'You bring the customer a research-backed method with strong empirical evidence. Adoption still stalls.',
        question: 'What role does empirical evidence play in adoption?',
        a: 'Sole driver',
        b: 'No role',
        c: 'Necessary precondition',
        e: 'Main barrier',
        mmr: 400,
        tags: ['Path to Production', 'Research Transfer'],
        explanation: 'A 2018 review of 70 papers found that maturity and empirical evidence are preconditions for moving software engineering research into industry. Social and organizational factors are the main barriers.'
    },
    {
        setup: 'Before go-live, you ask the client CIO what result they would find minimally acceptable.',
        question: 'Why does that answer shape the success verdict?',
        a: 'Sets billing',
        b: 'Ends warranty',
        c: 'Anchors expectations',
        e: 'Fixes scope',
        mmr: 400,
        tags: ['Pilots & Success Criteria', 'Client Expectations'],
        explanation: 'A survey of CIOs and a study of clients and vendors found that client success judgments depend on how the outcome compares with expectations. That includes what is minimally acceptable or intolerable. The evidence is from IT outsourcing.'
    },
    {
        setup: 'A whole department shares one workaround of the new system. Its benefits clearly exceed its risks.',
        question: 'How did case research classify such workarounds?',
        a: 'Pure deviance',
        b: 'Security breach',
        c: 'Process improvement',
        e: 'Training failure',
        mmr: 400,
        tags: ['Go-Live & Adoption', 'Workarounds'],
        explanation: 'A four-year case in a French multinational and a multiple case study found that workarounds were often developed collectively. When benefits beat situational risks, they counted as process improvement and a source of learning.'
    },
    {
        setup: 'Your manager sees pair programming raise knowledge transfer and asks about its cost.',
        question: 'Where does the extra pairing effort mostly fall?',
        a: 'Complex late tasks',
        b: 'Release weeks',
        c: 'Simple early tasks',
        e: 'Code reviews',
        mmr: 400,
        tags: ['Handover & Knowledge Transfer', 'Pair Programming'],
        explanation: 'Experiments and a thesis with two industrial cases found that pairing raised knowledge transfer at an extra cost in effort. The thesis found that extra effort mostly on simple tasks and at the start of a project.'
    },
    {
        setup: 'The customer will invite outside contributors. Your README explains usage but nothing else.',
        question: 'How many sampled READMEs gave contribution information?',
        a: 'About 90 percent',
        b: 'About 50 percent',
        c: 'About 28 percent',
        e: 'About 2 percent',
        mmr: 400,
        tags: ['Handover Documentation', 'README Content'],
        explanation: 'In 393 random GitHub READMEs, 109 gave contribution information and fewer than a quarter gave the project status. Most focused on what the project is and how to use it. Debian READMEs showed the same focus on usage.'
    },
    {
        setup: 'A hospital board wants to deploy a published model. You check the follow-up of 109 randomly sampled clinical models.',
        question: 'What share of the 109 were externally validated?',
        a: 'About 80 percent',
        b: 'About 50 percent',
        c: 'About 17 percent',
        e: 'About 2 percent',
        mmr: 400,
        tags: ['Path to Production', 'External Validation'],
        explanation: 'The follow-up found that 17 percent of 109 models were externally validated and one had an impact assessment. A review of implemented models found 27 percent externally validated, so even models in use often lack validation.'
    },
    {
        setup: 'A client blames its missing post-project reviews on a lack of good methods. You check the research.',
        question: 'What do studies name as the main review barrier?',
        a: 'Missing methods',
        b: 'Tool costs',
        c: 'Organizational politics',
        e: 'Data volume',
        mmr: 400,
        tags: ['Pilots & Success Criteria', 'Post-Project Review'],
        explanation: 'Case studies and a Delphi study found that post-project reviews are skipped mainly for organizational reasons, such as politics, learning barriers and no executive direction. A lack of methods is not the main cause.'
    },
    {
        setup: 'Feature usage jumped in the first month after go-live, then flattened. The client wants a new feature push.',
        question: 'What pattern do post-adoption studies predict here?',
        a: 'Steady growth',
        b: 'Full adoption',
        c: 'Stable subset',
        e: 'Total collapse',
        mmr: 400,
        tags: ['Go-Live & Adoption', 'Feature Use'],
        explanation: 'Reviews and panel studies found that most users apply a narrow band of features. Feature use grows fast at first and then settles on a stable subset. A flat curve after month one is the usual pattern.'
    },
    {
        setup: 'A lead picks the engineer with ten years of pairing experience to transfer knowledge.',
        question: 'How does transfer skill relate to development skill?',
        a: 'The same',
        b: 'A subset',
        c: 'Separate skills',
        e: 'Opposite',
        mmr: 400,
        tags: ['Handover & Knowledge Transfer', 'Pairing Skill'],
        explanation: 'Recorded industrial pairing sessions showed that knowledge transfer skill was separate from general development skill. Years of pairing experience were neither necessary nor sufficient. The work is from one group.'
    },
    {
        setup: 'Customer maintainers get a data model, a requirements specification and architecture models. You can polish one more.',
        question: 'How do maintainers rank architectural models for understanding?',
        a: 'Most important',
        b: 'Above code',
        c: 'Ranked low',
        e: 'Top three',
        mmr: 400,
        tags: ['Handover Documentation', 'Document Priorities'],
        explanation: 'A survey of maintainers ranked the data model and requirements specification, beside the code, as most important. Architectural models and prototypes ranked low. The result comes from one group, reported in 2005 and 2006.'
    },
    {
        setup: 'You audit 56 clinical prediction models that reached use. The hospital assumes most were updated since launch.',
        question: 'What share of the 56 implemented models were updated?',
        a: 'About 80 percent',
        b: 'About 50 percent',
        c: 'About 13 percent',
        e: 'About 1 percent',
        mmr: 400,
        tags: ['Path to Production', 'Model Updating'],
        explanation: 'A 2025 systematic review found that 13 percent of 56 implemented models were updated. An author survey found that only 4 of 17 models in clinical use were externally validated.'
    },
    {
        setup: 'Your real-work pilot surfaced many organizational problems. The client asks for a clear action list from it.',
        question: 'What do pilot studies warn about such lessons?',
        a: 'Always precise',
        b: 'Fully generalizable',
        c: 'Often muddled',
        e: 'Never useful',
        mmr: 400,
        tags: ['Pilots & Success Criteria', 'Pilot Learning'],
        explanation: 'A Danish research group found that real-work pilots find organizational problems that lab tests miss. What the pilot teaches is often muddled and hard to act on. The evidence comes from one group.'
    },
    {
        setup: 'The client doubts that wider feature use matters, since self-reports are biased. You check the CRM evidence.',
        question: 'What did multi-source CRM data show for extended use?',
        a: 'No effect',
        b: 'Lower output',
        c: 'Better performance',
        e: 'Only satisfaction',
        mmr: 400,
        tags: ['Go-Live & Adoption', 'Feature Use'],
        explanation: 'A longitudinal, multi-source study of CRM use at a telecommunications provider found that extended use of more features improved objective task performance. Two panel studies agree. The evidence does not rest on self-report alone.'
    },
    {
        setup: 'Your vendor\'s offshore engineers get authentic maintenance tasks during the transition.',
        question: 'What cognitive load works best for those tasks?',
        a: 'Minimal',
        b: 'Maximal',
        c: 'Moderate',
        e: 'Variable',
        mmr: 400,
        tags: ['Handover & Knowledge Transfer', 'Learning Tasks'],
        explanation: 'Offshoring transition studies found that authentic maintenance tasks worked best at a moderate cognitive load. The load depended on the onsite coordinator, task complexity and task specification.'
    },
    {
        setup: 'A teammate cites research that out-of-date documents stay useful. You want to know how current that evidence is.',
        question: 'When was the stale documentation evidence gathered?',
        a: 'Last year',
        b: 'Since 2020',
        c: 'Early 2000s',
        e: 'Mid 2010s',
        mmr: 400,
        tags: ['Handover Documentation', 'Staleness'],
        explanation: 'The finding rests on three studies by one group in 2003 and a survey of 48 professionals in 2002. Out-of-date documentation remained useful in many circumstances. The evidence is more than twenty years old.'
    },
    {
        setup: 'Your customer asks how deployed LLM agents are judged in production. Their vendor promises automatic evaluation.',
        question: 'What evaluation do most deployed agents rely on?',
        a: 'Public benchmarks',
        b: 'Self-grading',
        c: 'Human evaluation',
        e: 'No evaluation',
        mmr: 400,
        tags: ['Path to Production', 'LLM Agents'],
        explanation: 'A 2026 study of 20 cases and deployed systems in 26 domains found that most agents rely on human evaluation and run at most ten steps before a person steps in. Reliability was the top challenge. This is one study.'
    },
    {
        setup: 'Sixteen cardiac surgery departments adopted the same new technology. Some succeeded and some struggled.',
        question: 'What separated the departments that adopted it well?',
        a: 'Bigger budgets',
        b: 'Senior surgeons',
        c: 'Shared reflection',
        e: 'Vendor presence',
        mmr: 400,
        tags: ['Pilots & Success Criteria', 'Team Learning'],
        explanation: 'The successful departments treated early trials as safe practice and reflected together afterwards. The departments that did not do this struggled. The study covers 16 hospital departments in 2001.'
    },
    {
        setup: 'Your rollout budget covers social support. A meta-analysis of 108 samples guides your plan.',
        question: 'How strongly does social support relate to implementation success?',
        a: 'Not at all',
        b: 'Negatively',
        c: 'Moderately positive',
        e: 'Overwhelmingly',
        mmr: 400,
        tags: ['Go-Live & Adoption', 'Social Support'],
        explanation: 'A meta-analytic model of 108 samples and 23,005 people found that organizational social support related moderately to implementation success. Informational support related most strongly. The evidence covers workplace technologies in general.'
    },
    {
        setup: 'Practitioners rank up-to-dateness among the top document qualities. The customer concludes that outdated pages must go.',
        question: 'What did those practitioners say about outdated documents?',
        a: 'Always harmful',
        b: 'Legally risky',
        c: 'Still workable',
        e: 'Easily fixed',
        mmr: 400,
        tags: ['Handover Documentation', 'Document Quality'],
        explanation: 'The same survey of 48 professionals ranked up-to-dateness as important and said outdated documents still work. Both views hold at once. Importance of currency does not make stale documents worthless.'
    },
    {
        setup: 'A client says the LLM demo went perfectly, so production will match. Benchmarks rate the model highly too.',
        question: 'What do public benchmarks miss about deployed LLMs?',
        a: 'Task accuracy',
        b: 'Reasoning skill',
        c: 'Model drift',
        e: 'Math skill',
        mmr: 400,
        tags: ['Path to Production', 'LLM Evaluation'],
        explanation: 'Practitioner videos and an industry synthesis found that public benchmarks do not tell a team how its LLM application will perform. A 2025 taxonomy, a preprint, found benchmarks silent on stability and drift. Teams build evaluations for their own use case.'
    },
    {
        setup: 'A meta-analysis of 113 studies tested whether intention predicts actual system use.',
        question: 'What did that meta-analysis of intention find?',
        a: 'Perfect prediction',
        b: 'Null result',
        c: 'Mixed results',
        e: 'Reverse link',
        mmr: 400,
        tags: ['Pilots & Success Criteria', 'Usage Measures'],
        explanation: 'The meta-analysis of 113 studies found mixed results. A review of acceptance constructs and a study with logged e-learning use agree that stated intention is not a good stand-in for actual use.'
    },
    {
        setup: 'A rollout used over a thousand external support staff with little system knowledge. Adoption struggled.',
        question: 'Which support profile mediates adoption best?',
        a: 'Large external pool',
        b: 'System knowledge only',
        c: 'Workflow and system',
        e: 'Workflow knowledge only',
        mmr: 400,
        tags: ['Go-Live & Adoption', 'Support Staff'],
        explanation: 'A large EHR implementation found that support staff who knew both the local workflow and the new technology mediated adoption best. A case with over 1,000 external support staff of limited system knowledge found them a main challenge. The evidence is from healthcare.'
    },
    {
        setup: 'A mapping of 63 studies examined continuous software development. Your customer pipeline ships hourly and keeps few documents.',
        question: 'How does continuous development tend to view documentation?',
        a: 'Core asset',
        b: 'Release gate',
        c: 'Pure waste',
        e: 'Legal record',
        mmr: 400,
        tags: ['Handover Documentation', 'Continuous Delivery'],
        explanation: 'A 2021 mapping of 63 studies found that continuous development treats documentation as waste and lets it drift. Its practices do not solve knowledge loss during maintenance. Agile practitioners still report too little documentation.'
    },
    {
        setup: 'Two candidate models tie on offline accuracy. One reuses the training feature code for serving, and one rewrites it.',
        question: 'Which candidate risks lower online accuracy?',
        a: 'The reused one',
        b: 'Both about equally',
        c: 'The rewritten one',
        e: 'Neither of them',
        mmr: 400,
        tags: ['Path to Production', 'Training-Serving Skew'],
        explanation: 'A preregistered experiment, a preprint, found that separate feature code for training and serving left offline accuracy unchanged while online accuracy fell. Equal offline scores do not show equal production performance.'
    },
    {
        setup: 'Your client board will decide on a troubled pilot. The sunk cost evidence comes mostly from students and managers.',
        question: 'What limits applying the sunk cost findings here?',
        a: 'Narrow geography',
        b: 'Old technology',
        c: 'Experimental settings',
        e: 'Tiny effects',
        mmr: 400,
        tags: ['Pilots & Success Criteria', 'Escalation'],
        explanation: 'The sunk cost finding comes from laboratory and role-play experiments, mostly with students and managers, in four countries. A real board with real money is outside those settings, so the effect size there is unmeasured.'
    },
    {
        setup: 'You can place several early adopters in one physician group before go-live. A peer asks if it matters.',
        question: 'What did adding early adopters raise?',
        a: 'Resistance',
        b: 'Training costs',
        c: 'Implementation odds',
        e: 'Nothing measurable',
        mmr: 400,
        tags: ['Go-Live & Adoption', 'Peer Influence'],
        explanation: 'A study of physicians found that adding early adopters raised the probability of implementation. Studies of employees and nurses found that use depended on the person\'s network and on shared beliefs that the system was useful.'
    },
    {
        setup: 'A client says face-to-face talk replaces documentation in small agile teams.',
        question: 'What documentation level did 74 agile studies find essential?',
        a: 'None',
        b: 'Exhaustive',
        c: 'Minimal',
        e: 'Regulated only',
        mmr: 400,
        tags: ['Handover Documentation', 'Agile Documentation'],
        explanation: 'A 2023 review of 74 studies found a minimal level of documentation essential. A survey of 79 practitioners in 13 countries reported too little documentation. Conversation does not remove the need.'
    },
    {
        setup: 'One customer kept benefits reviews with named owners after go-live. Another stopped at launch.',
        question: 'What type of evidence links benefits review to realization?',
        a: 'Randomized trials',
        b: 'Lab experiments',
        c: 'Correlational surveys',
        e: 'Single anecdote',
        mmr: 400,
        tags: ['Go-Live & Adoption', 'Benefits Management'],
        explanation: 'Surveys in Benelux, the UK and Norway, a study of 454 projects and a systematic review found that organizations that kept managing benefits realized more benefits. The evidence is correlational, so it shows association, not proof of cause.'
    },
    {
        setup: 'Troubleshooting guides cut mitigation effort at Microsoft. The customer wants the same result in a five-person startup.',
        question: 'How far does the troubleshooting guide evidence reach?',
        a: 'All software companies',
        b: 'Small startups only',
        c: 'One large company',
        e: 'Open-source projects',
        mmr: 400,
        tags: ['Handover Documentation', 'Troubleshooting Guides'],
        explanation: 'The evidence maps more than 4,000 guides to incidents at Microsoft with feedback from over 400 on-call engineers. It covers one large company. A small team can expect a direction, not the same effect.'
    },
    {
        setup: 'Executives never ask for post-implementation reviews. Project staff move straight to new work.',
        question: 'Which barriers hold these reviews back?',
        a: 'Excess budget',
        b: 'Too many procedures',
        c: 'Direction and time',
        e: 'Strong sponsorship',
        mmr: 400,
        tags: ['Go-Live & Adoption', 'Project Reviews'],
        explanation: 'A Delphi study, case firms and R&D manager interviews found that post-implementation reviews were held back by time pressure, missing procedures, fear of blame, politics and weak executive direction. Both facts here match two of those barriers.'
    },
    {
        setup: 'Most open-source projects keep one informal architecture view. Your customer is a regulated bank.',
        question: 'Which population does that architecture view finding cover?',
        a: 'Regulated banks only',
        b: 'All software teams',
        c: 'Open source only',
        e: 'Enterprise teams only',
        mmr: 400,
        tags: ['Handover Documentation', 'Architecture Views'],
        explanation: 'The study mined 15,000 architectural views from open-source repositories and analyzed 373 in depth. It covers open source only. A regulated bank can have different documentation duties.'
    },
];
exports.default = staffQuestions;
