"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const staffDeveloperQuestions = [
    {
        setup: 'Three teams disagree about a shared service boundary and each has a defensible position.',
        question: 'What is the primary responsibility of a staff engineer in cross-team architecture decisions?',
        a: 'To make all final architecture decisions unilaterally without team input',
        b: 'To escalate the disagreement to engineering management',
        c: 'To facilitate consensus while ensuring technical alignment across teams',
        e: 'To write all the code for the architecture themselves',
        mmr: 350,
        tags: ["Strategic Architecture & Systems Design", "Technical Leadership & Influence"],
        explanation: 'The role has influence rather than command, so the work is making a good decision reachable: ' +
            'surfacing the criteria, testing the options against them, and keeping the outcome coherent across ' +
            'teams. Alignment is the part that stops three reasonable local decisions adding up to an incoherent ' +
            'system. Escalating hands away the judgement you were asked for.'
    },
    {
        setup: 'Every team reports debt and there is capacity to address a fraction of it this quarter.',
        question: 'How should technical debt be prioritized at the organizational level?',
        a: 'Always fix technical debt before any new features can be developed',
        b: 'Address whichever debt the loudest team reports',
        c: 'Balance against business value and risk using metrics and stakeholder input',
        e: 'Wait for customers to complain before addressing debt',
        mmr: 360,
        tags: ["Risk Management & Governance", "Organization Strategy & Planning"],
        explanation: 'Debt is not uniformly worth paying, so the question is which debt is costing something now or ' +
            'threatens something soon. Numbers make that comparison possible, and the loudest team is not a ' +
            'measure of cost. Fixing all debt before any feature and waiting for customers to complain are the ' +
            'two absolute positions, and both stop the conversation that this decision actually requires.'
    },
    {
        setup: 'You believe a shared library is the wrong direction and you do not own the teams using it.',
        question: 'What is the most effective approach to influencing technical direction without direct authority?',
        a: 'Wait for management to make all technical decisions for the team',
        b: 'Write a detailed document and circulate it widely',
        c: 'Build consensus through data, prototypes, and collaborative problem-solving',
        e: 'Complain publicly about decisions you disagree with',
        mmr: 370,
        tags: ["Technical Leadership & Influence", "Communications & Stakeholder Management"],
        explanation: 'Something people can look at moves an argument further than an assertion, which is why prototypes ' +
            'and measurements carry disproportionate weight when you cannot direct anyone. Good working ' +
            'relationships make the demonstration land. A widely circulated document is a good vehicle and a poor ' +
            'substitute: it persuades people who already agree.'
    },
    {
        setup: 'Eight autonomous teams are each choosing their own approach to service-to-service authentication.',
        question: 'How should you approach scaling architectural decisions across multiple autonomous teams?',
        a: 'Mandate identical implementations across all teams regardless of context',
        b: 'Let each team decide with no shared expectations',
        c: 'Define principles and guardrails while allowing team-specific implementations',
        e: 'Force every team to use a different tech stack to encourage diversity',
        mmr: 380,
        tags: ["Strategic Architecture & Systems Design", "Platform & Developer Experience"],
        explanation: 'Constrain the properties that must hold across the organisation and leave the implementation to the ' +
            'teams, which keeps autonomy while making the system coherent. Mandating identical implementations ' +
            'and letting each team decide with no shared expectations are the two failures this sits between: ' +
            'uniformity that ignores context, and independence that produces eight incompatible answers.'
    },
    {
        setup: 'A vendor offers a feature store your team could also build in about two quarters.',
        question: 'What is the key consideration when evaluating build vs buy decisions at scale?',
        a: 'Always build everything in-house to avoid any vendor dependencies',
        b: 'Compare the licence fee against developer salaries',
        c: 'Assess total cost of ownership, strategic differentiation, and organizational capability',
        e: 'Only buy solutions if the vendor provides a dedicated account manager',
        mmr: 365,
        tags: ["Organization Strategy & Planning", "Risk Management & Governance"],
        explanation: 'Building costs the two quarters plus maintenance, on-call and the opportunity cost of what those ' +
            'engineers did not build, and the deciding question is whether this is something customers choose you ' +
            'for. The licence fee against developer salaries is the comparison people actually make and it omits ' +
            'everything after launch, which is where most of the cost lives.'
    },
    {
        setup: 'Two senior engineers on different teams each insist on an incompatible messaging approach.',
        question: 'How should you handle conflicting technical opinions between senior engineers on different teams?',
        a: 'Force everyone to adopt the most senior engineer\'s preferred approach',
        b: 'Allow both approaches and integrate them later',
        c: 'Facilitate structured decision-making with clear criteria and stakeholder alignment',
        e: 'Let them debate until one person gives up from exhaustion',
        mmr: 355,
        tags: ["Technical Leadership & Influence", "Communications & Stakeholder Management"],
        explanation: 'Agreeing the criteria before comparing the options turns a contest of conviction into a question ' +
            'both parties can lose gracefully. Allowing both approaches and integrating them later is the ' +
            'tempting non-decision: deferring an incompatibility does not remove it, and integration later is ' +
            'more expensive than the conversation now.'
    },
    {
        setup: 'A system must serve a hundred times its current traffic and stay operable by the same team.',
        question: 'What is the most important factor when designing for systems at extreme scale?',
        a: 'Maximize feature complexity and add as many capabilities as possible',
        b: 'Choose the fastest available database technology',
        c: 'Planning for graceful degradation and operational simplicity',
        e: 'Ensuring every single request takes exactly the same amount of time',
        mmr: 375,
        tags: ["Strategic Architecture & Systems Design", "Reliability & Operations at Scale"],
        explanation: 'At scale failure is continuous rather than exceptional, so the design question is what happens when ' +
            'parts are broken, and whether a tired human can reason about the system at three in the morning. Raw ' +
            'speed, such as the fastest available database, is the axis people optimise first and rarely the one ' +
            'that fails them.'
    },
    {
        setup: 'The organisation has grown from three teams to twenty and no architectural standards exist.',
        question: 'How should architectural standards be established in a growing organization?',
        a: 'Copy standards from other companies without adaptation to your context',
        b: 'Have the architecture group publish a finished standard',
        c: 'Evolve them iteratively with input from practitioners and clear rationale',
        e: 'Never document standards so they remain fully flexible',
        mmr: 365,
        tags: ["Risk Management & Governance", "Culture & Team Effectiveness"],
        explanation: 'Standards that arrive finished from an architecture group get ignored, because nobody who has to ' +
            'follow them helped write them and the rationale is invisible. Building them iteratively with ' +
            'practitioners buys the adoption that authorship alone cannot. Recording why a rule exists is what ' +
            'lets it be revisited rather than resented.'
    },
    {
        setup: 'A leader asks what your technical strategy document is supposed to achieve.',
        question: 'What is the primary goal of technical strategy?',
        a: 'Select the newest and trendiest technologies available in the market',
        b: 'List the systems the organisation plans to build',
        c: 'To align technical capabilities with business objectives over time',
        e: 'To ensure developers never have to learn new skills',
        mmr: 380,
        tags: ["Organization Strategy & Planning", "Strategic Architecture & Systems Design"],
        explanation: 'Strategy is about where capability needs to be so the business can do what it intends, which makes ' +
            'it a statement about direction rather than a catalogue. A list of the systems the organisation plans ' +
            'to build is what most strategy documents actually contain, which is why it is tempting: a list of ' +
            'projects is a plan, and it does not explain why those and not others.'
    },
    {
        setup: 'A strong senior engineer solves any problem given to them and rarely questions the framing.',
        question: 'How should you mentor senior engineers to develop strategic thinking?',
        a: 'Shield them from all strategic discussions until they become staff engineers',
        b: 'Explain your reasoning after each decision you make',
        c: 'Guide them through real strategic decisions with increasing responsibility',
        e: 'Assign them reading materials but never let them make decisions',
        mmr: 360,
        tags: ["Technical Leadership & Influence", "Culture & Team Effectiveness"],
        explanation: 'The skill is choosing which problem to solve, and it is only learned by making real choices with ' +
            'real consequences and support. Delegate the decision, and coach to keep it safe. Explaining your ' +
            'reasoning after each decision is genuinely useful and insufficient: watching someone else reason is ' +
            'how you learn their conclusions, not how you learn to reason.'
    },
    {
        setup: 'You want the organisation to move from shared databases to service-owned storage.',
        question: 'What is the best approach to introducing major architectural changes?',
        a: 'Announce sweeping changes without warning and mandate immediate adoption',
        b: 'Circulate a design document for comment before starting',
        c: 'Build coalition through incremental demonstrations and feedback loops',
        e: 'Only announce changes after the old system has been shut down',
        mmr: 370,
        tags: ["Technical Leadership & Influence", "Communications & Stakeholder Management"],
        explanation: 'A change this size needs people who want it, and wanting it comes from seeing it work somewhere real ' +
            'rather than from being told it will. A pilot is the concrete form the demonstration usually takes. ' +
            'Circulating a design document is a reasonable first step that persuades nobody on its own, because a ' +
            'document cannot show that the approach survives contact with your systems.'
    },
    {
        setup: 'Six product teams each want a different capability from the platform this quarter.',
        question: 'How should platform teams balance feature requests from multiple product teams?',
        a: 'Implement every feature request in the order they are received',
        b: 'Build whatever the largest product team asks for',
        c: 'Optimize for maximum leverage and strategic platform evolution',
        e: 'Ignore all requests and only build what the platform team wants',
        mmr: 365,
        tags: ["Platform & Developer Experience", "Organization Strategy & Planning"],
        explanation: 'A platform earns its cost through leverage, so the test is how many teams a capability serves and ' +
            'whether it moves the platform toward what it should become. Implementing requests in the order ' +
            'received and building whatever the largest team asks for are the two ways platforms become a queue ' +
            'of bespoke work, which is the failure mode that makes teams question why the platform team exists.'
    },
    {
        setup: 'As headcount doubled, quality became inconsistent and code review is not keeping up.',
        question: 'What is the key to maintaining system quality as an organization scales?',
        a: 'Hire quality assurance teams to catch all bugs before production',
        b: 'Require two approvals on every pull request',
        c: 'Designing systems and processes that make the right thing easy',
        e: 'Firing developers who introduce bugs into production',
        mmr: 375,
        tags: ["Platform & Developer Experience", "Culture & Team Effectiveness"],
        explanation: 'Anything depending on every person remembering degrades as people multiply, so quality has to be ' +
            'built into the path of least resistance. Automated guardrails are the concrete form. Quality ' +
            'assurance teams and a second approval on every pull request add human checkpoints, which scale ' +
            'linearly with headcount, and human review is what is already falling behind in the scenario.'
    },
    {
        setup: 'A fifteen-year-old system runs payroll and cannot stop while it is replaced.',
        question: 'How should you approach modernizing legacy systems with business dependencies?',
        a: 'Rewrite the entire system from scratch over a weekend shutdown',
        b: 'Freeze the legacy system and build the replacement beside it',
        c: 'Incremental migration with clear business value at each step',
        e: 'Just rename the servers and claim it is modernized',
        mmr: 370,
        tags: ["Strategic Architecture & Systems Design", "Organization Strategy & Planning"],
        explanation: 'Each step must be defensible on its own, or the work loses funding the first time priorities move, ' +
            'which is how most modernisations die. Freezing the legacy system and building the replacement beside ' +
            'it is the plausible failure: a parallel rewrite delivers nothing until it is finished, and the ' +
            'business keeps changing while the old system is frozen, so the replacement must absorb those changes ' +
            'too.'
    },
    {
        setup: 'A major outage is resolved and the organisation wants to know what to do differently.',
        question: 'What is the most critical aspect of incident response at scale?',
        a: 'Immediately blame individuals and document performance issues for HR',
        b: 'Restoring service in the shortest possible time',
        c: 'Coordinated communication and learning from failures',
        e: 'Hiding the incident from executives and customers',
        mmr: 360,
        tags: ["Reliability & Operations at Scale", "Culture & Team Effectiveness"],
        explanation: 'Restoring service is the goal during the incident and a poor measure of the practice, because a team ' +
            'that recovers quickly and learns nothing recovers from the same thing repeatedly. Two mechanisms do ' +
            'the work: coordinated communication while it is happening, so that responders do not duplicate or ' +
            'undo each other\'s work, and a blameless review afterwards. Blaming individuals is the reflex that ' +
            'guarantees the next incident is reported late.'
    },
    {
        setup: 'A three-year technical direction exists and most engineers could not describe it.',
        question: 'How should technical vision be communicated across an organization?',
        a: 'Send a single detailed email once per year to all engineers',
        b: 'Publish the vision document on the internal wiki',
        c: 'Through stories, demos, and incremental wins that build momentum',
        e: 'Keep it a secret among staff engineers so others aren\'t distracted',
        mmr: 365,
        tags: ["Communications & Stakeholder Management", "Technical Leadership & Influence"],
        explanation: 'A vision is believed when people see it producing something, so early wins do more communicating ' +
            'than any document. Repeat the message and adapt it to each audience. A yearly email and a wiki page ' +
            'are what most organisations do and explain the scenario: publishing is not communicating, and once a ' +
            'year is not repetition.'
    },
    {
        setup: 'Two regions both accept writes and the same customer record is edited in each.',
        question: 'What is the primary challenge in designing multi-region active-active systems?',
        a: 'Selecting which single region should be the authoritative source of truth',
        b: 'Deploying the same version to every region',
        c: 'Maintaining consistency and resolving conflicts across regions',
        e: 'Choosing the correct timezone for the server clocks',
        mmr: 400,
        tags: ["Strategic Architecture & Systems Design", "Reliability & Operations at Scale"],
        explanation: 'Accepting writes everywhere means conflicting writes are possible, and something must decide the ' +
            'outcome: last writer wins, a merge rule, or a business decision. Selecting a single authoritative ' +
            'region describes active-passive, which removes the problem by removing the active-active property ' +
            'the scenario depends on.'
    },
    {
        setup: 'The organisation runs four languages and three databases and hiring is getting harder.',
        question: 'How should you evaluate whether to consolidate or maintain diverse technology stacks?',
        a: 'Standardize on a single technology for every use case immediately',
        b: 'Keep whichever stack each team already knows',
        c: 'Assess cognitive load, operational complexity, and strategic value',
        e: 'Always choose the technology that requires the most expensive licenses',
        mmr: 370,
        tags: ["Organization Strategy & Planning", "Platform & Developer Experience"],
        explanation: 'Diversity buys fit for each problem and charges for it in expertise, tooling, on-call knowledge and ' +
            'the ability to move people between teams, and the question is whether the fit is worth that. ' +
            'Standardizing on one technology immediately and keeping whichever stack each team already knows are ' +
            'the two positions that skip the assessment, one by decree and one by inertia.'
    },
    {
        setup: 'Leadership asks you to improve engineering culture and has budget for an offsite.',
        question: 'What is the most effective way to build engineering culture?',
        a: 'Post motivational posters and organize mandatory fun activities',
        b: 'Write down the values and publish them widely',
        c: 'Model desired behaviors and reinforce through systems and practices',
        e: 'Punish anyone who doesn\'t participate in after-hours social events',
        mmr: 365,
        tags: ["Culture & Team Effectiveness", "Technical Leadership & Influence"],
        explanation: 'Culture is what the systems reward, so what gets promoted, praised and shipped teaches more than any ' +
            'statement of values. Modelling the behaviour starts the change, and the systems half is what makes ' +
            'it survive any individual. Writing down the values and publishing them is the common first move and ' +
            'is only a description of intent until behaviour matches it.'
    },
    {
        setup: 'A service feels slow and three engineers each have a theory about the cause.',
        question: 'How should performance optimization be approached at the system level?',
        a: 'Optimize every line of code regardless of impact on business',
        b: 'Start with the code that looks most inefficient',
        c: 'Identify bottlenecks through data and optimize for business impact',
        e: 'Just upgrade the server hardware instead of profiling code',
        mmr: 360,
        tags: ["Strategic Architecture & Systems Design", "Reliability & Operations at Scale"],
        explanation: 'Intuition about bottlenecks is unreliable, and even a correct fix on a path nobody waits for buys ' +
            'nothing, so both the location and the value have to be established. Profile production where you ' +
            'can, because synthetic workloads mislead. Starting with the code that looks most inefficient is the ' +
            'theory-driven approach the scenario is about to attempt three times.'
    },
    {
        setup: 'A product owner asks for the checkout service to be available 99.99 percent of the time.',
        question: 'What is the key consideration when establishing SLOs for critical services?',
        a: 'Set all services to 100% uptime regardless of cost or feasibility',
        b: 'Set the target the current system already achieves',
        c: 'Balance customer expectations, cost, and organizational capability',
        e: 'Set SLOs incredibly low so they are never breached',
        mmr: 370,
        tags: ["Reliability & Operations at Scale", "Organization Strategy & Planning"],
        explanation: 'Each additional nine costs more than the last, so the target is a business decision about what users ' +
            'notice weighed against what the organisation can sustain. An error budget turns the target into a ' +
            'working mechanism. The level the system already achieves describes today rather than what users ' +
            'need, a target too low to breach says nothing, and 100% uptime removes the budget that makes ' +
            'shipping possible.'
    },
    {
        setup: 'A launch needs engineering, design, data and support, and each has its own backlog.',
        question: 'How should cross-functional collaboration be structured for major initiatives?',
        a: 'Keep all teams completely separate and communicate only through tickets',
        b: 'Hold a weekly meeting with everyone present',
        c: 'Create shared ownership with clear interfaces and communication patterns',
        e: 'Put everyone in one massive Slack channel and hope for the best',
        mmr: 360,
        tags: ["Communications & Stakeholder Management", "Culture & Team Effectiveness"],
        explanation: 'Shared ownership of the outcome stops each group optimising its own slice, and explicit interfaces ' +
            'are what keep that from turning into everyone attending everything. A weekly meeting with everyone ' +
            'present is the usual substitute: a recurring meeting is a communication pattern, and on its own it ' +
            'does not create shared ownership of anything.'
    },
    {
        setup: 'Forty internal teams depend on your platform API and you want to change a response shape.',
        question: 'What is the most important factor in API design for platform services?',
        a: 'Add every possible feature even if it complicates the interface',
        b: 'Matching the internal data model exactly',
        c: 'Long-term evolvability without breaking existing consumers',
        e: 'Using obscure naming conventions to confuse external users',
        mmr: 365,
        tags: ["Platform & Developer Experience", "Strategic Architecture & Systems Design"],
        explanation: 'A platform API is a promise you cannot easily withdraw, because forty teams upgrade on their own ' +
            'schedules, so the design question is what you can add later without breaking anyone. Matching the ' +
            'internal data model exactly is the tempting shortcut that couples every consumer to your internal ' +
            'model, so refactoring it becomes a breaking change.'
    },
    {
        setup: 'Sign-ups could double next month or stay flat, and nobody can say which.',
        question: 'How should you approach capacity planning for unpredictable growth?',
        a: 'Purchase maximum capacity upfront for all possible scenarios',
        b: 'Forecast from last quarter and provision to that',
        c: 'Design for elasticity with monitoring and automated scaling',
        e: 'Limit user signups to match current server capacity',
        mmr: 370,
        tags: ["Reliability & Operations at Scale", "Organization Strategy & Planning"],
        explanation: 'When the forecast is genuinely unknown, the answer is to stop relying on one: build a system that ' +
            'responds to actual load and degrades in a planned way when it cannot. Keep some headroom for the ' +
            'time that scaling takes. Forecasting from last quarter is planning as usual and fails precisely when ' +
            'growth is unpredictable, which is the scenario.'
    },
    {
        setup: 'A new service must store user activity and the team is choosing a datastore.',
        question: 'What is the primary consideration when choosing between SQL and NoSQL at scale?',
        a: 'Always choose NoSQL because it sounds more modern and scalable',
        b: 'The language bindings each option offers',
        c: 'Access patterns, consistency requirements, and operational expertise',
        e: 'Pick whichever database has the coolest logo on their website',
        mmr: 365,
        tags: ["Strategic Architecture & Systems Design", "Organization Strategy & Planning"],
        explanation: 'How the data will be read, what consistency the business needs, and whether anyone can operate the ' +
            'thing at three in the morning: the third is the one teams skip and regret. A database nobody on the ' +
            'team can debug is a poor choice however well it models the data. Language bindings are worth a quick ' +
            'check, but they answer none of those three questions.'
    },
    {
        setup: 'A finance director asks why the team wants a quarter to work on something users will not see.',
        question: 'How should technical debt be communicated to non-technical stakeholders?',
        a: 'Use highly technical jargon to demonstrate expertise and complexity',
        b: 'Explain the design problem in simplified terms',
        c: 'Frame it as business risk and opportunity cost',
        e: 'Blame previous developers for all current problems',
        mmr: 360,
        tags: ["Communications & Stakeholder Management", "Risk Management & Governance"],
        explanation: 'The director is deciding between investments, so debt has to be expressed as what it costs and what ' +
            'it risks, in the units they already compare. Explaining the design problem in simplified terms is ' +
            'the well-meant version that still asks them to care about the design: simplifying the technical ' +
            'explanation does not turn it into a business case.'
    },
    {
        setup: 'The organisation ships reliably and has produced nothing genuinely new in two years.',
        question: 'What is the best approach to fostering innovation in established organizations?',
        a: 'Punish all failed experiments to maintain quality standards',
        b: 'Run regular hackathons and innovation days',
        c: 'Reduce friction for experimentation and celebrate learning from failures',
        e: 'Force every team to use AI regardless of the use case',
        mmr: 365,
        tags: ["Culture & Team Effectiveness", "Organization Strategy & Planning"],
        explanation: 'Experiments happen when trying something is cheap and being wrong is survivable, so the work is ' +
            'removing friction and making failure discussable rather than scheduling creativity. Running regular ' +
            'hackathons is the common intervention and treats innovation as an event: ideas produced in a ' +
            'hackathon die in the same environment that suppressed them.'
    },
    {
        setup: 'A managed service saves months of work and would sit at the centre of your product.',
        question: 'How should you handle vendor lock-in concerns?',
        a: 'Never use any vendor services and build everything yourself',
        b: 'Wrap every vendor call in your own abstraction layer',
        c: 'Abstract critical dependencies and assess switching costs against value',
        e: 'Sign lifelong contracts to get the best possible discount',
        mmr: 370,
        tags: ["Risk Management & Governance", "Organization Strategy & Planning"],
        explanation: 'Lock-in is a cost to price rather than a state to avoid, and the question is what leaving would take ' +
            'against what using it buys now. The practical rule is to limit the effort to strategic components. ' +
            'Wrapping every vendor call in your own layer pays a permanent cost for a move you may never make and ' +
            'usually surfaces the vendor\'s model anyway.'
    },
    {
        setup: 'A schema is fully normalised and the main query joins seven tables under load.',
        question: 'What is the most critical aspect of data modeling at scale?',
        a: 'Always fully normalize to eliminate any data redundancy whatsoever',
        b: 'Denormalize wherever a join appears',
        c: 'Aligning with access patterns while managing consistency',
        e: 'Storing all data as huge unparsed JSON blobs in a single column',
        mmr: 375,
        tags: ["Strategic Architecture & Systems Design"],
        explanation: 'The model should follow how the data is used, and every duplication bought for reads is an update ' +
            'problem accepted in exchange, which is the consistency half. Always normalizing fully and ' +
            'denormalizing wherever a join appears are the two rules applied without judgement, and the scenario ' +
            'is what the first one produces.'
    },
    {
        setup: 'A naming and structure standard exists and roughly half the repositories follow it.',
        question: 'How should engineering standards enforcement be approached?',
        a: 'Manually review every single line of code for compliance',
        b: 'Remind teams of the standard in review comments',
        c: 'Automated checks with clear rationale and escape hatches',
        e: 'Yell at developers publicly during sprint reviews for violations',
        mmr: 360,
        tags: ["Risk Management & Governance", "Platform & Developer Experience"],
        explanation: 'A standard enforced by human attention decays as teams multiply, and one enforced with no way out ' +
            'gets circumvented, so the answer is automation plus a documented escape hatch. Manual review of ' +
            'every line and reminders in review comments both depend on people remembering, which is exactly what ' +
            'has already failed in the scenario.'
    },
    {
        setup: 'A team spans three time zones and decisions stall waiting for overlapping hours.',
        question: 'What is the key to successful distributed team collaboration?',
        a: 'Require everyone to work in the same office during identical hours',
        b: 'Schedule meetings in the hours everyone shares',
        c: 'Asynchronous-first communication with a few intentional synchronous touchpoints',
        e: 'Force everyone to stay on an open video call 8 hours a day',
        mmr: 355,
        tags: ["Culture & Team Effectiveness", "Communications & Stakeholder Management"],
        explanation: 'Defaulting to writing means progress does not wait for a shared hour, and reserving the overlap for ' +
            'the things that genuinely need it stops that hour being consumed by status. Scheduling meetings in ' +
            'the hours everyone shares treats the overlap as the primary channel, which is what creates the ' +
            'bottleneck described.'
    },
    {
        setup: 'A new service is being designed and instrumentation is scheduled for after launch.',
        question: 'How should system observability be designed from the start?',
        a: 'Add logging statements everywhere without any strategic planning',
        b: 'Adopt a monitoring platform before writing code',
        c: 'Define key indicators tied to business outcomes and user experience',
        e: 'Only log errors and ignore success metrics entirely',
        mmr: 370,
        tags: ["Reliability & Operations at Scale", "Strategic Architecture & Systems Design"],
        explanation: 'Start from the questions you will need answered, which are about users and outcomes, and let those ' +
            'decide what to emit; instrumentation added later reflects whatever was easy rather than what ' +
            'matters. Trace the critical paths. Adopting a monitoring platform before writing code buys a tool ' +
            'before knowing the questions, which is how dashboards full of unused metrics appear.'
    },
    {
        setup: 'Thirty services exist, each team chose its own conventions, and nothing is quite compatible.',
        question: 'What is the primary challenge in microservices governance?',
        a: 'Eliminate all team autonomy to ensure perfect consistency',
        b: 'Selecting one language and framework for everyone',
        c: 'Balancing autonomy with consistency and preventing fragmentation',
        e: 'Ensuring every microservice is written by a different developer',
        mmr: 375,
        tags: ["Risk Management & Governance", "Strategic Architecture & Systems Design"],
        explanation: 'Autonomy is what makes the architecture worth its cost and unconstrained autonomy produces thirty ' +
            'incompatible answers, so governance is drawing the line rather than picking a side. Eliminating all ' +
            'team autonomy and selecting one language and framework for everyone both resolve the tension by ' +
            'removing autonomy, which removes the reason for splitting the system in the first place.'
    },
    {
        setup: 'Anything inside the cluster is trusted, and one compromised service could reach everything.',
        question: 'How should you approach security in complex distributed systems?',
        a: 'Trust all internal systems completely without any verification',
        b: 'Harden the perimeter and monitor what crosses it',
        c: 'Implement defense in depth with zero-trust principles',
        e: 'Disable security checks in production to improve latency',
        mmr: 380,
        tags: ["Risk Management & Governance", "Strategic Architecture & Systems Design"],
        explanation: 'Assume any component can be compromised and make each one verify rather than trust, so a single ' +
            'breach does not become total access. The mechanism is verification and encryption everywhere. ' +
            'Hardening the perimeter and monitoring what crosses it is the traditional model and precisely the ' +
            'weakness in the scenario: a hard shell with a trusting interior.'
    },
    {
        setup: 'A service has grown to forty configuration options and nobody knows which are used.',
        question: 'What is the most effective way to reduce system complexity?',
        a: 'Add extensive documentation for every complex component instead',
        b: 'Reorganise the code into clearer modules',
        c: 'Remove features and consolidate responsibilities',
        e: 'Rewrite everything in an esoteric language only you understand',
        mmr: 370,
        tags: ["Strategic Architecture & Systems Design", "Technical Leadership & Influence"],
        explanation: 'Removing features and merging overlapping responsibilities reduce complexity rather than relocating ' +
            'it, and forty options that nobody can account for are an invitation to find the unused ones and ' +
            'remove them. Extensive documentation and clearer modules are the comfortable alternatives: ' +
            'documentation describes the complexity and reorganisation moves it, and both leave every option ' +
            'still there to be supported.'
    },
    {
        setup: 'A platform team has shipped for a year and leadership asks whether it is working.',
        question: 'How should you evaluate success of platform initiatives?',
        a: 'Measure only the platform team\'s velocity and ignore customers',
        b: 'Count the capabilities the platform has shipped',
        c: 'Adoption rate and velocity improvement for product teams',
        e: 'Count how many internal meetings the platform team attends',
        mmr: 365,
        tags: ["Platform & Developer Experience", "Organization Strategy & Planning"],
        explanation: 'A platform exists to make other teams faster, so the measure lives in those teams: whether they ' +
            'adopted it voluntarily and whether they move quicker because of it. Counting the capabilities the ' +
            'platform has shipped measures output rather than outcome, which is how a platform ships steadily ' +
            'while nobody uses it.'
    },
    {
        setup: 'An on-call engineer paged at 3am cannot tell which component is misbehaving.',
        question: 'What is the key principle in designing for operational excellence?',
        a: 'Make systems so complex that only experts can operate them',
        b: 'Write thorough runbooks for the known failures',
        c: 'Design systems that are easy to understand and debug',
        e: 'Never write runbooks so operators must memorize all procedures',
        mmr: 370,
        tags: ["Reliability & Operations at Scale", "Strategic Architecture & Systems Design"],
        explanation: 'The system will be operated by a tired person who did not build it, so understandability is a design ' +
            'property rather than a documentation task. Writing thorough runbooks is valuable and bounded: a ' +
            'runbook covers failures somebody predicted, and the 3am page in the scenario is usually one nobody ' +
            'did.'
    },
    {
        setup: 'Leadership wants a two-year technical roadmap and the market shifted twice last year.',
        question: 'How should technical roadmaps be created?',
        a: 'Create rigid multi-year plans and never deviate from them',
        b: 'Plan one quarter ahead and no further',
        c: 'Connect technical initiatives to business outcomes with flexibility',
        e: 'Let the newest intern decide the entire roadmap for the year',
        mmr: 365,
        tags: ["Organization Strategy & Planning", "Communications & Stakeholder Management"],
        explanation: 'A roadmap tied to outcomes survives a change of plan, because the destination holds while the route ' +
            'is revised; one tied to specific projects becomes wrong the moment priorities move. Rigid multi-year ' +
            'plans and planning one quarter ahead and no further are the two failures either side: false ' +
            'certainty, and no direction beyond the next few months.'
    },
    {
        setup: 'Your product serves users in the EU, Brazil and California, each with its own rules.',
        question: 'What is the primary consideration for data privacy in global systems?',
        a: 'Ignore privacy laws and deal with consequences if caught',
        b: 'Apply the strictest jurisdiction to everyone',
        c: 'Design for regulatory compliance across jurisdictions from the start',
        e: 'Store all user data openly in public GitHub repositories',
        mmr: 375,
        tags: ["Risk Management & Governance", "Strategic Architecture & Systems Design"],
        explanation: 'Where data may live, how long it may be kept and how it can be deleted are architectural decisions, ' +
            'and retrofitting them into a system that assumed one global store is enormously expensive. Applying ' +
            'the strictest jurisdiction to everyone is a defensible simplification and still a design decision ' +
            'that must be made deliberately, not a way to avoid one. No single jurisdiction is strictest on ' +
            'everything.'
    },
    {
        setup: 'The company is acquiring a startup and you have two weeks with their codebase.',
        question: 'How should you approach technical due diligence for acquisitions?',
        a: 'Accept all technical claims at face value without verification',
        b: 'Review the code quality of the main repository',
        c: 'Assess architecture, technical debt, and integration complexity',
        e: 'Only look at the UI and assume the backend is fine',
        mmr: 380,
        tags: ["Organization Strategy & Planning", "Risk Management & Governance"],
        explanation: 'The question is what it will cost to own and combine this, so integration complexity belongs beside ' +
            'architecture and debt: a clean system that cannot be joined to yours is still expensive. Reviewing ' +
            'the code quality of the main repository is the natural instinct and the narrowest view, since code ' +
            'quality says little about whether two systems can live together.'
    },
    {
        setup: 'Every team says it has debt, none can compare theirs to anyone else\'s, and nothing is tracked.',
        question: 'What is the best strategy for managing organizational technical debt?',
        a: 'Hide technical debt from stakeholders to avoid difficult conversations',
        b: 'Reserve a fixed share of every sprint for debt',
        c: 'Track debt as risk and prioritize based on impact and strategic direction',
        e: 'Declare bankruptcy and rewrite all software from scratch yearly',
        mmr: 370,
        tags: ["Risk Management & Governance", "Communications & Stakeholder Management"],
        explanation: 'Treating debt as risk puts it in a register leadership already knows how to weigh, which is what ' +
            'lets it compete with features instead of being argued for on principle. Start with an inventory, so ' +
            'there is something to prioritise. Reserving a fixed share of every sprint is the popular policy and ' +
            'spends the same amount whether the debt is urgent or harmless, because nothing is being measured.'
    },
    {
        setup: 'Checkout, search and an internal admin tool are all currently held to the same uptime target.',
        question: 'How should system reliability targets be set across different services?',
        a: 'Set identical reliability targets for all services regardless of importance',
        b: 'Base each target on that service\'s current measurements',
        c: 'Tiered based on business criticality and user impact',
        e: 'Always demand 100% uptime for even experimental features',
        mmr: 365,
        tags: ["Reliability & Operations at Scale", "Organization Strategy & Planning"],
        explanation: 'Reliability costs money and engineering time, so spending the same on an admin tool as on checkout ' +
            'wastes both. Tiering puts the investment where users feel it. Basing each target on current ' +
            'measurements sets it from what already happens, which cannot tell you whether the current level is ' +
            'adequate or excessive.'
    },
    {
        setup: 'A required field must be added to a response that hundreds of clients already parse.',
        question: 'What is the most important factor in API versioning strategy?',
        a: 'Release major breaking versions frequently to stay cutting edge',
        b: 'Choosing whether the version sits in the URL or a header',
        c: 'Minimizing breaking changes while still allowing the API to evolve',
        e: 'Just change the API randomly and let clients figure it out',
        mmr: 360,
        tags: ["Platform & Developer Experience", "Strategic Architecture & Systems Design"],
        explanation: 'Every version is code, tests and support you carry, so the discipline is designing changes that do ' +
            'not need one, and versioning when that fails. Whether the version sits in the URL or a header is ' +
            'what teams argue about longest and matters least: either placement works once chosen consistently.'
    },
    {
        setup: 'A team pushes back on a proposed change, arguing it will slow their delivery this quarter.',
        question: 'How should you handle resistance to architectural changes?',
        a: 'Force changes through regardless of team concerns or feedback',
        b: 'Adjust the proposal until nobody objects',
        c: 'Address concerns with data and identify win-win solutions',
        e: 'Fire anyone who questions your architectural brilliance',
        mmr: 365,
        tags: ["Technical Leadership & Influence", "Communications & Stakeholder Management"],
        explanation: 'Resistance usually carries information: this team may know a constraint you did not model, and the ' +
            'objection is worth understanding before it is answered. Data on the delivery cost gives both sides ' +
            'something to check, and a plan that also protects this quarter\'s delivery gives the team a reason to ' +
            'support the change. Adjusting the proposal until nobody objects is the failure that looks like ' +
            'collaboration, since a proposal amended that far has usually lost whatever made it worth doing.'
    },
    {
        setup: 'A postmortem concludes that an engineer ran the wrong command during a deploy.',
        question: 'What is the key to effective incident postmortems?',
        a: 'Focus on identifying and punishing the person who caused the incident',
        b: 'Producing action items and assigning owners',
        c: 'Building shared understanding and improvements to the system itself',
        e: 'Making them as brief as possible to avoid dwelling on failure',
        mmr: 360,
        tags: ["Reliability & Operations at Scale", "Culture & Team Effectiveness"],
        explanation: 'A system where one wrong command causes an outage has a design problem, and stopping at the person ' +
            'leaves that untouched. Producing action items and assigning owners is the mechanical version: action ' +
            'items without shared understanding produce a list of fixes for the last incident and no insight into ' +
            'the class it belongs to.'
    },
    {
        setup: 'An end-to-end suite covering forty services takes two hours and fails intermittently.',
        question: 'How should testing strategy evolve as systems scale?',
        a: 'Increase end-to-end test coverage to 100% of all possible scenarios',
        b: 'Rerun flaky tests until they pass',
        c: 'Focus on contract tests and production verification',
        e: 'Stop writing tests entirely because it slows down feature development',
        mmr: 370,
        tags: ["Platform & Developer Experience", "Reliability & Operations at Scale"],
        explanation: 'End-to-end suites get slower and flakier as services multiply, so confidence moves to contract ' +
            'tests, which check each side of an agreement independently, plus verification in production. ' +
            'Rerunning flaky tests until they pass is the common coping strategy and quietly trains everyone to ' +
            'ignore failures.'
    },
    {
        setup: 'An architecture review board has become a queue teams wait in before they can start.',
        question: 'What is the primary goal of architecture reviews?',
        a: 'Gate all decisions and slow down development for control',
        b: 'Approve designs before implementation begins',
        c: 'Share knowledge and improve design thinking across teams',
        e: 'Publicly humiliate developers who propose bad designs',
        mmr: 365,
        tags: ["Culture & Team Effectiveness", "Strategic Architecture & Systems Design"],
        explanation: 'The lasting value is that more people get better at design and see how others reason, which outlives ' +
            'any single decision. Approving designs before implementation is what the review becomes when ' +
            'approval is the point, and the scenario is where that ends: a queue teams wait in rather than a ' +
            'practice they seek out.'
    },
    {
        setup: 'A recovery plan exists on paper and has never been executed against production.',
        question: 'How should you approach disaster recovery planning?',
        a: 'Assume disasters will never happen and skip disaster planning',
        b: 'Review and update the plan document each quarter',
        c: 'Design for failure and exercise it with continuous chaos engineering',
        e: 'Just keep a printed copy of the source code in a fireproof safe',
        mmr: 375,
        tags: ["Reliability & Operations at Scale", "Risk Management & Governance"],
        explanation: 'An unexercised plan is a hypothesis, and the scenario describes one that has never been tested. ' +
            'Injecting failure deliberately turns it into an observation and finds the steps that no longer match ' +
            'reality. Game days are the practical form. Reviewing the plan each quarter keeps the document ' +
            'current and still never establishes that it works.'
    },
    {
        setup: 'Every non-trivial technical decision reaches you and you have become the bottleneck.',
        question: 'What is the most effective way to scale technical decision-making?',
        a: 'Centralize all technical decisions through a single approval committee',
        b: 'Review each decision after the team has made it',
        c: 'Establish clear principles and delegate with accountability',
        e: 'Require the CEO to approve every library update',
        mmr: 370,
        tags: ["Technical Leadership & Influence", "Culture & Team Effectiveness"],
        explanation: 'Publishing the principles you would have applied lets others reach the same answers without you in ' +
            'the room, and accountability is what keeps that from becoming a free-for-all. Reviewing each ' +
            'decision after the team has made it keeps you in every decision after the fact, which removes the ' +
            'bottleneck from the schedule and not from the authority.'
    },
    {
        setup: 'Cloud spend doubled and nobody can say which team or feature caused it.',
        question: 'How should cost optimization be balanced with innovation?',
        a: 'Cut all innovation budgets to minimize short-term expenses',
        b: 'Have a central team review all spending',
        c: 'Make cost visible and empower teams to make informed tradeoffs',
        e: 'Always choose the absolute cheapest option even if it breaks daily',
        mmr: 365,
        tags: ["Organization Strategy & Planning", "Risk Management & Governance"],
        explanation: 'The gap in the scenario is attribution rather than restraint: teams cannot weigh a cost they cannot ' +
            'see. Making spend visible per team and feature turns it into an engineering input. A central team ' +
            'that reviews all spending moves the judgement away from the people making the design decisions that ' +
            'create the cost.'
    },
    {
        setup: 'A downstream service receives an order-shipped event before the order-created event.',
        question: 'What is the key consideration in designing event-driven architectures at scale?',
        a: 'Process all events synchronously to guarantee perfect ordering always',
        b: 'Choosing a schema format for the events',
        c: 'Maintaining causality and handling eventual consistency',
        e: 'Using email to transport events between microservices',
        mmr: 380,
        tags: ["Strategic Architecture & Systems Design", "Reliability & Operations at Scale"],
        explanation: 'Consumers must cope with events that arrive late, out of order or twice, and with state that is ' +
            'briefly inconsistent, because at scale none of those can be prevented outright. A schema format ' +
            'settles an event\'s shape, not its arrival. Processing everything synchronously removes the problem ' +
            'by removing the architecture, which is why it is not available.'
    },
    {
        setup: 'A codebase has doubled in a year and shortcuts appear faster than they are repaid.',
        question: 'How should technical debt be prevented in growing codebases?',
        a: 'Ban all shortcuts and require perfection from the start always',
        b: 'Schedule a refactoring sprint each quarter',
        c: 'Design systems and incentives that naturally resist entropy',
        e: 'Fine developers out of their salary for introducing technical debt',
        mmr: 370,
        tags: ["Platform & Developer Experience", "Culture & Team Effectiveness"],
        explanation: 'Debt accumulates where the quick path and the good path diverge, so the durable fix is making the ' +
            'good path the easy one, in tooling and in what gets rewarded. A quarterly refactoring sprint treats ' +
            'accumulation as inevitable and pays it down periodically, which never catches up if the rate of ' +
            'creation is unchanged.'
    },
    {
        setup: 'Four services now use four different databases and on-call knows two of them well.',
        question: 'What is the primary challenge in polyglot persistence strategies?',
        a: 'Use only a single database technology for simplicity',
        b: 'Writing queries in several different dialects',
        c: 'Operational complexity and data consistency across systems',
        e: 'Remembering all the different database passwords',
        mmr: 375,
        tags: ["Strategic Architecture & Systems Design", "Reliability & Operations at Scale"],
        explanation: 'Each engine adds backups, upgrades, monitoring and expertise that must exist at three in the ' +
            'morning, and keeping data consistent across them is work no single engine has to do. Writing queries ' +
            'in several dialects is the visible surface cost and much the smaller one, which is what makes it ' +
            'tempting.'
    },
    {
        setup: 'A staff engineer writes little code and the teams around them ship noticeably faster.',
        question: 'How should you evaluate the success of technical leadership?',
        a: 'Count the number of GitHub commits and lines of code written',
        b: 'Measure the quality of the designs they produce',
        c: 'Impact on team effectiveness and organizational capability',
        e: 'By how many buzzwords they use in management meetings',
        mmr: 360,
        tags: ["Technical Leadership & Influence", "Culture & Team Effectiveness"],
        explanation: 'The output is other people\'s output, so the measure is what the surrounding teams can now do that ' +
            'they could not before. Measuring the quality of their designs is closer than it looks and still ' +
            'measures individual work: excellent designs nobody adopts have had no effect, which is the ' +
            'distinction the scenario is drawing.'
    },
    {
        setup: 'Team A cannot ship until Team B finishes, and Team B learns this from a status meeting.',
        question: 'What is the best approach to managing dependencies between teams?',
        a: 'Tightly couple all services to maximize reuse of common code',
        b: 'Track dependencies on a shared programme plan',
        c: 'Design for loose coupling with clear ownership and SLAs',
        e: 'Force all teams to share a single giant database without schemas',
        mmr: 365,
        tags: ["Strategic Architecture & Systems Design", "Communications & Stakeholder Management"],
        explanation: 'The strongest move is removing the dependency rather than coordinating it, and where it must exist, ' +
            'an explicit contract with an owner and a commitment makes it something Team A can plan around. ' +
            'Tracking dependencies on a shared programme plan manages the symptom: a tracked dependency is still ' +
            'a queue.'
    },
    {
        setup: 'A proposed split gives each service one table and every feature now spans four services.',
        question: 'How should system boundaries be determined in microservices?',
        a: 'Create one microservice for each database table automatically',
        b: 'Split whenever a service exceeds a size threshold',
        c: 'Aligned with domain boundaries and team ownership',
        e: 'Ensure every service is exactly 1000 lines of code long',
        mmr: 375,
        tags: ["Strategic Architecture & Systems Design", "Culture & Team Effectiveness"],
        explanation: 'Boundaries should fall where the business changes independently, so a typical change lands inside ' +
            'one service and one team. The scenario is what happens when they follow the schema instead. One ' +
            'service per table, a size threshold and a fixed line count are all mechanical rules, and none of ' +
            'them knows anything about how the system changes.'
    },
    {
        setup: 'Teams file tickets asking the platform team to provision resources for them.',
        question: 'What is the most critical aspect of platform API design?',
        a: 'Expose all internal functionality directly without any abstraction',
        b: 'Matching the capabilities of the underlying provider',
        c: 'Enabling self-service while preventing misuse',
        e: 'Making the API responses as huge as possible',
        mmr: 370,
        tags: ["Platform & Developer Experience", "Strategic Architecture & Systems Design"],
        explanation: 'A platform earns its keep by taking itself out of the critical path, and the constraint half is what ' +
            'makes that safe: paths teams can walk alone, with the dangerous configurations unavailable. Exposing ' +
            'all internal functionality and matching the underlying provider both pass the underlying complexity ' +
            'straight through, which is a thin wrapper rather than a platform.'
    },
    {
        setup: 'A competitor launches a feature that your three-year technical direction did not anticipate.',
        question: 'How should technical strategy adapt to market changes?',
        a: 'Never change strategy once set regardless of market conditions',
        b: 'Reassess the whole strategy after each competitor release',
        c: 'Maintain the strategic direction while adjusting the tactics',
        e: 'Abandon all long-term projects every time a competitor launches a feature',
        mmr: 365,
        tags: ["Organization Strategy & Planning", "Technical Leadership & Influence"],
        explanation: 'Strategy that changes with every event is not strategy, and one that never changes stops describing ' +
            'reality, so the distinction is between the destination and the route. Reassessing the whole strategy ' +
            'after each competitor release sounds diligent and hands the direction to whoever ships next, which ' +
            'is a slower version of abandoning everything at every launch.'
    },
    {
        setup: 'The same feature took three days two years ago and takes three weeks now.',
        question: 'What is the key to maintaining velocity as codebase complexity grows?',
        a: 'Add more developers to the team and ignore architecture',
        b: 'Invest in faster builds and better tooling',
        c: 'Invest in reducing coupling and improving modularity',
        e: 'Demand developers work weekends to maintain the same pace',
        mmr: 370,
        tags: ["Platform & Developer Experience", "Strategic Architecture & Systems Design"],
        explanation: 'The slowdown comes from how much you must understand and change to make one alteration, so reducing ' +
            'coupling attacks the cause. Faster builds and better tooling are worth doing and address the wait ' +
            'rather than the reasoning, and adding developers while ignoring architecture makes coupling worse by ' +
            'adding coordination.'
    },
    {
        setup: 'An acquired product works, sells well and is written in a stack nobody here knows.',
        question: 'How should you approach technical debt in acquired companies?',
        a: 'Immediately rewrite everything from scratch before integration',
        b: 'Migrate it onto the standard stack first',
        c: 'Assess it strategically and integrate the pieces incrementally',
        e: 'Fire all the original developers so nobody remembers the debt',
        mmr: 375,
        tags: ["Organization Strategy & Planning", "Risk Management & Governance"],
        explanation: 'You bought something that works, so the first question is which debt actually blocks the value you ' +
            'paid for rather than which offends the standards. Rewriting everything and migrating to the standard ' +
            'stack first both start with a large rewrite that delivers nothing to customers and is usually where ' +
            'the acquired team\'s knowledge walks out of the door.'
    },
    {
        setup: 'A regulator requires that German customer data never leaves Germany.',
        question: 'What is the primary consideration for global data residency requirements?',
        a: 'Store all data in a single location to simplify operations',
        b: 'Encrypt the data so its location stops mattering',
        c: 'Compliance in each jurisdiction while keeping operations simple',
        e: 'Ignore the laws entirely until you get fined',
        mmr: 370,
        tags: ["Risk Management & Governance", "Strategic Architecture & Systems Design"],
        explanation: 'The requirement is non-negotiable, so the engineering question is meeting it without producing a ' +
            'system nobody can operate: one deployment per jurisdiction multiplies everything you run. Encrypting ' +
            'the data so its location stops mattering is a common misreading, since residency laws govern where ' +
            'data sits, not whether it is readable.'
    },
    {
        setup: 'Some workloads must stay in your datacentre and the rest belong in a public cloud.',
        question: 'How should infrastructure be designed for hybrid cloud environments?',
        a: 'Deploy identical infrastructure to every cloud provider always',
        b: 'Use only services available in both environments',
        c: 'Abstract infrastructure with portability for strategic components',
        e: 'Manually copy files between different cloud providers daily',
        mmr: 375,
        tags: ["Strategic Architecture & Systems Design", "Risk Management & Governance"],
        explanation: 'Portability is bought, not free, so you buy it where moving is plausible and use the better managed ' +
            'service everywhere else. Using only services available in both environments is the ' +
            'lowest-common-denominator trap: restricting yourself to the intersection gives up most of the value ' +
            'of both environments to preserve a symmetry nobody needs.'
    },
    {
        setup: 'Your senior interview loop is two algorithm rounds and strong candidates keep declining offers.',
        question: 'What is the best approach to technical interviews for senior roles?',
        a: 'Focus exclusively on leetcode-style algorithms and data structures',
        b: 'Ask about their previous projects in detail',
        c: 'Assess problem-solving, communication, and architectural judgment',
        e: 'Ask trick questions to make the candidate feel inferior',
        mmr: 360,
        tags: ["Culture & Team Effectiveness", "Technical Leadership & Influence"],
        explanation: 'A senior engineer is hired for judgement under ambiguity and for the ability to bring others along, ' +
            'and neither appears in an algorithm round. Asking about previous projects in detail is a genuine ' +
            'improvement and relies on self-report, which measures how well someone narrates past work rather ' +
            'than how they reason about a new problem.'
    },
    {
        setup: 'Two teams submit designs for the same problem and both are technically sound.',
        question: 'How should competing technical proposals be evaluated?',
        a: 'Choose whichever proposal the most senior person prefers',
        b: 'Combine the strongest parts of each proposal',
        c: 'Define clear criteria and make decision transparent',
        e: 'Reject all proposals to maintain the status quo indefinitely',
        mmr: 365,
        tags: ["Technical Leadership & Influence", "Communications & Stakeholder Management"],
        explanation: 'Agreeing what matters before comparing turns a contest into an assessment, and doing it in the open ' +
            'means the losing team understands the reasoning rather than suspecting politics. Combining the ' +
            'strongest parts of each proposal is the diplomatic answer that often produces a design with the ' +
            'coherence of neither original.'
    },
    {
        setup: 'Teams can provision anything through the platform and several have created costly misconfigurations.',
        question: 'What is the key principle in designing self-service platforms?',
        a: 'Allow users to do anything without any constraints or guidance',
        b: 'Offer as much flexibility as the underlying provider',
        c: 'Make the right thing easy and the wrong thing hard',
        e: 'Require 10 layers of manual approval for every self-service action',
        mmr: 370,
        tags: ["Platform & Developer Experience"],
        explanation: 'Self-service without constraints reproduces every mistake at speed, and self-service behind ' +
            'approvals is not self-service. Shaping the defaults so the safe path is the convenient one resolves ' +
            'both. Allowing anything without guidance and offering all the provider\'s flexibility are the same ' +
            'failure stated as a virtue, which is what the scenario has already demonstrated.'
    },
    {
        setup: 'A team asks what response time the checkout service should be held to.',
        question: 'How should system performance baselines be established?',
        a: 'Copy performance targets from competitor products exactly',
        b: 'Measure the current system and use that',
        c: 'Derived from user experience requirements and business SLAs',
        e: 'Set baselines based on performance during absolute zero traffic',
        mmr: 365,
        tags: ["Reliability & Operations at Scale", "Organization Strategy & Planning"],
        explanation: 'The target should come from what users need and what has been promised, not from what the system ' +
            'happens to do today. Measuring the current system and using that is the most common approach and ' +
            'cannot tell you whether the current number is fine or a long-standing problem nobody named.'
    },
    {
        setup: 'Engineering grew from forty to two hundred and decisions now take weeks to make.',
        question: 'What is the most important factor in organizational scaling?',
        a: 'Hire as many people as quickly as possible to scale fast',
        b: 'Introduce process to coordinate the larger group',
        c: 'Maintaining communication efficiency and shared context',
        e: 'Adding middle management layers as rapidly as possible',
        mmr: 370,
        tags: ["Culture & Team Effectiveness", "Organization Strategy & Planning"],
        explanation: 'Communication paths grow far faster than headcount, so what worked at forty collapses at two hundred ' +
            'unless shared context is deliberately maintained. Introducing process to coordinate the larger group ' +
            'is the standard response and treats process as a substitute for context, which is how organisations ' +
            'become slow rather than coordinated.'
    },
    {
        setup: 'Leadership wants a single number per team to compare engineering quality.',
        question: 'How should technical excellence be measured across teams?',
        a: 'Rank teams against each other and fire the bottom performers',
        b: 'Track defect counts found in production',
        c: 'System reliability, velocity, and learning culture',
        e: 'Measure lines of code produced per week per developer',
        mmr: 365,
        tags: ["Culture & Team Effectiveness", "Reliability & Operations at Scale"],
        explanation: 'Excellence shows up as systems that stay up, changes that ship, and teams that get better, and no ' +
            'single number captures all three. The count of defects found in production is the tempting single ' +
            'metric and rewards not finding defects, which is a different thing from not having them.'
    },
    {
        setup: 'A decision has been discussed for three weeks and two people still disagree.',
        question: 'What is the primary challenge in consensus-building for technical decisions?',
        a: 'Get 100% agreement from everyone before making any decision',
        b: 'Keeping the number of participants small',
        c: 'Balancing inclusive input against deciding in time',
        e: 'Ensuring nobody\'s feelings are ever hurt during technical debates',
        mmr: 360,
        tags: ["Technical Leadership & Influence", "Communications & Stakeholder Management"],
        explanation: 'Input improves a decision and unanimity is not the goal, so someone has to decide when enough has ' +
            'been heard. A small group still needs that, since two people can disagree for weeks. Getting 100% ' +
            'agreement is what the scenario has drifted into: consensus treated as unanimity gives every ' +
            'participant a veto and stalls on the last holdout.'
    },
    {
        setup: 'A target architecture exists on a slide and the current system resembles none of it.',
        question: 'How should architectural evolution be managed over years?',
        a: 'Design the perfect architecture once and never change it',
        b: 'Let each team move toward it as they see fit',
        c: 'Define vision with iterative steps and checkpoints',
        e: 'Tear everything down and start over completely every 2 years',
        mmr: 375,
        tags: ["Strategic Architecture & Systems Design", "Organization Strategy & Planning"],
        explanation: 'A destination with no route is a slide, and the checkpoints are what turn it into work that can be ' +
            'funded, sequenced and revised as reality changes. Letting each team move toward it as they see fit ' +
            'is the organic version, which produces movement in roughly the right direction and never converges.'
    },
    {
        setup: 'Two teams must integrate and keep discovering mismatched assumptions late.',
        question: 'What is the key to effective cross-team collaboration?',
        a: 'Merge all teams into one giant team to eliminate boundaries',
        b: 'Adopt the same tools across both teams',
        c: 'Clear interfaces between teams and genuinely shared goals',
        e: 'Require teams to write daily progress reports to each other',
        mmr: 360,
        tags: ["Communications & Stakeholder Management", "Culture & Team Effectiveness"],
        explanation: 'An explicit interface makes the assumptions visible early, and a shared goal stops each team ' +
            'optimising its own side of it. Adopting the same tools is the infrastructure answer: shared tooling ' +
            'helps and does not settle what either side expects of the other, which is what keeps surfacing late.'
    },
    {
        setup: 'A three-year platform vision competes with a feature customers are asking for this quarter.',
        question: 'How should technical vision be balanced with pragmatic delivery?',
        a: 'Only work on long-term vision and ignore all immediate needs',
        b: 'Deliver features now and revisit the vision annually',
        c: 'Make incremental progress toward vision while delivering value',
        e: 'Deliver terrible code fast and promise to fix it in the vision later',
        mmr: 370,
        tags: ["Technical Leadership & Influence", "Organization Strategy & Planning"],
        explanation: 'The durable pattern is choosing the version of this quarter\'s work that also moves the architecture, ' +
            'so the vision advances through delivery rather than competing with it. Delivering features now and ' +
            'revisiting the vision annually defers it indefinitely, since there is always a feature customers ' +
            'want this quarter.'
    },
    {
        setup: 'A nightly pipeline fails halfway and rerunning it double-counts yesterday\'s transactions.',
        question: 'What is the most critical aspect of data pipeline design at scale?',
        a: 'Process data as quickly as possible ignoring correctness guarantees',
        b: 'Validating the schema of incoming records',
        c: 'Idempotency and recoverability from failures',
        e: 'Writing complex custom parsers instead of standard libraries',
        mmr: 375,
        tags: ["Strategic Architecture & Systems Design", "Reliability & Operations at Scale"],
        explanation: 'Pipelines fail routinely, so the question is what a rerun does, and idempotency is what makes ' +
            'recovery safe rather than a second incident. The scenario is what its absence costs. Schema ' +
            'validation would not help, since a transaction counted twice is still a valid record. Exactly-once ' +
            'is usually achieved as at-least-once delivery plus idempotent processing rather than as a delivery ' +
            'guarantee.'
    },
    {
        setup: 'The team has doubled in nine months and the norms that used to be obvious no longer are.',
        question: 'How should engineering culture be maintained during rapid growth?',
        a: 'Let culture evolve organically without any intentional effort',
        b: 'Hire only candidates who match the existing team',
        c: 'Reinforce values through systems, practices, and visible leadership',
        e: 'Give everyone a company t-shirt and consider culture solved',
        mmr: 365,
        tags: ["Culture & Team Effectiveness", "Technical Leadership & Influence"],
        explanation: 'Culture transmitted by proximity stops transmitting once most people are new, so it has to be ' +
            'carried by what the systems reward and what leaders visibly do. Promotion decisions are the ' +
            'strongest signal available. Hiring only candidates who match the existing team preserves culture by ' +
            'narrowing who joins, which trades the team\'s range for its comfort.'
    },
    {
        setup: 'Two hundred customers share one deployment and each expects their data to be invisible to the rest.',
        question: 'What is the primary consideration when designing for multi-tenancy?',
        a: 'Give each tenant their own completely separate infrastructure',
        b: 'Allocating infrastructure cost fairly per tenant',
        c: 'Balancing tenant isolation against operational simplicity',
        e: 'Mix all tenant data in one table without any tenant ID columns',
        mmr: 370,
        tags: ["Strategic Architecture & Systems Design", "Risk Management & Governance"],
        explanation: 'Sharing is what makes the economics work and isolation is what makes it sellable, so every decision ' +
            'sits between them. Fair cost allocation is a later, smaller question. Completely separate ' +
            'infrastructure per tenant abandons multi-tenancy, which is a legitimate choice for a few large ' +
            'customers and does not scale to two hundred.'
    },
    {
        setup: 'The cloud bill arrives as one number and no team recognises any part of it as theirs.',
        question: 'How should infrastructure cost attribution be implemented?',
        a: 'Divide costs equally across all teams regardless of usage',
        b: 'Allocate the bill in proportion to team headcount',
        c: 'Tag resources and allocate based on actual usage',
        e: 'Hide all costs so engineers don\'t worry about money',
        mmr: 360,
        tags: ["Organization Strategy & Planning", "Risk Management & Governance"],
        explanation: 'Attribution has to follow what was actually consumed, or the number carries no signal a team can act ' +
            'on. Showback and chargeback are the two levels of consequence you can attach once the data exists. ' +
            'Dividing costs equally or by headcount is simple to compute and disconnects cost from behaviour ' +
            'entirely, which is the problem in the scenario.'
    },
    {
        setup: 'A quarterly review asks why velocity is falling and the answer is debt nobody has quantified.',
        question: 'What is the best approach to technical debt communication?',
        a: 'Hide technical debt to avoid uncomfortable stakeholder conversations',
        b: 'Raise it verbally whenever the topic comes up',
        c: 'Visual dashboards tied to business metrics',
        e: 'Complain constantly about debt but never propose solutions',
        mmr: 365,
        tags: ["Communications & Stakeholder Management", "Risk Management & Governance"],
        explanation: 'Debt competes with features for the same capacity, so it needs to arrive in the same form: visible, ' +
            'measured and connected to something the business already tracks. Adding a remediation plan turns a ' +
            'complaint into a proposal. Raising it verbally whenever the topic comes up is what usually happens ' +
            'and leaves no record between conversations.'
    },
    {
        setup: 'An architect proposes a service mesh and cannot name a problem it would solve here.',
        question: 'How should service mesh adoption be approached?',
        a: 'Adopt service mesh immediately for all services without evaluation',
        b: 'Adopt it for new services and leave existing ones alone',
        c: 'Evaluate against specific pain points and adopt incrementally',
        e: 'Only use service mesh because a blog post said it was cool',
        mmr: 375,
        tags: ["Strategic Architecture & Systems Design", "Organization Strategy & Planning"],
        explanation: 'A mesh is significant operational complexity, so it should answer a problem you can already name: ' +
            'inconsistent retries, unencrypted internal traffic, no tracing. Adopting it for new services only is ' +
            'a reasonable rollout strategy for an adoption already justified, and it does not supply the ' +
            'justification the scenario is missing.'
    },
    {
        setup: 'An API gateway has accumulated authentication, routing, transformation and some business rules.',
        question: 'What is the key principle in API gateway design?',
        a: 'Put all business logic and features into the gateway layer',
        b: 'Handle as many concerns as possible in one place',
        c: 'Simple, focused responsibilities with clear ownership',
        e: 'Bypass the gateway entirely for important internal services',
        mmr: 370,
        tags: ["Strategic Architecture & Systems Design", "Platform & Developer Experience"],
        explanation: 'A gateway sits in everyone\'s path, so whatever it owns becomes a shared dependency and a shared ' +
            'risk, and business rules there belong to no team while blocking all of them. Putting all business ' +
            'logic in the gateway, or as many concerns as possible in one place, describes how the scenario ' +
            'happened: each addition was individually reasonable.'
    },
    {
        setup: 'Nobody can say which services would break if the notifications service were retired.',
        question: 'How should system dependencies be documented and managed?',
        a: 'Rely entirely on tribal knowledge and never document dependencies',
        b: 'Ask each team to document their own dependencies',
        c: 'Service catalogs kept current by automated discovery',
        e: 'Keep dependencies in a spreadsheet that is updated yearly',
        mmr: 365,
        tags: ["Platform & Developer Experience", "Communications & Stakeholder Management"],
        explanation: 'Hand-maintained documentation of a changing system is wrong within weeks, so the catalogue has to be ' +
            'derived from what is actually running, through traces or registration. Asking each team to document ' +
            'its own dependencies and keeping a yearly spreadsheet both rely on people updating records that ' +
            'nothing forces them to update.'
    },
    {
        setup: 'Engineers report that four hours a day are spent in meetings and focus time has vanished.',
        question: 'What is the most effective way to reduce meeting overhead?',
        a: 'Schedule more meetings to discuss how to reduce meeting overhead',
        b: 'Shorten every meeting and cap attendee numbers',
        c: 'Clarify decision rights and default to async communication',
        e: 'Only invite managers to meetings and exclude all engineers',
        mmr: 355,
        tags: ["Communications & Stakeholder Management", "Culture & Team Effectiveness"],
        explanation: 'Most recurring meetings exist because nobody knows who decides, so everyone must be present. Making ' +
            'decision rights explicit removes the reason for the meeting rather than trimming it. An async ' +
            'default protects focus time, because people can read and reply when it suits their work. Shortening ' +
            'every meeting and capping attendee numbers treats the symptom and leaves the same number of ' +
            'interruptions in the day.'
    },
    {
        setup: 'A standard is documented, teams are asked to follow it, and compliance is around half.',
        question: 'How should technical standards be enforced at scale?',
        a: 'Have senior engineers manually review every single line of code',
        b: 'Publish the standard and rely on professional judgement',
        c: 'Automated tooling with clear exceptions process',
        e: 'Publicly shame engineers who violate standards on Slack',
        mmr: 370,
        tags: ["Risk Management & Governance", "Platform & Developer Experience"],
        explanation: 'Enforcement that depends on attention decays with scale, and enforcement with no exception process ' +
            'gets bypassed the first time it is wrong, so both halves are needed. Manual review of every line has ' +
            'that attention problem. Publishing the standard and relying on judgement is what the scenario ' +
            'already tried, and half compliance is the predictable result rather than a failure of discipline.'
    },
    {
        setup: 'A component was built with plugin points for four future cases and one of them arrived, differently.',
        question: 'What is the primary challenge in designing for extensibility?',
        a: 'Making everything configurable through XML configuration files',
        b: 'Deciding which extension mechanism to use',
        c: 'Balancing future flexibility against present simplicity',
        e: 'Writing code so abstract it literally does nothing by default',
        mmr: 365,
        tags: ["Strategic Architecture & Systems Design"],
        explanation: 'Extension points are guesses made when you know least, and every one you add is complexity paid now ' +
            'for a benefit that may never arrive in the shape you imagined. The scenario illustrates that ' +
            'exactly. Deciding which extension mechanism to use is a real decision and a later one, once you have ' +
            'established that the extension point is warranted.'
    },
    {
        setup: 'The platform backlog holds thirty requests and capacity for four this quarter.',
        question: 'How should platform roadmaps be prioritized?',
        a: 'Implement whatever features the loudest team requests first',
        b: 'Work through the backlog in the order requests arrived',
        c: 'Strategic leverage and how likely teams are to adopt it',
        e: 'Only build things that the platform engineers find fun',
        mmr: 370,
        tags: ["Organization Strategy & Planning", "Platform & Developer Experience"],
        explanation: 'A platform is justified by leverage, so the test is how many teams a capability serves and whether ' +
            'it will actually be adopted, since an unused capability is pure cost. Building for the loudest team ' +
            'and working in arrival order are the two ways platform teams become a ticket queue serving whoever ' +
            'asked most loudly or first.'
    },
    {
        setup: 'A critical vendor misses commitments and each side blames the other in status calls.',
        question: 'What is the key to successful technical partnerships with vendors?',
        a: 'Accept all vendor claims without verification and avoid any pushback',
        b: 'Write penalties into the contract for missed commitments',
        c: 'Aligning on mutual success and maintaining open communication',
        e: 'Treating vendors with extreme hostility to negotiate better prices',
        mmr: 360,
        tags: ["Organization Strategy & Planning", "Communications & Stakeholder Management"],
        explanation: 'A vendor who benefits from your success behaves differently from one managing a contract, and the ' +
            'difference shows exactly when something goes wrong. Open communication lets a slipping commitment ' +
            'surface before it is missed, while both sides can still act on it. Writing penalties into the ' +
            'contract is necessary and insufficient: penalties describe what happens after a failure and do ' +
            'nothing to make the relationship work before one.'
    },
    {
        setup: 'A downstream service starts receiving records with a field that is silently null.',
        question: 'How should data quality be ensured in distributed systems?',
        a: 'Hope that data stays consistent and fix issues when reported',
        b: 'Validate the schema of every incoming payload',
        c: 'Contract testing and data lineage tracking',
        e: 'Manually review every database row entered by users',
        mmr: 375,
        tags: ["Strategic Architecture & Systems Design", "Reliability & Operations at Scale"],
        explanation: 'Schema validation catches the wrong shape and not the wrong meaning, so contracts pin what producers ' +
            'promise and lineage tells you where a bad value entered and what it has already contaminated. ' +
            'Validating the schema of every payload, alone, passes a null straight through if the schema allows ' +
            'null in that field, and it cannot show where the null came from.'
    },
    {
        setup: 'One integration partner sends bursts that starve every other client of capacity.',
        question: 'What is the most important factor in API rate limiting design?',
        a: 'Block all requests that exceed arbitrary limits without warning',
        b: 'Setting the highest limit the service can survive',
        c: 'Fair access while protecting service stability',
        e: 'Rate limit based entirely on how much the user complains',
        mmr: 365,
        tags: ["Platform & Developer Experience", "Reliability & Operations at Scale"],
        explanation: 'Two goals at once: nobody can monopolise the service, and normal use never notices the limit exists. ' +
            'Setting the highest limit the service can survive protects stability and not fairness, which is the ' +
            'half the scenario needs, since one client can still consume everything below the ceiling.'
    },
    {
        setup: 'Every service dashboard is green and customers are reporting that checkout fails.',
        question: 'How should system health be defined and measured?',
        a: 'Track every possible metric and store it forever regardless of value',
        b: 'Alert on error rates from every service',
        c: 'Indicators that face users and track business outcomes',
        e: 'Define health as simply "server responds to ping"',
        mmr: 370,
        tags: ["Reliability & Operations at Scale", "Organization Strategy & Planning"],
        explanation: 'Health means users can do what they came for, and every component being up does not establish that, ' +
            'which is the scenario. Indicators anchored to user journeys catch what component metrics miss. Error ' +
            'rates from every service and a ping response both measure parts, which is why the dashboards are ' +
            'green during a real failure.'
    },
    {
        setup: 'A monolith is slowing delivery and a full microservices rewrite has been proposed.',
        question: 'What is the best approach to technical debt in monolithic applications?',
        a: 'Rewrite the entire monolith in microservices over a single quarter',
        b: 'Pause feature work until the debt is cleared',
        c: 'Incremental extraction using a strangler pattern with measured progress',
        e: 'Abandon the monolith and build a totally separate competitor app internally',
        mmr: 375,
        tags: ["Strategic Architecture & Systems Design", "Risk Management & Governance"],
        explanation: 'Extract the parts that are actually hurting, one at a time, each shipping something, so the work ' +
            'survives a change of priorities. Business value at each step is what keeps it funded. A full rewrite ' +
            'and a pause in feature work both require a long period with nothing delivered, which is where ' +
            'modernisation programmes are usually cancelled.'
    },
    {
        setup: 'Two hundred workloads must leave the datacentre and the lease expires in eighteen months.',
        question: 'How should cloud migration strategy be developed?',
        a: 'Migrate everything to the cloud as quickly as possible without planning',
        b: 'Lift and shift every workload unchanged',
        c: 'Prioritize by business value and technical feasibility',
        e: 'Only migrate the databases and leave applications on-premise',
        mmr: 370,
        tags: ["Organization Strategy & Planning", "Strategic Architecture & Systems Design"],
        explanation: 'Two hundred workloads do not deserve the same treatment: some should move unchanged, some rebuilt, ' +
            'and some retired, and sequencing by value and feasibility is what makes the deadline reachable. ' +
            'Lifting and shifting every workload unchanged is the fastest route and carries every inefficiency ' +
            'into a place where you now pay for it monthly.'
    },
    {
        setup: 'A team wants to start injecting failures into production and the organisation is nervous.',
        question: 'What is the primary consideration for chaos engineering implementation?',
        a: 'Randomly break production systems without any warning or preparation',
        b: 'Running the experiments only in a staging environment',
        c: 'Building confidence through small controlled experiments',
        e: 'Only run chaos experiments on Friday afternoons',
        mmr: 375,
        tags: ["Reliability & Operations at Scale", "Culture & Team Effectiveness"],
        explanation: 'The practice is an experiment with a stated hypothesis, a small blast radius and a way to stop, ' +
            'which is what separates it from breaking things. Running the experiments only in staging is the safe ' +
            'compromise that also removes most of the value, since staging is precisely where the conditions you ' +
            'are worried about do not exist.'
    },
    {
        setup: 'Documentation exists, is uneven, and most engineers avoid writing it.',
        question: 'How should technical writing quality be improved organization-wide?',
        a: 'Hire a team of professional writers to rewrite all documentation',
        b: 'Require a writing course for every engineer',
        c: 'Templates and examples, plus a culture of feedback',
        e: 'Ban engineers from writing and mandate video tutorials only',
        mmr: 360,
        tags: ["Communications & Stakeholder Management", "Culture & Team Effectiveness"],
        explanation: 'Most engineers write badly because starting is hard and nobody responds, so templates remove the ' +
            'blank page and review makes writing a normal thing to improve. A required course leaves both ' +
            'problems in place. Professional writers produce good documents that go stale, because the people ' +
            'changing the system are still not the people writing about it.'
    },
    {
        setup: 'During an outage six engineers investigate in parallel and nobody is coordinating.',
        question: 'What is the key to effective incident management?',
        a: 'Immediately assign blame and document all individual mistakes publicly',
        b: 'Maintain runbooks for the known failure modes',
        c: 'Clear roles during the incident and a blameless culture',
        e: 'Denying an incident is happening until it resolves itself naturally',
        mmr: 365,
        tags: ["Reliability & Operations at Scale", "Culture & Team Effectiveness"],
        explanation: 'Defined roles stop six people duplicating each other and leaving communication to nobody, and a ' +
            'blameless culture is what keeps information flowing while it still matters. Name one person to ' +
            'coordinate before anyone starts to investigate. Runbooks help with failures somebody predicted, and ' +
            'the incidents that need coordination are usually the ones nobody did.'
    },
    {
        setup: 'The codebase carries four hundred flags and roughly forty are still doing anything.',
        question: 'How should feature flags be managed at scale?',
        a: 'Never remove feature flags once they are created to avoid risk',
        b: 'Review the flag list at the end of each quarter',
        c: 'Lifecycle management with expiry dates and automated cleanup',
        e: 'Store all feature flags in a single massive hardcoded switch statement',
        mmr: 370,
        tags: ["Platform & Developer Experience", "Risk Management & Governance"],
        explanation: 'Flags are added under delivery pressure and removed under none, so removal has to be automatic or ' +
            'the ratio in the scenario is inevitable. Giving each flag an expiry at creation is what makes ' +
            'cleanup happen. Reviewing the flag list at the end of each quarter is the manual version and loses ' +
            'to the same pressure every quarter.'
    },
    {
        setup: 'A change takes twenty minutes to build, deploy and verify before a developer sees the result.',
        question: 'What is the most important aspect of developer experience?',
        a: 'Provide the latest trendy developer tools regardless of actual productivity impact',
        b: 'Standardising the tools every team uses',
        c: 'Removing friction from common workflows',
        e: 'Buying expensive ergonomic chairs for everyone',
        mmr: 365,
        tags: ["Platform & Developer Experience"],
        explanation: 'The cost is not the twenty minutes but the loss of flow: at that latency people batch changes and ' +
            'stop experimenting. Find the wait that developers hit most often and shorten it first. Trendy tools ' +
            'and standardised tools are both about tool choice, and a standard slow toolchain is still slow.'
    },
    {
        setup: 'A decision made two years ago looks obviously wrong and nobody remembers the constraints.',
        question: 'How should architectural decisions be documented?',
        a: 'Write exhaustive documentation for every possible future scenario imaginable',
        b: 'Record the chosen approach in the design document',
        c: 'Architecture Decision Records with context and rationale',
        e: 'Keep all decisions in a single 1000-page Google Doc',
        mmr: 360,
        tags: ["Communications & Stakeholder Management", "Strategic Architecture & Systems Design"],
        explanation: 'What was known and what was rejected is the part that ages usefully, because it lets a later reader ' +
            'tell a wrong decision from a decision whose constraints have gone. Recording the chosen approach in ' +
            'the design document keeps the outcome only, which is exactly what leaves the scenario unanswerable.'
    },
    {
        setup: 'A streaming job restarts and re-emits aggregates for windows it already published.',
        question: 'What is the primary challenge in stream processing at scale?',
        a: 'Choosing the most popular stream processing framework available',
        b: 'Keeping end-to-end latency low',
        c: 'Managing state and guaranteeing exactly-once semantics',
        e: 'Ensuring the stream graphics look cool on the monitoring dashboard',
        mmr: 380,
        tags: ["Strategic Architecture & Systems Design", "Reliability & Operations at Scale"],
        explanation: 'A stream job holds state that must survive restarts and rescaling, and its effects must not double ' +
            'when it recovers, which is the scenario. Windowing and late data are the other half of the same ' +
            'difficulty. Latency is what people optimise and rarely what breaks correctness.'
    },
    {
        setup: 'A replacement service is ready and nobody can prove it behaves like the one it replaces.',
        question: 'How should system migrations be validated?',
        a: 'Immediately switch all traffic at once and hope for the best',
        b: 'Move traffic across a few percent at a time',
        c: 'Dark traffic and parallel runs with metrics comparison',
        e: 'Ask a junior developer if the new system looks okay',
        mmr: 375,
        tags: ["Reliability & Operations at Scale", "Risk Management & Governance"],
        explanation: 'Running both on real traffic and comparing outputs proves equivalence before any user depends on the ' +
            'new one, which is the evidence the scenario lacks. A gradual cutover follows that comparison. Moving ' +
            'traffic across a few percent at a time, alone, exposes real users to differences you have not yet ' +
            'detected.'
    },
    {
        setup: 'A column must be renamed while old and new application versions run side by side.',
        question: 'What is the best approach to database schema evolution?',
        a: 'Make all schema changes in a single large migration during maintenance',
        b: 'Deploy the schema change and the code together',
        c: 'Backward compatible changes using the expand and contract pattern',
        e: 'Just drop and recreate the tables if data is lost it\'s fine',
        mmr: 370,
        tags: ["Strategic Architecture & Systems Design", "Reliability & Operations at Scale"],
        explanation: 'Add the new column, write both, migrate, switch reads, then drop the old one: every intermediate ' +
            'state works for both versions, which is what the scenario requires. Deploying the schema change and ' +
            'the code together assumes an instantaneous switchover that does not exist during a rolling deploy.'
    },
    {
        setup: 'The platform has been up all year and product teams still route around it.',
        question: 'How should success metrics for platform teams be defined?',
        a: 'Focus exclusively on platform uptime and ignore user satisfaction',
        b: 'Count the number of teams onboarded',
        c: 'Velocity and satisfaction measured in the product teams',
        e: 'Count how many new microservices the platform team launches weekly',
        mmr: 365,
        tags: ["Platform & Developer Experience", "Organization Strategy & Planning"],
        explanation: 'The platform exists to make other teams faster, so the measure lives in those teams, and the ' +
            'scenario shows why uptime alone says nothing. Counting the teams onboarded measures onboarding ' +
            'rather than benefit, and teams can be onboarded by mandate while still working around it.'
    },
    {
        setup: 'An engineer paged at 3am must decide which of nine components is misbehaving.',
        question: 'What is the key consideration in designing for operational simplicity?',
        a: 'Add as many monitoring dashboards and alerts as technically possible',
        b: 'Reducing the number of services in the system',
        c: 'Making systems easy to understand and debug',
        e: 'Removing all logs so operators aren\'t overwhelmed by information',
        mmr: 370,
        tags: ["Reliability & Operations at Scale", "Strategic Architecture & Systems Design"],
        explanation: 'Simplicity here means a tired person can form a correct picture quickly, which is a property of the ' +
            'design rather than of the component count: a few large, opaque services can be as hard to diagnose ' +
            'as nine small ones. Adding every possible dashboard and removing all logs are opposite errors around ' +
            'the same misunderstanding: more signal and less signal both fail if neither is organised around the ' +
            'questions being asked.'
    },
    {
        setup: 'A newly promoted staff engineer finds that being right is not moving anything.',
        question: 'How should technical influence be built across an organization?',
        a: 'Assert dominance by being the most technically skilled person always',
        b: 'Build relationships with the senior engineers who decide',
        c: 'Consistent delivery and helping others succeed',
        e: 'Constantly correcting people\'s grammar in technical documents',
        mmr: 360,
        tags: ["Technical Leadership & Influence", "Culture & Team Effectiveness"],
        explanation: 'Influence accrues to people who reliably deliver what they promise and who make others more ' +
            'effective, which is earned repeatedly rather than granted with a title. Building relationships with ' +
            'the senior engineers who decide is aimed at the few, and influence that rests on access disappears ' +
            'when those people change roles.'
    },
    {
        setup: 'An experienced hire is three weeks in and has not touched anything that matters.',
        question: 'What is the most effective way to onboard senior engineers?',
        a: 'Throw them into the deep end with no support or guidance',
        b: 'Have them shadow another engineer for the first month',
        c: 'Progressively more responsible tasks supported by mentorship and coaching',
        e: 'Make them fix legacy bugs for their entire first year',
        mmr: 355,
        tags: ["Culture & Team Effectiveness", "Technical Leadership & Influence"],
        explanation: 'Real ownership is how someone learns a system and how the team learns to trust them, and the support ' +
            'is what keeps early ownership from being a gamble. The deep end and a month of shadowing are the two ' +
            'extremes: no scaffolding at all, or watching for so long that the person contributes nothing and ' +
            'starts to doubt the hire.'
    },
    {
        setup: 'A field must be removed from an API that dozens of external clients still read.',
        question: 'How should API breaking changes be managed?',
        a: 'Ship breaking changes immediately without any migration support',
        b: 'Release a new major version and switch to it',
        c: 'Long deprecation periods with clear migration paths',
        e: 'Email all clients the night before the breaking change goes live',
        mmr: 365,
        tags: ["Platform & Developer Experience", "Communications & Stakeholder Management"],
        explanation: 'External clients upgrade on their own schedules, so the change needs time, a documented path and ' +
            'ideally telemetry showing who is still on the old behaviour. Expect to run both versions during the ' +
            'transition. Releasing a new major version and switching to it leaves out the part that costs the ' +
            'effort: getting anyone to move.'
    },
    {
        setup: 'Governance was introduced to reduce risk and teams now wait two weeks for approvals.',
        question: 'What is the primary goal of platform governance?',
        a: 'Prevent all innovation to maintain perfect stability and consistency',
        b: 'Keeping infrastructure spending within budget',
        c: 'Enabling innovation while managing risk',
        e: 'Ensuring platform engineers have ultimate power over product teams',
        mmr: 370,
        tags: ["Risk Management & Governance", "Platform & Developer Experience"],
        explanation: 'Governance that only subtracts is measured by what it prevents and never by what it enables, which ' +
            'is how the scenario happened. Good governance makes safe things fast, so most requests need no ' +
            'approval at all. Keeping infrastructure spending within budget is one input, not the purpose: a ' +
            'platform can stay within budget while teams still wait two weeks or ship unsafe changes.'
    },
    {
        setup: 'A recovery runbook exists and has never been executed against anything but a document review.',
        question: 'How should disaster recovery testing be approached?',
        a: 'Never test disaster recovery because testing might cause issues',
        b: 'Verify that backups restore successfully each year',
        c: 'Regular partial tests with game days',
        e: 'Test DR by randomly pulling power cords in the datacenter',
        mmr: 375,
        tags: ["Reliability & Operations at Scale", "Risk Management & Governance"],
        explanation: 'Frequent partial exercises find the steps that have silently stopped matching reality, and they do ' +
            'it while someone is watching rather than during an outage. Verifying that backups restore each year ' +
            'tests one component annually, and most recovery failures are in the procedure and the people rather ' +
            'than in the backup file.'
    },
    {
        setup: 'A mentee brings you a design problem and you can see the answer immediately.',
        question: 'What is the key to effective technical mentorship?',
        a: 'Give direct answers immediately without letting mentees think',
        b: 'Review their code and comment on what to change',
        c: 'Asking questions that build their own problem-solving skills',
        e: 'Doing all the work for them so they see how it\'s done properly',
        mmr: 360,
        tags: ["Technical Leadership & Influence", "Culture & Team Effectiveness"],
        explanation: 'Handing over the answer solves this problem and teaches nothing transferable, where a question that ' +
            'exposes your reasoning builds the ability to reach it alone. Reviewing their code and commenting on ' +
            'what to change is useful and narrow: review corrects a specific artefact after the thinking has ' +
            'already happened.'
    },
    {
        setup: 'One slow dependency exhausts a shared thread pool and the whole service stops responding.',
        question: 'How should service dependencies be managed to prevent cascading failures?',
        a: 'Build perfectly reliable services that never fail under any circumstances',
        b: 'Set aggressive timeouts on every outbound call',
        c: 'Circuit breakers and deliberate graceful degradation',
        e: 'Implement infinite retries for all failed service calls',
        mmr: 375,
        tags: ["Reliability & Operations at Scale", "Strategic Architecture & Systems Design"],
        explanation: 'Stop calling what is failing, and keep serving a reduced version of the feature rather than nothing. ' +
            'Bulkheads also contain the damage, by not sharing the pool at all. Aggressive timeouts are necessary ' +
            'and insufficient: they bound each call and, at enough volume, still exhaust the pool exactly as the ' +
            'scenario describes.'
    },
    {
        setup: 'A team proposes a database none of them has run in production and the benchmarks look good.',
        question: 'What is the most important factor in database selection?',
        a: 'Select the database that has the most GitHub stars currently',
        b: 'Benchmark results on your expected workload',
        c: 'Operational maturity and team expertise',
        e: 'Choose whatever the newest tutorial video recommends',
        mmr: 370,
        tags: ["Organization Strategy & Planning", "Strategic Architecture & Systems Design"],
        explanation: 'You will live with backups, upgrades, failover and debugging at three in the morning, and a database ' +
            'nobody can operate is a poor choice however well it performs. A benchmark on your expected workload ' +
            'is real evidence about one dimension and is measured on the day everything is healthy.'
    },
    {
        setup: 'You have fifteen minutes with the executive team to explain why a platform investment matters.',
        question: 'How should technical presentations be structured for executive audiences?',
        a: 'Focus entirely on technical details and implementation specifics',
        b: 'Simplify the technical explanation as much as possible',
        c: 'Business impact first with supporting technical details',
        e: 'Use maximum jargon to prove your technical superiority',
        mmr: 365,
        tags: ["Communications & Stakeholder Management"],
        explanation: 'They are allocating resources, so lead with the decision and its consequences and keep the technical ' +
            'material available to support it. Simplifying the technical explanation is the well-meant version ' +
            'that still centres the technology: it does not turn the explanation into a reason to spend money.'
    },
    {
        setup: 'Every component behaves correctly in isolation and the system as a whole misbehaves under load.',
        question: 'What is the primary challenge in managing technical complexity?',
        a: 'Hiring enough senior engineers to understand all the complexity',
        b: 'Documenting how each component works',
        c: 'Emerging behaviour from interactions between components',
        e: 'Explaining the complexity to junior developers',
        mmr: 375,
        tags: ["Strategic Architecture & Systems Design", "Risk Management & Governance"],
        explanation: 'The difficulty is not in any part but between them: retries amplify load, timeouts interact with ' +
            'queues, and the result is behaviour nobody designed. Hiring more senior engineers and documenting ' +
            'each component address understanding of components, and in the scenario each component already ' +
            'behaves correctly in isolation. Test the parts together under load.'
    },
    {
        setup: 'Six teams have six answers to the same question and a standard would help.',
        question: 'How should cross-team standards be established?',
        a: 'Have the CTO dictate all standards without team consultation',
        b: 'Adopt whichever approach the largest team already uses',
        c: 'Collaborative working groups with clear decision process',
        e: 'Let the most aggressive engineer write all the standards',
        mmr: 360,
        tags: ["Risk Management & Governance", "Culture & Team Effectiveness"],
        explanation: 'Practitioners write standards they will follow, and a stated decision process is what stops the ' +
            'group discussing indefinitely. Adopting the largest team\'s approach resolves it by size rather than ' +
            'merit, which is fast and produces a standard the other five teams comply with rather than believe.'
    },
    {
        setup: 'An end-to-end suite spanning thirty services is slow, flaky and blocks every release.',
        question: 'What is the key consideration in microservices testing strategy?',
        a: 'Test everything with comprehensive end-to-end tests for all scenarios',
        b: 'Run the end-to-end suite less frequently',
        c: 'Contract tests between services and production monitoring',
        e: 'Rely solely on manual testing by QA engineers before release',
        mmr: 370,
        tags: ["Reliability & Operations at Scale", "Strategic Architecture & Systems Design"],
        explanation: 'Contract tests verify each side of an agreement independently, so confidence does not require ' +
            'assembling thirty services, and monitoring covers what only production can show. Running the ' +
            'end-to-end suite less often keeps the same fragile suite and simply learns about breakage later.'
    },
    {
        setup: 'Platform API calls are up forty percent and teams report the platform is hard to use.',
        question: 'How should platform adoption be measured?',
        a: 'Count the total number of API calls regardless of success or value',
        b: 'Count the teams that have integrated with it',
        c: 'Value delivered to teams and how satisfied they are',
        e: 'By forcing teams to adopt it and counting compliance',
        mmr: 365,
        tags: ["Platform & Developer Experience", "Organization Strategy & Planning"],
        explanation: 'Usage counts activity, which can rise because the platform is mandatory or because it takes several ' +
            'calls to do anything, and the scenario shows both readings are available. Value and satisfaction say ' +
            'whether it is helping. Counting the teams that have integrated measures integrations rather than ' +
            'benefit.'
    },
    {
        setup: 'On-call receives ninety alerts a night and acknowledges most without reading them.',
        question: 'What is the most effective approach to reducing alert fatigue?',
        a: 'Send every possible system event as an alert to all engineers',
        b: 'Route alerts to the team that owns each service',
        c: 'Actionable alerts tied to something a customer notices',
        e: 'Mute all alerts and check dashboards manually once a day',
        mmr: 370,
        tags: ["Reliability & Operations at Scale", "Culture & Team Effectiveness"],
        explanation: 'An alert should mean a human must act now and something a user cares about is wrong; everything else ' +
            'belongs on a dashboard. Routing alerts to the owning team improves who is woken and not how often, ' +
            'so the ninety alerts are distributed rather than reduced.'
    },
    {
        setup: 'A strategy exists and engineers cannot connect this sprint to any part of it.',
        question: 'How should technical strategy be communicated to engineering teams?',
        a: 'Send a single annual email with the entire strategy document',
        b: 'Present the strategy at a quarterly all-hands',
        c: 'Regular updates with clear connection to daily work',
        e: 'Write a 100-page manifesto and require a quiz to read it',
        mmr: 360,
        tags: ["Communications & Stakeholder Management", "Technical Leadership & Influence"],
        explanation: 'Strategy becomes real when someone can see how today\'s ticket serves it, so the communication that ' +
            'works is frequent and tied to current work. A quarterly all-hands is better than an annual email and ' +
            'still an event: people remember the slides for a week and the connection to daily work is never ' +
            'drawn.'
    },
    {
        setup: 'External developers keep filing support tickets asking how to authenticate.',
        question: 'What is the primary goal of API documentation?',
        a: 'Document every internal implementation detail exhaustively',
        b: 'List every endpoint with its parameters',
        c: 'Enable successful integration with minimal support',
        e: 'To meet an arbitrary compliance requirement for documentation',
        mmr: 365,
        tags: ["Platform & Developer Experience", "Communications & Stakeholder Management"],
        explanation: 'The test is whether somebody can get to a working integration without asking a human, which is ' +
            'measurable in the support queue. A list of every endpoint with its parameters is a reference and is ' +
            'what most APIs already have: it does not tell a newcomer where to start, which is what generates the ' +
            'tickets.'
    },
    {
        setup: 'A service pages three different teams at night and none considers itself responsible.',
        question: 'How should service ownership be defined?',
        a: 'Assign ownership to whoever wrote the most code in the service',
        b: 'Assign it to the team that calls the service most',
        c: 'One team clearly accountable for its reliability and its evolution',
        e: 'The newest person on the team automatically owns all legacy services',
        mmr: 370,
        tags: ["Culture & Team Effectiveness", "Reliability & Operations at Scale"],
        explanation: 'Ownership means one team is answerable for whether it works and where it goes, which is what the ' +
            'scenario lacks. When three teams get the page, each one can assume that another will fix the ' +
            'service. Ownership covers the whole lifecycle, including retirement. Assigning by who wrote the most ' +
            'code or by who calls the service most does not create accountability: the original author may have ' +
            'left, and the heaviest caller has the least control.'
    },
    {
        setup: 'On-call is paged nightly by the same three recurring problems and nobody wants the rotation.',
        question: 'What is the key to sustainable on-call rotations?',
        a: 'Pay everyone enough that they don\'t mind constant interruptions',
        b: 'Add more people so each rotation comes round less often',
        c: 'Reduced toil and escalation policies that actually work',
        e: 'Make one person do it permanently so others don\'t have to',
        mmr: 365,
        tags: ["Reliability & Operations at Scale", "Culture & Team Effectiveness"],
        explanation: 'A rotation is sustainable when most nights are quiet, so the work is eliminating the recurring ' +
            'causes and giving on-call the authority to escalate. Adding more people spreads the pain and paying ' +
            'more compensates for it, but neither reduces it, and the three problems still happen every night.'
    },
    {
        setup: 'A two-week estimate becomes six because the area is tangled and nobody said so upfront.',
        question: 'How should technical debt be factored into project estimates?',
        a: 'Hide technical debt from estimates to make timelines look better',
        b: 'Add a buffer to the estimate to cover it',
        c: 'Explicitly identify the debt and communicate its impact',
        e: 'Always multiply the estimate by 10 to account for technical debt secretly',
        mmr: 360,
        tags: ["Communications & Stakeholder Management", "Risk Management & Governance"],
        explanation: 'Naming the debt turns an inflated estimate into a decision: pay the tax again, or fix the cause and ' +
            'make later projects in that area cheaper. Adding a buffer and secretly multiplying the estimate both ' +
            'bury it in a number, so the tax is paid indefinitely and nobody ever learns it is being paid.'
    },
    {
        setup: 'A price changes and cached copies keep serving the old value for an unpredictable while.',
        question: 'What is the most important aspect of cache invalidation strategy?',
        a: 'Never invalidate caches to maximize performance at all costs',
        b: 'Choosing the shortest time-to-live you can afford',
        c: 'Consistency guarantees that match the business requirement',
        e: 'Clear the entire cache every 5 minutes just to be safe',
        mmr: 370,
        tags: ["Strategic Architecture & Systems Design", "Reliability & Operations at Scale"],
        explanation: 'How stale a value may be is a business question before it is a technical one, and a price differs ' +
            'from a follower count. Choosing the shortest time-to-live you can afford optimises one direction ' +
            'blindly: a very short lifetime can remove much of the benefit of caching while still permitting ' +
            'stale reads.'
    },
    {
        setup: 'A request takes four seconds and three engineers each have a different theory about where.',
        question: 'How should system bottlenecks be identified?',
        a: 'Guess which components are slow based on team intuition',
        b: 'Add timing logs to the components you suspect',
        c: 'End-to-end tracing with request flow analysis',
        e: 'Rewrite everything in Rust and assume bottlenecks are gone',
        mmr: 375,
        tags: ["Reliability & Operations at Scale", "Strategic Architecture & Systems Design"],
        explanation: 'Tracing shows where the four seconds actually went across every hop, without needing a theory first. ' +
            'Adding timing logs to the components you suspect is the common approach and only measures what ' +
            'somebody already suspected, so a bottleneck in an unsuspected place stays invisible.'
    },
    {
        setup: 'A field is renamed in an event and three consumers you cannot deploy with break.',
        question: 'What is the primary consideration for event schema design?',
        a: 'Add every possible field to every event for maximum information',
        b: 'Keeping the payload as small as possible',
        c: 'Evolvability without breaking the consumers already reading it',
        e: 'Send raw database row dumps as events to save serialization time',
        mmr: 370,
        tags: ["Strategic Architecture & Systems Design", "Platform & Developer Experience"],
        explanation: 'Consumers upgrade independently, so schemas must change without breaking readers, which in practice ' +
            'means adding rather than renaming or removing. A small payload is cheaper to send, but renaming a ' +
            'field in it still breaks consumers. Raw database row dumps are the specific trap worth naming: they ' +
            'couple every consumer to your schema, so any refactor becomes a breaking change.'
    },
    {
        setup: 'A backlog lists forty automation candidates and there is capacity for a handful.',
        question: 'How should infrastructure automation be prioritized?',
        a: 'Automate everything possible immediately regardless of ROI',
        b: 'Automate whatever is quickest to script',
        c: 'Focus on high-frequency, high-risk operations',
        e: 'Only automate tasks that the manager personally finds annoying',
        mmr: 365,
        tags: ["Platform & Developer Experience", "Organization Strategy & Planning"],
        explanation: 'Frequency multiplies the saving and risk multiplies the value of removing human error, so the two ' +
            'together rank the list. Automating whatever is quickest to script optimises for the cost of building ' +
            'rather than the value returned, which is how the easy and useless things get automated first.'
    },
    {
        setup: 'During an outage, engineers, executives and customers all want to know what is happening.',
        question: 'What is the key to effective incident communication?',
        a: 'Share every technical detail with all stakeholders immediately',
        b: 'Post one update to a shared channel everyone can read',
        c: 'Clear status and impact for different audiences',
        e: 'Remain completely silent until the incident is fully resolved',
        mmr: 360,
        tags: ["Communications & Stakeholder Management", "Reliability & Operations at Scale"],
        explanation: 'Each audience needs a different thing: responders need technical state, executives need scope and ' +
            'expected duration, customers need impact and what to do. One update in a shared channel is efficient ' +
            'for the sender and serves none of them well, which is how executives end up interrupting the ' +
            'responders for a translation.'
    },
    {
        setup: 'A team changes a response field and another team discovers it in production.',
        question: 'How should team API contracts be maintained?',
        a: 'Rely on verbal agreements and informal understandings between teams',
        b: 'Announce changes in a shared channel before shipping',
        c: 'Versioned specifications backed by automated contract testing',
        e: 'Change them constantly to ensure teams are staying agile',
        mmr: 370,
        tags: ["Platform & Developer Experience", "Strategic Architecture & Systems Design"],
        explanation: 'A contract enforced by tests fails the build when it is broken, which is the only mechanism here ' +
            'that does not depend on somebody remembering. Announcing changes in a shared channel relies on ' +
            'attention at both ends: the producer must remember to announce and the consumer must read it, and ' +
            'the scenario is what happens when either lapses.'
    },
    {
        setup: 'Releases go out monthly, each carries six weeks of change, and every one is tense.',
        question: 'What is the most effective way to reduce deployment risk?',
        a: 'Deploy only once per quarter with extensive manual testing',
        b: 'Extend the QA period before each release',
        c: 'Small, frequent deployments with quick rollback',
        e: 'Deploy directly to production from a developer\'s laptop',
        mmr: 375,
        tags: ["Reliability & Operations at Scale", "Risk Management & Governance"],
        explanation: 'Risk scales with batch size: a small change is easy to reason about, easy to attribute when ' +
            'something breaks and easy to undo. A progressive rollout limits exposure further. Deploying once per ' +
            'quarter and extending the QA period both enlarge the batch to reduce the number of scary events, ' +
            'which makes each one scarier.'
    },
    {
        setup: 'The observability bill now rivals the production infrastructure it watches.',
        question: 'How should observability be balanced with cost?',
        a: 'Track and store every possible metric forever without sampling',
        b: 'Shorten how long all telemetry is retained',
        c: 'Focus on actionable signals tied to business SLOs',
        e: 'Turn off all monitoring to save money completely',
        mmr: 370,
        tags: ["Reliability & Operations at Scale", "Organization Strategy & Planning"],
        explanation: 'Start from the questions you actually need answered and keep what answers them, which usually ' +
            'removes far more than a retention change would. Strategic sampling keeps high-cardinality data ' +
            'affordable. Shortening retention for all telemetry is a blunt cut that shrinks the window for ' +
            'everything, including the signals you rely on during an incident.'
    },
    {
        setup: 'Leadership wants the system to run on two cloud providers to reduce dependency.',
        question: 'What is the primary challenge in designing for multi-cloud?',
        a: 'Use every unique feature from every cloud provider simultaneously',
        b: 'Managing two sets of billing and accounts',
        c: 'Abstraction complexity weighed against cloud-specific optimisation',
        e: 'Remembering which web portal to log into for each service',
        mmr: 380,
        tags: ["Strategic Architecture & Systems Design", "Risk Management & Governance"],
        explanation: 'Portability means restricting yourself to what both providers offer, or building an abstraction over ' +
            'their differences, and both give up the managed services that made the cloud worth using. Managing ' +
            'two sets of billing and accounts is a real operational cost and much the smaller one. Weigh what you ' +
            'give up before you commit to two providers.'
    },
    {
        setup: 'A dashboard ranks teams by deployment frequency and teams have started gaming it.',
        question: 'How should engineering metrics be used?',
        a: 'Rank and compare teams publicly to drive competition',
        b: 'Set targets each team must meet quarterly',
        c: 'System improvement and organisational learning',
        e: 'Use them strictly to determine annual bonuses',
        mmr: 365,
        tags: ["Culture & Team Effectiveness", "Organization Strategy & Planning"],
        explanation: 'A measure used to judge people stops measuring the thing, which is exactly the gaming described. ' +
            'Used to prompt investigation, the same numbers stay informative. Public rankings, quarterly targets ' +
            'and bonuses all attach consequences to the number.'
    },
    {
        setup: 'A design review asks how the system behaves when a dependency is unavailable, and nobody knows.',
        question: 'What is the key principle in building resilient distributed systems?',
        a: 'Build perfectly reliable systems that never fail under any condition',
        b: 'Choose the most reliable component at every layer',
        c: 'Design for failure and degrade the service gracefully',
        e: 'Add infinite loops of retry logic for every network call',
        mmr: 375,
        tags: ["Strategic Architecture & Systems Design", "Reliability & Operations at Scale"],
        explanation: 'Components will fail, so the design question is what the system does then, and a reduced service ' +
            'usually beats an error page. Choosing the most reliable component at every layer is the ' +
            'reliability-through-quality instinct: even at four nines each, enough dependencies mean something is ' +
            'always broken somewhere.'
    },
    {
        setup: 'A platform API used by thirty teams must be retired within the year.',
        question: 'How should platform deprecations be communicated?',
        a: 'Shut down the platform immediately without any advance notice',
        b: 'Announce the deprecation date well in advance',
        c: 'Long runway with migration support and clear timeline',
        e: 'Put a tiny banner at the bottom of the documentation page',
        mmr: 370,
        tags: ["Communications & Stakeholder Management", "Platform & Developer Experience"],
        explanation: 'Thirty teams have their own roadmaps, so the deprecation competes with their work, and help ' +
            'migrating is what actually moves them. Announcing the date well in advance is necessary and not ' +
            'sufficient: an announced date with no assistance produces a rush at the deadline and requests to ' +
            'extend it.'
    },
    {
        setup: 'Four internal APIs paginate, filter and report errors in four different ways.',
        question: 'What is the most important factor in API consistency?',
        a: 'Copy every API design from the most popular tech companies',
        b: 'Documenting each API thoroughly',
        c: 'Predictable patterns across your organization',
        e: 'Ensure every endpoint returns a completely different data structure',
        mmr: 365,
        tags: ["Platform & Developer Experience", "Strategic Architecture & Systems Design"],
        explanation: 'Consistency means knowledge transfers: having used one API, a developer can guess the next, which is ' +
            'what the scenario destroys. Shared design guidelines produce it. Documenting each API thoroughly ' +
            'compensates for inconsistency rather than removing it, since every API still has to be learned ' +
            'separately, however well each is described.'
    },
    {
        setup: 'A television appearance could bring fifty times normal traffic on an unknown evening.',
        question: 'How should system capacity be planned for black swan events?',
        a: 'Provision for maximum theoretical capacity at all times',
        b: 'Provision for several times the usual peak',
        c: 'Elastic scaling with safety buffers and load shedding',
        e: 'Ignore them because they are rare by definition',
        mmr: 375,
        tags: ["Reliability & Operations at Scale", "Risk Management & Governance"],
        explanation: 'Keeping capacity for fifty times normal traffic running until an unknown evening is wasteful, so the ' +
            'design has to scale quickly and, past some point, deliberately serve less rather than fall over. ' +
            'Shedding load is the part teams omit. Provisioning for several times the usual peak is prudent and ' +
            'still a guess: the event either fits under it or does not.'
    },
    {
        setup: 'An enablement team was created and is spending most of its time approving requests.',
        question: 'What is the primary goal of engineering enablement teams?',
        a: 'Control and standardize all engineering practices across the org',
        b: 'Publish standards and best practices for teams',
        c: 'Multiplied productivity across the product teams they serve',
        e: 'Create mandatory training videos that take hours to watch',
        mmr: 370,
        tags: ["Platform & Developer Experience", "Organization Strategy & Planning"],
        explanation: 'The test is whether product teams move faster because this team exists, and approving requests puts ' +
            'them in the path instead. Controlling all engineering practices and publishing standards are ' +
            'versions of the same drift: standard-setting and gatekeeping feel like leverage and are measured by ' +
            'what they prevent.'
    },
    {
        setup: 'A team is deciding both a cache library and a customer-facing data format this week.',
        question: 'How should technical decisions be made under uncertainty?',
        a: 'Delay all decisions until you have perfect information',
        b: 'Gather as much information as time allows for each',
        c: 'Make reversible decisions quickly, irreversible decisions carefully',
        e: 'Flip a coin and commit 100% to whatever it lands on',
        mmr: 365,
        tags: ["Technical Leadership & Influence", "Organization Strategy & Planning"],
        explanation: 'The two decisions deserve different amounts of care: a cache library can be swapped, and a published ' +
            'data format cannot be unpublished. Sorting by reversibility is what stops both being treated alike. ' +
            'Gathering as much information as time allows for each spends equal effort on both, which is slow on ' +
            'one and reckless on the other.'
    },
    {
        setup: 'Architecture documents exist, describe the system as it was two years ago, and nobody reads them.',
        question: 'What is the key to maintaining architectural consistency?',
        a: 'Create comprehensive architecture documentation and never change it',
        b: 'Assign one architect to approve every design',
        c: 'Shared principles and patterns with clear rationale',
        e: 'Fire anyone who suggests a different architectural pattern',
        mmr: 370,
        tags: ["Strategic Architecture & Systems Design", "Communications & Stakeholder Management"],
        explanation: 'Principles with reasons travel into situations the authors never imagined, which documents of ' +
            'specific decisions cannot. They must stay alive through review. Having one architect approve every ' +
            'design centralises consistency in a person, which works until that person is the bottleneck or ' +
            'leaves, taking the rationale with them.'
    },
    {
        setup: 'Instances are provisioned for a peak that occurs twice a year and idle the rest of the time.',
        question: 'How should infrastructure costs be optimized without sacrificing reliability?',
        a: 'Shut down all non-production environments to save money',
        b: 'Move to smaller instance types across the board',
        c: 'Right-size based on actual usage patterns and load testing',
        e: 'Switch to the absolute cheapest cloud provider every 6 months',
        mmr: 365,
        tags: ["Organization Strategy & Planning", "Reliability & Operations at Scale"],
        explanation: 'Measure what is used, then size to that with tested headroom, which cuts cost without discovering ' +
            'the limit during an incident. Moving to smaller instance types across the board changes everything ' +
            'by the same proportion regardless of each service\'s actual profile, which under-provisions some ' +
            'while still wasting on others.'
    },
    {
        setup: 'Debt is mentioned in every retrospective and appears in no artefact anyone outside the team sees.',
        question: 'What is the most effective approach to technical debt awareness?',
        a: 'Hide all technical debt to avoid uncomfortable conversations',
        b: 'File each piece of debt as a ticket in the backlog',
        c: 'Continuous visibility through dashboards and regular team discussion',
        e: 'Print out technical debt lists and tape them to developers\' desks',
        mmr: 360,
        tags: ["Communications & Stakeholder Management", "Risk Management & Governance"],
        explanation: 'Debt has to be visible in a form that stays visible between conversations and connects to something ' +
            'the business tracks, or it is rediscovered each quarter. Filing each piece as a ticket creates a ' +
            'record that sinks down a backlog nobody prioritises, which is visibility in name only.'
    },
    {
        setup: 'A platform capability was released, teams built on it, and it then changed twice.',
        question: 'How should platform teams balance innovation with stability?',
        a: 'Only allow stable features and ban all experimental work',
        b: 'Test experimental features thoroughly before releasing them',
        c: 'Separate channels for stable and experimental features',
        e: 'Force everyone to use beta features in production to test them',
        mmr: 370,
        tags: ["Platform & Developer Experience", "Organization Strategy & Planning"],
        explanation: 'Explicit tiers let teams choose their own exposure: a stable promise where they need it, and early ' +
            'access where they accept churn. The scenario is what happens when everything carries the same ' +
            'implied promise. Testing experimental features thoroughly before release cannot help, since the ' +
            'issue is changing interfaces rather than defects.'
    },
    {
        setup: 'An accessibility audit before launch returns four hundred issues across every screen.',
        question: 'What is the primary consideration in designing for accessibility at scale?',
        a: 'Add accessibility as a final step after all features are complete',
        b: 'Run automated accessibility checks in the pipeline',
        c: 'Accessibility built into the platform and shared design systems',
        e: 'Assume standard HTML tags are good enough and do nothing else',
        mmr: 375,
        tags: ["Platform & Developer Experience", "Risk Management & Governance"],
        explanation: 'Accessible components in a shared design system mean every team inherits the work instead of ' +
            'repeating it, which is the only approach here that scales past a few screens. Automated checks in ' +
            'the pipeline are valuable and partial: automated tools catch a minority of the criteria, so a green ' +
            'pipeline is not a compliant product.'
    },
    {
        setup: 'A new engineer asks how the system fits together and is handed a forty-page specification.',
        question: 'How should system architecture be documented for new team members?',
        a: 'Provide only the most detailed technical specifications upfront',
        b: 'Keep an up-to-date diagram of every service',
        c: 'Progressive disclosure from high-level to detailed views',
        e: 'Tell them to read the entire codebase from start to finish',
        mmr: 360,
        tags: ["Communications & Stakeholder Management", "Culture & Team Effectiveness"],
        explanation: 'Someone needs the shape before the detail, so the documentation should let them start wide and ' +
            'descend only where they are working. An up-to-date diagram of every service is a single level of ' +
            'detail that is either too coarse to be useful or, at thirty services, an unreadable diagram nobody ' +
            'can keep current.'
    },
    {
        setup: 'A core module must be restructured and the team ships features from it every week.',
        question: 'What is the key to successful large-scale refactoring?',
        a: 'Stop all feature development and refactor everything at once',
        b: 'Refactor on a long-lived branch and merge at the end',
        c: 'Incremental migration with metrics and rollback capability',
        e: 'Do it in secret over the weekend without telling anyone',
        mmr: 375,
        tags: ["Strategic Architecture & Systems Design", "Risk Management & Governance"],
        explanation: 'Every step ships and can be undone, so the work survives shifting priorities and never blocks the ' +
            'feature stream. Refactoring on a long-lived branch is the common approach and accumulates merge pain ' +
            'against a module changing weekly, which is how large refactors get abandoned near the end.'
    },
    {
        setup: 'The only way to be promoted past senior is to start managing people.',
        question: 'How should engineering career ladders be designed?',
        a: 'Create only a single management track for career progression',
        b: 'Promote based on demonstrated technical depth',
        c: 'Multiple paths valuing different types of impact',
        e: 'Base progression entirely on years of service at the company',
        mmr: 365,
        tags: ["Culture & Team Effectiveness", "Organization Strategy & Planning"],
        explanation: 'A single track converts strong engineers into reluctant managers and loses both, which the scenario ' +
            'sets up. Parallel tracks with genuinely equal standing keep the choice honest. That equivalence is ' +
            'the part that fails when the technical track stops short of the management one. Promoting on ' +
            'technical depth measures depth alone, and staff impact is largely about scope.'
    },
    {
        setup: 'Tracing was enabled everywhere and the storage cost is now larger than the cluster.',
        question: 'What is the most important aspect of distributed tracing implementation?',
        a: 'Trace every single request with zero sampling for completeness',
        b: 'Keeping the instrumentation overhead low',
        c: 'Correlation across service boundaries with sampling',
        e: 'Only implement tracing for services that are currently failing',
        mmr: 370,
        tags: ["Reliability & Operations at Scale", "Strategic Architecture & Systems Design"],
        explanation: 'Traces are only useful if the context crosses every service, and affordable only if you keep a ' +
            'fraction, which makes correlation and sampling the two halves of the same design. Tail-based ' +
            'sampling decides after the fact and so keeps the slow and failed traces you actually want. Tracing ' +
            'every request with zero sampling is the scenario, and low instrumentation overhead does not shrink ' +
            'the storage.'
    },
    {
        setup: 'A platform depends on a cloud service offering 99.9 percent and wants to promise the same.',
        question: 'How should platform SLAs be set?',
        a: 'Promise 100% uptime for all platform services always',
        b: 'Match the strongest SLA of your dependencies',
        c: 'Based on customer needs with margin for dependencies',
        e: 'Set them so low that they are literally impossible to breach',
        mmr: 365,
        tags: ["Reliability & Operations at Scale", "Organization Strategy & Planning"],
        explanation: 'A platform that cannot work without a dependency cannot be more available than it, so a promise must ' +
            'start from what consumers need and leave room for the dependency\'s own budget plus your failures. ' +
            'Matching the strongest SLA of your dependencies is the scenario\'s mistake stated as a rule: it ' +
            'leaves no margin, so any wobble beneath you is a breach above you.'
    },
    {
        setup: 'A wiki holds four thousand pages, search returns three versions of each answer, and most are stale.',
        question: 'What is the primary challenge in organizational knowledge sharing?',
        a: 'Create as much documentation as possible without curation',
        b: 'Persuading engineers to write things down',
        c: 'Making information discoverable and kept current',
        e: 'Forcing people to attend weekly multi-hour knowledge sharing seminars',
        mmr: 360,
        tags: ["Communications & Stakeholder Management", "Culture & Team Effectiveness"],
        explanation: 'The scenario has plenty of writing and no way to find the right version or trust it, and stale ' +
            'documentation is worse than none because it is confidently wrong. Persuading engineers to write ' +
            'things down is the problem people assume they have, and it is the one the four thousand pages ' +
            'demonstrate they do not. Give pages an owner and remove stale copies.'
    },
    {
        setup: 'A strong senior engineer wants to grow and does not want to become a manager.',
        question: 'How should technical leadership be developed in senior engineers?',
        a: 'Immediately promote them to management roles for growth',
        b: 'Send them on a leadership training course',
        c: 'Increased scope supported by mentorship and honest feedback',
        e: 'Give them the title but no actual authority or responsibilities',
        mmr: 370,
        tags: ["Technical Leadership & Influence", "Culture & Team Effectiveness"],
        explanation: 'Leadership grows by carrying something larger than you can do alone, with someone giving honest ' +
            'feedback on how it went. A leadership training course provides vocabulary and no experience. ' +
            'Immediate promotion to management and a title without authority are the two ways organisations avoid ' +
            'the work: change the job, or change the title only.'
    },
    {
        setup: 'One partner sends bursts that crowd out every other client of the API.',
        question: 'What is the key consideration in API rate limit design?',
        a: 'Monetize every API request through strict rate limiting',
        b: 'Setting one global limit for the whole service',
        c: 'Fair access while protecting system stability',
        e: 'Ban IP addresses permanently after a single limit violation',
        mmr: 365,
        tags: ["Platform & Developer Experience", "Reliability & Operations at Scale"],
        explanation: 'Two goals together: the service survives, and no single client can consume everyone else\'s capacity. ' +
            'A per-client quota delivers the fairness half. One global limit for the whole service protects ' +
            'stability alone, which leaves the scenario unchanged: one caller can still take everything ' +
            'underneath a global ceiling.'
    },
    {
        setup: 'A health check queries the database, so a slow database causes every instance to be restarted.',
        question: 'How should system health checks be designed?',
        a: 'Run comprehensive integration tests on every health check call',
        b: 'Check only that the process is running',
        c: 'Tiered checks reflecting actual dependency health',
        e: 'Always return 200 OK regardless of actual system state',
        mmr: 370,
        tags: ["Reliability & Operations at Scale", "Strategic Architecture & Systems Design"],
        explanation: 'Different checks answer different questions: am I alive, am I ready for traffic, are my dependencies ' +
            'healthy, and conflating them produces the restart loop described. Running integration tests on every ' +
            'check and checking only that the process is running are the two extremes, one restarting on any ' +
            'downstream trouble and the other reporting healthy while nothing works.'
    },
    {
        setup: 'A newly hired principal engineer finds their recommendations are politely ignored.',
        question: 'What is the most effective way to build technical credibility?',
        a: 'Emphasize your years of experience and credentials constantly',
        b: 'Point to the systems you built at previous companies',
        c: 'Consistent delivery and helping others succeed',
        e: 'Criticize everyone else\'s code loudly during code reviews',
        mmr: 360,
        tags: ["Technical Leadership & Influence"],
        explanation: 'Credibility is local: it comes from being right about this system in front of these people, and from ' +
            'making them more effective. Emphasizing your credentials and pointing to systems you built at ' +
            'previous companies both import authority from elsewhere, which is exactly what the scenario shows ' +
            'does not transfer, however impressive the history.'
    },
    {
        setup: 'Event data has grown to twelve terabytes and legal, analytics and finance all have opinions.',
        question: 'How should data retention policies be determined?',
        a: 'Keep all data forever regardless of cost or legal requirements',
        b: 'Retain data for as long as storage remains affordable',
        c: 'Balance legal compliance against cost and analytical value',
        e: 'Delete everything older than 30 days to save on database costs',
        mmr: 365,
        tags: ["Risk Management & Governance", "Organization Strategy & Planning"],
        explanation: 'Three forces set the answer: what law requires you to keep or delete, what analysis genuinely uses, ' +
            'and what storage costs. Retaining data for as long as storage remains affordable ignores the legal ' +
            'side entirely, and some regulations require deletion, so retaining data because it is cheap can ' +
            'itself be the violation.'
    },
    {
        setup: 'An architecture review board approves designs and teams treat it as a gate to get through.',
        question: 'What is the primary goal of architecture review processes?',
        a: 'Gate and control all technical decisions through architecture board',
        b: 'Confirm that designs follow the agreed standards',
        c: 'Knowledge sharing and identifying risks early',
        e: 'Provide an arena for senior engineers to argue about minor details',
        mmr: 370,
        tags: ["Strategic Architecture & Systems Design", "Culture & Team Effectiveness"],
        explanation: 'The lasting output is that more people reason better and risks surface while they are still cheap to ' +
            'address. Controlling all technical decisions and confirming that designs follow the standards ' +
            'describe compliance checking, which is what the process becomes when approval is the point, and the ' +
            'scenario shows how teams then relate to it.'
    },
    {
        setup: 'A large customer requests a capability that pulls the platform away from its intended direction.',
        question: 'How should platform evolution be balanced with customer needs?',
        a: 'Ignore customer feedback and pursue the platform vision only',
        b: 'Build the request and keep the vision for later',
        c: 'Strategic roadmap informed by customer feedback',
        e: 'Build exactly what the loudest customer wants immediately',
        mmr: 365,
        tags: ["Platform & Developer Experience", "Organization Strategy & Planning"],
        explanation: 'Feedback is evidence about what is needed and not a queue to work through, so the roadmap absorbs it ' +
            'while keeping a direction. Building the request and keeping the vision for later sounds pragmatic ' +
            'and is how platforms become a collection of one-customer features, because there is always another ' +
            'large request next quarter.'
    },
    {
        setup: 'An outage is attributed to an engineer running a command that a runbook told them to run.',
        question: 'What is the key to effective root cause analysis?',
        a: 'Find the individual responsible and document their mistake',
        b: 'Identify the change that triggered the failure',
        c: 'Systemic factors and the conditions that contributed to it',
        e: 'Declare the root cause to be "human error" and move on quickly',
        mmr: 370,
        tags: ["Reliability & Operations at Scale", "Culture & Team Effectiveness"],
        explanation: 'Incidents at scale rarely have one cause: perhaps the runbook was wrong, the command was destructive ' +
            'or nothing confirmed the target, and a fix to any one such condition could prevent the next outage. ' +
            'Identifying the change that triggered the failure finds the trigger and stops before the conditions ' +
            'that let the trigger matter.'
    },
    {
        setup: 'Teams complain that standards slow them down and inconsistency is also causing real problems.',
        question: 'How should engineering standards balance consistency with innovation?',
        a: 'Enforce rigid standards for everything without any exceptions',
        b: 'Let teams opt out of any standard they disagree with',
        c: 'Standards for commodity work and flexibility where you differentiate',
        e: 'Allow complete anarchy so everyone can be as innovative as possible',
        mmr: 365,
        tags: ["Risk Management & Governance", "Culture & Team Effectiveness"],
        explanation: 'Standardise where variation buys nothing, such as logging and deployment, and leave room where the ' +
            'work is genuinely differentiating. A paved road is standardisation by convenience rather than ' +
            'mandate. Rigid standards for everything and an opt-out from any standard each apply one rule ' +
            'everywhere, which is the argument the scenario is stuck in.'
    },
    {
        setup: 'A proposed split gives each team three services and most features touch all three.',
        question: 'What is the most important factor in service boundary design?',
        a: 'Minimize the number of services to keep architecture simple',
        b: 'Give each team an equal number of services',
        c: 'Domain boundaries and the way the system actually changes',
        e: 'Ensure every service name starts with a different letter of the alphabet',
        mmr: 375,
        tags: ["Strategic Architecture & Systems Design", "Culture & Team Effectiveness"],
        explanation: 'Boundaries should fall where the system changes independently, so a typical feature lands inside one ' +
            'service and one team, and the scenario fails that test before anything is built. Minimizing the ' +
            'number of services and giving each team an equal number both optimise counts, which are a property ' +
            'of the diagram rather than of how the system changes.'
    },
    {
        setup: 'Leadership asks for a single number to track whether the system is getting more complex.',
        question: 'How should system complexity be measured?',
        a: 'Count the total number of lines of code in the system',
        b: 'Track how many services the system contains',
        c: 'Cognitive load, operational burden and the degree of coupling',
        e: 'Measure how long it takes a new hire to make their first commit',
        mmr: 370,
        tags: ["Strategic Architecture & Systems Design", "Reliability & Operations at Scale"],
        explanation: 'Complexity is felt as how much you must understand to change one thing and how hard the result is to ' +
            'operate, which no single count captures. Lines of code and the number of services are countable and ' +
            'misleading: splitting a monolith raises the service count and can still lower what any one change ' +
            'requires.'
    },
    {
        setup: 'A compliance requirement says privileged actions must be reconstructable for seven years.',
        question: 'What is the primary consideration in designing audit logging?',
        a: 'Log absolutely everything to maximize audit trail completeness',
        b: 'Reuse the existing application logs for audit',
        c: 'Balance compliance needs with storage costs and privacy',
        e: 'Only log actions taken by administrators, not regular users',
        mmr: 365,
        tags: ["Risk Management & Governance"],
        explanation: 'Audit logs must be complete enough to satisfy the requirement, affordable over seven years, and ' +
            'careful about the personal data they capture, since a log is also a data store somebody can breach. ' +
            'Logging only administrators leaves gaps, because other users and service accounts can also perform ' +
            'privileged actions. Reusing the existing application logs relies on logs designed to be rotated and ' +
            'mutable, which fails the tamper-evidence an audit trail needs.'
    },
    {
        setup: 'A competitor ships a feature your roadmap does not contain and sales are asking about it.',
        question: 'How should technical strategy respond to competitive threats?',
        a: 'Copy everything competitors do immediately without evaluation',
        b: 'Assess whether the feature fits your product direction',
        c: 'Maintain strategic focus while adapting tactics',
        e: 'Pivot the entire company strategy every time a competitor launches something',
        mmr: 370,
        tags: ["Organization Strategy & Planning", "Technical Leadership & Influence"],
        explanation: 'Competitive moves are information about the market rather than instructions, so the direction holds ' +
            'while the sequencing may change. Assessing whether the feature fits your product direction is the ' +
            'reasonable first step and stops at one feature, where the strategic question is what their move ' +
            'reveals about where the market is going.'
    },
    {
        setup: 'A deadline is two weeks away and the team is discussing which checks to skip.',
        question: 'What is the key to maintaining system quality under pressure?',
        a: 'Skip testing and quality checks to ship faster under pressure',
        b: 'Add extra review before anything ships during crunch',
        c: 'Strong engineering culture combined with automated guardrails in tooling',
        e: 'Threaten to fire anyone who introduces a bug during crunch time',
        mmr: 375,
        tags: ["Culture & Team Effectiveness", "Platform & Developer Experience"],
        explanation: 'Under pressure, anything optional gets dropped, so quality has to be in the path rather than beside ' +
            'it: checks that run automatically and a culture where skipping them is not on the table. Extra ' +
            'review during crunch adds a manual step exactly when nobody has time for it, so it is the first ' +
            'thing abandoned.'
    },
    {
        setup: 'A staff engineer\'s week was thirty hours of meetings and one merged pull request.',
        question: 'How should staff engineers spend their time?',
        a: 'Attend as many meetings as possible to stay informed',
        b: 'Spend most of the week writing production code',
        c: 'Balance of technical work, mentorship, and strategic influence',
        e: 'Writing code in isolation without talking to anyone',
        mmr: 360,
        tags: ["Technical Leadership & Influence", "Organization Strategy & Planning"],
        explanation: 'Enough hands-on work to keep judgement current, enough mentoring to raise others, and enough ' +
            'influence to point the organisation somewhere useful, with the proportions varying by what is ' +
            'needed. Attending as many meetings as possible and spending most of the week on production code are ' +
            'the two failure modes: all coordination, or a very expensive senior engineer.'
    },
    {
        setup: 'Incidents keep reaching users despite review, testing and a staging environment.',
        question: 'What is the most effective approach to preventing production incidents?',
        a: 'Freeze all changes to production to prevent any incidents',
        b: 'Make the staging environment match production exactly',
        c: 'Defense in depth with multiple failure prevention layers',
        e: 'Require the CEO to personally approve every deployment',
        mmr: 375,
        tags: ["Reliability & Operations at Scale", "Risk Management & Governance"],
        explanation: 'No single layer catches everything, so the aim is several independent layers plus limiting what ' +
            'reaches users when one fails. Making staging match production exactly chases a goal that recedes: ' +
            'staging never matches production\'s scale, data or traffic, and the incidents that survive review are ' +
            'usually the ones that need those.'
    },
    {
        setup: 'A platform is two years old and leadership asks how mature it actually is.',
        question: 'How should platform maturity be assessed?',
        a: 'Measure only the number of features available in the platform',
        b: 'Count how many teams have adopted the platform',
        c: 'Self-service capability and how stable it is to operate',
        e: 'By how many marketing buzzwords it can honestly claim to support',
        mmr: 370,
        tags: ["Platform & Developer Experience", "Organization Strategy & Planning"],
        explanation: 'A mature platform is one teams can use without asking anyone, that behaves predictably enough to ' +
            'build on. The number of features and the number of teams that adopted it measure surface and uptake, ' +
            'and both can be high while every use still requires a ticket to the platform team, which is ' +
            'immaturity by any useful definition.'
    },
    {
        setup: 'Each region needs local payment methods and tax rules, and the product should still feel like one thing.',
        question: 'What is the primary challenge in global system design?',
        a: 'Force all regions to use identical implementations and configurations',
        b: 'Translating the interface into local languages',
        c: 'Balancing local requirements with global consistency',
        e: 'Translating all code comments into multiple languages',
        mmr: 380,
        tags: ["Strategic Architecture & Systems Design", "Risk Management & Governance"],
        explanation: 'Local rules are non-negotiable and unlimited local variation gives you several products to maintain, ' +
            'so the architecture must localise what must vary and share what need not. Translating the interface ' +
            'is the visible surface of localisation, and the expensive differences are legal and financial rather ' +
            'than linguistic.'
    },
    {
        setup: 'Values are published, and the engineer promoted last quarter is known for ignoring them.',
        question: 'How should engineering values be reinforced?',
        a: 'Put values on posters around the office and mention in emails',
        b: 'Include the values in each annual performance review',
        c: 'Leaders apply them in real decisions and in recognition',
        e: 'Force everyone to recite them at the start of every daily standup',
        mmr: 365,
        tags: ["Culture & Team Effectiveness", "Technical Leadership & Influence"],
        explanation: 'People read the promotions, so who gets rewarded states the real values regardless of what is ' +
            'published, and the scenario has already answered the question for everyone watching. Including the ' +
            'values in each annual performance review puts them in a private conversation, where a visible ' +
            'promotion contradicting them still speaks louder.'
    },
    {
        setup: 'Quality depends on a few careful engineers reviewing everything, and two of them are leaving.',
        question: 'What is the key to sustainable technical excellence?',
        a: 'Hire only the most senior engineers with perfect track records',
        b: 'Document the practices the careful engineers follow',
        c: 'Systems that make excellence easy and sustainable',
        e: 'Constantly berating developers for minor imperfections',
        mmr: 370,
        tags: ["Culture & Team Effectiveness", "Platform & Developer Experience"],
        explanation: 'Excellence that depends on specific people leaves when they do, which is the scenario arriving. ' +
            'Building it into tooling and defaults makes the good outcome what happens by default. Hiring only ' +
            'the most senior engineers and documenting what the careful ones do keep the dependency on ' +
            'individuals: documented practice still requires someone to remember and apply it.'
    }
];
exports.default = staffDeveloperQuestions;
