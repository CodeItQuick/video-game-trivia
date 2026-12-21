"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const seniorQuestions = [
    {
        setup: 'Before the pilot starts, you can write down success criteria with the customer and measure them later.',
        question: 'What is linked with doing this formally?',
        a: 'More paperwork only',
        b: 'Unchanged outcomes',
        c: 'Better outcomes',
        e: 'Slower delivery',
        mmr: 300,
        tags: ['Pilots & Success Criteria', 'Pilot Evaluation'],
        explanation: 'A study of 36 Australian companies found that firms which defined success criteria formally and ' +
            'then measured them had better IT project outcomes and used resources better. One later implementation ' +
            'agreed. The link is correlational, so it does not prove that the criteria caused the gains.'
    },
    {
        setup: 'Your project finished on time, on budget and in scope. A teammate calls it a clear success.',
        question: 'What do time, cost and scope fail to capture?',
        a: 'Server costs',
        b: 'Vendor margins',
        c: 'Client usage',
        e: 'Code style',
        mmr: 300,
        tags: ['Pilots & Success Criteria', 'Project Success'],
        explanation: 'A 2021 systematic review and a 2024 survey of experienced project managers agree that IT project ' +
            'success has no agreed definition. Time, cost and scope alone miss outcomes after the project, such as ' +
            'whether the client uses what was delivered. With objective post-project criteria, the 2024 survey found ' +
            'high success rates, not the failure rates that people often quote.'
    },
    {
        setup: 'You can transfer a system by a manual, a training course, or having the new team watch your team work.',
        question: 'Which mechanism gave the best transition performance?',
        a: 'Written manual',
        b: 'Formal training',
        c: 'Direct observation',
        e: 'Equal results',
        mmr: 300,
        tags: ['Handover & Knowledge Transfer', 'Transfer Mechanisms'],
        explanation: 'Laboratory experiments in one 2010 dissertation compared three transfer mechanisms. Observation ' +
            'gave better transition performance than training, and training better than a manual. How codified the ' +
            'knowledge was and how complex the task was changed the size of the gaps. A manual was the weakest of the three.'
    },
    {
        setup: 'Your handover plan relies on documents for technical knowledge. No one from your team will move to the customer support team.',
        question: 'What does research on ERP handovers predict?',
        a: 'Smooth transition',
        b: 'Faster independence',
        c: 'Continued dependence',
        e: 'Fewer incidents',
        mmr: 300,
        tags: ['Handover & Knowledge Transfer', 'Formal and Informal'],
        explanation: 'Three ERP cases found that documents were the main carrier of technical knowledge, but without ' +
            'people who moved between teams the support team stayed dependent on the project team. A 2021 model treats ' +
            'documents and personal contact as working together. Knowledge transfer needs both formal and informal mechanisms.'
    },
    {
        setup: 'You plan a long transition of a system to an offshore customer team. Your plan uses one checklist throughout.',
        question: 'How do the risks behave across its phases?',
        a: 'Constant risks',
        b: 'Shrinking risks',
        c: 'Shifting risks',
        e: 'Growing risks',
        mmr: 300,
        tags: ['Handover & Knowledge Transfer', 'Transition Phases'],
        explanation: 'A four-year transition from Europe to India moved through four phases, and a utility case moved ' +
            'through three. In both, the knowledge at risk and the decisions needed changed from phase to phase. One ' +
            'checklist for the whole transition misses risks that only appear later.'
    },
    {
        setup: 'The customer replaces the previous vendor with your team. The outgoing vendor must train your engineers.',
        question: 'What threatens this transition most, according to vendor-switch studies?',
        a: 'Tool differences',
        b: 'Time zones',
        c: 'Vendor opportunism',
        e: 'Contract length',
        mmr: 300,
        tags: ['Handover & Knowledge Transfer', 'Vendor Switching'],
        explanation: 'A study of three projects with 22 interviews found that opportunism by the outgoing vendor ' +
            'threatened the transition when engineers onboarded their own replacement. The relationship between the ' +
            'two vendors moderated that threat. Relationship factors also appear among the factors for knowledge ' +
            'transfer success in outsourcing.'
    },
    {
        setup: 'Your team ships daily with continuous delivery. A teammate says that the code and the tests are all the documentation needed.',
        question: 'What does research find about knowledge loss here?',
        a: 'Practices prevent it',
        b: 'Tests capture it',
        c: 'It persists',
        e: 'It disappears',
        mmr: 300,
        tags: ['Handover Documentation', 'Documentation'],
        explanation: 'A 2021 mapping of 63 studies found that continuous software development treats documentation as ' +
            'waste and lets it drift from the software. Its practices did not solve knowledge loss during maintenance. ' +
            'Agile practitioners in another survey reported too little documentation in their projects.'
    },
    {
        setup: 'Practitioners rank the qualities of documentation. Up-to-dateness comes near the top of their list.',
        question: 'What do the same practitioners say about outdated documents?',
        a: 'Deletion candidates',
        b: 'Never consult them',
        c: 'Still useful',
        e: 'Actively harmful',
        mmr: 300,
        tags: ['Handover Documentation', 'Staleness'],
        explanation: 'In a survey of 48 professionals, practitioners ranked up-to-dateness among the most important ' +
            'qualities of documentation. The same people said that documents which were not fully current still ' +
            'worked. An industrial case also found that accuracy and current information had the most impact on ' +
            'usefulness. Both statements hold at once.'
    },
    {
        setup: 'Your machine learning pilot works on a laptop. The customer now wants it running inside their existing systems.',
        question: 'Which problems do practitioners name for this deployment step?',
        a: 'Model accuracy only',
        b: 'Licensing fees',
        c: 'Infrastructure and integration',
        e: 'Team size',
        mmr: 300,
        tags: ['Path to Production', 'Legacy Integration'],
        explanation: 'A 2024 survey of 188 respondents in 25 countries named the architecture of production ' +
            'infrastructure and integration with legacy applications as problems of machine learning deployment. A ' +
            'survey of published deployment cases agrees. Model accuracy is not where these projects get stuck.'
    },
    {
        setup: 'A data scientist hands you a working notebook prototype. Your plan budgets two weeks to tidy the code for production.',
        question: 'Why does this plan likely underestimate the work?',
        a: 'Code style rules',
        b: 'Slow reviews',
        c: 'New infrastructure needed',
        e: 'Notebook licensing',
        mmr: 300,
        tags: ['Path to Production', 'Prototype to Production'],
        explanation: 'Interviews with 13 machine learning practitioners in 2026 found that moving a notebook to ' +
            'production repays a debt that the notebook format makes unavoidable. Much of the work is new ' +
            'infrastructure that replaces the oversight the notebook gave. A plan that budgets only for code cleanup ' +
            'underestimates the work. This is one qualitative study.'
    },
    {
        setup: 'A customer engineering head reads a strong academic study about your practice. She still hesitates to roll it out.',
        question: 'What would practitioners rank above the academic study?',
        a: 'Analyst reports',
        b: 'Vendor case studies',
        c: 'Own-company pilot',
        e: 'Conference talks',
        mmr: 300,
        tags: ['Pilots & Success Criteria', 'Technology Transfer'],
        explanation: 'A 2023 survey on technology transfer found that practitioners want company-specific pilot projects before a company-wide roll-out. They want this more than academic empirical evaluation. It is one mixed-methods survey.'
    },
    {
        setup: 'The customer\'s CFO expects ERP benefits within one quarter of go-live. You track the key figures for two years.',
        question: 'What average time to benefit did four ERP companies show?',
        a: '3 months',
        b: '6 months',
        c: '18 months',
        e: '5 years',
        mmr: 300,
        tags: ['Go-Live & Adoption', 'Benefits Realization'],
        explanation: 'Four companies with 24 months of KPI data took 18.5 months on average to realize ERP benefits, after a drop in the first months. At one US manufacturer the dip ended within months, so the delay varies by firm and by measure.'
    },
    {
        setup: 'Your handover plan for the customer engineers is a reading list of architecture documents.',
        question: 'What should replace most of that reading list?',
        a: 'More architecture documents',
        b: 'Recorded video lectures',
        c: 'Guided real tasks',
        e: 'Written knowledge quizzes',
        mmr: 300,
        tags: ['Handover & Knowledge Transfer', 'Guided Learning'],
        explanation: 'In five transfers at a Swiss bank, engineers acquired software knowledge through guided learning tasks on real work with expert direction. Experiments agree that people learn best by observation.'
    },
    {
        setup: 'The customer will staff maintenance with a mix of graduates and veterans. You add detailed design diagrams to the handover.',
        question: 'Who gains most from design diagrams in maintenance?',
        a: 'Novice maintainers',
        b: 'Team managers',
        c: 'Experienced maintainers',
        e: 'No one',
        mmr: 300,
        tags: ['Handover Documentation', 'Design Diagrams'],
        explanation: 'Families of controlled experiments found that experienced maintainers gain from design diagrams. Inexperienced readers gain little and can be slowed down or confused. Most participants were students.'
    },
    {
        setup: 'A customer asks for evidence that legacy integration is hard for ML. Recent papers on the topic are position papers.',
        question: 'What does the legacy integration claim mainly rest on?',
        a: 'Controlled trials',
        b: 'Position papers',
        c: 'Practitioner surveys',
        e: 'Vendor benchmarks',
        mmr: 300,
        tags: ['Path to Production', 'Legacy Integration'],
        explanation: 'Practitioners in a survey of 188 respondents and a 2022 case survey named infrastructure architecture and legacy integration as deployment problems. Papers on AI and legacy systems returned in 2025 were position papers without data, so the claim rests on the surveys.'
    },
    {
        setup: 'One stakeholder wants the pilot on a live production use case. Another wants a calm pilot with no deadline.',
        question: 'Which view do surveyed practitioners hold?',
        a: 'Live use only',
        b: 'Calm pilot only',
        c: 'Split views',
        e: 'Neither view',
        mmr: 300,
        tags: ['Pilots & Success Criteria', 'Pilot Design'],
        explanation: 'A 2023 technology transfer survey found that practitioners do not agree on what a pilot must be. Some want a relevant production use case from the start, and others want productive use without time pressure. The evidence is qualitative.'
    },
    {
        setup: 'The customer wants to fund only bug fixes after go-live. You argue for continuous improvement and support.',
        question: 'What do post-go-live improvement and support predict?',
        a: 'License costs',
        b: 'Vendor ratings',
        c: 'System performance',
        e: 'Audit results',
        mmr: 300,
        tags: ['Go-Live & Adoption', 'Ongoing Support'],
        explanation: 'Surveys of ERP systems in Korea and in Saudi SMEs found that continuous improvement and ongoing organizational support after go-live predicted the performance of an enterprise system. These were correlational models, so they show association, not proof of cause.'
    },
    {
        setup: 'You compare a manual, a training course and observing experts as ways to transfer a system.',
        question: 'What moderated the gap between these transfer mechanisms?',
        a: 'Team size',
        b: 'Office layout',
        c: 'Task complexity',
        e: 'Contract value',
        mmr: 300,
        tags: ['Handover & Knowledge Transfer', 'Transfer Mechanisms'],
        explanation: 'Experiments found observation beat training, and training beat a manual. Codification and task complexity moderated the effect. A field study of eight offshoring cases favored people-based strategies for complex software.'
    },
    {
        setup: 'You can leave the customer an analysis model of their business domain, or design models of the code.',
        question: 'Which model type helped developers understand source code?',
        a: 'Analysis models',
        b: 'Both equally',
        c: 'Design models',
        e: 'Neither type',
        mmr: 300,
        tags: ['Handover Documentation', 'Design Models'],
        explanation: 'A meta-analysis of 12 controlled experiments found that design-level models of the implementation help developers understand source code. Analysis-level models of the problem domain did not help and added time. The code in the experiments had no comments.'
    },
    {
        setup: 'A client cites a 95 percent failure rate for generative AI pilots to cancel your simple, controlled LLM agent.',
        question: 'Which projects does the stuck-at-pilot finding cover?',
        a: 'Industrial robotics projects',
        b: 'Open-source coding agents',
        c: 'Enterprise generative AI',
        e: 'Consumer chat apps',
        mmr: 300,
        tags: ['Path to Production', 'Pilot Scale-up'],
        explanation: 'Studies of enterprise generative AI projects found that most stay at the proof-of-concept stage. A 2026 study of 20 cases in 26 domains shows that simple, controllable LLM agents do reach production. The 95 percent figure is not the finding.'
    },
    {
        setup: 'Your robot pilot worked at one plant. The other client plants have different budgets and managers.',
        question: 'What usually stalls a technically sound pilot spreading?',
        a: 'Battery life',
        b: 'Sensor accuracy',
        c: 'Governance gaps',
        e: 'Software licenses',
        mmr: 300,
        tags: ['Pilots & Success Criteria', 'Scale-Up'],
        explanation: 'Interview studies of robot, extended reality, smart city and pharmaceutical pilots found that technically successful pilots often stall before wide use. The named causes were governance, stakeholder incentives and process change more than technology.'
    },
    {
        setup: 'Your ERP rollout is six months old. Users who kept learning after go-live report heavier use.',
        question: 'What kind of evidence links later learning to use?',
        a: 'Randomized trials',
        b: 'No evidence',
        c: 'Self-reported surveys',
        e: 'Conflicting trials',
        mmr: 300,
        tags: ['Go-Live & Adoption', 'User Learning'],
        explanation: 'Surveys of 812 and 659 ERP users found that learning after implementation raised use and impact on work. The data was self-reported and came from one research group. Treat it as a clear direction, not a measured effect size.'
    },
    {
        setup: 'Your project team rolls off. The support team gets complete documents but no shared staff.',
        question: 'What risk remains for the support team?',
        a: 'Too much freedom',
        b: 'Budget overruns',
        c: 'Long dependence',
        e: 'Duplicate tickets',
        mmr: 300,
        tags: ['Handover & Knowledge Transfer', 'Formal and Informal'],
        explanation: 'Three ERP cases found that documents carried technical knowledge, but without people who moved between teams the support team stayed dependent on the project team. A 2021 model agrees in early tests.'
    },
    {
        setup: 'Your docs site keeps page-view logs. The customer asks if visits hint at who will adopt the API.',
        question: 'How do page visits relate to later API adoption?',
        a: 'Unrelated',
        b: 'Inversely',
        c: 'Correlated',
        e: 'Causally proven',
        mmr: 300,
        tags: ['Handover Documentation', 'Documentation Usage'],
        explanation: 'Page-view logs of more than 100,000 users of four cloud services showed that the pages people visit correlate with their past experience and with later API adoption. The study is correlational. It does not show that a page causes adoption.'
    },
    {
        setup: 'Your team wants to learn from past proofs of concept before planning one. The literature you find is mostly success stories.',
        question: 'What do proof-of-concept reports mostly describe?',
        a: 'Their process',
        b: 'Their source code',
        c: 'Their outcomes',
        e: 'Their raw data',
        mmr: 300,
        tags: ['Path to Production', 'Decision Records'],
        explanation: 'A 2026 systematic review of academic and grey literature, a preprint, found that writing on proofs of concept describes their outcomes but rarely their process. Past reports tell you what was decided more often than how.'
    },
    {
        setup: 'Your pilot steering group must choose its exit test. One option is a working demo, the other an impact assessment.',
        question: 'Which exit test links to scaling more often?',
        a: 'Working demo',
        b: 'Uptime report',
        c: 'Impact assessment',
        e: 'User count',
        mmr: 300,
        tags: ['Pilots & Success Criteria', 'Pilot Design'],
        explanation: 'Smart city and pharmaceutical studies found that pilots moved to scale more often when they were run to prove business value and an impact assessment decided the scale-up. The evidence is qualitative.'
    },
    {
        setup: 'Your customer measured a rollout with strong user participation. Satisfaction rose, but output barely moved.',
        question: 'Where does user participation show its strongest effect?',
        a: 'Productivity',
        b: 'Error rates',
        c: 'User attitudes',
        e: 'Delivery speed',
        mmr: 300,
        tags: ['Go-Live & Adoption', 'User Participation'],
        explanation: 'Meta-analyses of participation found a small to moderate positive effect on system success. The effect was stronger on attitudes and satisfaction than on productivity. A flat output figure with rising satisfaction fits the evidence.'
    },
    {
        setup: 'A client outsourcing support asks where to spend effort: planning, the retained team, or knowledge transfer.',
        question: 'Which factor weighs most in transition performance?',
        a: 'Detailed planning',
        b: 'Retained organization',
        c: 'Knowledge transfer',
        e: 'Contract penalties',
        mmr: 300,
        tags: ['Handover & Knowledge Transfer', 'Outsourcing Transition'],
        explanation: 'Case studies of outsourcing transitions found that knowledge transfer, with transition governance, mattered more to transition performance than planning or the retained organization. The evidence is a few cases.'
    },
    {
        setup: 'The customer asks what writing the handover docs will cost. You search the research for an answer.',
        question: 'How often does documentation research study cost?',
        a: 'Most often',
        b: 'Equally often',
        c: 'Least often',
        e: 'Never',
        mmr: 300,
        tags: ['Handover Documentation', 'Documentation Cost'],
        explanation: 'A mapping of 69 papers from 1971 to 2011 found that 50 addressed quality, 37 benefit and only 12 cost. Cost is the least studied dimension. That is a statement about the literature, not about practice.'
    },
    {
        setup: 'The customer budgets most ML repository work for new models. You check what repository activity records show.',
        question: 'Which activity dominates model management work in ML repositories?',
        a: 'New features',
        b: 'Model training',
        c: 'Ongoing maintenance',
        e: 'Benchmarking',
        mmr: 300,
        tags: ['Path to Production', 'Maintenance Work'],
        explanation: 'A study of 227 open-source ML repositories found that 57.9 percent of identified model management activities were maintenance, led by refactoring and documentation. This is one repository-mining study.'
    },
    {
        setup: 'The client innovation lab picked the pilot goals alone. The operations division owns the adoption decision.',
        question: 'What risk do the lab-only goals raise?',
        a: 'Higher cost',
        b: 'Faster rollout',
        c: 'Weak learning',
        e: 'Legal exposure',
        mmr: 300,
        tags: ['Pilots & Success Criteria', 'Pilot Goals'],
        explanation: 'Studies of automated vehicle and extended reality pilots found that pilots whose goals are not tied to the adopting organization goals produce little learning for the adoption decision.'
    },
    {
        setup: 'The steering group declared the ERP project a success at go-live. The board wants that rating to stand.',
        question: 'What does a go-live rating say about later success?',
        a: 'Strong predictor',
        b: 'Exact forecast',
        c: 'Loose signal',
        e: 'Reverse indicator',
        mmr: 300,
        tags: ['Go-Live & Adoption', 'Measuring Success'],
        explanation: 'A study of ERP adopters found that success depended on when it was measured, and early success related only loosely to later success. Korean firms failed to gain benefit after go-live regardless of their initial implementation success.'
    },
    {
        setup: 'Your transition to a new vendor runs for a year. The client wants one risk list for all of it.',
        question: 'How does the knowledge at risk behave across phases?',
        a: 'Stays the same',
        b: 'Only ever grows',
        c: 'Shifts over time',
        e: 'Disappears after launch',
        mmr: 300,
        tags: ['Handover & Knowledge Transfer', 'Transition Phases'],
        explanation: 'A four-year transition from Europe to India passed through four phases, and a utility case through three. The knowledge at risk and the decisions needed changed in each phase.'
    },
    {
        setup: 'Your team values the reasons behind each design choice, yet left none of them in the handover.',
        question: 'What reason do practitioners give for skipping rationale?',
        a: 'Client bans',
        b: 'Too easy',
        c: 'Time pressure',
        e: 'Legal risk',
        mmr: 300,
        tags: ['Handover Documentation', 'Design Rationale'],
        explanation: 'Practitioners value design rationale but rarely document it. They cite missing standards, time and budget pressure, and doubt that the benefit repays the cost. Several industrial studies from 2006 to 2021 agree.'
    },
    {
        setup: 'Your customer signs off the model and plans no budget after handover, since the test results were excellent.',
        question: 'What does a deployed model need that test results hide?',
        a: 'Nothing further',
        b: 'Bigger servers',
        c: 'Ongoing monitoring',
        e: 'A new license',
        mmr: 300,
        tags: ['Path to Production', 'Model Drift'],
        explanation: 'Reviews of drift detection, of medical ML and of 56 implemented clinical models found that models lose performance as live data drifts from training data. Good test results at handover do not hold forever, so the model needs monitoring and updates.'
    },
    {
        setup: 'Two troubled projects are the same, except that one already spent twice as much.',
        question: 'Which one do decision makers fund longer?',
        a: 'The cheaper one',
        b: 'Both equally',
        c: 'The costlier one',
        e: 'Whichever is newer',
        mmr: 300,
        tags: ['Pilots & Success Criteria', 'Escalation'],
        explanation: 'Experiments in Finland, the Netherlands, Singapore and the US found that a higher sunk cost made decision makers more willing to keep funding a troubled IT project. The evidence comes from laboratory and role-play studies.'
    },
    {
        setup: 'In week three after go-live, a survey shows users feel less capable with the system than before launch.',
        question: 'What does this early drop in self-efficacy usually mean?',
        a: 'Failed system',
        b: 'Wrong users',
        c: 'Normal shakedown',
        e: 'Survey error',
        mmr: 300,
        tags: ['Go-Live & Adoption', 'User Attitudes'],
        explanation: 'Studies at an aircraft maker, a flawed ERP integration and a VA health record transition found that attitudes, self-efficacy and perceived value fell from before go-live to early shakedown. In the VA case, usability declines lasted to one year, so watch the trend.'
    },
    {
        setup: 'The client is switching vendors. The outgoing vendor is losing the contract to you.',
        question: 'Which outgoing vendor behavior threatens the transition?',
        a: 'Too much contact',
        b: 'Excess documentation',
        c: 'Opportunistic behavior',
        e: 'Fast handover',
        mmr: 300,
        tags: ['Handover & Knowledge Transfer', 'Vendor Switch'],
        explanation: 'Three projects with 22 interviews found that opportunism by the outgoing vendor threatened the transition when a client switched vendors. The relationship between the vendors moderated that threat.'
    },
    {
        setup: 'The customer security team wrote incident playbooks with a standard framework. Their lead calls them ready for a real incident.',
        question: 'What did studies find about such public playbooks?',
        a: 'Fully ready',
        b: 'Overly long',
        c: 'Often incomplete',
        e: 'Rarely used',
        mmr: 300,
        tags: ['Handover Documentation', 'Incident Playbooks'],
        explanation: 'A study of 1,217 public playbooks with 147 participants and studies of real responders found playbooks often incomplete or not detailed enough for real use. A standard framework does not make a playbook ready. New responders feel the gap most.'
    },
    {
        setup: 'Your readmission model triggers follow-up calls. A year later, its flagged patients readmit less, and an audit calls it miscalibrated.',
        question: 'What did the audit most likely miss?',
        a: 'Server outage',
        b: 'Code typo',
        c: 'Feedback loop',
        e: 'License change',
        mmr: 300,
        tags: ['Path to Production', 'Feedback Loops'],
        explanation: 'A model that works changes the data it is judged on. The calls turned high-risk cases into low-risk outcomes, and naive surveillance misreads that as poor calibration. Studies of deployed clinical models and the 2015 Google paper describe these feedback loops.'
    },
    {
        setup: 'The troubled client program reports to the executive who launched it. You can suggest one governance change.',
        question: 'Which change most often triggers a stop or redirect?',
        a: 'More status reports',
        b: 'Bigger contingency',
        c: 'New gatekeeper',
        e: 'Longer timeline',
        mmr: 300,
        tags: ['Pilots & Success Criteria', 'Escalation'],
        explanation: 'A natural experiment on 820 projects and studies of IS auditors found that troubled projects were stopped or redirected more often when someone other than the original approver decided. An auditor, a new gatekeeper or a new leader can fill that role.'
    },
    {
        setup: 'Six months after an EHR go-live, nurses rate the system\'s usability low. The hospital sees rising sick days.',
        question: 'What is low EHR usability associated with?',
        a: 'Higher retention',
        b: 'Better sleep',
        c: 'Clinician burnout',
        e: 'Faster charting',
        mmr: 300,
        tags: ['Go-Live & Adoption', 'Usability and Burnout'],
        explanation: 'A hospital survey six months after go-live, the VA transition and a physician study found that low perceived usability went with burnout, insomnia and intention to leave. The evidence is from healthcare and is cross-sectional.'
    },
    {
        setup: 'A designer hands a service concept to your build team. She plans to send only written specs.',
        question: 'Which artefact also carries much knowledge across?',
        a: 'Budget sheets',
        b: 'Org charts',
        c: 'Concept prototype',
        e: 'Meeting minutes',
        mmr: 300,
        tags: ['Handover & Knowledge Transfer', 'Design Handover'],
        explanation: 'A review of 41 studies on service design handover found that the service vision, the product backlog and the concept or prototype carried the most knowledge. It covers service design handover only.'
    },
    {
        setup: 'You sort a year of documentation bug reports from one customer system. Most are content defects.',
        question: 'Which content defect ranked second, after missing documentation?',
        a: 'Spelling typos',
        b: 'Broken links',
        c: 'Wrong examples',
        e: 'Poor layout',
        mmr: 300,
        tags: ['Handover Documentation', 'Documentation Defects'],
        explanation: 'In 101 documentation defects of one industrial system, 86 were content defects. Missing documentation led with 35, erroneous code examples followed with 23, and outdated content had 19. Test the code examples you hand over.'
    },
    {
        setup: 'You draft the operations section of a handover for a customer model. The customer asks what roles to staff.',
        question: 'Which practice do ML engineers report for operating models?',
        a: 'No staffing',
        b: 'Annual reviews only',
        c: 'On-call rotations',
        e: 'Vendor hotline only',
        mmr: 300,
        tags: ['Path to Production', 'Model Operations'],
        explanation: 'Interviews with 18 ML engineers found on-call rotations, hand-written rules and guardrails, and people who inspect data quality alerts. A study of eight systems found practice from manual and ad hoc work to automated pipelines.'
    },
    {
        setup: 'Two project managers get the same bad feedback. One believes management skill can grow, the other that it is fixed.',
        question: 'Who keeps committing to the troubled project more?',
        a: 'The fixed believer',
        b: 'Both equally',
        c: 'The growth believer',
        e: 'Whoever is older',
        mmr: 300,
        tags: ['Pilots & Success Criteria', 'Escalation'],
        explanation: 'Three experiments with 351 IT project managers found that those who believe project management ability can grow are more likely to keep committing after negative feedback. The effect was stronger with an unfamiliar technology.'
    },
    {
        setup: 'Your training budget is fixed. One plan builds user confidence with practice, the other covers every menu once.',
        question: 'Which mechanism carries the effect of training on use?',
        a: 'Menu coverage',
        b: 'Course duration',
        c: 'User ability',
        e: 'Certificate count',
        mmr: 300,
        tags: ['Go-Live & Adoption', 'Training Mechanism'],
        explanation: 'Surveys and two field studies found that end-user training raised system use mainly by raising the user\'s ability and self-efficacy, and the user\'s beliefs about the system. Most of these studies were cross-sectional.'
    },
    {
        setup: 'Your senior engineers take over every newcomer task on the client\'s open-source repository.',
        question: 'How does expert involvement relate to newcomer retention?',
        a: 'Positively linked',
        b: 'No relation',
        c: 'Negatively linked',
        e: 'Doubles it',
        mmr: 300,
        tags: ['Handover & Knowledge Transfer', 'Expert Involvement'],
        explanation: 'Across 48,402 good first issues, expert involvement correlated with successful contributions but negatively with newcomer retention. The study is correlational, so it does not show cause.'
    },
    {
        setup: 'You review the customer architecture documents before handover and list their problems.',
        question: 'Which problem do practitioners report most in architecture docs?',
        a: 'Excess detail',
        b: 'Too many diagrams',
        c: 'Outdated content',
        e: 'Strict notation',
        mmr: 300,
        tags: ['Handover Documentation', 'Architecture Documents'],
        explanation: 'A survey of 147 industrial practitioners found architecture documentation most often outdated and inconsistent. They also said one document for all readers does not fit their tasks. Open-source views told the same story of rare updates.'
    },
    {
        setup: 'The customer\'s ML experts sit in a research lab away from the product team. Your deployment keeps slipping.',
        question: 'What kind of problem is this slip?',
        a: 'Purely technical',
        b: 'Hardware related',
        c: 'Socio-technical mix',
        e: 'Legal only',
        mmr: 300,
        tags: ['Path to Production', 'Organizational Silos'],
        explanation: 'MLOps community talks, expert interviews and a literature review found that many deployment problems are socio-technical. They are rooted in organization and management, with ML experts in silos apart from the project and the customer.'
    },
    {
        setup: 'You read 20 health IT studies to predict your rollout. Most give only basic setting details.',
        question: 'What can such studies rarely tell you?',
        a: 'Sample size',
        b: 'Study year',
        c: 'Success causes',
        e: 'Journal name',
        mmr: 300,
        tags: ['Pilots & Success Criteria', 'Evaluation Design'],
        explanation: 'A review of 236 US health IT studies found that most reported no context beyond basic information. Without the implementation context, it is not possible to tell why some implementations succeed and others do not.'
    },
    {
        setup: 'Users aced the training test, but their daily work did not change. You can train one more group.',
        question: 'Which extra group improves transfer of training to the job?',
        a: 'Vendor staff',
        b: 'IT admins',
        c: 'Their supervisors',
        e: 'New hires',
        mmr: 300,
        tags: ['Go-Live & Adoption', 'Training Transfer'],
        explanation: 'A meta-analysis of 117 behavior modeling studies found that training changed knowledge much more than job behavior. Transfer to the job improved when the trainees\' supervisors were also trained.'
    },
    {
        setup: 'A long-tenured core developer leaves an open-source project that your client depends on.',
        question: 'Which metric rose most after long-tenured departures?',
        a: 'Star count',
        b: 'Issue volume',
        c: 'Merge delay',
        e: 'Release frequency',
        mmr: 300,
        tags: ['Handover & Knowledge Transfer', 'Developer Turnover'],
        explanation: 'Large open-source studies found that throughput and quality declined after core developers left. Long-tenured departures mainly raised merge time, which the authors read as a loss of tacit knowledge.'
    },
    {
        setup: 'The customer copies open-source habits for its single architecture view. Only one engineer edits it.',
        question: 'When do open-source projects usually create that view?',
        a: 'At every release',
        b: 'At every sprint',
        c: 'Start or end',
        e: 'After each incident',
        mmr: 300,
        tags: ['Handover Documentation', 'Architecture Views'],
        explanation: 'A study of 15,000 open-source architectural views found most projects keep one informal view made at the start or the end of the project. One contributor keeps it, and it is rarely updated. The finding covers open source only.'
    },
    {
        setup: 'A customer asks where ML code debt builds up first. Their engineers assume it is in the model code.',
        question: 'Which ML step did focus groups rank first for debt?',
        a: 'Model training',
        b: 'Hyperparameter tuning',
        c: 'Data preparation',
        e: 'Model serving',
        mmr: 300,
        tags: ['Path to Production', 'Data Quality'],
        explanation: 'Focus groups in 2025 ranked pre-processing as the main source of ML code debt. A survey of 331 professionals also named data quality and management as the most prominent problem, ahead of deployment.'
    },
    {
        setup: 'You must report pilot success to the project team, the sponsor and the users.',
        question: 'Which measure do sponsors stress most?',
        a: 'Execution speed',
        b: 'Service quality',
        c: 'Long-term impact',
        e: 'Budget burn',
        mmr: 300,
        tags: ['Pilots & Success Criteria', 'Stakeholder Views'],
        explanation: 'Reviews and large stakeholder surveys found that groups judge one project by different criteria. Project teams stress execution efficiency, sponsors stress long-term impact, and users stress service and satisfaction.'
    },
    {
        setup: 'The customer plans a big classroom course just before go-live and nothing after. Staff work shifts across several sites.',
        question: 'What will staff rely on to learn the system?',
        a: 'Course notes',
        b: 'Vendor hotline',
        c: 'Their peers',
        e: 'Video library',
        mmr: 300,
        tags: ['Go-Live & Adoption', 'On-the-Job Learning'],
        explanation: 'Interview studies at hospitals, primary care and SMEs found that formal training before go-live transferred poorly to daily work. Staff learned mainly on the job and from peers. Plan support where the work happens.'
    },
    {
        setup: 'A developer leaves, and your team estimates the knowledge lost by an average departure.',
        question: 'Why is the average a poor planning figure?',
        a: 'Losses are zero',
        b: 'Losses are uniform',
        c: 'Losses vary widely',
        e: 'Losses shrink quickly',
        mmr: 300,
        tags: ['Handover & Knowledge Transfer', 'Knowledge Loss'],
        explanation: 'A study of Chromium and seven other open-source projects found that turnover losses were uneven, with rare losses several times the average. Files left by a departed developer often stayed for long periods.'
    },
    {
        setup: 'A customer maintainer can read your handover wiki or ask your former teammate who stayed.',
        question: 'Beside code, which source do maintainers often value most?',
        a: 'Wiki pages',
        b: 'Design documents',
        c: 'Other people',
        e: 'Issue trackers',
        mmr: 300,
        tags: ['Handover Documentation', 'Information Sources'],
        explanation: 'A survey of 45 maintainers in two organizations found that, beside the source code, the most valued sources are often people. Observations of 28 developers showed a preference for face-to-face communication. Plan who stays reachable after handover.'
    },
    {
        setup: 'Your customer wants a separate new pipeline for the ML release itself. Their DevOps release process is already mature.',
        question: 'Which part of ML operations stays with DevOps?',
        a: 'Data versioning',
        b: 'Feature stores',
        c: 'Release shipping',
        e: 'Experiment tracking',
        mmr: 300,
        tags: ['Path to Production', 'MLOps and DevOps'],
        explanation: 'Practitioner interviews and a telecom case found that part of ML operations is shared with DevOps and part is new. Data versioning, feature stores and experiment tracking are new. How a release ships stays with DevOps.'
    },
    {
        setup: 'The client asks where benefits management belongs in the project. Today it lives only in the business case.',
        question: 'Where does benefits management pay off most?',
        a: 'Business case',
        b: 'Closure report',
        c: 'Whole lifecycle',
        e: 'Kickoff meeting',
        mmr: 300,
        tags: ['Pilots & Success Criteria', 'Benefits Management'],
        explanation: 'A review of 47 studies and surveys of hundreds of projects found that organizations that manage benefits through the whole project realize more benefits. The findings are correlational.'
    },
    {
        setup: 'Budget allows one fix before handover. The choice is a smoother login or a report users need weekly.',
        question: 'Which fix raises intention to use the system more?',
        a: 'Smoother login',
        b: 'Neither fix',
        c: 'Needed report',
        e: 'Equal effect',
        mmr: 300,
        tags: ['Go-Live & Adoption', 'Usefulness'],
        explanation: 'In 112 users, perceived usefulness was 50 percent more influential on the intention to use than ease of use. Meta-analyses in other settings agree. Most of this evidence comes from voluntary use.'
    },
    {
        setup: 'Your customer team scores high on tacit knowledge, the unwritten know-how its members share.',
        question: 'Which team outcome does tacit knowledge predict?',
        a: 'Team efficiency',
        b: 'Cost savings',
        c: 'Team effectiveness',
        e: 'Headcount growth',
        mmr: 300,
        tags: ['Handover & Knowledge Transfer', 'Tacit Knowledge'],
        explanation: 'Studies of 48 software teams found that team tacit knowledge predicted team effectiveness but not efficiency. The data was self-reported and came from one research group.'
    },
    {
        setup: 'Customer maintainers read your design docs often. You assume that means they trust them.',
        question: 'What do interviews show about maintainer trust in documentation?',
        a: 'Full trust',
        b: 'Rising trust',
        c: 'Limited trust',
        e: 'No use',
        mmr: 300,
        tags: ['Handover Documentation', 'Source of Truth'],
        explanation: 'Interviews at ten industrial sites and with maintainers of varied experience found that they use documentation but do not necessarily trust it. They treat the source code as the primary source of truth. Use is not trust.'
    },
    {
        setup: 'A small customer ML team uses experiment tracking but skips code review and unit tests. You compare with survey data.',
        question: 'Which practices do ML teams adopt less?',
        a: 'ML-specific ones',
        b: 'All equally',
        c: 'Traditional ones',
        e: 'None at all',
        mmr: 300,
        tags: ['Path to Production', 'Practice Adoption'],
        explanation: 'A survey of 313 practitioners, extended in 2023, found that ML teams adopt traditional software engineering practices less than ML-specific ones. Larger teams adopted more practices overall.'
    },
    {
        setup: 'You draft a pilot protocol for a client. Health research offers a benchmark for stop-or-go criteria.',
        question: 'How often do pilot trial protocols pre-specify them?',
        a: 'Nearly always',
        b: 'About half',
        c: 'One in five',
        e: 'Three in four',
        mmr: 300,
        tags: ['Pilots & Success Criteria', 'Stop-Go Criteria'],
        explanation: 'One review found pre-specified stop-or-go criteria in 45 of 227 pilot trial protocols, about one in five. Another found them in about one in ten anesthesiology pilot trials. Whether this transfers to technology pilots is untested.'
    },
    {
        setup: 'The customer reports 98 percent daily logins on the mandatory timesheet tool. They want to close the adoption work.',
        question: 'What does that login rate fail to show?',
        a: 'Compliance',
        b: 'Account setup',
        c: 'Effective use',
        e: 'System uptime',
        mmr: 300,
        tags: ['Go-Live & Adoption', 'Mandatory Use'],
        explanation: 'Studies of bank employees, a mandatory expense system and a village finance system found that mandatory use shows compliance. It does not show that users accept the system or use it effectively.'
    },
    {
        setup: 'One new hire sits beside the core team. Another works from a distant floor.',
        question: 'Which new hire ramps up faster at first?',
        a: 'The distant hire',
        b: 'Neither, equally',
        c: 'The nearby hire',
        e: 'The older hire',
        mmr: 300,
        tags: ['Handover & Knowledge Transfer', 'Ramp-Up'],
        explanation: 'Version control data from Microsoft found that new hires near the core team, or with an internship, ramped up faster at first. The advantage shrank over the ramp-up journey.'
    },
    {
        setup: 'After a dependency upgrade, a customer engineer found the README build steps broken. You fixed them once.',
        question: 'How often is README instruction drift repaired?',
        a: 'Always',
        b: 'Usually',
        c: 'Rarely',
        e: 'Weekly',
        mmr: 300,
        tags: ['Handover Documentation', 'README Drift'],
        explanation: 'A 2026 analysis found that executable README instructions drift from the repository when its files change, and the drift is rarely repaired. A preprint of 6,000 commits saw README bugs as mismatches with code or dependencies. Expect the break to return.'
    },
    {
        setup: 'The customer wants to buy a newer model type to finally get value from ML. Their data platform is patchy.',
        question: 'What did studies link to ML business value?',
        a: 'Model type',
        b: 'Model size',
        c: 'Data maturity',
        e: 'Vendor brand',
        mmr: 300,
        tags: ['Path to Production', 'Business Value'],
        explanation: 'Surveys of 319 corporations and of firm AI capability linked ML business value to data and platform maturity, top management support and organizational maturity. In life sciences use cases, data sources and model types showed no association with success.'
    },
    {
        setup: 'A client grades your project only on time, cost and scope. You ask how well that tracks overall success.',
        question: 'How strongly does efficiency correlate with project success?',
        a: 'Near zero',
        b: 'Near perfect',
        c: 'Moderate link',
        e: 'Negative',
        mmr: 300,
        tags: ['Pilots & Success Criteria', 'Project Efficiency'],
        explanation: 'A survey of 1,386 projects found that project efficiency correlates with overall success at about r = 0.6. Efficiency is neither the whole of success nor negligible.'
    },
    {
        setup: 'The finance team resists the new ledger, because years of custom reports will be lost.',
        question: 'What reduces resistance rooted in switching costs?',
        a: 'Stricter mandates',
        b: 'More reminders',
        c: 'Perceived value',
        e: 'Faster deadlines',
        mmr: 300,
        tags: ['Go-Live & Adoption', 'User Resistance'],
        explanation: 'Studies of enterprise system and hospital roll-outs found that switching costs were a central cause of user resistance. Perceived value and organizational support for change reduced that resistance.'
    },
    {
        setup: 'The client moves your product to an offshore team with no prior engagement on it.',
        question: 'What happens to defect resolution time during the transfer?',
        a: 'It shortens',
        b: 'Holds steady',
        c: 'It lengthens',
        e: 'It halves',
        mmr: 300,
        tags: ['Handover & Knowledge Transfer', 'Product Transfer'],
        explanation: 'Ericsson product transfers to an offshore site showed defect inflow rising and resolution taking longer during and just after the transfer. The evidence is from one company.'
    },
    {
        setup: 'A consultant says complete rationale for every decision is best practice. You test which items each task needs.',
        question: 'Which factor sets the value of a rationale item?',
        a: 'Its length',
        b: 'Its author',
        c: 'Its task',
        e: 'Its age',
        mmr: 300,
        tags: ['Handover Documentation', 'Design Rationale'],
        explanation: 'Controlled experiments found that the value of a rationale item depends on its category and the task it supports. Recording only the items a task often needs cut the documentation to about half. The participants were master students.'
    },
    {
        setup: 'A research team hands you a validated lab prototype to deploy. A funder expects the rest to be pure engineering.',
        question: 'What else stalls technology between prototype and operation?',
        a: 'Nothing else',
        b: 'Patent law disputes',
        c: 'Institutional causes',
        e: 'Slow paper reviews',
        mmr: 300,
        tags: ['Path to Production', 'Readiness Gap'],
        explanation: 'Interviews in a deep tech ecosystem, a thesis, and aerospace practice found that research technology often stalls around readiness levels 4 to 7. The causes there are cumulative and institutional, not only technical.'
    },
    {
        setup: 'Your pilot ran with your own engineers and heavy support. The client will run the full version alone.',
        question: 'What do these changes usually do to the effect?',
        a: 'Grow it',
        b: 'Hold it',
        c: 'Shrink it',
        e: 'Reverse it',
        mmr: 300,
        tags: ['Pilots & Success Criteria', 'Scale-Up Effects'],
        explanation: 'Studies of pilot and trial pairs in behavioral health found that effects drop more when the scaled version changes who delivers it, the support, or the duration. Transfer to a vendor-run pilot is plausible but untested.'
    },
    {
        setup: 'A team\'s workaround of the new system cut its cycle time last quarter. The client wants to make it standard.',
        question: 'What happens to such workaround gains over time?',
        a: 'They compound',
        b: 'They hold',
        c: 'They fade',
        e: 'They double',
        mmr: 300,
        tags: ['Go-Live & Adoption', 'Workarounds'],
        explanation: 'A study of group workarounds in enterprise systems found that they helped short-term group performance and that the effect faded. Studies of health records and content management found long-term costs for performance and the organization.'
    },
    {
        setup: 'A teammate says that sharing every document and log will make the vendor take over faster.',
        question: 'What matters more than the amount of information shared?',
        a: 'Document format',
        b: 'Meeting length',
        c: 'Task choice',
        e: 'Tool licenses',
        mmr: 300,
        tags: ['Handover & Knowledge Transfer', 'Learning Tasks'],
        explanation: 'Offshoring transition studies found that the choice of learning tasks mattered more to knowledge transfer than the amount of information shared. The evidence is from one research group.'
    },
    {
        setup: 'A teammate wants to delete the year-old setup guide. He says outdated docs are worse than none.',
        question: 'How did professionals rate partly outdated documents?',
        a: 'Worse than none',
        b: 'Purely historical',
        c: 'Still effective',
        e: 'Legally risky',
        mmr: 300,
        tags: ['Handover Documentation', 'Staleness'],
        explanation: 'Studies from 2003 and a survey of 48 professionals found that out-of-date documentation remains useful in many circumstances. Practitioners called it an effective resource. Fix the guide rather than delete it.'
    },
    {
        setup: 'A hospital asks if a published model was checked for its effect on patients. You check the follow-up evidence.',
        question: 'How many of 109 sampled models had impact assessments?',
        a: 'About half',
        b: 'Most',
        c: 'Only one',
        e: 'About a third',
        mmr: 300,
        tags: ['Path to Production', 'External Validation'],
        explanation: 'A follow-up of a random sample of 109 clinical prediction models found that 17 percent were externally validated and one had an impact assessment. A review of 308 psychiatric models also found one utility assessment.'
    },
    {
        setup: 'Your pilot has strong results but no senior advocate at the client. The ministry will decide on scale.',
        question: 'What do sustained digital health rollouts most often cite?',
        a: 'Low cost',
        b: 'Open source',
        c: 'Committed stakeholders',
        e: 'Cloud hosting',
        mmr: 300,
        tags: ['Pilots & Success Criteria', 'Champions'],
        explanation: 'Reviews and cases from low and middle income countries found that scaled digital health pilots had champions who advocated for their value. Committed stakeholders are the most cited facilitator of sustained use.'
    },
    {
        setup: 'Workarounds spread across the customer\'s claims team after go-live. You have one week to find the cause.',
        question: 'Which factor most often drives such workarounds?',
        a: 'User laziness',
        b: 'Office layout',
        c: 'Work misfit',
        e: 'Excess training',
        mmr: 300,
        tags: ['Go-Live & Adoption', 'Workarounds'],
        explanation: 'Studies of content management users, hospitals and employees with inadequate systems found that workarounds came mainly from misfits between the system and the work. Low satisfaction with the information the system gave also drove them.'
    },
    {
        setup: 'You hand maintenance to a new vendor team. The client asks how tight its controls must be at first.',
        question: 'What level of early client control is needed?',
        a: 'None at all',
        b: 'Light touch',
        c: 'Strong formal',
        e: 'Vendor-set only',
        mmr: 300,
        tags: ['Handover & Knowledge Transfer', 'Transition Controls'],
        explanation: 'Longitudinal studies of offshore maintenance projects found that the client had to exert strong formal controls at the start to make learning happen. It could fade them as trust and vendor expertise grew.'
    },
    {
        setup: 'Requirement defects return to the customer backlog every quarter. Nobody documents the decisions behind the stories.',
        question: 'Which problem is documentation debt strongly linked to?',
        a: 'Hardware faults',
        b: 'Licensing costs',
        c: 'Requirements problems',
        e: 'Network latency',
        mmr: 300,
        tags: ['Handover Documentation', 'Documentation Debt'],
        explanation: 'Practitioner surveys, an interview case and a study of user stories link documentation debt strongly to requirements problems. Agile teams report it as a source of rework and lost knowledge. The evidence is survey and case based.'
    },
    {
        setup: 'A hospital has used the same prediction model for five years. Nobody updated or revalidated it.',
        question: 'How common is updating among implemented clinical models?',
        a: 'Nearly universal',
        b: 'About half',
        c: 'Quite rare',
        e: 'About three quarters',
        mmr: 300,
        tags: ['Path to Production', 'Model Updating'],
        explanation: 'A review of 56 implemented models found that 13 percent were updated. An author survey found that only 4 of 17 models in clinical use were externally validated. Models that reach use are rarely maintained.'
    },
    {
        setup: 'Your client does run a post-implementation review for each IT project.',
        question: 'What is such a review mainly used for?',
        a: 'Improving practice',
        b: 'Staff appraisal',
        c: 'Project closure',
        e: 'Vendor billing',
        mmr: 300,
        tags: ['Pilots & Success Criteria', 'Post-Project Review'],
        explanation: 'Surveys and cases found that few organizations formally evaluate IT projects after implementation. When they do, the main purpose is to close the project, not to improve.'
    },
    {
        setup: 'The client appointed super users but gave them no relief from normal duties. Adoption is flat.',
        question: 'What do these super users lack?',
        a: 'Seniority',
        b: 'Popularity',
        c: 'Time',
        e: 'Job titles',
        mmr: 300,
        tags: ['Go-Live & Adoption', 'Super Users'],
        explanation: 'Studies of EHR super users and reviews of champions found that they helped only when they were proactive, shared information, and had a mandate, time and training. Their presence alone did not predict success.'
    },
    {
        setup: 'Vendor engineers will maintain your system offshore. Some had onsite placements before, and some did not.',
        question: 'For whom does client embedment work best?',
        a: 'First-time offshore engineers',
        b: 'Junior offshore engineers',
        c: 'Previously onsite engineers',
        e: 'Remote-only vendor engineers',
        mmr: 300,
        tags: ['Handover & Knowledge Transfer', 'Client Embedment'],
        explanation: 'A survey of Indian vendor engineers found that knowledge transfer rose with formal training and with embedment in the client. Embedment worked best for engineers who already had an onsite placement.'
    },
    {
        setup: 'A study found outdated references in most GitHub projects. A teammate concludes that most READMEs give wrong instructions.',
        question: 'What did that GitHub documentation study actually count?',
        a: 'Wrong instructions',
        b: 'Broken builds',
        c: 'Outdated references',
        e: 'Failed installs',
        mmr: 300,
        tags: ['Handover Documentation', 'Outdated References'],
        explanation: 'The 2023 study of over 3,000 GitHub projects counted outdated references in documentation, not wrong instructions. Most projects had at least one at some point. A separate 2026 analysis covers drift in executable README instructions.'
    },
    {
        setup: 'Your model passed a held-out test with a high score. A reviewer finds rows from one patient in both splits.',
        question: 'What does this do to the offline score?',
        a: 'Lowers it',
        b: 'No effect',
        c: 'Inflates it',
        e: 'Randomizes it',
        mmr: 300,
        tags: ['Path to Production', 'Data Leakage'],
        explanation: 'Leakage between training and test data is common and inflates offline accuracy. A model can go to production on an overstated score. A study of over 100,000 notebooks and recommender benchmarks found such leakage.'
    },
    {
        setup: 'The client wants to judge the pilot after a short trial of use. Use is at a peak now.',
        question: 'Which evaluation length risks overstating lasting use?',
        a: 'Six months',
        b: 'One year',
        c: 'Two weeks',
        e: 'Two years',
        mmr: 300,
        tags: ['Pilots & Success Criteria', 'Pilot Evaluation'],
        explanation: 'Studies of public displays, courses, trackers and online experiments found a novelty effect that raises early use and then fades. A short evaluation can overstate the use that lasts. No enterprise system pilot was studied.'
    },
    {
        setup: 'Your customer approved the business case two years ago. You ask for the benefits tracking since then.',
        question: 'What benefits tracking will you most likely find?',
        a: 'Monthly dashboards',
        b: 'Audited figures',
        c: 'Almost none',
        e: 'Quarterly reviews',
        mmr: 300,
        tags: ['Go-Live & Adoption', 'Benefits Tracking'],
        explanation: 'Surveys across several countries and a review of 47 studies found that few organizations managed IT benefits through to realization. Benefits monitoring rarely continued after the business case.'
    },
    {
        setup: 'You hand over thorough technical documentation. The customer expects maintainers to consult it before anything else.',
        question: 'Where does technical documentation rank among maintainer sources?',
        a: 'First',
        b: 'Second',
        c: 'Last',
        e: 'Equal first',
        mmr: 300,
        tags: ['Handover Documentation', 'Information Sources'],
        explanation: 'An industrial case with 55 documents and 25 staff found that maintainers preferred source code and consulted technical documentation least. Interviews at ten sites agree that code comes first. People can matter as much as code under some conditions.'
    },
    {
        setup: 'Your customer engineers rebuild a research vision model. The paper code lacks docs, and requirements keep shifting.',
        question: 'Which cost also burdens reimplementing research models?',
        a: 'Office rent',
        b: 'Patent fees',
        c: 'Validation effort',
        e: 'Travel costs',
        mmr: 300,
        tags: ['Path to Production', 'Model Reimplementation'],
        explanation: 'A computer vision case study found that reimplementing a research model was hard because of under-documented reference models, changing requirements and the cost of implementation and testing.'
    },
    {
        setup: 'The client survey says 90 percent of staff use the tool daily. System logs are also available.',
        question: 'What correlation should you expect between survey and logs?',
        a: 'Near perfect',
        b: 'Strong',
        c: 'Moderate',
        e: 'Zero',
        mmr: 300,
        tags: ['Pilots & Success Criteria', 'Usage Measures'],
        explanation: 'A meta-analysis of 106 effect sizes and other studies found that self-reported use correlates only moderately with logged use. A pilot judged on user surveys can misstate how much the system is really used.'
    },
    {
        setup: 'Your customer\'s PMO says it reviews every IT project after go-live. You ask to see last year\'s reviews.',
        question: 'How many substantive reviews do surveys usually find?',
        a: 'Almost every one',
        b: 'A clear majority',
        c: 'Very few',
        e: 'Roughly half',
        mmr: 300,
        tags: ['Go-Live & Adoption', 'Project Reviews'],
        explanation: 'Studies of global firms, IT specialists and R&D projects found that few organizations conducted a substantive post-implementation review. One study found one in five R&D projects reviewed.'
    },
    {
        setup: 'Your API docs contain no factual errors, so a teammate says they need no more work.',
        question: 'Which documentation problem can still hurt developers here?',
        a: 'Wrong content',
        b: 'Outdated facts',
        c: 'Bloated pages',
        e: 'None remain',
        mmr: 300,
        tags: ['Handover Documentation', 'Presentation'],
        explanation: 'Presentation problems, not only wrong content, make documentation hard to use. Developers rated bloat and poor organization in API docs, and 95.2 percent said these smells hurt productivity. Accurate pages can still fail their readers.'
    },
    {
        setup: 'Your customer wants evidence-based guidance for testing their model after deployment. The research shelf is thin.',
        question: 'Where does ML test research concentrate instead?',
        a: 'Integration work',
        b: 'Deployment work',
        c: 'Model components',
        e: 'Live operations',
        mmr: 300,
        tags: ['Path to Production', 'Test Research'],
        explanation: 'A 2023 survey of 93 studies and a 2024 report found that ML test and evaluation research concentrates on the model as a component. Integration, deployment and post-deployment stages are little studied.'
    },
    {
        setup: 'Your firm stores each project\'s lessons in a searchable database. Teams rarely reuse them.',
        question: 'What transfers project lessons better than a database?',
        a: 'Longer reports',
        b: 'Stricter templates',
        c: 'Social networks',
        e: 'More tags',
        mmr: 300,
        tags: ['Go-Live & Adoption', 'Lessons Learned'],
        explanation: 'Studies of cross-project learning and interviews with experienced project managers found that lessons rarely spread beyond the project team. Lesson databases transferred them poorly compared with social networks.'
    },
    {
        setup: 'Go-live was six months ago, yet half the reports still come from the old system. The switch-off date keeps slipping.',
        question: 'What usually keeps an old system alive after go-live?',
        a: 'Contract clauses',
        b: 'Hardware limits',
        c: 'System interdependencies',
        e: 'Vendor pressure',
        mmr: 300,
        tags: ['Go-Live & Adoption', 'Legacy Retirement'],
        explanation: 'Case studies of discontinuance found that retiring a legacy system often stalled after the new one went live. Legacy habits and interdependencies kept the old system in use. One of the studies is a thesis.'
    },
];
exports.default = seniorQuestions;
