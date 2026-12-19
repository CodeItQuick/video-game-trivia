"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quiz992Lessons = exports.documentationOnAgileTeams = exports.documentsThatFallBehind = exports.mentoringTheReceivingTeam = exports.aTransitionBetweenVendors = exports.howKnowledgeMoves = exports.whatTheNextTeamReads = exports.whatAHandoverLoses = exports.bringingTheReceiversInEarly = exports.afterGoLive = exports.fromPrototypeToProduction = exports.proofsOfConceptThatStall = exports.whatCountsAsSuccess = exports.pilotsThatDoNotScale = void 0;
// The lessons of Pilots & Handover, in one batch (QUIZ-992, E69). The bank has no
// categories file, so the area has no entry in groups.ts and its lessons read in
// the order of quiz992Lessons, under no heading.
// ---- QUIZ-992: lessons 1 to 13. ----
exports.pilotsThatDoNotScale = {
    id: 'pilots-that-do-not-scale',
    area: 'pilot_delivery',
    title: 'Pilots that do not scale',
    claimIds: ['pilot_delivery-01', 'pilot_delivery-02', 'pilot_delivery-47', 'pilot_delivery-03'],
    headings: {
        idea: 'Is a Good Pilot a Forecast?',
        show: 'What a Pilot Tells You',
        apply: 'Planning the Rollout',
        close: 'Boss fight',
    },
    idea: 'Suppose that your pilot at one customer site went well. The users liked it, the numbers looked good, and the sponsor wants to roll it out to every site next quarter. It is tempting to read the pilot as a small rehearsal of the full rollout. What does a good pilot tell you about the rollout? This lesson looks at pilots in health and care technology and in software engineering, in studies from 2010 to 2026.',
    show: {
        illustrative: false,
        alt: 'Many technology pilots do not scale up, spread or last, in health and care technology studies that include six programs followed for up to three years. A pilot is not a small version of a full implementation: it has its own problems of scope, technical faults and user commitment, in two health information system pilots in Denmark and Australia. Industry practitioners want company-specific pilot projects before a company-wide roll-out more than academic empirical evaluation, in one 2023 survey on technology transfer in software engineering.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Setting and year'],
            // QUIZ-992. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['A pilot that worked against a service that lasted', 'Many pilots do not scale up, spread or last, and complex programs rarely, if ever, became routine service', 'Health and care technology programs and reviews'],
                ['A pilot against a small full rollout', 'A pilot has its own problems of scope, technical faults and user commitment', 'Two health information system pilots'],
                ['Pilot projects against academic evaluation', 'Practitioners want company-specific pilots before a company-wide roll-out', 'One 2023 survey, software engineering'],
            ],
            claimIds: ['pilot_delivery-01', 'pilot_delivery-02', 'pilot_delivery-47'],
        },
    },
    // QUIZ-992. From the reader's own case (the pilot worked), to why a pilot differs, to what practitioners ask for.
    findings: [
        {
            heading: 'A pilot that worked against a service that lasted',
            text: 'Does a pilot that works go on to scale up? Many technology pilots do not scale up, spread or last, and programs with complexity in several domains rarely, if ever, became part of routine service. The row comes from health and care technology: six programs followed for up to three years, a 2026 review of 19 East African studies in which no intervention met its scale-up criteria, and a national registry that needed seven years of pilots to reach scale. You must judge for yourself how far this transfers to a software engagement.',
            claimId: 'pilot_delivery-01',
            check: { statement: 'In health and care technology, programs complex in several domains rarely, if ever, became routine service.', verdict: 'True' },
            badge: 'Health and care technology programs and reviews',
            withMyth: true,
        },
        {
            heading: 'A pilot against a small full rollout',
            text: 'Is a pilot a small copy of the full rollout? A pilot is not a small version of a full implementation. It has its own problems of scope, unexpected technical faults and user commitment, and a failed pilot can teach almost nothing. The row draws on two health information system pilots, in Denmark and Australia, and in the 2025 case, early technical faults drove away users who did not return after the faults were fixed.',
            claimId: 'pilot_delivery-02',
            check: { statement: 'In a 2025 pilot, users came back once the early technical faults were fixed.', verdict: 'False' },
            badge: 'Two health system pilots, Denmark and Australia',
        },
        {
            heading: 'Pilot projects against academic evaluation',
            text: 'What do practitioners in industry want before a company-wide roll-out? Industry practitioners want company-specific pilot projects before a company-wide roll-out, more than academic empirical evaluation. The row is one mixed-methods survey on technology transfer in software engineering, from 2023. It tells you what practitioners ask for, not whether a pilot predicts the result of the roll-out.',
            claimId: 'pilot_delivery-47',
            check: { statement: 'In a 2023 survey, practitioners preferred academic evaluation to company-specific pilot projects.', verdict: 'False' },
            badge: 'One 2023 survey, software technology transfer',
        },
    ],
    myth: {
        claimId: 'pilot_delivery-03',
        heading: 'The myth of the pilot that predicts the rollout',
        text: 'The belief goes like this: a pilot that succeeds predicts that the same system will succeed at full scale. We searched the research for this belief and found it contradicted. Pilots that showed benefit did not reach sustained scale in a 2026 review, and the extra support and the non-critical setup of a pilot enlarged its effects in a 2023 case. The NASSS work found that complexity, not pilot results, decided mainstreaming.',
    },
    detective: {
        heading: 'Detective case',
        case: 'A pilot at one customer site ran for three months, and the users there liked the system. Six months into the rollout to every site, few people use it. Find what sets the rollout apart from the pilot.',
        illustrative: true,
        clues: [
            { label: 'The release', text: 'The new sites run the same release as the pilot site, and the error logs show no new faults.' },
            { label: 'The budget', text: 'The rollout budget for each site was the same as the budget for the pilot site.' },
            { label: 'The pilot team', text: 'At the pilot site, two engineers from the project team sat with the users each week. At the other sites, no one from the team was there.' },
            {
                label: 'The scale-up studies', claimId: 'pilot_delivery-01',
                text: 'In health and care technology, many technology pilots did not scale up, spread or last. The studies include six programs followed for up to three years.',
            },
        ],
        suspects: ['A defect in the release for the new sites', 'A smaller budget for each site', 'The pilot had a project team on site, and the rollout did not'],
        culprit: 2,
        solution: 'The pilot had a project team on site, and the rollout did not. The same release with no new faults rules out a defect, and the same budget for each site rules out the budget. The pilot was not a small copy of the rollout. In health and care technology, many pilots did not scale up, spread or last.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your pilot at one customer site went well, and the sponsor wants a rollout to every site next quarter. The plan copies the pilot plan at a larger size, and it uses the pilot results as the forecast for the rollout. To save time, it offers the customer a published study in place of pilots at the other sites. What do you do?',
        hook: true,
        options: [
            {
                text: 'Forecast the rollout from the pilot results, because a pilot that worked will work at scale.',
                claimId: 'pilot_delivery-01',
                feedback: 'The finding "A pilot that worked against a service that lasted" rules this out.',
            },
            {
                text: 'Copy the pilot plan at a larger size, because a pilot is a small rollout.',
                claimId: 'pilot_delivery-02',
                feedback: 'The finding "A pilot against a small full rollout" rules this out.',
            },
            {
                text: 'Offer a published study in place of pilots at the other sites, because practitioners prefer research.',
                claimId: 'pilot_delivery-47',
                feedback: 'The finding "Pilot projects against academic evaluation" rules this out.',
            },
            {
                text: 'Plan the rollout as a project with its own risks, and do not forecast it from the pilot results.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how a pilot is evaluated, or how a release is shipped, which the devops ledger grades.',
        seeLessonId: 'what-counts-as-success',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.whatCountsAsSuccess = {
    id: 'what-counts-as-success',
    area: 'pilot_delivery',
    title: 'What counts as success',
    claimIds: ['pilot_delivery-06', 'pilot_delivery-05', 'pilot_delivery-04'],
    headings: {
        idea: 'On Time and on Budget, but Did It Work?',
        show: 'How a Pilot Shows Its Value',
        apply: 'Setting the Criteria',
        close: 'Boss fight',
    },
    idea: 'Suppose that your pilot ends next month, and the customer asks whether it worked. The team shipped on time and under budget, so the answer feels easy. But no one wrote down what success meant before the pilot started. What does it take to show that a pilot worked? This lesson looks at success criteria for pilots and IT projects, in studies from 2008 to 2025.',
    show: {
        illustrative: false,
        alt: 'IT project success has no agreed definition, and studies that judge success on time, cost and scope alone miss post-project outcomes such as whether the client uses the deliverables, in a 2021 review, a 2024 survey and a 2008 company study. When companies define success criteria formally and then measure them, IT project outcomes improve, in a correlational 2008 study of 36 companies and one 2018 case. When a pilot has no formal evaluation, its value is not shown to leaders or users, and this blocks its continuation, in one 2025 hospital pilot.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Setting and year'],
            // QUIZ-992. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Time, cost and scope against use by the client', 'No agreed definition of success. Time, cost and scope alone miss whether the client uses the deliverables', 'A 2021 review, 2008 and 2024 studies'],
                ['Criteria defined and measured against criteria left open', 'Formal criteria, then measured, went with better outcomes and better use of resources', '36 companies in 2008, one 2018 case, correlational'],
                ['A pilot with a formal evaluation against one without', 'No formal evaluation hid its value and blocked its continuation', 'One 2025 hospital pilot'],
            ],
            claimIds: ['pilot_delivery-06', 'pilot_delivery-05', 'pilot_delivery-04'],
        },
    },
    // QUIZ-992. From the reader's own case (what success means), to written criteria, to a pilot with no evaluation.
    findings: [
        {
            heading: 'Time, cost and scope against use by the client',
            text: 'What does success mean for an IT project? IT project success has no agreed definition. Studies that judge success on time, cost and scope alone miss post-project outcomes, such as whether the client uses the deliverables. A 2021 systematic review, a 2024 survey of experienced project managers and a 2008 company study converge on this.',
            claimId: 'pilot_delivery-06',
            check: { statement: 'Time, cost and scope alone capture whether the client uses the deliverables of an IT project.', verdict: 'False' },
            badge: 'A 2021 review, 2008 and 2024 studies',
        },
        {
            heading: 'Criteria defined and measured against criteria left open',
            text: 'Does it help to write the criteria down? When companies define success criteria formally and then measure them, IT project outcomes improve and resources are used better. The row draws on an exploratory study of 36 Australian companies in 2008 and one 2018 implementation in a multinational. The evidence is correlational.',
            claimId: 'pilot_delivery-05',
            check: { statement: 'In a 2008 study of 36 companies, formal success criteria that were measured went with better outcomes.', verdict: 'True' },
            badge: '36 companies 2008, one 2018 case, correlational',
        },
        {
            heading: 'A pilot with a formal evaluation against one without',
            text: 'What happens to a pilot that nobody evaluates? When a pilot has no formal evaluation, its value is not shown to leaders or to users, and this blocks its continuation. The row draws on one 2025 hospital pilot that did not continue. It adds 23 public IT projects in 2023 that spent few resources to evaluate and document the benefits that they realized.',
            claimId: 'pilot_delivery-04',
            check: { statement: 'In one 2025 hospital pilot, the lack of a formal evaluation blocked its continuation.', verdict: 'True' },
            badge: 'One 2025 hospital pilot, 23 public projects',
        },
    ],
    detective: {
        heading: 'Detective case',
        case: 'A pilot ran for six months at a customer and met its dates and its budget. At the review, the customer leaders decided not to continue it. Find the most likely reason.',
        illustrative: true,
        clues: [
            { label: 'The dates and the budget', text: 'The pilot finished on time and under budget.' },
            { label: 'The system', text: 'The users reported no open faults at the end of the pilot.' },
            { label: 'The review pack', text: 'The pilot team brought a demo to the review, but no measured results against criteria agreed at the start.' },
            {
                label: 'The hospital pilot', claimId: 'pilot_delivery-04',
                text: 'In one 2025 hospital pilot, no formal evaluation meant that its value was not shown to leaders or users, and this blocked its continuation.',
            },
        ],
        suspects: ['A late or costly pilot', 'Open faults in the system', 'No formal evaluation to show its value'],
        culprit: 2,
        solution: 'No formal evaluation to show its value. The pilot was on time and under budget, which rules out cost and dates, and it had no open faults. The team brought a demo and no measured results. In one 2025 hospital pilot, the lack of a formal evaluation hid its value from leaders and users, and this blocked its continuation.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your pilot ends next month. The plan reports success because the team met its dates, its budget and its scope. Nobody set measurable criteria at the start, and the plan adds no evaluation at the end. What do you do?',
        hook: true,
        options: [
            {
                text: 'Report success on dates, budget and scope, because those define success.',
                claimId: 'pilot_delivery-06',
                feedback: 'The finding "Time, cost and scope against use by the client" rules this out.',
            },
            {
                text: 'Leave the criteria unwritten, because writing them down changes nothing.',
                claimId: 'pilot_delivery-05',
                feedback: 'The finding "Criteria defined and measured against criteria left open" rules this out.',
            },
            {
                text: 'Skip the evaluation, because a pilot that works speaks for itself.',
                claimId: 'pilot_delivery-04',
                feedback: 'The finding "A pilot with a formal evaluation against one without" rules this out.',
            },
            {
                text: 'Agree on measurable criteria with the customer, including use of what you deliver, and evaluate the pilot against them.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover estimates and scope negotiation, which the solution scoping ledger grades, or what happens after go-live.',
        seeLessonId: 'proofs-of-concept-that-stall',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.proofsOfConceptThatStall = {
    id: 'proofs-of-concept-that-stall',
    area: 'pilot_delivery',
    title: 'Proofs of concept that stall',
    claimIds: ['pilot_delivery-44', 'pilot_delivery-48', 'pilot_delivery-50', 'pilot_delivery-45'],
    headings: {
        idea: 'What Does the Demo Leave Behind?',
        show: 'Where Proofs of Concept Stop',
        apply: 'Running the Proof of Concept',
        close: 'Boss fight',
    },
    idea: 'Suppose that a customer asks you to build a proof of concept for a generative AI feature. The demo works, the room is happy, and someone quotes a figure on how many of these projects fail. Is that right, and what should the proof of concept leave behind? This lesson looks at proofs of concept and pilots, in studies from 2023 to 2026, several of them preprints.',
    show: {
        illustrative: false,
        alt: 'Most enterprise generative AI projects stay at the proof-of-concept stage, in 31 projects from 2025 and a 2026 preprint, with no systematic selection. The literature on proofs of concept describes their outcomes but rarely their process, and a proof of concept can drive an architectural decision without a durable record, in a 2026 preprint review. Practitioners do not agree on what a pilot must be, in qualitative answers to a 2023 survey.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Setting and year'],
            // QUIZ-992. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Proof of concept against production, for generative AI', 'Most enterprise generative AI projects stay at the proof-of-concept stage', '31 projects in 2025, a 2026 preprint'],
                ['Outcomes against process, in proof of concept research', 'Outcomes described, process rarely. A decision can leave no durable record', 'A 2026 systematic review, a preprint'],
                ['A production use case against use without time pressure', 'Practitioners do not agree on what a pilot must be', 'Qualitative answers, one 2023 survey'],
            ],
            claimIds: ['pilot_delivery-44', 'pilot_delivery-48', 'pilot_delivery-50'],
        },
    },
    // QUIZ-992. From the reader's own case (will it ship), to what a proof of concept leaves behind, to what a pilot must be.
    findings: [
        {
            heading: 'Proof of concept against production, for generative AI',
            text: 'How many enterprise generative AI projects get past the proof of concept? Most enterprise generative AI projects stay at the proof-of-concept stage. The row draws on 31 projects with first-hand access in 2025 and a 2026 synthesis of field studies, a preprint. The selection was not systematic, and the row gives no exact share.',
            claimId: 'pilot_delivery-44',
            check: { statement: 'Two sources from 2025 and 2026 found that most enterprise generative AI projects stay at proof of concept.', verdict: 'True' },
            badge: '31 projects in 2025, a 2026 preprint',
            withMyth: true,
        },
        {
            heading: 'Outcomes against process, in proof of concept research',
            text: 'What does the research say about how to run a proof of concept? The literature on proofs of concept describes their outcomes but rarely their process. A proof of concept can drive an architectural decision without leaving a durable record. The row is a 2026 systematic review of academic and grey literature, a preprint.',
            claimId: 'pilot_delivery-48',
            check: { statement: 'A 2026 review found that the literature on proofs of concept describes their process in detail.', verdict: 'False' },
            badge: 'A 2026 systematic review, a preprint',
        },
        {
            heading: 'A production use case against use without time pressure',
            text: 'Do practitioners agree on what a pilot must be? They do not. Some want a relevant production use case from the start, and others want productive use without time pressure. The row comes from qualitative answers in the 2023 survey on technology transfer in software engineering.',
            claimId: 'pilot_delivery-50',
            check: { statement: 'In a 2023 survey, practitioners agreed that a pilot must start with a production use case.', verdict: 'False' },
            badge: 'Qualitative answers, one 2023 survey',
        },
    ],
    myth: {
        claimId: 'pilot_delivery-45',
        heading: 'The myth of the 95 percent',
        text: 'The belief goes like this: 95 percent of enterprise generative AI pilots fail. The figure is widely repeated. Every returned paper traces it to one industry field report that the search did not return, and that report measured profit-and-loss impact, not failure. Another 2026 preprint cites a different figure, fewer than 20 percent reaching production.',
    },
    detective: {
        heading: 'Detective case',
        case: 'Two years ago, a proof of concept chose a vector database for a customer. Now a new engineer asks why that database was chosen, and nobody can answer. Find the most likely reason.',
        illustrative: true,
        clues: [
            { label: 'The team', text: 'Both engineers who ran the proof of concept still work at the customer, but they do not remember the reasons.' },
            { label: 'The design document', text: 'The design document names the database as a fixed choice that came from the proof of concept.' },
            { label: 'The repository', text: 'The repository of the proof of concept holds the code and a demo script, and no note on the alternatives or the reasons.' },
            {
                label: 'The review', claimId: 'pilot_delivery-48',
                text: 'A 2026 systematic review, a preprint, found that a proof of concept can drive an architectural decision without leaving a durable record.',
            },
        ],
        suspects: ['The engineers who chose it left the company', 'Nobody ever made the decision', 'The proof of concept drove the decision but left no record of it'],
        culprit: 2,
        solution: 'The proof of concept drove the decision but left no record of it. Both engineers still work there, which rules out a departure, and the design document names the choice, so someone made it. The repository holds no note on the reasons. A 2026 review, a preprint, found that a proof of concept can drive an architectural decision without a durable record.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'A customer asks for a proof of concept of a generative AI feature. Your plan expects the feature to reach production after the demo, and it keeps no record of the decisions that the proof of concept makes. It also assumes that the customer agrees with you on what the pilot must be. What do you do?',
        hook: true,
        options: [
            {
                text: 'Expect the feature to reach production after a good demo, because most proofs of concept do.',
                claimId: 'pilot_delivery-44',
                feedback: 'The finding "Proof of concept against production, for generative AI" rules this out.',
            },
            {
                text: 'Keep no record of the decisions, because the code of the proof of concept shows them.',
                claimId: 'pilot_delivery-48',
                feedback: 'The finding "Outcomes against process, in proof of concept research" rules this out.',
            },
            {
                text: 'Assume that the customer wants the same kind of pilot as you, because practitioners agree on what a pilot is.',
                claimId: 'pilot_delivery-50',
                feedback: 'The finding "A production use case against use without time pressure" rules this out.',
            },
            {
                text: 'Plan the path to production from the start, record each decision that the proof of concept drives, and agree with the customer on what the pilot must be.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover whether the main barrier for generative AI pilots is the organization or the model, which the research contests.',
        seeLessonId: 'from-prototype-to-production',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.fromPrototypeToProduction = {
    id: 'from-prototype-to-production',
    area: 'pilot_delivery',
    title: 'From prototype to production',
    claimIds: ['pilot_delivery-40', 'pilot_delivery-41', 'pilot_delivery-42', 'pilot_delivery-43'],
    headings: {
        idea: 'How Far Is the Notebook From Production?',
        show: 'What Stands Between a Prototype and Production',
        apply: 'Budgeting the Move',
        close: 'Boss fight',
    },
    idea: 'Suppose that a data scientist at the customer hands you a notebook that trains a model and gives good results. The sponsor wants it in production next month, and the plan is to tidy the code and deploy it. How much work sits between that notebook and a production system? This lesson looks at the move of machine learning into production, in studies from 2022 to 2026.',
    show: {
        illustrative: false,
        alt: 'Practitioners meet problems at every stage of moving machine learning into production, not at one bottleneck, in a 2022 case survey, a 2023 meta-summary of 50 papers and a 2023 MLOps review. Practitioners name the architecture of production infrastructure and integration with legacy applications as problems, in a 2024 survey of 188 respondents and the 2022 case survey. Moving a notebook prototype to production repays a debt that the notebook format makes unavoidable, so a plan that budgets only for code restructuring underestimates the work, in one 2026 study of 13 practitioners.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Setting and year'],
            // QUIZ-992. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['One bottleneck against problems at every stage', 'Problems at every stage of the move, not at one bottleneck', 'Case survey 2022, 50 papers, MLOps review'],
                ['Production infrastructure and legacy applications', 'Infrastructure architecture and legacy integration named as problems', '188 respondents 2024, 2022 case survey'],
                ['Code cleanup against the debt of the notebook', 'A budget for code restructuring alone underestimates the work', 'One 2026 study, 13 practitioners'],
            ],
            claimIds: ['pilot_delivery-40', 'pilot_delivery-41', 'pilot_delivery-42'],
        },
    },
    // QUIZ-992. From the reader's own case (where the problems sit), to which problems, to the budget for the move.
    findings: [
        {
            heading: 'One bottleneck against problems at every stage',
            text: 'Where do the problems of a machine learning deployment sit? Practitioners meet problems at every stage of moving machine learning into production, not at one bottleneck. The row draws on a 2022 survey of published deployment cases, a 2023 meta-summary of 50 papers that covers over 4,758 practitioners, and a 2023 MLOps review with expert interviews.',
            claimId: 'pilot_delivery-40',
            check: { statement: 'Studies from 2022 and 2023 found one main bottleneck in moving machine learning into production.', verdict: 'False' },
            badge: 'Case survey 2022, 50 papers, MLOps review',
        },
        {
            heading: 'Production infrastructure and legacy applications',
            text: 'Which problems do practitioners name? Practitioners name the architecture of production infrastructure and integration with legacy applications as problems of machine learning deployment. The row draws on 188 respondents in 25 countries in 2024 and on the 2022 case survey.',
            claimId: 'pilot_delivery-41',
            check: { statement: 'In a 2024 survey of 188 respondents, integration with legacy applications was named as a deployment problem.', verdict: 'True' },
            badge: '188 respondents 2024, 2022 case survey',
        },
        {
            heading: 'Code cleanup against the debt of the notebook',
            text: 'Is the move from a notebook a matter of tidying the code? Moving a notebook prototype to production repays a debt that the notebook format makes unavoidable. So a plan that budgets only for code restructuring underestimates the work. The row is one qualitative study of 13 machine learning practitioners, from 2026.',
            claimId: 'pilot_delivery-42',
            check: { statement: 'A 2026 study of 13 practitioners found that a code cleanup budget covers the move from a notebook.', verdict: 'False' },
            badge: 'One 2026 study, 13 practitioners',
            withMyth: true,
        },
    ],
    myth: {
        claimId: 'pilot_delivery-43',
        heading: 'The myth of the code cleanup',
        text: 'The belief goes like this: turning a working prototype into a production system is mostly a cleanup of its code. We searched the research for this belief and found it contradicted. Much of the work is new infrastructure that replaces the oversight the notebook gave, and problems arise at every deployment stage.',
    },
    detective: {
        heading: 'Detective case',
        case: 'A team planned two weeks to move a customer notebook model to production, all of it for code restructuring. Ten weeks later, the model is still not live. Find the most likely reason.',
        illustrative: true,
        clues: [
            { label: 'The code', text: 'The restructured code passed review in the first two weeks.' },
            { label: 'The model', text: 'The accuracy met the agreed target at every test.' },
            { label: 'The open tasks', text: 'The open tasks are a serving platform, monitoring and an interface to the customer billing system.' },
            {
                label: 'The notebook study', claimId: 'pilot_delivery-42',
                text: 'In one 2026 study of 13 practitioners, a plan that budgets only for code restructuring underestimated the move of a notebook prototype to production.',
            },
        ],
        suspects: ['Poor code from the data scientist', 'A model that was not accurate enough', 'A plan that budgeted only for code restructuring'],
        culprit: 2,
        solution: 'A plan that budgeted only for code restructuring. The code passed review in two weeks, and the model met its target. The open tasks are infrastructure and a legacy interface, not code. In one 2026 study of 13 practitioners, a plan that budgets only for code restructuring underestimates the work.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'A customer data scientist hands you a notebook model. Your plan budgets two weeks to tidy the code, and it expects one bottleneck, the model accuracy. It leaves out the connection to the customer legacy applications. What do you do?',
        hook: true,
        options: [
            {
                text: 'Plan for one bottleneck and fix it, because deployment problems sit in one place.',
                claimId: 'pilot_delivery-40',
                feedback: 'The finding "One bottleneck against problems at every stage" rules this out.',
            },
            {
                text: 'Leave the legacy connection for later, because practitioners do not name it as a problem.',
                claimId: 'pilot_delivery-41',
                feedback: 'The finding "Production infrastructure and legacy applications" rules this out.',
            },
            {
                text: 'Budget only for the code cleanup, because the notebook already works.',
                claimId: 'pilot_delivery-42',
                feedback: 'The finding "Code cleanup against the debt of the notebook" rules this out.',
            },
            {
                text: 'Budget for the infrastructure and the legacy connections as well as the code, and expect problems at every stage.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover release practice, which the devops ledger grades, or applications built from prompts, which Vibe Coding grades.',
        seeLessonId: 'after-go-live',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.afterGoLive = {
    id: 'after-go-live',
    area: 'pilot_delivery',
    title: 'After go-live',
    claimIds: ['pilot_delivery-08', 'pilot_delivery-10', 'pilot_delivery-11', 'pilot_delivery-09'],
    headings: {
        idea: 'Does the Work End at Launch?',
        show: 'What Happens After Go-Live',
        apply: 'Planning Past the Launch',
        close: 'Boss fight',
    },
    idea: 'Suppose that the system went live last week, and the launch went well. The project team has another customer waiting, and the plan says that the work ends at go-live. When do the benefits arrive, and who is there when they do? This lesson looks at enterprise systems after go-live, in studies from 2009 to 2026.',
    show: {
        illustrative: false,
        alt: 'The benefits of an enterprise system arrive long after go-live: four companies took on average 18.5 months to realize them, after a drop in performance in the first months, in 24 months of ERP data from 2026. Continuous improvement and ongoing organizational support after go-live predict the performance of an enterprise system, in ERP surveys from Korea in 2013 and Saudi SMEs in 2022. Learning by users after implementation raises their use of the system and its impact on their work, in self-reported studies of 812 and 659 ERP users.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Setting and year'],
            // QUIZ-992. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Go-live against the benefits', '18.5 months on average to realize the benefits, after a drop in performance', 'Four ERP companies, 24 months, 2026'],
                ['Support after go-live against none', 'Continuous improvement and ongoing support predicted performance', 'ERP surveys, Korea 2013, Saudi SMEs 2022'],
                ['Users who keep learning', 'Learning after implementation raised use and impact on work', '812 and 659 ERP users, self-reported'],
            ],
            claimIds: ['pilot_delivery-08', 'pilot_delivery-10', 'pilot_delivery-11'],
        },
    },
    // QUIZ-992. From the reader's own case (when the benefits arrive), to the support after launch, to what users do then.
    findings: [
        {
            heading: 'Go-live against the benefits',
            text: 'When do the benefits of a new enterprise system arrive? They arrive long after go-live. In the row, four companies took on average 18.5 months to realize them, after a drop in performance in the first months. The row draws on 24 months of KPI data from four companies with ERP systems in 2026, and Korean firms in 2013 also failed to gain benefit after go-live regardless of initial success.',
            claimId: 'pilot_delivery-08',
            check: { statement: 'In a 2026 ERP study, performance rose in the first months after go-live.', verdict: 'False' },
            badge: 'Four ERP companies, 24 months, 2026',
            withMyth: true,
        },
        {
            heading: 'Support after go-live against none',
            text: 'Does the work after go-live matter? Continuous improvement and ongoing organizational support after go-live predict the performance of an enterprise system. The row draws on ERP systems in Korea in 2013 and in Saudi SMEs with 177 users in 2022. Both are surveys with PLS models, so they show prediction, not cause.',
            claimId: 'pilot_delivery-10',
            check: { statement: 'In 2013 and 2022 surveys, ongoing support after go-live predicted ERP performance.', verdict: 'True' },
            badge: 'ERP surveys, Korea 2013, Saudi SMEs 2022',
        },
        {
            heading: 'Users who keep learning',
            text: 'What do users do after the launch? Learning by users after implementation raises how much they use the system and its impact on their work. The row draws on 812 ERP users in 2009 and 659 in 2011, from one research group. The data is self-reported.',
            claimId: 'pilot_delivery-11',
            check: { statement: 'In two self-reported ERP studies, learning after implementation raised use of the system.', verdict: 'True' },
            badge: '812 and 659 ERP users, self-reported',
        },
    ],
    myth: {
        claimId: 'pilot_delivery-09',
        heading: 'The myth of go-live as the finish line',
        text: 'The belief goes like this: go-live is the end of a delivery, and the project team can leave once the system is live. We searched the research for this belief and found it contradicted. Benefits took 18.5 months on average, post-implementation effort predicted performance, and users kept learning after go-live. Support teams stayed dependent on the project team long after the project closed.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'Four companies with new ERP systems, in a 2026 study: on average, how many months did they take to realize the benefits?',
                min: 0, max: 36, low: 18.5, high: 18.5, unit: ' months', claimId: 'pilot_delivery-08',
                reveal: 'On average, the four companies took 18.5 months to realize the benefits.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'A customer system went live last week. Your plan moves the whole project team to the next customer this week, reports the benefits at the one-month review, and ends user training at launch. What do you do?',
        hook: true,
        options: [
            {
                text: 'Report the benefits at the one-month review, because they show soon after go-live.',
                claimId: 'pilot_delivery-08',
                feedback: 'The finding "Go-live against the benefits" rules this out.',
            },
            {
                text: 'Move the whole team on now, because support after go-live does not change the result.',
                claimId: 'pilot_delivery-10',
                feedback: 'The finding "Support after go-live against none" rules this out.',
            },
            {
                text: 'End user training at launch, because users learn what they need before go-live.',
                claimId: 'pilot_delivery-11',
                feedback: 'The finding "Users who keep learning" rules this out.',
            },
            {
                text: 'Plan support and user learning after go-live, and measure the benefits over many months, not weeks.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how the system is released, which the devops ledger grades, or how knowledge moves to the support team.',
        seeLessonId: 'bringing-the-receivers-in-early',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.bringingTheReceiversInEarly = {
    id: 'bringing-the-receivers-in-early',
    area: 'pilot_delivery',
    title: 'Bringing the receivers in early',
    claimIds: ['pilot_delivery-12', 'pilot_delivery-14', 'pilot_delivery-17', 'pilot_delivery-13'],
    headings: {
        idea: 'Who Should Be in the Room While You Build?',
        show: 'What the Receiving Side Adds',
        apply: 'Inviting the Receivers',
        close: 'Boss fight',
    },
    idea: 'Suppose that you build a system for a customer, and their own team will maintain it after you leave. The users are busy, the maintainers are on another project, and the plan is to meet both at the handover. Who should be in the room while you build? This lesson looks at the people who receive a system, in studies from 1984 to 2014.',
    show: {
        illustrative: false,
        alt: 'User participation in development has a small to moderate positive effect on system success, stronger on attitudes and satisfaction than on productivity, in meta-analyses of 25 and 82 studies and a review of 87 studies. Including the maintenance staff in the development process improves a software handover, in 30 agile teams in 2013 and one ABB case. In a handover, receiving teams find the largest gaps in the usefulness of design and requirements documentation, in the same 30 agile teams, and one ABB case found the transferred documentation lacking.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Setting and year'],
            // QUIZ-992. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Users who take part against users who do not', 'A small to moderate positive effect, stronger on attitudes and satisfaction than on productivity', 'Meta-analyses of 25 and 82 studies'],
                ['Maintainers in the build against maintainers at the end', 'Including maintenance staff in development improves the handover', '30 agile teams 2013, one ABB case'],
                ['Design documents against other documents', 'The largest gaps in usefulness are in design and requirements documentation', 'Same 30 agile teams, one ABB case'],
            ],
            claimIds: ['pilot_delivery-12', 'pilot_delivery-14', 'pilot_delivery-17'],
        },
    },
    // QUIZ-992. From the reader's own case (the users), to the maintainers, to the documents that they receive.
    findings: [
        {
            heading: 'Users who take part against users who do not',
            text: 'Does it help to bring users into the build? User participation in development has a small to moderate positive effect on system success. The effect is stronger on attitudes and satisfaction than on productivity. The row draws on meta-analyses of 25 and 82 studies, a review of 87 studies in which 52 were positive, 12 negative and 23 uncertain, and a meta-analysis of structural models.',
            claimId: 'pilot_delivery-12',
            check: { statement: 'Meta-analyses found that user participation in development had a large effect on productivity.', verdict: 'False' },
            badge: 'Meta-analyses of 25 and 82 studies',
            withMyth: true,
        },
        {
            heading: 'Maintainers in the build against maintainers at the end',
            text: 'What about the team that maintains the system later? Including the maintenance staff in the development process improves a software handover. The row draws on 30 agile teams in 2013 and one case at ABB in 2014, which advised naming the maintenance staff as early as possible.',
            claimId: 'pilot_delivery-14',
            check: { statement: 'A 2013 study of 30 agile teams found that including maintenance staff in development improves a handover.', verdict: 'True' },
            badge: '30 agile teams 2013, one ABB case',
        },
        {
            heading: 'Design documents against other documents',
            text: 'Which documents let the receiving team down? In a handover, receiving teams find the largest gaps in the usefulness of design and requirements documentation. The row draws on the same 30 agile teams in 2013. One ABB case also found the transferred documentation lacking.',
            claimId: 'pilot_delivery-17',
            check: { statement: 'In a 2013 study, receiving teams found the largest gaps in design and requirements documentation.', verdict: 'True' },
            badge: 'Same 30 agile teams, one ABB case',
        },
    ],
    myth: {
        claimId: 'pilot_delivery-13',
        heading: 'The myth of participation alone',
        text: 'The belief goes like this: extensive user participation is enough by itself to make a system succeed. We searched the research for this belief and found it contradicted. Participation alone is not sufficient, and it is a double-edged sword that causes problems when it is not managed. A 1984 review found its benefits not convincingly shown.',
    },
    detective: {
        heading: 'Detective case',
        case: 'A customer team took over a system from your company last quarter. They now spend most of their time asking your engineers where the design decisions are written down. Find the most likely reason.',
        illustrative: true,
        clues: [
            { label: 'The skills', text: 'The customer engineers maintain three other systems in the same language.' },
            { label: 'The defects', text: 'The defect count since the handover is the lowest of the five systems that they maintain.' },
            { label: 'The timeline', text: 'The customer maintainers first saw the system in the handover week.' },
            {
                label: 'The agile teams', claimId: 'pilot_delivery-17',
                text: 'In a 2013 study of 30 agile teams, receiving teams found the largest gaps in the usefulness of design and requirements documentation.',
            },
        ],
        suspects: ['The customer engineers do not know the language', 'The system has more defects than their other systems', 'The maintainers joined only at the handover, and the design documents have gaps'],
        culprit: 2,
        solution: 'The maintainers joined only at the handover, and the design documents have gaps. The engineers maintain three systems in the same language, and this system has the fewest defects. They first saw the system in the handover week. In a 2013 study of 30 agile teams, receiving teams found the largest gaps in design and requirements documentation.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'You build a system for a customer, and their team will maintain it. The plan expects user workshops to raise productivity a lot. It meets the maintainers only at the handover, and it hands over the design documents as they are. What do you do?',
        hook: true,
        options: [
            {
                text: 'Count on user workshops to raise productivity by a large amount.',
                claimId: 'pilot_delivery-12',
                feedback: 'The finding "Users who take part against users who do not" rules this out.',
            },
            {
                text: 'Meet the maintainers only at the handover, because they take over at the end.',
                claimId: 'pilot_delivery-14',
                feedback: 'The finding "Maintainers in the build against maintainers at the end" rules this out.',
            },
            {
                text: 'Hand over the design documents as they are, because receiving teams find them the most useful.',
                claimId: 'pilot_delivery-17',
                feedback: 'The finding "Design documents against other documents" rules this out.',
            },
            {
                text: 'Bring the users and the customer maintainers in during the build, and check that the design documents answer their questions.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover how requirements are elicited from users, which the customer discovery ledger grades.',
        seeLessonId: 'what-a-handover-loses',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.whatAHandoverLoses = {
    id: 'what-a-handover-loses',
    area: 'pilot_delivery',
    title: 'What a handover loses',
    claimIds: ['pilot_delivery-15', 'pilot_delivery-16', 'pilot_delivery-49'],
    headings: {
        idea: 'What Got Lost Between the Teams?',
        show: 'The Problems and the Gaps',
        apply: 'Planning the Handover',
        close: 'Boss fight',
    },
    idea: 'Suppose that you hand a system to a new team, and a month later they call with questions that your documents were meant to answer. Something got lost between the two teams. What gets lost in a handover, and how sure is the research? This lesson looks at software handover, in studies from 2010 to 2026.',
    show: {
        illustrative: false,
        alt: 'The core problems of a software handover are insufficient system knowledge, missing domain knowledge, insufficient communication, inadequate documentation and changes that are hard to track, in five IT organizations in 2010, extended to 61 companies. Software handover is under-researched, with no current process model and no measurement of information loss, in a 2013 thesis and a 2026 preprint review. The causal link between the quality of a handoff and later scope drift is weakly established, in a 2026 preprint review.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Setting and year'],
            // QUIZ-992. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Five core problems of a handover', 'System knowledge, domain knowledge, communication, documentation and changes that are hard to track', 'Five organizations 2010, then 61 companies'],
                ['A process model against none', 'No current process model, and no measurement of information loss', 'A 2013 thesis, a 2026 preprint review'],
                ['Handoff quality against scope drift', 'The causal link is weakly established', 'A 2026 systematic review, a preprint'],
            ],
            claimIds: ['pilot_delivery-15', 'pilot_delivery-16', 'pilot_delivery-49'],
        },
    },
    // QUIZ-992. From the reader's own case (what went wrong), to what the research does not yet know.
    findings: [
        {
            heading: 'Five core problems of a handover',
            text: 'What goes wrong when a system changes hands? The core problems of a software handover are insufficient system knowledge, missing domain knowledge, insufficient communication, inadequate documentation and changes that are hard to track. The row draws on five IT organizations in 2010, extended to 61 companies by the same group. One ABB case adds that maintenance was not planned for.',
            claimId: 'pilot_delivery-15',
            check: { statement: 'A 2010 study of five IT organizations named missing domain knowledge as a core problem of a software handover.', verdict: 'True' },
            badge: 'Five organizations 2010, then 61 companies',
        },
        {
            heading: 'A process model against none',
            text: 'Is there a tested process for a handover? Software handover is under-researched: no current process model and no measurement of information loss exist. The row draws on a 2013 thesis over 61 companies and a 2026 systematic review of 48 studies, a preprint.',
            claimId: 'pilot_delivery-16',
            check: { statement: 'A 2026 review found a current process model for software handover.', verdict: 'False' },
            badge: 'A 2013 thesis, a 2026 preprint review',
        },
        {
            heading: 'Handoff quality against scope drift',
            text: 'Does a poor handoff cause scope drift later? The causal link between the quality of a handoff and later scope drift is weakly established. The row is a 2026 systematic review of 48 studies, a preprint. It is a statement about the literature, not a finding that the link is absent.',
            claimId: 'pilot_delivery-49',
            check: { statement: 'A 2026 review found the causal link between handoff quality and scope drift strongly established.', verdict: 'False' },
            badge: 'A 2026 systematic review, a preprint',
        },
    ],
    detective: {
        heading: 'Detective case',
        case: 'A customer team took over a system three months ago. Each week, a change that your team made late in the project breaks something, and the customer team cannot tell why the change was made. Find the most likely reason.',
        illustrative: true,
        clues: [
            { label: 'The team', text: 'The customer team passed the same technical training as your engineers.' },
            { label: 'The tests', text: 'Test coverage is high, and the tests catch each break before a release.' },
            { label: 'The change log', text: 'The late changes went in with commit messages such as "fix" and no link to a ticket.' },
            {
                label: 'The handover studies', claimId: 'pilot_delivery-15',
                text: 'Studies of five IT organizations in 2010, extended to 61 companies, named changes that are hard to track as a core problem of a software handover.',
            },
        ],
        suspects: ['The customer team lacks the skills', 'The system has poor test coverage', 'Changes that are hard to track'],
        culprit: 2,
        solution: 'Changes that are hard to track. The customer team had the same training, which rules out skill, and the tests catch each break, which rules out coverage. The late changes carry no reason and no ticket. A 2010 study of five IT organizations, extended to 61 companies, named changes that are hard to track as a core problem of a software handover.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'You prepare a handover to a customer team. The plan follows a handover process model from the research, it treats documentation as the only risk, and it promises the sponsor that a good handoff prevents later scope drift. What do you do?',
        hook: true,
        options: [
            {
                text: 'Treat documentation as the only risk of the handover.',
                claimId: 'pilot_delivery-15',
                feedback: 'The finding "Five core problems of a handover" rules this out.',
            },
            {
                text: 'Follow a tested handover process model from the research.',
                claimId: 'pilot_delivery-16',
                feedback: 'The finding "A process model against none" rules this out.',
            },
            {
                text: 'Promise the sponsor that a good handoff prevents later scope drift.',
                claimId: 'pilot_delivery-49',
                feedback: 'The finding "Handoff quality against scope drift" rules this out.',
            },
            {
                text: 'Plan for each core handover problem, and tell the sponsor that the research on handover is thin.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover the mechanisms that move knowledge to the new team.',
        seeLessonId: 'what-the-next-team-reads',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.whatTheNextTeamReads = {
    id: 'what-the-next-team-reads',
    area: 'pilot_delivery',
    title: 'What the next team reads',
    claimIds: ['pilot_delivery-27', 'pilot_delivery-32', 'pilot_delivery-35'],
    headings: {
        idea: 'Does Anyone Open the Manual?',
        show: 'What the Receiving Team Uses',
        apply: 'Choosing What to Hand Over',
        close: 'Boss fight',
    },
    idea: 'Suppose that your team writes a large set of documents for the handover. Months later, you learn that the customer engineers read the code first and the documents last. Which artefacts does the next team use, and what makes a document useful? This lesson looks at what receiving teams read, in studies from 2002 to 2022.',
    show: {
        illustrative: false,
        alt: 'During maintenance, engineers prefer source code as their information source and consult technical documentation least, in one industrial case from 2014. Practitioners rank up-to-dateness among the most important qualities of documentation, but they also say that outdated documents still work, in 48 professionals in 2002 and one 2014 case. The artefacts that carry the most knowledge across a handover from design to implementation are the service vision, the product backlog and the concept or prototype, in a 2022 review of 41 studies.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Setting and year'],
            // QUIZ-992. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Source code against technical documentation', 'Source code preferred, technical documentation consulted least', 'One industrial case, 2014'],
                ['Up-to-date documents against outdated ones', 'Up-to-dateness ranked among the most important qualities, yet outdated documents still work', '48 professionals 2002, one 2014 case'],
                ['The artefacts that carry the most knowledge', 'The service vision, the product backlog and the concept or prototype', 'A 2022 review of 41 studies'],
            ],
            claimIds: ['pilot_delivery-27', 'pilot_delivery-32', 'pilot_delivery-35'],
        },
    },
    // QUIZ-992. From the reader's own case (what engineers open), to what makes a document useful, to the artefacts that carry most.
    findings: [
        {
            heading: 'Source code against technical documentation',
            text: 'What does an engineer open first during maintenance? During maintenance, engineers prefer source code as their information source and consult technical documentation least. The row is one industrial case from 2014, with 55 documents, 1,630 revisions and 25 staff.',
            claimId: 'pilot_delivery-27',
            check: { statement: 'In one 2014 industrial case, engineers consulted technical documentation most during maintenance.', verdict: 'False' },
            badge: 'One industrial case, 2014',
        },
        {
            heading: 'Up-to-date documents against outdated ones',
            text: 'What do practitioners value most in a document? Practitioners rank up-to-dateness among the most important qualities of documentation, but they also say that outdated documents still work. The row draws on 48 professionals in 2002. It also draws on one industrial case in 2014, where up-to-date information, accuracy and precision had the highest impact on usefulness.',
            claimId: 'pilot_delivery-32',
            check: { statement: 'In a 2002 study, practitioners said that outdated documents are of no use.', verdict: 'False' },
            badge: '48 professionals 2002, one 2014 case',
        },
        {
            heading: 'The artefacts that carry the most knowledge',
            text: 'Which artefacts carry the most knowledge across a handover? From design to implementation, they are the service vision, the product backlog and the concept or prototype. The row is a 2022 systematic review of 41 studies on service design handover. It covers a handover from design to implementation, not one from a vendor to a customer.',
            claimId: 'pilot_delivery-35',
            check: { statement: 'A 2022 review named the product backlog among the artefacts that carry the most handover knowledge.', verdict: 'True' },
            badge: 'A 2022 review of 41 studies',
        },
    ],
    detective: {
        heading: 'Detective case',
        case: 'Your team handed a customer team a 200-page design manual and the repository. A survey a month later says that the manual is rarely opened. Find the most likely reason.',
        illustrative: true,
        clues: [
            { label: 'The manual date', text: 'The manual was updated in the last week of the project, and it matches the code.' },
            { label: 'The delivery', text: 'Each customer engineer signed for a copy of the manual.' },
            { label: 'The survey answers', text: 'Most engineers say that they open the code first when they need to understand a feature.' },
            {
                label: 'The industrial case', claimId: 'pilot_delivery-27',
                text: 'In one industrial case in 2014, engineers preferred source code as their information source during maintenance and consulted technical documentation least.',
            },
        ],
        suspects: ['The manual is out of date', 'The customer team never received the manual', 'Engineers in maintenance prefer the source code to documents'],
        culprit: 2,
        solution: 'Engineers in maintenance prefer the source code to documents. The manual is current, which rules out age, and each engineer signed for a copy. The engineers say that they open the code first. In one 2014 industrial case, engineers preferred source code and consulted technical documentation least.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'You hand a system to a customer team. The plan puts most effort into a long manual, it deletes any document that is not fully current, and it leaves the product backlog and the prototype out of the handover. What do you do?',
        hook: true,
        options: [
            {
                text: 'Put most of the effort into the manual, because engineers read documents first.',
                claimId: 'pilot_delivery-27',
                feedback: 'The finding "Source code against technical documentation" rules this out.',
            },
            {
                text: 'Delete any document that is not fully current, because practitioners say that outdated documents do not work.',
                claimId: 'pilot_delivery-32',
                feedback: 'The finding "Up-to-date documents against outdated ones" rules this out.',
            },
            {
                text: 'Leave the backlog and the prototype out, because they carry little knowledge.',
                claimId: 'pilot_delivery-35',
                feedback: 'The finding "The artefacts that carry the most knowledge" rules this out.',
            },
            {
                text: 'Hand over readable code, the backlog and the prototype, keep the key documents current, and keep older documents that still help.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover code comments and readability, which the code quality ledger grades.',
        seeLessonId: 'how-knowledge-moves',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.howKnowledgeMoves = {
    id: 'how-knowledge-moves',
    area: 'pilot_delivery',
    title: 'How knowledge moves',
    claimIds: ['pilot_delivery-18', 'pilot_delivery-19', 'pilot_delivery-21', 'pilot_delivery-20'],
    headings: {
        idea: 'Is a Good Document Enough?',
        show: 'How a New Team Learns a System',
        apply: 'Moving the Knowledge',
        close: 'Boss fight',
    },
    idea: 'Suppose that the handover document is finished, and it is the best that your team has written. The customer team will read it, and then your engineers will leave. Is a good document enough to move a system to a new team? This lesson looks at how knowledge moves to a new team, in studies from 2010 to 2022.',
    show: {
        illustrative: false,
        alt: 'The most critical knowledge in a maintenance transfer is knowledge of the software itself, and engineers acquire it through guided learning tasks on real work with direction from experts, in five transfers at one Swiss bank in 2020. Of three transfer mechanisms, observation gave better transition performance than training, and training better than a manual, in laboratory experiments in one 2010 dissertation. Knowledge transfer after a project needs both formal and informal mechanisms, and without people who move between teams the support team stays dependent on the project team, in three ERP cases in 2022 and a 2021 model.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Setting and year'],
            // QUIZ-992. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Guided tasks against reading', 'Software knowledge is the most critical, acquired through guided tasks on real work', 'Five transfers at one Swiss bank, 2020'],
                ['Observation against training against a manual', 'Observation did better than training, and training better than a manual', 'Laboratory experiments, one 2010 dissertation'],
                ['Documents and people together', 'Formal and informal mechanisms both needed. Without people who move, the support team stays dependent', 'Three ERP cases 2022, a 2021 model'],
            ],
            claimIds: ['pilot_delivery-18', 'pilot_delivery-19', 'pilot_delivery-21'],
        },
    },
    // QUIZ-992. From the reader's own case (which knowledge matters), to which mechanism works, to documents and people together.
    findings: [
        {
            heading: 'Guided tasks against reading',
            text: 'Which knowledge matters most in a transfer, and how do engineers get it? The most critical knowledge in a maintenance transfer is knowledge of the software itself. Engineers acquire it through guided learning tasks on real work, with direction from experts. The row draws on five transfers at one Swiss bank in 2020, and laboratory experiments agree that people learn best by observation.',
            claimId: 'pilot_delivery-18',
            check: { statement: 'In five transfers at one Swiss bank, engineers acquired software knowledge through guided tasks on real work.', verdict: 'True' },
            badge: 'Five transfers at one Swiss bank, 2020',
        },
        {
            heading: 'Observation against training against a manual',
            text: 'Which way of passing on knowledge works best? Of three transfer mechanisms, observation gave better transition performance than training, and training better than a manual. Codification and task complexity moderated the effect. The row is laboratory experiments in one 2010 dissertation, built on a longitudinal field study.',
            claimId: 'pilot_delivery-19',
            check: { statement: 'In 2010 laboratory experiments, a manual gave better transition performance than observation.', verdict: 'False' },
            badge: 'Laboratory experiments, one 2010 dissertation',
        },
        {
            heading: 'Documents and people together',
            text: 'If documents carry the technical knowledge, what else does a transfer need? Knowledge transfer after a project needs both formal and informal mechanisms. Documents are the main carrier of technical knowledge, but without people who move between teams, the support team stays dependent on the project team. The row draws on three ERP cases in 2022 and a 2021 model with preliminary confirmation in large enterprise system projects.',
            claimId: 'pilot_delivery-21',
            check: { statement: 'In three 2022 ERP cases, documents alone ended the dependence of the support team on the project team.', verdict: 'False' },
            badge: 'Three ERP cases 2022, a 2021 model',
            withMyth: true,
        },
    ],
    myth: {
        claimId: 'pilot_delivery-20',
        heading: 'The myth of the complete handover document',
        text: 'The belief goes like this: a complete handover document is enough to transfer a system to a new team. We searched the research for this belief and found it contradicted. Software knowledge came from guided tasks, a manual was the weakest mechanism tested, and support teams stayed dependent on the project team despite documents. A 2021 model treats documents and personal interaction as co-agents.',
    },
    detective: {
        heading: 'Detective case',
        case: 'Your team handed over a system with a complete document set and two days of classroom training, then left. Three months on, the customer support team still calls your engineers for most fixes. Find the most likely reason.',
        illustrative: true,
        clues: [
            { label: 'The document audit', text: 'An audit found the document set complete and current.' },
            { label: 'The extra training', text: 'The customer team took two more days of classroom training last month, and the calls did not drop.' },
            { label: 'The handover plan', text: 'No engineer from either team worked in the other team, and the customer engineers fixed no real issue before the handover.' },
            {
                label: 'The ERP cases', claimId: 'pilot_delivery-21',
                text: 'In three ERP cases in 2022, without people who move between teams, the support team stayed dependent on the project team.',
            },
        ],
        suspects: ['The documents were incomplete', 'The customer team had too little classroom training', 'No one moved between the teams, and no one learned the software on real work'],
        culprit: 2,
        solution: 'No one moved between the teams, and no one learned the software on real work. The audit found the documents complete, and more classroom training did not reduce the calls. In three 2022 ERP cases, without people who move between teams, the support team stayed dependent on the project team.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'You plan the transfer of a system to a customer team. The plan is a complete manual, then a week of classroom training away from real work, and your engineers leave on the same day. What do you do?',
        hook: true,
        options: [
            {
                text: 'Teach the software in the classroom, away from real work, because that is where software knowledge comes from.',
                claimId: 'pilot_delivery-18',
                feedback: 'The finding "Guided tasks against reading" rules this out.',
            },
            {
                text: 'Rely on the manual as the main way to pass on how the software works.',
                claimId: 'pilot_delivery-19',
                feedback: 'The finding "Observation against training against a manual" rules this out.',
            },
            {
                text: 'Have your engineers leave on the day of the handover, because the documents carry what the team needs.',
                claimId: 'pilot_delivery-21',
                feedback: 'The finding "Documents and people together" rules this out.',
            },
            {
                text: 'Give the customer engineers guided tasks on real work with your experts, and keep people moving between the teams for a time.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover AI explanations as an onboarding aid, which AI-Assisted Workflow grades, or a transfer between two vendors.',
        seeLessonId: 'a-transition-between-vendors',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.aTransitionBetweenVendors = {
    id: 'a-transition-between-vendors',
    area: 'pilot_delivery',
    title: 'A transition between vendors',
    claimIds: ['pilot_delivery-22', 'pilot_delivery-23', 'pilot_delivery-24'],
    headings: {
        idea: 'Who Holds the Knowledge Now?',
        show: 'What Decides a Transition',
        apply: 'Running the Transition',
        close: 'Boss fight',
    },
    idea: 'Suppose that a customer moves a system from another vendor to your team. The outgoing team still holds most of what there is to know, and its contract ends soon. What decides whether the transition goes well? This lesson looks at the transition phase of IT outsourcing, in studies from 2009 to 2020.',
    show: {
        illustrative: false,
        alt: 'Knowledge transfer is the hardest part of an IT outsourcing transition, and with transition governance it matters more to transition performance than planning or the retained organization, in an offshore engagement from 2011, a four-year case from 2018 and a 2020 review chapter. A transition moves through distinct phases, and the knowledge at risk and the decisions needed change from phase to phase, in cases from 2009 and 2018. When a client switches vendors, opportunism by the outgoing vendor threatens the transition, and the relationship between the vendors moderates it, in three projects in 2020.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Setting and year'],
            // QUIZ-992. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Knowledge transfer against planning', 'Knowledge transfer is the hardest part, and with governance it matters more than planning', 'Offshore cases 2011 and 2018, a review'],
                ['One plan against a plan for each phase', 'Distinct phases, with different knowledge at risk and decisions in each', 'Two long cases, 2009 and 2018'],
                ['The outgoing vendor and the incoming one', 'Opportunism by the outgoing vendor threatens the transition, moderated by the vendor relationship', 'Three projects, 22 interviews, 2020'],
            ],
            claimIds: ['pilot_delivery-22', 'pilot_delivery-23', 'pilot_delivery-24'],
        },
    },
    // QUIZ-992. From the reader's own case (what matters most), to how a transition changes, to the outgoing vendor.
    findings: [
        {
            heading: 'Knowledge transfer against planning',
            text: 'Which part of a transition is the hardest? Knowledge transfer is the hardest part of an IT outsourcing transition. With transition governance, it matters more to transition performance than planning or the retained organization. The row draws on one global offshore engagement with 25 interviews in 2011, a four-year case in 2018 and a 2020 review chapter.',
            claimId: 'pilot_delivery-22',
            check: { statement: 'In outsourcing studies from 2011 to 2020, planning mattered more to transition performance than knowledge transfer.', verdict: 'False' },
            badge: 'Offshore cases 2011 and 2018, a review',
        },
        {
            heading: 'One plan against a plan for each phase',
            text: 'Does a transition stay the same from start to end? A transition moves through distinct phases, and the knowledge at risk and the decisions needed change from phase to phase. The row draws on four phases in a four-year European to Indian transition in 2018, and three phases in a longitudinal utility case in 2009.',
            claimId: 'pilot_delivery-23',
            check: { statement: 'In 2009 and 2018 cases, the knowledge at risk stayed the same in each transition phase.', verdict: 'False' },
            badge: 'Two long cases, 2009 and 2018',
        },
        {
            heading: 'The outgoing vendor and the incoming one',
            text: 'What if the outgoing team is a vendor that loses the contract? When a client switches vendors, opportunism by the outgoing vendor threatens the transition. The relationship between the vendors moderates it. The row draws on three projects with 22 interviews in 2020, and relationship factors also appear among four factor sets for knowledge transfer success in 2011.',
            claimId: 'pilot_delivery-24',
            check: { statement: 'In three 2020 projects, opportunism by the outgoing vendor threatened the transition.', verdict: 'True' },
            badge: 'Three projects, 22 interviews, 2020',
        },
    ],
    detective: {
        heading: 'Detective case',
        case: 'A customer moved a system from a vendor to your team. The transition plan was detailed and on schedule, but six weeks in, your engineers still cannot fix incidents without help. Find the most likely reason.',
        illustrative: true,
        clues: [
            { label: 'The plan', text: 'The transition plan met every milestone on its dates.' },
            { label: 'The staffing', text: 'Your team has the same number of engineers as the outgoing vendor had.' },
            { label: 'The sessions', text: 'The outgoing vendor cancelled half of the knowledge sessions after it lost the contract, and the two vendors have no working relationship.' },
            {
                label: 'The vendor switching study', claimId: 'pilot_delivery-24',
                text: 'In three projects in 2020, opportunism by the outgoing vendor threatened the transition, and the relationship between the vendors moderated it.',
            },
        ],
        suspects: ['A poor transition plan', 'Too few engineers on your team', 'The outgoing vendor held back knowledge'],
        culprit: 2,
        solution: 'The outgoing vendor held back knowledge. The plan met every milestone, and your team is the same size as the old one. The outgoing vendor cancelled half of the sessions, and the vendors have no working relationship. In three 2020 projects, opportunism by the outgoing vendor threatened the transition.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'A customer moves a system from another vendor to your team. Your plan spends most of its effort on the schedule, uses one plan from start to end, and assumes that the outgoing vendor will share all it knows. What do you do?',
        hook: true,
        options: [
            {
                text: 'Spend most of the effort on the schedule, because planning decides the transition.',
                claimId: 'pilot_delivery-22',
                feedback: 'The finding "Knowledge transfer against planning" rules this out.',
            },
            {
                text: 'Use one plan from start to end, because the risks stay the same.',
                claimId: 'pilot_delivery-23',
                feedback: 'The finding "One plan against a plan for each phase" rules this out.',
            },
            {
                text: 'Assume that the outgoing vendor shares all it knows, because the contract says so.',
                claimId: 'pilot_delivery-24',
                feedback: 'The finding "The outgoing vendor and the incoming one" rules this out.',
            },
            {
                text: 'Put knowledge transfer and its governance first, plan each phase, and build a working relationship with the outgoing vendor.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover the contract and the scope of an outsourcing deal, which the solution scoping ledger grades.',
        seeLessonId: 'mentoring-the-receiving-team',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.mentoringTheReceivingTeam = {
    id: 'mentoring-the-receiving-team',
    area: 'pilot_delivery',
    title: 'Mentoring the receiving team',
    claimIds: ['pilot_delivery-36', 'pilot_delivery-37', 'pilot_delivery-38', 'pilot_delivery-39'],
    headings: {
        idea: 'Documents or a Mentor?',
        show: 'What Helps a Newcomer',
        apply: 'Onboarding the New Team',
        close: 'Boss fight',
    },
    idea: 'Suppose that two engineers join the customer team to take over your system. You can give them the documents and a list of tickets, or you can assign each of them a mentor from your team. Mentors cost time, and the handover date is close. What helps a newcomer most? This lesson looks at onboarding in software teams, in studies from 2014 to 2024.',
    show: {
        illustrative: false,
        alt: 'Newcomers to a software team report mentoring as the most important form of onboarding, in one agile company in 2024 and nine open-source projects in 2014. Newcomers who receive deliberate mentoring become active earlier, in more than 120 students in nine open-source projects in 2014. Expert involvement in newcomer tasks correlates positively with successful contributions but negatively with newcomer retention, across 48,402 good first issues in 2023. The tasks given to a newcomer shape learning, confidence and socialization, at Microsoft in 2021.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Setting and year'],
            // QUIZ-992. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Mentoring against other onboarding', 'Newcomers report mentoring as the most important form of onboarding', 'One agile company 2024, nine projects 2014'],
                ['Mentored newcomers against unmentored ones', 'Mentored newcomers became active earlier', 'Over 120 students, nine projects, 2014'],
                ['Contributions against retention', 'Expert involvement went with more successful contributions and lower retention', '48,402 good first issues, 2023, correlational'],
                ['What a first task shapes', 'Tasks shape learning, confidence and socialization', 'Microsoft, interviews and surveys, 2021'],
            ],
            claimIds: ['pilot_delivery-36', 'pilot_delivery-37', 'pilot_delivery-38', 'pilot_delivery-39'],
        },
    },
    // QUIZ-992. From the reader's own case (mentor or documents), to the speed of a start, to the limit of expert help, to the first task.
    findings: [
        {
            heading: 'Mentoring against other onboarding',
            text: 'Which form of onboarding do newcomers value most? Newcomers to a software team report mentoring as the most important form of onboarding. The row draws on one agile company with 39 survey responses and 18 interviews in 2024, and on mentored students in nine open-source projects in 2014.',
            claimId: 'pilot_delivery-36',
            check: { statement: 'In a 2024 study of one agile company, newcomers ranked documentation as the most important onboarding.', verdict: 'False' },
            badge: 'One agile company 2024, nine projects 2014',
        },
        {
            heading: 'Mentored newcomers against unmentored ones',
            text: 'Does mentoring change how fast a newcomer starts? Newcomers who receive deliberate mentoring become active earlier than newcomers who enter a project without it. The row draws on more than 120 students in nine open-source projects in 2014. Expert involvement also correlated with successful contributions across 48,402 good first issues in 2023.',
            claimId: 'pilot_delivery-37',
            check: { statement: 'In 2014, mentored students in nine open-source projects became active earlier than those without mentoring.', verdict: 'True' },
            badge: 'Over 120 students, nine projects, 2014',
        },
        {
            heading: 'Contributions against retention',
            text: 'Is more expert help always better? Expert involvement in newcomer tasks correlates positively with successful contributions but negatively with newcomer retention. The row draws on 48,402 good first issues in 964 repositories in 2023. It is correlational, so it does not show that expert help drives newcomers away.',
            claimId: 'pilot_delivery-38',
            check: { statement: 'In 2023, expert involvement in newcomer tasks correlated with higher newcomer retention.', verdict: 'False' },
            badge: '48,402 good first issues, 2023, correlational',
        },
        {
            heading: 'What a first task shapes',
            text: 'Does the choice of the first task matter? The tasks given to a newcomer shape three things: learning, confidence and socialization. The row draws on Microsoft, with 32 developers and 15 managers interviewed in 2021. Surveys of 189 developers and 37 managers triangulated the interviews.',
            claimId: 'pilot_delivery-39',
            check: { statement: 'A 2021 Microsoft study found that newcomer tasks shape learning, confidence and socialization.', verdict: 'True' },
            badge: 'Microsoft, interviews and surveys, 2021',
        },
    ],
    detective: {
        heading: 'Detective case',
        case: 'Two customer engineers joined to take over your system. With a senior engineer beside them on each task, they closed many tickets in the first month, but one of them left the team in the second month. Find the factor that the research links with this pattern.',
        illustrative: true,
        clues: [
            { label: 'The pay', text: 'The engineer who left took a new job at the same pay.' },
            { label: 'The tickets', text: 'Both engineers closed every ticket that they took.' },
            { label: 'The mentor log', text: 'A senior engineer from your team worked on every task with them, step by step.' },
            {
                label: 'The good first issues study', claimId: 'pilot_delivery-38',
                text: 'Across 48,402 good first issues in 2023, expert involvement in newcomer tasks correlated positively with successful contributions and negatively with newcomer retention.',
            },
        ],
        suspects: ['Low pay', 'Tasks too hard to finish', 'Heavy expert involvement in the newcomer tasks'],
        culprit: 2,
        solution: 'Heavy expert involvement in the newcomer tasks. The new job paid the same, and both engineers finished every ticket. A senior engineer worked on every task with them. Across 48,402 good first issues in 2023, expert involvement went with more successful contributions and lower retention, a correlation and not a proven cause.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Two customer engineers take over your system. The plan gives them documents in place of a mentor, has your experts do the hard part of each task for them, and hands them any open ticket as a first task. What do you do?',
        hook: true,
        options: [
            {
                text: 'Give them documents in place of a mentor, because newcomers value documents most.',
                claimId: 'pilot_delivery-36',
                feedback: 'The finding "Mentoring against other onboarding" rules this out.',
            },
            {
                text: 'Skip the mentor, because newcomers become active as early without one.',
                claimId: 'pilot_delivery-37',
                feedback: 'The finding "Mentored newcomers against unmentored ones" rules this out.',
            },
            {
                text: 'Have your experts do the hard part of each task, because more expert help only helps.',
                claimId: 'pilot_delivery-38',
                feedback: 'The finding "Contributions against retention" rules this out.',
            },
            {
                text: 'Hand them any open ticket first, because the first task does not matter.',
                claimId: 'pilot_delivery-39',
                feedback: 'The finding "What a first task shapes" rules this out.',
            },
            {
                text: 'Give each newcomer a mentor and first tasks chosen with care, and let them do the work themselves.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover AI explanations as an onboarding aid, which AI-Assisted Workflow grades.',
        seeLessonId: 'documents-that-fall-behind',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.documentsThatFallBehind = {
    id: 'documents-that-fall-behind',
    area: 'pilot_delivery',
    title: 'Documents that fall behind',
    claimIds: ['pilot_delivery-26', 'pilot_delivery-33', 'pilot_delivery-25', 'pilot_delivery-34'],
    headings: {
        idea: 'Delete the Old Documents?',
        show: 'How Documents Drift and What They Still Do',
        apply: 'Keeping Documents in Use',
        close: 'Boss fight',
    },
    idea: 'Suppose that the customer team finds a document in the handover set that is a year behind the code. Someone says that an old document is worse than none and wants to delete them all. How common is a document that falls behind, and is it still of use? This lesson looks at documentation that drifts from the code, in studies from 2002 to 2023.',
    show: {
        illustrative: false,
        alt: 'Engineers do not update documentation as promptly or as completely as managers advocate, in three studies from 2003, a 2021 mapping of 63 studies and over 3,000 GitHub projects in 2023. Outdated references in repository documentation are pervasive: most of over 3,000 GitHub projects contained at least one at some point in their history, in 2023. Out-of-date documentation remains useful in many circumstances, in three studies from 2003 and a survey of 48 professionals in 2002.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Setting and year'],
            // QUIZ-992. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['What engineers do against what managers want', 'Documentation not updated as promptly or completely as managers advocate', 'Studies 2003, a 2021 mapping, 2023 projects'],
                ['Repositories with outdated references', 'Most of over 3,000 GitHub projects had at least one at some point', 'Over 3,000 open-source projects, 2023'],
                ['An outdated document against no document', 'Out-of-date documentation remains useful in many circumstances', 'Three 2003 studies, 48 professionals 2002'],
            ],
            claimIds: ['pilot_delivery-26', 'pilot_delivery-33', 'pilot_delivery-25'],
        },
    },
    // QUIZ-992. From the reader's own case (do documents keep up), to how common drift is, to what an old document still does.
    findings: [
        {
            heading: 'What engineers do against what managers want',
            text: 'Do engineers keep documents current as they change the code? Engineers do not update documentation as promptly or as completely as managers advocate. The row draws on three studies in 2003, a 2021 mapping of 63 studies that names documentation out of sync as a challenge, and over 3,000 GitHub projects in 2023.',
            claimId: 'pilot_delivery-26',
            check: { statement: 'Studies from 2003 to 2023 found that engineers update documentation as promptly as managers advocate.', verdict: 'False' },
            badge: 'Studies 2003, a 2021 mapping, 2023 projects',
        },
        {
            heading: 'Repositories with outdated references',
            text: 'How common is an outdated reference in a repository? Outdated references in repository documentation are pervasive. Most of over 3,000 GitHub projects contained at least one at some point in their history. The row comes from open-source projects in 2023.',
            claimId: 'pilot_delivery-33',
            check: { statement: 'In 2023, most of over 3,000 GitHub projects had an outdated reference at some point.', verdict: 'True' },
            badge: 'Over 3,000 open-source projects, 2023',
        },
        {
            heading: 'An outdated document against no document',
            text: 'If a document is out of date, is it still worth reading? Out-of-date documentation remains useful in many circumstances. The row draws on three studies by one group in 2003 and a survey of 48 professionals in 2002.',
            claimId: 'pilot_delivery-25',
            check: { statement: 'Studies from 2002 and 2003 found that out-of-date documentation is useless.', verdict: 'False' },
            badge: 'Three 2003 studies, 48 professionals 2002',
            withMyth: true,
        },
    ],
    myth: {
        claimId: 'pilot_delivery-34',
        heading: 'The myth of the useless old document',
        text: 'The belief goes like this: documentation that is out of date is useless and is worse than none. We searched the research for this belief and found it contradicted for human readers. Out-of-date documentation remained useful in many circumstances, and practitioners said not-so-up-to-date documents were still an effective resource. The agent specs ledger grades the different case of a model that reads wrong documentation.',
    },
    gapGuesser: {
        heading: 'Gap guesser',
        rounds: [
            {
                question: 'A 2023 study looked for outdated references in repository documentation on GitHub: over how many projects did it look?',
                min: 0, max: 10_000, low: 3000, high: 3000, unit: ' projects', claimId: 'pilot_delivery-33',
                reveal: 'Over 3,000 GitHub projects, and most of them contained at least one outdated reference at some point.',
            },
        ],
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'The customer team finds handover documents that lag the code. Your plan trusts the engineers to keep the documents current on their own, skips any check for outdated references, and deletes every document that is out of date. What do you do?',
        hook: true,
        options: [
            {
                text: 'Trust the engineers to keep the documents current on their own.',
                claimId: 'pilot_delivery-26',
                feedback: 'The finding "What engineers do against what managers want" rules this out.',
            },
            {
                text: 'Skip the check for outdated references, because they are rare.',
                claimId: 'pilot_delivery-33',
                feedback: 'The finding "Repositories with outdated references" rules this out.',
            },
            {
                text: 'Delete every outdated document, because an out-of-date document is worse than none.',
                claimId: 'pilot_delivery-25',
                feedback: 'The finding "An outdated document against no document" rules this out.',
            },
            {
                text: 'Keep the outdated documents that still help, mark what is out of date, and check for outdated references on a schedule.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover code comments, which the code quality ledger grades, or a model that reads wrong documentation, which Agent Specs & Planning grades.',
        seeLessonId: 'documentation-on-agile-teams',
    },
    order: ['idea', 'gapGuesser', 'findings', 'show', 'shipIt', 'close', 'sources'],
};
exports.documentationOnAgileTeams = {
    id: 'documentation-on-agile-teams',
    area: 'pilot_delivery',
    title: 'Documentation on agile teams',
    claimIds: ['pilot_delivery-28', 'pilot_delivery-30', 'pilot_delivery-31', 'pilot_delivery-29'],
    headings: {
        idea: 'Working Software or Documents?',
        show: 'What Agile Teams Write Down',
        apply: 'Writing for the Handover',
        close: 'Boss fight',
    },
    idea: 'Suppose that your team works in short iterations, and the team lead says that working software matters more than documents. The customer will take over the system in two months. How much should an agile team write down, and for whom? This lesson looks at documentation on agile and continuous teams, in studies from 2012 to 2023.',
    show: {
        illustrative: false,
        alt: 'Continuous software development treats documentation as waste and lets it drift from the software, and its practices do not solve knowledge loss during maintenance, in a 2021 mapping of 63 studies. Agile practitioners rate documentation as important and report too little of it in their projects, in 79 practitioners in 13 countries. Agile teams document for specific reasons, such as customer change decisions, business terminology, work with non-agile teams, quality assurance and governance, in 58 practitioners in 2012 and 19 teams in 2018.',
        graphic: {
            kind: 'table',
            columns: ['Finding', 'Result', 'Setting and year'],
            // QUIZ-992. The recap after the findings, in their order, and each row carries the badge of its claim.
            rows: [
                ['Continuous practice against knowledge loss', 'Documentation treated as waste and left to drift. The practices do not solve knowledge loss', 'A 2021 mapping of 63 studies'],
                ['What agile practitioners say about documents', 'Documentation rated important, and too little of it reported', '79 practitioners in 13 countries'],
                ['The reasons agile teams write things down', 'Change decisions, terms, non-agile teams, quality assurance and governance', '58 practitioners 2012, 19 teams 2018'],
            ],
            claimIds: ['pilot_delivery-28', 'pilot_delivery-30', 'pilot_delivery-31'],
        },
    },
    // QUIZ-992. From the reader's own case (what continuous practice does), to what practitioners want, to what they write.
    findings: [
        {
            heading: 'Continuous practice against knowledge loss',
            text: 'What happens to documents on a team that ships all the time? Continuous software development treats documentation as waste and lets it drift from the software. Its practices do not solve knowledge loss during maintenance. The row draws on a 2021 mapping of 63 studies, and 79 agile practitioners reported too little documentation in their projects.',
            claimId: 'pilot_delivery-28',
            check: { statement: 'A 2021 mapping of 63 studies found that continuous practices solve knowledge loss during maintenance.', verdict: 'False' },
            badge: 'A 2021 mapping of 63 studies',
        },
        {
            heading: 'What agile practitioners say about documents',
            text: 'Do agile practitioners themselves want fewer documents? Agile practitioners rate documentation as important and report too little of it in their projects. The row draws on 79 practitioners in 13 countries. A 2023 review of 74 studies found a minimal level of documentation essential.',
            claimId: 'pilot_delivery-30',
            check: { statement: 'In a study of 79 agile practitioners, most said that their projects had too much documentation.', verdict: 'False' },
            badge: '79 practitioners in 13 countries',
            withMyth: true,
        },
        {
            heading: 'The reasons agile teams write things down',
            text: 'When do agile teams write documents? Agile teams document for specific reasons: customer change decisions, business terminology, work with non-agile teams, quality assurance and governance. The row draws on a grounded theory of 58 practitioners in 2012 and 19 teams in 2018.',
            claimId: 'pilot_delivery-31',
            check: { statement: 'A 2012 study of 58 practitioners found that agile teams document customer change decisions.', verdict: 'True' },
            badge: '58 practitioners 2012, 19 teams 2018',
        },
    ],
    myth: {
        claimId: 'pilot_delivery-29',
        heading: 'The myth of conversation in place of documents',
        text: 'The belief goes like this: agile teams do not need documentation, because face-to-face conversation replaces it. We searched the research for this belief and found it contradicted. Over half of 79 agile practitioners found documentation important and did not agree with the face-to-face principle. 58 practitioners described deliberate documentation strategies, and 19 agile teams used 55 artefacts.',
    },
    detective: {
        heading: 'Detective case',
        case: 'An agile team handed a system to a customer team that does not work in iterations. A month later, the customer asks why a feature works the way it does, and nobody can find the decision. Find the most likely reason.',
        illustrative: true,
        clues: [
            { label: 'The code reading', text: 'The customer engineers traced the feature through the code and understood what it does.' },
            { label: 'The tests', text: 'Every test of the feature passes, and the behavior matches the code.' },
            { label: 'The team wiki', text: 'The wiki holds the setup steps and nothing on why requirements changed. The team settled each change with the customer in calls.' },
            {
                label: 'The agile documentation study', claimId: 'pilot_delivery-31',
                text: 'A 2012 grounded theory of 58 practitioners found that agile teams document customer change decisions and work with non-agile teams, among other reasons.',
            },
        ],
        suspects: ['The customer engineers did not read the code', 'The feature has a defect', 'The team wrote down none of the customer change decisions'],
        culprit: 2,
        solution: 'The team wrote down none of the customer change decisions. The engineers traced the feature through the code, and every test passes. The wiki holds nothing on why requirements changed. In a 2012 study of 58 practitioners, agile teams documented customer change decisions and work with non-agile teams.',
    },
    shipIt: {
        heading: 'Ship it',
        scenario: 'Your agile team hands a system to a customer team in two months. The plan expects the continuous practices to stop knowledge loss after the handover, writes no documents because the team talks face to face, and keeps customer change decisions in calls only. What do you do?',
        hook: true,
        options: [
            {
                text: 'Expect the continuous practices to stop knowledge loss after the handover.',
                claimId: 'pilot_delivery-28',
                feedback: 'The finding "Continuous practice against knowledge loss" rules this out.',
            },
            {
                text: 'Write no documents, because agile practitioners do not value them.',
                claimId: 'pilot_delivery-30',
                feedback: 'The finding "What agile practitioners say about documents" rules this out.',
            },
            {
                text: 'Keep customer change decisions in calls only, because agile teams never write them down.',
                claimId: 'pilot_delivery-31',
                feedback: 'The finding "The reasons agile teams write things down" rules this out.',
            },
            {
                text: 'Before the handover, write the documents that agile teams write for a reason, such as change decisions and business terms.',
                feedback: 'This answers each finding. It is our advice, not a tested recipe.',
            },
        ],
    },
    bossFight: {
        notCovered: 'This lesson does not cover code comments and readability, which the code quality ledger grades.',
    },
    order: ['idea', 'findings', 'detective', 'show', 'shipIt', 'close', 'sources'],
};
exports.quiz992Lessons = [
    exports.pilotsThatDoNotScale,
    exports.whatCountsAsSuccess,
    exports.proofsOfConceptThatStall,
    exports.fromPrototypeToProduction,
    exports.afterGoLive,
    exports.bringingTheReceiversInEarly,
    exports.whatAHandoverLoses,
    exports.whatTheNextTeamReads,
    exports.howKnowledgeMoves,
    exports.aTransitionBetweenVendors,
    exports.mentoringTheReceivingTeam,
    exports.documentsThatFallBehind,
    exports.documentationOnAgileTeams,
];
