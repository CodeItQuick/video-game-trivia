"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const staffDevQuestions = [
    {
        question: 'What is the primary responsibility of a staff engineer in cross-team architecture decisions?',
        a: 'To make all final architecture decisions unilaterally without team input',
        b: 'To avoid involvement',
        c: 'To facilitate consensus while ensuring technical alignment across teams',
        d: 'To guide architecture discussions without mandating solutions',
        mmr: 350,
        tags: ["Strategic Architecture & Systems Design", "Technical Leadership & Influence"]
    },
    {
        question: 'How should technical debt be prioritized at the organizational level?',
        a: 'Always fix technical debt before any new features can be developed',
        b: 'Never address debt',
        c: 'Balance against business value and risk using metrics and stakeholder input',
        d: 'Quantify impact and prioritize by business criticality',
        mmr: 360,
        tags: ["Risk Management & Governance", "Organization Strategy & Planning"]
    },
    {
        question: 'What is the most effective approach to influencing technical direction without direct authority?',
        a: 'Wait for management to make all technical decisions for the team',
        b: 'Avoid documenting ideas',
        c: 'Build consensus through data, prototypes, and collaborative problem-solving',
        d: 'Demonstrate value through examples and trusted relationships',
        mmr: 370,
        tags: ["Technical Leadership & Influence", "Communications & Stakeholder Management"]
    },
    {
        question: 'How should you approach scaling architectural decisions across multiple autonomous teams?',
        a: 'Mandate identical implementations across all teams regardless of context',
        b: 'No standards ever',
        c: 'Define principles and guardrails while allowing team-specific implementations',
        d: 'Create shared standards with flexibility for local context',
        mmr: 380,
        tags: ["Strategic Architecture & Systems Design", "Platform & Developer Experience"]
    },
    {
        question: 'What is the key consideration when evaluating build vs buy decisions at scale?',
        a: 'Always build everything in-house to avoid any vendor dependencies',
        b: 'Choose cheapest option',
        c: 'Assess total cost of ownership, strategic differentiation, and organizational capability',
        d: 'Evaluate whether building provides competitive advantage',
        mmr: 365,
        tags: ["Organization Strategy & Planning", "Risk Management & Governance"]
    },
    {
        question: 'How should you handle conflicting technical opinions between senior engineers on different teams?',
        a: 'Force everyone to adopt the most senior engineer\'s preferred approach',
        b: 'Ignore conflicts entirely',
        c: 'Facilitate structured decision-making with clear criteria and stakeholder alignment',
        d: 'Create objective evaluation framework for comparing approaches',
        mmr: 355,
        tags: ["Technical Leadership & Influence", "Communications & Stakeholder Management"]
    },
    {
        question: 'What is the most important factor when designing for systems at extreme scale?',
        a: 'Maximize feature complexity and add as many capabilities as possible',
        b: 'Focus only on speed',
        c: 'Planning for graceful degradation and operational simplicity',
        d: 'Designing for failure modes and recovery',
        mmr: 375,
        tags: ["Strategic Architecture & Systems Design", "Reliability & Operations at Scale"]
    },
    {
        question: 'How should architectural standards be established in a growing organization?',
        a: 'Copy standards from other companies without adaptation to your context',
        b: 'Leadership dictates all',
        c: 'Evolve them iteratively with input from practitioners and clear rationale',
        d: 'Collaborate with teams to create living documents',
        mmr: 365,
        tags: ["Risk Management & Governance", "Culture & Team Effectiveness"]
    },
    {
        question: 'What is the primary goal of technical strategy?',
        a: 'Select the newest and trendiest technologies available in the market',
        b: 'Predict future perfectly',
        c: 'To align technical capabilities with business objectives over time',
        d: 'To enable business outcomes through technology choices',
        mmr: 380,
        tags: ["Organization Strategy & Planning", "Strategic Architecture & Systems Design"]
    },
    {
        question: 'How should you mentor senior engineers to develop strategic thinking?',
        a: 'Shield them from all strategic discussions until they become staff engineers',
        b: 'Just invite to meetings',
        c: 'Guide them through real strategic decisions with increasing responsibility',
        d: 'Delegate ownership of initiatives with coaching',
        mmr: 360,
        tags: ["Technical Leadership & Influence", "Culture & Team Effectiveness"]
    },
    {
        question: 'What is the best approach to introducing major architectural changes?',
        a: 'Announce sweeping changes without warning and mandate immediate adoption',
        b: 'Hide work until done',
        c: 'Build coalition through incremental demonstrations and feedback loops',
        d: 'Start with pilot projects to prove viability',
        mmr: 370,
        tags: ["Technical Leadership & Influence", "Communications & Stakeholder Management"]
    },
    {
        question: 'How should platform teams balance feature requests from multiple product teams?',
        a: 'Implement every feature request in the order they are received',
        b: 'Only executive requests',
        c: 'Optimize for maximum leverage and strategic platform evolution',
        d: 'Prioritize features with broadest impact and reusability',
        mmr: 365,
        tags: ["Platform & Developer Experience", "Organization Strategy & Planning"]
    },
    {
        question: 'What is the key to maintaining system quality as an organization scales?',
        a: 'Hire quality assurance teams to catch all bugs before production',
        b: 'Manual testing only',
        c: 'Designing systems and processes that make the right thing easy',
        d: 'Building guardrails into tooling and infrastructure',
        mmr: 375,
        tags: ["Platform & Developer Experience", "Culture & Team Effectiveness"]
    },
    {
        question: 'How should you approach modernizing legacy systems with business dependencies?',
        a: 'Rewrite the entire system from scratch over a weekend shutdown',
        b: 'Never touch legacy',
        c: 'Incremental migration with clear business value at each step',
        d: 'Strangler fig pattern with parallel operation',
        mmr: 370,
        tags: ["Strategic Architecture & Systems Design", "Organization Strategy & Planning"]
    },
    {
        question: 'What is the most critical aspect of incident response at scale?',
        a: 'Immediately blame individuals and document performance issues for HR',
        b: 'Just fix quickly',
        c: 'Coordinated communication and learning from failures',
        d: 'Clear escalation paths and blameless postmortems',
        mmr: 360,
        tags: ["Reliability & Operations at Scale", "Culture & Team Effectiveness"]
    },
    {
        question: 'How should technical vision be communicated across an organization?',
        a: 'Send a single detailed email once per year to all engineers',
        b: 'Quarterly presentations only',
        c: 'Through stories, demos, and incremental wins that build momentum',
        d: 'With consistent messaging adapted to different audiences',
        mmr: 365,
        tags: ["Communications & Stakeholder Management", "Technical Leadership & Influence"]
    },
    {
        question: 'What is the primary challenge in designing multi-region active-active systems?',
        a: 'Selecting which single region should be the authoritative source of truth',
        b: 'Just minimize costs',
        c: 'Data consistency and conflict resolution across regions',
        d: 'Ensuring low-latency while maintaining data integrity',
        mmr: 385,
        tags: ["Strategic Architecture & Systems Design", "Reliability & Operations at Scale"]
    },
    {
        question: 'How should you evaluate whether to consolidate or maintain diverse technology stacks?',
        a: 'Standardize on a single technology for every use case immediately',
        b: 'Copy industry leaders',
        c: 'Assess cognitive load, operational complexity, and strategic value',
        d: 'Measure team productivity impact and maintenance burden',
        mmr: 370,
        tags: ["Organization Strategy & Planning", "Platform & Developer Experience"]
    },
    {
        question: 'What is the most effective way to build engineering culture?',
        a: 'Post motivational posters and organize mandatory fun activities',
        b: 'Just hire well',
        c: 'Model desired behaviors and reinforce through systems and practices',
        d: 'Lead by example with visible commitment to values',
        mmr: 365,
        tags: ["Culture & Team Effectiveness", "Technical Leadership & Influence"]
    },
    {
        question: 'How should performance optimization be approached at the system level?',
        a: 'Optimize every line of code regardless of impact on business',
        b: 'Guess at bottlenecks',
        c: 'Identify bottlenecks through data and optimize for business impact',
        d: 'Profile production workloads and optimize critical paths',
        mmr: 360,
        tags: ["Strategic Architecture & Systems Design", "Reliability & Operations at Scale"]
    },
    {
        question: 'What is the key consideration when establishing SLOs for critical services?',
        a: 'Set all services to 100% uptime regardless of cost or feasibility',
        b: 'Copy competitor SLOs',
        c: 'Balance customer expectations, cost, and organizational capability',
        d: 'Define error budgets based on user tolerance',
        mmr: 370,
        tags: ["Reliability & Operations at Scale", "Organization Strategy & Planning"]
    },
    {
        question: 'How should cross-functional collaboration be structured for major initiatives?',
        a: 'Keep all teams completely separate and communicate only through tickets',
        b: 'Just weekly meetings',
        c: 'Create shared ownership with clear interfaces and communication patterns',
        d: 'Establish working agreements and shared objectives',
        mmr: 360,
        tags: ["Communications & Stakeholder Management", "Culture & Team Effectiveness"]
    },
    {
        question: 'What is the most important factor in API design for platform services?',
        a: 'Add every possible feature even if it complicates the interface',
        b: 'Features first only',
        c: 'Long-term evolvability and backward compatibility',
        d: 'Designing for extension without modification',
        mmr: 365,
        tags: ["Platform & Developer Experience", "Strategic Architecture & Systems Design"]
    },
    {
        question: 'How should you approach capacity planning for unpredictable growth?',
        a: 'Purchase maximum capacity upfront for all possible scenarios',
        b: 'React when broken',
        c: 'Design for elasticity with monitoring and automated scaling',
        d: 'Build headroom with graceful degradation strategies',
        mmr: 370,
        tags: ["Reliability & Operations at Scale", "Organization Strategy & Planning"]
    },
    {
        question: 'What is the primary consideration when choosing between SQL and NoSQL at scale?',
        a: 'Always choose NoSQL because it sounds more modern and scalable',
        b: 'What team knows',
        c: 'Access patterns, consistency requirements, and operational expertise',
        d: 'Data model fit and scalability requirements',
        mmr: 365,
        tags: ["Strategic Architecture & Systems Design", "Organization Strategy & Planning"]
    },
    {
        question: 'How should technical debt be communicated to non-technical stakeholders?',
        a: 'Use highly technical jargon to demonstrate expertise and complexity',
        b: 'Never mention debt',
        c: 'Frame in terms of business risk, velocity impact, and opportunity cost',
        d: 'Translate to business metrics like time-to-market',
        mmr: 360,
        tags: ["Communications & Stakeholder Management", "Risk Management & Governance"]
    },
    {
        question: 'What is the best approach to fostering innovation in established organizations?',
        a: 'Punish all failed experiments to maintain quality standards',
        b: 'Just run hackathons',
        c: 'Reduce friction for experimentation and celebrate learning from failures',
        d: 'Allocate dedicated time for exploration projects',
        mmr: 365,
        tags: ["Culture & Team Effectiveness", "Organization Strategy & Planning"]
    },
    {
        question: 'How should you handle vendor lock-in concerns?',
        a: 'Never use any vendor services and build everything yourself',
        b: 'Ignore vendor risks',
        c: 'Abstract critical dependencies and assess switching costs against value',
        d: 'Maintain portability for strategic components',
        mmr: 370,
        tags: ["Risk Management & Governance", "Organization Strategy & Planning"]
    },
    {
        question: 'What is the most critical aspect of data modeling at scale?',
        a: 'Always fully normalize to eliminate any data redundancy whatsoever',
        b: 'Denormalize everything',
        c: 'Aligning with access patterns while managing consistency',
        d: 'Optimizing for read patterns and query performance',
        mmr: 375,
        tags: ["Strategic Architecture & Systems Design"]
    },
    {
        question: 'How should engineering standards enforcement be approached?',
        a: 'Manually review every single line of code for compliance',
        b: 'Make all optional',
        c: 'Automated checks with clear rationale and escape hatches',
        d: 'Shift-left with tooling and pre-commit hooks',
        mmr: 360,
        tags: ["Risk Management & Governance", "Platform & Developer Experience"]
    },
    {
        question: 'What is the key to successful distributed team collaboration?',
        a: 'Require everyone to work in the same office during identical hours',
        b: 'Avoid collaboration',
        c: 'Asynchronous-first communication with intentional synchronous touchpoints',
        d: 'Written communication with timezone-aware meeting schedules',
        mmr: 355,
        tags: ["Culture & Team Effectiveness", "Communications & Stakeholder Management"]
    },
    {
        question: 'How should system observability be designed from the start?',
        a: 'Add logging statements everywhere without any strategic planning',
        b: 'Wait for failures',
        c: 'Define key indicators tied to business outcomes and user experience',
        d: 'Instrument critical paths with distributed tracing',
        mmr: 370,
        tags: ["Reliability & Operations at Scale", "Strategic Architecture & Systems Design"]
    },
    {
        question: 'What is the primary challenge in microservices governance?',
        a: 'Eliminate all team autonomy to ensure perfect consistency',
        b: 'Just standardize tech',
        c: 'Balancing autonomy with consistency and preventing fragmentation',
        d: 'Creating boundaries without stifling innovation',
        mmr: 375,
        tags: ["Risk Management & Governance", "Strategic Architecture & Systems Design"]
    },
    {
        question: 'How should you approach security in complex distributed systems?',
        a: 'Trust all internal systems completely without any verification',
        b: 'Just trust internal',
        c: 'Implement defense in depth with zero-trust principles',
        d: 'Verify every request and encrypt all traffic',
        mmr: 380,
        tags: ["Risk Management & Governance", "Strategic Architecture & Systems Design"]
    },
    {
        question: 'What is the most effective way to reduce system complexity?',
        a: 'Add extensive documentation for every complex component instead',
        b: 'Document complexity',
        c: 'Remove features and consolidate responsibilities',
        d: 'Simplify through deletion and consolidation',
        mmr: 370,
        tags: ["Strategic Architecture & Systems Design", "Technical Leadership & Influence"]
    },
    {
        question: 'How should you evaluate success of platform initiatives?',
        a: 'Measure only the platform team\'s velocity and ignore customers',
        b: 'Just team metrics',
        c: 'Adoption rate and velocity improvement for product teams',
        d: 'Measure developer productivity and satisfaction',
        mmr: 365,
        tags: ["Platform & Developer Experience", "Organization Strategy & Planning"]
    },
    {
        question: 'What is the key principle in designing for operational excellence?',
        a: 'Make systems so complex that only experts can operate them',
        b: 'Just hire experts',
        c: 'Design systems that are easy to understand and debug',
        d: 'Build for debuggability and disaster recovery',
        mmr: 370,
        tags: ["Reliability & Operations at Scale", "Strategic Architecture & Systems Design"]
    },
    {
        question: 'How should technical roadmaps be created?',
        a: 'Create rigid multi-year plans and never deviate from them',
        b: 'Follow market trends',
        c: 'Connect technical initiatives to business outcomes with flexibility',
        d: 'Align with business goals while maintaining agility',
        mmr: 365,
        tags: ["Organization Strategy & Planning", "Communications & Stakeholder Management"]
    },
    {
        question: 'What is the primary consideration for data privacy in global systems?',
        a: 'Ignore privacy laws and deal with consequences if caught',
        b: 'Just restrict access',
        c: 'Design for regulatory compliance across jurisdictions from the start',
        d: 'Data residency and privacy-by-design principles',
        mmr: 375,
        tags: ["Risk Management & Governance", "Strategic Architecture & Systems Design"]
    },
    {
        question: 'How should you approach technical due diligence for acquisitions?',
        a: 'Accept all technical claims at face value without verification',
        b: 'Just check tech stack',
        c: 'Assess architecture, technical debt, and integration complexity',
        d: 'Evaluate technical risks and integration costs',
        mmr: 380,
        tags: ["Organization Strategy & Planning", "Risk Management & Governance"]
    },
    {
        question: 'What is the best strategy for managing organizational technical debt?',
        a: 'Hide technical debt from stakeholders to avoid difficult conversations',
        b: 'Only when blocking',
        c: 'Track debt as risk and prioritize based on impact and strategic direction',
        d: 'Maintain debt inventory and prioritize by business value',
        mmr: 370,
        tags: ["Risk Management & Governance", "Communications & Stakeholder Management"]
    },
    {
        question: 'How should system reliability targets be set across different services?',
        a: 'Set identical reliability targets for all services regardless of importance',
        b: 'Use current metrics',
        c: 'Tiered based on business criticality and user impact',
        d: 'Define error budgets aligned with customer expectations',
        mmr: 365,
        tags: ["Reliability & Operations at Scale", "Organization Strategy & Planning"]
    },
    {
        question: 'What is the most important factor in API versioning strategy?',
        a: 'Release major breaking versions frequently to stay cutting edge',
        b: 'Many major versions',
        c: 'Minimizing breaking changes while enabling evolution',
        d: 'Support multiple versions with graceful deprecation',
        mmr: 360,
        tags: ["Platform & Developer Experience", "Strategic Architecture & Systems Design"]
    },
    {
        question: 'How should you handle resistance to architectural changes?',
        a: 'Force changes through regardless of team concerns or feedback',
        b: 'Compromise on everything',
        c: 'Address concerns with data and identify win-win solutions',
        d: 'Listen to objections and find mutual benefits',
        mmr: 365,
        tags: ["Technical Leadership & Influence", "Communications & Stakeholder Management"]
    },
    {
        question: 'What is the key to effective incident postmortems?',
        a: 'Focus on identifying and punishing the person who caused the incident',
        b: 'Just create tickets',
        c: 'Building shared understanding and systemic improvements',
        d: 'Focus on process improvements not individual blame',
        mmr: 360,
        tags: ["Reliability & Operations at Scale", "Culture & Team Effectiveness"]
    },
    {
        question: 'How should testing strategy evolve as systems scale?',
        a: 'Increase end-to-end test coverage to 100% of all possible scenarios',
        b: 'Just add more tests',
        c: 'Focus on contract tests and production verification',
        d: 'Shift to integration tests and observability',
        mmr: 370,
        tags: ["Platform & Developer Experience", "Reliability & Operations at Scale"]
    },
    {
        question: 'What is the primary goal of architecture reviews?',
        a: 'Gate all decisions and slow down development for control',
        b: 'Catch bugs only',
        c: 'Share knowledge and improve design thinking across teams',
        d: 'Foster learning and raise design standards',
        mmr: 365,
        tags: ["Culture & Team Effectiveness", "Strategic Architecture & Systems Design"]
    },
    {
        question: 'How should you approach disaster recovery planning?',
        a: 'Assume disasters will never happen and skip disaster planning',
        b: 'Test once annually',
        c: 'Design for failure with continuous chaos engineering',
        d: 'Practice failure scenarios through game days',
        mmr: 375,
        tags: ["Reliability & Operations at Scale", "Risk Management & Governance"]
    },
    {
        question: 'What is the most effective way to scale technical decision-making?',
        a: 'Centralize all technical decisions through a single approval committee',
        b: 'Give staff engineers veto',
        c: 'Establish clear principles and delegate with accountability',
        d: 'Distribute decisions through RFC process',
        mmr: 370,
        tags: ["Technical Leadership & Influence", "Culture & Team Effectiveness"]
    },
    {
        question: 'How should cost optimization be balanced with innovation?',
        a: 'Cut all innovation budgets to minimize short-term expenses',
        b: 'Innovate ignore cost',
        c: 'Make cost visible and empower teams to make informed tradeoffs',
        d: 'Create cost awareness and budget accountability',
        mmr: 365,
        tags: ["Organization Strategy & Planning", "Risk Management & Governance"]
    },
    {
        question: 'What is the key consideration in designing event-driven architectures at scale?',
        a: 'Process all events synchronously to guarantee perfect ordering always',
        b: 'Just schema design',
        c: 'Maintaining causality and handling eventual consistency',
        d: 'Event ordering and at-least-once delivery',
        mmr: 380,
        tags: ["Strategic Architecture & Systems Design", "Reliability & Operations at Scale"]
    },
    {
        question: 'How should technical debt be prevented in growing codebases?',
        a: 'Ban all shortcuts and require perfection from the start always',
        b: 'Schedule refactor sprints',
        c: 'Design systems and incentives that naturally resist entropy',
        d: 'Build quality into development workflow',
        mmr: 370,
        tags: ["Platform & Developer Experience", "Culture & Team Effectiveness"]
    },
    {
        question: 'What is the primary challenge in polyglot persistence strategies?',
        a: 'Use only a single database technology for simplicity',
        b: 'Just licensing costs',
        c: 'Operational complexity and data consistency across systems',
        d: 'Managing multiple database technologies',
        mmr: 375,
        tags: ["Strategic Architecture & Systems Design", "Reliability & Operations at Scale"]
    },
    {
        question: 'How should you evaluate the success of technical leadership?',
        a: 'Count the number of GitHub commits and lines of code written',
        b: 'Just technical output',
        c: 'Impact on team effectiveness and organizational capability',
        d: 'Multiplier effect on team productivity',
        mmr: 360,
        tags: ["Technical Leadership & Influence", "Culture & Team Effectiveness"]
    },
    {
        question: 'What is the best approach to managing dependencies between teams?',
        a: 'Tightly couple all services to maximize reuse of common code',
        b: 'Detailed contracts only',
        c: 'Design for loose coupling with clear ownership and SLAs',
        d: 'Define service contracts and communication protocols',
        mmr: 365,
        tags: ["Strategic Architecture & Systems Design", "Communications & Stakeholder Management"]
    },
    {
        question: 'How should system boundaries be determined in microservices?',
        a: 'Create one microservice for each database table automatically',
        b: 'One per table',
        c: 'Aligned with domain boundaries and team ownership',
        d: 'Follow business domain and bounded contexts',
        mmr: 375,
        tags: ["Strategic Architecture & Systems Design", "Culture & Team Effectiveness"]
    },
    {
        question: 'What is the most critical aspect of platform API design?',
        a: 'Expose all internal functionality directly without any abstraction',
        b: 'Just feature parity',
        c: 'Enabling self-service while preventing misuse',
        d: 'Developer experience with appropriate constraints',
        mmr: 370,
        tags: ["Platform & Developer Experience", "Strategic Architecture & Systems Design"]
    },
    {
        question: 'How should technical strategy adapt to market changes?',
        a: 'Never change strategy once set regardless of market conditions',
        b: 'Pivot completely daily',
        c: 'Maintain strategic direction while adjusting tactics',
        d: 'Keep long-term vision flexible on short-term paths',
        mmr: 365,
        tags: ["Organization Strategy & Planning", "Technical Leadership & Influence"]
    },
    {
        question: 'What is the key to maintaining velocity as codebase complexity grows?',
        a: 'Add more developers to the team and ignore architecture',
        b: 'Just better tooling',
        c: 'Invest in reducing coupling and improving modularity',
        d: 'Continuous refactoring and architectural hygiene',
        mmr: 370,
        tags: ["Platform & Developer Experience", "Strategic Architecture & Systems Design"]
    },
    {
        question: 'How should you approach technical debt in acquired companies?',
        a: 'Immediately rewrite everything from scratch before integration',
        b: 'Never change anything',
        c: 'Assess strategically and integrate incrementally',
        d: 'Evaluate impact and plan phased modernization',
        mmr: 375,
        tags: ["Organization Strategy & Planning", "Risk Management & Governance"]
    },
    {
        question: 'What is the primary consideration for global data residency requirements?',
        a: 'Store all data in a single location to simplify operations',
        b: 'Just minimize costs',
        c: 'Compliance while maintaining operational simplicity',
        d: 'Meeting legal requirements with data sovereignty',
        mmr: 370,
        tags: ["Risk Management & Governance", "Strategic Architecture & Systems Design"]
    },
    {
        question: 'How should infrastructure be designed for hybrid cloud environments?',
        a: 'Deploy identical infrastructure to every cloud provider always',
        b: 'Mirror all clouds',
        c: 'Abstract infrastructure with portability where strategic',
        d: 'Use cloud-agnostic tools for critical workloads',
        mmr: 375,
        tags: ["Strategic Architecture & Systems Design", "Risk Management & Governance"]
    },
    {
        question: 'What is the best approach to technical interviews for senior roles?',
        a: 'Focus exclusively on leetcode-style algorithms and data structures',
        b: 'Only system design',
        c: 'Assess problem-solving, communication, and architectural judgment',
        d: 'Evaluate systems thinking and collaboration skills',
        mmr: 360,
        tags: ["Culture & Team Effectiveness", "Technical Leadership & Influence"]
    },
    {
        question: 'How should competing technical proposals be evaluated?',
        a: 'Choose whichever proposal the most senior person prefers',
        b: 'Just compromise always',
        c: 'Define clear criteria and make decision transparent',
        d: 'Create objective scoring framework',
        mmr: 365,
        tags: ["Technical Leadership & Influence", "Communications & Stakeholder Management"]
    },
    {
        question: 'What is the key principle in designing self-service platforms?',
        a: 'Allow users to do anything without any constraints or guidance',
        b: 'Maximum flexibility only',
        c: 'Make the right thing easy and the wrong thing hard',
        d: 'Enable developers with guardrails',
        mmr: 370,
        tags: ["Platform & Developer Experience"]
    },
    {
        question: 'How should system performance baselines be established?',
        a: 'Copy performance targets from competitor products exactly',
        b: 'Industry benchmarks only',
        c: 'Derived from user experience requirements and business SLAs',
        d: 'Based on customer expectations and contracts',
        mmr: 365,
        tags: ["Reliability & Operations at Scale", "Organization Strategy & Planning"]
    },
    {
        question: 'What is the most important factor in organizational scaling?',
        a: 'Hire as many people as quickly as possible to scale fast',
        b: 'Just add processes',
        c: 'Maintaining communication efficiency and shared context',
        d: 'Preserving culture through intentional practices',
        mmr: 370,
        tags: ["Culture & Team Effectiveness", "Organization Strategy & Planning"]
    },
    {
        question: 'How should technical excellence be measured across teams?',
        a: 'Rank teams against each other and fire the bottom performers',
        b: 'Just count bugs',
        c: 'System reliability, velocity, and learning culture',
        d: 'Outcome metrics and continuous learning',
        mmr: 365,
        tags: ["Culture & Team Effectiveness", "Reliability & Operations at Scale"]
    },
    {
        question: 'What is the primary challenge in consensus-building for technical decisions?',
        a: 'Get 100% agreement from everyone before making any decision',
        b: 'Too many people',
        c: 'Balancing inclusivity with decisiveness',
        d: 'Making timely decisions with broad input',
        mmr: 360,
        tags: ["Technical Leadership & Influence", "Communications & Stakeholder Management"]
    },
    {
        question: 'How should architectural evolution be managed over years?',
        a: 'Design the perfect architecture once and never change it',
        b: 'Just let it evolve',
        c: 'Define vision with iterative steps and checkpoints',
        d: 'Set direction with incremental milestones',
        mmr: 375,
        tags: ["Strategic Architecture & Systems Design", "Organization Strategy & Planning"]
    },
    {
        question: 'What is the key to effective cross-team collaboration?',
        a: 'Merge all teams into one giant team to eliminate boundaries',
        b: 'Just shared tools',
        c: 'Clear interfaces and shared goals',
        d: 'Well-defined contracts and common objectives',
        mmr: 360,
        tags: ["Communications & Stakeholder Management", "Culture & Team Effectiveness"]
    },
    {
        question: 'How should technical vision be balanced with pragmatic delivery?',
        a: 'Only work on long-term vision and ignore all immediate needs',
        b: 'Just ship features',
        c: 'Make incremental progress toward vision while delivering value',
        d: 'Advance long-term goals through near-term wins',
        mmr: 370,
        tags: ["Technical Leadership & Influence", "Organization Strategy & Planning"]
    },
    {
        question: 'What is the most critical aspect of data pipeline design at scale?',
        a: 'Process data as quickly as possible ignoring correctness guarantees',
        b: 'Just transformation logic',
        c: 'Idempotency and recoverability from failures',
        d: 'Retry logic and exactly-once processing',
        mmr: 375,
        tags: ["Strategic Architecture & Systems Design", "Reliability & Operations at Scale"]
    },
    {
        question: 'How should engineering culture be maintained during rapid growth?',
        a: 'Let culture evolve organically without any intentional effort',
        b: 'Just hire for fit',
        c: 'Reinforce values through systems, practices, and visible leadership',
        d: 'Model values in hiring and promotion decisions',
        mmr: 365,
        tags: ["Culture & Team Effectiveness", "Technical Leadership & Influence"]
    },
    {
        question: 'What is the primary consideration when designing for multi-tenancy?',
        a: 'Give each tenant their own completely separate infrastructure',
        b: 'Just cost allocation',
        c: 'Balancing isolation with operational simplicity',
        d: 'Data separation without operational burden',
        mmr: 370,
        tags: ["Strategic Architecture & Systems Design", "Risk Management & Governance"]
    },
    {
        question: 'How should infrastructure cost attribution be implemented?',
        a: 'Divide costs equally across all teams regardless of usage',
        b: 'Split by headcount',
        c: 'Tag resources and allocate based on actual usage',
        d: 'Showback metrics with chargeback options',
        mmr: 360,
        tags: ["Organization Strategy & Planning", "Risk Management & Governance"]
    },
    {
        question: 'What is the best approach to technical debt communication?',
        a: 'Hide technical debt to avoid uncomfortable stakeholder conversations',
        b: 'Just verbal updates',
        c: 'Visual dashboards tied to business metrics',
        d: 'Quantified impact with remediation roadmap',
        mmr: 365,
        tags: ["Communications & Stakeholder Management", "Risk Management & Governance"]
    },
    {
        question: 'How should service mesh adoption be approached?',
        a: 'Adopt service mesh immediately for all services without evaluation',
        b: 'Never use service mesh',
        c: 'Evaluate against specific pain points and adopt incrementally',
        d: 'Solve concrete problems not adopt technology',
        mmr: 375,
        tags: ["Strategic Architecture & Systems Design", "Organization Strategy & Planning"]
    },
    {
        question: 'What is the key principle in API gateway design?',
        a: 'Put all business logic and features into the gateway layer',
        b: 'Maximum features',
        c: 'Simple, focused responsibilities with clear ownership',
        d: 'Single responsibility per gateway layer',
        mmr: 370,
        tags: ["Strategic Architecture & Systems Design", "Platform & Developer Experience"]
    },
    {
        question: 'How should system dependencies be documented and managed?',
        a: 'Rely entirely on tribal knowledge and never document dependencies',
        b: 'Tribal knowledge only',
        c: 'Living service catalogs with automated discovery',
        d: 'Automated service graph generation and updates',
        mmr: 365,
        tags: ["Platform & Developer Experience", "Communications & Stakeholder Management"]
    },
    {
        question: 'What is the most effective way to reduce meeting overhead?',
        a: 'Schedule more meetings to discuss how to reduce meeting overhead',
        b: 'Cancel all meetings',
        c: 'Clarify decision rights and default to async communication',
        d: 'Document decisions and use written updates',
        mmr: 355,
        tags: ["Communications & Stakeholder Management", "Culture & Team Effectiveness"]
    },
    {
        question: 'How should technical standards be enforced at scale?',
        a: 'Have senior engineers manually review every single line of code',
        b: 'Just trust everyone',
        c: 'Automated tooling with clear exceptions process',
        d: 'Build enforcement into CI/CD pipelines',
        mmr: 370,
        tags: ["Risk Management & Governance", "Platform & Developer Experience"]
    },
    {
        question: 'What is the primary challenge in designing for extensibility?',
        a: 'Making everything configurable through XML configuration files',
        b: 'Just implementation',
        c: 'Balancing flexibility with simplicity',
        d: 'Anticipating needs without over-abstracting',
        mmr: 365,
        tags: ["Strategic Architecture & Systems Design"]
    },
    {
        question: 'How should platform roadmaps be prioritized?',
        a: 'Implement whatever features the loudest team requests first',
        b: 'Follow market trends',
        c: 'Strategic leverage and adoption potential',
        d: 'Value delivery and ecosystem maturity',
        mmr: 370,
        tags: ["Organization Strategy & Planning", "Platform & Developer Experience"]
    },
    {
        question: 'What is the key to successful technical partnerships with vendors?',
        a: 'Accept all vendor claims without verification and avoid any pushback',
        b: 'Just detailed SLAs',
        c: 'Aligning on mutual success and maintaining open communication',
        d: 'Shared accountability and transparency',
        mmr: 360,
        tags: ["Organization Strategy & Planning", "Communications & Stakeholder Management"]
    },
    {
        question: 'How should data quality be ensured in distributed systems?',
        a: 'Hope that data stays consistent and fix issues when reported',
        b: 'Just schema checks',
        c: 'Contract testing and data lineage tracking',
        d: 'Schema validation and data observability',
        mmr: 375,
        tags: ["Strategic Architecture & Systems Design", "Reliability & Operations at Scale"]
    },
    {
        question: 'What is the most important factor in API rate limiting design?',
        a: 'Block all requests that exceed arbitrary limits without warning',
        b: 'Just minimize costs',
        c: 'Fair access while protecting service stability',
        d: 'Prevent abuse without hurting legitimate users',
        mmr: 365,
        tags: ["Platform & Developer Experience", "Reliability & Operations at Scale"]
    },
    {
        question: 'How should system health be defined and measured?',
        a: 'Track every possible metric and store it forever regardless of value',
        b: 'Just error rates',
        c: 'User-facing SLIs aligned with business outcomes',
        d: 'Customer experience metrics and availability',
        mmr: 370,
        tags: ["Reliability & Operations at Scale", "Organization Strategy & Planning"]
    },
    {
        question: 'What is the best approach to technical debt in monolithic applications?',
        a: 'Rewrite the entire monolith in microservices over a single quarter',
        b: 'Stop all features',
        c: 'Strategic strangler pattern with measured progress',
        d: 'Incremental extraction with business value',
        mmr: 375,
        tags: ["Strategic Architecture & Systems Design", "Risk Management & Governance"]
    },
    {
        question: 'How should cloud migration strategy be developed?',
        a: 'Migrate everything to the cloud as quickly as possible without planning',
        b: 'Just rewrite everything',
        c: 'Prioritize by business value and technical feasibility',
        d: 'Assess workloads for lift-shift vs replatform',
        mmr: 370,
        tags: ["Organization Strategy & Planning", "Strategic Architecture & Systems Design"]
    },
    {
        question: 'What is the primary consideration for chaos engineering implementation?',
        a: 'Randomly break production systems without any warning or preparation',
        b: 'Test all scenarios',
        c: 'Building confidence through controlled experiments',
        d: 'Progressive failure injection with hypotheses',
        mmr: 375,
        tags: ["Reliability & Operations at Scale", "Culture & Team Effectiveness"]
    },
    {
        question: 'How should technical writing quality be improved organization-wide?',
        a: 'Hire a team of professional writers to rewrite all documentation',
        b: 'Force training only',
        c: 'Templates, examples, and feedback culture',
        d: 'Documentation champions and peer review',
        mmr: 360,
        tags: ["Communications & Stakeholder Management", "Culture & Team Effectiveness"]
    },
    {
        question: 'What is the key to effective incident management?',
        a: 'Immediately assign blame and document all individual mistakes publicly',
        b: 'Just write runbooks',
        c: 'Clear roles and blameless culture',
        d: 'Incident commander model and postmortems',
        mmr: 365,
        tags: ["Reliability & Operations at Scale", "Culture & Team Effectiveness"]
    },
    {
        question: 'How should feature flags be managed at scale?',
        a: 'Never remove feature flags once they are created to avoid risk',
        b: 'Keep flags forever',
        c: 'Lifecycle management with automated cleanup',
        d: 'Expiration policies and removal tracking',
        mmr: 370,
        tags: ["Platform & Developer Experience", "Risk Management & Governance"]
    },
    {
        question: 'What is the most important aspect of developer experience?',
        a: 'Provide the latest trendy developer tools regardless of actual productivity impact',
        b: 'Just modern tools',
        c: 'Removing friction from common workflows',
        d: 'Fast feedback loops and low cognitive load',
        mmr: 365,
        tags: ["Platform & Developer Experience"]
    },
    {
        question: 'How should architectural decisions be documented?',
        a: 'Write exhaustive documentation for every possible future scenario imaginable',
        b: 'Just code comments',
        c: 'Architecture Decision Records with context and rationale',
        d: 'ADRs capturing trade-offs and alternatives considered',
        mmr: 360,
        tags: ["Communications & Stakeholder Management", "Strategic Architecture & Systems Design"]
    },
    {
        question: 'What is the primary challenge in stream processing at scale?',
        a: 'Choosing the most popular stream processing framework available',
        b: 'Just latency',
        c: 'State management and exactly-once semantics',
        d: 'Windowing and out-of-order event handling',
        mmr: 380,
        tags: ["Strategic Architecture & Systems Design", "Reliability & Operations at Scale"]
    },
    {
        question: 'How should system migrations be validated?',
        a: 'Immediately switch all traffic at once and hope for the best',
        b: 'Just gradual rollout',
        c: 'Dark traffic and parallel runs with metrics comparison',
        d: 'Shadow mode and incremental cutover',
        mmr: 375,
        tags: ["Reliability & Operations at Scale", "Risk Management & Governance"]
    },
    {
        question: 'What is the best approach to database schema evolution?',
        a: 'Make all schema changes in a single large migration during maintenance',
        b: 'Never modify schemas',
        c: 'Backward compatible changes with expand-contract pattern',
        d: 'Additive changes with graceful rollback',
        mmr: 370,
        tags: ["Strategic Architecture & Systems Design", "Reliability & Operations at Scale"]
    },
    {
        question: 'How should success metrics for platform teams be defined?',
        a: 'Focus exclusively on platform uptime and ignore user satisfaction',
        b: 'Just uptime percent',
        c: 'Product team velocity and satisfaction',
        d: 'Developer productivity and platform usage',
        mmr: 365,
        tags: ["Platform & Developer Experience", "Organization Strategy & Planning"]
    },
    {
        question: 'What is the key consideration in designing for operational simplicity?',
        a: 'Add as many monitoring dashboards and alerts as technically possible',
        b: 'Just reduce code',
        c: 'Making systems easy to understand and debug',
        d: 'Prioritizing debuggability and operational clarity',
        mmr: 370,
        tags: ["Reliability & Operations at Scale", "Strategic Architecture & Systems Design"]
    },
    {
        question: 'How should technical influence be built across an organization?',
        a: 'Assert dominance by being the most technically skilled person always',
        b: 'Just be smartest',
        c: 'Consistent delivery and helping others succeed',
        d: 'Earning credibility through results and support',
        mmr: 360,
        tags: ["Technical Leadership & Influence", "Culture & Team Effectiveness"]
    },
    {
        question: 'What is the most effective way to onboard senior engineers?',
        a: 'Throw them into the deep end with no support or guidance',
        b: 'Just pair program',
        c: 'Progressively responsible tasks with mentorship',
        d: 'Graduated ownership with coaching support',
        mmr: 355,
        tags: ["Culture & Team Effectiveness", "Technical Leadership & Influence"]
    },
    {
        question: 'How should API breaking changes be managed?',
        a: 'Ship breaking changes immediately without any migration support',
        b: 'Just major versions',
        c: 'Long deprecation periods with clear migration paths',
        d: 'Multi-version support during transitions',
        mmr: 365,
        tags: ["Platform & Developer Experience", "Communications & Stakeholder Management"]
    },
    {
        question: 'What is the primary goal of platform governance?',
        a: 'Prevent all innovation to maintain perfect stability and consistency',
        b: 'Just control costs',
        c: 'Enabling innovation while managing risk',
        d: 'Balancing autonomy with consistency',
        mmr: 370,
        tags: ["Risk Management & Governance", "Platform & Developer Experience"]
    },
    {
        question: 'How should disaster recovery testing be approached?',
        a: 'Never test disaster recovery because testing might cause issues',
        b: 'Test backups yearly',
        c: 'Regular partial tests with game days',
        d: 'Chaos engineering and failover drills',
        mmr: 375,
        tags: ["Reliability & Operations at Scale", "Risk Management & Governance"]
    },
    {
        question: 'What is the key to effective technical mentorship?',
        a: 'Give direct answers immediately without letting mentees think',
        b: 'Just do code reviews',
        c: 'Asking questions that develop problem-solving skills',
        d: 'Coaching through guided discovery',
        mmr: 360,
        tags: ["Technical Leadership & Influence", "Culture & Team Effectiveness"]
    },
    {
        question: 'How should service dependencies be managed to prevent cascading failures?',
        a: 'Build perfectly reliable services that never fail under any circumstances',
        b: 'Just perfect reliability',
        c: 'Circuit breakers and graceful degradation',
        d: 'Bulkheads and failure isolation patterns',
        mmr: 375,
        tags: ["Reliability & Operations at Scale", "Strategic Architecture & Systems Design"]
    },
    {
        question: 'What is the most important factor in database selection?',
        a: 'Select the database that has the most GitHub stars currently',
        b: 'Just feature count',
        c: 'Operational maturity and team expertise',
        d: 'Team capability and operational requirements',
        mmr: 370,
        tags: ["Organization Strategy & Planning", "Strategic Architecture & Systems Design"]
    },
    {
        question: 'How should technical presentations be structured for executive audiences?',
        a: 'Focus entirely on technical details and implementation specifics',
        b: 'Just high-level overview',
        c: 'Business impact first with supporting technical details',
        d: 'Lead with outcomes and recommendations',
        mmr: 365,
        tags: ["Communications & Stakeholder Management"]
    },
    {
        question: 'What is the primary challenge in managing technical complexity?',
        a: 'Hiring enough senior engineers to understand all the complexity',
        b: 'Just skill gaps',
        c: 'Emergent behavior from interactions',
        d: 'Non-linear effects across components',
        mmr: 375,
        tags: ["Strategic Architecture & Systems Design", "Risk Management & Governance"]
    },
    {
        question: 'How should cross-team standards be established?',
        a: 'Have the CTO dictate all standards without team consultation',
        b: 'Just bottom-up only',
        c: 'Collaborative working groups with clear decision process',
        d: 'RFC process with stakeholder input',
        mmr: 360,
        tags: ["Risk Management & Governance", "Culture & Team Effectiveness"]
    },
    {
        question: 'What is the key consideration in microservices testing strategy?',
        a: 'Test everything with comprehensive end-to-end tests for all scenarios',
        b: 'Only end-to-end tests',
        c: 'Contract tests and production monitoring',
        d: 'API contracts with synthetic monitoring',
        mmr: 370,
        tags: ["Reliability & Operations at Scale", "Strategic Architecture & Systems Design"]
    },
    {
        question: 'How should platform adoption be measured?',
        a: 'Count the total number of API calls regardless of success or value',
        b: 'Just API volume',
        c: 'Value delivered and team satisfaction',
        d: 'Developer happiness and business outcomes',
        mmr: 365,
        tags: ["Platform & Developer Experience", "Organization Strategy & Planning"]
    },
    {
        question: 'What is the most effective approach to reducing alert fatigue?',
        a: 'Send every possible system event as an alert to all engineers',
        b: 'Just route differently',
        c: 'Actionable alerts tied to customer impact',
        d: 'High signal-to-noise ratio alerts',
        mmr: 370,
        tags: ["Reliability & Operations at Scale", "Culture & Team Effectiveness"]
    },
    {
        question: 'How should technical strategy be communicated to engineering teams?',
        a: 'Send a single annual email with the entire strategy document',
        b: 'Just quarterly meetings',
        c: 'Regular updates with clear connection to daily work',
        d: 'Continuous context through multiple channels',
        mmr: 360,
        tags: ["Communications & Stakeholder Management", "Technical Leadership & Influence"]
    },
    {
        question: 'What is the primary goal of API documentation?',
        a: 'Document every internal implementation detail exhaustively',
        b: 'Just provide examples',
        c: 'Enable successful integration with minimal support',
        d: 'Self-service onboarding for developers',
        mmr: 365,
        tags: ["Platform & Developer Experience", "Communications & Stakeholder Management"]
    },
    {
        question: 'How should service ownership be defined?',
        a: 'Assign ownership to whoever wrote the most code in the service',
        b: 'Team using it most',
        c: 'Clear accountability for reliability and evolution',
        d: 'End-to-end responsibility for service lifecycle',
        mmr: 370,
        tags: ["Culture & Team Effectiveness", "Reliability & Operations at Scale"]
    },
    {
        question: 'What is the key to sustainable on-call rotations?',
        a: 'Pay everyone enough that they don\'t mind constant interruptions',
        b: 'Just pay more',
        c: 'Reducing toil and meaningful escalation policies',
        d: 'Automation and reasonable workload',
        mmr: 365,
        tags: ["Reliability & Operations at Scale", "Culture & Team Effectiveness"]
    },
    {
        question: 'How should technical debt be factored into project estimates?',
        a: 'Hide technical debt from estimates to make timelines look better',
        b: 'Never include debt',
        c: 'Explicitly identify and communicate impact',
        d: 'Surface hidden costs to stakeholders',
        mmr: 360,
        tags: ["Communications & Stakeholder Management", "Risk Management & Governance"]
    },
    {
        question: 'What is the most important aspect of cache invalidation strategy?',
        a: 'Never invalidate caches to maximize performance at all costs',
        b: 'Just cache warming',
        c: 'Consistency guarantees matching business requirements',
        d: 'TTL strategy aligned with data freshness needs',
        mmr: 370,
        tags: ["Strategic Architecture & Systems Design", "Reliability & Operations at Scale"]
    },
    {
        question: 'How should system bottlenecks be identified?',
        a: 'Guess which components are slow based on team intuition',
        b: 'Just team knowledge',
        c: 'End-to-end tracing with request flow analysis',
        d: 'Profiling production workloads under load',
        mmr: 375,
        tags: ["Reliability & Operations at Scale", "Strategic Architecture & Systems Design"]
    },
    {
        question: 'What is the primary consideration for event schema design?',
        a: 'Add every possible field to every event for maximum information',
        b: 'Just rich data',
        c: 'Evolvability and backward compatibility',
        d: 'Schema versioning and additive changes only',
        mmr: 370,
        tags: ["Strategic Architecture & Systems Design", "Platform & Developer Experience"]
    },
    {
        question: 'How should infrastructure automation be prioritized?',
        a: 'Automate everything possible immediately regardless of ROI',
        b: 'Stay manual always',
        c: 'Focus on high-frequency, high-risk operations',
        d: 'Automate painful repetitive tasks first',
        mmr: 365,
        tags: ["Platform & Developer Experience", "Organization Strategy & Planning"]
    },
    {
        question: 'What is the key to effective incident communication?',
        a: 'Share every technical detail with all stakeholders immediately',
        b: 'Just technical info',
        c: 'Clear status and impact for different audiences',
        d: 'Timely updates tailored to stakeholders',
        mmr: 360,
        tags: ["Communications & Stakeholder Management", "Reliability & Operations at Scale"]
    },
    {
        question: 'How should team API contracts be maintained?',
        a: 'Rely on verbal agreements and informal understandings between teams',
        b: 'Just verbal agreements',
        c: 'Versioned specifications with automated testing',
        d: 'OpenAPI specs with contract tests',
        mmr: 370,
        tags: ["Platform & Developer Experience", "Strategic Architecture & Systems Design"]
    },
    {
        question: 'What is the most effective way to reduce deployment risk?',
        a: 'Deploy only once per quarter with extensive manual testing',
        b: 'Just longer QA',
        c: 'Small, frequent deployments with quick rollback',
        d: 'Progressive rollout with feature flags',
        mmr: 375,
        tags: ["Reliability & Operations at Scale", "Risk Management & Governance"]
    },
    {
        question: 'How should observability be balanced with cost?',
        a: 'Track and store every possible metric forever without sampling',
        b: 'Just maximize metrics',
        c: 'Focus on actionable signals tied to business SLOs',
        d: 'Sample high-cardinality data strategically',
        mmr: 370,
        tags: ["Reliability & Operations at Scale", "Organization Strategy & Planning"]
    },
    {
        question: 'What is the primary challenge in designing for multi-cloud?',
        a: 'Use every unique feature from every cloud provider simultaneously',
        b: 'Just cost only',
        c: 'Abstraction complexity versus cloud-specific optimization',
        d: 'Portable abstractions vs native features',
        mmr: 380,
        tags: ["Strategic Architecture & Systems Design", "Risk Management & Governance"]
    },
    {
        question: 'How should engineering metrics be used?',
        a: 'Rank and compare teams publicly to drive competition',
        b: 'Just compare teams',
        c: 'System improvement and learning',
        d: 'Continuous improvement not evaluation',
        mmr: 365,
        tags: ["Culture & Team Effectiveness", "Organization Strategy & Planning"]
    },
    {
        question: 'What is the key principle in building resilient distributed systems?',
        a: 'Build perfectly reliable systems that never fail under any condition',
        b: 'Just avoid failures',
        c: 'Design for failure and graceful degradation',
        d: 'Assume failure and design recovery paths',
        mmr: 375,
        tags: ["Strategic Architecture & Systems Design", "Reliability & Operations at Scale"]
    },
    {
        question: 'How should platform deprecations be communicated?',
        a: 'Shut down the platform immediately without any advance notice',
        b: 'Just email once',
        c: 'Long runway with migration support and clear timeline',
        d: 'Multi-phase sunset with active migration help',
        mmr: 370,
        tags: ["Communications & Stakeholder Management", "Platform & Developer Experience"]
    },
    {
        question: 'What is the most important factor in API consistency?',
        a: 'Copy every API design from the most popular tech companies',
        b: 'Just match industry',
        c: 'Predictable patterns across your organization',
        d: 'Design guidelines and style guides',
        mmr: 365,
        tags: ["Platform & Developer Experience", "Strategic Architecture & Systems Design"]
    },
    {
        question: 'How should system capacity be planned for black swan events?',
        a: 'Provision for maximum theoretical capacity at all times',
        b: 'Just maximum always',
        c: 'Elastic scaling with safety buffers and load shedding',
        d: 'Graceful degradation under extreme load',
        mmr: 375,
        tags: ["Reliability & Operations at Scale", "Risk Management & Governance"]
    },
    {
        question: 'What is the primary goal of engineering enablement teams?',
        a: 'Control and standardize all engineering practices across the org',
        b: 'Just set standards',
        c: 'Multiplying productivity across product teams',
        d: 'Force multipliers for engineering org',
        mmr: 370,
        tags: ["Platform & Developer Experience", "Organization Strategy & Planning"]
    },
    {
        question: 'How should technical decisions be made under uncertainty?',
        a: 'Delay all decisions until you have perfect information',
        b: 'Just follow gut',
        c: 'Make reversible decisions quickly, irreversible decisions carefully',
        d: 'Two-way doors fast, one-way doors slow',
        mmr: 365,
        tags: ["Technical Leadership & Influence", "Organization Strategy & Planning"]
    },
    {
        question: 'What is the key to maintaining architectural consistency?',
        a: 'Create comprehensive architecture documentation and never change it',
        b: 'Just detailed blueprints',
        c: 'Shared principles and patterns with clear rationale',
        d: 'Living architecture guidelines and reviews',
        mmr: 370,
        tags: ["Strategic Architecture & Systems Design", "Communications & Stakeholder Management"]
    },
    {
        question: 'How should infrastructure costs be optimized without sacrificing reliability?',
        a: 'Shut down all non-production environments to save money',
        b: 'Just accept costs',
        c: 'Right-size based on actual usage patterns and load testing',
        d: 'Match resources to actual workloads',
        mmr: 365,
        tags: ["Organization Strategy & Planning", "Reliability & Operations at Scale"]
    },
    {
        question: 'What is the most effective approach to technical debt awareness?',
        a: 'Hide all technical debt to avoid uncomfortable conversations',
        b: 'Just bug tracking',
        c: 'Continuous visibility through dashboards and team discussions',
        d: 'Track and communicate debt actively',
        mmr: 360,
        tags: ["Communications & Stakeholder Management", "Risk Management & Governance"]
    },
    {
        question: 'How should platform teams balance innovation with stability?',
        a: 'Only allow stable features and ban all experimental work',
        b: 'Just innovation always',
        c: 'Separate channels for stable and experimental features',
        d: 'Alpha/beta/GA tiers with SLAs',
        mmr: 370,
        tags: ["Platform & Developer Experience", "Organization Strategy & Planning"]
    },
    {
        question: 'What is the primary consideration in designing for accessibility at scale?',
        a: 'Add accessibility as a final step after all features are complete',
        b: 'Just assistive tech',
        c: 'Building accessibility into platform and design systems',
        d: 'Shift-left with built-in compliance',
        mmr: 375,
        tags: ["Platform & Developer Experience", "Risk Management & Governance"]
    },
    {
        question: 'How should system architecture be documented for new team members?',
        a: 'Provide only the most detailed technical specifications upfront',
        b: 'Just code comments',
        c: 'Progressive disclosure from high-level to detailed views',
        d: 'Layered diagrams with drill-down capability',
        mmr: 360,
        tags: ["Communications & Stakeholder Management", "Culture & Team Effectiveness"]
    },
    {
        question: 'What is the key to successful large-scale refactoring?',
        a: 'Stop all feature development and refactor everything at once',
        b: 'Just feature freeze',
        c: 'Incremental migration with metrics and rollback capability',
        d: 'Strangler pattern with parallel operation',
        mmr: 375,
        tags: ["Strategic Architecture & Systems Design", "Risk Management & Governance"]
    },
    {
        question: 'How should engineering career ladders be designed?',
        a: 'Create only a single management track for career progression',
        b: 'Just technical skills',
        c: 'Multiple paths valuing different types of impact',
        d: 'IC and management tracks with equivalence',
        mmr: 365,
        tags: ["Culture & Team Effectiveness", "Organization Strategy & Planning"]
    },
    {
        question: 'What is the most important aspect of distributed tracing implementation?',
        a: 'Trace every single request with zero sampling for completeness',
        b: 'Just minimal overhead',
        c: 'Correlation across service boundaries with sampling',
        d: 'Request flow visibility with tail-based sampling',
        mmr: 370,
        tags: ["Reliability & Operations at Scale", "Strategic Architecture & Systems Design"]
    },
    {
        question: 'How should platform SLAs be set?',
        a: 'Promise 100% uptime for all platform services always',
        b: 'As high as possible',
        c: 'Based on customer needs with margin for dependencies',
        d: 'Derived from downstream requirements plus buffer',
        mmr: 365,
        tags: ["Reliability & Operations at Scale", "Organization Strategy & Planning"]
    },
    {
        question: 'What is the primary challenge in organizational knowledge sharing?',
        a: 'Create as much documentation as possible without curation',
        b: 'Just create content',
        c: 'Making information discoverable and kept current',
        d: 'Findability and freshness of documentation',
        mmr: 360,
        tags: ["Communications & Stakeholder Management", "Culture & Team Effectiveness"]
    },
    {
        question: 'How should technical leadership be developed in senior engineers?',
        a: 'Immediately promote them to management roles for growth',
        b: 'Just formal training',
        c: 'Increasing scope with mentorship and feedback',
        d: 'Delegation with coaching and growth projects',
        mmr: 370,
        tags: ["Technical Leadership & Influence", "Culture & Team Effectiveness"]
    },
    {
        question: 'What is the key consideration in API rate limit design?',
        a: 'Monetize every API request through strict rate limiting',
        b: 'Just revenue focus',
        c: 'Fair access while protecting system stability',
        d: 'Quota allocation preventing abuse',
        mmr: 365,
        tags: ["Platform & Developer Experience", "Reliability & Operations at Scale"]
    },
    {
        question: 'How should system health checks be designed?',
        a: 'Run comprehensive integration tests on every health check call',
        b: 'Just full integration',
        c: 'Tiered checks reflecting actual dependency health',
        d: 'Shallow and deep checks with circuit breakers',
        mmr: 370,
        tags: ["Reliability & Operations at Scale", "Strategic Architecture & Systems Design"]
    },
    {
        question: 'What is the most effective way to build technical credibility?',
        a: 'Emphasize your years of experience and credentials constantly',
        b: 'Just years worked',
        c: 'Consistent delivery and helping others succeed',
        d: 'Track record of results and good decisions',
        mmr: 360,
        tags: ["Technical Leadership & Influence"]
    },
    {
        question: 'How should data retention policies be determined?',
        a: 'Keep all data forever regardless of cost or legal requirements',
        b: 'Just minimal retention',
        c: 'Balance compliance, cost, and analytical value',
        d: 'Legal requirements with business needs',
        mmr: 365,
        tags: ["Risk Management & Governance", "Organization Strategy & Planning"]
    },
    {
        question: 'What is the primary goal of architecture review processes?',
        a: 'Gate and control all technical decisions through architecture board',
        b: 'Just ensure compliance',
        c: 'Knowledge sharing and identifying risks early',
        d: 'Learning and risk mitigation',
        mmr: 370,
        tags: ["Strategic Architecture & Systems Design", "Culture & Team Effectiveness"]
    },
    {
        question: 'How should platform evolution be balanced with customer needs?',
        a: 'Ignore customer feedback and pursue the platform vision only',
        b: 'Just platform vision',
        c: 'Strategic roadmap informed by customer feedback',
        d: 'Vision balanced with user requirements',
        mmr: 365,
        tags: ["Platform & Developer Experience", "Organization Strategy & Planning"]
    },
    {
        question: 'What is the key to effective root cause analysis?',
        a: 'Find the individual responsible and document their mistake',
        b: 'Just blame people',
        c: 'Understanding systemic factors and contributing conditions',
        d: 'Five whys to underlying causes',
        mmr: 370,
        tags: ["Reliability & Operations at Scale", "Culture & Team Effectiveness"]
    },
    {
        question: 'How should engineering standards balance consistency with innovation?',
        a: 'Enforce rigid standards for everything without any exceptions',
        b: 'Just total flexibility',
        c: 'Standards for commodity, flexibility for differentiation',
        d: 'Paved roads for common paths',
        mmr: 365,
        tags: ["Risk Management & Governance", "Culture & Team Effectiveness"]
    },
    {
        question: 'What is the most important factor in service boundary design?',
        a: 'Minimize the number of services to keep architecture simple',
        b: 'Just team size',
        c: 'Domain boundaries and change patterns',
        d: 'Bounded contexts and team ownership',
        mmr: 375,
        tags: ["Strategic Architecture & Systems Design", "Culture & Team Effectiveness"]
    },
    {
        question: 'How should system complexity be measured?',
        a: 'Count the total number of lines of code in the system',
        b: 'Just service count',
        c: 'Coupling, cognitive load, and operational burden',
        d: 'Cyclomatic complexity and dependencies',
        mmr: 370,
        tags: ["Strategic Architecture & Systems Design", "Reliability & Operations at Scale"]
    },
    {
        question: 'What is the primary consideration in designing audit logging?',
        a: 'Log absolutely everything to maximize audit trail completeness',
        b: 'Just minimal logs',
        c: 'Balance compliance needs with storage costs and privacy',
        d: 'Regulatory requirements with data protection',
        mmr: 365,
        tags: ["Risk Management & Governance"]
    },
    {
        question: 'How should technical strategy respond to competitive threats?',
        a: 'Copy everything competitors do immediately without evaluation',
        b: 'Just ignore them',
        c: 'Maintain strategic focus while adapting tactics',
        d: 'Hold vision while adjusting execution',
        mmr: 370,
        tags: ["Organization Strategy & Planning", "Technical Leadership & Influence"]
    },
    {
        question: 'What is the key to maintaining system quality under pressure?',
        a: 'Skip testing and quality checks to ship faster under pressure',
        b: 'Just test more',
        c: 'Strong engineering culture and automated guardrails',
        d: 'Quality built into process not inspected in',
        mmr: 375,
        tags: ["Culture & Team Effectiveness", "Platform & Developer Experience"]
    },
    {
        question: 'How should staff engineers spend their time?',
        a: 'Attend as many meetings as possible to stay informed',
        b: 'Just meetings',
        c: 'Balance of technical work, mentorship, and strategic influence',
        d: 'Leverage through others and systems',
        mmr: 360,
        tags: ["Technical Leadership & Influence", "Organization Strategy & Planning"]
    },
    {
        question: 'What is the most effective approach to preventing production incidents?',
        a: 'Freeze all changes to production to prevent any incidents',
        b: 'Just change control',
        c: 'Defense in depth with multiple failure prevention layers',
        d: 'Redundancy and progressive rollout',
        mmr: 375,
        tags: ["Reliability & Operations at Scale", "Risk Management & Governance"]
    },
    {
        question: 'How should platform maturity be assessed?',
        a: 'Measure only the number of features available in the platform',
        b: 'Just adoption rate',
        c: 'Self-service capability and operational stability',
        d: 'Developer experience and reliability metrics',
        mmr: 370,
        tags: ["Platform & Developer Experience", "Organization Strategy & Planning"]
    },
    {
        question: 'What is the primary challenge in global system design?',
        a: 'Force all regions to use identical implementations and configurations',
        b: 'Just timezones',
        c: 'Balancing local requirements with global consistency',
        d: 'Data sovereignty with unified experience',
        mmr: 380,
        tags: ["Strategic Architecture & Systems Design", "Risk Management & Governance"]
    },
    {
        question: 'How should engineering values be reinforced?',
        a: 'Put values on posters around the office and mention in emails',
        b: 'Just annual reviews',
        c: 'Consistently applied in decisions and recognition',
        d: 'Modeled in actions and rewarded explicitly',
        mmr: 365,
        tags: ["Culture & Team Effectiveness", "Technical Leadership & Influence"]
    },
    {
        question: 'What is the key to sustainable technical excellence?',
        a: 'Hire only the most senior engineers with perfect track records',
        b: 'Just great engineers',
        c: 'Systems that make excellence easy and sustainable',
        d: 'Pit of success not path to failure',
        mmr: 370,
        tags: ["Culture & Team Effectiveness", "Platform & Developer Experience"]
    }
];
exports.default = staffDevQuestions;
